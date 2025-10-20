import { TestBed } from '@angular/core/testing';
import { TasksCardsComponent } from './tasks-cards';

describe('TasksCardsComponent', () => {
  it('should render a card for each task', () => {
    TestBed.configureTestingModule({ imports: [TasksCardsComponent] });
    const fixture = TestBed.createComponent(TasksCardsComponent);
    const comp = fixture.componentInstance;
    comp.tasks = [
      { uid: '1', title: 'A', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' },
      { uid: '2', title: 'B', description: '', status: 'Approved', priority: 'High', dueDate: '', createdAt: '', updatedAt: '' }
    ] as any;
    fixture.detectChanges();
    const els = fixture.nativeElement.querySelectorAll('.tasks-cards__item');
    expect(els.length).toBe(2);
  });
});


