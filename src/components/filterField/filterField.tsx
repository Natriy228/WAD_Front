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
        <div className="layeredSliderField">
            <div className="scaleField">
                <div className="scalePart">0</div>
                <div className="scalePart">250K</div>
                <div className="scalePart">500K</div>
                <div className="scalePart">750K</div>
                <div className="scalePart">1KK</div>
            </div>
            <input className="mySlider" value={value} type="range" min="1" max="1000000" step="1" onChange={(event => setValue(+event.target.value))}/>
        </div>
        <Button disabled={loading} onClick={onSubmit}>{buttonTitle}</Button>
    </div>
)

export default FilterField
export { FilterField }