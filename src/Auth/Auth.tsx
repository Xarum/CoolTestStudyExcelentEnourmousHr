import { Link } from 'react-router'
import './Auth.css'
export function Auth() {
    return (
        <div className='authDiv'>
            <div className='authSubDiv'>
                <img className="authLogo" src="https://static.tildacdn.com/tild3832-3661-4466-a330-636663303733/-1.png" />
                <span className='authTitle'>Войдите в аккаунт</span>
                <form>
                    <input type="text" placeholder='Введите логин' />
                    <input type="text" placeholder='Введите пароль' />
                    <input type='submit' value="Войти в аккаунт" />
                </form>
                <p>Нет аккаунта?
                    <Link to={"/Reg"}>
                        <a> Зарегестрируйстесь!</a>
                    </Link></p>
            </div>
        </div>
    )
}