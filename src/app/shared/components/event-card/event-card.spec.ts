import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventCard } from './event-card';
import { Event } from '../../../models/event.model';

describe('EventCard', () => {
  let fixture: ComponentFixture<EventCard>;
  let component: EventCard;

  const mockEvent: Event = {
    id: 2,
    title: 'Concert Jazz au Parc',
    description: 'Soirée jazz',
    category: 'Concert',
    date: '2030-01-01T19:30:00.000Z',
    location: 'Parc Municipal',
    image: 'https://picsum.photos/seed/jazz/600/400',
    participants: 85,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCard],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(EventCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('event', mockEvent);
    fixture.detectChanges();
  });

  it('affiche le titre, le lieu et les participants', () => {
    const text: string = fixture.nativeElement.textContent;
    expect(text).toContain('Concert Jazz au Parc');
    expect(text).toContain('Parc Municipal');
    expect(text).toContain('85 participants');
  });

  it('crée un lien vers /events/2', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('href')).toBe('/events/2');
  });

  it('émet participate au clic sur Je participe', () => {
    let emitted: Event | undefined;
    component.participate.subscribe((e) => (emitted = e));

    fixture.nativeElement.querySelector('button').click();

    expect(emitted).toEqual(mockEvent);
  });
});
