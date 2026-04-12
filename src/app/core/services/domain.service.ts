import { Injectable } from '@angular/core';

export type DomainRoute = 'main' | 'education' | 'clinic' | 'automation' | 'cx' | 'voicebot' | 'kax' | 'matam';

@Injectable({
  providedIn: 'root'
})
export class DomainService {
  private readonly domainRouteMap: Record<string, DomainRoute> = {
    'alkhwarizmi.ai': 'main',
    'alkhwarizmi.run': 'main',
    'education.alkhwarizmi.ai': 'education',
    'education.alkhwarizmi.run': 'education',
    'clinic.alkhwarizmi.ai': 'clinic',
    'clinic.alkhwarizmi.run': 'clinic',
    'automation.alkhwarizmi.ai': 'automation',
    'automation.alkhwarizmi.run': 'automation',
    'cx.alkhwarizmi.ai': 'cx',
    'cx.alkhwarizmi.run': 'cx',
    'voicebot.alkhwarizmi.ai': 'voicebot',
    'voicebot.alkhwarizmi.run': 'voicebot',
    'kax.alkhwarizmi.ai': 'kax',
    'kax.alkhwarizmi.run': 'kax',
    'matam.alkhwarizmi.ai': 'matam',
    'matam.alkhwarizmi.run': 'matam'
  };

  resolveRoute(hostname: string = window.location.hostname): DomainRoute {
    const normalizedHost = hostname.toLowerCase();
    return this.domainRouteMap[normalizedHost] ?? 'education';
  }
}
