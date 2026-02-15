import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ApiService } from './api.service';
import type { WorkerProfile, MatchedJob, ApiActionResult } from '../types';

const BASE = 'https://test.swipejobs.com';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService],
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getProfile returns profile and uses GET', async () => {
    const profile: WorkerProfile = {
      workerId: 'w1',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@test.com',
      phoneNumber: '5551234567',
      address: { formattedAddress: '1 Main St', zoneId: 'America/Chicago' },
      maxJobDistance: 15,
    };
    const promise = service.getProfile('w1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/profile`);
    expect(req.request.method).toBe('GET');
    req.flush(profile);
    await expectAsync(promise).toBeResolvedTo(profile);
  });

  it('getProfile throws on HTTP error', async () => {
    const promise = service.getProfile('w1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/profile`);
    req.flush('Not found', { status: 404, statusText: 'Not Found' });
    await expectAsync(promise).toBeRejectedWithError('Failed to load profile');
  });

  it('getMatches returns jobs and uses GET', async () => {
    const jobs: MatchedJob[] = [
      {
        jobId: 'j1',
        jobTitle: { name: 'Job A', imageUrl: 'https://a.com/1.jpg' },
        company: {
          name: 'Co A',
          address: { formattedAddress: 'Addr A', zoneId: 'America/Chicago' },
          reportTo: { name: 'Bob' },
        },
        wagePerHourInCents: 1200,
        milesToTravel: 3,
        shifts: [],
        branch: 'B1',
        branchPhoneNumber: '111',
      },
    ];
    const promise = service.getMatches('w1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/matches`);
    expect(req.request.method).toBe('GET');
    req.flush(jobs);
    await expectAsync(promise).toBeResolvedTo(jobs);
  });

  it('getMatches throws on HTTP error', async () => {
    const promise = service.getMatches('w1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/matches`);
    req.flush('Error', { status: 500, statusText: 'Server Error' });
    await expectAsync(promise).toBeRejectedWithError('Failed to load matches');
  });

  it('acceptJob returns result and uses GET', async () => {
    const body: ApiActionResult = { success: true };
    const promise = service.acceptJob('w1', 'j1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/job/j1/accept`);
    expect(req.request.method).toBe('GET');
    req.flush(body);
    await expectAsync(promise).toBeResolvedTo({
      success: true,
      errorCode: undefined,
      message: undefined,
    });
  });

  it('acceptJob returns failure from body when success is false', async () => {
    const body: ApiActionResult = {
      success: false,
      errorCode: 'FAIL-101',
      message: 'Job no longer available',
    };
    const promise = service.acceptJob('w1', 'j1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/job/j1/accept`);
    req.flush(body);
    await expectAsync(promise).toBeResolvedTo({
      success: false,
      errorCode: 'FAIL-101',
      message: 'Job no longer available',
    });
  });

  it('acceptJob returns failure on HTTP error', async () => {
    const promise = service.acceptJob('w1', 'j1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/job/j1/accept`);
    req.flush(
      { success: false, errorCode: 'ERR' },
      { status: 400, statusText: 'Bad Request' }
    );
    const result = await promise;
    expect(result.success).toBe(false);
    expect(result.errorCode).toBe('ERR');
  });

  it('rejectJob returns result and uses GET', async () => {
    const body: ApiActionResult = { success: true };
    const promise = service.rejectJob('w1', 'j1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/job/j1/reject`);
    expect(req.request.method).toBe('GET');
    req.flush(body);
    await expectAsync(promise).toBeResolvedTo({
      success: true,
      errorCode: undefined,
      message: undefined,
    });
  });

  it('rejectJob returns failure on HTTP error', async () => {
    const promise = service.rejectJob('w1', 'j1');
    const req = httpMock.expectOne(`${BASE}/api/worker/w1/job/j1/reject`);
    req.flush(
      { success: false, message: 'Reject failed' },
      { status: 500, statusText: 'Server Error' }
    );
    const result = await promise;
    expect(result.success).toBe(false);
    expect(result.message).toBe('Reject failed');
  });
});
