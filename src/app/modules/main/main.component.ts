import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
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

  ngOnInit(): void {
    this.titleService.setTitle("Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ | ÙˆÙƒÙ„Ø§Ø¡ Ø°ÙƒØ§Ø¡ Ø§ØµØ·Ù†Ø§Ø¹ÙŠ Ù„Ù‚Ø·Ø§Ø¹Ùƒ");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "// Navbar scroll effect\nconst navbar = document.getElementById('navbar');\nwindow.addEventListener('scroll', () => {\n  navbar.classList.toggle('scrolled', window.scrollY > 20);\n});\n\n// Scroll function\nfunction scrollTo(id) {\n  const el = document.getElementById(id);\n  if (el) el.scrollIntoView({ behavior: 'smooth' });\n}\n\n// Intersection Observer for fade-up\nconst observer = new IntersectionObserver((entries) => {\n  entries.forEach(e => {\n    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }\n  });\n}, { threshold: 0.12 });\ndocument.querySelectorAll('.fade-up').forEach(el => observer.observe(el));\n\n// Active nav link\nconst sections = ['runtime','products','integrations','governance','partners'];\nwindow.addEventListener('scroll', () => {\n  const scrollY = window.scrollY + 120;\n  sections.forEach(id => {\n    const el = document.getElementById(id);\n    if (!el) return;\n    const links = document.querySelectorAll('.nav-links a');\n    if (el.offsetTop <= scrollY && el.offsetTop + el.offsetHeight > scrollY) {\n      links.forEach(l => l.classList.remove('active'));\n    }\n  });\n});\n\n// Scroll partners track\nfunction scrollPartners(dir) {\n  const track = document.getElementById('partnersTrack');\n  if (track) track.scrollBy({ left: dir * 360, behavior: 'smooth' });\n}\n\n// Amjad bubble\nfunction openAmjad() {\n  alert('Ø£Ù…Ø¬Ø¯ â€” Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„Ø°ÙƒÙŠ Ù…Ù† Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ\\nÙŠÙ…ÙƒÙ†Ùƒ Ø³Ø¤Ø§Ù„Ù‡ Ø¹Ù† Ø§Ù„Ø´Ø±ÙƒØ© ÙˆÙ…Ù†ØªØ¬Ø§ØªÙ‡Ø§ ÙˆØ®Ø¯Ù…Ø§ØªÙ‡Ø§');\n}\n\n// Tabs\ndocument.querySelectorAll('.tab-btn').forEach(btn => {\n  btn.addEventListener('click', () => {\n    btn.closest('.tabs-wrap').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));\n    btn.classList.add('active');\n  });\n});";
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



