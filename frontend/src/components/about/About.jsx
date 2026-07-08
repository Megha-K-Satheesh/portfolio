import AboutContent from './AboutContent'
import SkillsSection from './SkillsSection'

const About = () => {
    return (
        <section
            id="about"
            className="section-padding min-h-screen flex items-center"
        >
            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
                <AboutContent />

                <SkillsSection />
            </div>
        </section>
    )
}

export default About
