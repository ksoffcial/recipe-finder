import React, { useState } from 'react'
import Home from './Home'
import { Route, Routes } from 'react-router-dom'
import Product from './Product'

const App = () => {
  const [name, setName] = useState("Caprese Salad")
  console.log(name)
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home setName={setName}/>} />
        <Route path='/product' element={<Product name={name}/>}/>
      </Routes>
    </div>
  )
}

export default App