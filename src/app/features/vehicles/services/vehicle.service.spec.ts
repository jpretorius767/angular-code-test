import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { VehicleService } from './vehicle.service';
import { Vehicle, VehicleCard, VehicleDetail } from '../models';
import { HttpTestingController } from '@angular/common/http/testing';

const mockVehicles: Vehicle[] = [
  {
    id: 'xe',
    name: 'JAGUAR XE',
    modelYear: 'k17',
    apiUrl: '/api/vehicles/xe',
    media: [{ name: 'vehicle', url: '/images/16x9/xe_k17.jpg' }],
  }
];

const mockDetail: VehicleDetail = {
  id: 'xe',
  name: 'JAGUAR XE',
  price: 'ZAR32000',
  description: 'A sporting saloon.',
  meta: {
    passengers: 4,
    drivetrain: ['4wd'],
    bodystyles: ['Saloon'],
    emissions: {
      value: 22,
      template: 'g/km',
    },
  }
};

describe('VehicleService', () => {
  let service: VehicleService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpTestingController],
      providers: [VehicleService],
    });
    service = TestBed.inject(VehicleService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getVehicles() should merge list and detail responses', fakeAsync(() => {
    let expectedCards: VehicleCard[] = [];
    service.getVehicles().subscribe((cards) => {
       expectedCards = cards;
    });

    const listReq = httpMock.expectOne((req) =>
      req.url.endsWith('/api/vehicles')
    );
    listReq.flush(mockVehicles);

    const detailReq = httpMock.expectOne((req) =>
      req.url.endsWith('/api/vehicles/xe')
    );
    detailReq.flush(mockDetail);

    expect(expectedCards.length).toBe(1);
    expect(expectedCards[0].id).toBe('xe');
    expect(expectedCards[0].price).toBe(32000);
    expect(expectedCards[0].media?.length).toBe(1);
  }));

  it('getVehicles() should propagate HTTP errors', fakeAsync(() => {
    let err: any;

    service.getVehicles().subscribe({
      error: (e) => (err = e),
    });

    const listReq = httpMock.expectOne((req) =>
      req.url.endsWith('/api/vehicles')
    );
    listReq.flush('Server error', { status: 500, statusText: 'Server Error' });

    tick();

    expect(err.status).toBe(500);
  }));


});
