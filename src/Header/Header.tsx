import { Link } from 'react-router';
import './Header.css';
export function Header() {
    return (
        <div className="headerDiv">
            <img src="https://static.tildacdn.com/tild3832-3661-4466-a330-636663303733/-1.png" />
            <div className="headerItems">
                <div>О компании</div>
                <div>Каталог</div>
                <div>Партнёрам</div>
                <Link to={"/Applications"}>
                    <div>Вакансии</div>
                </Link>
                <div>Связаться</div>
                <Link to={"/Auth"}>
                    <div>Авторизоваться</div>
                </Link>
                <Link to={"/PersonalAccount"}>
                    <div>Личный кабинет</div>
                </Link>
            </div>
            <p className='phoneNumber'>+7 (3913) 22-26-92</p>
        </div>
    )
}