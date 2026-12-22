import {body,validationResult} from 'express-validator'
export const validateUser=[
    body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Enter a valid email'),

    body('phoneNo')
    .trim()
    .notEmpty()
    .withMessage("phone number required")
    .bail()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("enter a valid indian phone number"),

    body('password')
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({min:8})
    .withMessage("minimum 8 characters are required"),

    (req,res,next)=>{
        const errors=validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array()
            })
        }
        next();
    }
]