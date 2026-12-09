import Image from 'next/image';
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";

const WHATSAPP_URL = "https://wa.me/201116339830";

function HomePage() {
  return (
    <div className='home h-auto pt-20 xl:pb-40  md:pt-25'>
      <div className="wrapper h-full text-center relative">
        
        <h4 className='text-[15px] md:text-[17px] text-light'>MERN developer · Cairo · open for freelance work</h4>
        <h1 className='text-[1.85rem] md:text-[2.5rem]'>Mohamed Haytham</h1>
        <h2 className='text-[1.2rem] md:text-[1.55rem] font-medium leading-[1.45] mt-3 mx-auto max-w-[46rem]'>Booking systems, storefronts and admin panels, built in React and Node.</h2>
        <p className='text-light text-[14px] md:text-[16px] mt-5 mx-auto max-w-[44rem]'>A year of full-stack builds, six demos you can open right now, and one stack I know end to end: React, Next.js, Node, Express, MongoDB. Send a Figma file or a rough idea and you get back a working app with login, payments and an admin panel.</p>

        <div className='btns flex flex-wrap justify-center gap-5 mt-10'>
          <a href="#prices" className='btn'>See prices and packages</a>
          <a href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer' className='btn btn-primary'>WhatsApp +20 111 633 9830</a>
        </div>

        <div className="image max-w-full w-75 h-95 md:w-82.5 md:h-100 bg-linear-to-t from-transparent to-primary rounded-t-[12rem] my-10 mx-auto pt-24 md:pt-20 pb-6 px-6 overflow-hidden">
          <Image 
            src="/assets/me.png" 
            alt='Mohamed Haytham'           
            width={1200}
            height={1300}
          />
        </div>

        <a href="#about" className='hidden xl:block absolute -bottom-22.5 -right-8.75 font-light rotate-90'>Scroll Down</a>

        <div className="links text-[25px] flex justify-center gap-5 xl:flex-col md:items-center xl:absolute xl:-bottom-30 xl:after:content-[''] xl:after:w-px xl:after:h-8 xl:after:bg-primary">
          <a href="https://www.linkedin.com/in/mohamed-haytham-47ab193a8" target='_blank' rel='noopener noreferrer'><FaLinkedin /></a>
          <a href="https://github.com/MedoHaytham" target='_blank' rel='noopener noreferrer'><FaGithub /></a>
          <a href="https://www.facebook.com/medo.haytham.31" target='_blank' rel='noopener noreferrer'><FaFacebook /></a>
        </div>
      </div>
    </div>
  )
}

export default HomePage
