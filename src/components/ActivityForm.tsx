import { useState } from 'react';
import type { FormEvent } from 'react';
import type { ActivityFormValues, CreateActivityInput } from '../types';
import {
    emptyActivityFormValues,
    validateActivityForm,
    type ActivityFormErrors,
} from '../utils/activityForm';

interface ActivityFormProps {
    initialValues: ActivityFormValues;
    submitLabel: string;
    onSave: (input: CreateActivityInput) => void;
    onCancel?: () => void;
}

export default function ActivityForm({
    initialValues,
    submitLabel,
    onSave,
    onCancel,
}: ActivityFormProps) {
    const [form, setForm] = useState<ActivityFormValues>(initialValues);
    const [errors, setErrors] = useState<ActivityFormErrors>({});

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();

        const result = validateActivityForm(form);
        setErrors(result.errors);

        if (result.input === null) {
            return;
        }

        onSave(result.input);
        setForm(emptyActivityFormValues);
        setErrors({});
    }

    return (
        <form className="activity-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
                <div className="form-field">
                    <label htmlFor="activity-title">Titel</label>
                    <input
                        id="activity-title"
                        type="text"
                        value={form.title}
                        aria-invalid={errors.title !== undefined}
                        aria-describedby={errors.title ? 'title-error' : undefined}
                        onChange={(e) => {
                            const title = e.currentTarget.value;
                            setForm((prev) => ({ ...prev, title }));
                        }}
                    />
                    {errors.title && (
                        <p id="title-error" className="form-error" role="alert">
                            {errors.title}
                        </p>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="activity-category">Categorie</label>
                    <select
                        id="activity-category"
                        value={form.category}
                        aria-invalid={errors.category !== undefined}
                        aria-describedby={errors.category ? 'category-error' : undefined}
                        onChange={(e) => {
                            const category = e.currentTarget.value;
                            setForm((prev) => ({ ...prev, category }));
                        }}
                    >
                        <option value="">-- Kies een categorie --</option>
                        <option value="Workshop">Workshop</option>
                        <option value="Sport">Sport</option>
                        <option value="Lezing">Lezing</option>
                        <option value="Sociaal">Sociaal</option>
                    </select>
                    {errors.category && (
                        <p id="category-error" className="form-error" role="alert">
                            {errors.category}
                        </p>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="activity-location">Locatie</label>
                    <input
                        id="activity-location"
                        type="text"
                        value={form.location}
                        aria-invalid={errors.location !== undefined}
                        aria-describedby={errors.location ? 'location-error' : undefined}
                        onChange={(e) => {
                            const location = e.currentTarget.value;
                            setForm((prev) => ({ ...prev, location }));
                        }}
                    />
                    {errors.location && (
                        <p id="location-error" className="form-error" role="alert">
                            {errors.location}
                        </p>
                    )}
                </div>

                <div className="form-field">
                    <label htmlFor="activity-capacity">Capaciteit</label>
                    <input
                        id="activity-capacity"
                        type="number"
                        min="0"
                        step="1"
                        value={form.capacity}
                        aria-invalid={errors.capacity !== undefined}
                        aria-describedby={errors.capacity ? 'capacity-error' : undefined}
                        onChange={(e) => {
                            const capacity = e.currentTarget.value;
                            setForm((prev) => ({ ...prev, capacity }));
                        }}
                    />
                    {errors.capacity && (
                        <p id="capacity-error" className="form-error" role="alert">
                            {errors.capacity}
                        </p>
                    )}
                </div>

                <div className="form-field form-field--wide">
                    <label htmlFor="activity-description">Beschrijving</label>
                    <textarea
                        id="activity-description"
                        rows={3}
                        value={form.description}
                        aria-invalid={errors.description !== undefined}
                        aria-describedby={errors.description ? 'description-error' : undefined}
                        onChange={(e) => {
                            const description = e.currentTarget.value;
                            setForm((prev) => ({ ...prev, description }));
                        }}
                    />
                    {errors.description && (
                        <p id="description-error" className="form-error" role="alert">
                            {errors.description}
                        </p>
                    )}
                </div>
            </div>

            <div className="form-actions">
                <button type="submit">{submitLabel}</button>
                {onCancel && (
                    <button type="button" onClick={onCancel}>
                        Annuleren
                    </button>
                )}
            </div>
        </form>
    );
}