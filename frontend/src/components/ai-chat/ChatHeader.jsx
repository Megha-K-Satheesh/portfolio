import { motion } from 'framer-motion'
import { Brain, X } from 'lucide-react'

const ChatHeader = ({ onClose }) => {
    return (
        <div
            className="px-4 py-3.5 flex justify-between items-center relative overflow-hidden"
            style={{
                background:
                    'linear-gradient(135deg, #1e3a8a 0%, #2d1b69 100%)',
            }}
        >
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(96,165,250,0.4) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                }}
            />

            <div className="flex items-center gap-2.5 relative z-10">
                <div className="relative">
                    <div
                        className="p-1.5 rounded-full"
                        style={{
                            background: 'rgba(255,255,255,0.15)',
                        }}
                    >
                        <Brain
                            size={18}
                            className="text-blue-200"
                        />
                    </div>

                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                        }}
                        className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400"
                    />
                </div>

                <div>
                    <span className="font-bold text-sm text-white block">
                        Megha's AI Assistant
                    </span>

                    <span className="text-[11px] text-blue-200/70 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        Online
                    </span>
                </div>
            </div>

            <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/15"
            >
                <X
                    size={18}
                    className="text-white"
                />
            </button>
        </div>
    )
}

export default ChatHeader
