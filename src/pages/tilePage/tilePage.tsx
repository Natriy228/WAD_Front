import { type FC, useEffect } from 'react'
import { useNavigate } from "react-router-dom";

import WaveCard from '../../components/waveCard/waveCard'
import FilterField from '../../components/filterField/filterField'

import { ROUTES } from "../../Routes"

import './tilePage.css'

import { useDispatch, useSelector } from "react-redux";
import { setCurWaveSelected, getCardsList, setCurrentPage, setTapeWaveID } from "../../slices/wavesSlice";

import { type AppDispatch, type RootState } from "../../store.ts"

import { api } from "../../wavesAPI";

import { Pagination } from '../../components/pagination/pagination';

const TilePage: FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { cards, curWaveSelected, loading, curPage, totalPages } = useSelector((state: RootState) => state.curCards); // получение данных из стора

    useEffect(() => {
        dispatch(getCardsList());
    }, [dispatch])

    const handleSearch = async () =>{
        dispatch(getCardsList())
    }

    const handleCardDelete = async (id: number) => {
        try {
            await api.api.wavesControllerDeleteWave(id)
            dispatch(getCardsList());
        }
        catch (error) {

        }
    }

    const handlePageChange = async (newPage: number) => {
        dispatch(setCurrentPage(newPage))
        dispatch(getCardsList())
    }

    const handleCardClick = (id: number) => {
        dispatch(setTapeWaveID(id))
        navigate(`${ROUTES.TAPE}`);
    };

    if (!cards) {
        return (
        <div className="detailLoader">
            <h2>Загрузка...</h2>
        </div>
        );
    }

    return (
        <div className={`container ${loading && 'containerLoading'}`}>
            <FilterField
                value={curWaveSelected}
                setValue={(value) => dispatch(setCurWaveSelected(value))}
                loading={loading}
                onSubmit={handleSearch}
            />
            
            {loading && <div className="tileErrorText">Загрузка...</div>}
            {!cards.length && !loading && <div className="tileErrorText">Ничего не найдено!</div>}

            <div className="cardsTile">
                {cards.map((item)=> (
                    <WaveCard
                        key={item.id}
                        onClick={() => handleCardClick(item.id)}
                        name={item.name}
                        desc={item.desc}
                        img={item.img}
                        owner={item.owner}
                        toDelete={() => handleCardDelete(item.id)}
                    />
                ))}
            </div>
            <div className = "insertedPagination">
                <Pagination currentPage={curPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
        </div>
    )
}

export default TilePage