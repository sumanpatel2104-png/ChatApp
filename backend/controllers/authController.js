const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findUser, createUser, findUserByEmail } = require("../services/authServices");
const {
    generateOTP,
    storeOTP,
    getOTP,
    deleteOTP,
} = require("../services/otpService");


exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password required",
            });
        }

        const user = await findUser(email);

        if (user) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }

        const otp = generateOTP();

        await storeOTP(email, otp);

        console.log("OTP SENT:", otp);

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

exports.verifyRegisterOTP = async (req, res) => {
    try {
        const { email, otp, password } = req.body;

        const storedOtp = await getOTP(email);

        if (!storedOtp) {
            return res.status(400).json({
                success: false,
                message: "OTP expired",
            });
        }

        if (storedOtp !== otp) {
            return res.status(401).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        const user = await createUser(email, password);

        await deleteOTP(email);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user.id,
                email: user.email,
            },
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password required",
            });
        }

        // 2. find user
        const user = await findUser(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // 3. password check
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // 4. JWT token generate
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
            },
            process.env.JWT_SECRET || "secretkey",
            { expiresIn: "7d" }
        );

        // 5. response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                email: user.email,
            },
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};