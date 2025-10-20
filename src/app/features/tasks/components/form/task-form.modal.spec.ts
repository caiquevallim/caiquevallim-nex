import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA, computed, signal } from '@angular/core';
import { TaskFormModalComponent } from './task-form.modal';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { UsersService } from '../../../users/services/users.service';
import { OptionsService } from '../../../../core/services/options.service';

class UsersServiceMock {
  users = signal<any[]>([
    { id: 'u1', name: 'Jane', email: 'j@e.com', avatarUrl: '' },
    { id: 'u2', name: 'John', email: 'john@e.com', avatarUrl: '' },
  ]);
  currentUser = computed(() => this.users()[0]);
}

class OptionsServiceMock {
  getStatusOptions() { return [ { value: 'Pending', label: 'Pending' } ]; }
  getPriorityOptions() { return [ { value: 'Low', label: 'Low' } ]; }
}

describe('TaskFormModalComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TaskFormModalComponent, ReactiveFormsModule],
      providers: [
        { provide: UsersService, useClass: UsersServiceMock },
        { provide: OptionsService, useClass: OptionsServiceMock }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });
  });

  it('should patch form with task in edit mode', () => {
    const fixture = TestBed.createComponent(TaskFormModalComponent);
    const comp = fixture.componentInstance;
    const task: TaskItem = { uid: '1', title: 'Title', description: 'D', status: 'Pending', priority: 'Low', dueDate: new Date('2025-01-02').toISOString(), createdAt: '', updatedAt: '' };
    comp.mode = 'edit';
    comp.task = task;
    fixture.detectChanges();
    comp.ngOnInit();
    expect(comp.form.value.title).toBe('Title');
  });

  it('should emit submitTask with normalized task on submit', () => {
    const fixture = TestBed.createComponent(TaskFormModalComponent);
    const comp = fixture.componentInstance;
    const spy = spyOn(comp.submitTask, 'emit');
    comp.form.patchValue({ title: 'New', description: 'D', status: 'Pending', priority: 'Low', dueDate: '2025-01-03' });
    comp.submit();
    expect(spy).toHaveBeenCalled();
    const emitted = (spy.calls.mostRecent().args[0]) as TaskItem;
    expect(emitted.title).toBe('New');
    expect(emitted.uid).toMatch(/^T-/);
  });
});


