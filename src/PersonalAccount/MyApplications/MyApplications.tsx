import type { User } from '../../tal/types'
import './MyApplications.css'
type MyVacanciesProps = {
    user: User
}
export function MyApplications(props: MyVacanciesProps) {
    return (
        <div className="myVacancies__Div">
            <div className="myVacancies__Title">
                <img src="/images/image 48.svg" />
                <div>Мои заявления на устройство</div>
            </div>
            <div className="myVacancies__VacanciesWrapperDiv">
                {props.user.applications.map((app) => {
                    return (
                        <div className="myVacancies__VacancyDiv">
                            {app.type === "vacancy" ? <div className='myVacancies_VacancyType'>Трудоустройство</div> : <div className='myVacancies_VacancyType'>Практика</div>}
                            <div className="myVacancies__VacancyTitle">
                                <div className="myVacancies__VacancyTitleText">{app.title}</div>
                                <div>Отправлено: {app.date}</div>
                            </div>
                            <div className="myVacancies__VacancyStatusPending">{app.status}</div>
                            <div className="myVacancies__VacancyFileDiv">
                                {app.file ? 
                                <div className="myVacancies__VacancyFile">
                                    <img src="/images/image 48.svg" />
                                    <div>
                                        <div className="myVacancies__VacancyFileText">{app.file}</div>
                                        <div>{app.fileWeight}</div>
                                    </div>
                                </div> : null}
                                <img src="/images/image 55.svg" />
                                <img src="/images/image 67.svg" />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}