import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CxComponent } from './cx.component';

const routes: Routes = [
  {
    path: '',
    component: CxComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CxRoutingModule {}
