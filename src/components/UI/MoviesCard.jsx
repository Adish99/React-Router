import { NavLink } from "react-router-dom";
import "./movies.css";
export const Card=({currVal})=>{
    return(
        <>
         <li className="hero-container">
            <div className="main-container">
                <div className="poster-container">
                    <img src={currVal.Poster} alt={currVal.imdbID} className="poster" />
                </div>
                <div className="ticket-container">
            <div className="ticket__content">
                <NavLink to={`/movies/${currVal.imdbID}`}>
 <button className="ticket__buy-btn">Watch Now</button>
                </NavLink>
            </div>
                </div>
            </div>
                        </li>
        </>
    )
}