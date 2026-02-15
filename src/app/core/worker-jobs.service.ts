import { Inject, Injectable, signal } from '@angular/core';
import type { WorkerProfile, MatchedJob, ApiActionResult } from '../types';
import { API_SERVICE, type IApiService } from './api.interface';

const TEST_WORKER_ID = '7f90df6e-b832-44e2-b624-3143d428001f';

@Injectable({ providedIn: 'root' })
export class WorkerJobsService {
  private readonly profile = signal<WorkerProfile | null>(null);
  private readonly jobs = signal<MatchedJob[]>([]);
  private readonly loading = signal(true);
  private readonly error = signal<string | null>(null);

  readonly profileReadonly = this.profile.asReadonly();
  readonly jobsReadonly = this.jobs.asReadonly();
  readonly loadingReadonly = this.loading.asReadonly();
  readonly errorReadonly = this.error.asReadonly();

  constructor(@Inject(API_SERVICE) private api: IApiService) {
    this.load();
  }

  private async load(): Promise<void> {
    this.error.set(null);
    try {
      const [profileData, matchesData] = await Promise.all([
        this.api.getProfile(TEST_WORKER_ID),
        this.api.getMatches(TEST_WORKER_ID),
      ]);
      this.profile.set(profileData);
      this.jobs.set(matchesData);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      this.loading.set(false);
    }
  }

  refresh(): void {
    this.api.getMatches(TEST_WORKER_ID).then((matchesData) => {
      this.jobs.set(matchesData);
    });
  }

  async acceptJob(jobId: string): Promise<ApiActionResult> {
    const result = await this.api.acceptJob(TEST_WORKER_ID, jobId);
    const removeFromList = result.success || result.errorCode === 'FAIL-101';
    if (removeFromList) {
      this.jobs.update((list) => list.filter((j) => j.jobId !== jobId));
    }
    return result;
  }

  async rejectJob(jobId: string): Promise<ApiActionResult> {
    const result = await this.api.rejectJob(TEST_WORKER_ID, jobId);
    const removeFromList = result.success || result.errorCode === 'FAIL-101';
    if (removeFromList) {
      this.jobs.update((list) => list.filter((j) => j.jobId !== jobId));
    }
    return result;
  }
}
