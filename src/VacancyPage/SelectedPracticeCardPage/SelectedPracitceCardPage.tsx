import { useEffect, useState } from "react"
import { Form } from "../../Form/Form"
import type { practice } from "../../tal/types"
import './SelectedPracticeCardPage.css'
import { NavLink, useParams } from "react-router"
export function SelectedPracticeCardPage() {
    const [practice, setPractice] = useState<practice | null>(null)
    const { id } = useParams();
    if (!id) {
        return <NavLink to="/Applications">Вернуться к списку вакансий</NavLink>;
    }
    useEffect(() => {
        fetch("/dal/practice.json")
            .then(res => res.json())
            .then(json => {
                const practiceJSON: practice[] = json.practices
                const currentPrac: practice | undefined = practiceJSON.find(p => p.id === +id)
                if (!currentPrac) return
                setPractice(currentPrac)
            })
    }, [])
    if (!practice) {
        return <h1>Нет такой практики какая-то ошибка</h1>
    }
    return (
        <div className="selectedCardPageSubDiv">
            <div className="selectedCardPage">
                <div className="selectedPosition">
                    <div className="selectedPracticeAppDiv"><span className="selectedPracticeApp">Заполните заявление на производственную практику и ожидайте ответа в течении часа</span></div>
                    <Form />
                </div>
                <div className="selectedPracticeDesc">
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Наименование</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{practice.title}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Статус</span></div>
                            {practice.opened ? <span className="selectedPosition__itemAttributeDiv">Открыта</span> : <span className="selectedPosition__itemAttributeDiv">Закрыта</span>}
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Отдел</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{practice.dep}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Форма практики</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{practice.eduForm}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Место практики</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{practice.place}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="selectedPosition__item selectedPositionDesc__item">
                        <img src="/images/image 42.svg" />
                        <div className="selectedPosition__itemSubDiv">
                            <div className="selectedPosition__itemTitleDiv"><span>Дата публикации</span></div>
                            <span className="selectedPosition__itemAttributeDiv">{practice.date}</span>
                        </div>
                    </div>
                    <hr />
                </div>
            </div>
        </div>
    )
}