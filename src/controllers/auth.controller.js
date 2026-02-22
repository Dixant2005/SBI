
const userModel = require('../models/user.model')
const accountModel = require('../models/account.model')
const otpModel = require('../models/otp.model')
const jwt = require('jsonwebtoken')
const emailService = require('../services/email.services')

async function sendRegistrationOTP(req, res) {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    const isExists = await userModel.findOne({ email: email.toLowerCase() });
    if (isExists) {
        return res.status(422).json({ message: "User already exists with this mail", status: "Failed" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await otpModel.findOneAndDelete({ email: email.toLowerCase() });
    await otpModel.create({ email: email.toLowerCase(), otp });

    await emailService.sendOTPEmail(email, otp);

    return res.status(200).json({ message: "OTP sent successfully" });
}



async function userRegisterController(req, res) {

    const { email, password, name, otp } = req.body

    if (!email || !password || !name || !otp) {
        return res.status(400).json({ message: "All fields including OTP are required" });
    }

    const isExists = await userModel.findOne({ email: email.toLowerCase() })

    if (isExists) {
        return res.status(422).json({
            message: "User already exists with this mail",
            status: "Failed"
        })
    }

    const validOtp = await otpModel.findOne({ email: email.toLowerCase(), otp });
    if (!validOtp) {
        return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    await otpModel.deleteOne({ _id: validOtp._id });
    const user = await userModel.create({
        email, password, name
    })

    const account = await accountModel.create({
        user: user._id
    })

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
    res.cookie('token', token)

    const userResponse = {
        ...user.toObject(),
        account: account._id
    }

    res.status(201).json({
        message: "user rigester succesfully",
        user: userResponse,
        token
    })


}

async function userLogin(req, res) {
    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select('+password')

    if (!user) {
        return res.status(401).json({
            message: "Email or password is inVaild"
        })


    }

    const isVaildPasswors = await user.camparePassword(password)
    if (!isVaildPasswors) {
        return res.status(401).json({
            message: "Incorrect password"
        })
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
    res.cookie('token', token)

    const account = await accountModel.findOne({ user: user._id })
    const userResponse = {
        ...user.toObject(),
        account: account ? account._id : null
    }

    res.status(200).json({
        message: "user login succesfuly",
        user: userResponse,
        token
    })

    emailService.sendLoginEmail(user.email, user.name)

}

module.exports = { userRegisterController, userLogin, sendRegistrationOTP }