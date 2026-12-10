'use client'

import { useState } from 'react'
import ExperienceCard from './card'
import HCILogo from "../../images/hareharelogo.jpg"
import Harekbshk from "../../images/harelogo.webp"
import Komatsulogo from "../../images/komatsulogo.png"
import capgeminiLogo from "../../images/capgemini.jpg"

import { Separator } from '../ui/separator'

const experience = {
    english: [
        {
            'companyName': 'Capgemini Japan',
            'roleAndDuration': '(ADAS Software Engineer, Starting Jan 2027)',
            'companyLogo': capgeminiLogo,
            'jobdesc': ['Develop and evaluate ADAS/AD software'],
        },
        {
            'companyName': 'Komatsu Kaihatsu Kogyo',
            'roleAndDuration': '(Embedded Software Engineer, Apr 2025 - Dec 2026)',
            'jobdesc': ['Develop model-based hybrid/electric vehicle controls.', 'Verify and validate software through MIL, SIL, and HIL testing.'],
            'companyLogo': Komatsulogo,
        },
        {
            'companyName': 'PT. Harehare Creative Indonesia',
            'roleAndDuration': '(Software Engineer, Aug 2023 - Jan 2025)',
            'jobdesc': ['Built real-time applications with Flutter.', 'Maintained systems using Laravel, React, and MySQL.'],
            'companyLogo': HCILogo,
        },
        {
            'companyName': '株式会社Harehare',
            'roleAndDuration': '(Software Engineer Intern, 2021/08)',
            'jobdesc': ['Developed with Bubble during a summer internship.'],
            'companyLogo': Harekbshk,
        },
        
    ],
    japanese: [
        {
            'companyName': 'キャップジェミニ・ジャパン',
            'roleAndDuration': '(ADASソフトウェアエンジニア, 2027年01月入社予定)',
            'companyLogo': capgeminiLogo,
            'jobdesc': ['ADAS/ADソフトウェアの開発・評価'],
        },
        {
            'companyName': '小松開発工業株式会社',
            'roleAndDuration': '(組込みエンジニア, 2025年04月～2026年12月)',
            'jobdesc': ['MATLAB/Simulinkを用いたハイブリッド車両制御のモデルベース開発', 'MIL・SIL・HILによる組込みソフトウェア検証'],
            'companyLogo': Komatsulogo,
        },
        {
            'companyName': 'PT. Harehare Creative Indonesia',
            'roleAndDuration': '(ソフトウェアエンジニア, 2023年08月～2025年01月)',
            'jobdesc': ['Flutterを用いたリアルタイムアプリ開発', 'Laravel・React・MySQLを用いたシステム保守'],
            'companyLogo': HCILogo,
        },
        {
            'companyName': '株式会社Harehare',
            'roleAndDuration': '(ソフトウェアエンジニア, 2021年08月)',
            'jobdesc': ['サマーインターンシップでBubbleを用いた開発を経験'],
            'companyLogo': Harekbshk,
        },
    ],
}

function Experience({language}) {
    const [showInternship, setShowInternship] = useState(false)
    const mainExperience = experience[language].slice(0, 3)
    const internship = experience[language].slice(3)
    return (
        <div className="education flex flex-col gap-5 md:h-screen justify-center items-start ">
            <h2 className="text-2xl">
            {
                language=='japanese'
                ?'経験'
                :'experience'
            }
            </h2>
            <Separator/>
            <div className="flex flex-col gap-7">
                {
                mainExperience.map((company) => {
                    return <ExperienceCard 
                        key={company.companyName}
                        companyName={company.companyName}
                        roleAndDuration={company.roleAndDuration}
                        jobdesc={company.jobdesc}
                        companyLogo={company.companyLogo}
                    />
                })
                }
                <button type="button" className="w-fit text-sm underline underline-offset-4 transition-opacity hover:opacity-70" onClick={() => setShowInternship((isVisible) => !isVisible)} aria-expanded={showInternship}>
                    {showInternship ? (language === 'japanese' ? '閉じる' : 'Show less') : (language === 'japanese' ? 'もっと見る' : 'Show more')}
                </button>
                {showInternship && internship.map((company) => (
                    <ExperienceCard key={company.companyName} companyName={company.companyName} roleAndDuration={company.roleAndDuration} jobdesc={company.jobdesc} companyLogo={company.companyLogo} />
                ))}
            </div>
        </div>
    )
}

export default Experience
