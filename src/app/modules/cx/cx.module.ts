import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { CxRoutingModule } from './cx-routing.module';
import { CxComponent } from './cx.component';

@NgModule({
  declarations: [CxComponent],
  imports: [CommonModule, CxRoutingModule]
})
export class CxModule {}
