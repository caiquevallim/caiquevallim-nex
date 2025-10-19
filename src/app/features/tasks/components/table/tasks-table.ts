import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, TrackByFunction } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { PillComponent } from '../../../../shared/components/pill/pill';
import { StatusClassPipe } from '../../../../shared/pipes/status-class.pipe';
import { PriorityClassPipe } from '../../../../shared/pipes/priority-class.pipe';

type SortKey = 'priority' | 'title' | 'assignee' | 'status' | 'dueDate';

@Component({
  selector: 'app-tasks-table',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, PillComponent, StatusClassPipe, PriorityClassPipe],
  templateUrl: './tasks-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tasks-table.scss'
})
export class TasksTableComponent {
  @Input() tasks: TaskItem[] | null = [];
  @Input() total = 0;
  @Input() sort: { key: SortKey; dir: 'asc' | 'desc' } | null = null;
  @Input() page = 1;
  @Input() pageSize = 10;
  @Input() loading = false;
  @Output() sortChange = new EventEmitter<{ key: SortKey; dir: 'asc' | 'desc' } | null>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() rowClick = new EventEmitter<TaskItem>();

  readonly trackByUid: TrackByFunction<TaskItem> = (_: number, t: TaskItem) => t.uid;

  get totalPages(): number {
    return Math.max(1, Math.ceil((this.total || 0) / this.pageSize));
  }

  toggleSort(key: SortKey) {
    if (!this.sort || this.sort.key !== key) {
      this.sortChange.emit({ key, dir: 'asc' });
    } else if (this.sort.dir === 'asc') {
      this.sortChange.emit({ key, dir: 'desc' });
    } else {
      this.sortChange.emit(null);
    }
  }

  ariaSort(key: SortKey): 'ascending' | 'descending' | 'none' {
    if (!this.sort || this.sort.key !== key) return 'none';
    return this.sort.dir === 'asc' ? 'ascending' : 'descending';
  }

  caret(key: SortKey): string {
    if (!this.sort || this.sort.key !== key) return '';
    return this.sort.dir === 'asc' ? '▲' : '▼';
  }

  prev() { if (this.page > 1) this.pageChange.emit(this.page - 1); }
  next() { if (this.page < this.totalPages) this.pageChange.emit(this.page + 1); }

  statusColor(status: string): string {
    switch (status) {
      case 'Approved': return '#23c19a';
      case 'In Review': return '#7a9aff';
      case 'In Progress': return '#7a9aff';
      case 'Pending': return '#f5a524';
      case 'Rejected': return '#e5484d';
      case 'Done': return '#23c19a';
      default: return 'var(--color-muted)';
    }
  }

  // classFrom pipe replaces class computation helpers
}


