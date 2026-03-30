import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-automation',
  templateUrl: './automation.component.html',
  styleUrl: './automation.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class AutomationComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;
  private readonly navOffset = 84;
  private cleanupNavHandlers: Array<() => void> = [];

  ngOnInit(): void {
    this.titleService.setTitle("AI Automation | الخوارزمي — وكلاء ذكاء اصطناعي ينفذون، لا يجيبون فقط");
     document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav=document.getElementById('nav');\nwindow.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>20));\nconst obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target)}})},{threshold:.08});\ndocument.querySelectorAll('.fu').forEach(el=>obs.observe(el));\nconst secs=['why','build','process','models','usecases'];\nwindow.addEventListener('scroll',()=>{\n  const y=window.scrollY+100;\n  secs.forEach(id=>{\n    const el=document.getElementById(id);\n    const link=document.querySelector('.nav-links a[href=\"#'+id+'\"]');\n    if(!el||!link)return;\n    if(el.offsetTop<=y&&el.offsetTop+el.offsetHeight>y){\n      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(l=>l.style.color='');\n      link.style.color='var(--purple)';\n    }\n  });\n});";
    this.renderer.appendChild(document.body, scriptElement);
    this.scriptElement = scriptElement;
    this.bindHeaderScrollLinks();
  }

  ngOnDestroy(): void {
    if (this.scriptElement) {
      this.renderer.removeChild(document.body, this.scriptElement);
      this.scriptElement = null;
    }

    this.cleanupNavHandlers.forEach((dispose) => dispose());
    this.cleanupNavHandlers = [];
  }


  private bindHeaderScrollLinks(): void {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav a[href^="#"], .navbar a[href^="#"]'));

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

        const targetY = section.getBoundingClientRect().top + window.scrollY - this.navOffset;
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth'
        });
      });

      this.cleanupNavHandlers.push(unlisten);
    });
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    const targetY = section.getBoundingClientRect().top + window.scrollY - this.navOffset;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth'
    });
  }
}
