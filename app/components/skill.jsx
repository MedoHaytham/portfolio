import Image from 'next/image'

const skillNames = {
  javascript: 'JavaScript',
  react: 'React',
  nextjs: 'Next.js',
  tailwindcss: 'Tailwind CSS',
  bootstrap: 'Bootstrap',
  nodejs: 'Node.js',
  expressjs: 'Express.js',
  mongodb: 'MongoDB',
};

const displayName = (title = '') =>
  skillNames[title.toLowerCase().replace(/[^a-z]/g, '')] ?? title;

function SkillCard({img, title}) {
  return (
    <article className='skill flex gap-2.5 items-center border border-bgVariant p-4 rounded-xl mb-5'>
      <div className="icon w-12.5 h-12.5 p-1 lg:w-16.25 lg:h-16.25 lg:p-2 bg-bgVariant rounded-[10px] flex justify-center items-center">
        <Image src={`/assets/${img}`} alt={displayName(title)} width={1000} height={1000} className='w-9 lg:w-max'/>
      </div>
      <div className="contet">
        <h4 className='text-[13px] lg:text-[16px]'>{displayName(title)}</h4>
      </div>
    </article>
  )
}

export default SkillCard;
