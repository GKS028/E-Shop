import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {
  @Input() pageItems!: number;
  @Input() currentPage: number = 0;
  @Input() pageSize!: number;

  @Output() pageChange = new EventEmitter<number>();

  get totalPages(): number {
    return Math.ceil(this.pageItems / this.pageSize);
  }

  getPaginationArray(): number[] {
    const pages: number[] = [];

    if (this.totalPages <= 5) {
      for (let i = 0; i < this.totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    if (this.currentPage <= 2) {
      return [0, 1, 2, 3, 4, -1, this.totalPages - 1];
    }

    if (this.currentPage >= this.totalPages - 3) {
      return [0, -1, this.totalPages - 4, this.totalPages - 3, this.totalPages - 2, this.totalPages - 1];
    }

    return [0, -1, this.currentPage - 1, this.currentPage, this.currentPage + 1, -1, this.totalPages - 1];
  }

  onPageChange(pageIndex: number): void {
    if (pageIndex >= 0 && pageIndex < this.totalPages) {
      this.currentPage = pageIndex;
      this.pageChange.emit(pageIndex);
    }
  }
}
