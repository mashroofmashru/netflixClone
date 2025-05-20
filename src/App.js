import React, { useEffect } from 'react'
import NavBar from './Components/NavBar/NavBar'
import Banner from './Components/Banner/Banner'
import RowPost from './Components/RowPost/RowPost'
import './App.css'
import { action, originals } from './Components/Constants/constants'
function App() {

  useEffect(()=>{

  })
  return (
    <div>
      <NavBar/>
      <Banner/>
      <RowPost title='originals' url={originals}/>
      <RowPost title='action' isSmall url={action}/>
    </div>

  );
}

export default App;
