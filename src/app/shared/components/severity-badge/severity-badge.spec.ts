import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SeverityBadge } from './severity-badge';

describe('SeverityBadge', () => {
  let fixture: ComponentFixture<SeverityBadge>;
  let component: SeverityBadge;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SeverityBadge] }).compileComponents();
    fixture = TestBed.createComponent(SeverityBadge);
    component = fixture.componentInstance;
  });

  it('affiche 🟢 pour une gravité faible', () => {
    fixture.componentRef.setInput('severity', 'faible');
    fixture.detectChanges();
    expect(component.icon()).toBe('🟢');
    expect(fixture.nativeElement.textContent).toContain('faible');
  });

  it('affiche 🟠 pour une gravité moyenne', () => {
    fixture.componentRef.setInput('severity', 'moyenne');
    fixture.detectChanges();
    expect(component.icon()).toBe('🟠');
  });

  it('affiche 🔴 pour une gravité urgente', () => {
    fixture.componentRef.setInput('severity', 'urgente');
    fixture.detectChanges();
    expect(component.icon()).toBe('🔴');
    expect(component.classes()).toContain('animate-pulse');
  });
});
