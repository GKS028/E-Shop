import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'app-sort-header',
  templateUrl: './sort-header.component.html',
  styleUrls: ['./sort-header.component.css']
})
export class ShortHeaderComponent {

 

 readonly showOptions:number[]=[10,20,30,50,100];
 readonly sortOptions:any[]=[
  {
    name:'Featured',
    value:'featured'
  },
  {
    name:'Price:Low to High',
    value:'price_lth'
  },
{
    name:'Price:High to Low',
    value:'price_htl'
  },
{
    name:'Rating',
    value:'rating'
  },
{
    name:'Newest',
    value:'newest'
  }

  ];
@Input()  itemsToShow:number=10;
@Input()  sortBy:string='featured';
@Input() pageItems:number = 0;
@Output() sortHeaderChanges=new EventEmitter<any>();

itemsToShowChange(obj:MatSelectChange)
{
  this.itemsToShow=obj.value;
  this.applyChanges();
}

sortByChange(obj:MatSelectChange)
{
  this.sortBy=obj.value;
    this.applyChanges();
}
applyChanges()
{
  const sortFilter={
    itemsToShow:this.itemsToShow,
   sortBy: this.sortBy
  }
  this.sortHeaderChanges.emit(sortFilter);
}
  
}
