import { TestBed } from '@angular/core/testing';
import { FormatService } from './format.service';

describe('FormatService', () => {
  let service: FormatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FormatService);
  });

  it('formats cents as USD', () => {
    expect(service.formatWage(950)).toBe('$9.50');
    expect(service.formatWage(1081.7)).toBe('$10.82');
  });

  it('formats miles with one decimal', () => {
    expect(service.formatMiles(3.4)).toBe('3.4 miles');
    expect(service.formatMiles(11.666)).toBe('11.7 miles');
  });

  it('returns readable shift range', () => {
    const start = '2019-09-04T21:00:00Z';
    const end = '2019-09-05T05:00:00Z';
    const result = service.formatShiftRange(start, end);
    expect(result).toContain('–');
    expect(result.length).toBeGreaterThan(5);
  });

  it('formats 10-digit US phone', () => {
    expect(service.formatPhone('5096290220')).toBe('(509) 629-0220');
  });

  it('formats 11-digit with leading 1', () => {
    expect(service.formatPhone('15096290220')).toBe('(509) 629-0220');
  });
});
