import React, { useEffect, useState } from 'react';
import { fetchTableData } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


export default function BarGraph(){
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);


useEffect(()=>{ load(); }, []);
async function load(){
setLoading(true);
try{
const arr = await fetchTableData();
const parsed = (arr.slice(0,10).map((r,i)=>{
const name = r.name || r.employee_name || r.emp || `#${i+1}`;
const raw = r.salary || r.Salary || r.pay || r.amount || '0';
const num = Number(String(raw).replace(/[^0-9.-]/g,'')) || 0;
return { name: name.toString(), salary: num };
}));
setData(parsed);
}catch(err){ console.error(err); }
finally{ setLoading(false); }
}


return (
<div>
<h3>Bar Graph — Salaries (first 10)</h3>
<div className="card graph-box">
{loading && <div>Loading...</div>}
{!loading && data.length===0 && <div>No numeric salary data found.</div>}
{!loading && data.length>0 && (
<ResponsiveContainer width="100%" height={300}>
<BarChart data={data} margin={{ top:20, right:30, left:20, bottom:40 }}>
<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Bar dataKey="salary" />
</BarChart>
</ResponsiveContainer>
)}
</div>
</div>
);
}