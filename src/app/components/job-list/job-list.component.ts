import { Component, input, output } from '@angular/core';
import type { MatchedJob } from '../../types';
import { JobCardComponent } from '../job-card/job-card.component';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [JobCardComponent],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css',
})
export class JobListComponent {
  jobs = input.required<MatchedJob[]>();
  disabled = input<boolean>(false);
  accept = output<string>();
  reject = output<string>();
  viewShifts = output<MatchedJob>();
}
