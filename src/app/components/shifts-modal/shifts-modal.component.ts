import { Component, input, output, inject } from '@angular/core';
import type { Shift } from '../../types';
import { FormatService } from '../../core/format.service';

@Component({
  selector: 'app-shifts-modal',
  standalone: true,
  templateUrl: './shifts-modal.component.html',
  styleUrl: './shifts-modal.component.css',
})
export class ShiftsModalComponent {
  shifts = input.required<Shift[]>();
  jobTitle = input<string>('Shifts');
  open = input<boolean>(false);
  closed = output<void>();

  private format = inject(FormatService);

  formatShiftRange(start: string, end: string): string {
    return this.format.formatShiftRange(start, end);
  }

  onOverlayClick(): void {
    this.closed.emit();
  }

  onClose(): void {
    this.closed.emit();
  }
}
