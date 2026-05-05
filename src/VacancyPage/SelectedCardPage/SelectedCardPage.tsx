import { NavLink, useParams } from "react-router"
import type { position } from "../../tal/types"
import './SelectedCardPage.css'
import { useEffect, useState } from "react"

export function SelectedCardPage() {
    const [vacancy, setVacancy] = useState<position | null>(null)
    const { id } = useParams();
    if (!id) {
        return <NavLink to="/Applications">Вернуться к списку вакансий</NavLink>;
    }
    useEffect(() => {
        fetch("/dal/positions.json")
            .then(res => res.json())
            .then(json => {
                const positions: position[] = json.positions
                const currentPos: position | undefined = positions.find(p => p.id === +id)
                if (!currentPos) return
                setVacancy(currentPos)
                console.log(vacancy)
            })
    }, [])
    if (!vacancy) {
        return <h1>Нет такой вакансии какая-то ошибка</h1>
    }
    return (
        <div className="selectedCardPageSubDiv">
            <div className="selectedCardPage">
                <div className="selectedPosition">
                    {vacancy?.opened ? <div><button className="selectedPosition__status">Открыта</button></div> : <div><button className="selectedPosition__status selectedPosition__statusClosed">Закрыта</button></div>}
                    <div className="selectedPosition__titleDiv"><span className="selectedPosition__title">{vacancy?.title}</span></div>
                    <div className="selectedPosition__attributes">
                        <div className="selectedPosition__item">
                            <img src="/images/image 39.svg" />
                            <div className="selectedPosition__itemSubDiv">
                                <div className="selectedPosition__itemTitleDiv"><span>Зарплата</span></div>
                                <span className="selectedPosition__itemAttributeDiv">От {(vacancy.salary / 1000).toFixed(0)} тыс.</span>
                            </div>
                        </div>
                        <div className="selectedPosition__item">
                            <img src="/images/image 39.svg" />
                            <div className="selectedPosition__itemSubDiv">
                                <div className="selectedPosition__itemTitleDiv"><span>График работы</span></div>
                                <span className="selectedPosition__itemAttributeDiv">{vacancy?.workHours}/ч в неделю</span>
                            </div>
                        </div>
                        <div className="selectedPosition__item">
                            <img src="/images/image 39.svg" />
                            <div className="selectedPosition__itemSubDiv">
                                <div className="selectedPosition__itemTitleDiv"><span>Отдел</span></div>
                                <span className="selectedPosition__itemAttributeDiv">{vacancy?.dep}</span>
                            </div>
                        </div>
                    </div>
                    <div className="selectedPosition__subTitleDiv"><span className="selectedPosition__subTitle">Требования</span></div>
                    <div className="selectedPosition__requirments">
                        {vacancy?.info.requirments.map((req) => {
                            return (
                                <div key={req} className="selectedPosition__requirmentItem">{req}</div>
                            )
                        })}
                    </div>
                    <div className="selectedPosition__subTitleDiv"><span className="selectedPosition__subTitle">Описание</span></div>
                    <p className="selectedPosition__descriptionDuties">{vacancy?.info.description}</p>
                    <div className="selectedPosition__subTitleDiv"><span className="selectedPosition__subTitle">Обязанности</span></div>
                    <p className="selectedPosition__descriptionDuties">{vacancy?.info.duties}</p>
                </div>
                <div className="selectedPositionDesc">
                    {vacancy?.opened ? <div><button className="selectedPosition__status selectedPositionDesc__statusBtn">Откликнуться на вакансию</button></div> : <div><button className="selectedPosition__status selectedPositionDesc__statusBtn selectedPosition__statusClosed">Подписаться на рассылку</button></div>}
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Тип занятости</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{vacancy?.info.workForm}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Опыт работы</span></div>
                            <span className="selectedPosition__itemAttributeDiv">От {vacancy?.info.exp} года</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Уровень</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{vacancy?.info.level}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Место работы</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{vacancy?.info.place}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Дата публикации</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{vacancy?.info.date}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}