import React from 'react'
import ReactDOM from 'react-dom/client'
import Aplicacion from './Aplicacion'
import './index.css'

const elementoRaiz = document.getElementById('root')
if (elementoRaiz) {
    ReactDOM.createRoot(elementoRaiz).render(
        <React.StrictMode>
            <Aplicacion />
        </React.StrictMode>,
    )
}
