import { Component, input, output } from '@angular/core';
import type { WorkerProfile } from '../../types';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  profile = input<WorkerProfile | null>(null);
  openProfile = output<void>();

  get initials(): string {
    const p = this.profile();
    if (!p) return '?';
    return `${p.firstName.charAt(0)}${p.lastName.charAt(0)}`;
  }

  get fullName(): string {
    const p = this.profile();
    if (!p) return 'Profile';
    const name = `${p.firstName} ${p.lastName}`.trim();
    return name || 'Profile';
  }

  onProfileClick(): void {
    this.openProfile.emit();
  }
}
