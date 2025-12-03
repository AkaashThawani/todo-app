import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

export interface Data {
  todos: import('../schemas/todo').Todo[];
  categories: import('../schemas/category').Category[];
}

const defaultData: Data = {
  todos: [],
  categories: [],
};

const adapter = new JSONFile<Data>('db.json');
export const db = new Low(adapter, defaultData);

// Helper functions for CRUD operations
export const todoDb = {
  async findAll() {
    await db.read();
    return db.data.todos;
  },

  async findById(id: string) {
    await db.read();
    return db.data.todos.find((todo: import('../schemas/todo').Todo) => todo.id === id);
  },

  async create(todo: import('../schemas/todo').CreateTodo) {
    await db.read();
    const newTodo = {
      ...todo,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.data.todos.push(newTodo);
    await db.write();
    return newTodo;
  },

  async update(id: string, updates: Partial<import('../schemas/todo').Todo>) {
    await db.read();
    const index = db.data.todos.findIndex((todo: import('../schemas/todo').Todo) => todo.id === id);
    if (index === -1) return null;

    const currentTodo = db.data.todos[index];
    const now = new Date().toISOString();

    // Handle completedAt timestamp when completion status changes
    let completedAt = currentTodo.completedAt;
    if ('completed' in updates && updates.completed !== currentTodo.completed) {
      completedAt = updates.completed ? now : undefined;
    }

    db.data.todos[index] = {
      ...currentTodo,
      ...updates,
      completedAt,
      updatedAt: now,
    };
    await db.write();
    return db.data.todos[index];
  },

  async delete(id: string) {
    await db.read();
    const index = db.data.todos.findIndex((todo: import('../schemas/todo').Todo) => todo.id === id);
    if (index === -1) return false;

    db.data.todos.splice(index, 1);
    await db.write();
    return true;
  },
};

export const categoryDb = {
  async findAll() {
    await db.read();
    return db.data.categories;
  },

  async findById(id: string) {
    await db.read();
    return db.data.categories.find((category: import('../schemas/category').Category) => category.id === id);
  },

  async create(category: import('../schemas/category').CreateCategory) {
    await db.read();
    const newCategory = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    db.data.categories.push(newCategory);
    await db.write();
    return newCategory;
  },

  async delete(id: string) {
    await db.read();
    // Check if category has todos
    const hasTodos = db.data.todos.some((todo: import('../schemas/todo').Todo) => todo.categoryId === id);
    if (hasTodos) return false;

    const index = db.data.categories.findIndex((category: import('../schemas/category').Category) => category.id === id);
    if (index === -1) return false;

    db.data.categories.splice(index, 1);
    await db.write();
    return true;
  },
};
