import { type FC, useEffect } from "react";
import { Outlet } from "react-router-dom";

import { TabBar } from "./components/tabBar/tabBar";

import "./wavesLayout.css";

export const WavesLayout: FC = () => {

  useEffect(() => {

  }, [])

  return (
    <div className="mainFrame">
      <main className="mainContainer">
        <Outlet />
      </main>
      <TabBar />
    </div>
  );
};