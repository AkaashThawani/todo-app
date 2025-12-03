import { Router } from 'express';
import { categoryDb } from '../db';
import { validateRequest } from '../middleware/validation';
import { CreateCategorySchema } from '../schemas/category';

const router = Router();

// GET /api/categories - Get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await categoryDb.findAll();
    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories',
    });
  }
});

// POST /api/categories - Create new category
router.post('/', validateRequest(CreateCategorySchema), async (req, res) => {
  try {
    const category = await categoryDb.create(req.body);
    res.status(201).json({
      success: true,
      data: category,
      message: 'Category created successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create category',
    });
  }
});

// DELETE /api/categories/:id - Delete category
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await categoryDb.delete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Category not found or has associated todos',
      });
    }

    res.json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete category',
    });
  }
});

export default router;
