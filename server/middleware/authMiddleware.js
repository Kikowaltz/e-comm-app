import jwt from 'jsonwebtoken';
import User from '../models/user.js';

//protection syntax
export const protect = async (req, res, next) => {
    let token;

    //if the bearer is authorized
    if(req.headers.authorization?.startsWith('Bearer')){
        try {
            //verifying if the token is valid
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');//exclude password
            next();
        } catch (err) {
            console.log(err.message); 
            res.status(401).json({
                message: "Not Authorized, Token Failed"
            });
        }
    } else {
        res.status(401).json({
            message: "Not Authorized, No Token"
        });
    }
};

//checking if Admin or not
export const admin = async (req, res, next) => {
    if(req.user && req.user.isAdmin){
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as admin' });
    }
};