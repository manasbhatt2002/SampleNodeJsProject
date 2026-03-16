import mongoose from "mongoose"

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/new-nodes")
        console.log("The database has been connected successfully")
    }catch(error){
        console.error("The database is unable to get connected",error)
    }
}

export default connectDB