import express from "express"
import OpenAI from "openai"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const client = new OpenAI({apiKey: process.env.OPENAI_API_KEY})

app.post("/translate", async (req, res) => {
 
    const { text, language } = req.body

    console.log("Request body:", req.body)
 
    try {
        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: `Translate this text to ${language}: ${text}`
        })
        console.log("OpenAI response:", JSON.stringify(response, null, 2))

        const translation = response.output?.[0]?.content?.[0]?.text || "Error: empty"
        
        res.json({ translation })
    } catch (err) {
        console.error(err)
        res.status(500).json({ translation: "Error: Could not translate" })
    }
})

app.listen(5000, () => {console.log("Server running on http://localhost:5000");})