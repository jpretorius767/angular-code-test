import { VehicleEmissions } from './vehicle-emissions.model';

export interface VehicleMeta {
  passengers: number;
  drivetrain: string[];
  bodystyles: string[];
  emissions: VehicleEmissions;
}
