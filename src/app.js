const express = require("express");
const fs = require("fs");
const validator = require("./helpers/validator");
const tasksData = require('../src/task.json');
const path = require("path");
const mongoose = require("mongoose");
var bcrypt = require("bcrypt");
const User = require('../src/Models/user');
require('dotenv').config();
const jwt = require("jsonwebtoken");
const verifyToken = require('../src/Middleware/authJWT');

const app = express();
app.use(express.json());

let port = 3000;

mongoose.connect("mongodb://127.0.0.1:27017/AuthTasks")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("Mongo Error", err));


app.get('/', function (req, res) {
    return res.status(200).send('Welcome to my Task-Manager');
});

app.get('/tasks', verifyToken, function (req, res) {
    if (req.user) {
        return res.status(200).send(tasksData);
    }
    else {
        return res.status(403).json({
            message: req.message
        });
    }
});

app.get('/tasks/:id', verifyToken, function (req, res) {
    if (req.user) {

        let taskIdPassed = req.params.id;
        let taskdata = tasksData.tasks;
        let result = taskdata.filter(val => val.id == taskIdPassed);
        return res.status(200).send(result);

    }
    else {
        return res.status(403).json({
            message: req.message
        });
    }
});

app.post('/register', (req, res) => {
    const user = new User({
        fullName: req.body.fullName,
        email: req.body.email,
        role: req.body.role,
        password: bcrypt.hashSync(req.body.password, 8)
    });
    user.save().then(data => {
        return res.status(200).json({ message: 'User saved successfully' });
    }).catch(error => {
        return res.status(500).json({ message: `User saving Failed ${error}` });
    });
});

app.post('/login', (req, res) => {
    let emailPassed = req.body.email;
    let passwordPassed = req.body.password;
    User.findOne({
        email: emailPassed
    }).then((User) => {
        var passwordIsValid = bcrypt.compareSync(passwordPassed, User.password)
        if (!passwordIsValid) {
            return res.status(401).json({ message: "Password is invalid" });
        }
        var token = jwt.sign({
            id: User.id
        }, "THIS IS SECRET", {
            expiresIn: 86400
        });
        return res.status(200).json({
            user: {
                id: User.id
            },
            message: "Login Successful",
            accessToken: token
        });
    });
});

app.listen(port, (err) => {
    if (err) {
        console.log('Some error encountered');
    }
    else {
        console.log('Servver started on port 3000');
    }
});