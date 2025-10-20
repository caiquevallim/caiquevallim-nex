import { TestBed } from '@angular/core/testing';
import { CreateTaskModalComponent } from './create-task.modal';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { UsersService } from '../../../users/services/users.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CreateTaskModalComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CreateTaskModalComponent, HttpClientTestingModule],
      providers: [UsersService],
      schemas: [NO_ERRORS_SCHEMA]
    });
  });

  it('should emit close and submitTask from child form outputs', () => {
    const fixture = TestBed.createComponent(CreateTaskModalComponent);
    const comp = fixture.componentInstance;
    const closeSpy = spyOn(comp.close, 'emit');
    const submitSpy = spyOn(comp.submitTask, 'emit');
    fixture.detectChanges();

    // Find child and invoke outputs directly via component instance
    const child = fixture.debugElement.children[0].componentInstance as any;
    child.close.emit();
    expect(closeSpy).toHaveBeenCalled();
    const task = { uid: 'x' } as any;
    child.submitTask.emit(task);
    expect(submitSpy).toHaveBeenCalledWith(task);
  });
});


