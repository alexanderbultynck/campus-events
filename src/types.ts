export interface Activity {
    readonly id: string;
    title: string;
    category: string;
    description: string;
    location: string;
    capacity: number;
    featured?: boolean;
}

export type CreateActivityInput = Omit<Activity, 'id' | 'featured'>;

export interface ActivityFormValues {
    title: string;
    category: string;
    description: string;
    location: string;
    capacity: string;
}