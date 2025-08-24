import { Control, ControllerRenderProps, FieldPath, FieldValues, Path } from 'react-hook-form';
import { ReactNode } from 'react';
import { FormFieldTypes } from '@/types/forms.types';

export interface CustomFormFieldProps<T extends FieldValues> {
	control: Control<T>,
	name: FieldPath<T>,
	type: FormFieldTypes,
	label?: string,
	placeholder?: string,
	iconSrc?: string,
	iconAlt?: string,
	disabled?: boolean,
	dateFormat?: string,
	showTimeSelect?: boolean,
	children?: ReactNode,
	renderSkeleton?: (field: ControllerRenderProps<T, Path<T>>) => ReactNode 
}