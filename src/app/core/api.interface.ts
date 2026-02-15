import { InjectionToken } from '@angular/core';
import type { WorkerProfile, MatchedJob, ApiActionResult } from '../types';

export interface IApiService {
  getProfile(workerId: string): Promise<WorkerProfile>;
  getMatches(workerId: string): Promise<MatchedJob[]>;
  acceptJob(workerId: string, jobId: string): Promise<ApiActionResult>;
  rejectJob(workerId: string, jobId: string): Promise<ApiActionResult>;
}

export const API_SERVICE = new InjectionToken<IApiService>('API_SERVICE');
