import { Component, input, output, inject } from '@angular/core';
import type { WorkerProfile } from '../../types';
import { FormatService } from '../../core/format.service';

@Component({
  selector: 'app-profile-modal',
  standalone: true,
  templateUrl: './profile-modal.component.html',
  styleUrl: './profile-modal.component.css',
})
export class ProfileModalComponent {
  profile = input<WorkerProfile | null>(null);
  open = input<boolean>(false);
  closed = output<void>();

  private format = inject(FormatService);

  get fullName(): string {
    const p = this.profile();
    if (!p) return '';
    return `${p.firstName} ${p.lastName}`.trim() || 'Worker';
  }

  get formattedPhone(): string {
    const p = this.profile();
    return p ? this.format.formatPhone(p.phoneNumber) : '';
  }

  getMapsUrl(address: string): string {
    return this.format.getMapsUrl(address);
  }

  onOverlayClick(): void {
    this.closed.emit();
  }

  onClose(): void {
    this.closed.emit();
  }
}
