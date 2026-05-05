import type { practice } from '../../../tal/types';
import './PracticeCard.css';
import { Link } from 'react-router';

type CardProps = {
    handleSelectedPractice: (option: practice | null) => void
    practice: practice
}

export function PracticeCard(props: CardProps) {
    return (
        <div className="cardItem">
            <div className='subCardDiv'>
                <div className="cardDetails">
                    <span className='cardDetailsTitle'>{props.practice.title}</span>
                    <p className='cardDetailsDep'>{props.practice.dep}</p>
                    <div className='cardDetails__extended'>
                        <div className='cardDetails__salary'><img src="/images/image 42.svg" />{props.practice.eduForm} форма занятости</div>
                    </div>
                </div>
            </div>
            <div className='cardItemButtonDiv'>
                <Link
                    to={`/Applications/practice/${props.practice.id}`}
                    className="practice-link"
                >
                {props.practice.opened ? <button className='cardItemButton' onClick={() => props.handleSelectedPractice(props.practice)}>Откликнуться</button> : null}
                {!props.practice.opened ? <button className='cardItemButton' onClick={() => props.handleSelectedPractice(props.practice)}>Подписаться</button> : null}
                </Link>
            </div>
        </div>
    )
}