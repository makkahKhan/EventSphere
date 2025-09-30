

const mongoose = require("mongoose");

const connectDb = async() => {
    try{
        await mongoose.connect("mongodb+srv://almakkahmalikkhan:eventsDb@cluster0.xcmf3yw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        console.log("mangodb connected successfully");
    }
    catch(error){
    console.log("error connecting" , error);
    }
}

module.exports = connectDb;