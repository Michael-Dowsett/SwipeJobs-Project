import { Component, input, output, inject } from '@angular/core';
import type { MatchedJob } from '../../types';
import { FormatService } from '../../core/format.service';

@Component({
  selector: 'app-job-card',
  standalone: true,
  templateUrl: './job-card.component.html',
  styleUrl: './job-card.component.css',
})
export class JobCardComponent {
  job = input.required<MatchedJob>();
  disabled = input<boolean>(false);
  accept = output<string>();
  reject = output<string>();
  viewShifts = output<MatchedJob>();

  private format = inject(FormatService);

  get reportToPhone(): string {
    const phone = this.job().company.reportTo.phone;
    return phone ? this.format.formatPhone(phone) : '';
  }

  get branchPhone(): string {
    return this.format.formatPhone(this.job().branchPhoneNumber);
  }

  get wage(): string {
    return this.format.formatWage(this.job().wagePerHourInCents);
  }

  get miles(): string {
    return this.format.formatMiles(this.job().milesToTravel);
  }

  get displayShifts(): { start: string; end: string }[] {
    return this.job().shifts.slice(0, 3).map((s) => ({
      start: s.startDate,
      end: s.endDate,
    }));
  }

  get moreShiftsCount(): number {
    const total = this.job().shifts.length;
    return total > 3 ? total - 3 : 0;
  }

  requirementsText(): string {
    const reqs = this.job().requirements;
    return reqs?.length ? reqs.join(', ') : '';
  }

  formatShiftRange(start: string, end: string): string {
    return this.format.formatShiftRange(start, end);
  }

  getMapsUrl(address: string): string {
    return this.format.getMapsUrl(address);
  }

  onAccept(): void {
    if (!this.disabled()) this.accept.emit(this.job().jobId);
  }

  onReject(): void {
    if (!this.disabled()) this.reject.emit(this.job().jobId);
  }

  onViewAllShifts(): void {
    this.viewShifts.emit(this.job());
  }
}
