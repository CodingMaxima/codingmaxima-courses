import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DsAlgoModule } from './ds-algo/ds-algo.module';
import { FreeVersionModule } from './free-version/free-version.module';

const modules = [
  DsAlgoModule,
  FreeVersionModule
]

@NgModule({
  declarations: [
    
  ],
  imports: [
    CommonModule,
    
  ],
  exports: [
    ...modules
  ]
})
export class CourseCmModule { }
