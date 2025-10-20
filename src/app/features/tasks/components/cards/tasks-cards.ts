import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { PillComponent } from '../../../../shared/components/pill/pill';
import { StatusClassPipe } from '../../../../shared/pipes/status-class.pipe';
import { PriorityClassPipe } from '../../../../shared/pipes/priority-class.pipe';

@Component({
  selector: 'app-tasks-cards',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, PillComponent, StatusClassPipe, PriorityClassPipe],
  templateUrl: './tasks-cards.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tasks-cards.scss'
})
export class TasksCardsComponent {
  @Input() tasks: TaskItem[] | null = [];
  @Output() rowClick = new EventEmitter<TaskItem>();
}


