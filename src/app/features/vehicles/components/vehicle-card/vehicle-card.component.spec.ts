import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { VehicleCardComponent } from './vehicle-card.component';
import { VehicleService } from '../../services';
import { VehicleCard } from '../../models';


const mockVehicle: VehicleCard = {
  id: 'xe',
  name: 'JAGUAR XE',
  modelYear: 'k17',
  apiUrl: '/api/vehicles/xe',
  media: [
    { name: 'vehicle', url: '/images/16x9/xe_k17.jpg' },
    { name: 'vehicle', url: '/images/1x1/xe_k17.jpg' },
  ],
  price: '£32000',
  description: 'A sporting saloon.',
  meta: {
    drivetrain: ['4wd'],
    bodystyles: ['Saloon'],
    emissions: {
      value: 99,
      template: 'g/Km'
    },
    passengers: 5
  },
};

describe('VehicleCardComponent', () => {
  let component: VehicleCardComponent;
  let fixture: ComponentFixture<VehicleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCardComponent],
      providers: [{ provide: VehicleService }]
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('vehicle', mockVehicle);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render vehicle name', () => {
    const heading = fixture.debugElement.query(By.css('.vehicle-card__name'));
    expect(heading.nativeElement.textContent.trim()).toBe('JAGUAR XE');
  });

  it('should render formatted price', () => {
    const price = fixture.debugElement.query(By.css('.vehicle-card__price'));
    expect(price.nativeElement.textContent).toContain(' From £32000 ');
  });

  it('should set image src from service', () => {
    const img = fixture.debugElement.query(By.css('.vehicle-card__image'));
    expect(img.nativeElement.src).toContain('/images/16x9/xe_k17.jpg');
  });

  it('should call openModal when button is clicked', () => {
    const spy = vi.spyOn(component, 'openModal');

    const button = fixture.debugElement.query(By.css('.vehicle-card__cta'));
    button.nativeElement.click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalled();
    expect(component.isModalOpen).toBeTruthy();
  });



});
