import { z } from 'zod';

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(50),
  createdAt: z.string().datetime(),
});

export const CreateCategorySchema = CategorySchema.omit({
  id: true,
  createdAt: true,
});

export type Category = z.infer<typeof CategorySchema>;
export type CreateCategory = z.infer<typeof CreateCategorySchema>;
