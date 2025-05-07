import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared-module/shared.module';
import { RouterModule } from '@angular/router';
import { LinearSearchComponent } from './linear-search/linear-search.component';
import { BinarySearchComponent } from './binary-search/binary-search.component';
import { FirstOccurenceofElementComponent } from './first-occurenceof-element/first-occurenceof-element.component';
import { SearchInRotatedSortedArrayComponent } from './search-in-rotated-sorted-array/search-in-rotated-sorted-array.component';
import { MinEleInRotatedSortedArrayComponent } from './min-ele-in-rotated-sorted-array/min-ele-in-rotated-sorted-array.component';
import { FindPeakElementComponent } from './find-peak-element/find-peak-element.component';
import { NumberOfOccurenceComponent } from './number-of-occurence/number-of-occurence.component';
import { InfiniteSortedArrayComponent } from './infinite-sorted-array/infinite-sorted-array.component';
import { SingleElementComponent } from './single-element/single-element.component';
import { BookAllocationComponent } from './book-allocation/book-allocation.component';



@NgModule({
  declarations: [
    LinearSearchComponent,
    BinarySearchComponent,
    FirstOccurenceofElementComponent,
    SearchInRotatedSortedArrayComponent,
    MinEleInRotatedSortedArrayComponent,
    FindPeakElementComponent,
    NumberOfOccurenceComponent,
    InfiniteSortedArrayComponent,
    SingleElementComponent,
    BookAllocationComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forRoot([
      {path:"ds-algo/searching/linear-search", component:LinearSearchComponent},
      {path:"ds-algo/searching/binary-search", component:BinarySearchComponent},
      {path:"ds-algo/searching/first-occurenceof-element", component:FirstOccurenceofElementComponent},
      {path:"ds-algo/searching/search-in-rotated-sorted-array", component:SearchInRotatedSortedArrayComponent},
      {path:"ds-algo/searching/min-ele-in-rotated-sorted-array", component:MinEleInRotatedSortedArrayComponent},
      {path:"ds-algo/searching/find-peak-element", component:FindPeakElementComponent},
      {path:"ds-algo/searching/number-of-occurence", component:NumberOfOccurenceComponent},
      {path:"ds-algo/searching/infinite-sorted-array", component:InfiniteSortedArrayComponent},
      {path:"ds-algo/searching/single-element", component:SingleElementComponent},
      {path:"ds-algo/searching/book-allocation", component:BookAllocationComponent},
    ])

  ]
})
export class SearchingModule { }
