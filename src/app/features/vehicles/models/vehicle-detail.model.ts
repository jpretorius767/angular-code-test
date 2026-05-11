import { VehicleMedia } from './vehicle-media.model';
import { VehicleMeta } from './vehicle-meta.model';


export interface VehicleDetail {
  id: string;
  name: string;
  media?: VehicleMedia[];
  modelYear?: string;
  description: string;
  price: string;
  meta: VehicleMeta;
}
