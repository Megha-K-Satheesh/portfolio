

import { motion } from 'framer-motion'
import {
  Briefcase,
  Calendar,
  CheckCircle,
  MapPin,
  Zap,
} from 'lucide-react'
import TiltCard from './TiltCard'



const ExperienceItem = ({ experience, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
            className="relative pl-10 pb-12 border-l-2 last:border-0"
            style={{
                borderColor: 'rgba(96,165,250,0.2)',
            }}
        >
            <div className="absolute left-[-9px] top-1">
                <motion.div
                    animate={{
                        boxShadow: [
                            '0 0 0 0 rgba(96,165,250,0.5)',
                            '0 0 0 8px rgba(96,165,250,0)',
                            '0 0 0 0 rgba(96,165,250,0.5)',
                        ],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                    }}
                    className="w-4 h-4 rounded-full border-2 border-blue-400 bg-blue-500"
                />
            </div>

             <TiltCard>
                <div
                    className="p-6 md:p-8 rounded-2xl backdrop-blur-xl border"
                    style={{
                        background: 'var(--glass-bg)',
                        borderColor: 'var(--glass-border)',
                        boxShadow: 'var(--glass-shadow)',
                    }}
                >
                    <div className="flex flex-col sm:flex-row justify-between gap-3 mb-5">
                        <div>
                            <h3
                                className="text-xl font-bold"
                                style={{
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {experience.role}
                            </h3>

                            <div
                                className="flex items-center gap-2 mt-1 text-sm"
                                style={{
                                    color: 'var(--text-secondary)',
                                }}
                            >
                                <Briefcase size={13} />
                                <span>{experience.company}</span>

                                <span>•</span>

                                <MapPin size={13} />
                                <span>{experience.location}</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-1 text-sm text-blue-400">
                                <Calendar size={13} />
                                <span>{experience.period}</span>
                            </div>

                            {experience.status === 'Active' && (
                                <div className="flex items-center gap-1 text-xs text-green-400">
                                    <Zap size={10} />
                                    <span>Live System</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                        {experience.bullets.map((bullet, i) => (
                            <li
                                key={i}
                                className="flex gap-2 text-sm"
                                style={{
                                    color: 'var(--text-secondary)',
                                }}
                            >
                                <CheckCircle
                                    size={14}
                                    className="text-blue-400 flex-shrink-0 mt-1"
                                />
                                <span>{bullet}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                        {experience.tech.map((tech, i) => (
                            <span
                                key={i}
                                className="text-xs px-3 py-1 rounded-lg border"
                                style={{
                                    background:
                                        'rgba(96,165,250,0.08)',
                                    borderColor:
                                        'rgba(96,165,250,0.15)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </TiltCard>
        </motion.div>
    )
}

export default ExperienceItem
