import { ControllerRenderProps, FieldPath, FieldValues, Path } from 'react-hook-form';
import { FormFieldTypes } from '../PatientForm/types';
import { ReactNode } from 'react';

export interface RenderFieldProps<T extends FieldValues> {
	field: ControllerRenderProps<T, Path<T>>,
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