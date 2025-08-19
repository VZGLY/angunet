import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { httpInterceptInterceptor } from './interceptors/http-intercept-interceptor';
import { providePrimeNG } from 'primeng/config';
import primeTheme from '../prime';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([httpInterceptInterceptor])),
    providePrimeNG({
      theme: {
        preset : primeTheme
      }
    })
  ]
};
