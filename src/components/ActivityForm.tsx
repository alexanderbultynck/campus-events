import { useState } from 'react';
import type { FormEvent } from 'react';
import type { ActivityFormValues, CreateActivityInput } from '../types';
import {
  emptyActivityFormValues,
  validateActivityForm,
} from '../utils/activityForm';
import type { ActivityFormErrors } from '../utils/activityForm';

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
          <label htmlFor="form-title">Titel</label>
          <input
            id="form-title"
            type="text"
            value={form.title}
            aria-invalid={errors.title !== undefined}
            aria-describedby={errors.title ? 'form-title-error' : undefined}
            onChange={(event) => {
              const title = event.currentTarget.value;
              setForm((previous) => ({ ...previous, title }));
            }}
          />
          {errors.title && (
            <p className="form-error" id="form-title-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="form-category">Categorie</label>
          <select
            id="form-category"
            value={form.category}
            aria-invalid={errors.category !== undefined}
            aria-describedby={errors.category ? 'form-category-error' : undefined}
            onChange={(event) => {
              const category = event.currentTarget.value;
              setForm((previous) => ({ ...previous, category }));
            }}
          >
            <option value="">Kies een categorie</option>
            <option value="Workshop">Workshop</option>
            <option value="Sport">Sport</option>
            <option value="Lezing">Lezing</option>
            <option value="Studie">Studie</option>
          </select>
          {errors.category && (
            <p className="form-error" id="form-category-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div className="form-field form-field--wide">
          <label htmlFor="form-description">Beschrijving</label>
          <textarea
            id="form-description"
            rows={3}
            value={form.description}
            aria-invalid={errors.description !== undefined}
            aria-describedby={errors.description ? 'form-description-error' : undefined}
            onChange={(event) => {
              const description = event.currentTarget.value;
              setForm((previous) => ({ ...previous, description }));
            }}
          />
          {errors.description && (
            <p className="form-error" id="form-description-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="form-location">Locatie</label>
          <input
            id="form-location"
            type="text"
            value={form.location}
            aria-invalid={errors.location !== undefined}
            aria-describedby={errors.location ? 'form-location-error' : undefined}
            onChange={(event) => {
              const location = event.currentTarget.value;
              setForm((previous) => ({ ...previous, location }));
            }}
          />
          {errors.location && (
            <p className="form-error" id="form-location-error" role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="form-capacity">Capaciteit</label>
          <input
            id="form-capacity"
            type="number"
            min="0"
            step="1"
            value={form.capacity}
            aria-invalid={errors.capacity !== undefined}
            aria-describedby={errors.capacity ? 'form-capacity-error' : undefined}
            onChange={(event) => {
              const capacity = event.currentTarget.value;
              setForm((previous) => ({ ...previous, capacity }));
            }}
          />
          {errors.capacity && (
            <p className="form-error" id="form-capacity-error" role="alert">
              {errors.capacity}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" onClick={onCancel}>Annuleren</button>
        )}
      </div>
    </form>
  );
}
