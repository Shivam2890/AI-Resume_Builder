import React from 'react'
import { useNavigate } from 'react-router'

const HomePage = () => {
  const navigate = useNavigate()
  return (
    <div>
        <h3>Choose Resume Type</h3>
        
        <button onClick={() => navigate("/build")}>icon Beginner</button>
        <button>icon Expericed</button>

        <h5>Recent Resume</h5>
        <div>Resume 1</div>
        <div>Resume 2</div>
    </div>
  )
}

export default HomePage