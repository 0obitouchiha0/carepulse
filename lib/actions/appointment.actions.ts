'use server';
import { ID, Query } from 'node-appwrite';
import { parseStringify } from '../utils';
import { databases } from '../appwrite.config';
import { Appointment } from '@/types/appwrite.types';
import { revalidatePath } from 'next/cache';
import { CreateAppointmentParams, UpdateAppointmentParams } from '@/types';

export const createAppointment = async (appointment: CreateAppointmentParams) => {
	try {
		const newAppointment = await databases.createDocument(
			process.env.NEXT_PUBLIC_DATABASE_ID!,
			process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!,
			ID.unique(),
			appointment
		);
		console.log(newAppointment);
		return parseStringify(newAppointment);
	} catch (error) {
		console.log('error', error);
	}
};

export const getAppointment = async (appointmentId: string) => {
	try {
		const appointment = await databases.getDocument(
			process.env.NEXT_PUBLIC_DATABASE_ID!,
			process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!,
			appointmentId
		);

		return parseStringify(appointment);
	} catch (error) {
		console.log('error', error);
	}
};

export const getRecentAppointmentList = async () => {
	try {
		const appointments = await databases.listDocuments(
			process.env.NEXT_PUBLIC_DATABASE_ID!,
			process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!,
			[Query.orderDesc('$createdAt')]
		);

		const initialCounts = {
			scheduledCount: 0,
			pendingCount: 0,
			cancelledCount: 0,
		};

		const counts = (appointments.documents as Appointment[]).reduce((a, v) => {
			if(v.status === 'scheduled') {a.scheduledCount++}
			else if(v.status === 'pending') {a.pendingCount++}
			else if(v.status === 'cancelled') {a.cancelledCount++}
			return a;
		}, initialCounts);

		const data = {
			totalCount: appointments.total,
			...counts,
			documents: appointments.documents
		};

		return parseStringify(data);
	} catch (error) {
		console.log('error', error);
	}
};

export const updateAppointment = async ({appointmentId, appointment}: UpdateAppointmentParams) => {
	try {
		const updatedAppointment = await databases.updateDocument(
			process.env.NEXT_PUBLIC_DATABASE_ID!,
			process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!,
			appointmentId,
			appointment
		);

		if(!updatedAppointment) {
			throw new Error('Appointment not found');
		}
		
		revalidatePath('/admin');
		return parseStringify(updatedAppointment);
	} catch (error) {
		console.log('error', error);
	}
};