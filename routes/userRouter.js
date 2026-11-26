const express = require('express');
const router = express.Router();

const {
  register: registerSchema,
  verifyEmail: verifyEmailSchema,
  login: loginSchema,
  forgotPassword: forgotPasswordSchema,
  resetPassword: resetPasswordSchema,
  validate
} = require('../middleware/validation');

const {
  REGISTER,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword
} = require('../controllers/user');

router.post('/register', validate(registerSchema), REGISTER);
router.post('/verify-email', validate(verifyEmailSchema), verifyEmail);
router.post('/login', validate(loginSchema), login);
router.post('/forgot-password', validate(forgotPasswordSchema), forgotPassword);
router.post('/reset-password', validate(resetPasswordSchema), resetPassword);

module.exports = router;
