import { motion } from 'framer-motion'
import { SKILLS } from '../constants'
import SkillCard from './SkillCard'

const SkillsSection = () => {
    const containerVariants = {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.07,
            },
        },
    }

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 16,
        },
        show: {
            opacity: 1,
            y: 0,
        },
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.94,
            }}
            whileInView={{
                opacity: 1,
                scale: 1,
            }}
            transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{
                once: true,
            }}
            className="relative"
        >
            <div
                className="p-6 rounded-3xl border backdrop-blur-xl"
                style={{
                    background: 'var(--glass-bg)',
                    borderColor: 'var(--glass-border)',
                    boxShadow: 'var(--glass-shadow)',
                }}
            >
                <h3
                    className="text-xl font-heading font-bold mb-6"
                    style={{
                        color: 'var(--text-primary)',
                    }}
                >
                    Technical Arsenal
                </h3>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{
                        once: true,
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                    {SKILLS.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                        >
                            <SkillCard skill={skill} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    )
}

export default SkillsSection
