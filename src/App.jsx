import React, { useState } from 'react'
import './App.css'
import LandingPage from './stores/pages/LandingPage'
import { Routes, Route } from "react-router-dom"

import MobilePage from './stores/pages/MobilePage'
import ComputerPage from './stores/pages/ComputerPage'
import ACPage from './stores/pages/ACPage'
import FridgePage from './stores/pages/FridgePage'
import MenPage from './stores/pages/MenPage'
import WomenPage from './stores/pages/WomenPage'
import SpeakerPage from './stores/pages/SpeakerPage'
import FurniturePage from './stores/pages/FurniturePage'
import KitchenPage from './stores/pages/KitchenPage'
import TVPage from './stores/pages/TVPage'
import WatchPage from './stores/pages/WatchPage'
import BookPage from './stores/pages/BookPage'



import MobileSingle from './singles/MobileSingle'
import ACSingle from './singles/ACSingle'
import ComputerSingle from './singles/ComputerSingle'
import WatchSingle from './singles/WatchSingle'
import FridgeSingle from './singles/FridgeSingle'
import MenSingle from './singles/MenSingle'
import WomenSingle from './singles/WomenSingle'
import FurnitureSingle from './singles/FurnitureSingle'
import KitchenSingle from './singles/KitchenSingle'
import TVSingle from './singles/TVSingle'
import BookSingle from './singles/BookSingle'
import SpeakerSingle from './singles/SpeakerSingle'
import UserCart from './stores/userCart'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/mobiles' element={<MobilePage />} />
          <Route path="/computers" element={<ComputerPage />} />
          <Route path="/acs" element={<ACPage />} />
          <Route path='/watches' element={<WatchPage />} />
          <Route path="/fridges" element={<FridgePage />} />
          <Route path="/menWear" element={<MenPage />} />
          <Route path="/womenWear" element={<WomenPage />} />
          <Route path="/speakers" element={<SpeakerPage />} />
          <Route path="/furniture" element={<FurniturePage />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          <Route path='/tvs' element={<TVPage />} />
          <Route path='/books' element={<BookPage />} />



          <Route path='/cart' element={<UserCart />} />


          <Route path='/mobiles/:id' element={<MobileSingle />} />
          <Route path='/computers/:id' element={<ComputerSingle />} />
          <Route path='/acs/:id' element={<ACSingle />} />
          <Route path='/watches/:id' element={<WatchSingle />} />
          <Route path='/fridges/:id' element={<FridgeSingle />} />
          <Route path='/menWear/:id' element={<MenSingle />} />
          <Route path='/womenWear/:id' element={<WomenSingle />} />
          <Route path='/speakers/:id' element={<SpeakerSingle />} />
          <Route path='/furniture/:id' element={<FurnitureSingle />} />
          <Route path='/kitchen/:id' element={<KitchenSingle />} />
          <Route path='/tvs/:id' element={<TVSingle />} />
          <Route path='/books/:id' element={<BookSingle />} />





        </Routes>
      </div>

    </>
  )
}

export default App


