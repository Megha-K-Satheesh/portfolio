import { EXPERIENCES } from '../constants'
import ExperienceHeader from './ExperienceHeader'
import ExperienceItem from './ExperienceItem'



const Experience = () => {
    return (
        <section
            id="experience"
            className="section-padding min-h-screen flex items-center"
        >
            <div className="max-w-4xl mx-auto w-full">
                <ExperienceHeader />

                <div className="ml-4 md:ml-0">
                    {EXPERIENCES.map((experience, index) => (
                        <ExperienceItem
                            key={index}
                            experience={experience}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
