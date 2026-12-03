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


async function deleteTodo(req, res) {
    const { id } = req.params;

    const todo = await todoModel.findOneAndDelete({ _id: id, userId: req.user.id });

    res.status(200).json({    
        message: "Todo deleted successfully",
        todo
    })
}

async function updateTodo(req, res) {
    const { id } = req.params;

    const todo = await todoModel.findOneAndUpdate({
        _id: id,
        userId: req.user.id,
    }, req.body, { returnDocument: 'after', runValidators: true });

    res.status(200).json({
        message: "Todo updated successfully",
        todo
    })
}

module.exports = { createTodo, getTodos, deleteTodo, updateTodo };    