import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { TaskItem } from '../../../../core/interfaces/task.interface';

@Component({
  selector: 'app-tasks-cards',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './tasks-cards.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tasks-cards.scss'
})
export class TasksCardsComponent {
  @Input() tasks: TaskItem[] | null = [];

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
}


