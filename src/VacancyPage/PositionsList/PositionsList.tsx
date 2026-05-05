import { Card } from "./Card/Card"
import type { position } from "../../tal/types"
import './PositionsList.css';

type PositionsListProps = {
    handleSelectedPosition: (option: position | null) => void
    positions: position[] | null
}

export function PositionsList(props: PositionsListProps) {
    return (
        <>
            <div className='positionsList'>
                <h2>Актуальные вакансии</h2>
                {!props.positions ? <div>Loading...</div> : null}
                {props.positions && props.positions.length === 0 ? <div>Нет доступных вакансий</div> : null}
                {props.positions && props.positions.length > 0 ? props.positions.map((pos) => {
                    return (
                        <Card handleSelectedPosition={props.handleSelectedPosition} key={pos.id} position={pos} />
                    )
                }) : null}
            </div>
        </>
    )
}