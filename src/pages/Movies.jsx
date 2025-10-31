import { useLoaderData } from "react-router-dom"
import { Card } from "../components/UI/MoviesCard";

export const Movies=()=>{
    const moviesData=useLoaderData();
    return(
        <>
        <ul className="container grid grid-four--cols">
            {
                moviesData.Search.map((currVal)=>{
                    return(
                     <Card key={currVal.imdbID} currVal={currVal}></Card>  
                    )
                })
            }
        </ul>
        </>
    )
}