import React from 'react'
import TitleHeaders from '../TitleHeaders'
import { testimonials } from '../..'
import GlowCard from '../GlowCard'

function Testmonials() {
    return (
        <section id='testimonials' className='flex-center flex-col  section-padding'>
            <div className="w-full h-full md:px-10 px-5 ">
                <TitleHeaders title="What people say about me" sub='Clients feedback highlights' />
            </div>
            <div className="lg:columns-3 md:columns-2 columns-1  mt-16">
                {testimonials.map((testimonial, index) => (<GlowCard card={testimonial} key={testimonial.name} >
                    <div className="flex items-center gap-3">
                        <div className="">
                            <img src={testimonial.imgPath} alt="client-img" />
                        </div>
                        <div className="">
                            <p className='font-bold'>{testimonial.name}</p>
                            <p className='text-white-50'>{testimonial.mentions}</p>
                        </div>
                    </div>

                </GlowCard>
                ))}
            </div>

        </section>
    )
}

export default Testmonials
