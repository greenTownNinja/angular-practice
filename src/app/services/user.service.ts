import { Injectable } from '@angular/core';

export interface User {
  id: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private users: User[] = [
    { id: '1', name: 'Viswa Vardhan' },
    { id: '2', name: 'Bhavana' },
    { id: '3', name: 'Krishna' },
  ];

  getAll(): User[] {
    return this.users;
  }

  getById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }
}
