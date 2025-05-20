import React, { useEffect, useState } from 'react'
import { APIKEY, IMAGEURL } from '../Constants/constants'
import axios from '../../axios'
import './Banner.css'
function Banner() {
    const [state, setState] = useState();
    useEffect(() => {
        axios.get(`trending/all/week?api_key=${APIKEY}&language=en-US`).then((response) => {
            const results = response.data.results;
            const randomIndex = Math.floor(Math.random() * results.length);
            setState(results[randomIndex]);
        }).catch((err) => {
            alert()
        })
    }, [])
    return (
        <div
            className='banner' style={{ backgroundImage: `url(${state ? IMAGEURL + state.backdrop_path : ""})` }}>
            <div className='content' >
                <h1 className='title'>{state ? state.title ||state.name : ""}</h1>
                <div className='banner_buttons' >
                    <button className='button' >Play</button>
                    <button className='button' >My list</button>
                </div>
                <h1 className='description'>{state ? state.overview : ''}</h1>
            </div>
            <div className="fade_bottom"></div>
        </div>
    )
}

export default Banner