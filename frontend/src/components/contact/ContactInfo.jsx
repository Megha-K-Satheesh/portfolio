

import { motion } from 'framer-motion'

import { CONTACT_INFO } from '../constants'
import SocialLinks from './SocialLinks'

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
        },
    },
}

const stagger = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
}

const ContactInfo = () => {
    return (
        <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <motion.h2
                variants={fadeInUp}
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ color: 'var(--text-primary)' }}
            >
                Let's{' '}
                <span
                    className="text-transparent bg-clip-text"
                    style={{
                        backgroundImage:
                            'linear-gradient(135deg,#60a5fa,#a78bfa)',
                    }}
                >
                    Connect
                </span>
            </motion.h2>

            <motion.p
                variants={fadeInUp}
                className="text-lg mb-10"
                style={{ color: 'var(--text-secondary)' }}
            >
                I'm currently available for full-time opportunities.
                Feel free to contact me for collaboration or opportunities.
            </motion.p>

            <motion.div
                variants={stagger}
                className="space-y-5"
            >
                {CONTACT_INFO.map((item, index) => {
                    const Icon = item.icon

                    return (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="flex items-center gap-4"
                        >
                            <div className="p-3 rounded-xl text-blue-400 border">
                                <Icon size={22} />
                            </div>

                            <div>
                                <p className="text-xs uppercase">
                                    {item.label}
                                </p>

                                {item.link ? (
                                    <a
                                        href={item.link}
                                        className="font-medium text-lg"
                                        style={{
                                            color:
                                                'var(--text-primary)',
                                        }}
                                    >
                                        {item.value}
                                    </a>
                                ) : (
                                    <p
                                        className="font-medium text-lg"
                                        style={{
                                            color:
                                                'var(--text-primary)',
                                        }}
                                    >
                                        {item.value}

                                        {item.extra && (
                                            <span className="text-sm text-blue-400">
                                                {' '}
                                                ({item.extra})
                                            </span>
                                        )}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>

            <SocialLinks />
        </motion.div>
    )
}

export default ContactInfo
