import { useMemo, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';

const healingPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
    alt: 'Meditation and peaceful healing ambiance',
  },
  {
    src: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=900&q=80',
    alt: 'Hands channeling energy for spiritual healing',
  },
  {
    src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
    alt: 'Spa stones and candles creating calm atmosphere',
  },
];

const sessions = [
  {
    title: 'Stress Relief Healing',
    duration: '45 min',
    price: '₹1,800',
    details: 'Ideal for anxiety, emotional release, and better sleep.',
  },
  {
    title: 'Deep Energy Balancing',
    duration: '60 min',
    price: '₹2,500',
    details: 'Focused cleansing and energizing for mind-body vitality.',
  },
  {
    title: 'Complete Chakra Alignment',
    duration: '90 min',
    price: '₹3,500',
    details: 'Full aura scan, chakra balancing, and personalized guidance.',
  },
];

const paymentOptions = [
  { method: 'PhonePe', value: '+91 98604 02012' },
  { method: 'Google Pay', value: '+91 98604 02012' },
  { method: 'UPI ID', value: 'aonemarketing220-1@okicici' },
];

const initialAuthForm = { email: '', password: '' };

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [registerData, setRegisterData] = useState(initialAuthForm);
  const [loginData, setLoginData] = useState(initialAuthForm);
  const [registerStatus, setRegisterStatus] = useState('');
  const [loginStatus, setLoginStatus] = useState('');

  const appointmentLink = useMemo(
    () => 'https://wa.me/919860402012?text=Hi%20Delight%20Healing%20Studio,%20I%20want%20to%20book%20an%20appointment.',
    [],
  );

  const handleRegisterChange = (event) => {
    setRegisterData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleLoginChange = (event) => {
    setLoginData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const registerUser = async (event) => {
    event.preventDefault();
    setRegisterStatus('Creating your account...');

    try {
      await createUserWithEmailAndPassword(auth, registerData.email, registerData.password);
      setRegisterStatus('Registration successful! You can now book your healing appointment.');
      setRegisterData(initialAuthForm);
      setActivePage('sessions');
    } catch (error) {
      setRegisterStatus(error.message);
    }
  };

  const loginUser = async (event) => {
    event.preventDefault();
    setLoginStatus('Signing you in...');

    try {
      await signInWithEmailAndPassword(auth, loginData.email, loginData.password);
      setLoginStatus('Login successful! Welcome back.');
      setLoginData(initialAuthForm);
      setActivePage('sessions');
    } catch (error) {
      setLoginStatus(error.message);
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <p className="tag">Delight Healing Studio • Professional Wellness Care</p>
        <h1>Transform Your Mind, Body & Energy</h1>
        <p className="hero-copy">
          Experience premium pranic-inspired healing, emotional cleansing, and chakra alignment in a calm, professional,
          and supportive environment.
        </p>
        <div className="hero-actions">
          <a className="appointment-btn" href={appointmentLink} target="_blank" rel="noreferrer">
            Book Appointment on WhatsApp
          </a>
          <p className="hero-contact">Appointments & WhatsApp: +91 98604 02012</p>
        </div>
      </header>

      <section className="contact-strip" aria-label="Quick contact details">
        <p>
          <strong>Payment Number:</strong> +91 98604 02012
        </p>
        <p>
          <strong>UPI:</strong> aonemarketing220-1@okicici
        </p>
        <p>
          <strong>WhatsApp Appointments:</strong> +91 98604 02012
        </p>
      </section>

      <nav className="nav-tabs" aria-label="Primary">
        {[
          ['home', 'Home'],
          ['login', 'Login'],
          ['register', 'Registration'],
          ['sessions', 'Sessions'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={activePage === id ? 'tab tab-active' : 'tab'}
            onClick={() => setActivePage(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main>
        {activePage === 'home' && (
          <section className="panel">
            <h2>Welcome to Your Healing Journey</h2>
            <p>
              Our professionally guided sessions are designed to clear energetic blockages, strengthen emotional resilience,
              and support long-term personal well-being.
            </p>
            <div className="photo-grid">
              {healingPhotos.map((photo) => (
                <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
              ))}
            </div>
          </section>
        )}

        {activePage === 'login' && (
          <section className="panel auth-panel">
            <h2>Login</h2>
            <p>Access your account to continue your healing sessions.</p>
            <form className="auth-form" onSubmit={loginUser}>
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder="Email"
                required
              />
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Password"
                minLength={6}
                required
              />
              <button type="submit">Login</button>
            </form>
            {loginStatus && <p className="status">{loginStatus}</p>}
          </section>
        )}

        {activePage === 'register' && (
          <section className="panel auth-panel">
            <h2>Registration</h2>
            <p>Create your account and begin your personalized healing plan.</p>
            <form className="auth-form" onSubmit={registerUser}>
              <input
                type="email"
                name="email"
                value={registerData.email}
                onChange={handleRegisterChange}
                placeholder="Email"
                required
              />
              <input
                type="password"
                name="password"
                value={registerData.password}
                onChange={handleRegisterChange}
                placeholder="Password (min 6 characters)"
                minLength={6}
                required
              />
              <button type="submit">Create Account</button>
            </form>
            {registerStatus && <p className="status">{registerStatus}</p>}
          </section>
        )}

        {activePage === 'sessions' && (
          <section className="panel">
            <h2>Healing Sessions</h2>
            <p>Choose your preferred session and confirm payment via PhonePe, Google Pay, or direct UPI transfer.</p>
            <div className="session-grid">
              {sessions.map((session) => (
                <article key={session.title} className="session-card">
                  <h3>{session.title}</h3>
                  <p>{session.details}</p>
                  <p>Duration: {session.duration}</p>
                  <p className="price">{session.price}</p>
                  <a className="appointment-link" href={appointmentLink} target="_blank" rel="noreferrer">
                    Book This Session
                  </a>
                </article>
              ))}
            </div>

            <div className="payment-card">
              <h3>Payment Options</h3>
              <ul>
                {paymentOptions.map((option) => (
                  <li key={option.method}>
                    <strong>{option.method}:</strong> {option.value}
                  </li>
                ))}
              </ul>
              <p>After payment, please share the payment screenshot on WhatsApp (+91 98604 02012) for confirmation.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
