export interface FileUploaderProps {
	files?: File[],
	onChange: (files: File[]) => void
}