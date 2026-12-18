import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturedCategory } from './featured-category';

describe('FeaturedCategory', () => {
  let component: FeaturedCategory;
  let fixture: ComponentFixture<FeaturedCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedCategory],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show all three featured categories', () => {
    const cards: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('.category-card');
    const categoryNames = Array.from(cards, (card) =>
      card.querySelector('.category-card__name')?.textContent?.trim(),
    );

    expect(categoryNames).toEqual(["Women's Wear", "Men's Wear", 'Accessories']);
  });
});
