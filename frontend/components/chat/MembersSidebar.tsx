
// import type { Member } from '../types/chat.ts'
// import { Picture } from './Picture';
// import '../css/MembersSidebar.css';

// function MemberItem({ member }: {member: Member})
// {
//     return (
//         <div className='member-row'>
//             <div>
//                 <Picture size={'10'} path={"/workspaces/ft_transdanse/chat-lab/frontend/src/app/favicon.ico"} shadow={false}/>
//             </div>
//             <div className='member-info'>
//                 <p className='member-name'> {member.name.slice(0, 10)} </p>
//                 <p className='member-role'> {member.role && <span>Owner</span>}  </p>
//             </div>
//         </div>
//     );
// }


// export default function MembersSidebar({ members }: {members: Member[]})
// {

//     const onlineMembers = members.filter((value) => {
//         if (value.status === 'online')
//             return true;  
//     });
//     const awayMembers = members.filter((m) => m.status === "away");
 

//     return (
//         <div className='sidebar-container'>
//             {/* container of Number of members */}
//             <div className='sidebar-header' >
//                 Members — { members.length }
//             </div>
//             {/* container of Members Online and Away */}
//             <div className='sidbar-members'>
//                 <p className='sidebar-section-title sidebar-body'>ONLINE — {onlineMembers.length}</p>

//                 {onlineMembers.map((member) => {
//                     return <MemberItem key={member.id} member={member} />
//                 })}
//                 <p className='sidebar-section-title sidebar-body'>AWAY — {awayMembers.length}</p>
//                 {awayMembers.map((member) => {
//                     return <MemberItem key={member.id} member={member} />
//                 })}
//             </div>
//         </div>
//     )
// }


export default function MembersSidebar()
{
    return (<></>);
}