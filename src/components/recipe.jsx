import { data, useParams } from "react-router"
import CustomCorousel from "./customCorousels"
import CustomHeader from "./customNavbar"
import { useEffect, useState } from "react"
import { CustomSpinner } from "./customSpinner"
import Flow from "../mindmap/app"


function Recipe(){
    const [singlerecipe,setsinglerecipe]=useState("")
    const {box}=useParams()
    const getsinglerecipe=()=>{
        fetch(`https://dummyjson.com/recipes/${box}`)
.then(res => res.json())
.then((jsondata)=>{
    console.log(jsondata)
  setsinglerecipe(jsondata)
});
    }
    useEffect(()=>{
        getsinglerecipe()
    },[])
    return(<>
    
    <CustomCorousel/>
    {Object.entries(singlerecipe).length?<img style={{width:'300px'}} src={singlerecipe.image}/>:<CustomSpinner/>}
    <Flow/>
    </>)
}
export default Recipe