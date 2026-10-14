<<<<<<< HEAD
interface UserTest{
    name :string,
    age ?:number,
    isLogin ?:boolean
}

function test(usertest:UserTest){
    console.log("===>" + usertest);
    return (
        <p>Salam {usertest.name} {usertest.age} {usertest.isLogin}</p>
    );
}

export default test;
=======
>>>>>>> 7cba465e02247cccd9b5acbcb5de4392dfbb2679
