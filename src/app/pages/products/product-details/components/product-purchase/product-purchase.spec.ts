import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductPurchase } from './product-purchase';

describe('ProductPurchase', () => {
  let component: ProductPurchase;
  let fixture: ComponentFixture<ProductPurchase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductPurchase],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductPurchase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
