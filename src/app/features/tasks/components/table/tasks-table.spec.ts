import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TasksTableComponent } from './tasks-table';
import { TaskItem } from '../../../../core/interfaces/task.interface';

describe('TasksTableComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TasksTableComponent],
      schemas: [NO_ERRORS_SCHEMA]
    });
  });

  function create(tasks: TaskItem[] = []): { fixture: any; comp: TasksTableComponent } {
    const fixture = TestBed.createComponent(TasksTableComponent);
    const comp = fixture.componentInstance;
    comp.tasks = tasks;
    comp.total = tasks.length;
    fixture.detectChanges();
    return { fixture, comp };
  }

  it('should cycle sort states on header click', () => {
    const { fixture, comp } = create();
    const th = fixture.debugElement.queryAll(By.css('th'))[0];
    const spy = spyOn(comp.sortChange, 'emit');
    th.triggerEventHandler('click', {});
    expect(spy).toHaveBeenCalledWith({ key: 'priority', dir: 'asc' });
    comp.sort = { key: 'priority', dir: 'asc' } as any;
    fixture.detectChanges();
    th.triggerEventHandler('click', {});
    expect(spy).toHaveBeenCalledWith({ key: 'priority', dir: 'desc' });
    comp.sort = { key: 'priority', dir: 'desc' } as any;
    fixture.detectChanges();
    th.triggerEventHandler('click', {});
    expect(spy).toHaveBeenCalledWith(null as any);
  });

  it('should emit rowClick when a row is clicked', () => {
    const task: TaskItem = { uid: '1', title: 't', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' };
    const { fixture, comp } = create([task]);
    const spy = spyOn(comp.rowClick, 'emit');
    const row = fixture.debugElement.query(By.css('tbody tr'));
    row.triggerEventHandler('click', {});
    expect(spy).toHaveBeenCalledWith(task);
  });

  it('pager should emit page changes', () => {
    const tasks = new Array(25).fill(0).map((_, i) => ({ uid: String(i), title: 't', description: '', status: 'Pending', priority: 'Low', dueDate: '', createdAt: '', updatedAt: '' } as TaskItem));
    const { fixture, comp } = create(tasks);
    comp.pageSize = 10;
    comp.page = 1;
    fixture.detectChanges();
    const prev = fixture.debugElement.query(By.css('.tasks-table__pager button[aria-label="Previous page"]'));
    const next = fixture.debugElement.query(By.css('.tasks-table__pager button[aria-label="Next page"]'));
    const spy = spyOn(comp.pageChange, 'emit');
    next.triggerEventHandler('click', {});
    expect(spy).toHaveBeenCalledWith(2);
  });
});


