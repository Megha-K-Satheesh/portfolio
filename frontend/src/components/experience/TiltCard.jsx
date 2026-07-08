

import { animate, motion, useMotionValue, useSpring } from 'framer-motion'
import { useRef } from 'react'

const TiltCard = ({ children }) => {
    const cardRef = useRef(null)

    const rotateX = useMotionValue(0)
    const rotateY = useMotionValue(0)

    const springRX = useSpring(rotateX, {
        stiffness: 100,
        damping: 20,
    })

    const springRY = useSpring(rotateY, {
        stiffness: 100,
        damping: 20,
    })

    const handleMouseMove = (e) => {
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

    const handleMouseLeave = () => {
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
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
        >
            <motion.div
                style={{
                    rotateX: springRX,
                    rotateY: springRY,
                    transformStyle: 'preserve-3d',
                }}
            >
                {children}
            </motion.div>
        </div>
    )
}

export default TiltCard
