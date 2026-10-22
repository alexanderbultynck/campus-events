import type { Activity } from "../types";

export const activities: Activity[] = [
    {
        id: 'a1',
        title: 'Workshop Git & GitHub',
        description: 'Leer samenwerken en versies beheren.',
        category: 'Workshop',
        location: 'Campus Kortrijk - Lokaal B204',
        capacity: 25,
        featured: true
    },
    {
        id: 'a2',
        title: 'Sportavond',
        description: 'Een sportieve avond met andere studenten',
        category: 'Sport',
        location: 'Sporthal campus',
        capacity: 40
    },
    {
        id: 'a3',
        title: 'Gastlezing AI',
        description: 'Ontdek hoe AI toepassingen verandert',
        category: 'Lezing',
        location: 'Aula 1',
        capacity: 0
    },
    {
        id: 'a4',
        title: 'Studieatelier',
        description: 'Werk samen en bereid je voor op de examens',
        category: 'Studie',
        location: 'Bibliotheek campus',
        capacity: 15
    }
];