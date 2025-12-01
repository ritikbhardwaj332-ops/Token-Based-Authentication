const jwt = require('jsonwebtoken');
const user = require('../Models/user');

const verifyToken = (req , res , next) => {
    if(req.headers && req.headers.authorization){
        jwt.verify(req.headers.authorization , "THIS IS SECRET" , function (err , decode) {
            if(err){
                req.user = null;
                req.message = "Header verification is failed, some issues with the Token";
                next();
            }else {
                req.user = decode.id;
                req.message = "User found Successfully";
                next();
            }
        })
    }else {
        req.user = null;
        req.message = "Authorization header not found";
        next();
    }
}

module.exports = verifyToken;