'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Form } from '@/components/ui/form';
import CustomFormField from '../CustomFormField/CustomFormField';
import SubmitButton from '../SubmitButton/SubmitButton';
import { useState } from 'react';
import { userFormValidation } from '@/lib/validation';
import { createUser } from '@/lib/actions/patient.actions';
import { useRouter } from 'next/navigation';
import { FormFieldTypes } from '@/types/forms.types';

function PatientForm() {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);

	const form = useForm<z.infer<typeof userFormValidation>>({
		resolver: zodResolver(userFormValidation),
		defaultValues: {
			name: '',
			email: '',
			phone: '',
		},
	});

	async function onSubmit(userData: z.infer<typeof userFormValidation>) {
		setIsLoading(true);
		try {
			const user = await createUser(userData);

			if(user) {router.push(`/patients/${user['$id']}/register`)}

			setIsLoading(false);
		} catch(error) {
			console.log(error);
		}
	}
	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6 flex-1'>
				<section className='mb-12 space-y-4'>
					<h1 className='header'>Hi there 👋</h1>
					<p className='text-dark-700'>Schedule your first appointment</p>
				</section>
				<CustomFormField 
					type={FormFieldTypes.INPUT}
					control={form.control}
					name='name'
					label='Full name'
					placeholder='John Doe'
					iconSrc='/assets/icons/user.svg'
					iconAlt='user'
				/>
				<CustomFormField 
					control={form.control}
					type={FormFieldTypes.INPUT}
					name='email'
					label='Email'
					placeholder='johndoe@gmail.com'
					iconSrc='/assets/icons/email.svg'
					iconAlt='email'
				/>
				<CustomFormField 
					control={form.control}
					type={FormFieldTypes.PHONE_INPUT}
					name='phone'
					label='Phone number'
					placeholder='8 (800) 555-35-35'
				/>
				<SubmitButton isLoading={isLoading}>Get Started</SubmitButton>
			</form>
		</Form>
	);
}

export default PatientForm;