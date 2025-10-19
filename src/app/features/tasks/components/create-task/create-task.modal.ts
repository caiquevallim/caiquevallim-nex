import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Output, inject } from '@angular/core';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { TaskFormModalComponent } from '../task-form/task-form.modal';

@Component({
  selector: 'app-create-task-modal',
  standalone: true,
  imports: [CommonModule, TaskFormModalComponent],
  templateUrl: './create-task.modal.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateTaskModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() submitTask = new EventEmitter<TaskItem>();
}


