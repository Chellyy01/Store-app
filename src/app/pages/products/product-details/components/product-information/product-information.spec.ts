import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductInformation } from './product-information';

describe('ProductInformation', () => {
  let component: ProductInformation;
  let fixture: ComponentFixture<ProductInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductInformation],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductInformation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
