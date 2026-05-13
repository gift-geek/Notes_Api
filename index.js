require("dotenv").config();
const express = require ("express");
const cors = require ("cors");
const port = process.env.PORT || 5000;

const mongoose = require ("mongoose");
const router = require("./routes/noteRoute");
const live_url = process.env.LIVE_URL;
const local_url = process.env.LOCAL_URL;
mongoose.connect(live_url)
.then(()=> console.log("MongoDB Connected"))
.catch((err)=> console.log("Connection Error", err));

const app = express();
app.use(cors())
app.use(express.json());
app.use("/notes", router)

app.get("/notes", (req,res)=>{
	res.send("Hello, Welcome To Notes App")
});

app.listen(port, ()=>{
	console.log(`Server is runnin on port ${port}`)
});