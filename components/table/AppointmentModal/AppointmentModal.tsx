import React, { useState } from 'react';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AppointmentModalProps } from './types';
import AppointmentForm from '@/components/forms/AppointmentForm/AppointmentForm';

function AppointmentModal({type, patientId, userId, appointment}: AppointmentModalProps) {
	const [open, setOpen] = useState(false);
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button 
					variant='ghost' 
					className={`capitalize ${type === 'schedule' && 'text-green-500'}`}
				>
					{type}
				</Button>
			</DialogTrigger>
			<DialogContent className='shad-dialog sm:max-w-md'>
				<DialogHeader className='mb-4 space-y-3'>
					<DialogTitle className='capitalize'>{type} appointment</DialogTitle>
					<DialogDescription>
						Please, fill in the following details to {type} an appointment
					</DialogDescription>
					<AppointmentForm type={type} userId={userId} patientId={patientId} setOpen={setOpen} appointment={appointment}/>
				</DialogHeader>
			</DialogContent>
		</Dialog>
	);
}

export default AppointmentModal;