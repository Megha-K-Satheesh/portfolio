import { AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import ChatHeader from './ChatHeader'
import ChatInput from './ChatInput'
import ChatMessages from './ChatMessages'
import FloatingButton from './FloatingButton'
import { KNOWLEDGEBASE } from '../constants'


const AIChat = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)

    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi! I'm Megha's AI Assistant. Ask me about my skills, projects, experience, or contact information.",
            sender: 'ai',
        },
    ])

    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth',
        })
    }, [messages, isTyping])

    const handleSend = () => {
        if (!input.trim()) return

        const userMessage = {
            id: Date.now(),
            text: input,
            sender: 'user',
        }

        setMessages((prev) => [
            ...prev,
            userMessage,
        ])

        const query = input.toLowerCase()

        setInput('')
        setIsTyping(true)

        setTimeout(() => {
            const match = KNOWLEDGEBASE.find(
                (item) =>
                    item.keys.some((key) =>
                        query.includes(key)
                    )
            )

            const reply = match
                ? match.reply
                : "I don't have information about that yet. Ask me about Megha's skills, projects, experience, education, or contact details."

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    text: reply,
                    sender: 'ai',
                },
            ])

            setIsTyping(false)
        }, 1200)
    }

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <div
                        className="fixed bottom-28 right-6 w-80 md:w-96 h-[30rem] rounded-3xl flex flex-col z-50 overflow-hidden"
                        style={{
                            background:
                                'rgba(3,7,18,0.96)',
                            border:
                                '1px solid rgba(96,165,250,0.15)',
                            backdropFilter:
                                'blur(20px)',
                        }}
                    >
                        <ChatHeader
                            onClose={() =>
                                setIsOpen(false)
                            }
                        />

                        <ChatMessages
                            messages={messages}
                            isTyping={isTyping}
                            messagesEndRef={
                                messagesEndRef
                            }
                        />

                        <ChatInput
                            input={input}
                            setInput={setInput}
                            handleSend={handleSend}
                        />
                    </div>
                )}
            </AnimatePresence>

            <FloatingButton
                isOpen={isOpen}
                setIsOpen={setIsOpen}
            />
        </>
    )
}

export default AIChat
