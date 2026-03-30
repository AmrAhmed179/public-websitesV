import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { MatamRoutingModule } from './matam-routing.module';
import { MatamComponent } from './matam.component';

@NgModule({
  declarations: [MatamComponent],
  imports: [CommonModule, MatamRoutingModule]
})
export class MatamModule {}

