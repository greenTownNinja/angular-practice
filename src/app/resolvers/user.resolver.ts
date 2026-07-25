import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { User, UserService } from '../services/user.service';

// Functional resolver: fetches the user before the route activates, so the
// component never has to render a "loading" state for this data.
export const userResolver: ResolveFn<User | undefined> = (route) => {
  const userService = inject(UserService);
  return userService.getById(route.paramMap.get('id')!);
};
