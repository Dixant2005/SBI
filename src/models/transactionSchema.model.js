const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

    fromAccount:{

        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transcation must be associated with a from account"],
        index:true
    }
    ,
    toAccount:{

        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transcation must be associated with a to account"],
        index:true
    },
    status:{
        type:String,
        enum:{
            values:["pending","success","failed","reversed"],
            message:"Transcation must be pending or success or failed or reversed"
        },
        default:"pending",
        required:[true,"Transcation must have a status"]
    },
    amount:{
        type:Number,
        required:[true,"Transcation must have a amount"],
        min:[1,"Transcation amount must be greater than 0"]
    },
    idempotencyKey:{
        type:String,
        required:[true,"Transcation must have a idempotency key"],
        unique:true,
        index : true
    }
   
    
    
},{
    timestamps:true
})


const transactionModel = mongoose.model("transaction",transactionSchema)
module.exports = transactionModel