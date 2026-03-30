import express from "express"
import noteRouter from "./routes/note.routes.js"
import cors from "cors"
import path from "path"

const app = express()
app.use(express.json())
app.use(cors())
app.use(express.static("./public"))
app.use("/api" , noteRouter)

export default app