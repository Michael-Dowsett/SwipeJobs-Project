import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobCardComponent } from './job-card.component';
import type { MatchedJob } from '../../types';
import { FormatService } from '../../core/format.service';

const mockJob: MatchedJob = {
  jobId: 'job-1',
  jobTitle: {
    name: 'Test Job',
    imageUrl: 'https://example.com/img.jpg',
  },
  company: {
    name: 'Test Co',
    address: {
      formattedAddress: '123 Test St',
      zoneId: 'America/Chicago',
    },
    reportTo: { name: 'Jane Doe', phone: '5551234567' },
  },
  wagePerHourInCents: 1000,
  milesToTravel: 5,
  shifts: [
    { startDate: '2019-09-04T21:00:00Z', endDate: '2019-09-05T05:00:00Z' },
  ],
  branch: 'Main',
  branchPhoneNumber: '5550000000',
};

describe('JobCardComponent', () => {
  let component: JobCardComponent;
  let fixture: ComponentFixture<JobCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobCardComponent],
      providers: [FormatService],
    }).compileComponents();

    fixture = TestBed.createComponent(JobCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('job', mockJob);
    fixture.detectChanges();
  });

  it('renders job title and company', () => {
    expect(fixture.nativeElement.textContent).toContain('Test Job');
    expect(fixture.nativeElement.textContent).toContain('Test Co');
  });

  it('emits accept with jobId when accept button clicked', () => {
    let emitted: string | undefined;
    component.accept.subscribe((id) => (emitted = id));
    fixture.nativeElement.querySelector('button.accept').click();
    expect(emitted).toBe('job-1');
  });

  it('emits reject with jobId when reject button clicked', () => {
    let emitted: string | undefined;
    component.reject.subscribe((id) => (emitted = id));
    fixture.nativeElement.querySelector('button.reject').click();
    expect(emitted).toBe('job-1');
  });

  it('does not emit when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    let acceptEmitted = false;
    let rejectEmitted = false;
    component.accept.subscribe(() => (acceptEmitted = true));
    component.reject.subscribe(() => (rejectEmitted = true));
    fixture.nativeElement.querySelector('button.accept').click();
    fixture.nativeElement.querySelector('button.reject').click();
    expect(acceptEmitted).toBe(false);
    expect(rejectEmitted).toBe(false);
  });
});
