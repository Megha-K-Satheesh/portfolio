import { animate, motion, useMotionValue, useSpring } from 'framer-motion'
import { useRef } from 'react'

const SkillCard = ({ skill }) => {
    const cardRef = useRef(null)

    const rotateX = useMotionValue(0)
    const rotateY = useMotionValue(0)

    const springRX = useSpring(rotateX, {
        stiffness: 120,
        damping: 20,
    })

    const springRY = useSpring(rotateY, {
        stiffness: 120,
        damping: 20,
    })

    const Icon = skill.icon

    const handleMove = (e) => {
        if (!cardRef.current) return

        const rect = cardRef.current.getBoundingClientRect()

        const x =
            ((e.clientX - rect.left) / rect.width - 0.5) * 2

        const y =
            ((e.clientY - rect.top) / rect.height - 0.5) * 2

        animate(rotateX, y * -6, {
            duration: 0.2,
        })

        animate(rotateY, x * 6, {
            duration: 0.2,
        })
    }

    const handleLeave = () => {
        animate(rotateX, 0, {
            duration: 0.5,
        })

        animate(rotateY, 0, {
            duration: 0.5,
        })
    }

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ perspective: 800 }}
        >
            <motion.div
                style={{
                    rotateX: springRX,
                    rotateY: springRY,
                    transformStyle: 'preserve-3d',
                    background: 'var(--glass-bg)',
                    borderColor: 'var(--glass-border)',
                    backdropFilter: 'blur(12px)',
                }}
                whileHover={{
                    scale: 1.04,
                }}
                transition={{
                    duration: 0.3,
                }}
                className="flex flex-col gap-3 p-4 rounded-xl border cursor-default"
            >
                <div className="flex items-center gap-3">
                    <div
                        className="p-2 rounded-lg flex-shrink-0"
                        style={{
                            background: `${skill.color}18`,
                            border: `1px solid ${skill.color}30`,
                            color: skill.color,
                        }}
                    >
                        <Icon size={18} />
                    </div>

                    <span
                        className="font-semibold text-sm"
                        style={{
                            color: 'var(--text-primary)',
                        }}
                    >
                        {skill.name}
                    </span>
                </div>

                <div
                    className="w-full h-1.5 rounded-full overflow-hidden"
                    style={{
                        background:
                            'rgba(148,163,184,0.15)',
                    }}
                >
                    <motion.div
                        initial={{
                            width: 0,
                        }}
                        whileInView={{
                            width: `${skill.level}%`,
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.2,
                            ease: 'circOut',
                        }}
                        viewport={{
                            once: true,
                        }}
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
                        }}
                    />
                </div>
            </motion.div>
        </div>
    )
}

export default SkillCard
