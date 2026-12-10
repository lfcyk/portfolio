import EducationCard from '../education/card'
import monbuLogo from "../../images/mextlogo.jpg"
import uTorontoLogo from "../../images/university_of_toronto_logo.jpg"
import { Separator } from '../ui/separator'
import metaLogo from "../../images/meta_logo.jpg"

const selfDrivingCertificateUrl = 'https://www.coursera.org/account/accomplishments/specialization/YTHG84I56FLB'
const metaCertificateUrl = 'https://www.coursera.org/account/accomplishments/specialization/certificate/XH9SKM26RHI0'

const awards = {
    english: [
        {
            'schoolName':"Self-Driving Cars Specialization",
            'schoolPicture':uTorontoLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"University of Toronto | Coursera",
            'attendedYear':"Certificate",
            'credentialUrl':selfDrivingCertificateUrl,
            'credentialLabel':"View certificate",
        },
        {
            'schoolName':"Meta Full-Stack Developer Specialization",
            'schoolPicture':metaLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"Meta | Coursera",
            'attendedYear':"Certificate",
            'credentialUrl':metaCertificateUrl,
            'credentialLabel':"View certificate",
        },
        {
            'schoolName':"Japanese Government (MEXT) Scholarship",
            'schoolPicture':monbuLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"a fully funded scholarship for international students",
            'attendedYear':"2019 - 2023",
        }
    ],
    japanese: [
        {
            'schoolName':"自動運転車専門プログラム",
            'schoolPicture':uTorontoLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"トロント大学 | Coursera",
            'attendedYear':"修了証",
            'credentialUrl':selfDrivingCertificateUrl,
            'credentialLabel':"修了証を見る",
        },
        {
            'schoolName':"Meta フルスタック開発者専門プログラム",
            'schoolPicture':metaLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"Meta | Coursera",
            'attendedYear':"修了証",
            'credentialUrl':metaCertificateUrl,
            'credentialLabel':"修了証を見る",
        },
        {
            'schoolName':"文部科学省（MEXT）奨学金",
            'schoolPicture':monbuLogo,
            'schoolPictureWrapperClassName':"m-2",
            'major':"留学生のための全額支給奨学金",
            'attendedYear':"2019年～2023年",
        }
    ]
}

function Awards({language}) {
    return (
        <section id="education" className="section education flex flex-col gap-5">
            <h2 className="text-2xl">
                {
                    language=='japanese'
                    ? '資格・受賞'
                    : 'certifications & awards'
                }
            </h2>
            <Separator/>
            <div className="flex flex-col gap-1">
                {
                    awards[language].map((award) => {
                        return <EducationCard 
                            key={award.schoolName}
                            schoolName={award.schoolName}
                            schoolPicture={award.schoolPicture}
                            schoolIcon={award.schoolIcon}
                            schoolIconClassName={award.schoolIconClassName}
                            major={award.major}
                            attendedYear={award.attendedYear}
                            credentialUrl={award.credentialUrl}
                            credentialLabel={award.credentialLabel}
                            schoolPictureWrapperClassName={award.schoolPictureWrapperClassName}
                            schoolPictureWidth={award.schoolPictureWidth}
                    />
                    })
                }
                
                
            </div>
        </section>
    )
}

export default Awards
