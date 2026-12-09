import Image from 'next/image'

export default function EducationCard(props) {
  const SchoolIcon = props.schoolIcon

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
                <h3 className="font-bold text-lg">{props.schoolName}</h3>
                <p className="font-thin text-base-content text-base">{props.major}, <span className="duration">{props.attendedYear}</span></p>
                {props.credentialUrl && (
                    <a
                        href={props.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex text-sm font-medium text-primary underline underline-offset-4 transition-opacity hover:opacity-70"
                    >
                        {props.credentialLabel || 'View certificate'}
                        <span className="ml-1" aria-hidden="true">↗</span>
                    </a>
                )}
            </div>
    </div>
  )
}
