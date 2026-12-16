import { type FC, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../Routes"

export const RedirectPage: FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(ROUTES.TILE);
  }, []);

  return (
    <div>Загрузка...</div>
  );
};