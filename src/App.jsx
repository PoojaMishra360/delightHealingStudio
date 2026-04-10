import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';

const sessions = [
  { title: 'Stress Relief Healing', duration: '45 min', price: 60, paymentLink: 'https://buy.stripe.com/test_00g4gw3r4a0f8Yw3cc' },
  { title: 'Deep Energy Balancing', duration: '60 min', price: 90, paymentLink: 'https://buy.stripe.com/test_5kA3cs7Hk6VZf7GfYZ' },
  { title: 'Complete Chakra Alignment', duration: '90 min', price: 140, paymentLink: 'https://buy.stripe.com/test_6oE4gw8LocSX1fWaEE' },
];

export default function App() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const registerUser = async (e) => {
    e.preventDefault();
    setStatus('Creating your account...');

    try {
      await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      setStatus('Registration successful! Please choose your healing session and continue to payment.');
      setFormData({ email: '', password: '' });
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <p className="tag">Holistic Wellness • Energy Balance • Inner Calm</p>
        <h1>Delight Healing Studio</h1>
        <p>
          Transform your well-being with guided energy healing sessions inspired by traditional pranic healing practices.
        </p>
      </header>

      <main>
        <section className="card">
          <h2>Register for Healing Sessions</h2>
          <form onSubmit={registerUser} className="register-form">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password (min 6 characters)"
              minLength={6}
              required
            />
            <button type="submit">Create Account</button>
          </form>
          {status && <p className="status">{status}</p>}
        </section>

        <section className="sessions">
          <h2>Healing Sessions & Payment</h2>
          <p>Select a session and proceed directly to payment.</p>
          <div className="session-grid">
            {sessions.map((session) => (
              <article key={session.title} className="session-card">
                <h3>{session.title}</h3>
                <p>Duration: {session.duration}</p>
                <p className="price">${session.price}</p>
                <a href={session.paymentLink} target="_blank" rel="noreferrer" className="pay-btn">
                  Proceed to Payment
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
