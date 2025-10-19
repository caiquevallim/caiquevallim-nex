import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { TaskFormModalComponent } from '../task-form/task-form.modal';

@Component({
  selector: 'app-edit-task-modal',
  standalone: true,
  imports: [CommonModule, TaskFormModalComponent],
  templateUrl: './edit-task.modal.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditTaskModalComponent {
  @Input() task!: TaskItem;
  @Output() close = new EventEmitter<void>();
  @Output() submitTask = new EventEmitter<TaskItem>();
}


