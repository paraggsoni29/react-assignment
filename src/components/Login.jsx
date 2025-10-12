import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../App';
import mockData from '../data/mockData.json';


export default function Login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();
const { setData } = useContext(DataContext);


const handleLogin = async (e) => {
e.preventDefault();
if (username === 'testuser' && password === 'Test123') {
// Normally you'd call the real API here. Example (kept commented):
/*
try {
const res = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ username: 'test', password: '123456' })
});
const json = await res.json();
setData(json);
} catch (err) {
console.error('API Error', err);
// Fallback to mock data
setData(mockData);
}
*/


// API was not responding during development, so we use mock data
setData(mockData);
navigate('/list');
} else {
setError('Invalid credentials. Use username: testuser and password: Test123');
}
};


return (
<div className="page center">
<div className="card">
<h2>Login</h2>
<form onSubmit={handleLogin}>
<label>Username</label>
<input value={username} onChange={e => setUsername(e.target.value)} required />
<label>Password</label>
<input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
<button type="submit">Login</button>
</form>
{error && <p className="error">{error}</p>}
<p className="hint">(For assignment use: <b>testuser</b> / <b>Test123</b>)</p>
</div>
</div>
);
}