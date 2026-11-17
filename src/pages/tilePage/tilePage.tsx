import { type FC, useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { useNavigate, useOutletContext } from "react-router-dom";

import { type wave, getAllWaves, getWaveByFreq } from '../../modules/wavesAPI'

import WaveCard from '../../components/waveCard/waveCard'
import FilterField from '../../components/filterField/filterField'
import { type WavesOutletContext } from "../../wavesLayout";

import { ROUTES } from "../../Routes"

import './tilePage.css'

const TilePage: FC = () => {
    const [searchValue, setSearchValue] = useState(0)
    const [loading, setLoading] = useState(false)
    const [waves, setWaves] = useState<wave[]>([])
    const { setCards } = useOutletContext<WavesOutletContext>();
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true)
        getAllWaves().then((response) => {
            const results = response.results;
            setCards(results)
            setWaves(results)
            setLoading(false)
        })
    }, [])

    const handleSearch = async () =>{
        setLoading(true)
        const { results } = await getWaveByFreq(searchValue)
        setWaves(results)
        setCards(results)
        setLoading(false)
    }

    const handleCardClick = (id: number) => {
        navigate(`${ROUTES.TILE}/${id}`);
    };

    return (
        <div className={`container ${loading && 'containerLoading'}`}>
            {loading && <div className="loadingBg"><Spinner animation="border"/></div>}

            <FilterField
                value={searchValue}
                setValue={(value) => setSearchValue(value)}
                loading={loading}
                onSubmit={handleSearch}
            />

            {!waves.length && <div>
                <h1>Ничего не найдено!</h1>
            </div>}

            <div className="cardsTile">
                {waves.map((item)=> (
                    <WaveCard key={item.id} onClick={() => handleCardClick(item.id)} {...item} />
                ))}
            </div>
        </div>
    )
}

export default TilePage