import { Router} from 'express'
import { protect, authorize } from '../middleware/authenticate.js';
import { listAllDoctors, approveDoctor, rejectDoctor, adminStats, listUsers, setUserActive } from '../controllers/adminController.js';

const router = Router();

// Every route below needs a logged-in admin.
router.use(protect, authorize('admin'));

//admin routes
// Route to get all the doctors, including their approval status
router.get('/doctors', listAllDoctors);

// Route for admin to approve a doctor
router.patch('/doctors/:id/approve', approveDoctor);

// route for admin to reject a doctor
router.patch('/doctors/:id/reject', rejectDoctor);

// Route to get all the statistics
router.get('/stats', adminStats);

// Route for the admin to get and list all the registered users
router.get('/users', listUsers);

// Route for admin to enable or disable a user account by updating the active status
router.patch('/users/:id/active', setUserActive);

export default router;