import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <nav className="navbar bg-dark navbar-dark navbar-expand-md fixed-top">
                <div className="container-fluid">
                    <a href="" className="navbar-brand">
                        <img
                            src="https://pn-paul.netlify.app/image/ff-logo-02.png"
                            alt=""
                            className="weblogo"
                            style={{ width: '65px' }}
                        />
                    </a>
                    <img
                        src="https://pn-paul.netlify.app/image/logo-for-mobile.png"
                        alt=""
                        className="moblogo"
                    />

                    <button
                        className="navbar-toggler"
                        data-bs-target="#na"
                        data-bs-toggle="collapse"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="navbar-collapse collapse" id="na">
                        <ul
                            className="navbar-nav ms-auto text-center"
                            style={{ textTransform: 'uppercase' }}
                        >
                            <li><Link to="/" className="nav-link">Home</Link></li>
                            <li><Link to="about" className="nav-link">About</Link></li>
                            <li><Link to="brand" className="nav-link">Brand</Link></li>
                            <li><Link to="ourteam" className="nav-link">OurTeam</Link></li>
                            <li><Link to="pressrelease" className="nav-link">Press Release</Link></li>
                            <li><Link to="contact" className="nav-link">Contact</Link></li>
                            <li><Link to="carrers" className="nav-link">Carrers</Link></li>
                            <li>
                                <Link to="franchise" className="nav-link franch">Franchise</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header