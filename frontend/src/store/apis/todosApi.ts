import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Todo, CreateTodo, UpdateTodo } from '../../schemas/todo';

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/api' }),
  tagTypes: ['Todos'],
  endpoints: (builder) => ({
    getTodos: builder.query<
      Todo[],
      { status?: 'all' | 'active' | 'completed'; sort?: 'created' | 'due'; category?: string }
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params.status && params.status !== 'all') {
          searchParams.append('status', params.status);
        }
        if (params.sort) searchParams.append('sort', params.sort);
        if (params.category) searchParams.append('category', params.category);
        return `todos?${searchParams.toString()}`;
      },
      transformResponse: (response: { success: boolean; data: Todo[] }) => response.data,
      providesTags: ['Todos'],
    }),
    createTodo: builder.mutation<Todo, CreateTodo>({
      query: (todo) => ({
        url: 'todos',
        method: 'POST',
        body: todo,
      }),
      invalidatesTags: ['Todos'],
    }),
    updateTodo: builder.mutation<Todo, { id: string; updates: UpdateTodo }>({
      query: ({ id, updates }) => ({
        url: `todos/${id}`,
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: ['Todos'],
    }),
    deleteTodo: builder.mutation<void, string>({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Todos'],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todosApi;
