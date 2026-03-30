import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-kax',
  templateUrl: './kax.component.html',
  styleUrl: './kax.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class KaxComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;

  ngOnInit(): void {
    this.titleService.setTitle("KAX & Lead Management | Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ â€” Ù…Ù† Ø§Ù„ÙˆØ¹ÙŠ Ø¥Ù„Ù‰ Ø§Ù„ØªØ­ÙˆÙŠÙ„");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav=document.getElementById('nav');\nwindow.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>20));\nconst obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target)}})},{threshold:.1});\ndocument.querySelectorAll('.fu').forEach(el=>obs.observe(el));\n\n// Animate pipeline bars on scroll\nconst barObs=new IntersectionObserver(e=>{\n  e.forEach(x=>{\n    if(x.isIntersecting){\n      x.target.querySelectorAll('.lp-bar').forEach(b=>{\n        const w=b.style.width;b.style.width='0';\n        setTimeout(()=>b.style.width=w,200);\n      });\n      barObs.unobserve(x.target);\n    }\n  });\n},{threshold:.3});\ndocument.querySelectorAll('.lead-pipeline').forEach(el=>barObs.observe(el));\n\nconst secs=['kax','lead','together','channels'];\nwindow.addEventListener('scroll',()=>{\n  const y=window.scrollY+100;\n  secs.forEach(id=>{\n    const el=document.getElementById(id);\n    const link=document.querySelector('.nav-links a[href=\"#'+id+'\"]');\n    if(!el||!link)return;\n    if(el.offsetTop<=y&&el.offsetTop+el.offsetHeight>y){\n      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(l=>l.style.color='');\n      link.style.color='var(--kax)';\n    }\n  });\n});";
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



