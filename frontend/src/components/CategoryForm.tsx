import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateCategoryMutation } from '../store/apis/categoriesApi';
import { CreateCategorySchema, type CreateCategory } from '../schemas/category';
import { Button, TextField, Dialog, DialogContent, DialogTitle, DialogActions } from '@mui/material';

interface CategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryForm({ isOpen, onClose }: CategoryFormProps) {
  const [createCategory, { isLoading }] = useCreateCategoryMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCategory>({
    resolver: zodResolver(CreateCategorySchema),
    defaultValues: {
      name: '',
    },
  });

  const onSubmit = async (data: CreateCategory) => {
    try {
      await createCategory(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Create New Category</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextField
            fullWidth
            label="Category Name"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
            margin="normal"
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
          {isLoading ? 'Creating...' : 'Create Category'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
