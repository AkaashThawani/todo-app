import { Router } from 'express';
import { todoDb } from '../db';
import { validateRequest } from '../middleware/validation';
import { CreateTodoSchema, UpdateTodoSchema } from '../schemas/todo';

const router = Router();

// GET /api/todos - Get all todos with optional filtering and sorting
router.get('/', async (req, res) => {
  try {
    const { status, sort, category } = req.query;

    let todos = await todoDb.findAll();

    // Filter by status
    if (status === 'active') {
      todos = todos.filter(todo => !todo.completed);
    } else if (status === 'completed') {
      todos = todos.filter(todo => todo.completed);
    }

    // Filter by category
    if (category && typeof category === 'string') {
      todos = todos.filter(todo => todo.categoryId === category);
    }

    // Sort
    if (sort === 'due') {
      todos.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
    } else if (sort === 'created') {
      todos.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    res.json({
      success: true,
      data: todos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos',
    });
  }
});

// POST /api/todos - Create new todo
router.post('/', validateRequest(CreateTodoSchema), async (req, res) => {
  try {
    const todo = await todoDb.create(req.body);
    res.status(201).json({
      success: true,
      data: todo,
      message: 'Todo created successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
    });
  }
});

// PUT /api/todos/:id - Update todo
router.put('/:id', validateRequest(UpdateTodoSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await todoDb.update(id, req.body);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
      });
    }

    res.json({
      success: true,
      data: todo,
      message: 'Todo updated successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
    });
  }
});

// DELETE /api/todos/:id - Delete todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await todoDb.delete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
      });
    }

    res.json({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
    });
  }
});

export default router;
