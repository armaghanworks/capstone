import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { settingsSchema, type SettingsFormValues } from './settingsSchema';

export function SettingsForm() {
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setFocus,
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    mode: 'onSubmit',
  });

  const onSubmit = async (values: SettingsFormValues) => {
    // Simulate an async save so the loading/disabled state has something to show.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSaved(true);
    console.log('Saved settings:', values);
  };

  const onInvalid = () => {
    // Move focus to the first invalid field so keyboard/screen-reader users
    // land where they need to act, instead of the page silently doing nothing.
    const firstErrorField = Object.keys(errors)[0] as keyof SettingsFormValues | undefined;
    if (firstErrorField) {
      setFocus(firstErrorField);
    }
  };

  useEffect(() => {
    if (saved) {
      const timeout = setTimeout(() => setSaved(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [saved]);

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
      <div className="field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          aria-invalid={errors.fullName ? 'true' : 'false'}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          {...register('fullName')}
        />
        {errors.fullName && (
          <p className="error" id="fullName-error" role="alert">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
        {errors.email && (
          <p className="error" id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save'}
      </button>

      {saved && (
        <p role="status" style={{ marginTop: '0.75rem', color: '#2b6cb0' }}>
          Settings saved.
        </p>
      )}
    </form>
  );
}
