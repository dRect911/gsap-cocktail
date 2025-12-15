// import React from 'react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger, SplitText)


// type Props = {}

const App = () => {
  return (
    <div className='flex-center h-screen ' >
        <h1 className="text-3xl font-bold uppercase text-green-500">Hello mf</h1>
    </div>
  )
}

export default App