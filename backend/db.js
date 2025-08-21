import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/chatapp");
        console.log("DB connected");
    }catch(err){
        console.log("Error",err);
    }
}

export default connectDB;