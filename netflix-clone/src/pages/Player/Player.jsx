import React, { useEffect, useState } from 'react';
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams, useNavigate } from 'react-router-dom'
import {useAuth} from '../../context/authContext'
function Player() {

  const { id } = useParams();
  const navigate = useNavigate();
  const {toggleWatchLater, myList} = useAuth();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  //movie details
  const [movieDetails, setMovieDetails] = useState({
    title: "",
    overview: "",
    release_date: "",
    backdrop_path: ""
  });
  const isAdded = myList?.some(item => item.id === Number(id));

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNjlkYzlmOWZmMTcyZjFjMDg3NDFhMTM4YTM0OTZiNiIsIm5iZiI6MTc2NjQwMjI5My44NzM5OTk4LCJzdWIiOiI2OTQ5MjhmNWYwZjBlMTliNzcyZmMyNWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.wI74m1qpXLOkg0xkqLNsaEv-y0wfWIufX9Q7Y3szcSw'
    }
  };

  useEffect(() => {
    //fetch trailer
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0] || {}))
      .catch(err => console.error(err));

    //fetch movie details
    fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
      .then(res => res.json())
      .then(res => setMovieDetails(res))
      .catch(err => console.error(err));

  },[id])
  return (
    <div className="player">
      <img src={back_arrow_icon} alt=""
        onClick={() => { navigate(-1) }} />
      <iframe width='90%' height='90%'
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <div className="player-title-row">
            <h2>{movieDetails.title}</h2>
            <button 
                className={`player-add-btn ${isAdded ? 'added' : ''}`}
                onClick={() => toggleWatchLater(movieDetails)}
            >
                {isAdded ? "✓ In My List" : "+ My List"}
            </button>
        </div>
        <p>{movieDetails.overview}</p>
        <div className="player-metadata">
          <span>{apiData.published_at?.slice(0, 4)}</span>
          <span>{apiData.type}</span>
          <span style={{border: '1px solid #fff', padding: '0 5px', fontSize: '12px'}}>HD</span>
        </div>
      </div>
    </div>
  )
}

export default Player