import React from 'react'
import heroImage from './assets/images/illustration-hero.svg'
import './App.css'

function Home() {
  return (
    <div className='heroSection'>
        <div className='heroText'>
            <h1>A Simple Bookmark Manager</h1>
            <p>
                A clean and simple interface to organize your favourite websites.
                Open a new browser tab and see your sites load instantly. Try it for free.
            </p>
            <div className="buttons">
                <button className='btn btn-primary'>Get it on Chrome</button>
                <button className='btn btn-secondary'>Get it on Firefox</button>
            </div>
        </div>
        <div className='heroImage'>
            <img src={heroImage} alt='hero image' />
            <div className='element'></div>
        </div>
    </div>
  )
}

export default Home