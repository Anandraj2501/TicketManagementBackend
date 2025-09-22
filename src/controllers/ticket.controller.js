import { Ticket } from "../models/ticket.model.js";

const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find(); // fetch all tickets
        res.status(200).json(tickets);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

const getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ message: "Ticket not found" });
        }
        res.status(200).json(ticket);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ ticketOwner: req.user._id }); // filter by owner
    res.status(200).json(tickets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const createTicket = async (req, res) => {
  try {
    const {
      serviceType,
      priority,
      email,
      phone,
      name,
    } = req.body;

    // create new ticket
    const ticket = await Ticket.create({
      serviceType,
      priority,
      email,
      phone,
      name,
      ticketOwner: req.user._id, // logged in user
    });

    res.status(201).json({
      message: "Ticket created successfully",
      ticket,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



export { getTickets,getTicketById ,getMyTickets, createTicket};