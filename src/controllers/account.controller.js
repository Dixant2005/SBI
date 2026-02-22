const accountModel = require('../models/account.model')


async function createAccountController(req,res){

  const user = req.user;
  const account = await accountModel.create({
    user: user._id
  })


  res.status(201).json({
    account 
  })

}


async function getaccountBalanceController(req,res){

const {accountId} = req.params

const account = await accountModel.findOne({
  _id:accountId,
})

if(!account){
  return res.status(404).json({
    message:"account not found"
  })
}

const balance = await account.getBalance()

res.status(200).json({
  balance
})

}

module.exports = {createAccountController,getaccountBalanceController}