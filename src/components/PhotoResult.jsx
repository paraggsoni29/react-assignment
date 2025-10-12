import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


export default function PhotoResult() {
const location = useLocation();
const navigate = useNavigate();
const image = location.state?.image || null;


useEffect(() => {
if (!image) {
// If no image (user opened directly), go back
navigate('/list');
}
}, [image, navigate]);


if (!image) return null;


return (
<div className="page center">
<div className="card">
<h2>Photo Result</h2>
<img src={image} alt="Captured" style={{ maxWidth: '100%', height: 'auto' }} />
<div style={{ marginTop: 12 }}>
<button onClick={() => navigate('/list')}>Back to List</button>
</div>
</div>
</div>
);
}