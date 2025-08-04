import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewproductbyidComponent } from './viewproductbyid.component';

describe('ViewproductbyidComponent', () => {
  let component: ViewproductbyidComponent;
  let fixture: ComponentFixture<ViewproductbyidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewproductbyidComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewproductbyidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
