import { Outlet, useNavigation } from "react-router-dom"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { Loading } from "../UI/Loading";

export const Layout=()=>{
    const navigation=useNavigation();
    console.log(navigation);
    if(navigation.state==="loading")
        return <Loading/>
    return(
        <>
        <Header></Header>
        <Outlet></Outlet>
        <Footer></Footer>
        </>
    )
}