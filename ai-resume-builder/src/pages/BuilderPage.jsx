import React from 'react'
import StatsProgress from '../ui/StatsProgress'
import PersonalInfo from '../components/builder/PersonalInfo'
import Education from '../components/builder/Education'
import Skill from '../components/builder/Skill'
import Experience from '../components/builder/Experience'
import Projects from '../components/builder/Project'

const BuilderPage = () => {
  return (
    <div>
      <StatsProgress score={59} />
      <PersonalInfo />
      <Education />
      <Skill />
      <Experience />
      <Projects />

    </div>
  )
}

export default BuilderPage