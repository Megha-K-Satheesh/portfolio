import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

const ChatInput = ({
    input,
    setInput,
    handleSend,
}) => {
    return (
        <div
            className="p-3 border-t"
            style={{
                background: 'rgba(10,15,35,0.98)',
                borderColor:
                    'rgba(96,165,250,0.1)',
            }}
        >
            <div className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) =>
                        setInput(e.target.value)
                    }
                    onKeyDown={(e) =>
                        e.key === 'Enter' &&
                        handleSend()
                    }
                    placeholder="Ask about skills, projects, experience..."
                    className="flex-1 rounded-full px-4 py-2.5 text-sm outline-none border"
                    style={{
                        background:
                            'rgba(96,165,250,0.06)',
                        borderColor:
                            'rgba(96,165,250,0.15)',
                        color: '#e2e8f0',
                    }}
                />

                <motion.button
                    whileTap={{
                        scale: 0.9,
                    }}
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="p-2.5 rounded-full text-white disabled:opacity-40"
                    style={{
                        background:
                            'linear-gradient(135deg,#2563eb,#7c3aed)',
                    }}
                >
                    <Send size={16} />
                </motion.button>
            </div>
        </div>
    )
}

export default ChatInput
