// const mongoose=require("mongoose");
// const conn=async()=>{
//     try{
//      await mongoose.connect(`${process.env.URI}`)
//      console.log("Connected to Database")
//     }catch(error){
//         console.log(error);
//     }
// }
// conn();
const mongoose = require("mongoose");

const conn = async () => {
  try {
    if (!process.env.URI) {
      throw new Error("MongoDB URI not found in .env");
    }

    await mongoose.connect(process.env.URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
  }
};

conn();
