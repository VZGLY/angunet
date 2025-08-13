import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { subjectItem } from '../models/subject-item';
import { Observable } from 'rxjs';
import { workItem } from '../models/work-item';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {

  private _baseUrl : string = "https://openlibrary.org"
  
  private _http : HttpClient = inject(HttpClient)

  getAllLoveBooks() : Observable<subjectItem>{
    return this._http.get<subjectItem>(`${this._baseUrl}/subjects/love.json`)
  }

  getDetails(id : string) : Observable<workItem>{
    return this._http.get<workItem>(`${this._baseUrl}/works/${id}.json`)
  }

}
