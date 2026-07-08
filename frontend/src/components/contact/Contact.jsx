import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'

const Contact = () => {
    return (
        <section
            id="contact"
            className="section-padding min-h-screen flex items-center"
        >
            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 lg:gap-20">
                <ContactInfo />
                <ContactForm />
            </div>
        </section>
    )
}

export default Contact
