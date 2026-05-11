import { VehicleMedia } from './vehicle-media.model';

export interface Vehicle {
  id: string;
  name: string;
  modelYear: string;
  apiUrl: string;
  media: VehicleMedia[];
}

