const mongoose = require('mongoose')

function connectDb(){
    mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Server connected to DATABASE")
}).catch((err)=>{
    console.log("Error in connection with database",err)
    process.exit(1)

})
}

module.exports = connectDb