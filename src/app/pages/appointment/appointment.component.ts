import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../models/appointment.model';
import { AppointmentService } from '../../services/appointment.service';

declare const Swal: { fire: (options: Record<string, unknown>) => void } | undefined;

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css'
})
export class AppointmentComponent implements OnInit {
  today = '';
  appointment: Appointment = this.createEmptyAppointment();

  constructor(private readonly appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.today = new Date().toISOString().split('T')[0];
    this.appointment.preferredDate = this.today;
  }

  validateName(): void {
    this.appointment.patientName = this.appointment.patientName.replace(/[^a-zA-Z\s]/g, '');
  }

  validateMobile(): void {
    this.appointment.mobile = this.appointment.mobile.replace(/\D/g, '').slice(0, 10);
  }

  submitAppointment(): void {
    const appointment = { ...this.appointment, createdOn: new Date() };
    this.appointmentService.submitAppointment(appointment);

    if (typeof Swal !== 'undefined') {
      Swal.fire({
        icon: 'success',
        title: 'Thank You!',
        text: "Your appointment request has been submitted successfully. Our clinic will contact you shortly to confirm your appointment.",
        confirmButtonColor: '#0d6efd'
      });
    }
    this.appointment = this.createEmptyAppointment();
    this.appointment.preferredDate = this.today;
  }

  private createEmptyAppointment(): Appointment {
    return {
      patientName: '',
      mobile: '',
      age: null,
      gender: '',
      service: '',
      preferredDate: '',
      preferredTime: '',
      message: '',
      createdOn: new Date()
    };
  }
}
