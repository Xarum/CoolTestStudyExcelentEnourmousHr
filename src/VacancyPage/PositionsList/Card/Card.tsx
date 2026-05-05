import { Link } from 'react-router';
import type { position } from '../../../tal/types';
import './Card.css';

type CardProps = {
    handleSelectedPosition: (option: position | null) => void
    position: position
}

export function Card(props: CardProps) {
    return (
        <div className="cardItem">
            <div className='subCardDiv'>
                <div className="cardDetails">
                    <span className='cardDetailsTitle'>{props.position.title}</span>
                    <p className='cardDetailsDep'>{props.position.dep}</p>
                    <div className='cardDetails__extended'>
                        <div className='cardDetails__salary'><img src="/images/image 42.svg" />От {props.position.salary} руб</div>
                        <div className='cardDetails__workHours'><img src="/images/image 14.svg" />Рабочие часы: {props.position.workHours}</div>
                    </div>
                </div>
            </div>
            <div className='cardItemButtonDiv'>
                <Link
                    to={`/Applications/vacancy/${props.position.id}`}
                    className="vacancy-link"
                >
                    {props.position.opened ? <button className='cardItemButton' onClick={() => props.handleSelectedPosition(props.position)}>Откликнуться</button> : null}
                    {!props.position.opened ? <button className='cardItemButton' onClick={() => props.handleSelectedPosition(props.position)}>Подписаться</button> : null}
                </Link>
            </div>
        </div>
    )
}