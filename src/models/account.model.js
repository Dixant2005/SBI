const mongoose = require('mongoose')
const ledgermodel = require('../models/leadger.model')
const leadgerModel = require('../models/leadger.model')

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        index: true
    },
    status: {
        type: String,
        enum: {
            values: ["active", "frozen", "inactive"],
            message: "account must be active or frozen or inactive"
        },
        default: "active"
    },
    currency: {
        type: String,
        default: "INR"
    }
}, {
    timestamps: true
})

accountSchema.index({ account: 1, status: 1 })

accountSchema.methods.getBalance = async function () {

    const balance = await leadgerModel.aggregate([

        { $match: { account: this._id } },
        {
            $group: {
                _id: null,
                totaldebit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "debit"] },
                            "$amount",
                            0
                        ]
                    }
                },
                totalcredit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "credit"] },
                            "$amount",
                            0
                        ]
                    }
                }
            }
        },
        {
            $project:{
                balance:{$subtract:["$totalcredit","$totaldebit"]}
            }
        }

    ])

    if(balance.length === 0){
        return 0
    }
    return balance[0].balance
}

const accountModel = mongoose.model("account", accountSchema)
module.exports = accountModel