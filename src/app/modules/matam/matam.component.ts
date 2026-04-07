import { AfterViewInit, Component, OnDestroy, OnInit, Renderer2, ViewEncapsulation, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-matam',
  templateUrl: './matam.component.html',
  styleUrl: './matam.component.scss',
  standalone: false,
  encapsulation: ViewEncapsulation.None
})
export class MatamComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly titleService = inject(Title);
  private readonly renderer = inject(Renderer2);
  private scriptElement: HTMLScriptElement | null = null;
  private readonly navOffset = 84;

  ngOnInit(): void {
    this.titleService.setTitle('FoodAgent | الخوارزمي — منصة متكاملة لإدارة مطعمك');
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }

  ngAfterViewInit(): void {
    const scriptElement = this.renderer.createElement('script') as HTMLScriptElement;
    scriptElement.type = 'text/javascript';
    scriptElement.text = "const nav=document.getElementById('nav');window.addEventListener('scroll',()=>nav&&nav.classList.toggle('sc',window.scrollY>20));document.querySelectorAll('[data-sal-delay]').forEach((el)=>{const d=el.getAttribute('data-sal-delay');if(d){el.style.transitionDelay=(Number(d)/1000)+'s';}});const observer=new IntersectionObserver((entries)=>{entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('sal-animate');observer.unobserve(entry.target);}})},{threshold:0.1});document.querySelectorAll('[data-sal]').forEach((el)=>observer.observe(el));const cardObserver=new IntersectionObserver((entries)=>{entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('card-visible');cardObserver.unobserve(entry.target);}})},{threshold:0.15});document.querySelectorAll('.cards-grid .card').forEach((card)=>cardObserver.observe(card));const secs=['platform','engagement','orders','analytics'];window.addEventListener('scroll',()=>{const y=window.scrollY+100;secs.forEach((id)=>{const el=document.getElementById(id);const link=document.querySelector('.nav-links a[href=\"#'+id+'\"]');if(!el||!link)return;if(el.offsetTop<=y&&el.offsetTop+el.offsetHeight>y){document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach((l)=>l.style.color='');link.style.color='var(--green)';}});});";
    this.renderer.appendChild(document.body, scriptElement);
    this.scriptElement = scriptElement;
  }

  ngOnDestroy(): void {
    if (this.scriptElement) {
      this.renderer.removeChild(document.body, this.scriptElement);
      this.scriptElement = null;
    }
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

  handleImageError(event: Event, fallbackSrc: string): void {
    const image = event.target as HTMLImageElement | null;
    if (!image || image.dataset['fallbackApplied'] === 'true') {
      return;
    }

    image.dataset['fallbackApplied'] = 'true';
    image.src = fallbackSrc;
  }
}
