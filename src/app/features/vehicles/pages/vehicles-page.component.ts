import {
  Component,
  OnInit,
  inject,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingSpinnerComponent } from '../../../shared/components';
import { VehicleService } from '../services';
import { VehicleCardComponent } from '../components';
import { VehicleCard } from '../models';
import {catchError, EMPTY, finalize} from 'rxjs';

@Component({
  selector: 'app-vehicle-page',
  standalone: true,
  imports: [CommonModule, VehicleCardComponent, LoadingSpinnerComponent],
  templateUrl: './vehicles-page.component.html',
  styleUrl: './vehicles-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehiclePageComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  readonly vehicles = signal<VehicleCard[]>([]);
  readonly isLoading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.vehicleService.getVehicles().pipe(
      catchError((err) => {
        this.error.set(err?.userMessage ?? 'Failed to load vehicles.');
        return EMPTY;
      }),
      finalize(() => {
        this.isLoading.set(false);
      })
    ).subscribe({
      next: (vehicles) => {
        this.vehicles.set(vehicles);
      }
    });
  }

}
