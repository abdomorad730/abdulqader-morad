import React from 'react'
import { abilities } from '../..'

function FeatureCards() {
  return (
    <div className='w-full  padding-x-lg'>
      <div className="mx-auto grid-3-cols">
        {abilities.map((ability, index) => (
          <div key={ability.title} className="card-border rounded-xl p-8 flex flex-col gap-4 mt-2 ">

            <div className="size-14 flex items-center justify-center rounded-full ">
              <img src={ability.imgPath} alt={ability.title} className="w-12 h-12" />
            </div>
            <h3 className="text-2xl text-whitefont-semibold mt-2">{ability.title}</h3>

            <p className="text-white-50 text-lg ">{ability.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureCards
