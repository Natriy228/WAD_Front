import { type FC, useEffect } from "react";
import { Button } from "react-bootstrap";

import { api } from "../../wavesAPI";

import { useSelector, useDispatch } from "react-redux";
import { type RootState, type AppDispatch } from "../../store.ts"

import "./tapePage.css";
import { getWave } from "../../slices/wavesSlice.ts";

export const TapePage: FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { isAutentificated } = useSelector((state: RootState) => state.curUser);
  const { curTapeWave } = useSelector((state: RootState) => state.curCards);

  const handleLike = async () => {
    if (curTapeWave?.id) {
      try {
        await api.api.wavesControllerChangeLike(curTapeWave.id, {islike: (!curTapeWave?.liked)})
      }
      catch (error) {

      }
    }
  }

  const handleNext = () => {
      dispatch(getWave(true))
  };

  useEffect(() => {
    dispatch(getWave(false))
  }, []);

  if (!curTapeWave) {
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
        {curTapeWave.video !== "" && <video className="waveVideo" src={curTapeWave.video} autoPlay loop muted playsInline />}
        {curTapeWave.video === "" && <video className="waveVideo" src={"/UVVideo.mp4"} autoPlay loop muted playsInline />}
      </div>
      {!curTapeWave?.liked && <Button className="likeButton" onClick={handleLike} active={isAutentificated}><img src="/icons/button_notliked.png" width={64} height={64}></img></Button>}
      {curTapeWave?.liked && <Button className="likeButton" onClick={handleLike} active={isAutentificated}><img src="/icons/button_liked.png" width={64} height={64}></img></Button>}
      <span className="likeText">{curTapeWave.likes}</span>
      <Button className="nextButton" onClick={handleNext}><img src="/icons/button_next.png" width={64} height={64}></img></Button>
      <span className="diapText">{curTapeWave.lowWave} ГГц - {curTapeWave.highWave} ГГц</span>
      <span className="title">{curTapeWave.name}</span>
      <span className="desc">{curTapeWave.desc}</span>
    </div>
  );
};