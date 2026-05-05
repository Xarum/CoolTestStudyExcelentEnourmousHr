export function ChoosePos(props) {
    const {positions, handleChangePosition} = props
    return (
        <>
            <div className='chooseDiv'>
                <h2>Вакансия</h2>
                <select onChange={handleChangePosition}>
                    <option selected disabled>Выберите вакансию</option>
                    {positions.map((pos) => {
                        return (
                            <option key={pos.id}>{pos.title}</option>
                        )
                    })}
                </select>
            </div>
        </>
    )
}