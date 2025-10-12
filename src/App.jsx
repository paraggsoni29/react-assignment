import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import List from './components/List';
import Details from './components/Details';
import PhotoResult from './components/PhotoResult';


export const DataContext = React.createContext();


export default function App() {
const [data, setData] = useState([]);
const [capturedImage, setCapturedImage] = useState(null);


return (
<DataContext.Provider value={{ data, setData, capturedImage, setCapturedImage }}>
<BrowserRouter>
<Routes>
<Route path="/" element={<Login />} />
<Route path="/list" element={<List />} />
<Route path="/details/:id" element={<Details />} />
<Route path="/photo" element={<PhotoResult />} />
</Routes>
</BrowserRouter>
</DataContext.Provider>
);
}