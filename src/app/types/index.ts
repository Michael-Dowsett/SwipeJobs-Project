export interface Address {
  formattedAddress: string;
  zoneId: string;
}

export interface WorkerProfile {
  workerId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: Address;
  maxJobDistance: number;
}

export interface JobTitle {
  name: string;
  imageUrl: string;
}

export interface ReportTo {
  name: string;
  phone?: string;
}

export interface Company {
  name: string;
  address: Address;
  reportTo: ReportTo;
}

export interface Shift {
  startDate: string;
  endDate: string;
}

export interface MatchedJob {
  jobId: string;
  jobTitle: JobTitle;
  company: Company;
  wagePerHourInCents: number;
  milesToTravel: number;
  shifts: Shift[];
  branch: string;
  branchPhoneNumber: string;
  requirements?: string[];
}

export interface ApiActionResult {
  success: boolean;
  errorCode?: string;
  message?: string;
}
