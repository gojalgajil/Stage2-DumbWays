import Express = require("express")
import router from './routes/post-route'

const app = Express()
const PORT = 3000

app.use("/api/v1", router)

app.listen(PORT, ()=>{
    console.log("server is running")
})