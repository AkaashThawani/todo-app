import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateTodoMutation, useUpdateTodoMutation } from '../store/apis/todosApi';
import { useGetCategoriesQuery } from '../store/apis/categoriesApi';
import { CreateTodoSchema, type Todo, type CreateTodo, type UpdateTodo } from '../schemas/todo';
import { Button, TextField, Dialog, DialogContent, DialogTitle, DialogActions, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useEffect } from 'react';

interface TodoFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingTodo?: Todo | null;
}

export function TodoForm({ isOpen, onClose, editingTodo }: TodoFormProps) {
  const [createTodo, { isLoading: isCreating }] = useCreateTodoMutation();
  const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation();
  const { data: categories = [] } = useGetCategoriesQuery();

  const isEditing = !!editingTodo;
  const isLoading = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTodo>({
    resolver: zodResolver(CreateTodoSchema),
  });

  // Reset form when editingTodo changes
  useEffect(() => {
    if (editingTodo) {
      reset({
        title: editingTodo.title,
        description: editingTodo.description || '',
        dueDate: editingTodo.dueDate || '',
        categoryId: editingTodo.categoryId || '',
        completed: editingTodo.completed,
      });
    } else {
      reset({
        title: '',
        description: '',
        dueDate: '',
        categoryId: '',
        completed: false,
      });
    }
  }, [editingTodo, reset]);

  const onSubmit = async (data: CreateTodo) => {
    try {
      if (isEditing && editingTodo) {
        await updateTodo({
          id: editingTodo.id,
          updates: data as UpdateTodo,
        });
      } else {
        await createTodo(data);
      }
      reset();
      onClose();
    } catch (error) {
      console.error('Failed to save todo:', error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEditing ? 'Edit Todo' : 'Add New Todo'}</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextField
            fullWidth
            label="Title"
            {...register('title')}
            error={!!errors.title}
            helperText={errors.title?.message}
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Category</InputLabel>
            <Select
              {...register('categoryId')}
              label="Category"
              defaultValue=""
            >
              <MenuItem value="">
                <em>No Category</em>
              </MenuItem>
              {Array.isArray(categories) && categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Description"
            {...register('description')}
            error={!!errors.description}
            helperText={errors.description?.message}
            multiline
            rows={3}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Due Date"
            type="date"
            {...register('dueDate')}
            error={!!errors.dueDate}
            helperText={errors.dueDate?.message}
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleSubmit(onSubmit)}
          variant="contained"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : isEditing ? 'Update Todo' : 'Add Todo'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
