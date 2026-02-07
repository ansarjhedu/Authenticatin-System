
const mongoose= require('mongoose');

const ticketSchema= new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    product:{
        type:String,
        enum:['iPhone','Macbook Pro','iMac','iPad'],
        required:true
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['new','open','in-progress','closed'],
        default:'new'
    },
},{timestamps:true});
module.exports= mongoose.model('Ticket', ticketSchema);