import { Component, inject, OnChanges, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LibraryService } from '../services/library-service';
import { workItem } from '../models/work-item';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-details',
  imports: [JsonPipe],
  templateUrl: './details.html',
  styleUrl: './details.scss'
})
export class Details implements OnInit {
  
  private _activatedRoute : ActivatedRoute = inject(ActivatedRoute)

  private _libService : LibraryService = inject(LibraryService)

  private _id! : string;

  work : WritableSignal<workItem | undefined> = signal(undefined)
  
  ngOnInit(): void {

    this._activatedRoute.params.subscribe(() => this.refresh());
    
  }

  refresh(){
    this._id = this._activatedRoute.snapshot.params["id"]
    this._libService.getDetails(this._id).subscribe({
      next : (data) => {
        this.work.set(data)
      }
    })
  }
}
