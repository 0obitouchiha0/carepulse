'use client';
import React from 'react';
import {useDropzone} from 'react-dropzone';
import { FileUploaderProps } from './types';
import { convertFileToUrl } from '@/lib/utils';
import Image from 'next/image';

function FileUploader({files = [], onChange}: FileUploaderProps) {
	const onDrop = (acceptedFiles: File[]) => {
		onChange(acceptedFiles);
	};
	const {getRootProps, getInputProps} = useDropzone({onDrop});

	return (
		<div {...getRootProps()} className='file-upload'>
			<input {...getInputProps()} />
			{files.length 
				? (
					<Image 
						src={convertFileToUrl(files[0])} 
						alt={files[0].name}
						width={1000}
						height={1000}
						className='max-h-[400px] overflow-hidden object-cover'
					/>
				)
				: (
					<>
						<Image 
							src='/assets/icons/upload.svg'
							alt='upload'
							width={40}
							height={40}
						/>
						<div className='file-upload_label'>
							<p className='text-14-regular'>
								<span className='text-green-500'>Click to upload</span> or drag and drop
							</p>
							<p>
								SVG, PNG, JPG or GIF (max 800x400)
							</p>
						</div>
					</>
				)
			}
		</div>
	);
}

export default FileUploader;