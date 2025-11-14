import express from "express"
import dotenv from "dotenv"
import profilesroute from "./routers/profilesroute.js"


dotenv.config()
const PORT = process.env.PORT
const app = express()


app.use(express.static("public"))


app.use("/profiles", profilesroute)


app.listen(PORT,()=>
 console.log(`server running at PORT ${PORT} `)
)