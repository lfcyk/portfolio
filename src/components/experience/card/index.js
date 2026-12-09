import Image from 'next/image'

export default function ExperienceCard(props) {
return (
	<div className="card company flex flex-col lg:flex-row gap-5 items-start">
		<div className="company__header min-w-[70px] pt-1">
			<Image src={props.companyLogo} width={70} alt={`logo of ${props.companyName}`}/>
		</div>
		<div className="company__description">
			<h3 className="company-name font-bold text-lg">{props.companyName}</h3> 
			<span className="font-thin text-base-content text-base">{props.roleAndDuration}</span>
			<ul className="mt-1 list-disc pl-5 text-sm text-base-content">
				{(() => {
					const items = Array.isArray(props.jobdesc) ? props.jobdesc : [props.jobdesc];
					return items && items.length > 0 
						? items.map((item, index) => <li key={index}>{item}</li>)
						: null;
				})()}
			</ul>
		</div>
	</div>
	)
}
