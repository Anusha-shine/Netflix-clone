import React, { useRef, useEffect, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/authContext'

function TitleCards({ title, category, data }) {
    const { toggleWatchLater, myList } = useAuth();
    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef();

    const handleWheel = (event) => {
        event.preventDefault();
        if (cardsRef.current) {
            cardsRef.current.scrollLeft += event.deltaY;
        }
    }

    useEffect(() => {
        // CASE 1: If data is passed directly (My List), use it and STOP
        if (category === "custom" || data) {
            setApiData(data || []);
        } else {
            // CASE 2: Fetch from TMDB
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNjlkYzlmOWZmMTcyZjFjMDg3NDFhMTM4YTM0OTZiNiIsIm5iZiI6MTc2NjQwMjI5My44NzM5OTk4LCJzdWIiOiI2OTQ5MjhmNWYwZjBlMTliNzcyZmMyNWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.wI74m1qpXLOkg0xkqLNsaEv-y0wfWIufX9Q7Y3szcSw"}`
                }
            };

            fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
                .then(res => res.json())
                .then(res => setApiData(res.results || []))
                .catch(err => console.error(err));
        }

        // Event Listener Logic
        const element = cardsRef.current;
        if (element) {
            element.addEventListener('wheel', handleWheel);
        }

        return () => {
            if (element) {
                element.removeEventListener('wheel', handleWheel);
            }
        };
    }, [category, data]); 

    return (
        <div className="title-cards">
            <h2>{title ? title : "Popular on Netflix"}</h2>
            <div className="card-list" ref={cardsRef}>
                {apiData && apiData.length > 0 ? apiData.map((card, index) => {
                    const isAdded = myList?.some(item => item.id === card.id);

                    return (
                        <div className="card" key={index}>
                            <Link to={`/player/${card.id}`}>
                                <img 
                                    src={card.backdrop_path ? `https://image.tmdb.org/t/p/w500${card.backdrop_path}` : ""} 
                                    alt={card.original_title} 
                                />
                                <p>{card.original_title}</p>
                            </Link>
                            <button 
                                onClick={() => toggleWatchLater(card)} 
                                className={`list-btn ${isAdded ? 'added' : ''}`}
                            >
                                {isAdded ? "✓" : "+"}
                            </button>
                        </div>
                    )
                }) : null}
            </div>
        </div>
    )
}

export default TitleCards