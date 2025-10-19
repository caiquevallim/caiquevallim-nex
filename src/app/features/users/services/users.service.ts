import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { UserSummary } from '../../../core/types/user.types';

interface MockUsersResponse {
  users: UserSummary[];
}

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly _users = signal<UserSummary[]>([]);
  private readonly _currentUser = signal<UserSummary | null>(null);

  constructor(private readonly httpClient: HttpClient) {
    this.httpClient.get<MockUsersResponse>('assets/mock/tasks.mock.json').subscribe((data) => {
      const list = data.users || [];
      this._users.set(list);
      if (!this._currentUser()) {
        const idx = Math.floor(Math.random() * (list.length || 1));
        this._currentUser.set(list[idx] || null);
      }
    });
  }

  users = computed(() => this._users());
  currentUser = computed(() => this._currentUser());
}


