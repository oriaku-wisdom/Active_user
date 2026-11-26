const Joi = require('joi');

exports.register = Joi.object({
  firstName: Joi.string().min(2).max(50).trim().required(),
  lastName: Joi.string().min(2).max(50).trim().required(),
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string()
    .min(8)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])'))
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters long',
      'string.pattern.base': 'Password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number'
    }),
  confirmPassword: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords do not match'
    })
});

exports.verifyEmail = Joi.object({
  email: Joi.string().email().lowercase().trim().required(),
  otp: Joi.string().length(6).required()
});

exports.login = Joi.object({
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string().required()
});

exports.forgotPassword = Joi.object({
  email: Joi.string().email().lowercase().trim().required()
});

exports.resetPassword = Joi.object({
  email: Joi.string().email().lowercase().trim().required(),
  otp: Joi.string().length(6).required(),
  newPassword: Joi.string()
    .min(8)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])'))
    .required()
    .messages({
      'string.min': 'New password must be at least 8 characters long',
      'string.pattern.base': 'New password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number'
    }),
  confirmPassword: Joi.string()
    .valid(Joi.ref('newPassword'))
    .required()
    .messages({
      'any.only': 'Passwords do not match'
    })
});

exports.onboarding = Joi.object({
  phoneNumber: Joi.string()
    .pattern(new RegExp('^[0-9+]{10,15}$'))
    .trim()
    .required()
    .messages({
      'string.pattern.base': 'Phone number must be 10 to 15 digits'
    }),
  gender: Joi.string()
    .lowercase()
    .valid('male', 'female', 'other')
    .required(),
  dateOfBirth: Joi.date()
    .iso()
    .less('now')
    .required()
    .messages({
      'date.less': 'Date of birth must be in the past',
      'date.format': 'Date of birth must be a valid date (e.g., YYYY-MM-DD)'
    }),
  profilePicture: Joi.string().uri().optional().allow('', null)
});

exports.validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: error.details.message
    });
  }
  req.body = value;
  next();
};
