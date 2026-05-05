export function PosDescription(props) {
    const {selectedPosition} = props
    return (
        <div className='descDiv'>
            <h1>Описание</h1>
            {!selectedPosition && <p>Выберите вакансию</p>}
            {selectedPosition && <div className='positionDesc'>
                <h2>{selectedPosition.title}</h2>
                <h3>{selectedPosition.salary}$</h3>
                <h4>{selectedPosition.workHours} рабочих часов в неделю</h4>
                <p>{selectedPosition.description}</p>
            </div>}
        </div>
    )
}