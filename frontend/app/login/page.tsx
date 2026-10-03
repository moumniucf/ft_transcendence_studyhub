
import './LoginForm.css'

const Login = () => {
    return (
    <>
    <div className='holder'>
        <form>
            <p className='email'>Email: </p> <input type="text" className='textinput' placeholder="Email"/> <br />
            <p className='pass'>Password: </p> <input type="password" className='passwordinput' placeholder="Password"/> <br />
            <button className='btn'>login</button>
            <a href="#" target="blank" className='forget'>Forget Password</a>
        </form>
    </div>
    </>);
}

export default Login