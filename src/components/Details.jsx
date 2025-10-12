import React, { useContext, useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DataContext } from '../App';


export default function Details() {
const { id } = useParams();
const navigate = useNavigate();
const { data } = useContext(DataContext);
const [item, setItem] = useState(null);
const videoRef = useRef(null);
const canvasRef = useRef(null);
const [stream, setStream] = useState(null);


useEffect(() => {
const found = data.find(d => String(d.id) === String(id));
setItem(found || null);
}, [data, id]);


const startCamera = async () => {
try {
const s = await navigator.mediaDevices.getUserMedia({ video: true });
setStream(s);
if (videoRef.current) videoRef.current.srcObject = s;
} catch (err) {
alert('Unable to access camera. Please allow camera permissions.');
console.error(err);
}
};


const capture = () => {
const video = videoRef.current;
const canvas = canvasRef.current;
if (!video || !canvas) return;
canvas.width = video.videoWidth;
canvas.height = video.videoHeight;
const ctx = canvas.getContext('2d');
ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
const dataUrl = canvas.toDataURL('image/png');
// stop stream
stream && stream.getTracks().forEach(t => t.stop());
navigate('/photo', { state: { image: dataUrl } });
};


if (!item) return <div className="page center"><div className="card">Loading item...</div></div>;

return (
<div className="page">
<div className="card">
<h2>{item.name}</h2>
<p><b>Designation:</b> {item.designation}</p>
<p><b>Salary:</b> ₹{item.salary}</p>
<p><b>City:</b> {item.city}</p>
<p><b>Email:</b> {item.email}</p>


<div className="cameraSection">
<div>
{!stream && <button onClick={startCamera}>Open Camera</button>}
{stream && <button onClick={capture}>Capture Photo</button>}
</div>
<div className="cameraPreview">
<video ref={videoRef} autoPlay playsInline style={{ width: 320, maxWidth: '100%' }} />
<canvas ref={canvasRef} style={{ display: 'none' }} />
</div>
</div>


<div style={{ marginTop: 12 }}>
<button onClick={() => navigate('/list')}>Back to List</button>
</div>
</div>
</div>
);
}