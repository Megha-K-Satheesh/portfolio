import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-scroll'
import { Typewriter } from 'react-simple-typewriter'

import {
  CONTAINER_VARIANTS,
  HERO_DESCRIPTION,
  HERO_NAME,
  ITEM_VARIANTS,
  RESUME_PATH,
  TECH_STACK,
  TYPEWRITER_WORDS,
} from '../constants'

const HeroContent = ({ contentY }) => {
    return (
        <motion.div
            style={{ y: contentY }}
            className="flex-1 z-10 text-center lg:text-left"
        >
            <motion.div
                variants={CONTAINER_VARIANTS}
                initial="hidden"
                animate="show"
            >
                <motion.div
                    variants={ITEM_VARIANTS}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border backdrop-blur-sm"
                    style={{
                        background: 'rgba(59,130,246,0.08)',
                        borderColor: 'rgba(96,165,250,0.25)',
                    }}
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
                    </span>

                    <span className="text-blue-400 font-semibold text-sm tracking-wide">
                        Available for work
                    </span>
                </motion.div>

                <motion.h1
                    variants={ITEM_VARIANTS}
                    className="text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-heading font-extrabold mb-6 leading-[1.05] tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                >
                    Hi, I'm{' '}
                    <span className="relative inline-block">
                        <span
                            className="text-transparent bg-clip-text"
                            style={{
                                backgroundImage:
                                    'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #818cf8 100%)',
                            }}
                        >
                            {HERO_NAME}
                        </span>

                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                                delay: 1.2,
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full origin-left"
                            style={{
                                background:
                                    'linear-gradient(90deg, #60a5fa, #a78bfa)',
                            }}
                        />
                    </span>
                </motion.h1>

                <motion.div
                    variants={ITEM_VARIANTS}
                    className="h-16 md:h-20 mb-6 flex items-center justify-center lg:justify-start"
                >
                    <span
                        className="text-2xl md:text-4xl font-heading font-bold"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        <Typewriter
                            words={TYPEWRITER_WORDS}
                            loop={0}
                            cursor
                            cursorStyle="_"
                            typeSpeed={70}
                            deleteSpeed={45}
                            delaySpeed={1200}
                        />
                    </span>
                </motion.div>

                <motion.p
                    variants={ITEM_VARIANTS}
                    className="max-w-xl mx-auto lg:mx-0 text-base md:text-lg mb-10 leading-relaxed font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {HERO_DESCRIPTION}
                </motion.p>

                <motion.div
                    variants={ITEM_VARIANTS}
                    className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                >
                    <Link
                        to="projects"
                        smooth
                        offset={-80}
                        className="w-full sm:w-auto"
                    >
                        <button className="btn-primary flex items-center justify-center gap-2 w-full group text-sm">
                            View Projects

                            <ArrowRight
                                size={18}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </button>
                    </Link>

                    <a
                        href={RESUME_PATH}
                        download
                        className="w-full sm:w-auto"
                    >
                        <button className="btn-outline flex items-center justify-center gap-2 w-full group text-sm">
                            Download Resume

                            <Download
                                size={18}
                                className="group-hover:translate-y-1 transition-transform"
                            />
                        </button>
                    </a>
                </motion.div>

                <motion.div
                    variants={ITEM_VARIANTS}
                    className="mt-10 flex flex-wrap items-center gap-3 justify-center lg:justify-start"
                >
                    {TECH_STACK.map((tech) => (
                        <span
                            key={tech}
                            className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                            style={{
                                background: 'rgba(96,165,250,0.06)',
                                borderColor: 'rgba(96,165,250,0.15)',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            {tech}
                        </span>
                    ))}
                </motion.div>
            </motion.div>
        </motion.div>
    )
}

export default HeroContent
