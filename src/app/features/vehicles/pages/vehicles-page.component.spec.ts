import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclePageComponent } from './vehicles-page.component';

describe('VehiclesPage', () => {
  let component: VehiclePageComponent;
  let fixture: ComponentFixture<VehiclePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehiclePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VehiclePageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
