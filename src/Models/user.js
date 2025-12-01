var mongoose = require('mongoose'),
Schema = mongoose.Schema;

var userSchema = new Schema ({
    fullName : {
        type : String ,
        required : [true , 'FullName not provided']
    },
    email : {
        type : String ,
        required : [true , 'Email not proided'],
        lowercase : true , 
        trim : true,
        unique : [true , 'Email is already Exist'],
        validate : {
            validator : function(v){
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message : 'Email is not valid !'
        }
    },
    role : {
        type : String ,
        required : [true , 'Role is not provided'],
        enum : ["normal" , "Admin"]
    },
    password : {
        type : String ,
        required : [true , 'Password in not provided']
    },
    created : {
        type : Date ,
        default : Date.now
    }
});

module.exports = mongoose.model('User' , userSchema);
