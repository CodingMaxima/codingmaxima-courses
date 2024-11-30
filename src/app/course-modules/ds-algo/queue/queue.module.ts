import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompletetreeComponent } from './completetree/completetree.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/shared-module/shared.module';
import { FirstnonrepeatingcharComponent } from './firstnonrepeatingchar/firstnonrepeatingchar.component';
import { Iplmatch2Component } from './iplmatch2/iplmatch2.component';
import { KthlargestsumComponent } from './kthlargestsum/kthlargestsum.component';
import { MaximumdiamondComponent } from './maximumdiamond/maximumdiamond.component';
import { MaximumcostropeComponent } from './maximumcostrope/maximumcostrope.component';
import { PriorityqueueComponent } from './priorityqueue/priorityqueue.component';
import { PrintinsortedorderComponent } from './printinsortedorder/printinsortedorder.component';
import { QueuetostackComponent } from './queuetostack/queuetostack.component';
import { ReversequeueComponent } from './reversequeue/reversequeue.component';
import { QueueimplComponent } from './queueimpl/queueimpl.component';
import { CirclequeueComponent } from './circlequeue/circlequeue.component';
import { DoubleendqueueComponent } from './doubleendqueue/doubleendqueue.component';



@NgModule({
  declarations: [
    CompletetreeComponent,
    FirstnonrepeatingcharComponent,
    Iplmatch2Component,
    KthlargestsumComponent,
    MaximumdiamondComponent,
    MaximumcostropeComponent,
    PriorityqueueComponent,
    PrintinsortedorderComponent,
    QueuetostackComponent,
    ReversequeueComponent,
    QueueimplComponent,
    CirclequeueComponent,
    DoubleendqueueComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forRoot([
      {path:"ds-algo/queue/queueimpl", component:QueueimplComponent},
      {path:"ds-algo/queue/completetree", component:CompletetreeComponent},
      {path:"ds-algo/queue/firstnonrepeatingchar", component:FirstnonrepeatingcharComponent},
      {path:"ds-algo/queue/iplmatch2", component:Iplmatch2Component},
      {path:"ds-algo/queue/iplmatch2", component:Iplmatch2Component},
      {path:"ds-algo/queue/kthlargestsum", component:KthlargestsumComponent},
      {path:"ds-algo/queue/maximumdiamond", component:MaximumdiamondComponent},
      {path:"ds-algo/queue/maximumcostrope", component:MaximumcostropeComponent},
      {path:"ds-algo/queue/priorityqueue", component:PriorityqueueComponent},
      {path:"ds-algo/queue/printinsortedorder", component:PrintinsortedorderComponent},
      {path:"ds-algo/queue/queuetostack", component:QueuetostackComponent},
      {path:"ds-algo/queue/reversequeue", component:ReversequeueComponent},
      {path:"ds-algo/queue/circlequeue", component:CirclequeueComponent},
      {path:"ds-algo/queue/doubleendqueue", component:DoubleendqueueComponent}
    ])
  ]
})
export class QueueModule { }
