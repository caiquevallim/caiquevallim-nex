import { TestBed } from '@angular/core/testing';
import { EditTaskModalComponent } from './edit-task.modal';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TaskItem } from '../../../../core/interfaces/task.interface';
import { UsersService } from '../../../users/services/users.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('EditTaskModalComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EditTaskModalComponent, HttpClientTestingModule],
      providers: [UsersService],
      schemas: [NO_ERRORS_SCHEMA]
    });
  });

  it('should pass task input to child form and proxy outputs', () => {
    const fixture = TestBed.createComponent(EditTaskModalComponent);
    const comp = fixture.componentInstance;
    const task: TaskItem = { uid: '1', title: 't', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' };
    comp.task = task;
    const closeSpy = spyOn(comp.close, 'emit');
    const submitSpy = spyOn(comp.submitTask, 'emit');
    fixture.detectChanges();

    const child = fixture.debugElement.children[0].componentInstance as any;
    expect(child.task).toEqual(task);
    child.close.emit();
    expect(closeSpy).toHaveBeenCalled();
    child.submitTask.emit(task);
    expect(submitSpy).toHaveBeenCalledWith(task);
  });
});


