import { Component, inject, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { JobListComponent } from './components/job-list/job-list.component';
import { ProfileModalComponent } from './components/profile-modal/profile-modal.component';
import { ShiftsModalComponent } from './components/shifts-modal/shifts-modal.component';
import { WorkerJobsService } from './core/worker-jobs.service';
import type { MatchedJob } from './types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    JobListComponent,
    ProfileModalComponent,
    ShiftsModalComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private workerJobs = inject(WorkerJobsService);
  private actionJobId = signal<string | null>(null);

  readonly profile = this.workerJobs.profileReadonly;
  readonly jobs = this.workerJobs.jobsReadonly;
  readonly loading = this.workerJobs.loadingReadonly;
  readonly error = this.workerJobs.errorReadonly;

  profileModalOpen = signal(false);
  shiftsModalJob = signal<MatchedJob | null>(null);
  actionMessage = signal<{ type: 'success' | 'error'; text: string } | null>(null);
  private messageTimeout: ReturnType<typeof setTimeout> | null = null;

  get actionsDisabled(): boolean {
    return this.actionJobId() !== null;
  }

  get shiftsModalOpen(): boolean {
    return this.shiftsModalJob() !== null;
  }

  openProfileModal(): void {
    this.profileModalOpen.set(true);
  }

  closeProfileModal(): void {
    this.profileModalOpen.set(false);
  }

  onViewShifts(job: MatchedJob): void {
    this.shiftsModalJob.set(job);
  }

  closeShiftsModal(): void {
    this.shiftsModalJob.set(null);
  }

  refresh(): void {
    this.workerJobs.refresh();
  }

  private showMessage(type: 'success' | 'error', text: string): void {
    if (this.messageTimeout) clearTimeout(this.messageTimeout);
    this.actionMessage.set({ type, text });
    this.messageTimeout = setTimeout(() => {
      this.actionMessage.set(null);
      this.messageTimeout = null;
    }, 5000);
  }

  async onAccept(jobId: string): Promise<void> {
    this.actionJobId.set(jobId);
    const result = await this.workerJobs.acceptJob(jobId);
    this.actionJobId.set(null);
    if (result.success) {
      this.showMessage('success', 'Job accepted.');
    } else if (result.message) {
      this.showMessage('error', result.message);
    } else {
      this.showMessage('error', 'Something went wrong. Please try again.');
    }
  }

  async onReject(jobId: string): Promise<void> {
    this.actionJobId.set(jobId);
    const result = await this.workerJobs.rejectJob(jobId);
    this.actionJobId.set(null);
    if (result.success) {
      this.showMessage('success', 'Job declined.');
    } else if (result.message) {
      this.showMessage('error', result.message);
    } else {
      this.showMessage('error', 'Something went wrong. Please try again.');
    }
  }
}
