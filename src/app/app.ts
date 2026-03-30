import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { DomainService } from './core/services/domain.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly router = inject(Router);
  private readonly domainService = inject(DomainService);

  ngOnInit(): void {
    const targetRoute = this.domainService.resolveRoute();
    this.router.navigateByUrl('/' + targetRoute, { replaceUrl: true, skipLocationChange: true });
  }
}
