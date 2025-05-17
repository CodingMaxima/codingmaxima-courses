import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/shared-module/shared.module';
import { MatrixAdditionComponent } from './matrix-addition/matrix-addition.component';
import { MatrixTransposeComponent } from './matrix-transpose/matrix-transpose.component';
import { MatrixMultiplicationComponent } from './matrix-multiplication/matrix-multiplication.component';
import { MatrixDiagonalSumComponent } from './matrix-diagonal-sum/matrix-diagonal-sum.component';
import { IdentityMatrixComponent } from './identity-matrix/identity-matrix.component';
import { RotateBy90degComponent } from './rotate-by90deg/rotate-by90deg.component';
import { SetMatrixZeroesComponent } from './set-matrix-zeroes/set-matrix-zeroes.component';
import { BoundaryTraversalComponent } from './boundary-traversal/boundary-traversal.component';
import { ZigZagTraversalComponent } from './zig-zag-traversal/zig-zag-traversal.component';
import { SudokuValidatorComponent } from './sudoku-validator/sudoku-validator.component';



@NgModule({
  declarations: [
    MatrixAdditionComponent,
    MatrixTransposeComponent,
    MatrixMultiplicationComponent,
    MatrixDiagonalSumComponent,
    IdentityMatrixComponent,
    RotateBy90degComponent,
    SetMatrixZeroesComponent,
    BoundaryTraversalComponent,
    ZigZagTraversalComponent,
    SudokuValidatorComponent
  ],
    imports: [
      CommonModule,
      SharedModule,
      RouterModule.forRoot([
        {path:"ds-algo/twod-array/matrix-addition", component:MatrixAdditionComponent},
        {path:"ds-algo/twod-array/matrix-transpose", component:MatrixTransposeComponent},
        {path:"ds-algo/twod-array/matrix-multiplication", component:MatrixMultiplicationComponent},
        {path:"ds-algo/twod-array/matrix-diagonal-sum", component:MatrixDiagonalSumComponent},
        {path:"ds-algo/twod-array/identity-matrix", component:IdentityMatrixComponent},
        {path:"ds-algo/twod-array/rotate-by90deg", component:RotateBy90degComponent},
        {path:"ds-algo/twod-array/set-matrix-zeroes", component:SetMatrixZeroesComponent},
        {path:"ds-algo/twod-array/boundary-traversal", component:BoundaryTraversalComponent},
        {path:"ds-algo/twod-array/zig-zag-traversal", component:ZigZagTraversalComponent},
        {path:"ds-algo/twod-array/sudoku-validator", component:SudokuValidatorComponent},
      ])
    ]
})
export class TwodArrayModule { }
