import { Injectable } from '@angular/core';
import type { WorkerProfile, MatchedJob, ApiActionResult } from '../types';
import type { IApiService } from './api.interface';

export const MOCK_PROFILE: WorkerProfile = {
  workerId: '7f90df6e-b832-44e2-b624-3143d428001f',
  firstName: 'Test',
  lastName: 'Worker',
  email: 'test@example.com',
  phoneNumber: '5096290220',
  address: { formattedAddress: '123 Test St', zoneId: 'America/Chicago' },
  maxJobDistance: 20,
};

export const MOCK_JOBS: MatchedJob[] = [
  {
    jobId: 'job-1',
    jobTitle: { name: 'Job One', imageUrl: 'https://a.com/1.jpg' },
    company: {
      name: 'Co One',
      address: { formattedAddress: 'Addr 1', zoneId: 'America/Chicago' },
      reportTo: { name: 'Alice' },
    },
    wagePerHourInCents: 1000,
    milesToTravel: 2,
    shifts: [],
    branch: 'B1',
    branchPhoneNumber: '111',
  },
];

@Injectable()
export class MockApiService implements IApiService {
  getProfile(_workerId: string): Promise<WorkerProfile> {
    return Promise.resolve(MOCK_PROFILE);
  }

  getMatches(_workerId: string): Promise<MatchedJob[]> {
    return Promise.resolve([...MOCK_JOBS]);
  }

  acceptJob(_workerId: string, _jobId: string): Promise<ApiActionResult> {
    return Promise.resolve({ success: true });
  }

  rejectJob(_workerId: string, _jobId: string): Promise<ApiActionResult> {
    return Promise.resolve({ success: true });
  }
}
