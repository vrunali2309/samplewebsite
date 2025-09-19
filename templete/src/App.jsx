import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Slider from './components/Slider'
import Footer from './components/Footer'
import Products from './components/Products'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import PageNotFound from './components/PageNotFound'
import Login from './pages/Login'
import Register from './pages/Register'




function App() {
 

  return (
    <>
      <Router>
        <div className='container-fluid'>
        <div className='row mb-2'>
          <div className='col-12'>
            <Header />
          </div>
        </div>
        </div>

        <Routes>
         <Route path="/" element={
          <>
          <div className='container-fluid'>
            <div className='row mb-2'>
              <div className='col-12'>
                <Slider />
              </div>
            </div><div className='container d-flex gap-2'>
                <div className='row'>
                  <div className='col-3'>
                    <Products
                      imgSrc="/img/tarkarli.jpg"
                      title="Blue Heaven Resort, Tarkarli"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                  </div>
                  <div className='col-3'>
                    <Products
                      imgSrc="/img/windmillresorts.jpg"
                      title="Hillroof Resort,Devbag"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                  </div>
                  <div className='col-3'>
                    <Products
                      imgSrc="/img/parisa.jpg"
                      title="Sunshine Resort, Malvan"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                  </div>
                  <div className='col-3'>
                    <Products
                      imgSrc="/img/guest.jpg"
                      title="Athaang Resort, Malvan"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                  </div>

                  <div className='row my-4'>
                  <div className='col-3'>
                    <Products
                      imgSrc="/img/1h.jpg"
                      title="Yogiraj Homestay, Tarkarli"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                  </div>
                   <div className='col-3'>
                    <Products
                      imgSrc="/img/h2.jpg"
                      title="Cottage Homestay, Devbag"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>

                </div>
                 <div className='col-3'>
                    <Products
                      imgSrc="/img/tar.jpg"
                      title="Vasanti Homestay, Malvan"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>
              </div>
               <div className='col-3'>
                    <Products
                      imgSrc="/img/3h.jpeg"
                      title="Aarya Homestay, Tarkarli"
                      text="Some quick example text to build on the card title and make up the bulk of the card’s content." 
                      btnText="Explore"/>
              </div>
          </div>
          </div>
          </div>
          </div>
          </>

         }>

          </Route>
          <Route path='/about' element={<About/>}/>
          <Route path='/service' element={<Service/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='*' element={<PageNotFound/>}/>

        </Routes>

    <div className='container-fluid'>
        <div className='row mb-2'>
          <div className='col-12'>
            <Footer />
          </div>
        </div>
        </div>

      </Router>
    </>
  );
  
}

export default App
