interface UserProps {
    userId: number,
    userName: string,
    firstName: string,
    lastName: string,
    middleName: string,
	seekingPosition: string,
	title: string,
}

const frame_style = "flex flex-col items-center justify-center text-2xl lg: px-11 py-11 font-light text-Scenter leading - loose"

function User({ userId, userName, firstName, lastName, middleName, seekingPosition, title }: UserProps) {
    return (
        <div className={frame_style}>
            <div className="text-4xl pb-3">{userName}</div>
            <div>{seekingPosition}</div>
            <div>
                <div>{firstName} {middleName} {lastName}</div>
                <div>Title: {title}</div>
				<div>User ID: {userId}</div>
            </div>
        </div>
    )
}

export default User;