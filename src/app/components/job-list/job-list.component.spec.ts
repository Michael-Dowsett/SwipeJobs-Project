import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobListComponent } from './job-list.component';
import type { MatchedJob } from '../../types';

const mockJobs: MatchedJob[] = [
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

describe('JobListComponent', () => {
  let component: JobListComponent;
  let fixture: ComponentFixture<JobListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JobListComponent);
    component = fixture.componentInstance;
  });

  it('renders empty state when no jobs', () => {
    fixture.componentRef.setInput('jobs', []);
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('[data-testid="job-list-empty"]');
    expect(el).toBeTruthy();
    expect(el?.textContent).toContain('No matched jobs');
  });

  it('renders job cards when jobs provided', () => {
    fixture.componentRef.setInput('jobs', mockJobs);
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('[data-testid="job-job-1"]');
    expect(card).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Job One');
  });
});
