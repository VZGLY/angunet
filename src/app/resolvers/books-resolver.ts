import { ResolveFn } from '@angular/router';
import { LibraryService } from '../services/library-service';
import { inject } from '@angular/core';
import { subjectItem } from '../models/subject-item';

export const booksResolver: ResolveFn<subjectItem> = (route, state) => {

  let _libService : LibraryService = inject(LibraryService)

  return _libService.getAllLoveBooks()
};
