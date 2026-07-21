import express from "express";
import sendMail from "../services/mailService.js";

const router = express.Router();

router.post("/send-email", async (req, res) => {
    const keys = Object.keys(req.body);
    console.log(req.body)
    const valid =
        keys.length === 3 &&
        keys.includes("name") &&
        keys.includes("email") &&
        keys.includes("feedback");

    if (!valid) {
        return res.status(400).json({
            success: false,
            message: "Invalid input."
        });
    }

    if (req.body.feedback === "") {
        return res.status(400).json({
            success: false,
            message: "Please write a feedback."
        })
    }

    try {
        const status = await sendMail(req.body);
        if (status === "OK")
            return res.json({
                success: true,
                message: "Email sent successfully."
            });
        else
            return res.json({
                success: status,
                message: "Email not sent. Please try again."
            })
    } catch (err) {
        return res.status(500).json({
            success: 'Fatal Error',
            message: err.message,
            code: err.code
        });
    }
});

export default router;

