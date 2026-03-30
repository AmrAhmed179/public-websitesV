import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-voicebot',
  templateUrl: './voicebot.component.html',
  styleUrl: './voicebot.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class VoicebotComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;

  ngOnInit(): void {
    this.titleService.setTitle("Vocal Arabia | Ø§Ù„Ø®ÙˆØ§Ø±Ø²Ù…ÙŠ â€” ÙˆØ§Ø¬Ù‡Ø§Øª ØµÙˆØªÙŠØ© ØªÙÙ‡Ù…ØŒ ØªØ³ØªØ¬ÙŠØ¨ØŒ ÙˆØªÙÙ†ÙÙ‘Ø°");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav=document.getElementById('nav');\nwindow.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>20));\nconst obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target)}})},{threshold:.1});\ndocument.querySelectorAll('.fu').forEach(el=>obs.observe(el));\n\n// Live transcript animation\nconst phrases=[\n  'Ø£Ø±ÙŠØ¯ Ø­Ø¬Ø² Ù…ÙˆØ¹Ø¯ Ù…Ø¹ Ø§Ù„Ø·Ø¨ÙŠØ¨',\n  'Ù…Ø§ Ù‡Ùˆ Ø±ØµÙŠØ¯ Ø­Ø³Ø§Ø¨ÙŠØŸ',\n  'Ø£Ø±ÙŠØ¯ Ø§Ù„Ø§Ø³ØªÙØ³Ø§Ø± Ø¹Ù† Ø·Ù„Ø¨ÙŠ',\n  'Ù‡Ù„ Ø§Ù„Ù…Ø·Ø¹Ù… Ù…ÙØªÙˆØ­ Ø§Ù„Ø¢Ù†ØŸ',\n  'Ø£Ø±Ø³Ù„ Ù„ÙŠ Ø±Ù…Ø² Ø§Ù„ØªØ­Ù‚Ù‚'\n];\nlet pi=0,ci=0;\nconst el=document.getElementById('liveTranscript');\nfunction typeNext(){\n  if(!el)return;\n  const phrase=phrases[pi];\n  if(ci<=phrase.length){\n    el.innerHTML=phrase.substring(0,ci)+'<span class=\"tr-cursor\"></span>';\n    ci++;\n    setTimeout(typeNext,80);\n  }else{\n    setTimeout(()=>{\n      pi=(pi+1)%phrases.length;\n      ci=0;\n      el.innerHTML='<span class=\"tr-cursor\"></span>';\n      setTimeout(typeNext,400);\n    },2500);\n  }\n}\nsetTimeout(typeNext,1000);\n\nconst secs=['pillars','flow','voicebot','integration'];\nwindow.addEventListener('scroll',()=>{\n  const y=window.scrollY+100;\n  secs.forEach(id=>{\n    const el=document.getElementById(id);\n    const link=document.querySelector('.nav-links a[href=\"#'+id+'\"]');\n    if(!el||!link)return;\n    if(el.offsetTop<=y&&el.offsetTop+el.offsetHeight>y){\n      document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(l=>l.style.color='');\n      link.style.color='var(--violet)';\n    }\n  });\n});";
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



