import { PROJECTS } from '../constants'
import ProjectCard from './ProjectCard'


const ProjectsGrid = () => {
    return (
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {PROJECTS.map((project, index) => (
                <ProjectCard
                    key={index}
                    project={project}
                    index={index}
                />
            ))}
        </div>
    )
}

export default ProjectsGrid
