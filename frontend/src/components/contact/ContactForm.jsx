

import axios from 'axios'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const ContactForm = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [subject, setSubject] = useState('')
    const [message, setMessage] = useState('')
    const [sent, setSent] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!name || !email || !subject || !message) {
            toast.error('Please fill all fields')
            return
        }

        try {
          const API_URL = import.meta.env.VITE_API_URL
            const response = await axios.post(
                `${API_URL}/api/contact`,
                {
                    name,
                    email,
                    subject,
                    message,
                }
            )

            if (response.data.success) {
                toast.success('Message sent successfully!')

                setSent(true)

                setName('')
                setEmail('')
                setSubject('')
                setMessage('')

                setTimeout(() => {
                    setSent(false)
                }, 4000)
            }
        } catch (error) {
            toast.error(
                'Failed to send message. Please try again.'
            )

            console.log(error)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
        >
            <div className="p-8 rounded-3xl border">
                {sent ? (
                    <div className="text-center py-20">
                        <Send
                            size={40}
                            className="mx-auto text-green-400 mb-4"
                        />

                        <h3 className="text-xl font-bold">
                            Message Sent!
                        </h3>

                        <p>I'll get back to you soon.</p>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        <input
                            type="text"
                            placeholder="Name"
                            className="input-field"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="input-field"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                        <input
                            type="text"
                            placeholder="Job Opportunity"
                            className="input-field"
                            value={subject}
                            onChange={(e) =>
                                setSubject(e.target.value)
                            }
                            required
                        />

                        <textarea
                            rows="5"
                            placeholder="Message"
                            className="input-field resize-none"
                            value={message}
                            onChange={(e) =>
                                setMessage(e.target.value)
                            }
                            required
                        />

                        <button
                            type="submit"
                            className="btn-primary w-full flex justify-center items-center gap-2"
                        >
                            Send Message
                            <Send size={16} />
                        </button>
                    </form>
                )}
            </div>
        </motion.div>
    )
}

export default ContactForm
