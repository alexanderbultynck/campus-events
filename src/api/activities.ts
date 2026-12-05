import type { Activity } from '../types';

const API_URL = 'http://localhost:3000/activities';

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object'
        && value !== null
        && !Array.isArray(value);
}

export function isActivity(value: unknown): value is Activity {
    if (!isRecord(value)) return false;

    return typeof value.id === 'string'
        && typeof value.title === 'string'
        && typeof value.category === 'string'
        && typeof value.description === 'string'
        && typeof value.location === 'string'
        && typeof value.capacity === 'number'
        && Number.isInteger(value.capacity)
        && value.capacity >= 0
        && (value.featured === undefined || typeof value.featured === 'boolean');
}

export async function getActivities(signal: AbortSignal): Promise<Activity[]> {
    const response = await fetch(API_URL, { signal });

    if (!response.ok) {
        throw new Error('Activiteiten ophalen mislukt (HTTP ' + response.status + ').');
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data) || !data.every(isActivity)) {
        throw new Error('De API stuurde ongeldige activiteitgegevens terug.');
    }

    return data;
}