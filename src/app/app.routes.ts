import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'main',
    loadChildren: () => import('./modules/main/main.module').then((m) => m.MainModule)
  },
  {
    path: 'education',
    loadChildren: () => import('./modules/education/education.module').then((m) => m.EducationModule)
  },
  {
    path: 'clinic',
    loadChildren: () => import('./modules/clinic/clinic.module').then((m) => m.ClinicModule)
  },
  {
    path: 'automation',
    loadChildren: () => import('./modules/automation/automation.module').then((m) => m.AutomationModule)
  },
  {
    path: 'cx',
    loadChildren: () => import('./modules/cx/cx.module').then((m) => m.CxModule)
  },
  {
    path: 'voicebot',
    loadChildren: () => import('./modules/voicebot/voicebot.module').then((m) => m.VoicebotModule)
  },
  {
    path: 'kax',
    loadChildren: () => import('./modules/kax/kax.module').then((m) => m.KaxModule)
  },
  {
    path: 'matam',
    loadChildren: () => import('./modules/matam/matam.module').then((m) => m.MatamModule)
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'main'
  },
  {
    path: '**',
    redirectTo: 'main'
  }
];
