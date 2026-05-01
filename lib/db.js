import mongoose from 'mongoose'
let connected=false;
const connectedDb=async()=>{

mongoose.set('strictQuery',true);
 
if(connected)  return;
try{
    
    await mongoose.connect(process.env.MONGO_URL);
    connected=true;
    console.log("MongoDB connected")
}catch(err){
    console.log(err)
}}
export default connectedDb





