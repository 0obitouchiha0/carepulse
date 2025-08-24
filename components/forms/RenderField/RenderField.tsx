import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { RenderFieldProps } from './types';
import { FieldValues } from 'react-hook-form';
import Image from 'next/image';
import { FormControl } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import 'react-datepicker/dist/react-datepicker.css';
import DatePicker from 'react-datepicker';
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { FormFieldTypes } from '@/types/forms.types';

function RenderField<T extends FieldValues>({type, field, iconSrc, iconAlt, placeholder, showTimeSelect, dateFormat, renderSkeleton, children, disabled, name, label}: RenderFieldProps<T>) {
	switch(type) {
		case FormFieldTypes.INPUT:
			return (
				<div className='flex rounded-md border border-dark-500 bg-dark-400'>
					{iconSrc && (
						<Image 
							src={iconSrc}
							alt={iconAlt || 'icon'}
							height={24}
							width={24}
							className='ml-2'
						/>
					)}
					<FormControl>
						<Input
							placeholder={placeholder}
							{...field}
							className='shad-input border-0'
						/>
					</FormControl>
				</div>
			);
		case FormFieldTypes.TEXTAREA:
			return (
				<FormControl>
					<Textarea
						placeholder={placeholder}
						{...field}
						className='shad-textArea'
						disabled={disabled}
					/>
				</FormControl>
			);
		case FormFieldTypes.PHONE_INPUT:
			return (
				<FormControl>
					<PhoneInput 
						defaultCountry='RU'
						placeholder={placeholder}
						international
						withCountryCallingCode
						value={field.value}
						onChange={field.onChange}
						className='input-phone'
					/>
				</FormControl>
			);
		case FormFieldTypes.DATE_PICKER:
			return (
				<div className='flex rounded-md border border-dark-500 bg-dark-400'>
					<Image 
						src='/assets/icons/calendar.svg'
						alt='calendar'
						height={24}
						width={24}
						className='ml-2'
					/>
					<FormControl>
						<DatePicker
							selected={field.value}
							onChange={field.onChange}
							showTimeSelect={showTimeSelect || false}
							dateFormat={dateFormat || 'dd.MM.yyyy'}
							timeInputLabel='Time: '
							wrapperClassName='date-picker'
						/>
					</FormControl>
				</div>
			);
		case FormFieldTypes.SKEKETON:
			return (
				renderSkeleton
					? renderSkeleton(field)
					: null
			);
		case FormFieldTypes.SELECT:
			return (
				<FormControl>
					<Select onValueChange={field.onChange} defaultValue={field.value}>
						<FormControl>
							<SelectTrigger className='shad-select-trigger'>
								<SelectValue placeholder={placeholder} />
							</SelectTrigger>
						</FormControl>
						<SelectContent className='shad-select-content'>
							{children}
						</SelectContent>
					</Select>
				</FormControl>
			);
		case FormFieldTypes.CHECKBOX:
			return (
				<FormControl>
					<div className='flex items-center gap-4'>
						<Checkbox 
							id={name}
							checked={field.value}
							onCheckedChange={field.onChange}
						/>
						<label htmlFor={name} className='checkbox-label'>
							{label}
						</label>
					</div>
				</FormControl>
			);
		default:
			break;
	}
}

export default RenderField;