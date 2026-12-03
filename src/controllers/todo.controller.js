const todoModel = require('../models/todo.model');


async function createTodo(req, res) {
    const { title, description, status } = req.body;

    const todo = await todoModel.create({
        userId: req.user.id,
        title,
        description,
        status
    })

    res.status(201).json({    
        message: "Todo created successfully",
        todo
    })

}


async function getTodos(req, res) {
    const todos = await todoModel.find({ userId: req.user.id });

    res.status(200).json({    
        message: "Todos fetched successfully",
        todos
    })
}


module.exports = { createTodo, getTodos };    