import { useState } from 'react';
import { API_BASE_URL } from './api/config.js';
import { tokenStore } from './api/tokenStore.js';

export default function ApiTest() {
 const [mobile, setMobile] = useState('7016379895');
const [password, setPassword] = useState('Admin@12345');
  const [reply, setReply] = useState('(not called yet)');

  async function login() {
    try {
      const res = await fetch(API_BASE_URL + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        tokenStore.set(data.data.token);
        setReply('Logged in as ' + data.data.user.full_name + ' (' + data.data.user.role + ')');
      } else {
        setReply(res.status + ': ' + data.message + ' ' + JSON.stringify(data.errors ?? {}));
      }
    } catch (error) {
      setReply('FAILED: ' + error.message);
    }
  }

  async function whoAmI() {
    try {
      const res = await fetch(API_BASE_URL + '/api/auth/me', {
        headers: { Authorization: 'Bearer ' + (tokenStore.get() ?? '') },
      });
      const data = await res.json();
      setReply(res.status + ': ' + JSON.stringify(data));
    } catch (error) {
      setReply('FAILED: ' + error.message);
    }
  }

  return (
    <div>
      <p>API address: {API_BASE_URL}</p>

      <input placeholder="Mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Log in</button>
      <button onClick={whoAmI}>Who am I?</button>
      <button onClick={() => { tokenStore.clear(); setReply('token cleared'); }}>Log out</button>

      <p>Reply: {reply}</p>
    </div>
  );
}