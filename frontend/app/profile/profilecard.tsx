type ProfileCardProps = {
    name: string,
    username: string,
    email:string
}

export default function ProfileCard({ name, username, email}: ProfileCardProps) {
return (
    <div className="bg-red-500 m-1">
        <h1 className="text-green-400 text-xl">{name}</h1>
        <h2>{username}</h2>
        <h3>{email}</h3>
    </div>
)
}