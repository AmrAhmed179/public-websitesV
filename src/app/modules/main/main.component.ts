import { AfterViewInit, Component, HostListener, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class MainComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;
  private readonly navOffset = 84;
  private readonly activeSectionOffset = 120;
  private readonly trackedNavSections = ['runtime', 'products', 'governance', 'integrations', 'partners', 'contact'] as const;
  private cleanupNavHandlers: Array<() => void> = [];
  activeSection: string | null = null;
  productDomainLinks: Record<string, string> = {};
  private readonly productSubdomains: Record<string, string> = {
    clinic: 'clinic',
    education: 'education',
    matam: 'matam',
    cx: 'cx',
    kax: 'kax',
    voicebot: 'voicebot',
    automation: 'automation'
  };

  ngOnInit(): void {
    this.titleService.setTitle("الخوارزمي | وكلاء ذكاء اصطناعي متخصصون لقطاعك");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    this.productDomainLinks = this.buildProductDomainLinks();
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "// Navbar scroll effect\nconst navbar = document.getElementById('navbar');\nwindow.addEventListener('scroll', () => {\n  navbar.classList.toggle('scrolled', window.scrollY > 20);\n});\n\n// Intersection Observer for fade-up\nconst observer = new IntersectionObserver((entries) => {\n  entries.forEach(e => {\n    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }\n  });\n}, { threshold: 0.12 });\ndocument.querySelectorAll('.fade-up').forEach(el => observer.observe(el));\n\n// Smooth scroll from main header links\nconst headerLinks = document.querySelectorAll('.navbar a[href^=\"#\"], .hero-actions a[href^=\"#\"]');\nheaderLinks.forEach(link => {\n  link.addEventListener('click', (event) => {\n    event.preventDefault();\n    const href = link.getAttribute('href');\n    if (!href) return;\n    const target = document.querySelector(href);\n    if (!target) return;\n    const navOffset = navbar ? navbar.offsetHeight + 12 : 84;\n    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;\n    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });\n  });\n});\n\n// Scroll partners track\nfunction scrollPartners(dir) {\n  const track = document.getElementById('partnersTrack');\n  if (track) track.scrollBy({ left: dir * 360, behavior: 'smooth' });\n}\n\n// Amjad bubble\nfunction openAmjad() {\n  alert('Ø£Ù…Ø¬Ø¯ â€” Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„Ø°ÙƒÙŠ Ù…Ù† Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ\\nÙŠÙ…ÙƒÙ†Ùƒ Ø³Ø¤Ø§Ù„Ù‡ Ø¹Ù† Ø§Ù„Ø´Ø±ÙƒØ© ÙˆÙ…Ù†ØªØ¬Ø§ØªÙ‡Ø§ ÙˆØ®Ø¯Ù…Ø§ØªÙ‡Ø§');\n}\n\n// Tabs\ndocument.querySelectorAll('.tab-btn').forEach(btn => {\n  btn.addEventListener('click', () => {\n    btn.closest('.tabs-wrap').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));\n    btn.classList.add('active');\n  });\n});";
    this.renderer.appendChild(document.body, scriptElement);
    this.scriptElement = scriptElement;
    this.bindHeaderScrollLinks();
    this.updateActiveSectionFromScroll();
  }

  ngOnDestroy(): void {
    if (this.scriptElement) {
      this.renderer.removeChild(document.body, this.scriptElement);
      this.scriptElement = null;
    }

    this.cleanupNavHandlers.forEach((dispose) => dispose());
    this.cleanupNavHandlers = [];
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();

    if (sectionId === 'top' || sectionId === 'hero') {
      this.activeSection = null;
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    this.activeSection = sectionId;
    const targetY = section.getBoundingClientRect().top + window.scrollY - this.navOffset;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth'
    });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSectionFromScroll();
  }

  private bindHeaderScrollLinks(): void {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('.navbar a[href^="#"], .hero-actions a[href^="#"]')
    );

    links.forEach((link) => {
      const href = link.getAttribute('href')?.trim();
      if (!href || href === '#') {
        return;
      }

      const unlisten = this.renderer.listen(link, 'click', (event: Event) => {
        event.preventDefault();
        const sectionId = href.slice(1);
        if (!sectionId) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const section = document.getElementById(sectionId);
        if (!section) {
          return;
        }

        this.activeSection = sectionId;
        const targetY = section.getBoundingClientRect().top + window.scrollY - this.navOffset;
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth'
        });
      });

      this.cleanupNavHandlers.push(unlisten);
    });
  }

  private buildProductDomainLinks(): Record<string, string> {
    const baseDomain = this.resolveBaseDomain();
    return Object.fromEntries(
      Object.entries(this.productSubdomains).map(([key, subdomain]) => [key, `https://${subdomain}.${baseDomain}`])
    );
  }

  private resolveBaseDomain(): 'alkhwarizmi.ai' | 'alkhwarizmi.run' {
    const hostname = window.location.hostname.toLowerCase();
    if (hostname === 'alkhwarizmi.run' || hostname.endsWith('.alkhwarizmi.run')) {
      return 'alkhwarizmi.run';
    }

    return 'alkhwarizmi.ai';
  }

  private updateActiveSectionFromScroll(): void {
    const scrollMarker = window.scrollY + this.navOffset + this.activeSectionOffset;
    let currentSection: string | null = null;

    for (const sectionId of this.trackedNavSections) {
      const section = document.getElementById(sectionId);
      if (!section) {
        continue;
      }

      if (section.offsetTop <= scrollMarker) {
        currentSection = sectionId;
      }
    }

    this.activeSection = currentSection;
  }
}
