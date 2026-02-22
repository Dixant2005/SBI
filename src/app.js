const express = require('express')
const authRouter = require('./routes/auth.routes')
const cookieparser = require('cookie-parser')
const accountRouter = require('./routes/account.routes')
const transactionRouter = require('./routes/transaction.routes')



const app = express()
app.use(express.json())
app.use(cookieparser())
app.use("/api/auth",authRouter)
app.use("/api/account",accountRouter)
app.use("/api/transaction",transactionRouter)

module.exports  = app