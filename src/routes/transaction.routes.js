const express = require("express")
const router = express.Router()
const authMiddleware = require("../middleware/auth.middleware")
const transactionController = require("../controllers/transaction.controller")


router.post("/", authMiddleware.authMiddleware, transactionController.createTransaction)
router.post("/credit", authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction)
router.get("/history", authMiddleware.authMiddleware, transactionController.getTransactionHistory)

module.exports = router