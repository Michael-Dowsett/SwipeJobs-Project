import { Injectable } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WorkerJobsService } from './worker-jobs.service';
import { API_SERVICE } from './api.interface';
import { MockApiService, MOCK_PROFILE, MOCK_JOBS } from './mock-api.service';
import type { ApiActionResult } from '../types';

describe('WorkerJobsService', () => {
  let service: WorkerJobsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WorkerJobsService,
        { provide: API_SERVICE, useClass: MockApiService },
      ],
    });
    service = TestBed.inject(WorkerJobsService);
  });

  it('loads profile and jobs from API on init', (done) => {
    // Service constructor calls load() which is async; wait for loading to finish
    const check = () => {
      if (!service.loadingReadonly()) {
        expect(service.profileReadonly()).toEqual(MOCK_PROFILE);
        expect(service.jobsReadonly()).toEqual(MOCK_JOBS);
        expect(service.errorReadonly()).toBeNull();
        done();
        return;
      }
      setTimeout(check, 20);
    };
    setTimeout(check, 20);
  });

  it('refresh updates jobs from API', (done) => {
    const check = () => {
      if (!service.loadingReadonly()) {
        service.refresh();
        setTimeout(() => {
          expect(service.jobsReadonly()).toEqual(MOCK_JOBS);
          done();
        }, 20);
        return;
      }
      setTimeout(check, 20);
    };
    setTimeout(check, 20);
  });

  it('acceptJob removes job from list on success', async () => {
    await waitForLoading(service);
    expect(service.jobsReadonly().length).toBeGreaterThan(0);
    const jobId = service.jobsReadonly()[0].jobId;
    const result = await service.acceptJob(jobId);
    expect(result.success).toBe(true);
    expect(service.jobsReadonly().some((j) => j.jobId === jobId)).toBe(false);
  });

  it('rejectJob removes job from list on success', async () => {
    await waitForLoading(service);
    const jobId = service.jobsReadonly()[0].jobId;
    const result = await service.rejectJob(jobId);
    expect(result.success).toBe(true);
    expect(service.jobsReadonly().some((j) => j.jobId === jobId)).toBe(false);
  });

});

describe('WorkerJobsService (FAIL-101 removes job)', () => {
  const fail101: ApiActionResult = {
    success: false,
    errorCode: 'FAIL-101',
    message: 'Already applied',
  };

  @Injectable()
  class Fail101Mock extends MockApiService {
    override acceptJob() {
      return Promise.resolve(fail101);
    }
  }

  let service: WorkerJobsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WorkerJobsService,
        { provide: API_SERVICE, useClass: Fail101Mock },
      ],
    });
    service = TestBed.inject(WorkerJobsService);
  });

  it('acceptJob removes job from list when errorCode is FAIL-101', async () => {
    await waitForLoading(service);
    const jobId = service.jobsReadonly()[0].jobId;
    const result = await service.acceptJob(jobId);
    expect(result.success).toBe(false);
    expect(result.errorCode).toBe('FAIL-101');
    expect(service.jobsReadonly().some((j) => j.jobId === jobId)).toBe(false);
  });
});

async function waitForLoading(workerJobs: WorkerJobsService): Promise<void> {
  while (workerJobs.loadingReadonly()) {
    await new Promise((r) => setTimeout(r, 10));
  }
}
