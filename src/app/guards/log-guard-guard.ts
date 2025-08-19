import { CanActivateFn, Router } from '@angular/router';
import { LogService } from '../services/log-service';
import { inject } from '@angular/core';

export const logGuardGuard: CanActivateFn = (route, state) => {
  let _logService : LogService = inject(LogService)
  let _router : Router = inject(Router)

  if (_logService.isLogged) {
    return true;
  }

  _router.navigate(['login'])
  return false;
};
