import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { KaxRoutingModule } from './kax-routing.module';
import { KaxComponent } from './kax.component';

@NgModule({
  declarations: [KaxComponent],
  imports: [CommonModule, KaxRoutingModule]
})
export class KaxModule {}
