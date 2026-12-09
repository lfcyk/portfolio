import { FaLinkedin, FaGithub } from "react-icons/fa"
import totoroPic from '@/images/totoro.png'
import Image from 'next/image'
import Link from "next/link"
import { BriefcaseBusiness, GraduationCap, FolderKanban, Wrench, Mail } from "lucide-react"

const sectionDetails = [
	{
		icon: BriefcaseBusiness,
		accent: 'text-sky-400 bg-sky-400/15 border-sky-400/30',
		bar: 'bg-sky-400',
		title: { english: 'Experience', japanese: '経験' },
		description: { english: 'Automotive and software engineering in practice.', japanese: '自動車・ソフトウェア開発の実務経験' },
	},
	{
		icon: GraduationCap,
		accent: 'text-amber-500 bg-amber-400/15 border-amber-400/30',
		bar: 'bg-amber-400',
		title: { english: 'Education & Awards', japanese: '学歴・受賞歴' },
		description: { english: 'The foundation behind my engineering journey.', japanese: 'エンジニアとしての土台と実績' },
	},
	{
		icon: FolderKanban,
		accent: 'text-violet-400 bg-violet-400/15 border-violet-400/30',
		bar: 'bg-violet-400',
		title: { english: 'Selected Projects', japanese: 'プロジェクト' },
		description: { english: 'Controls, ADAS, web, and mobile work.', japanese: '制御・ADAS・Web・モバイルの開発実績' },
	},
	{
		icon: Wrench,
		accent: 'text-emerald-400 bg-emerald-400/15 border-emerald-400/30',
		bar: 'bg-emerald-400',
		title: { english: 'Skills', japanese: 'スキル' },
		description: { english: 'The tools and technologies I work with.', japanese: '開発で活用している技術とツール' },
	},
	{
		icon: Mail,
		accent: 'text-rose-400 bg-rose-400/15 border-rose-400/30',
		bar: 'bg-rose-400',
		title: { english: 'Contact', japanese: 'お問い合わせ' },
		description: { english: "Let's build safer, smarter mobility together.", japanese: 'より安全でスマートなモビリティの実現へ' },
	},
]

export default function Greeting({language, currentPage = 0}) {
	const section = sectionDetails[currentPage] || sectionDetails[0]
	const SectionIcon = section.icon
return (
	<div className="lg:min-w-[500px] w-full md:sticky top-0 bg-base-100 h-screen relative flex flex-col">
		<Image
			src={totoroPic} 
			fill={true}
			sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
			alt={`totoro`} 
			style={{
				objectFit: "cover",
				filter: 'brightness(20%)',
			}}
			className="flex xl:hidden"
		/>
		<div className="absolute top-[84px] inset-x-3 md:inset-x-9 z-20 pointer-events-none">
			<div key={`${language}-${currentPage}`} className="section-popup-enter relative overflow-hidden rounded-2xl border border-white/15 bg-base-100/80 max-xl:bg-black/50 max-xl:text-white backdrop-blur-xl shadow-2xl shadow-black/20">
				<div className="relative flex items-center gap-3 p-4">
					<div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${section.accent}`}>
						<SectionIcon size={22} strokeWidth={1.8}/>
					</div>
					<div className="min-w-0 flex-1">
						<div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
							<span>{language === 'japanese' ? '表示中' : 'Now viewing'}</span>
							<span>{String(currentPage + 1).padStart(2, '0')} / 05</span>
						</div>
						<h2 className="mt-0.5 text-lg font-bold leading-tight">{section.title[language]}</h2>
						<p className="truncate text-xs opacity-70">{section.description[language]}</p>
					</div>
				</div>
				<div className="grid grid-cols-5 gap-1 px-4 pb-3.5">
					{sectionDetails.map((item, index) => (
						<span key={item.title.english} className={`h-1 rounded-full transition-all duration-500 ${index === currentPage ? section.bar : 'bg-base-content/15 max-xl:bg-white/20'}`}/>
					))}
				</div>
			</div>
		</div>
		<div className="h-screen flex flex-col justify-end p-3 md:p-9 items-end z-10 max-xl:text-gray-200">
			<div className="flex flex-col justify-end items-end max-w-sm">
				<h1 className="font-bold  text-[50px] mb-0 text-right ">
					{
						language=='japanese'?
						<span>どうも、<br className="flex"/></span>
						:
						'Hi, I\'m ' 
					}
					
					<span className="text-[hsl(var(--p))]">
					{
						language=='japanese'?
						'ウィラ'
						:
						'Willa!' 
					}
					</span>
					{
						language=='japanese'?
						'です！'
						:
						'' 
					}
				</h1>
				<p className="my-0 w-fit text-right">
					{
						language=='japanese'?
						<span>
							モデルベース開発と制御システム検証の経験を持つ<br className="flex"/>
							<span className="text-primary">自動車ソフトウェアエンジニア</span>です。<br className="flex"/>
							<span className="text-primary">ADAS</span>に情熱を持ち、より安全でスマートな<br className="flex"/>
							モビリティの実現に貢献したいと考えています。
						</span>
						:
						<span>
							an <span className="text-primary">automotive software engineer</span> with experience in model-based development and control-system verification. I am passionate about <span className="text-primary">ADAS</span> and excited to contribute to safer, smarter mobility.
						</span>
					}
					
				</p>
				<div className="flex flex-row items-center gap-1 mt-5 max-lg:text-primary">
					<a href="https://www.linkedin.com/in/willa-waliyadin-07b709118/" className="text-5xl btn-ghost group transition duration-300 hover:text-primary p-2">
						<FaLinkedin />	
						<span className=" mt-1 block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-primary"></span>
					</a>
					<a href="https://github.com/lfcyk" className="text-5xl btn-ghost group transition duration-300 hover:text-primary p-2">
						<FaGithub/>
						<span className=" mt-1 block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-primary"></span>
					</a>
					<Link href="/files/resume.pdf" target="blank" locale={"false"} className="p-2">
						<button className="btn btn-primary px-10 text-primary hover:text-white bg-transparent  rounded-none border-2 hover:bg-primary">
							{
								language=='japanese'
								?'履歴書'
								:'Resume'
							}
							
						</button>
					</Link>
				</div>    
			</div>	
		</div>
	</div>
)
}
