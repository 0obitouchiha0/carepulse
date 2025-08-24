import { Appointment } from '@/types/appwrite.types';

export interface AppointmentModalProps {
	type: 'schedule' | 'cancel',
	patientId: string,
	userId: string,
	appointment?: Appointment,
}