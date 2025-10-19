import { UserSummary } from '../types/user.types';
import type { TaskPriority, TaskStatus } from '../types/task.types';
export type { TaskPriority, TaskStatus } from '../types/task.types';

export interface TaskItem {
  uid: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  requester?: UserSummary;
  assignee?: UserSummary;
}


