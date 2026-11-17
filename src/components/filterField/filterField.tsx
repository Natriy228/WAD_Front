import { type FC } from 'react'
import { Button } from 'react-bootstrap'
import './filterField.css'

interface Props {
    value: number
    setValue: (value: number) => void
    onSubmit: () => void
    loading?: boolean
    placeholder?: string
    buttonTitle?: string
}

const FilterField: FC<Props> = ({ value, setValue, onSubmit, loading, buttonTitle = 'Найти' }) => (
    <div className="inputField">
        <input value={value} type="range" min="1" max="1000000" step="1" onChange={(event => setValue(+event.target.value))}/>
        <Button disabled={loading} onClick={onSubmit}>{buttonTitle}</Button>
    </div>
)

export default FilterField
export { FilterField }