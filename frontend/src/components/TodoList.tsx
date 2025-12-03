import { useGetTodosQuery, useUpdateTodoMutation, useDeleteTodoMutation } from '../store/apis/todosApi';
import { useGetCategoriesQuery } from '../store/apis/categoriesApi';
import { TodoItem } from './TodoItem';
import { Card, CardContent } from '@mui/material';
import type { Todo } from '../schemas/todo';

interface TodoListProps {
  statusFilter: 'all' | 'active' | 'completed';
  sortBy: 'created' | 'due';
  categoryFilter?: string;
  onEditTodo: (todo: Todo) => void;
  onOpenForm: () => void;
}

export function TodoList({ statusFilter, sortBy, categoryFilter, onEditTodo, onOpenForm }: TodoListProps) {
  const { data: todos = [], isLoading, error } = useGetTodosQuery({
    status: statusFilter,
    sort: sortBy,
    category: categoryFilter,
  });

  const { data: categories = [] } = useGetCategoriesQuery();

  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const handleToggle = async (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      await updateTodo({
        id,
        updates: { completed: !todo.completed },
      });
    }
  };

  const handleEdit = (todo: Todo) => {
    onEditTodo(todo);
    onOpenForm();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(id);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading todos...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error loading todos</div>;
  }

  if (todos.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-gray-600">No todos found. Create your first todo!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          categories={categories}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
