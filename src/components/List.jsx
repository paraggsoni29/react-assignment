import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../App';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

export default function List() {
  const { data, setData } = useContext(DataContext);
  const [showChart, setShowChart] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // If data is empty (user navigated directly), load mockData dynamically
    if (!data || data.length === 0) {
      import('../data/mockData.json').then((mod) => setData(mod.default));
    }
  }, [data, setData]);

  const handleClick = (item) => {
    navigate(`/details/${item.id}`);
  };

  const topTen =
    data && data.length > 0
      ? data.slice(0, 10).map((d) => ({ name: d.name, salary: d.salary }))
      : [];

  return (
    <div className="page">
      <div className="header">
        <h2>Employees List</h2>
        <div>
          <button onClick={() => setShowChart((prev) => !prev)}>
            {showChart ? 'Hide' : 'Show'} Bar Chart
          </button>
        </div>
      </div>

      <div className="list">
        {data && data.length > 0 ? (
          data.map((item) => (
            <div
              key={item.id}
              className="list-item"
              onClick={() => handleClick(item)}
            >
              <div>
                <strong>{item.name}</strong>
                <div className="muted">
                  {item.designation} — {item.city}
                </div>
              </div>
              <div className="salary">₹{item.salary}</div>
            </div>
          ))
        ) : (
          <p>No data available.</p>
        )}
      </div>

      {showChart && topTen.length > 0 && (
        <div className="chartCard">
          <h3>Top 10 Salaries</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart
                data={topTen}
                margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="salary" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
