import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import {App} from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ToastContainer
    position="bottom-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    className="custom-toast-container"
    toastClassName="custom-toast"
    bodyClassName="custom-toast-body"
    />
    <App />
    </BrowserRouter>
  </StrictMode>,
)
