export interface StatCardProps {
	type: 'appointments' | 'pending' | 'cancelled';
	count: number;
	label: string;
	icon: string
}