const User= require('../models/User');
const Ticket= require('../models/Ticket');

const getTickets= async (req,res)=>{
     
    // 1. Get the user using the ID from the JWT (req.user.id)
     const user = await User.findById(req.user._id);
     
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        // 2. Find tickets where the 'user' field matches the logged-in user's ID
        const tickets = await Ticket.find({ user: user._id });
        // 3. Return the tickets in the response
        if(tickets){
            return res.status(200).json(tickets);
        }

       
}
const createTicket=async (req,res)=>{

         // 1. STRICT CHECK: Admins cannot create tickets
         if (req.user.role === 'admin') {
            return res.status(403).json({ message: 'Admins cannot create tickets' });
        }

        const {product,description}=req.body;

        if(!product || !description){
            return res.status(400).json({Error:"One or more fields are missing"})
        }

    const user=await User.findById(req.user._id);
    if(!user){
        return res.status(400).json("No user found")
    }
     const ticket=await Ticket.create({
            user:user._id,
            product,
            description,
            status:'new'
        })

        return res.status(200).json(ticket);

}
const getTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    
    // Security Check: Does this ticket belong to the logged-in user?
    if (ticket.user.toString() !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'agent') {
      return res.status(401).json({ message: 'Not Authorized' });
    }

  res.status(200).json(ticket);
};


//delete ticket
const deleteTicket = async (req, res) => {

    // Find the ticket by ID
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  // Security Check - Does this ticket belong to the logged-in user?
  if (ticket.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(401).json({ message: 'Not Authorized' });
  }

  // Delete the ticket
  await ticket.deleteOne();

  res.status(200).json({ success: true });
};


// Update ticket
const updateTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (ticket.user.toString() !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'agent') {
    return res.status(401).json({ message: 'Not Authorized' });
  }

  // { new: true } returns the updated version of the document
  const updatedTicket = await Ticket.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true } 
  );

  res.status(200).json(updatedTicket);
};

//additional controller to get all tickets (for admin)
const getAllTickets = async (req, res) => {
    // 1. Fetch every ticket in the DB
    // .populate('user') is a PRO skill: It fills in the user details (name, email) 
    // instead of just showing the user ID.
    const tickets = await Ticket.find({}).populate('user', 'name email'); 
    
    res.status(200).json(tickets);
};


module.exports={
    getTickets,
    createTicket,
    getTicket,
    deleteTicket,
    updateTicket,
    getAllTickets
}
