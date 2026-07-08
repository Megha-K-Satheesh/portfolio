import { motion } from 'framer-motion'

const ChatMessages = ({
    messages,
    isTyping,
    messagesEndRef,
}) => {
    return (
        <div
            className="flex-1 p-4 overflow-y-auto space-y-3"
            style={{
                background: 'rgba(8,12,28,0.95)',
            }}
        >
            {messages.map((msg) => (
                <motion.div
                    key={msg.id}
                    initial={{
                        opacity: 0,
                        y: 8,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    className={`flex ${
                        msg.sender === 'user'
                            ? 'justify-end'
                            : 'justify-start'
                    }`}
                >
                    <div
                        className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                            msg.sender === 'user'
                                ? 'rounded-br-none'
                                : 'rounded-bl-none border'
                        }`}
                        style={
                            msg.sender === 'user'
                                ? {
                                      background:
                                          'linear-gradient(135deg,#2563eb,#7c3aed)',
                                      color: 'white',
                                  }
                                : {
                                      background:
                                          'rgba(96,165,250,0.06)',
                                      borderColor:
                                          'rgba(96,165,250,0.12)',
                                      color:
                                          'rgba(203,213,225,1)',
                                  }
                        }
                    >
                        {msg.text}
                    </div>
                </motion.div>
            ))}

            {isTyping && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    className="flex justify-start"
                >
                    <div
                        className="px-4 py-3 rounded-2xl rounded-bl-none flex gap-1 items-center border"
                        style={{
                            background:
                                'rgba(96,165,250,0.06)',
                            borderColor:
                                'rgba(96,165,250,0.12)',
                        }}
                    >
                        {[0, 0.15, 0.3].map((delay, i) => (
                            <motion.span
                                key={i}
                                animate={{
                                    y: [0, -4, 0],
                                }}
                                transition={{
                                    duration: 0.6,
                                    repeat: Infinity,
                                    delay,
                                }}
                                className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                            />
                        ))}
                    </div>
                </motion.div>
            )}

            <div ref={messagesEndRef} />
        </div>
    )
}

export default ChatMessages
