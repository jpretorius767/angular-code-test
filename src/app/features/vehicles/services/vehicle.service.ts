
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, from, map, mergeMap, Observable, of, switchMap, throwError, toArray } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Vehicle, VehicleCard, VehicleDetail } from '../models';


@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseUrl}/api/vehicles`;

  getVehicles(): Observable<VehicleCard[]> {
    return this.http.get<Vehicle[]>(this.apiBase).pipe(
      switchMap((vehicles) =>
        from(vehicles).pipe(
          mergeMap(
            (vehicle) =>
              this.getVehicleDetail(vehicle.id).pipe(
                map((detail) => ({ ...vehicle, ...detail })),
                catchError((err) => {
                  console.warn(`Skipping vehicle "${vehicle.id}":`, err.status);
                  return of(null);
                })
              ),
            5
          ),
          toArray(),
          map((cards) =>
            cards
              .filter((v): v is VehicleCard => v !== null)
              .sort((a, b) => a.name.localeCompare(b.name))
          )
        )
      ),
      catchError(this.handleError)
    );
  }

  getVehicleDetail(id: string): Observable<VehicleDetail> {
    return this.http
      .get<VehicleDetail>(`${this.apiBase}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // getImageUrl(path: string): string {
  //   return `${environment.imageBaseUrl}${path}`;
  // }

  private handleError(error: unknown): Observable<never> {
    console.error('VehicleService error:', error);
    return throwError(() => error);
  }
}
