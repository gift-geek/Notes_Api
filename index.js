const express = require ("express");
const cors = require ("cors");
const port = 5000;

const mongoose = require ("mongoose");
const router = require("./routes/noteRoute");
const live_url = "mongodb+srv://giftgeek:Character12345@cluster0.5d45nwo.mongodb.net/?appName=Cluster0";
const local_url = "mongodb://localhost:27017/NotesApp";
mongoose.connect(local_url)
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