import { useEffect, useState } from 'react'
import type { position, practice } from '../tal/types'
import { PracticeList } from './PracticeList/PracticeList'
import { PositionsList } from './PositionsList/PositionsList'
import { About } from '../About/About'

export function Application() {
  const [positions, setPositions] = useState<position[] | null>(null)
  const [practice, setPractice] = useState<practice[] | null>(null)
  const [, setSelectedPosition] = useState<position | null>(null)
  const [, setSelectedPractice] = useState<practice | null>(null) 

  useEffect(() => {
    fetch("/dal/positions.json")
      .then(res => res.json())
      .then(json => setPositions(json.positions))
    fetch("/dal/practice.json")
      .then(res => res.json())
      .then(json => setPractice(json.practices))
  }, [])

  const handleSelectedPosition = (position:position|null) => {
    setSelectedPractice(null)
    setSelectedPosition(position)
  }

    const handleSelectedPractice = (practice:practice|null) => {
      setSelectedPosition(null)
    setSelectedPractice(practice)
  }

  return (
    <>
      <About title="Вакансии" desc='Станьте частью дружной семьи мясоконсервного комбината и откройте новые горизноты' />
      <div className='vacancy'>
        <PositionsList handleSelectedPosition={handleSelectedPosition} positions={positions} />
        <PracticeList handleSelectedPractice={handleSelectedPractice} practice={practice} />
      </div>
    </>
  )
}
