import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
import TopSection from '../components/topSection';
import Card from '../components/card';
import Image from 'next/image';

const aboutParagraphs = [
  "I'm Mohamed Haytham, a MERN developer in Cairo. I build the whole app, not just the screen: the React front end, the Node and Express API behind it, and the MongoDB schema that holds it together.",
  "The parts I'm strongest at are the ones that break in production: login that survives a page refresh, payments that only confirm when the money actually moves, and admin panels where staff can change things without calling a developer.",
  "I'm early in my career and I say so plainly. Every project below is my own build, not a client job. That is why my prices sit below an agency's, and why you get my full attention for the two weeks you hire me.",
  "How I work: scope and price agreed before I start, a working demo link every Friday, and the full source code in your own GitHub account at the end.",
];

function AboutPage() {
  return (
    <section className='about' id='about'>
      <TopSection desc='Get To Know' title='About Me'/>
      <div className="wrapper grid grid-cols-1 gap-0 lg:grid-cols-[35%_50%] lg:gap-[15%]">
        <div className="about-me w-[65%] md:w-1/2 lg:w-full mt-0 mx-auto mb-12 md:mt-8 md:mx-auto md:mb-16 lg:m-0 aspect-square rounded-4xl bg-[linear-gradient(45deg,transparent,#4db5ff,transparent)]">
          <div className="image rotate-10 rounded-4xl bg-primary overflow-hidden transition-main-all hover:rotate-0">
            <Image src='/assets/Mogamed-half.png' alt="Mohamed Haytham" width={1000} height={1057}/>
          </div>
        </div>
        <div className="content text-center md:text-start">
          <div className="cards grid grid-cols-[1fr,1fr] gap-4 lg:grid-cols-[repeat(3,1fr)] lg:gap-6">
            <Card
              icon={<VscFolderLibrary className='mb-4 text-[2rem] fill-primary'/>}
              title={'6 builds'}
              subTitle={'all live'}
            />
            <Card
              icon={<FaAward className='mb-4 text-[2rem] fill-primary'/>}
              title={'1 stack'}
              subTitle={'end to end'}
            />
            <Card 
              icon={<FiUsers className='mb-4 text-[2rem] text-primary'/>}
              title={'Cairo, GMT+2'}
              subTitle={'replies within 12 hours'}
            />
          </div>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className='my-6 mx-0 text-light text-[14px] md:text-[15px]'>{paragraph}</p>
          ))}
          <a href="#contact" className='btn btn-primary'>Let&apos;s Talk</a>
        </div>
      </div>
    </section>
  )
}

export default AboutPage
