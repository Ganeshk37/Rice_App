import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import "/node_modules/bootstrap/dist/css/bootstrap.css"
import 'bootstrap-icons/font/bootstrap-icons.css'
import '/node_modules/bootstrap/dist/css/bootstrap.min.css';
import '/node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import "./styles/theme.css"
import "./styles/about.css"
import "./styles/contact.css"
import "./styles/blog.css"
import "./styles/HeroSection.css"
import { AuthProvider } from './store/context/AuthContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
    <AuthProvider>  {/* provides user login status and role to components  */}
     <App />
     </AuthProvider>  {/* childern component for authProvider  */}
     </BrowserRouter>
    
  </StrictMode>,
)
