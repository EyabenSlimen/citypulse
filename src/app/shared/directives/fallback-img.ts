import { Directive, ElementRef, HostListener, inject } from '@angular/core';

const FALLBACK = 'https://placehold.co/600x400?text=CityPulse';

@Directive({ selector: 'img[appFallbackImg]' })
export class FallbackImg {
  private img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;

  @HostListener('error')
  onError() {
    if (this.img.src !== FALLBACK) this.img.src = FALLBACK;
  }
}