import {
  Component,
  inject,
  signal,
  ChangeDetectionStrategy,
  ElementRef, input, afterNextRender,
} from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { VehicleDetail } from '../../models';
import { ModalComponent } from '../../../../shared/components';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, ModalComponent],
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehicleCardComponent {
  vehicle= input.required<VehicleDetail>();
  animationDelay = input<number>(0);
  readonly isModalOpen = signal(false);
  private readonly elementRef = inject(ElementRef);

  readonly isVisible = signal(false);
  //readonly showDetail = signal(false);

  get heroImageUrl(): string {
    const media = this.vehicle().media?.find((m) => m.name === 'vehicle');
    return media ? media.url : '';
  }

  get vehicleAlt(): string {
    return `${this.vehicle.name} ${this.vehicle().modelYear ?? ''}`.trim();
  }


  /** Modal operations **/
  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => this.isVisible.set(true), this.animationDelay());
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(this.elementRef.nativeElement);
    });
  }

}
