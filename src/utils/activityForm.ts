import type { Activity, ActivityFormValues, CreateActivityInput } from '../types';

export interface ActivityFormErrors {
    title?: string;
    category?: string;
    description?: string;
    location?: string;
    capacity?: string;
}

export const emptyActivityFormValues: ActivityFormValues = {
    title: '',
    category: '',
    description: '',
    location: '',
    capacity: '',
};

export function toFormValues(activity: Activity): ActivityFormValues {
    return {
        title: activity.title,
        category: activity.category,
        description: activity.description,
        location: activity.location,
        capacity: String(activity.capacity),
    };
}

export function validateActivityForm(values: ActivityFormValues): {
    input: CreateActivityInput | null;
    errors: ActivityFormErrors;
} {
    const errors: ActivityFormErrors = {};
    const title = values.title.trim();
    const category = values.category.trim();
    const description = values.description.trim();
    const location = values.location.trim();
    const capacityText = values.capacity.trim();

    if (title.length === 0) {
        errors.title = 'Vul een titel in.';
    }
    if (category.length === 0) {
        errors.category = 'Kies een categorie.';
    }
    if (description.length === 0) {
        errors.description = 'Vul een korte beschrijving in.';
    }
    if (location.length === 0) {
        errors.location = 'Vul een locatie in.';
    }

    const capacity = Number(capacityText);

    if (capacityText.length === 0) {
        errors.capacity = 'Vul het aantal plaatsen in.';
    } else if (!Number.isInteger(capacity) || capacity < 0) {
        errors.capacity = 'Gebruik een geheel getal van minstens 0.';
    }

    if (Object.keys(errors).length > 0) {
        return { input: null, errors };
    }

    return {
        input: { title, category, description, location, capacity },
        errors: {},
    };
}