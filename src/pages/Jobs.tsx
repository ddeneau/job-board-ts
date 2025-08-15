import Job from "./../components/Jobs/Job"; 

const jobs_style = "flex flex-col justify-center items-center py-6";

const jobs = [Job({ jobId: 1, jobTitle: "Sample Job Title" })];

function Jobs() {
    return (
        <div>
            <div className={jobs_style}>
                Hello From Jobs Page. Put Jobs HERE!
                {jobs[0]}
            </div>
        </div>
    );
}

export default Jobs;