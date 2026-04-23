
// it starts with capital letter
// it will return jsx code
// in class based components render method is used to retrun jsx
// attriutes must e
// create cheysinappudu this vadakudhahu
// access cheysinappudu this use cheyali
import React from "react"
import Person from "./person"

// export the compoent to access this in another file
class Counter extends React.Component{
    componentDidUpdate(){
    console.log("updating...")
  }
  getSnapshotBeforeUpdate(a,b){
   console.log(a,b)
  }

  shouldComponentUpdate(){
   return true
  }
  constructor(){
   super()
    this.state={count:10}
  }
   onIncrement=()=>{
     this.setState({count:this.state.count+1})
   }
   onDecrement=()=>{
      this.setState({count:this.state.count-1})
   }
   render(){
      console.log("bus is shaking")
    return(
    <div style={{textAlign:'center'}}>
    <h1>Counter App</h1>
    <Person/>
    <div style={{display:'flex',justifyContent:'center'}}>
    <button className="btn btn-danger" onClick={this.onDecrement} >decrement</button>
    <h2 className="m-1">{this.state.count}</h2>
    <button className="btn btn-success" onClick={this.onIncrement}>increment</button>
    </div>
    </div>)
   }
}
export default Counter



