import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { VoicebotComponent } from './voicebot.component';

const routes: Routes = [
  {
    path: '',
    component: VoicebotComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VoicebotRoutingModule {}
