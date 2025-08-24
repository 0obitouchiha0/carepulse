'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';

import { Form } from '@/components/ui/form';
import CustomFormField from '../CustomFormField/CustomFormField';
import { AppointmentFormProps } from './types';
import SubmitButton from '../SubmitButton/SubmitButton';
import { useState } from 'react';
import { getAppointmentSchema } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import { doctors } from '@/constants';
import { SelectItem } from '@/components/ui/select';
import { createAppointment, updateAppointment } from '@/lib/actions/appointment.actions';
import { FormFieldTypes } from '@/types/forms.types';
import { Status } from '@/types';

function AppointmentForm({type, userId, patientId, appointment, setOpen}: AppointmentFormProps) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);

	const appointmentFormValidation = getAppointmentSchema(type);

	const form = useForm<z.infer<typeof appointmentFormValidation>>({
		resolver: zodResolver(appointmentFormValidation),
		defaultValues: {
			primaryPhysician: appointment?.primaryPhysician || '',
			schedule: appointment?.schedule ? new Date(appointment.schedule) : new Date(),
			reason: appointment?.reason || '',
			note: appointment?.note || '',
			cancellationReason: appointment?.cancellationReason || '',
		},
	});

	async function onSubmit(values: z.infer<typeof appointmentFormValidation>) {
		setIsLoading(true);
		let status;
		if(type === 'schedule') {status = 'scheduled'}
		if(type === 'create') {status = 'pending'}
		if(type === 'cancel') {status = 'cancelled'}
		try {
			if(type === 'create' && patientId) {
				const appointmentData = {
					userId,
					patient: patientId,
					primaryPhysician: values.primaryPhysician,
					schedule: new Date(values.schedule),
					reason: values.reason,
					note: values.note,
					status: status as Status
				};
				const createdAppointment = await createAppointment(appointmentData);
				if(createdAppointment) {
					form.reset();
					router.push(`/patients/${userId}/new-appointment/success?appointmentId=${createdAppointment.$id}`);
				}
			} else {
				const appointmentToUpdate = {
					userId,
					appointmentId: appointment?.$id || '',
					appointment: {
						primaryPhysician: values?.primaryPhysician,
						schedule: new Date(values?.schedule),
						cancellationReason: values?.reason,
						note: values?.note,
						status,
					},
					type
				};

				const updatedAppointment = await updateAppointment(appointmentToUpdate);

				if(updatedAppointment) {
					setOpen?.(false);
					form.reset();
				}
			}

			{setIsLoading(false)}
		} catch(error) {
			console.log(error);
		}
	}
	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 flex-1'>
				{type === 'create' && 
					<section className='mb-12 space-y-4'>
						<h1 className='header'>New Appointment</h1>
						<p className='text-dark-700'>Request a new appointment in 10 seconds</p>
					</section>
				}
				{type !== 'cancel' ? 
					<>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.SELECT}
							name='primaryPhysician'
							label='Doctor'
							placeholder='Select a doctor'
						>
							{doctors.map((doctor, i) => (
								<SelectItem key={doctor.name + i} value={doctor.name}>
									<div className='flex items-center gap-2 cursor-pointer'>
										<Image 
											src={doctor.image} 
											alt='doctor'
											height={32}
											width={32}
											className='rounded-full border border-dark-500' 
										/>
										<p>{doctor.name}</p>
									</div>
								</SelectItem>
							))}
						</CustomFormField>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.DATE_PICKER}
							name='schedule'
							label='Expected appointment date'
							showTimeSelect
							dateFormat='MM/dd/yyy - hh:mm aa'
							iconSrc='/assets/icons/calendar.svg'
							iconAlt='calendar'
						/>
						<div className='flex flex-col gap-6 xl:flex-row'>
							<CustomFormField 
								type={FormFieldTypes.TEXTAREA}
								control={form.control}
								name='reason'
								label='Reason for appointment'
								placeholder='Enter appointment reason'
							/>
							<CustomFormField 
								type={FormFieldTypes.TEXTAREA}
								control={form.control}
								name='note'
								label='Notes'
								placeholder='Enter notes'
							/>
						</div>
					</>
					: (
						<CustomFormField 
							type={FormFieldTypes.TEXTAREA}
							control={form.control}
							name='cancellationReason'
							label='Reason for cancellation'
							placeholder='Enter cancellation reason'
						/>
					)
				}
				
				<SubmitButton isLoading={isLoading} className={`${type === 'cancel' ? 'shad-danger-btn' : 'shad-primary-btn'} w-full`}>
					{type === 'cancel' 
						? 'Cancel appointment'
						: type === 'create' 
							? 'Create appointment'
							: 'Schedule appointment'}
				</SubmitButton>
			</form>
		</Form>
	);
}

export default AppointmentForm;