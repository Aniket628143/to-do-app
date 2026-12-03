const express = require('express');
const todoController = require('../controllers/todo.controller');
const authMiddleware = require('../middlewares/auth.middleware');


const router = express.Router();

router.post('/todos', authMiddleware.authUser, todoController.createTodo);



module.exports = router;