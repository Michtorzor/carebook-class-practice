import { Router} from 'express'
import { protect, authorize } from '../middleware/authenticate.js';
import { allPayments, initializePayment, myPayments, myEarnings, refundPayment, revenueReport, verifyPayment } from '../controllers/paymentController.js';

const router = Router();

router.use(protect);

// Patient initialize Paystack Payment for a pending appointment.
router.post("/initialize", authorize("patient"), initializePayment);

// Patients verify a payment reference after returning from Paystack
router.get("/verify/:reference", authorize("patient"), verifyPayment);

// Patients view their own completed payment history.
router.get("/mine", authorize("patient"), myPayments);

// Doctors view earnings for their own accepted paid appointments
router.get("/earnings", authorize("doctor"), myEarnings);

// Admins view revenue grouped by period, doctor and specialty
router.get("/report", authorize("admin"), revenueReport);

// Admins view recent completed payment transactions
router.get("/", authorize("admin"), allPayments);

// Admins initiate a refund for an eligible payment
router.post("/:id/refund", authorize("admin"), refundPayment);

export default router;