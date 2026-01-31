const mongoose=require("mongoose")
const chatSchema=new mongoose.Schema({
       from:{
        type:String,
        required:true
       },
       To:{
         type:String,
         required:true
       },
       Msg:{
        type:String,
        maxlength:50
       },
       Created_at:{
        type:Date,
        required:true
       },
       Updated_at:{
         type:Date,
       }
});

const Chats=mongoose.model("Chats",chatSchema)
module.exports=Chats