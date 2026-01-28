import React, { use } from 'react'
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);


function ShowcaseSection() {
    const sectionRef = React.useRef(null);
    const projectRef1 = React.useRef(null);
    const projectRef2 = React.useRef(null);
    const projectRef3 = React.useRef(null);

    useGSAP(() => {
        const projects = [projectRef1.current, projectRef2.current, projectRef3.current];
        projects.forEach((card, index) => {
            gsap.fromTo(card,
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom-=100",
                    }
                },

            );
        });
        // Animation for the first project
        gsap.fromTo(sectionRef.current,
            { opacity: 0, },
            { opacity: 1, duration: 1.5, ease: "power2.out" }
        );
    }, [sectionRef]);

    return (
        <section id='work' ref={sectionRef} className='app-showcase'>
            <div className='w-full'>
                <div className="flex flex-col md:flex-row justify-between gap-10">
                    {/* left side */}
                    <a href='https://lms-frontend-alpha.vercel.app/' target='_blank' className="frist-project-wrapper " ref={projectRef1}>
                        <div className="image-wrapper ">
                            <img src="/assets/images/brain.png" alt="showcase project 1" className='rounded-lg' />
                        </div>
                        <div className="text-content">
                            <h2>BrainLyx is a website helps you to learn and grow your knowledge fastly</h2>
                            <p className='text-white-50 md:text-xl'>
                                An app built with React.js for the frontend and Node.js with Express.js for the backend. It features user authentication, interactive quizzes, and a vast library of educational content to enhance learning experiences.
                            </p>
                        </div>
                    </a>
                    {/*right side */}
                    <div className="project-list-wrapper overflow-hidden">
                        <a href='https://abdomorad730.github.io/e-commerce/'  target='_blank' className="project" ref={projectRef2}>
                            <div className='  image-wrapper  bg-[#e0f7fa]'>
                                <img src="/assets/images/slider-image-1.jpeg" alt="crafter app" />
                            </div>
                            <h2>Fresh Cart</h2>


                        </a>
                        <a href='https://abdomorad730.github.io/handova1/' target='_blank' className="project " ref={projectRef3}>
                            <div className=' image-wrapper bg-[#ffefdb]'>
                                <img src="/assets/images/course_4.png" alt="crafter app" />
                            </div>
                            <h2>Crafter Corner</h2>


                        </a>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default ShowcaseSection
