import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export type TaskStatus = 'Backlog' | 'Pending' | 'In Review' | 'Approved' | 'Rejected' | 'Done' | 'In Progress';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';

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

interface MockData {
  tasks: TaskItem[];
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly _tasks = signal<TaskItem[]>([]);

  constructor(private readonly httpClient: HttpClient) {
    this.httpClient.get<MockData>('assets/mock/tasks.mock.json').subscribe((data) => {
      const normalized = (data.tasks || []).map((t) => ({
        ...t,
        // Map requester to assignee for search/display convenience
        requester: t.requester ?? t.assignee
      }));
      this._tasks.set(normalized);
    });
  }

  tasks = computed(() => this._tasks());
  statuses = computed<string[]>(() => {
    const s = new Set<string>();
    for (const t of this._tasks()) s.add(t.status);
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  });

  filterSort(list: TaskItem[], opts: { query: string; status: string; sort: { key: 'priority' | 'title' | 'requester' | 'status' | 'dueDate'; dir: 'asc' | 'desc' } | null; }): TaskItem[] {
    const q = (opts.query || '').toLowerCase();
    let result = list.filter(t => {
      const matchesQuery = !q || t.title.toLowerCase().includes(q) || (t.requester?.name?.toLowerCase().includes(q));
      const matchesStatus = !opts.status || t.status === opts.status;
      return matchesQuery && matchesStatus;
    });

    if (opts.sort) {
      const { key, dir } = opts.sort;
      const factor = dir === 'asc' ? 1 : -1;
      result = [...result].sort((a, b) => {
        if (key === 'requester') {
          return String(a.requester?.name ?? '').localeCompare(String(b.requester?.name ?? '')) * factor;
        }
        if (key === 'priority') {
          const order = { 'Low': 1, 'Medium': 2, 'High': 3, 'Critical': 4 } as const;
          return ((order[a.priority] ?? 0) - (order[b.priority] ?? 0)) * factor;
        }
        const va = (a as any)[key] ?? '';
        const vb = (b as any)[key] ?? '';
        return String(va).localeCompare(String(vb)) * factor;
      });
    }
    return result;
  }
}


