import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ClinicRoutingModule } from './clinic-routing.module';
import { ClinicComponent } from './clinic.component';

@NgModule({
  declarations: [ClinicComponent],
  imports: [CommonModule, ClinicRoutingModule]
})
export class ClinicModule {}
