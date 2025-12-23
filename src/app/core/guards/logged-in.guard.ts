import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthState } from '@auth/auth.state';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, skip, take } from 'rxjs';

export const isLoggedInGuard: CanActivateFn = () => {
  const router = inject(Router);

  const authState = inject(AuthState);

  return toObservable(authState.user).pipe(
    filter(user => user !== undefined),
    map(user => {
        return user
            ? true
            : router.createUrlTree(['/login']);
    })
  )
};