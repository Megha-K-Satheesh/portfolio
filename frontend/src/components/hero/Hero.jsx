import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

import HeroContent from './HeroContent'
import ScrollIndicator from './ScrollIndicator'
import TechNetwork from './TechNetwork'

const Hero = () => {
    const sectionRef = useRef(null)

    const { scrollY } = useScroll()

    const contentY = useTransform(
        scrollY,
        [0, 400],
        [0, -60]
    )

    const scrollIconOpacity = useTransform(
        scrollY,
        [0, 100],
        [1, 0]
    )

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
                    <HeroContent contentY={contentY} />

                    <TechNetwork />
                </div>
            </div>

            <ScrollIndicator opacity={scrollIconOpacity} />
        </section>
    )
}

export default Hero
