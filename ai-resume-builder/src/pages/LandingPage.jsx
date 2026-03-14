import React from 'react'
import { useNavigate } from 'react-router'

const LandingPage = () => {
  const navigate = useNavigate()
  return (
    <>
        <h1>Build a Resume</h1>
        <h1>That Gets Read.</h1>

        <p>Premium Design, AI-powered insights, and ATS-optimized</p>
        <p>layouts to help you land your dream job faster</p>

        <button onClick={()=> navigate("/home")}>Start Building -&gt;</button>
    </>
  )
}

export default LandingPage