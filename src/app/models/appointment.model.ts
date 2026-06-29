export interface Appointment {
  patientName: string;
  mobile: string;
  age: number | null;
  gender: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdOn: Date;
}
