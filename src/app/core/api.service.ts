import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import type { WorkerProfile, MatchedJob, ApiActionResult } from '../types';
import type { IApiService } from './api.interface';

const BASE_URL = 'https://test.swipejobs.com';

@Injectable({ providedIn: 'root' })
export class ApiService implements IApiService {
  constructor(private http: HttpClient) {}

  getProfile(workerId: string): Promise<WorkerProfile> {
    return firstValueFrom(
      this.http.get<WorkerProfile>(`${BASE_URL}/api/worker/${workerId}/profile`, {
        responseType: 'json',
      })
    ).catch(() => {
      throw new Error('Failed to load profile');
    });
  }

  getMatches(workerId: string): Promise<MatchedJob[]> {
    return firstValueFrom(
      this.http.get<MatchedJob[]>(`${BASE_URL}/api/worker/${workerId}/matches`, {
        responseType: 'json',
      })
    ).catch(() => {
      throw new Error('Failed to load matches');
    });
  }

  acceptJob(workerId: string, jobId: string): Promise<ApiActionResult> {
    return firstValueFrom(
      this.http.get<ApiActionResult>(
        `${BASE_URL}/api/worker/${workerId}/job/${jobId}/accept`,
        { responseType: 'json' }
      )
    )
      .then((data) => {
        const success = data.success !== false;
        return {
          success,
          errorCode: data.errorCode,
          message: data.message ?? (success ? undefined : 'Failed to accept job'),
        };
      })
      .catch((err) => {
        const data: ApiActionResult = err.error ?? {};
        return {
          success: false,
          errorCode: data.errorCode,
          message: data.message ?? err.message ?? 'Failed to accept job',
        };
      });
  }

  rejectJob(workerId: string, jobId: string): Promise<ApiActionResult> {
    return firstValueFrom(
      this.http.get<ApiActionResult>(
        `${BASE_URL}/api/worker/${workerId}/job/${jobId}/reject`,
        { responseType: 'json' }
      )
    )
      .then((data) => {
        const success = data.success !== false;
        return {
          success,
          errorCode: data.errorCode,
          message: data.message ?? (success ? undefined : 'Failed to reject job'),
        };
      })
      .catch((err) => {
        const data: ApiActionResult = err.error ?? {};
        return {
          success: false,
          errorCode: data.errorCode,
          message: data.message ?? err.message ?? 'Failed to reject job',
        };
      });
  }
}
