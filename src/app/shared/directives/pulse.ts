import { computed, Directive, ElementRef, inject, input } from '@angular/core';

const COLORS = { open: 'bg-emerald-500', soon: 'bg-sunset', closed: 'bg-red-500' };

@Directive({
  selector: '[appPulse]',
  host: { class: 'relative inline-flex h-2.5 w-2.5 rounded-full', '[class]': 'color()' },
})
export class Pulse {
  appPulse = input<'open' | 'soon' | 'closed'>('open');
  color = computed(() => COLORS[this.appPulse()]);

  constructor() {
    const ring = document.createElement('span');
    ring.className = 'absolute inset-0 rounded-full bg-inherit opacity-60 animate-ping motion-reduce:hidden';
    inject(ElementRef).nativeElement.append(ring);
  }
}