const mongoose = require("mongoose")

const leadgerSchema = new mongoose.Schema({

    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "ledger must be associated with an account"],
        index: true,
        immutable: true
    },
    amount: {
        type: Number,
        required: [true, "amount is required for creating a ledger entry"],
        immutable: true
    },
    transacation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "transcation",
        required: [true, "ledger must be associated with an account"],
        index: true,
        immutable: true

    },
    type: {
        type: String,
        enum: {
            values: ["credit", "debit"],
            message: "Type can be either credit and debit"
        },
        required: [true, "Ledger type is required"],
        immutable: true
    }
})


function preventLedgerModification() {
    throw new Error("Ledger entries cannot be modified");
}

leadgerSchema.pre("save", function () {
    if (!this.isNew) {
        preventLedgerModification();
    }
});

// Keep update blockers
leadgerSchema.pre("update", preventLedgerModification)
leadgerSchema.pre("delete", preventLedgerModification)
leadgerSchema.pre("findOneAndUpdate", preventLedgerModification)
leadgerSchema.pre("findOneAndDelete", preventLedgerModification)
leadgerSchema.pre("findOneAndReplace", preventLedgerModification)
leadgerSchema.pre("deleteMany", preventLedgerModification)
leadgerSchema.pre("deleteOne", preventLedgerModification)

const leadgerModel = mongoose.model("leadger", leadgerSchema)
module.exports = leadgerModel