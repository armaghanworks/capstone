import { useState } from 'react';

export function SettingsForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name === '' || email === '') {
      alert('Please fill out all fields');
      return;
    }
    alert('Saved!');
    console.log({ name, email });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="field">
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button type="submit">Save</button>
    </form>
  );
}
