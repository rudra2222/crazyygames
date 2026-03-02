const User = require('../models/User');
const jwt = require('jsonwebtoken');

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'your-very-secure-secret-key', {
        expiresIn: '30d'
    });
};

const createSendToken = (user, statusCode, res) => {
    const token = signToken(user._id);

    // Remove password from output
    user.password = undefined;

    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            user
        }
    });
};

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(401).json({
                status: 'fail',
                message: 'user already exists'
            });
        }



        const newUser = await User.create({
            username,
            email,
            password
        });

        createSendToken(newUser, 201, res);
    } catch (err) {
        let message = 'Something went wrong, try again later';

        res.status(400).json({
            status: 'fail',
            message
        });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: 'fail',
                message: 'Please provide email and password!'
            });
        }

        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await user.correctPassword(password, user.password))) {
            return res.status(401).json({
                status: 'fail',
                message: 'Incorrect email or password'
            });
        }

        createSendToken(user, 200, res);
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: 'An error occurred during login. Please try again.'
        });
    }
};
