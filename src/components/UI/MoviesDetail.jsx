import { NavLink, useLoaderData } from "react-router-dom"
import styles from"./movies.module.css";

export const MoviesDetail=()=>{
 const moviesData=useLoaderData();
 console.log(moviesData);
 const {Actor,Poster,Title,imdbRating,Year,Plot,BoxOffice,imdbID}=moviesData;
    return(
        <>
       <li className={`${styles["hero-container"]} ${styles["hero-movie-container"]}`}>
        <div className={styles["main-container"]}>
        <div className={styles["poster-container"]}>
            <NavLink to="#">
                <img src={Poster} className={styles.poster} alt={imdbID}/>
            </NavLink>
        </div>
        <div className={styles["ticket-container"]}>
        <div className={styles.ticket__content}>
            <h4 className={styles["ticket__movie-title"]}>{Title}</h4>
            <p>{Plot}</p>
            <p className={styles["ticket__current-price"]}>Year:{Year}</p>
            <p className={styles["ticket__current-price"]}>Type:{imdbRating}</p>
        <button className={styles["ticket__buy-btn"]}>Buy Now</button>
        </div>
        </div>
        </div>
       </li>
        </>
    )
}