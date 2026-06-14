import React, { useState } from 'react'

const App = () => {
 let[show, setShow] = useState(false)
 
 console.log(show) 

  return (
    <>
      <button onClick={() => setShow(!show)}>{show?"hide":"show"}</button>
      {
        show  &&
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Blog</li>
          <li>Categories</li>
        </ul>
        
      } 
    </>

  )
}

export default App