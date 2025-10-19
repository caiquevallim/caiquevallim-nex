import { Injectable, computed, signal } from '@angular/core';
import { TaskPriority, TaskStatus } from '../types/task.types';

@Injectable({ providedIn: 'root' })
export class OptionsService {
  private readonly _statuses = signal<TaskStatus[]>(['Backlog', 'Pending', 'In Review', 'In Progress', 'Approved', 'Rejected', 'Done']);
  private readonly _priorities = signal<TaskPriority[]>(['Low', 'Medium', 'High', 'Critical']);

  readonly statuses = computed(() => this._statuses());
  readonly priorities = computed(() => this._priorities());

  getStatusOptions() { return this._statuses().map(s => ({ value: s, label: s })); }
  getPriorityOptions() { return this._priorities().map(p => ({ value: p, label: p })); }
}


