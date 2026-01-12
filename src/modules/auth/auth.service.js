import jwt from 'jsonwebtoken';
import { User } from '../users/users.model.js';
import { env } from '../../config/env.js';
import { email } from 'zod';

const generateAcessToken = (userId) => {
    return jwt.sign({userId}, env.jwtAcessSecret, {expiresIn: '15m'});
}

const generateRefreshToken = (userId) => {
    return jwt.sign({userId}, env.jwtRefreshSecret, {expiresIn: '7d'});
}

export const registerUser = async ({ email, password, name }) => {

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error('User already exists with this email');
    }

    const user = await User.create({ email, password, name });

    return {
        acessToken: generateAcessToken(user._id),
        refreshToken: generateRefreshToken(user._id)   
    }

}

export const loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        throw new Error('Invalid email or password');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new Error('Invalid email or password');
    }

    return {
        acessToken: generateAcessToken(user._id),
        refreshToken: generateRefreshToken(user._id)   
    }
}
