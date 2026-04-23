import { useEffect, useState } from "react"


function TimerApp(){
   
    const[count,setcount]=useState(0)
    const [start,setstart]=useState(false)
    const onStart=()=>{
        setstart((prev)=>true)
    }
    const onStop=()=>{
        setstart(false)
       
    }
    const onReset=()=>{
        setcount(0)
       setstart(false)
    }
    useEffect(()=>{
        
        let Id; 
        if(start){
            
           Id= setInterval(()=>{
               setcount((prev)=>prev+1)
            },500)
           
        }
        return ()=>{
           console.log("2",'undefined')
           clearInterval(Id)}

    },[start])
   
    return(<div style={{textAlign:'center'}}>
    <h1 className="text-primary">Stop Watch</h1>
    <h2>{count}</h2>
    <button className="btn btn-success m-1" onClick={onStart}>Start</button>
    <button className="btn btn-danger m-1" onClick={onStop}>Stop</button>
    <button className="btn btn-warning m-1" onClick={onReset}>Reset</button>
    </div>)
}
export default TimerApp