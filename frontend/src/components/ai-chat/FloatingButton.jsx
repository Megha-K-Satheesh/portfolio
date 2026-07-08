import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

import NeuralRing from './NeuralRing'

const FloatingButton = ({
    isOpen,
    setIsOpen,
}) => {
    return (
        <div className="fixed bottom-8 right-8 z-50">
            <motion.button
                whileHover={{
                    scale: 1.08,
                }}
                whileTap={{
                    scale: 0.92,
                }}
                onClick={() =>
                    setIsOpen(!isOpen)
                }
                className="relative text-white p-4 rounded-full"
                style={{
                    background:
                        'linear-gradient(135deg, #2563eb, #7c3aed)',
                    boxShadow: isOpen
                        ? 'none'
                        : '0 0 24px rgba(37,99,235,0.5), 0 0 48px rgba(124,58,237,0.2)',
                }}
            >
                {!isOpen && <NeuralRing />}

                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{
                                rotate: -90,
                                opacity: 0,
                            }}
                            animate={{
                                rotate: 0,
                                opacity: 1,
                            }}
                            exit={{
                                rotate: 90,
                                opacity: 0,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                        >
                            <X size={26} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{
                                rotate: 90,
                                opacity: 0,
                            }}
                            animate={{
                                rotate: 0,
                                opacity: 1,
                            }}
                            exit={{
                                rotate: -90,
                                opacity: 0,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                        >
                            <MessageCircle size={26} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isOpen && (
                    <span
                        className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border-2"
                        style={{
                            borderColor: '#030712',
                        }}
                    />
                )}
            </motion.button>
        </div>
    )
}

export default FloatingButton
