import React, { useState } from 'react';
import './Login.css'; // ملف تنسيق مخصص لهذه الصفحة

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // دالة لمعالجة عملية التسجيل
  const handleLogin = (e) => {
    e.preventDefault();

    // تحقق من البيانات المدخلة
    if (username === '' || password === '') {
      setErrorMessage('Please fill in both fields');
    } else {
      setErrorMessage('');
      // هنا يمكنك تنفيذ عملية تسجيل الدخول (مثلاً إرسال الطلب إلى الخادم)
      console.log('Logged in:', { username, password });
      // بعد النجاح يمكنك إعادة توجيه المستخدم إلى الصفحة الرئيسية أو صفحة أخرى
    }
  };

  return (
    <div id="login-section" className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <button type="submit" className="login-button">Login</button>
      </form>
    </div>
  );
};

export default Login;
