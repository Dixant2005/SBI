const transactionModel = require("../models/transactionSchema.model")
const ledgerModel = require("../models/leadger.model")
const accountModel = require("../models/account.model")
const userModel = require("../models/user.model")
const { sendTransactionNotificationEmail } = require("../services/email.services")
const mongoose = require("mongoose")

/**
 * - Create a new transaction
 * THE 10-STEP TRANSFER FLOW:
     * 1. Validate request
     * 2. Validate idempotency key
     * 3. Check account status
     * 4. Derive sender balance from ledger
     * 5. Create transaction (PENDING)
     * 6. Create DEBIT ledger entry
     * 7. Create CREDIT ledger entry
     * 8. Mark transaction COMPLETED
     * 9. Commit MongoDB session
     * 10. Send email notification
 */

async function createTransaction(req, res) {

    /**
     * 1. Validate request
     */
    const { fromAccount, toAccount, amount, idempotencyKey } = req.body

    if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
        return res.status(400).json({
            message: "FromAccount, toAccount, amount and idempotencyKey are required"
        })
    }

    let fromUserAccount = null;
    let sourceAccountId = fromAccount;

    // Resolve fromAccount (ObjectId or Email)
    if (!mongoose.Types.ObjectId.isValid(fromAccount)) {
        const fromUser = await userModel.findOne({ email: fromAccount.toLowerCase() });
        if (fromUser) {
            fromUserAccount = await accountModel.findOne({ user: fromUser._id });
            if (fromUserAccount) sourceAccountId = fromUserAccount._id.toString();
        }
    } else {
        fromUserAccount = await accountModel.findOne({ _id: fromAccount });
    }

    let toUserAccount = null;
    let targetAccountId = toAccount;

    // Resolve toAccount (ObjectId or Email)
    if (!mongoose.Types.ObjectId.isValid(toAccount)) {
        const toUser = await userModel.findOne({ email: toAccount.toLowerCase() });
        if (toUser) {
            toUserAccount = await accountModel.findOne({ user: toUser._id });
            if (toUserAccount) targetAccountId = toUserAccount._id.toString();
        }
    } else {
        toUserAccount = await accountModel.findOne({ _id: toAccount });
    }

    if (!fromUserAccount || !toUserAccount) {
        return res.status(400).json({
            message: "Invalid fromAccount or toAccount. Ensure valid emails or IDs were provided."
        })
    }

    /**
     * 2. Validate idempotency key
     */

    const isTransactionAlreadyExists = await transactionModel.findOne({
        idempotencyKey: idempotencyKey
    })

    if (isTransactionAlreadyExists) {
        if (isTransactionAlreadyExists.status === "COMPLETED" || isTransactionAlreadyExists.status === "success") {
            return res.status(200).json({
                message: "Transaction already processed",
                transaction: isTransactionAlreadyExists
            })

        }

        if (isTransactionAlreadyExists.status === "PENDING" || isTransactionAlreadyExists.status === "pending") {
            return res.status(200).json({
                message: "Transaction is still processing",
            })
        }

        if (isTransactionAlreadyExists.status === "FAILED" || isTransactionAlreadyExists.status === "failed") {
            return res.status(500).json({
                message: "Transaction processing failed, please retry"
            })
        }

        if (isTransactionAlreadyExists.status === "REVERSED" || isTransactionAlreadyExists.status === "reversed") {
            return res.status(500).json({
                message: "Transaction was reversed, please retry"
            })
        }
    }

    /**
     * 3. Check account status
     */

    if (fromUserAccount.status.toUpperCase() !== "ACTIVE" || toUserAccount.status.toUpperCase() !== "ACTIVE") {
        return res.status(400).json({
            message: "Both fromAccount and toAccount must be ACTIVE to process transaction"
        })
    }

    /**
     * 4. Derive sender balance from ledger
     */
    const balance = await fromUserAccount.getBalance()

    if (balance < amount) {
        return res.status(400).json({
            message: `Insufficient balance. Current balance is ${balance}. Requested amount is ${amount}`
        })
    }

    let transaction;
    try {


        /**
         * 5. Create transaction (PENDING)
         */
        const session = await mongoose.startSession()
        session.startTransaction()

        transaction = (await transactionModel.create([{
            fromAccount: sourceAccountId,
            toAccount: targetAccountId,
            amount,
            idempotencyKey,
            status: "pending"
        }], { session }))[0]

        const debitLedgerEntry = await ledgerModel.create([{
            account: sourceAccountId,
            amount: amount,
            transacation: transaction._id,
            type: "debit"
        }], { session })

        await (() => {
            return new Promise((resolve) => setTimeout(resolve, 15 * 1000));
        })()

        const creditLedgerEntry = await ledgerModel.create([{
            account: targetAccountId,
            amount: amount,
            transacation: transaction._id,
            type: "credit"
        }], { session })

        await transactionModel.findOneAndUpdate(
            { _id: transaction._id },
            { status: "success" },
            { session }
        )


        await session.commitTransaction()
        session.endSession()
    } catch (error) {

        return res.status(400).json({
            message: "Transaction is Pending due to some issue, please retry after sometime",
        })

    }
    /**
     * 10. Send email notification
     */
    if (req.user && req.user.email) {
        await sendTransactionNotificationEmail(req.user.email, req.user.name || "SBI User", amount, "debit", sourceAccountId, targetAccountId)
    }

    const updatedTransaction = await transactionModel.findById(transaction._id);

    return res.status(201).json({
        message: "Transaction completed successfully",
        transaction: updatedTransaction
    })

}

