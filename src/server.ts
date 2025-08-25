import express from "express"
import mainUrlRouter from "./routers/mainUrl.router"

const app = express()
const port = 3333

app.use(express.json())
app.use(mainUrlRouter)

app.get("/", (req, res) => {
  res.send("Hello World!!")
})

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})
