import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../Routes";

import { type wave } from "../../modules/wavesAPI";

import "./tabBar.css";

interface Props {
  cards: wave[];
}

export const TabBar: FC<Props> = ({ cards }) => {
  const navigate = useNavigate();

  const goToTile = () => navigate(ROUTES.TILE);

  const goToTape = () => {
    const firstId = cards[0]?.id;
    if (firstId) {
      navigate(`${ROUTES.TILE}/${firstId}`);
    }
  };

  return (
    <nav className="tabBar">
      <button type="button" className="tabBarItem" onClick={goToTape}><img src="/icons/button_tape.png" width={40} height={40}></img></button>
      <button type="button" className="tabBarItem"><img src="/icons/button_add.png" width={40} height={40}></img></button>
      <button type="button" className="tabBarItem" onClick={goToTile}><img src="/icons/button_tiles.png" width={40} height={40}></img></button>
      <button type="button" className="tabBarItem"><img src="/icons/button_add.png" width={40} height={40}></img></button>
    </nav>
  );
};