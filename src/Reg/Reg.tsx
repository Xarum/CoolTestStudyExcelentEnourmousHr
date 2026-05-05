import { Link } from 'react-router'
import './Reg.css'
export function Reg() {
    return (
        <div className='authDiv'>
            <div className='authSubDiv'>
                <img className="authLogo" src="https://static.tildacdn.com/tild3832-3661-4466-a330-636663303733/-1.png" />
                <span className='authTitle'>Зарегестрируйтесь</span>
                <form>
                    <input type="text" placeholder='Введите логин' />
                    <input type="text" placeholder='Введите пароль' />
                    <input type='submit' value="Зарегестрироваться" />
                </form>
                <p>Уже зарегестрированы?
                    <Link to={"/Auth"}>
                        <a> Войдите в аккаунт!</a>
                    </Link>
                </p>
            </div>
        </div>
    )
}