'use client';
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRef, useEffect, useState } from "react";

import Greeting from "../components/greeting"
import Education from "../components/education"
import Experience from "../components/experience"
import Awards from "../components/awards"

import totoroPic from '@/images/totoro.png'
import skyPic from '@/images/sky.jpeg'
import spiritedAwayPic from '@/images/spiritedAway.jpg'
import theWindRisesPic from '@/images/theWindRises.jpg'
import nedStarkPic from '@/images/nedStark.jpg'
import Projects from '@/components/projects'
import Skills from '@/components/skills'
import Contact from '@/components/contact/page';

const NavBar = dynamic(() => import('../components/navbar'), { ssr: false })

const sectionIds = ['experience', 'education', 'projects', 'skills', 'contact'];

export default function Home({initJp}) {
	const ref = useRef();	
	const [darkMode, setDarkMode] = useState(true);
	const [japaneseMode, setJapaneseMode] = useState(initJp || false);
	const [currentPage, setCurrentPage] = useState(0);
	const [background, setBackground] = useState(0);

	const bgArray = [
		{
			src: totoroPic,
			alt: "Totoro"
		}, 
		{
			src: skyPic,
			alt: "sky"
		}, 
		{
			src: spiritedAwayPic,
			alt: "Spirited Away"
		}, 
		{
			src: theWindRisesPic,
			alt: "The Wind Rises"
		}, 
		{
			src: nedStarkPic,
			alt: "Eddard Stark"
		}, 
	];

	const language = japaneseMode? 'japanese' : 'english';

	// Keep <html lang> in sync with the selected language (EN/JP toggle and /jp route).
	useEffect(() => {
		document.documentElement.lang = japaneseMode ? 'ja' : 'en';
	}, [japaneseMode]);
	
	const changeTheme = () => {
		setDarkMode(!darkMode);
	}

	function changeLanguage() {
		setJapaneseMode(!japaneseMode);
	}

	const getscroll = (event) => {
		const container = event.currentTarget;
		const scrollTop = container.scrollTop;

		// The last (Contact) section is often shorter than the viewport on
		// mobile, so it can never reach the top. Snap to it when scrolled to the bottom.
		if (scrollTop + container.clientHeight >= container.scrollHeight - 4) {
			setCurrentPage(sectionIds.length - 1);
			setBackground(sectionIds.length - 1);
			return;
		}

		// Sections have different heights on mobile, so instead of assuming
		// each one is exactly one viewport tall, find the last section whose
		// top has entered the upper portion of the viewport. Using a fraction
		// of the viewport (rather than the exact top) makes tall sections
		// (Experience, Education, Projects) flip a little earlier so the
		// indicator doesn't lag behind.
		const threshold = container.clientHeight * 0.25;
		let page = 0;
		for (let i = 0; i < sectionIds.length; i++) {
			const el = document.getElementById(sectionIds[i]);
			if (el && el.offsetTop <= scrollTop + threshold) {
				page = i;
			}
		}
		setCurrentPage(page);
		setBackground(page);
	};

	const scrollTo = (elementId) => {
		// document.getElementById(elementId).scrollIntoView();
		document.getElementById(elementId).scrollIntoView({behavior: 'smooth'});
	}
	return (
		<div className='flex flex-col bg-base-200' data-theme={darkMode? "night" : "emerald"}>
			<NavBar changeTheme={changeTheme} changeLanguage={changeLanguage} darkMode={darkMode} japaneseMode={japaneseMode} language={language} currentPage={currentPage} scrollTo={scrollTo}/>
			<div className='flex flex-col md:flex-row w-screen h-screen overflow-auto md:snap-y md:snap-mandatory md:overflow-y-scroll relative' 
				
				onScroll={getscroll}
				>
				<Greeting language={language} currentPage={currentPage}/>
				<div className='h-screen w-[100vh] sticky top-0 hidden xl:block'>
					<Image
							src={bgArray[background].src} 
							fill={true}
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							alt={bgArray[background].alt} 
							style={{objectFit: "cover"}}
						/>
				</div>				
				<div className='flex flex-col max-w-[600px] bg-base-200 ' ref={ref}>
					<div id='experience' className='md:h-screen  max-md:scroll-mt-[30px] md:pt-[64px]  flex flex-col justify-center  px-7 max-lg:py-10  snap-center'>
						<Experience language={language}/>
					</div>
					<div className=' snap-center max-md:scroll-mt-[30px]' id='education'>
						<div className='md:h-screen  md:pt-[64px]  flex flex-col justify-center px-7 max-lg:py-10 '>
							<Education language={language}/>
							<Awards language={language}/>
						</div>
					</div>
					<div id='projects' className=' snap-center max-md:scroll-mt-[30px]'>
						<div className='md:h-screen  md:pt-[64px]  flex flex-col justify-center max-lg:py-10 '>
							<Projects language={language}/>
						</div>
					</div>
					<div id='skills' className=' snap-center max-md:scroll-mt-[30px] '>
						<div className='md:h-screen md:pt-[64px]  flex flex-col justify-center max-lg:py-10 '>
							<Skills language={language} isDarkMode={darkMode}/>
						</div>
					</div>
					<div id='contact' className=' snap-center  max-md:scroll-mt-[30px]'>
						<div className='md:h-screen md:pt-[64px]  flex flex-col justify-center max-lg:py-10 items-center'>
							<Contact language={language}/>
						</div>
					</div>
					
					
				</div>
			</div>
		</div>
	)
}	