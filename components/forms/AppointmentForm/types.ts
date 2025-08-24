import { Appointment } from '@/types/appwrite.types';

export interface AppointmentFormProps {
	type: 'create' | 'cancel' | 'schedule',
	userId: string,
	patientId: string,
	setOpen?: (open: boolean) => void,
	appointment?: Appointment
}