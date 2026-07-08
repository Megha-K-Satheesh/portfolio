import { motion } from 'framer-motion'

const ProjectsHeader = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
        >
            <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border"
                style={{
                    color: 'var(--accent-primary)',
                    borderColor: 'rgba(96,165,250,0.25)',
                    background: 'rgba(96,165,250,0.06)',
                }}
            >
                Portfolio
            </motion.span>

            <h2
                className="text-4xl md:text-5xl font-heading font-bold mb-4"
                style={{ color: 'var(--text-primary)' }}
            >
                Featured{' '}
                <span
                    className="text-transparent bg-clip-text"
                    style={{
                        backgroundImage:
                            'linear-gradient(135deg,#60a5fa,#a78bfa)',
                    }}
                >
                    Projects
                </span>
            </h2>

            <p
                className="max-w-2xl mx-auto text-lg"
                style={{ color: 'var(--text-secondary)' }}
            >
                Production-ready full-stack applications built using the MERN
                stack and cloud technologies.
            </p>
        </motion.div>
    )
}

export default ProjectsHeader
