import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { TasksService } from './services/tasks.service';
import { TasksTableComponent } from './components/table/tasks-table';
import { TasksCardsComponent } from './components/cards/tasks-cards';
import { CreateTaskModalComponent } from './components/create-task/create-task.modal';
import { UsersService } from '../users/services/users.service';
import { EditTaskModalComponent } from './components/edit-task/edit-task.modal';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TasksTableComponent, TasksCardsComponent, CreateTaskModalComponent, EditTaskModalComponent],
  templateUrl: './tasks.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tasks.page.scss'
})
export class TasksPage {
  private readonly tasksService = inject(TasksService);
  readonly usersService = inject(UsersService);
  private readonly fb = inject(FormBuilder);

  readonly query = signal<string>('');
  readonly status = signal<string>('');
  readonly sort = signal<{ key: 'priority' | 'title' | 'assignee' | 'status' | 'dueDate'; dir: 'asc' | 'desc' } | null>(null);
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(10);
  readonly isCreateOpen = signal<boolean>(false);
  readonly isEditOpen = signal<boolean>(false);
  readonly selectedTask = signal<any | null>(null);

  readonly statuses = this.tasksService.statuses;
  readonly isLoading = this.tasksService.isLoading;

  readonly filtersForm = this.fb.group({
    query: this.query(),
    status: this.status()
  });

  readonly filtered = computed(() => this.tasksService.filterSort(
    this.tasksService.tasks(),
    { query: this.query(), status: this.status(), sort: this.sort() }
  ));

  readonly pagedTasks = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  readonly totalPages = computed(() => {
    const total = this.filtered().length;
    const size = this.pageSize();
    return Math.max(1, Math.ceil(total / size));
  });

  prev() { this.page.set(Math.max(1, this.page() - 1)); }
  next() { this.page.set(Math.min(this.totalPages(), this.page() + 1)); }

  constructor() {
    effect(() => {
      // Reset to first page on filter/sort change
      this.filtered();
      this.page.set(1);
    });

    this.filtersForm.valueChanges.subscribe(v => {
      this.query.set(v.query ?? '');
      this.status.set(v.status ?? '');
    });
  }

  openCreate() { this.isCreateOpen.set(true); }
  closeCreate() { this.isCreateOpen.set(false); }
  onCreate(task: any) {
    this.tasksService.createTask(task);
    this.closeCreate();
  }

  onRowClick(task: any) {
    this.selectedTask.set(task);
    this.isEditOpen.set(true);
  }
  closeEdit() { this.isEditOpen.set(false); this.selectedTask.set(null); }
  onEdit(task: any) {
    this.tasksService.updateTask(task);
    this.closeEdit();
  }
}


