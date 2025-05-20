import React, { useEffect, useState } from 'react'
import YouTube from 'react-youtube';
import { APIKEY, IMAGEURL } from '../Constants/constants';
import axios from '../../axios'
import './RowPost.css'
function RowPost(props) {
    const [movie, setMovie] = useState([]);
    const [urlId, setUrlId] = useState('');
    useEffect(() => {
        axios.get(props.url).then((response) => {
            console.log(response)
            setMovie(response.data.results)
        })
    }, [props.url])

    const opts = {
        height: '390',
        width: '100%',
        playerVars: {
            autoplay: 0,
        }
    };

    function handleMovieClick(id) {
        axios.get(`movie/${id}/videos?api_key=${APIKEY}&language=en-US`).then((response) => {
            if (response.data.results.length !== 0) {
                setUrlId(response.data.results[0])
            } else {
                alert('The resource you requested could not be found.')
            }
        })

    }
    return (
        <div className='row'>
            <h2>{props.title}</h2>
            <div className='posters'>
                {
                    movie.map((obj, index) => {
                        return (
                            <div key={index} onClick={() => { handleMovieClick(obj.id) }} className='poster-container'>
                                <img key={index} className={props.isSmall ? 'smallPoster' : 'poster'} alt='poster' src={movie ? IMAGEURL + obj.backdrop_path : ""} />
                                <div className="poster-overlay">
                                    <h4>{obj.name || obj.title}</h4>
                                </div>
                            </div>
                        )
                    }
                    )
                }
            </div>
            {urlId && (
                <YouTube opts={opts} videoId={urlId} />
            )}
        </div>
    )
}

export default RowPost