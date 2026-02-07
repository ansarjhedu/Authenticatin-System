const mongoose = require ('mongoose');
//const Schema= mongoose.Schema();
const bcrypt= require('bcrypt')

const userSchema= new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Name is required"],
    },
     email:{
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: true
    },
    password:{
        type: String,
        required: [true, "Password is required"],
        minlength:6
    },
     role:{
        type: String,
        required: [true, "role is required"],
        default: 'customer'
    }
},{timestamps:true})

userSchema.pre( 'save',async function(next){
    if(!this.isModified('password')){
        next();
    }
    const salt= await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
})

userSchema.methods.comparePassword=async function(enteredPassword){
    return bcrypt.compare(enteredPassword,this.password)
}

module.exports=mongoose.model('User',userSchema);