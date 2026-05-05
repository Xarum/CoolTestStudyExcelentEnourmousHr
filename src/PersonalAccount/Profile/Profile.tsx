import type { User } from "../../tal/types"
import "./Profile.css"
type ProfileProps = {
    user: User
}
export function Profile(props: ProfileProps) {
    return (
        <div className="profile__Div">
            <div className="profile__Title">
                <img src="/images/image 47.svg" />
                <div>Профиль</div></div>
            <div className="profile__Desc">
                <div className="profile__DescItem">
                    <div>ФИО</div>
                    <div><span>{props.user.surname + " " + props.user.name + " " + props.user.patronymic}</span></div>
                </div>
                <div className="profile__DescItem">
                    <div>Дата рождения</div>
                    <div><span>{props.user.birthdate}</span></div>
                </div>
                <div className="profile__DescItem">
                    <div>Email</div>
                    <div><span>example@mail.ru</span></div>
                </div>
                <div className="profile__DescItem">
                    <div>Телефон</div>
                    <div><span>+79991486767</span></div>
                </div>
                <div className="profile__DescItem">
                    <div>Telegram</div>
                    <div><span>{props.user.telegram}</span></div>
                </div>
            </div>
        </div>
    )
}