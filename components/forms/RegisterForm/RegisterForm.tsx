'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Image from 'next/image';
import { Form, FormControl } from '@/components/ui/form';
import CustomFormField from '../CustomFormField/CustomFormField';
import { RegisterFormProps } from './types';
import SubmitButton from '../SubmitButton/SubmitButton';
import { useState } from 'react';
import { registerFormValidation } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { doctors, genderOptions, identificationTypes, registerFormDefaultValues } from '@/constants';
import { Label } from '@/components/ui/label';
import { SelectItem } from '@/components/ui/select';
import FileUploader from '@/components/forms/FileUploader/FileUploader';
import { registerPatient } from '@/lib/actions/patient.actions';
import { FormFieldTypes } from '@/types/forms.types';

function RegisterForm({user}: RegisterFormProps) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);

	const form = useForm<z.infer<typeof registerFormValidation>>({
		resolver: zodResolver(registerFormValidation),
		defaultValues: {
			...registerFormDefaultValues,
		},
	});

	async function onSubmit(values: z.infer<typeof registerFormValidation>) {
		console.log(values);
		setIsLoading(true);

		let formData;

		if(values.identificationDocument?.length) {
			const blobFile = new Blob([values.identificationDocument[0]], {
				type: values.identificationDocument[0].type
			});

			formData = new FormData();
			formData.append('blobFile', blobFile);
			formData.append('fileName', values.identificationDocument[0].name);
		}
		try {
			const patientData = {
				...values,
				userId: user.$id,
				birthDate: new Date(values.birthDate),
				identificationDocument: formData
			};
			const patient = await registerPatient(patientData);

			if(patient) {router.push(`/patients/${user.$id}/new-appointment`)}

			setIsLoading(false);
		} catch(error) {
			console.log(error);
		}
	}
	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-12 flex-1'>
				<section className='space-y-4'>
					<h1 className='header'>Welcome 👋</h1>
					<p className='text-dark-700'>Let us know more about yourself</p>
				</section>
				<section className='space-y-6'>
					<div className='mb-9 space-y-1'>
						<h2 className='sub-header'>Personal information</h2>
					</div>
					<CustomFormField 
						type={FormFieldTypes.INPUT}
						control={form.control}
						name='name'
						label='Full name'
						placeholder='John Doe'
						iconSrc='/assets/icons/user.svg'
						iconAlt='user'
					/>
					<div className='flex flex-col gap-6 xl:flex-row'>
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
					</div>
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.DATE_PICKER}
							name='birthDate'
							label='Date of birth'
							placeholder='Select yout birth date'
							iconSrc='/assets/icons/calendar.svg'
							iconAlt='calendar'
						/>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.SKEKETON}
							name='gender'
							label='Gender'
							renderSkeleton={(field) => (
								<FormControl>
									<RadioGroup 
										className='flex h-11 gap-6 xl:justify-between'
										onValueChange={field.onChange}
										defaultValue={field.value as string}
									>
										{genderOptions.map(option => (
											<div key={option} className='radio-group'>
												<RadioGroupItem value={option} id={option} />
												<Label htmlFor={option} className='cursor-pointer'>{option}</Label>
											</div>
										))}
									</RadioGroup>
								</FormControl>
							)}
						/>
					</div>
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							type={FormFieldTypes.INPUT}
							control={form.control}
							name='address'
							label='Address'
							placeholder='14th Street, New York'
						/>
						<CustomFormField 
							type={FormFieldTypes.INPUT}
							control={form.control}
							name='occupation'
							label='Occupation'
							placeholder='Software Engineer'
						/>
					</div>
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.INPUT}
							name='emergencyContactName'
							label='Emergency contact name'
							placeholder="Guardian's name"
							iconSrc='/assets/icons/user.svg'
							iconAlt='email'
						/>
						<CustomFormField 
							control={form.control}
							type={FormFieldTypes.PHONE_INPUT}
							name='emergencyContactNumber'
							label='Emergency contact number'
							placeholder='8 (800) 555-35-35'
						/>
					</div>
				</section>
				<section className='space-y-6'>
					<div className='mb-9 space-y-1'>
						<h2 className='sub-header'>Medical Information</h2>
					</div>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.SELECT}
						name='primaryPhysician'
						label='Primary physician'
						placeholder='Select a physician'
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
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							type={FormFieldTypes.INPUT}
							control={form.control}
							name='insuranceProvider'
							label='Insurance provider'
							placeholder='BlueCross BlueShield'
						/>
						<CustomFormField 
							type={FormFieldTypes.INPUT}
							control={form.control}
							name='insurancePolicyNumber'
							label='Insurance policy number'
							placeholder='ABC123456789'
						/>
					</div>
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							type={FormFieldTypes.TEXTAREA}
							control={form.control}
							name='allergies'
							label='Allergies'
							placeholder='Peanuts, Penicillin, Pollen'
						/>
						<CustomFormField 
							type={FormFieldTypes.TEXTAREA}
							control={form.control}
							name='currentMedication'
							label='Current medication'
							placeholder='Ibuprofen 200mg, Paracetamol 500mg'
						/>
					</div>
					<div className='flex flex-col gap-6 xl:flex-row'>
						<CustomFormField 
							type={FormFieldTypes.TEXTAREA}
							control={form.control}
							name='familyMedicalHistory'
							label='Family medical history'
							placeholder='Mother had brain cancer, father had heart disease'
						/>
						<CustomFormField 
							type={FormFieldTypes.TEXTAREA}
							control={form.control}
							name='pastMedicalHistory'
							label='Past medical history'
							placeholder='Appendectomy, Tonsillectomy'
						/>
					</div>
				</section>
				<section className='space-y-6'>
					<div className='mb-9 space-y-1'>
						<h2 className='sub-header'>Identification and Verification</h2>
					</div>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.SELECT}
						name='identificationType'
						label='Identification type'
						placeholder='Select identification type'
					>
						{identificationTypes.map(type => (
							<SelectItem key={type} value={type} className='cursor-pointer'>
								{type}
							</SelectItem>
						))}
					</CustomFormField>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.INPUT}
						name='identificationNumber'
						label='Identification number'
						placeholder='123456789'
					/>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.SKEKETON}
						name='identificationDocument'
						label='Scanned copy of identification document'
						renderSkeleton={(field) => (
							<FormControl>
								<FileUploader 
									files={field.value as File[]}
									onChange={field.onChange}
								/>
							</FormControl>
						)}
					/>
				</section>
				<section className='space-y-6'>
					<div className='mb-9 space-y-1'>
						<h2 className='sub-header'>Consent and Privacy</h2>
					</div>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.CHECKBOX}
						name='treatmentConsent'
						label='I consent to treatment'
					/>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.CHECKBOX}
						name='disclosureConsent'
						label='I consent to disclosure of information'
					/>
					<CustomFormField 
						control={form.control}
						type={FormFieldTypes.CHECKBOX}
						name='privacyConsent'
						label='I consent to privacy policy'
					/>
				</section>
				<SubmitButton isLoading={isLoading}>Get Started</SubmitButton>
			</form>
		</Form>
	);
}

export default RegisterForm;