
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';

function TrainLottieLoader() {
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let anim = null;

    Promise.all([
      import('lottie-web/build/player/lottie_light'),
      import('../assets/train-loader.json'),
    ]).then(([lottieMod, dataMod]) => {
      if (cancelled || !containerRef.current) return;
      const lottie = lottieMod.default || lottieMod;
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: dataMod.default || dataMod,
      });
    });

    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, []);

  return (
    <div className="train-loader-overlay">
      <div className="train-loader-box">
        <div ref={containerRef} className="train-lottie-player" />
        <div className="train-loader-caption">Signing in...</div>
      </div>
    </div>
  );
}

export default function Login({ onLogin }) {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (!username.trim()) {
      setError('Please enter your username.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);

    const start = Date.now();

    try {

      const response = await axios.post(
        '/api/auth/login',
        {
          username: username.trim(),
          password: password,
          rememberMe: remember,
        },
        {
          withCredentials: true,
        }
      );

      const user = response.data;

      // Preserve the minimum delay so the train loader remains visible.
      const elapsed = Date.now() - start;

      if (elapsed < 1200) {
        await new Promise(resolve =>
          setTimeout(resolve, 1200 - elapsed)
        );
      }

      onLogin(user, remember);

      navigate('/dashboard');

    } catch (err) {

      const elapsed = Date.now() - start;

      if (elapsed < 1200) {
        await new Promise(resolve =>
          setTimeout(resolve, 1200 - elapsed)
        );
      }

      if (err.response?.status === 401) {
        setError('Invalid username or password.');
      } else if (err.response?.status === 403) {
        setError(
          err.response.data?.message ||
          'You are not authorised to access this environment.'
        );
      } else {
        setError(
          err.response?.data?.message ||
          'Unable to connect to the server. Please try again.'
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-clip">

      <div className="login-clip-train">

        <img
          src="/images/login-train-1.jpg"
          alt="Indian Railways Train Red"
          className="login-train-slide img-1"
        />

        <img
          src="/images/login-train-2.jpg"
          alt="Indian Railways Train Yellow"
          className="login-train-slide img-2"
        />

        <img
          src="/images/login-train-3.jpg"
          alt="Indian Railways Train Green"
          className="login-train-slide img-3"
        />

        <div className="login-clip-overlay" />

      </div>

      <div className="login-clip-white-pane">

        <div className="login-clip-content">

          <div className="login-header-group">

            <div className="login-logo">
              <img
                src="/images/mrvclogo-transparent.png"
                alt="MRVC Logo"
              />
            </div>

            <h1 className="login-system-title">PMIS</h1>

            <p className="login-system-subtitle">
              Mumbai Railway Vikas Corporation Ltd.
            </p>

          </div>

          <h2>Sign in</h2>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <form
            id="loginForm"
            onSubmit={handleSubmit}
            noValidate
          >

            <label>Username:</label>

            <div className="form-fields">

              <input
                id="login_username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder=" "
                autoComplete="username"
                disabled={loading}
              />

            </div>

            <label>Password:</label>

            <div className="form-fields">

              <input
                id="login_password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                autoComplete="current-password"
                disabled={loading}
              />
            </div>

            <div className="form-fields-checkbox">

              <input
                type="checkbox"
                id="remember_me"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                disabled={loading}
              />

              <label htmlFor="remember_me">
                Remember Me
              </label>

            </div>

            <input
              type="submit"
              value={loading ? 'Signing in...' : 'Sign in'}
              disabled={loading}
            />

          </form>

          <a
            href="#"
            className="forgot-password"
            onClick={(e) => e.preventDefault()}
          >
            Forgot Password?
          </a>

        </div>

      </div>

      {loading && <TrainLottieLoader />}

    </div>
  );
}
