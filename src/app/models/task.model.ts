
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: number;
  title: string;
  subject: string;
  description?: string;
  dueDate?: string;
  priority?: TaskPriority;
  completed: boolean;
  updatedAt: number;
}
