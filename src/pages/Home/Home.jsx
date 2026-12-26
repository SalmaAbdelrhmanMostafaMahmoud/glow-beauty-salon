import React from 'react'
import Hero from './Hero'
import Services from './services/Services.jsx'
import PopularServices from './PopularServices.jsx'
import Gallery from './Gallery'
import Footer from './Footer.jsx'
export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <PopularServices />
            <Gallery/>
            <Footer/>
        </>
    )
}