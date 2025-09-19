"use client"
import React from 'react';
import Image from 'next/image';
import { cocktailLists, mockTailLists } from '@/constants';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const CockTails: React.FC = () => {

    useGSAP(()=>{
        const tl=gsap.timeline({
            scrollTrigger:{
                trigger:"#CockTails",
                start:"top 30%",
                end:"bottom 80%",
                scrub:true
            }
        })
        tl.from("#c-left-leaf",{
            x:200,y:200
        })
        
        tl.from("#c-right-leaf",{
            x:200,y:200
        })


    })
  return (
    <section
      id="CockTails"
      className="relative w-full min-h-screen bg-transparent text-yellow-100 z-20 py-24 pt-40"
    >
      <Image
        src="/images/cocktail-left-leaf.png"
        id='c-left-leaf'
        alt="c-left-leaf"
        width={300}
        height={300}
        className="absolute bottom-8 left-8 opacity-90 z-10"
      />
      <Image
        src="/images/cocktail-right-leaf.png"
        id='c-right-leaf'
        alt="c-right-leaf"
        width={300}
        height={300}
        className="absolute bottom-8 right-8 opacity-90 z-10"
      />

      <div className="container mx-auto px-6">
        <div className="popular max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-yellow-100">
            Most popular cocktails
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cocktailLists.map((drink) => (
              <li
                key={drink.name}
                className="relative overflow-hidden rounded-2xl p-6 bg-white/5 backdrop-blur-md border border-white/5"
              >
                <div className="flex flex-col">
                  <h3 className="text-2xl font-bold text-yellow-100">{drink.name}</h3>
                  <p className="text-sm text-yellow-200/80 mt-1">
                    {drink.country} • {drink.detail}
                  </p>
                </div>

                <div className="absolute right-6 top-6 text-yellow-100 font-extrabold text-lg">
                  {drink.price}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="loved max-w-5xl mx-auto mt-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-yellow-100">
            Most Loved mockktails
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockTailLists.map((drink) => (
              <li
                key={drink.name}
                className="relative overflow-hidden rounded-2xl p-6 bg-white/5 backdrop-blur-md border border-white/5"
              >
                <div className="flex flex-col">
                  <h3 className="text-2xl font-bold text-yellow-100">{drink.name}</h3>
                  <p className="text-sm text-yellow-200/80 mt-1">
                    {drink.country} • {drink.detail}
                  </p>
                </div>

                <div className="absolute right-6 top-6 text-yellow-100 font-extrabold text-lg">
                  {drink.price}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CockTails;