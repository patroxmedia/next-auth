import mongoose from "mongoose";

export async function connect() {
    try{

mongoose.connect(process.env.MONGO_URI!);
const connection = mongoose.connection;
connection.on("connected",()=>{
    console.log("connected to database");
})

connection.on("error",(err)=>{
    console.log("error connecting to database" + err);
    process.exit();
})
    }catch(err){
        console.log('something went wrong with the connection db ');
        console.log(err);
    }
}