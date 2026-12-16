import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../Routes";
import { Button } from 'react-bootstrap'

import "./tabBar.css";

import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../store.ts"
import { logout } from "../../slices/usersSlice.ts";
import { setTapeWaveID } from "../../slices/wavesSlice.ts";

export const TabBar: FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>()
  const { isAutentificated } = useSelector((state: RootState) => state.curUser);

  const goToTile = () => navigate(ROUTES.TILE)

  const goToTape = () => {
    dispatch(setTapeWaveID(1))
    navigate(`${ROUTES.TAPE}`)
  };

  const goToAuth = () => {
    navigate(`${ROUTES.AUTH}`)
  }

  const goToDraft = () => {
    navigate(`${ROUTES.DRAFT}`)
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate(ROUTES.TILE)
  }

  return (
    <nav className="tabBar">
      <button type="button" className="tabBarItem" onClick={goToTape}><img src="/icons/button_tape.png" width={40} height={40}></img></button>
      {isAutentificated && <Button className="tabBarItem" onClick={goToDraft}><img src="/icons/button_add.png" width={40} height={40}></img></Button>}
      {!isAutentificated && <Button className="inactiveTabBarItem"><img src="/icons/button_add.png" width={40} height={40}></img></Button>}
      <button type="button" className="tabBarItem" onClick={goToTile}><img src="/icons/button_tiles.png" width={40} height={40}></img></button>
      {isAutentificated && <button type="button" className="tabBarItem" onClick={handleLogout}><img src="/icons/nouser.png" width={40} height={40}></img></button>}
      {!isAutentificated && <button type="button" className="tabBarItem" onClick={goToAuth}><img src="/icons/user.png" width={40} height={40}></img></button>}
    </nav>
  );
};