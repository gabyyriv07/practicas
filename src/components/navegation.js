import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export const Navegation = () => {
    return (
        <div>
            <h1>Navegacion</h1>

            <div>
                <Link to="/">Home</Link>
                <br></br>
                <Link to="/cartitas">Cartitas</Link>
            </div>
        </div>
    )
}

