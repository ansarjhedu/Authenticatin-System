const jwt= require('jsonwebtoken');
const User= require('../models/User');

const protect=async (req,res,next)=>{
    let token;

    // 1. Read the token from the cookie
    token=req.cookies.token;
    if(token){
        try{
             // 2. Verify the token (Is it valid? Has it been tampered with?)
            const decoded= jwt.verify(token, process.env.JWT_SECRET);
             // 3. Find the user in DB using the ID inside the token
            // .select('-password') removes the password from the returned object for security reasons, we don't want to expose it.
            req.user=await User.findById(decoded.userId).select('-password');

             // 4. Move to the next middleware/controller
            next();
        }catch(error){
            console.error("Error in auth middleware:", error.message);
            res.status(401).json({message:"Not authorized, token failed"})  
        }
    }
    else{
        res.status(401).json({message:"Not authorized, no token"})
    }
}

    const authAdmin=async (req,res,next)=>{
            if(req.user && req.user.role === 'admin'){
            next();
        }else{
            res.status(403).json({message:"Not authorized as an admin"})
        }
            }

        // Checks if user is Agent OR Admin
const authorizeStaff = (req, res, next) => {
    if (req.user && (req.user.role === 'agent' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(403).json({message:"Not authorized as staff (Agent/Admin only)"});
    }
};
module.exports= {
    protect,
    authAdmin,
    authorizeStaff
};