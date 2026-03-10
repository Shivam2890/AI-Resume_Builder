import React from 'react'
import StatsProgress from '../ui/StatsProgress'
import PersonalInfo from '../components/builder/PersonalInfo'

const BuilderPage = () => {
  return (
    <div>
      <StatsProgress score={59} />
      <PersonalInfo />

    </div>
  )
}

export default BuilderPage