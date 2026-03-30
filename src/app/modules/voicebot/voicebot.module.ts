import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { VoicebotRoutingModule } from './voicebot-routing.module';
import { VoicebotComponent } from './voicebot.component';

@NgModule({
  declarations: [VoicebotComponent],
  imports: [CommonModule, VoicebotRoutingModule]
})
export class VoicebotModule {}
