const express = require('express');
const router= express.Router();
const {getTickets, createTicket, getTicket, updateTicket, deleteTicket,getAllTickets}= require('../controllers/ticketController');
const { protect,authAdmin,authorizeStaff } = require('../middleware/auth');

router.route('/')
  .get(protect, getTickets)
  .post(protect, createTicket);
  
  // NEW ROUTE for admin to get all tickets
 router.get('/all', protect, authorizeStaff, getAllTickets);

  // NEW ROUTES for /:id
router.route('/:id')
  .get(protect, getTicket)
  .delete(protect, deleteTicket)
  .put(protect, updateTicket);

  module.exports= router;