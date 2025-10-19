import { CommonModule } from '@angular/common';
import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject, OnInit} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskItem, TaskPriority, TaskStatus } from '../../../../core/interfaces/task.interface';
import { UsersService } from '../../../users/services/users.service';
import { OptionsService } from '../../../../core/services/options.service';
import { AutocompleteDropdownComponent, AutocompleteOption } from '../../../../shared/components/autocomplete-dropdown/autocomplete-dropdown';
import { SelectComponent, SelectOption } from '../../../../shared/components/select/select';

@Component({
  selector: 'app-task-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AutocompleteDropdownComponent, SelectComponent],
  templateUrl: './task-form.modal.html',
  styleUrl: './task-form.modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskFormModalComponent implements OnInit {
  @Input() mode: 'create' | 'edit' = 'create';
  @Input() task?: TaskItem;
  @Output() close = new EventEmitter<void>();
  @Output() submitTask = new EventEmitter<TaskItem>();

  readonly usersService = inject(UsersService);
  private readonly fb = inject(FormBuilder);
  private readonly options = inject(OptionsService);

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    status: ['Backlog' as TaskStatus, Validators.required],
    priority: ['Medium' as TaskPriority, Validators.required],
    dueDate: [''],
    assignee: [undefined as TaskItem['assignee'] | undefined],
  });

  ngOnInit() {
    if (this.task) {
      const dateOnly = this.task.dueDate ? new Date(this.task.dueDate).toISOString().slice(0, 10) : '';
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        status: this.task.status,
        priority: this.task.priority,
        dueDate: dateOnly,
        assignee: this.task.assignee
      });
    }
  }

  get userOptions(): AutocompleteOption[] {
    return this.usersService.users().map(u => ({ value: u, label: u.name, logoUrl: u.avatarUrl }));
  }
  get statusOptions() { return this.options.getStatusOptions(); }
  get priorityOptions() { return this.options.getPriorityOptions(); }

  submit() {
    if (this.form.invalid) return;
    const now = new Date().toISOString();
    const v = this.form.getRawValue();
    const dueISO = v.dueDate ? new Date(v.dueDate).toISOString() : now;
    const uid = this.mode === 'edit' && this.task ? this.task.uid : `T-${Math.floor(Math.random()*100000)}`;
    const createdAt = this.mode === 'edit' && this.task ? this.task.createdAt : now;
    const task: TaskItem = {
      uid,
      title: v.title,
      description: v.description,
      status: v.status,
      priority: v.priority,
      dueDate: dueISO,
      createdAt,
      updatedAt: now,
      requester: this.usersService.currentUser() ?? undefined,
      assignee: v.assignee
    };
    this.submitTask.emit(task);
  }
}


