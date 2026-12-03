const express = require('express');
const todoController = require('../controllers/todo.controller');
const authMiddleware = require('../middlewares/auth.middleware');


const router = express.Router();

router.post('/todos', authMiddleware.authUser, todoController.createTodo);

router.get('/todos', authMiddleware.authUser, todoController.getTodos);

router.delete('/todos/:id', authMiddleware.authUser, todoController.deleteTodo);

router.patch('/todos/:id', authMiddleware.authUser, todoController.updateTodo);

module.exports = router;