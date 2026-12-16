import { type FC, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "react-bootstrap";

import { ROUTES } from "../../Routes";

import { type wave, WAVES_MOCK } from "../../modules/mock";

import { api } from "../../wavesAPI";

import { useSelector } from "react-redux";
import { type RootState } from "../../store.ts"

import "./tapePage.css";

export const TapePage: FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pageData, setWave] = useState<wave>();
  const { isAutentificated } = useSelector((state: RootState) => state.curUser);

  const handleGetData = async (id: number, next: boolean) => {
    try {
      if (!next) {
        const curWave = (await api.api.wavesControllerGetWaveById(id)).data;
        setWave(curWave);
      }
      else {
        const curWave = (await api.api.wavesControllerGetWaveById(id, {next: true})).data;
        setWave(curWave);
      }
    }
    catch (error) {
      const curWave = WAVES_MOCK.results.filter((wave) => (wave.id === id))
      if (curWave.length > 0) {
        setWave(curWave[0]);
      }
      else {
        setWave(undefined);
      }
    }
  };

  const handleLike = async () => {
    if (id) {
      console.log(!pageData?.liked)
      try {
        await api.api.wavesControllerChangeLike(+id, {islike: (!pageData?.liked)})
        handleGetData(+id, false)
      }
      catch (error) {

      }
    }
  }

  const handleNext = () => {
      if (id) navigate(`${ROUTES.TILE}/${+id + 1}`);
  };

  useEffect(() => {
    if (id) handleGetData(+id, false);
  }, [id]);

  if (!pageData) {
    return (
      <div className="wavePage">
        <div className="tapeErrorMessages">
          <div className="tapeErrorText">404</div>
          <div className="tapeErrorText">Такой страницы не существует</div>
        </div>
      </div>
    );
  }

  return (
    <div className="wavePage">
      <div className="waveVideoBox">
        <video className="waveVideo" src={`${import.meta.env.BASE_URL}${pageData.video}`} autoPlay loop muted playsInline />
      </div>
      {!pageData?.liked && <Button className="likeButton" onClick={handleLike} active={isAutentificated}><img src={`${import.meta.env.BASE_URL}/icons/button_notliked.png`} width={64} height={64}></img></Button>}
      {pageData?.liked && <Button className="likeButton" onClick={handleLike} active={isAutentificated}><img src={`${import.meta.env.BASE_URL}/icons/button_liked.png`} width={64} height={64}></img></Button>}
      <span className="likeText">{pageData.likes}</span>
      <Button className="nextButton" onClick={handleNext}><img src={`${import.meta.env.BASE_URL}/icons/button_next.png`} width={64} height={64}></img></Button>
      <span className="diapText">{pageData.lowWave} ГГц - {pageData.highWave} ГГц</span>
      <span className="title">{pageData.name}</span>
      <span className="desc">{pageData.desc}</span>
    </div>
  );
};