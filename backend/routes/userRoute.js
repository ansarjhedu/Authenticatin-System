const express = require('express');
const router= express.Router();
const {registerUser,loginUser, logoutUser,getUserProfile,getAllUsers,getUserById,deleteUserById,updateUserById}= require('../controllers/userController');
const { protect, authAdmin } = require('../middleware/auth');

router.post('/register', registerUser);
router.get('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/profile',protect, getUserProfile);

//admin routes
router.get('/all-users', protect,authAdmin, getAllUsers);

router.route('/:id')
.get(protect,authAdmin,getUserById)
.delete(protect,authAdmin,deleteUserById)
.put(protect,authAdmin,updateUserById);

module.exports= router;