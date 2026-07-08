

import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SOCIAL_LINKS } from '../constants'


const iconMap = {
    GitHub: FaGithub,
    LinkedIn: FaLinkedinIn,
}

const SocialLinks = () => {
    return (
        <div className="mt-10 flex gap-4">
            {SOCIAL_LINKS.map((social) => {
                const Icon = iconMap[social.name]

                return (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-4 rounded-full border hover:scale-110 transition-transform"
                    >
                        <Icon size={22} />
                    </a>
                )
            })}
        </div>
    )
}

export default SocialLinks
