'use client';

import {
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { CustomFormFieldProps } from './types';
import { FieldValues } from 'react-hook-form';
import RenderField from '../RenderField/RenderField';
import { FormFieldTypes } from '@/types/forms.types';

function CustomFormField<T extends FieldValues>({control, ...props}: CustomFormFieldProps<T>) {
	return (
		<FormField
			control={control}
			name={props.name}
			render={({ field }) => {
				return (
					<FormItem className='flex-1'>
						{props.type !== FormFieldTypes.CHECKBOX && props.label && (
							<FormLabel>{props.label}</FormLabel>
						)}
						<RenderField
							field={field}
							{...props}
						/>

						<FormMessage className='shad-error' />
					</FormItem>
				);
			}}
		/>
	);
}

export default CustomFormField;