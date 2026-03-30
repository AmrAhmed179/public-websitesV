import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-cx',
  templateUrl: './cx.component.html',
  styleUrl: './cx.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class CxComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;

  ngOnInit(): void {
    this.titleService.setTitle("CX Suite | Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ â€” Ù…Ù†ØµØ© ØªØ¬Ø±Ø¨Ø© Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„Ù…ÙˆØ­Ø¯Ø©");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav=document.getElementById('nav');\nwindow.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>20));\nconst obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target)}})},{threshold:.1});\ndocument.querySelectorAll('.fu').forEach(el=>obs.observe(el));\n\n// Preview tabs\nfunction switchPreview(id,btn){\n  document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));\n  document.querySelectorAll('.pp-tab').forEach(b=>b.classList.remove('active'));\n  document.getElementById('prev-'+id).classList.add('active');\n  btn.classList.add('active');\n}\n\n// Module tabs\nfunction showModule(id,pill){\n  document.querySelectorAll('.mod-detail').forEach(d=>d.classList.remove('show'));\n  document.querySelectorAll('.mod-pill').forEach(p=>p.classList.remove('active'));\n  document.getElementById('mod-'+id).classList.add('show');\n  pill.classList.add('active');\n}\n\n// Auto-cycle preview tabs\nlet previewTabs = ['conv','camp','metrics'];\nlet pi = 0;\nsetInterval(()=>{\n  pi = (pi+1)%previewTabs.length;\n  const btn = document.querySelector(`.pp-tab:nth-child(${pi+1})`);\n  if(btn) switchPreview(previewTabs[pi], btn);\n},4000);\n\n// Nav active\nconst secs=['modules','ai-agents','messaging','xm','integration'];\nwindow.addEventListener('scroll',()=>{\n  const y=window.scrollY+100;\n  secs.forEach(id=>{\n    const el=document.getElementById(id);\n    const link=document.querySelector('.nav-links a[href=\"#'+id+'\"]');\n    if(!el||!link)return;\n    if(el.offsetTop<=y&&el.offsetTop+el.offsetHeight>y){\n      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(l=>l.style.color='');\n      link.style.color='var(--blue)';\n    }\n  });\n});";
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



