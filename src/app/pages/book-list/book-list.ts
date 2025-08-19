import { Component, Inject, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { LibraryService } from '../../services/library-service';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { workItem } from '../../models/work-item';
import { subjectItem } from '../../models/subject-item';

@Component({
  selector: 'app-book-list',
  imports: [ RouterOutlet],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss'
})
export class BookList implements OnInit {
 private _libService : LibraryService = inject(LibraryService)

  private _router : Router = inject(Router)
  private _activatedRoute = inject(ActivatedRoute)

  works : WritableSignal<workItem[]> = signal([])

  ngOnInit(): void {
    let subItem : subjectItem = this._activatedRoute.snapshot.data["books"]

    this.works.set(subItem.works.map(x => {
          return {...x, key : x.key.substring(x.key.lastIndexOf("/") + 1)}
        }))
  } 

  toDetails(id : string){
    this._router.navigate(['book','details', id], {skipLocationChange : false})
  }
}
