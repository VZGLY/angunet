import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { LibraryService } from './services/library-service';
import { workItem } from './models/work-item';
import { Router, RouterOutlet } from '@angular/router';
import { Details } from "./details/details";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Details],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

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
    this._router.navigate(['details', id], {skipLocationChange : false})
  }
}
