import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact, contactData } from "./pages/Contact";
import { Movies } from "./pages/Movies";
import { Layout } from "./components/layout/AppLayout";
import "./app.css";
import { ErrorPage } from "./pages/ErrorPage";
import { getMoviesApi } from "./api/MoviesData";
import { MoviesDetail } from "./components/UI/MoviesDetail";
import { getMoviesDetail } from "./api/getMoviesDetail";

export const App=()=>{
  /*Alternate way to create routes

  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path={"/"} element={<Home></Home>}></Route>
          <Route path={"/about"} element={<About></About>}></Route>
          <Route path={"/profile"} element={<Contact></Contact>}></Route>
          <Route path={"/movies"} element={<Movies></Movies>}></Route>
      </Route>
    )
);*/

  //1st method it is also a recommended way.

 const router=createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    errorElement:<ErrorPage/>,
    children:[
      {
 path:"/",
 element:<Home/>
},
{
  path:"/about",
  element:<About/>
},
{
  path:"/contact",
  element:<Contact/>,
  action:contactData
},
{
  path:"/movies",
  element:<Movies/>,
  loader:getMoviesApi
},
{
  path:"/movies/:moviesID",
 element:<MoviesDetail/>,
loader:getMoviesDetail
}
/*{
  path:"*",
  element:<ErrorPage></ErrorPage>
}*/
    ]
  },
  ])
  return  <RouterProvider router={router}/>
}
