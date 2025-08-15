import User from "../components/Users/User";

const users_style = "flex flex-col justify-center items-center py-6";

const users = [User({ userId: 1, userName: "SampleUser", firstName: "Sample", lastName: "User", middleName: "M.", seekingPosition: "Software Engineer", title: "Full Stack Developer" })];

function Jobs() {
    return (
        <div>
            <div className={users_style}>
                Hello From Jobs Page. Put Jobs HERE!
                {users[0]}
            </div>S
        </div>
    );
}

export default Jobs;