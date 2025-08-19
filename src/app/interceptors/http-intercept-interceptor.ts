import { HttpInterceptorFn } from '@angular/common/http';
import { LogService } from '../services/log-service';
import { inject } from '@angular/core';

export const httpInterceptInterceptor: HttpInterceptorFn = (req, next) => {

  let _logService : LogService = inject(LogService)

  // if (_logService.isLogged) {

  //   let cloneReq = req.clone({
  //     headers: req.headers.set("Authorization", "token " + _logService.getToken()),
  //   });

  //   return next(cloneReq)
    
  // }

  return next(req);
};
