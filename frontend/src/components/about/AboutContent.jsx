import { motion } from 'framer-motion'
import { ABOUT_INFO } from '../constants'


const AboutContent = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
        >
            <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border"
                style={{
                    color: 'var(--accent-primary)',
                    borderColor: 'rgba(96,165,250,0.25)',
                    background: 'rgba(96,165,250,0.06)',
                }}
            >
                About Me
            </motion.span>

            <h2
                className="text-4xl md:text-5xl font-heading font-bold mb-6"
                style={{ color: 'var(--text-primary)' }}
            >
                Who{' '}
                <span
                    className="text-transparent bg-clip-text"
                    style={{
                        backgroundImage:
                            'linear-gradient(135deg, #60a5fa, #a78bfa)',
                    }}
                >
                    I Am
                </span>
            </h2>

            <div
                className="space-y-5 text-base leading-relaxed mb-8"
                style={{ color: 'var(--text-secondary)' }}
            >
                {ABOUT_INFO.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-4 rounded-xl border inline-block backdrop-blur-sm"
                style={{
                    background: 'rgba(96,165,250,0.05)',
                    borderColor: 'rgba(96,165,250,0.15)',
                }}
            >
                <span
                    className="font-bold text-sm block mb-1"
                    style={{ color: 'var(--text-primary)' }}
                >
                    🎓 Education
                </span>

                <span
                    className="text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {ABOUT_INFO.education.degree}
                </span>

                <span
                    className="text-xs block mt-0.5 opacity-60"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {ABOUT_INFO.education.university}
                </span>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.8,
                    delay: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true }}
                className="mt-8"
            >
                <p
                    className="font-bold text-xl"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {ABOUT_INFO.name}
                </p>

                <p
                    className="text-sm font-medium"
                    style={{ color: 'var(--accent-primary)' }}
                >
                    {ABOUT_INFO.role}
                </p>

                <p
                    className="text-xs mt-1 opacity-60"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {ABOUT_INFO.location}
                </p>
            </motion.div>
        </motion.div>
    )
}

export default AboutContent
