import React, { useEffect, useState } from 'react'
import './Second.css'

function Second({ username, userimgurl }) {
  const [state,setState] = useState(100);
  const [messsage,setMessage] = useState("Offer is On");
  useEffect(function(){
    console.log("The side effect is happened")
    if(state>100){
      setState(100);
    }
    if (state<90 && state>=80){
      setMessage("Hurry Up") 
    }
    else if (state<80) {
      setMessage("Only Few Available")
    }
    else {
      setMessage("Offer is On")
    }
    
    },[state]);
  function addItem(){
    setState( state-1)
  }
  function removeItem(){
    setState( state+1)
  }
  return (
    <div>
      <div className='Main2'>
        <h1>Only {state} is Available</h1>        
        <h1>{messsage}</h1>
        <h1>{username}</h1>
        <img src={userimgurl} alt="" />
        <br />
        <button onClick={addItem}>Add</button>
        <button onClick={removeItem}>Remove</button>
      </div>
      <br />
    </div>
  )
}

export default Second