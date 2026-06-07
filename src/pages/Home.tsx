import React from 'react'
import Hero from '../components/Hero'
import ProjectsSection from '../components/ProjectsSection'
import SkillsSection from '../components/SkillsSection'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'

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
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}

export default Home
