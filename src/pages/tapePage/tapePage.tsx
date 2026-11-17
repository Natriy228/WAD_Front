import { type FC, useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { Button, Spinner } from "react-bootstrap";

import { type wave, getWaveById } from "../../modules/wavesAPI";
import { getLikesByWaveId } from "../../modules/likesAPI";
import { ROUTES } from "../../Routes";
import { type WavesOutletContext } from "../../wavesLayout";

import "./tapePage.css";

export const TapePage: FC = () => {
  const [pageData, setPageData] = useState<wave>();
  const [likes, setLikes] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();
  const { cards } = useOutletContext<WavesOutletContext>();

  useEffect(() => {
    if (!id) return;

    const fromList = cards.find((item) => String(item.id) === id);
    if (fromList) {
      setPageData(fromList);
      let likes = 0;
      getLikesByWaveId(fromList.id).then((response) => {
        likes = response.results.length;
      });
      setLikes(likes);
      return;
    }

    getWaveById(+id).then((response) => {
      setPageData(response);
      let likes = 0;
      getLikesByWaveId(response.id).then((response) => {
        likes = response.results.length;
      });
      setLikes(likes);
    });
  }, [id, cards]);

  const handleNext = () => {
    if (!id || !cards.length) return;
    const currentIndex = cards.findIndex(
      (item) => String(item.id) === id
    );
    const nextItem = cards[currentIndex + 1];
    if (nextItem) {
      navigate(`${ROUTES.TILE}/${nextItem.id}`);
    }
  };

  if (!pageData) {
    return (
      <div className="detailLoader">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div className="wavePage">
      <div className="waveVideoBox">
        <video className="waveVideo" src={"/UVVideo.mp4"} autoPlay loop muted playsInline />
      </div>
      <Button className="likeButton"><img src="/icons/button_notliked.png" width={64} height={64}></img></Button>
      <span className="likeText">{likes}</span>
      <Button className="nextButton" onClick={handleNext}><img src="/icons/button_next.png" width={64} height={64}></img></Button>
      <span className="diapText">{pageData.lowWave} ГГц - {pageData.highWave} ГГц</span>
      <span className="title">{pageData.name}</span>
      <span className="desc">{pageData.desc}</span>
    </div>
  );
};