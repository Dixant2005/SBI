const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')


const userSchema =   new mongoose.Schema({
    email:{

        type:String,
        required :[true,"Email is requires for creating a user"],
        trim:true,
        lowercase:true,
        match :[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"invaid email format"],
        unique:[true,"Email already exists"]


    },
    name :{

        type:String,
        required :[true,"Name is required for crating ab account"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minlength:[6,"password  min length must be atleast have 6 char"],
        select:false
    },
    systemUser:{
        type:Boolean,
        default:false ,
        immutable:true  ,
        select:false
    }
}
,{
    timestamps:true
})


userSchema.pre("save",async function (next) {
    if(!this.isModified("password")){
        return next()
    }
    const hash = await bcrypt.hash(this.password,10)
    this.password = hash  
    return 
})

userSchema.methods.camparePassword = async function(password){
    return await bcrypt.compare(password,this.password)
}

const userModel = mongoose.model("user",userSchema)

module.exports = userModel