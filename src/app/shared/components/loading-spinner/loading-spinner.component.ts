import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="loading-spinner" role="status" aria-label="Loading vehicles">
      <span class="loading-spinner__ring" aria-hidden="true"></span>
      <span class="loading-spinner__text">Loading&hellip;</span>
    </div>
  `,
  styleUrl: './loading-spinner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingSpinnerComponent {}
