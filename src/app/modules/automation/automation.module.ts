import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { AutomationRoutingModule } from './automation-routing.module';
import { AutomationComponent } from './automation.component';

@NgModule({
  declarations: [AutomationComponent],
  imports: [CommonModule, AutomationRoutingModule]
})
export class AutomationModule {}
