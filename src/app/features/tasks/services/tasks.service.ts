import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { TaskItem } from '../../../core/interfaces/task.interface';
import { UsersService } from '../../users/services/users.service';
import { SessionStorageService } from '../../../core/services/session-storage.service';

interface MockData {
  tasks: TaskItem[];
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly _tasks = signal<TaskItem[]>([]);
  readonly isLoading = signal<boolean>(true);

  private readonly STORAGE_KEY = 'tasks:list:v1';

  constructor(private readonly httpClient: HttpClient, private readonly usersService: UsersService, private readonly storage: SessionStorageService) {
    const cached = this.storage.getItem<TaskItem[]>(this.STORAGE_KEY);
    if (cached && cached.length) {
      this._tasks.set(cached);
      this.isLoading.set(false);
    } else {
      this.httpClient.get<MockData>('assets/mock/tasks.mock.json').subscribe((data) => {
        const normalized = (data.tasks || []).map((t) => ({
          ...t,
          // Default requester to a random user (simulated logged-in) if missing
          requester: t.requester ?? t.assignee
        }));
        setTimeout(() => {
          this._tasks.set(normalized);
          this.isLoading.set(false);
          this.storage.setItem(this.STORAGE_KEY, normalized);
        }, 5000);
      });
    }
  }

  tasks = computed(() => this._tasks());
  statuses = computed<string[]>(() => {
    const s = new Set<string>();
    for (const t of this._tasks()) s.add(t.status);
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  });

  filterSort(list: TaskItem[], opts: { query: string; status: string; sort: { key: 'priority' | 'title' | 'assignee' | 'status' | 'dueDate'; dir: 'asc' | 'desc' } | null; }): TaskItem[] {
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
        if (key === 'assignee') {
          return String(a.assignee?.name ?? '').localeCompare(String(b.assignee?.name ?? '')) * factor;
        }
        if (key === 'priority') {
          const order: Record<string, number> = { 'Low': 1, 'Medium': 2, 'High': 3, 'Critical': 4 };
          return ((order[a.priority as string] ?? 0) - (order[b.priority as string] ?? 0)) * factor;
        }
        const va = (a as any)[key] ?? '';
        const vb = (b as any)[key] ?? '';
        return String(va).localeCompare(String(vb)) * factor;
      });
    }
    return result;
  }

  createTask(task: TaskItem) {
    this.isLoading.set(true);
    const list = this._tasks();
    const requester = task.requester ?? this.usersService.currentUser() ?? null;
    setTimeout(() => {
      const next = [{ ...task, requester: requester ?? undefined }, ...list];
      this._tasks.set(next);
      this.storage.setItem(this.STORAGE_KEY, next);
      this.isLoading.set(false);
    }, 1000);
  }

  updateTask(updated: TaskItem) {
    this.isLoading.set(true);
    const list = this._tasks();
    setTimeout(() => {
      const next = list.map(t => t.uid === updated.uid ? { ...t, ...updated, updatedAt: new Date().toISOString() } : t);
      this._tasks.set(next);
      this.storage.setItem(this.STORAGE_KEY, next);
      this.isLoading.set(false);
    }, 1000);
  }
}


