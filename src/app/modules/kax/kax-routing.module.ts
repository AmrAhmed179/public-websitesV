import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { KaxComponent } from './kax.component';

const routes: Routes = [
  {
    path: '',
    component: KaxComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class KaxRoutingModule {}
