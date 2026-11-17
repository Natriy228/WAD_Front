import { type FC, useState } from "react";
import { Outlet } from "react-router-dom";

import { type wave } from "./modules/wavesAPI";
import { TabBar } from "./components/tabBar/tabBar";

import { WAVES_MOCK } from "./modules/mock";

import "./wavesLayout.css";

export interface WavesOutletContext {
  cards: wave[];
  setCards: (cards: wave[]) => void;
}

export const WavesLayout: FC = () => {
  const [cards, setCards] = useState<wave[]>(WAVES_MOCK.results);

  return (
    <div className="mainFrame">
      <main className="mainContainer">
        <Outlet context={{ cards, setCards }} />
      </main>
      <TabBar cards={cards} />
    </div>
  );
};