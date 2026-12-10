import Image from 'next/image'
import { ExternalLink } from 'lucide-react'

export default function EducationCard(props) {
  const SchoolIcon = props.schoolIcon
  const hasCredential = Boolean(props.credentialUrl)

  return (
    <div className="card school flex flex-col lg:flex-row gap-5 justify-start items-start lg:items-center ">
            <div className={`school__header min-w-[70px] ${props.schoolPictureWrapperClassName || ''}`}>
                {SchoolIcon ? (
                    <SchoolIcon
                        className={props.schoolIconClassName || "h-[70px] w-[70px]"}
                        aria-label={'logo of ' + props.schoolName}
                    />
                ) : (
                    <Image src={props.schoolPicture} width={props.schoolPictureWidth || 70} alt={'logo of ' + props.schoolName}/>
                )}
            </div>
            <div className="school__description">
                <h3 className="font-bold text-lg">
                    {hasCredential ? (
                        <a
                            href={props.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={props.credentialLabel || 'View certificate'}
                            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-70"
                        >
                            <span>{props.schoolName}</span>
                            <ExternalLink size={16} className="text-primary shrink-0" aria-hidden="true" />
                        </a>
                    ) : (
                        props.schoolName
                    )}
                </h3>
                <p className="font-thin text-base-content text-base">{props.major}, <span className="duration">{props.attendedYear}</span></p>
            </div>
    </div>
  )
}
