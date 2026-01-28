import React from 'react'

function GlowCard({ card, children,index }) {
  const cardRef = React.useRef([]);
  const handleMouseMove = (index) =>(e) => {
    const card = cardRef.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const mousex = e.clientX - rect.left - rect.width/2;
    const mousey = e.clientY - rect.top - rect.height/2;
    let angle = Math.atan2(mousey, mousex) *(100 / Math.PI);
    angle = (angle + 360) % 360;
    card.style.setProperty('--start', angle + 60);
  };
  return (
    <div ref={(el)=> (cardRef.current[index]=el)} onMouseMove={handleMouseMove(index)} className='card card-border rounded-xl timeline-card p-10 mb-5 break-inside-avoid-column '>
      <div className='glow'/>
      <div className='flex items-center gap-1 mb-2'>
        {Array.from({ length: 5 }).map((_, i) => (
            <img src="assets/images/star.png" key={i} alt="star" srcset="" className='size-5' />
        ))}
      </div>
        <div className='mb-5'>
            <p className='text-white-50 text-lg'>{card.review}</p>
        </div>
        {children}
    </div>
  )
}

export default GlowCard
