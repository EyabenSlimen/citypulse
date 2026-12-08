import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBar } from './search-bar';

describe('SearchBar', () => {
  let fixture: ComponentFixture<SearchBar>;
  let component: SearchBar;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SearchBar] }).compileComponents();
    fixture = TestBed.createComponent(SearchBar);
    component = fixture.componentInstance;
  });

  it('émet le texte tapé', () => {
    fixture.detectChanges();
    let emitted = '';
    component.searchChange.subscribe((v) => (emitted = v));

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'jazz';
    input.dispatchEvent(new Event('input'));

    expect(emitted).toBe('jazz');
  });

  it("n'affiche pas la liste déroulante sans catégories", () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('select')).toBeNull();
  });

  it('affiche une option par catégorie (+ « Toutes »)', () => {
    fixture.componentRef.setInput('categories', ['Concert', 'Marché']);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('option').length).toBe(3);
  });

  it('émet la catégorie choisie', () => {
    fixture.componentRef.setInput('categories', ['Concert', 'Marché']);
    fixture.detectChanges();
    let emitted = '';
    component.categoryChange.subscribe((v) => (emitted = v));

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    select.value = 'Marché';
    select.dispatchEvent(new Event('change'));

    expect(emitted).toBe('Marché');
  });
});
