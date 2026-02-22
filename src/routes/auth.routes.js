const express = require('express')
const router = express.Router()

const authController = require('../controllers/auth.controller')

router.post('/send-otp', authController.sendRegistrationOTP)
router.post('/register', authController.userRegisterController)
router.post('/login', authController.userLogin)

module.exports = router
