import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { filter } from 'rxjs';
import { BUSINESS_INFO } from '../../../core/config/business-info';
import { BrandLogo } from '../brand-logo/brand-logo';
import { WhatsappIcon } from '../whatsapp-icon/whatsapp-icon';

interface NavLink {
  readonly label: string;
  readonly path: string;
  readonly exact: boolean;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule, BrandLogo, WhatsappIcon],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'sticky top-0 z-40 block w-full',
    '(window:scroll)': 'onWindowScroll()',
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Header {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  readonly business = BUSINESS_INFO;
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  readonly navLinks: readonly NavLink[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'About', path: '/about', exact: false },
    { label: 'Services', path: '/services', exact: false },
    { label: 'Gallery', path: '/gallery', exact: false },
    { label: 'Contact', path: '/contact', exact: false },
  ];

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());
  }

  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.scrolled.set(window.scrollY > 12);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
