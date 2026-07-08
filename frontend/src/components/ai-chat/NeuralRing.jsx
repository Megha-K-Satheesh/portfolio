import { motion } from 'framer-motion'

const NeuralRing = () => {
    const dots = [0, 60, 120, 180, 240, 300]

    return (
        <div
            className="absolute inset-0 pointer-events-none"
            style={{
                transform: 'scale(1.6)',
            }}
        >
            {dots.map((deg, i) => (
                <motion.div
                    key={i}
                    animate={{
                        rotate: [deg, deg + 360],
                    }}
                    transition={{
                        duration: 8 + i * 0.5,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <motion.div
                        animate={{
                            opacity: [0.3, 0.8, 0.3],
                            scale: [0.8, 1, 0.8],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: i * 0.3,
                        }}
                        className="absolute rounded-full"
                        style={{
                            width: 4,
                            height: 4,
                            background:
                                i % 2 === 0
                                    ? '#60a5fa'
                                    : '#a78bfa',
                            top: '0%',
                            left: '50%',
                            transform:
                                'translate(-50%, -50%)',
                            boxShadow: `0 0 6px ${
                                i % 2 === 0
                                    ? '#60a5fa'
                                    : '#a78bfa'
                            }`,
                        }}
                    />
                </motion.div>
            ))}
        </div>
    )
}

export default NeuralRing
