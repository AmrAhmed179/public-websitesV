import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class EducationComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;

  ngOnInit(): void {
    this.titleService.setTitle("Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ Ù„Ù„Ø­Ù„ÙˆÙ„ Ø§Ù„ØªØ¹Ù„ÙŠÙ…ÙŠØ© | SchoolChat Â· AI-First LMS Â· UniChat");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "// Nav scroll\nconst nav = document.querySelector('.nav');\nwindow.addEventListener('scroll', () => nav.style.boxShadow = window.scrollY > 20 ? '0 4px 24px rgba(0,0,0,.1)' : '0 2px 20px rgba(0,0,0,.06)');\n\n// SchoolChat feature tabs\nfunction showFeature(id, btn) {\n  document.querySelectorAll('.feature-detail').forEach(el => el.classList.remove('show'));\n  document.querySelectorAll('.feat-btn').forEach(b => b.classList.remove('active'));\n  document.getElementById('feat-' + id).classList.add('show');\n  btn.classList.add('active');\n}\n\n// LMS role tabs\nfunction showRole(id, btn) {\n  document.querySelectorAll('.role-content').forEach(el => el.classList.remove('show'));\n  document.querySelectorAll('.role-tab').forEach(b => b.classList.remove('active'));\n  document.getElementById('role-' + id).classList.add('show');\n  btn.classList.add('active');\n}\n\n// Fade up on scroll\nconst obs = new IntersectionObserver(entries => {\n  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });\n}, { threshold: 0.1 });\ndocument.querySelectorAll('.fu').forEach(el => obs.observe(el));\n\n// Active nav tab on scroll\nconst sections = ['schoolchat','lms','unichat'];\nwindow.addEventListener('scroll', () => {\n  const y = window.scrollY + 100;\n  sections.forEach(id => {\n    const el = document.getElementById(id);\n    if (!el) return;\n    const link = document.querySelector(`.nav-tab[href=\"#${id}\"]`);\n    if (!link) return;\n    if (el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {\n      document.querySelectorAll('.nav-tab').forEach(l => l.classList.remove('active'));\n      link.classList.add('active');\n    }\n  });\n});\n\n// Progress bars animate on view\nconst progObs = new IntersectionObserver(entries => {\n  entries.forEach(e => {\n    if (e.isIntersecting) {\n      e.target.querySelectorAll('.prog-fill').forEach(bar => {\n        const w = bar.style.width;\n        bar.style.width = '0';\n        setTimeout(() => bar.style.width = w, 100);\n      });\n    }\n  });\n}, { threshold: 0.3 });\ndocument.querySelectorAll('.feat-visual, .role-visual').forEach(el => progObs.observe(el));";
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



