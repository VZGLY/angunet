import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { LibraryService } from '../../services/library-service';
import { Router, RouterOutlet } from '@angular/router';
import { workItem } from '../../models/work-item';

@Component({
  selector: 'app-book-list',
  imports: [ RouterOutlet],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss'
})
export class BookList implements OnInit {
 private _libService : LibraryService = inject(LibraryService)

  private _router : Router = inject(Router)

  works : WritableSignal<workItem[]> = signal([])

  ngOnInit(): void {
    this._libService.getAllLoveBooks().subscribe({
      next : (subject) => {

        this.works.set(subject.works.map(x => {
          return {...x, key : x.key.substring(x.key.lastIndexOf("/") + 1)}
        }));
      }
    })
  } 

  toDetails(id : string){
    this._router.navigate(['book','details', id], {skipLocationChange : false})
  }
}
