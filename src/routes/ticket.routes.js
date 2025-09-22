import { Router } from "express";
import { createTicket, getMyTickets, getTicketById, getTickets } from "../controllers/ticket.controller.js";
import { protect } from "../middlewares/authMiddleware.js";
const router = Router();

router.route("/tickets").get(protect,getTickets);
router.route("/tickets/:id").get(protect,getTicketById);
router.route("/mytickets").get(protect,getMyTickets);
router.route("/createTicket").post(protect,createTicket);

export default router;
