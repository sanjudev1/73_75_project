import { useState } from "react"


function Counter(){
   
   let [count,setcount]=useState(1)
   console.log("render...")
    const onIncrement=()=>{
     setcount(count+1)
     setcount((prev)=>prev+1)
     setcount((prev)=>prev+1)
     setcount((prev)=>prev+1)
     setcount((prev)=>prev+1)
     setcount((prev)=>prev+1)
     setcount(count+1)
     
     

    }
    const onDecrement=()=>{
        setcount(count-1)
    }
    return(<div style={{display:'flex'}}>
    <h1>Counter Application</h1>
    <button className="btn btn-danger" onClick={onDecrement}>decrement</button>
    <h2>{count}</h2>
    <button className="btn btn-success" onClick={onIncrement}>increment</button>
    </div>)
}

export default Counter