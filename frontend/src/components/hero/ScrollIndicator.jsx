import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

const ScrollIndicator = ({ opacity }) => {
    return (
        <motion.div
            style={{ opacity }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer group"
        >
            <Link
                to="about"
                smooth
                duration={500}
                offset={-80}
            >
                <div className="flex flex-col items-center">
                    <span
                        className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 opacity-40 group-hover:opacity-80 transition-opacity"
                        style={{
                            color: 'var(--text-secondary)',
                        }}
                    >
                        Scroll
                    </span>

                    <div
                        className="relative w-6 h-10 border rounded-full flex justify-center p-1 overflow-hidden"
                        style={{
                            borderColor: 'rgba(148,163,184,0.4)',
                        }}
                    >
                        <motion.div
                            animate={{
                                y: [0, 18, 0],
                                opacity: [1, 0, 1],
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="w-1 h-1 rounded-full bg-blue-400"
                        />
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default ScrollIndicator
