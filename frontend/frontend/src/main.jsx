import React from 'react'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthContextProvider } from './context/Authcontext'
import { SocketContextProvider } from './context/socketContext.jsx'

ReactDom.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
<AuthContextProvider>
  <SocketContextProvider>

    <App />
  </SocketContextProvider>
</AuthContextProvider>
</BrowserRouter>

)
