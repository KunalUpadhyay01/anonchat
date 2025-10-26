const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    Message:{
        type:String,
        required:true,
    },
    
},{timestamps:true})

module.exports = MessageSchema