async function createInitialFundsTransaction(req, res) {
    const { toAccount, amount, idempotencyKey } = req.body

    if (!toAccount || !amount || !idempotencyKey) {
        return res.status(400).json({
            message: "toAccount, amount and idempotencyKey are required"
        })
    }

    // 2. Find the target User's account
    let toUserAccount = null;
    let targetAccountId = toAccount;

    if (!mongoose.Types.ObjectId.isValid(toAccount)) {
        // Find user by email instead
        const targetUser = await userModel.findOne({ email: toAccount.toLowerCase() });
        if (!targetUser) {
            return res.status(404).json({
                message: "Target user not found with provided email"
            })
        }
        toUserAccount = await accountModel.findOne({ user: targetUser._id }).populate('user');
        if (toUserAccount) {
            targetAccountId = toUserAccount._id.toString();
        }
    } else {
        toUserAccount = await accountModel.findOne({ _id: toAccount })
    }

    if (!toUserAccount) {
        return res.status(400).json({
            message: "Invalid toAccount"
        })
    }

    const fromUserAccount = await accountModel.findOne({
        user: req.user._id
    })

    if (!fromUserAccount) {
        return res.status(400).json({
            message: "System user account not found"
        })
    }


    const session = await mongoose.startSession()
    session.startTransaction()

    const transaction = new transactionModel({
        fromAccount: fromUserAccount._id,
        toAccount: targetAccountId,
        amount,
        idempotencyKey,
        status: "pending"
    })

    const debitLedgerEntry = await ledgerModel.create([{
        account: fromUserAccount._id,
        amount: amount,
        transacation: transaction._id,
        type: "debit"
    }], { session })

    const creditLedgerEntry = await ledgerModel.create([{
        account: targetAccountId,
        amount: amount,
        transacation: transaction._id,
        type: "credit"
    }], { session })

    transaction.status = "success"
    await transaction.save({ session })

    await session.commitTransaction()
    session.endSession()

    const updatedTransaction = await transactionModel.findById(transaction._id);

    return res.status(201).json({
        message: "Initial funds transaction completed successfully",
        transaction: updatedTransaction
    })


}

async function getTransactionHistory(req, res) {
    try {
        const userAccount = await accountModel.findOne({ user: req.user._id });
        if (!userAccount) {
            return res.status(404).json({ message: "Account not found" });
        }

        const transactions = await transactionModel.find({
            $or: [{ fromAccount: userAccount._id }, { toAccount: userAccount._id }]
        })
            .populate({ path: 'fromAccount', populate: { path: 'user', select: 'name email' } })
            .populate({ path: 'toAccount', populate: { path: 'user', select: 'name email' } })
            .sort({ createdAt: -1 })
            .limit(20);

        res.status(200).json({ transactions, accountId: userAccount._id });
    } catch (error) {
        res.status(500).json({ message: "Error fetching transaction history" });
    }
}

module.exports = {
    createTransaction,
    createInitialFundsTransaction,
    getTransactionHistory
}