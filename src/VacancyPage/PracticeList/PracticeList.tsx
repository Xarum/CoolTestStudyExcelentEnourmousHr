import { PracticeCard } from "./PracticeCard/PracticeCard"
import type { practice } from "../../tal/types"
import './PracticeList.css';

type PracticeListProps = {
    handleSelectedPractice: (option: practice | null) => void
    practice: practice[] | null
}

export function PracticeList(props: PracticeListProps) {
    return (
        <>
            <div className='practiceList'>
                <h2>Практика для студентов</h2>
                {!props.practice ? <div>Loading...</div> : null}
                {props.practice && props.practice.length === 0 ? <div>Нет доступных практик</div> : null}
                {props.practice && props.practice.length > 0 ? props.practice.map((prac) => {
                    return (
                        <PracticeCard handleSelectedPractice={props.handleSelectedPractice} key={prac.id} practice={prac} />
                    )
                }) : null}
            </div>
        </>
    )
}