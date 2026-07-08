import ProjectsGrid from './ProjectsGrid'
import ProjectsHeader from './ProjectsHeader'

const Projects = () => {
    return (
        <section
            id="projects"
            className="section-padding min-h-screen"
        >
            <div className="max-w-7xl mx-auto">
                <ProjectsHeader />
                <ProjectsGrid />
            </div>
        </section>
    )
}

export default Projects
