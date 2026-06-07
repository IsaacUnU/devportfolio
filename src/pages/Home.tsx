import React from 'react'
import Hero from '../components/Hero'
import ProjectsSection from '../components/ProjectsSection'
import AboutSection from '../components/AboutSection'

const Home: React.FC = () => {
  const handleScrollDown = () => {
    const projectsSection = document.getElementById('projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <Hero onScrollDown={handleScrollDown} />
      <ProjectsSection />
      <AboutSection />
    </>
  )
}

export default Home
