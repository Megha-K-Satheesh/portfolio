import { animate, motion, useMotionValue } from 'framer-motion'
import {
  CheckCircle,
  Cpu,
  ExternalLink,
} from 'lucide-react'
import { useRef } from 'react'
import { FaGithub } from 'react-icons/fa'
import EcommerceScene from './EcommerceScene'

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null)

    const rotateX = useMotionValue(0)
    const rotateY = useMotionValue(0)

    const handleMouseMove = (e) => {
        if (!cardRef.current) return

        const rect =
            cardRef.current.getBoundingClientRect()

        animate(
            rotateX,
            ((e.clientY - rect.top) / rect.height - 0.5) *
                -8,
            { duration: 0.3 }
        )

        animate(
            rotateY,
            ((e.clientX - rect.left) / rect.width - 0.5) *
                8,
            { duration: 0.3 }
        )
    }

    const handleMouseLeave = () => {
        animate(rotateX, 0, { duration: 0.5 })
        animate(rotateY, 0, { duration: 0.5 })
    }

    return (
        <motion.div
            ref={cardRef}
            initial={{
                opacity: 0,
                y: 40,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                    background: 'var(--glass-bg)',
                    borderColor: 'var(--glass-border)',
                    boxShadow: 'var(--glass-shadow)',
                }}
                whileHover={{ scale: 1.01 }}
                className="h-full rounded-2xl overflow-hidden border backdrop-blur-xl flex flex-col group"
            >
                <div className="relative overflow-hidden">
                    {project.ecommerce ? (
                        <div className="p-3 pb-0">
                            <EcommerceScene />
                        </div>
                    ) : project.image ? (
                        <div className="relative h-[220px] overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                    ) : (
                        <div className="h-[220px] flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                            <Cpu
                                size={50}
                                className="text-blue-400"
                            />
                        </div>
                    )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                    <h3
                        className="text-lg font-bold mb-2"
                        style={{
                            color: 'var(--text-primary)',
                        }}
                    >
                        {project.title}
                    </h3>

                    <p
                        className="text-sm mb-4 flex-1"
                        style={{
                            color:
                                'var(--text-secondary)',
                        }}
                    >
                        {project.description}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                        {project.highlights?.map(
                            (highlight, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-[11px]"
                                    style={{
                                        color:
                                            'var(--text-secondary)',
                                    }}
                                >
                                    <CheckCircle
                                        size={11}
                                        className="text-blue-400 mt-0.5"
                                    />

                                    {highlight}
                                </li>
                            )
                        )}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map(
                            (tag, index) => (
                                <span
                                    key={index}
                                    className="text-[11px] px-2 py-0.5 rounded-full border font-semibold"
                                    style={{
                                        background:
                                            'rgba(96,165,250,0.08)',
                                        borderColor:
                                            'rgba(96,165,250,0.18)',
                                        color:
                                            'var(--accent-primary)',
                                    }}
                                >
                                    {tag}
                                </span>
                            )
                        )}
                    </div>

                    <div
                        className="flex gap-4 pt-4 border-t"
                        style={{
                            borderColor:
                                'var(--glass-border)',
                        }}
                    >
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-sm"
                            style={{
                                color:
                                    'var(--text-secondary)',
                            }}
                        >
                            <FaGithub size={16} />
                            Code
                        </a>

                        <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-sm text-blue-400"
                        >
                            <ExternalLink size={16} />
                            Live Demo
                        </a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default ProjectCard
