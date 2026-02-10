console.log("INDEX.JS FILE LOADED");

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "khushi0798.be23@chitkara.edu.in";
console.log("EMAIL USED BY SERVER:", EMAIL);



async function askAI(question) {
    const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
            contents: [
                {
                    role: "user",
                    parts: [{ text: question }]
                }
            ]
        },
        {
            params: {
                key: process.env.GEMINI_API_KEY
            },
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    const text = response.data.candidates[0].content.parts[0].text;
    console.log("RAW GEMINI TEXT >>>", text);

    return text.replace(/[^a-zA-Z ]/g, "").split(" ").pop();;
}




app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL
    });
});


app.post("/bfhl", async (req, res) => {
    try {
        const body = req.body;

        if (body.fibonacci !== undefined) {
            const n = body.fibonacci;
            let fib = [0, 1];
            for (let i = 2; i < n; i++) {
                fib.push(fib[i - 1] + fib[i - 2]);
            }

            return res.json({
                is_success: true,
                official_email: EMAIL,
                data: fib.slice(0, n)
            });
        }

        if (body.prime !== undefined) {
            const isPrime = (num) => {
                if (num < 2) return false;
                for (let i = 2; i * i <= num; i++) {
                    if (num % i === 0) return false;
                }
                return true;
            };

            return res.json({
                is_success: true,
                official_email: EMAIL,
                data: body.prime.filter(isPrime)
            });
        }

        if (body.hcf !== undefined) {
            const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
            const result = body.hcf.reduce((acc, val) => gcd(acc, val));

            return res.json({
                is_success: true,
                official_email: EMAIL,
                data: result
            });
        }

        if (body.lcm !== undefined) {
            const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
            const lcm2 = (a, b) => (a * b) / gcd(a, b);
            const result = body.lcm.reduce((acc, val) => lcm2(acc, val));

            return res.json({
                is_success: true,
                official_email: EMAIL,
                data: result
            });
        }


        if (body.AI !== undefined) {
            const answer = await askAI(body.AI);

            return res.json({
                is_success: true,
                official_email: EMAIL,
                data: answer
            });
        }

        return res.status(400).json({
            is_success: false,
            message: "Invalid input"
        });

    } catch (err) {
        console.error("GEMINI ERROR:", err.response?.data || err.message);

        return res.status(500).json({
            is_success: false,
            message: "Server error"
        });
    }
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
