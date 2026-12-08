import React, { useState } from 'react';
import AuthField from '../components/AuthField.jsx';

export default function Login() {
  const [message, setMessage] = useState('');
  function submit(event) {
    event.preventDefault();
    setMessage('Login is not connected to an authentication service yet.');
  }
  return (
    <main data-fid="1284:225" className="login-screen">
      <div data-fid="1284:226" className="content">
        <div data-fid="1284:227" className="login-content">
          {/* The extraction marks this as an image but supplies no image asset. */}
          <div data-fid="1284:228" className="auth-background" aria-hidden="true" />
          <h1 data-fid="1284:229">welcome back !</h1>
          <p data-fid="1284:230" className="intro">Please verify your identity to proceed</p>
          <form className="login-form" onSubmit={submit}>
            <AuthField nodeId="1284:234" label="Email" type="email" autoComplete="username" />
            <AuthField nodeId="1284:235" label="Password" type="password" autoComplete="current-password" className="password-field" />
            <p data-fid="1284:233" className="forgot-password">Forget your password ?</p>
            <div data-fid="1284:231" className="login-button-instance">
              <button data-fid="I1284:231;31:101" className="login-button" type="submit"><span data-fid="I1284:231;31:104">Login</span></button>
            </div>
            <p data-fid="1284:232" className="account-prompt">Dont have an account ?</p>
            {message && <p role="status" className="feedback">{message}</p>}
          </form>
        </div>
      </div>
    </main>
  );
}
