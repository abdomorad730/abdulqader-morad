import React from 'react'
import TitleHeaders from '../TitleHeaders'
import ContactExperience from '../models/ContactExperience';
import emailjs from '@emailjs/browser';

function Contact() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });
    const formRef = React.useRef();
    const [loading, setLoading] = React.useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await emailjs.sendForm( 
                import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
            );
            setFormData({ name: '', email: '', message: '' });

        } catch (error) {
            console.error('Error sending email:', error);
        } finally {
            setLoading(false);
        }

    };
    return (
        <section id="contact" className="section-padding flex-center ">
            <div className="w-full h-full md:px-10 px-5 ">
                <TitleHeaders title="Get in Touch With Me" sub="Contact Information" />
                <div className="mt-16">
                    <p className='text-center'>
                        Feel free to reach out to me for any inquiries, collaborations, or just to say hello!
                    </p>
                    <p className='text-center mt-4'>
                        Email: contact@example.com
                    </p>
                </div>
                <div className="mt-16 grid-12-cols">
                    <div className="border-2 border-solid-red xl:col-span-5">
                        <div className="flex-center card-border rounded-xl p-10">
                            <form onSubmit={handleSubmit} className='w-full flex flex-col gap-7' ref={formRef}>
                                <div className="mb-6">
                                    <label htmlFor='name'>Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id='name'
                                        placeholder='Your Name'
                                        value={formData.name}
                                        required
                                        onChange={handleChange}
                                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id='email'
                                        placeholder='Your Email'
                                        value={formData.email}
                                        required
                                        onChange={handleChange}
                                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="mb-5">
                                    <label className="block mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        id='message'
                                        placeholder='Your Message'
                                        value={formData.message}
                                        required
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                >
                                    <div className='cta-button group '>
                                        <div className='bg-circle' />
                                        <p className='text'>{loading ? "Sending..." : "Send Message"}</p>
                                        <div className="arrow-wrapper">
                                            <img src="assets/images/arrow-down.svg" alt="" srcset="" />
                                        </div>
                                    </div>
                                </button>
                            </form>
                        </div>

                    </div>
                    <div className="xl:col-span-7  min-h-96 ">
                        <div className="w-full h-full flex-center bg-[#cd7c2e] hover:cursor-grab rounded-3xl overflow-hidden">
                            <ContactExperience />
                        </div>
                    </div>

                </div>
            </div>

        </section>
    )
}

export default Contact
