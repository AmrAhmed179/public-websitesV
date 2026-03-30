import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MatamComponent } from './matam.component';

const routes: Routes = [
  {
    path: '',
    component: MatamComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MatamRoutingModule {}

