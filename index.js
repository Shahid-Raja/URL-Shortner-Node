const express=require("express");
const urlRoute=require("./routes/url");
const {connectToMongoDB}=require("./connect");
const URL=require("./models/url");

const app=express();
const PORT=8001;

connectToMongoDB("mongodb://localhost/short-url")
.then(()=>console.log("MongoDB connected"))

app.use(express.json())
app.get("/:shortId",async(req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId
    },{
        $push:{
            visitHistory:{
                timestamp: Date.now()
            },
        },
    });
    res.redirect(entry.redirectURL)
})
app.use("/url",urlRoute);

app.listen(PORT,()=>console.log(`Server started at port: ${PORT}`));
