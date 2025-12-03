import { useState } from 'react';
import { TodoList } from '../components/TodoList';
import { TodoForm } from '../components/TodoForm';
import { CategoryForm } from '../components/CategoryForm';
import { Button, Card, FormControl, Select, MenuItem } from '@mui/material';
import { useGetCategoriesQuery } from '../store/apis/categoriesApi';
import type { Todo } from '../schemas/todo';

export function Dashboard() {
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [sortBy, setSortBy] = useState<'created' | 'due'>('created');
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const { data: categories = [] } = useGetCategoriesQuery();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Todo App</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <Button variant="contained" onClick={() => setIsFormOpen(true)}>
            Add Todo
          </Button>

          <Button variant="outlined" onClick={() => setIsCategoryFormOpen(true)}>
            Add Category
          </Button>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <div className="flex gap-2">
                <Button
                  variant={statusFilter === 'all' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatusFilter('all')}
                  fullWidth
                >
                  All
                </Button>
                <Button
                  variant={statusFilter === 'active' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatusFilter('active')}
                  fullWidth
                >
                  Active
                </Button>
                <Button
                  variant={statusFilter === 'completed' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatusFilter('completed')}
                  fullWidth
                >
                  Completed
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <FormControl fullWidth size="small">
                <Select
                  value={categoryFilter || ''}
                  onChange={(e) => setCategoryFilter(e.target.value || undefined)}
                  displayEmpty
                >
                  <MenuItem value="">
                    All Categories
                  </MenuItem>
                  {Array.isArray(categories) && categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Sort By</label>
              <div className="flex gap-2">
                <Button
                  variant={sortBy === 'created' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setSortBy('created')}
                  fullWidth
                >
                  Created
                </Button>
                <Button
                  variant={sortBy === 'due' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setSortBy('due')}
                  fullWidth
                >
                  Due Date
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Todo List */}
        <TodoList
          statusFilter={statusFilter}
          sortBy={sortBy}
          categoryFilter={categoryFilter}
          onEditTodo={setEditingTodo}
          onOpenForm={() => setIsFormOpen(true)}
        />

        {/* Todo Form */}
        <TodoForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTodo(null);
          }}
          editingTodo={editingTodo}
        />

        {/* Category Form */}
        <CategoryForm
          isOpen={isCategoryFormOpen}
          onClose={() => setIsCategoryFormOpen(false)}
        />
      </div>
    </div>
  );
}
