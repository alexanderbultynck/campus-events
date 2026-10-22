export interface Activity {
    readonly id: string;
    title: string;
    category: string;
    description: string;
    location: string;
    capacity: number;
    featured?: boolean;
}