import {User} from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/generateToken.js';



export const register =  async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Registration logic here
        if (!name || !email || !password) {
            return res.status(400).json({ 
                success: false,
                message: 'All fields are required' });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ 
                success: false,
                message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ name, email, password: hashedPassword });
        return res.status(201).json({ 
            success: true,
            message: 'User registered successfully' });

    } catch (error) {
        console.log('Error in user registration:', error);
        return res.status(500).json({ 
            success: false,
            message: 'Error registering user',
            error: error.message });
    }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Login logic here
        if (!email || !password) {
            return res.status(400).json({ 
                success: false,
                message: 'All fields are required' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ 
                success: false,
                message: 'Invalid email or password' });
        }
        const isPassswordMatch = await bcrypt.compare(password, user.password);
        if (!isPassswordMatch) {
            return res.status(400).json({ 
                success: false,
                message: 'Invalid email or password' });
        }
        generateToken(res,user,`welcome back ${user.name}`);
    } catch (error) {
        console.log('Error in user login:', error);
        return res.status(500).json({ 
            success: false,
            message: 'Error logging in user',
            error: error.message });
    }
}