const router = require('express').Router();
const employeeController = require('../controllers/employeeController');
const upload = require('../middleware/upload');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/submit', upload.single('certificate'), employeeController.createEmployee);
router.get('/', verifyToken, employeeController.getAllEmployees);

module.exports = router;