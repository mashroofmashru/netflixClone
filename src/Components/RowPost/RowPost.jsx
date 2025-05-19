import React, { useEffect, useState } from 'react'
import { IMAGEURL } from '../Constants/constants';
import axios from '../../axios'
import './RowPost.css'
function RowPost(props) {
    const [movie,setMovie]=useState([]);
    useEffect(()=>{
        axios.get(props.url).then((response)=>{
            console.log(response)
            setMovie(response.data.results)
        })
    },[])
    return (
        <div className='row'>
            <h2>{props.title}</h2>
            <div className='posters'>
                {
                    movie.map((obj,index)=>
                        <img key={index} className={props.isSmall?'smallPoster':'poster'} alt='poster' src={movie? IMAGEURL + obj.backdrop_path : ""} />
                    )
                }
            </div>
        </div>
    )
}

export default RowPost