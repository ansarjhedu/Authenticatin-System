const User= require('../models/User');

const registerUser=async (req,res)=>{
    try {
        const {name, email, password, role}= req.body;

        if(!name || !email || !password || !role){
            return res.status(400).json({message:"All fields are required"})
        }

        const existingRegister= await User.findOne({email});
        if(existingRegister){
           return res.status(400).json({ message: 'User with this email already exists' })  
        }

        const user= await User.create({
            name,
            email,
            password,
            role:role || 'customer',
            message: "Welcome to our platform! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out. Happy exploring!"
        })

        if(!user){
           return res.status(400).json({message:"Somethinf bad happened"})
        }
        else{
            res.status(201).json({
                id:user._id,
                name: user.name,
                email:user.email,
                role:user.role
            })
        }
    } catch (error) {
        console.error("Error in registerUser:", error.message);
    }
}

    const loginUser=async (req,res)=>{
        try {
            const {email,password}= req.body;   
            if(!email || !password){
               return res.status(400).json({message:"All fields are required"})
            }
            const user= await User.findOne({email});
            if(!user){
                return res.status(400).json({message:"Invalid credentials"})
            }
            
            const isPasswordMatch= await user.comparePassword(password);
            if(!isPasswordMatch){
               return res.status(400).json({message:"Invalid credentials"})
            }
            res.status(200).json({
                id:user._id,
                name: user.name,
                email:user.email,
                role:user.role,
                message: "Login successful! Welcome back to our platform. We're glad to see you again. If you have any questions or need assistance, feel free to reach out. Enjoy your experience!"
            })
        } catch (error) {
            console.error("Error in loginUser:", error.message);
        }
    }

module.exports={
    registerUser,
    loginUser
}