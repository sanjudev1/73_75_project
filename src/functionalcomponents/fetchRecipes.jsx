import { useEffect, useState } from "react"
import { CustomSpinner } from "../components/customSpinner"
import { NavLink } from "react-router"

function Getproducts() {
    const [data, setdata] = useState("")
   
 
   const onIncrement=()=>{
    setcount((prev)=>prev+1)
   }  

    const fetchRecipes = () => {
        fetch('https://dummyjson.com/recipes')
            .then(res => res.json())
            .then((jsondata) => {
                console.log(jsondata)
                setdata(jsondata.recipes)
            })
    }

    useEffect(() => {
       
        fetchRecipes()
    }, [])

    return (<div style={{display:'flex',flexWrap:'wrap'}}>
        
        {data ?
            data.map((e, index) => <NavLink to={`/recipe/${e.id}`}><img key={index} style={{ width: '280px' }} src={e.image} /></NavLink>)
            : <CustomSpinner />}
    </div>)
}
export default Getproducts