import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle the mobile navigation and close it after selecting a link', () => {
    const nav = fixture.nativeElement.querySelector('.header-nav');
    const toggle = fixture.nativeElement.querySelector('.header-nav__toggle');

    toggle.click();
    fixture.detectChanges();

    expect(nav.classList).toContain('header-nav--open');
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    fixture.nativeElement.querySelector('.header-nav__menu-link').click();
    fixture.detectChanges();

    expect(nav.classList).not.toContain('header-nav--open');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});
