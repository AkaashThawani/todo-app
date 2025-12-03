import type { Todo } from '../schemas/todo';
import type { Category } from '../schemas/category';
import { Checkbox, IconButton } from '@mui/material';
import { Delete, Edit, CalendarToday, AccessTime, CheckCircle } from '@mui/icons-material';
import {
  isOverdue,
  getDaysOverdue,
  getDueDateStatus,
  formatDueDate,
  formatDateTime,
  formatRelativeTime,
} from '../utils/dateUtils';

interface TodoItemProps {
  todo: Todo;
  categories: Category[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, categories, onToggle, onEdit, onDelete }: TodoItemProps) {
  const category = categories.find(cat => cat.id === todo.categoryId);
  const overdueStatus = isOverdue(todo.dueDate, todo.completed);
  const dueDateStatus = getDueDateStatus(todo.dueDate, todo.completed);

  // Determine border and background colors based on state
  const getBorderColor = () => {
    if (overdueStatus) return 'border-red-500';
    if (todo.completed) return 'border-green-200';
    return 'border-gray-200';
  };

  const getBackgroundColor = () => {
    if (overdueStatus) return 'bg-red-50';
    if (todo.completed) return 'bg-green-50';
    return 'bg-white';
  };

  // Get color for due date text
  const getDueDateColor = () => {
    switch (dueDateStatus) {
      case 'overdue':
        return 'text-red-600';
      case 'urgent':
        return 'text-orange-600';
      case 'warning':
        return 'text-yellow-600';
      case 'safe':
        return 'text-green-600';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className={`rounded-lg border-2 ${getBorderColor()} ${getBackgroundColor()} p-4 shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <div className="pt-1">
          <Checkbox
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            sx={{
              padding: 0,
              '&.Mui-checked': {
                color: todo.completed ? '#10b981' : undefined,
              },
            }}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className={`text-lg font-semibold mb-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {todo.title}
          </h3>

          {/* Description */}
          {todo.description && (
            <p className="text-sm text-gray-600 mb-3 whitespace-pre-wrap">
              {todo.description}
            </p>
          )}

          {/* Status Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            {/* Completion Status Badge */}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                todo.completed
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {todo.completed ? 'Completed' : 'Active'}
            </span>

            {/* Category Badge */}
            {category && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {category.name}
              </span>
            )}

            {/* Overdue Warning Badge */}
            {overdueStatus && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                ⚠️ OVERDUE by {getDaysOverdue(todo.dueDate!)} {getDaysOverdue(todo.dueDate!) === 1 ? 'day' : 'days'}
              </span>
            )}
          </div>

          {/* Timestamp Information */}
          <div className="space-y-1.5">
            {/* Due Date */}
            {todo.dueDate && (
              <div className="flex items-center gap-1.5 text-xs">
                <CalendarToday sx={{ fontSize: 14 }} className={getDueDateColor()} />
                <span className={`font-medium ${getDueDateColor()}`}>
                  {formatDueDate(todo.dueDate, todo.completed)}
                </span>
              </div>
            )}

            {/* Completed Timestamp */}
            {todo.completed && todo.completedAt && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <CheckCircle sx={{ fontSize: 14 }} className="text-green-600" />
                <span className="font-medium text-green-700">Completed:</span>
                <span>{formatDateTime(todo.completedAt)}</span>
              </div>
            )}

            {/* Created and Updated Timestamps */}
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <AccessTime sx={{ fontSize: 14 }} />
                <span>Created: {formatRelativeTime(todo.createdAt)}</span>
              </div>
              
              {todo.updatedAt !== todo.createdAt && (
                <>
                  <span className="text-gray-400">•</span>
                  <span>Updated: {formatRelativeTime(todo.updatedAt)}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1 pt-1">
          <IconButton
            size="small"
            onClick={() => onEdit(todo)}
            className="hover:bg-gray-100"
            sx={{ padding: '6px' }}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDelete(todo.id)}
            className="hover:bg-red-50"
            sx={{ padding: '6px', color: '#dc2626' }}
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
