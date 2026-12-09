import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FallbackImg } from './fallback-img';

@Component({ imports: [FallbackImg], template: `<img src="x.png" appFallbackImg />` })
class Host {}

describe('FallbackImg', () => {
  it('remplace l’image en cas d’erreur', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    img.dispatchEvent(new Event('error'));
    expect(img.src).toContain('placehold.co');
  });
});