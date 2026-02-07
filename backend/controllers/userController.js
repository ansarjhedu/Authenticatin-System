const User= require('../models/User');
const generateToken= require('../utils/generateToken');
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

            // 1. Find user by email
        // We need the password here to compare, but remember we set select: false in the model?
        // So we explicitly ask for it using .select('+password') if we needed it, 
        // but verifyPassword methods usually handle this differently. 
        // Standard findOne returns the document. 
            const user= await User.findOne({email}).select('+password');
            if(!user){
                return res.status(400).json({message:"Invalid credentials"})
            }
            
            const isPasswordMatch= await user.comparePassword(password);
            
            
            if(user && isPasswordMatch){
                // Generate token and set cookie
                generateToken(res,user._id);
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

    const logoutUser = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0) // Expire immediately
    });
    res.status(200).json({ message: 'Logged out successfully' });
};


const getUserProfile = async (req, res) => {
    // req.user was set by our middleware! We don't need to query DB again.
    const user = {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role // We will need this later for RBAC
    };
    res.status(200).json(user);
};


    const getAllUsers= async (req,res)=>{
        try {
            const users= await User.find({}).select('-password');
            res.status(200).json(users);
        } catch (error) {
            console.error("Error in geting All Users:", error.message);
        }
    }

    const getUserById= async (req,res)=>{
        try {
            if(!req.user && !req.user.role==='admin'){
                return res.status(400).json("Not Authorized")
            }
            const user=await User.findById(req.params.id);
            console.log(user)
            if(!user){
                return res.status(404).json("No user found with this Id")
            }

            res.status(200).json(user);
        }catch(error){
            console.log("Error:",error.message)
        }
    }

    const deleteUserById= async (req,res)=>{
         try {
            if(!req.user && !req.user.role==='admin'){
                return res.status(400).json("Not Authorized")
            }
            const user=await User.findByIdAndDelete(req.params.id);
            if(!user){
                return res.status(404).json("No user found with this Id")
            }

            res.status(200).json({succes:true, message:'User has been deleted successfuly'});
        }catch(error){
            console.log("Error:",error.message)
        }

    }

        const updateUserById= async (req,res)=>{
         try {
            const {role}=req.body;

            if(!role ){
                return res.status(400).json('One or more fields are missing')
            }


            if(!req.user && !req.user.role==='admin'){
                return res.status(400).json("Not Authorized")
            }

            const userExist= await User.findById(req.params.id);
            if(!userExist){
                return res.status(404).json("No user found with this id")
            }
            const updatedUser=await User.findByIdAndUpdate(
                req.params.id,
                req.body,
                {new:true}
            ).select('-password')
            
            if(!updatedUser){
                return res.status(404).json("Could not update the user")
            }

            res.status(200).json({succes:true, message:'User has been deleted successfuly',updatedUser});
        }catch(error){
            console.log("Error:",error.message)
        }

    }
module.exports={
    registerUser,
    loginUser,
    logoutUser,
    getUserProfile,
    getAllUsers,
    getUserById,
    deleteUserById,
    updateUserById
}