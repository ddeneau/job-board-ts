interface JobProps {
    jobId: number,
    jobTitle: string
}

const frame_style = "flex flex-col items-center justify-center text-2xl lg: px-11 py-11 font-light text-Scenter leading - loose"

function Job({ jobId, jobTitle }: JobProps) {
    return (
        <div className={frame_style}>
            <div className="text-4xl pb-3">{jobTitle}</div>
            <div>Job ID: {jobId}</div>
        </div>
    )
}

export default Job;
