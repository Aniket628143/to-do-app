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


module.exports = { createTodo };    