import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Home from './functionalcomponents/home.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import Service from './functionalcomponents/service.jsx';
import Recipe from './components/recipe.jsx';
import "./index.css"
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/service" element={<Service />} />
      <Route path="/recipe/:box" element={<Recipe />} />
    </Routes>
  </BrowserRouter>,
  </StrictMode>,
)
