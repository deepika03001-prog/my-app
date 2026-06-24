import React, {useEffect, useState } from "react"
import axios from 'axios';
import home1 from '../assets/home1.jpg'
import home2 from '../assets/home2.jpg'
import home3 from '../assets/home3.jpg'
import home4 from '../assets/home4.jpg'
import home5 from '../assets/home5.jpg'
import home6 from '../assets/home6.jpg'
import './Home.css'
import { FaUser, FaSearch, FaSlidersH } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

function Home() {
    
    const [users, setUsers] = useState([])
    useEffect(()=>{
        axios.get('http://localhost:4041/users')
        .then(res=>{
            setValue(res.data)
        })
        .catch(err=>
            console.log("Error:" +err)
        )
    })
    return (
        <div className="home">
            <nav className="navbar">
                <h2 className="logo">Poulls</h2>

                <ul className="nav-links">
                    <li>Home</li>
                    <li>Find</li>
                    <li>Real Estate</li>
                    <li>Contact</li>
                </ul>

                <div className="nav-right">
                    <input type="text" placeholder="Search....." />
                    <button className="btn">Get in</button>
                </div>
            </nav>

            {/* Banner Section  */}
            <div className="banner" style={{backgroundImage: `url(${home4})`}}>
                <div className="banner-content">
                    <h1>Find Eco-Friendly Homes Easily</h1>
                    <p>Discover Sustainable Living Spaces For Your Future</p>
                    <button className="banner-btn">Explore Now</button>
                </div>
            </div>

            {/* Search Bar  */}
            <div className="search-bar">
                <input type="text" placeholder="Search Location             |          Property Type" />
                <div className="icons">
                    <FaUser />
                    <FaSearch />
                    <FaSlidersH />
                </div>
                <button>Search</button>
            </div>

            {/* About Section  */}
            <div className="about">
                <img src={home5} alt="about" />
            <div className="about-text">
                <h2>Welcome to Green Homes</h2>
                <p>Explore eco-friendly homes built with sustainability and comfort.
                    Choose a better better future with modern green living.
                </p>
                <button>Learn More</button>
            </div>
            </div>

            {/* Cards Section  */}
            <div className="cards">
                <div className="card">
                    <img src={home1} alt="home1" />
                    <h3>Eco Homes</h3>
                    <p>Affordable and sustainable homes.🏡</p>
                    <button>View</button>
                </div>

                <div className="card">
                    <img src={home2} alt="home2" />
                    <h3>Luxury Green</h3>
                    <p>Premium eco-friendly living homes.🏡</p>
                    <button>View</button>
                </div>

                <div className="card">
                    <img src={home3} alt="home3" />
                    <h3>Modern Villas</h3>
                    <p>Stylish and nature-friendly homes.🏡</p>
                    <button>view</button>
                </div>

                <div className="card">
                    <img src={home6} alt="home6" />
                    <h3>Golden Living</h3>
                    <p>Where modern design meets comfort. 🏡</p>
                    <button>view</button>
                </div>
            </div>
        </div>
    )
}
export default Home