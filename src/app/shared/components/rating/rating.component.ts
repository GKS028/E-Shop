import { Component, Input } from '@angular/core';
import { OnInit } from '@angular/core';
@Component({
  selector: 's-rating',
  templateUrl: './rating.component.html',
  styleUrls: ['./rating.component.css']
})
export class RatingComponent implements OnInit {
  @Input() rating: number = 0;

  ngOnInit(): void {
    this.rating = this.rating > 5 ? 5 : Math.floor(this.rating);
  }

  // Template helper: returns an array of length n for *ngFor
  getArray(n: number): any[] {
    const len = Math.max(0, Math.floor(n));
    return new Array(len);
  }
}
