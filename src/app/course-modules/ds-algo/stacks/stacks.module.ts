import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StackimplementationComponent } from './stackimplementation/stackimplementation.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/shared-module/shared.module';
import { SpirallevelorderComponent } from './spirallevelorder/spirallevelorder.component';
import { MaxrectangleComponent } from './maxrectangle/maxrectangle.component';
import { NextgreaterComponent } from './nextgreater/nextgreater.component';
import { ParenthesismacherComponent } from './parenthesismacher/parenthesismacher.component';
import { QueuetwostackComponent } from './queuetwostack/queuetwostack.component';
import { SortastackComponent } from './sortastack/sortastack.component';
import { LargestAreaOfHistogramComponent } from './largestareaofhistogram/largestareaofhistogram.component';
import { StackusingqueueComponent } from './stackusingqueue/stackusingqueue.component';
import { StockspanComponent } from './stockspan/stockspan.component';
import { CelebratyproComponent } from './celebratypro/celebratypro.component';



@NgModule({
  declarations: [
    StackimplementationComponent,
    SpirallevelorderComponent,
    MaxrectangleComponent,
    NextgreaterComponent,
    ParenthesismacherComponent,
    QueuetwostackComponent,
    SortastackComponent,
    LargestAreaOfHistogramComponent,
    StackusingqueueComponent,
    StockspanComponent,
    CelebratyproComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forRoot([
      {path:"ds-algo/stacks/stackimplementation", component:StackimplementationComponent},
      {path:"ds-algo/stacks/spirallevelorder", component:SpirallevelorderComponent},
      {path:"ds-algo/stacks/maxrectangle", component:MaxrectangleComponent},
      {path:"ds-algo/stacks/nextgreater", component:NextgreaterComponent},
      {path:"ds-algo/stacks/parenthesismacher", component:ParenthesismacherComponent},
      {path:"ds-algo/stacks/queuetwostack", component:QueuetwostackComponent},
      {path:"ds-algo/stacks/sortastack", component:SortastackComponent},
      {path:"ds-algo/stacks/largestareaofhistogram", component:LargestAreaOfHistogramComponent},
      {path:"ds-algo/stacks/stackusingqueue", component:StackusingqueueComponent},
      {path:"ds-algo/stacks/stockspan", component:StockspanComponent},
      {path:"ds-algo/stacks/celebratypro", component:CelebratyproComponent},
      
     
      
    ])
  ]
})
export class StacksModule { }
