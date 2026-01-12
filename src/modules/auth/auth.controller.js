import { registerUser, loginUser } from "./auth.service.js";

export const register = async (req, res) => {
    const { email, password, name } = req.body;

    const tokens = await registerUser({ email, password, name });

    res.status(201).json({
        message: 'User registered successfully',
        ...tokens
    });
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    const tokens = await loginUser({ email, password });

    res.status(200).json({
        message: 'User logged in successfully',
        ...tokens
    });
}   

