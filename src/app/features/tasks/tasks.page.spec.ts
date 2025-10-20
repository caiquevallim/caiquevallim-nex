import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA, computed, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TasksPage } from './tasks.page';
import { TaskItem } from '../../core/interfaces/task.interface';
import { TasksService } from './services/tasks.service';
import { UsersService } from '../users/services/users.service';

class TasksServiceMock {
  private readonly _tasks = signal<TaskItem[]>([
    { uid: '1', title: 'Alpha', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' },
    { uid: '2', title: 'Beta', description: '', status: 'Approved', priority: 'High', dueDate: '', createdAt: '', updatedAt: '' }
  ]);
  tasks = computed(() => this._tasks());
  isLoading = signal(false);
  statuses = computed(() => ['Approved', 'Pending']);
  filterSort(list: TaskItem[], opts: any) { return list; }
  createTask = jasmine.createSpy('createTask');
  updateTask = jasmine.createSpy('updateTask');
}

class UsersServiceMock {
  currentUser() { return { id: 'u1', name: 'Jane', email: 'j@e.com' }; }
}

describe('TasksPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TasksPage, ReactiveFormsModule],
      providers: [
        { provide: TasksService, useClass: TasksServiceMock },
        { provide: UsersService, useClass: UsersServiceMock }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });
  });

  it('should update filters on form change', () => {
    const fixture = TestBed.createComponent(TasksPage);
    fixture.detectChanges();
    const input = fixture.debugElement.query(By.css('input[formControlName="query"]')).nativeElement as HTMLInputElement;
    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    const comp = fixture.componentInstance;
    expect(comp.query()).toBe('abc');
  });

  it('should open and close create modal', () => {
    const fixture = TestBed.createComponent(TasksPage);
    const comp = fixture.componentInstance;
    comp.openCreate();
    expect(comp.isCreateOpen()).toBeTrue();
    comp.closeCreate();
    expect(comp.isCreateOpen()).toBeFalse();
  });

  it('should call service on create and edit then close modals', () => {
    const fixture = TestBed.createComponent(TasksPage);
    const comp = fixture.componentInstance;
    const service = TestBed.inject(TasksService) as unknown as TasksServiceMock;
    const task: TaskItem = { uid: 'x', title: 't', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' };
    comp.onCreate(task);
    expect(service.createTask).toHaveBeenCalledWith(task);
    expect(comp.isCreateOpen()).toBeFalse();
    comp.onEdit(task);
    expect(service.updateTask).toHaveBeenCalledWith(task);
    expect(comp.isEditOpen()).toBeFalse();
  });
});


