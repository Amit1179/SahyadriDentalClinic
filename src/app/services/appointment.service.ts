import { Injectable } from '@angular/core';
import { Appointment } from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly appointments: Appointment[] = [];

  submitAppointment(appointment: Appointment): void {
    this.appointments.push(appointment);
  }

  getAppointments(): Appointment[] {
    return [...this.appointments];
  }
}
