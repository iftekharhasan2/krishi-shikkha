import express from 'express';
import { login, register } from '../controllers/user.controller.js';


const router = express.Router();
// Define your user routes here\

router.route('/register').post(register);
router.route('/login').post(login);

export default router;