import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { computed, signal } from '@angular/core';
import { TasksService } from './tasks.service';
import { TaskItem } from '../../../core/interfaces/task.interface';
import { SessionStorageService } from '../../../core/services/session-storage.service';
import { UsersService } from '../../users/services/users.service';

class SessionStorageServiceMock {
  store = new Map<string, unknown>();
  getItem<T>(key: string): T | null { return (this.store.get(key) as T) ?? null; }
  setItem<T>(key: string, value: T): void { this.store.set(key, value); }
  removeItem(key: string): void { this.store.delete(key); }
}

class UsersServiceMock {
  private readonly _current = signal<any>({ id: 'u1', name: 'Jane Doe', email: 'jane@example.com' });
  currentUser = computed(() => this._current());
}

describe('TasksService', () => {
  let http: HttpTestingController;
  let storage: SessionStorageServiceMock;

  const sampleTasks: TaskItem[] = [
    { uid: 'T-1', title: 'Alpha', description: '', status: 'Pending', priority: 'Medium', dueDate: new Date('2025-01-01').toISOString(), createdAt: '1', updatedAt: '1', assignee: { id: 'a1', name: 'A', email: 'a@e.com' } },
    { uid: 'T-2', title: 'Beta', description: '', status: 'Approved', priority: 'High', dueDate: new Date('2025-02-01').toISOString(), createdAt: '1', updatedAt: '1' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TasksService,
        { provide: SessionStorageService, useClass: SessionStorageServiceMock },
        { provide: UsersService, useClass: UsersServiceMock }
      ]
    });
    http = TestBed.inject(HttpTestingController);
    storage = TestBed.inject(SessionStorageService) as unknown as SessionStorageServiceMock;
  });

  afterEach(() => {
    http.verify();
  });

  it('should initialize from cache if available', () => {
    const key = 'tasks:list:v1';
    storage.setItem(key, sampleTasks);
    const service = TestBed.inject(TasksService);
    expect(service.isLoading()).toBeFalse();
    expect(service.tasks().length).toBe(2);
  });

  it('should fetch and normalize tasks when cache is empty', fakeAsync(() => {
    // Fresh TestBed without cache
    const service = TestBed.inject(TasksService);
    const req = http.expectOne('assets/mock/tasks.mock.json');
    req.flush({ tasks: sampleTasks });

    // Simulate 5s delay set in service
    tick(5000);
    expect(service.isLoading()).toBeFalse();
    expect(service.tasks().length).toBe(2);
    // requester should default to assignee if missing
    const second = service.tasks()[1];
    expect(second.requester).toEqual(second.assignee ?? undefined);
  }));

  it('filterSort should filter by query, status, and sort by priority order', fakeAsync(() => {
    const service = TestBed.inject(TasksService);
    // Avoid active HTTP by satisfying constructor
    const req = http.expectOne('assets/mock/tasks.mock.json');
    req.flush({ tasks: [] });
    tick(5000);
    const list = [
      { ...sampleTasks[0], priority: 'Low' as const, title: 'Zed' },
      { ...sampleTasks[1], priority: 'Critical' as const, title: 'Alpha' }
    ];
    const sorted = service.filterSort(list, { query: '', status: '', sort: { key: 'priority', dir: 'asc' } });
    expect(sorted[0].priority).toBe('Low');
    const filteredDesc = service.filterSort(list, { query: '', status: 'Approved', sort: { key: 'priority', dir: 'desc' } });
    expect(filteredDesc[0].priority).toBe('Critical');
  }));

  it('createTask should enqueue and persist new task', fakeAsync(() => {
    const key = 'tasks:list:v1';
    storage.setItem(key, sampleTasks);
    const service = TestBed.inject(TasksService);
    // No HTTP expected due to cache
    spyOn(storage, 'setItem').and.callThrough();
    service.createTask(sampleTasks[0]);
    expect(service.isLoading()).toBeTrue();
    tick(1000);
    expect(service.isLoading()).toBeFalse();
    expect(service.tasks()[0].uid).toBe('T-1');
    expect(storage.setItem).toHaveBeenCalled();
  }));

  it('updateTask should merge fields and persist', fakeAsync(() => {
    const key = 'tasks:list:v1';
    storage.setItem(key, sampleTasks);
    const service = TestBed.inject(TasksService);
    spyOn(storage, 'setItem').and.callThrough();
    service.updateTask({ ...sampleTasks[0], title: 'Updated' });
    expect(service.isLoading()).toBeTrue();
    tick(1000);
    expect(service.isLoading()).toBeFalse();
    expect(service.tasks()[0].title).toBe('Updated');
    expect(storage.setItem).toHaveBeenCalled();
  }));
});


