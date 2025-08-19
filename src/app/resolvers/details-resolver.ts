import { ResolveFn } from '@angular/router';
import { LibraryService } from '../services/library-service';
import { inject } from '@angular/core';
import { workItem } from '../models/work-item';

export const detailsResolver: ResolveFn<workItem> = (route, state) => {
  let _libService : LibraryService = inject(LibraryService)

  return _libService.getDetails(route.params["id"])
};
