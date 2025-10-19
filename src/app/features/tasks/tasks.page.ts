import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TasksService } from './services/tasks.service';
import { TasksTableComponent } from './components/table/tasks-table';
import { TasksCardsComponent } from './components/cards/tasks.cards';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, FormsModule, TasksTableComponent, TasksCardsComponent],
  templateUrl: './tasks.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tasks.page.scss'
})
export class TasksPage {
  private readonly tasksService = inject(TasksService);

  readonly query = signal<string>('');
  readonly status = signal<string>('');
  readonly sort = signal<{ key: 'priority' | 'title' | 'requester' | 'status' | 'dueDate'; dir: 'asc' | 'desc' } | null>(null);
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(10);

  readonly statuses = this.tasksService.statuses;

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
  }
}


