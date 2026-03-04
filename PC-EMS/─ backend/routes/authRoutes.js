const router = require('express').Router();
const authController = require('../controllers/authController');
const { verifyToken, isSuperAdmin } = require('../middleware/authMiddleware');

router.post('/login', authController.login);
router.post('/register-admin', verifyToken, isSuperAdmin, authController.registerAdmin);

module.exports = router;