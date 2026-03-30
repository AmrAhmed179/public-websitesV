import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-clinic',
  templateUrl: './clinic.component.html',
  styleUrl: './clinic.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class ClinicComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;

  ngOnInit(): void {
    this.titleService.setTitle("AI Clinic | Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ â€” ÙØ±ÙŠÙ‚ Ø·Ø¨ÙŠ Ø§ÙØªØ±Ø§Ø¶ÙŠ ÙŠÙØ´ØºÙ‘Ù„ Ø±Ø­Ù„Ø© Ø§Ù„Ù…Ø±ÙŠØ¶");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav = document.getElementById('nav');\nwindow.addEventListener('scroll', () => nav.classList.toggle('sc', window.scrollY > 20));\nconst obs = new IntersectionObserver(entries => {\n  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });\n}, { threshold: 0.1 });\ndocument.querySelectorAll('.fu').forEach(el => obs.observe(el));\nconst secs = ['why','team','integration','governance'];\nwindow.addEventListener('scroll', () => {\n  const y = window.scrollY + 100;\n  secs.forEach(id => {\n    const el = document.getElementById(id);\n    const link = document.querySelector(`.nav-links a[href=\"#${id}\"]`);\n    if (!el || !link) return;\n    if (el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {\n      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(l => l.style.color = '');\n      link.style.color = 'var(--teal)';\n    }\n  });\n});";
    this.renderer.appendChild(document.body, scriptElement);
    this.scriptElement = scriptElement;
  }

  ngOnDestroy(): void {
    if (this.scriptElement) {
      this.renderer.removeChild(document.body, this.scriptElement);
      this.scriptElement = null;
    }
  }
}



