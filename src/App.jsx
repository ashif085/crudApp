import Home from './page/Home'

import{ BrowserRouter, Routes, Route } from 'react-router-dom'
import Create from './CRUD/Create'
import Update from './CRUD/Update'
function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/crud/Create" element={<Create/>} />
        <Route path="/crud/Update/:id" element={<Update/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
