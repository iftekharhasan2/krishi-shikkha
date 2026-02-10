import e from 'express';
import jwt from 'jsonwebtoken';

export const generateToken = (res , user, message) => {
    const token = jwt.sign(
        { id: user._id },
        process.env.SecretKey,
        { expiresIn: '1d' }
    );
    // Set token in HTTP-only cookie
    return res.status(200).cookie('token', token, {
        httpOnly: true,
        sameSite: "Strict",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
    }).json({
        success: true,
        message: message,
        user
    });
};