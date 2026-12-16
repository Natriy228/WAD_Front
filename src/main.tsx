import React from 'react'
import ReactDOM from 'react-dom/client'
import Waves from './waves.tsx'
import './index.css'

import { store } from "./store.ts";
import { Provider } from "react-redux";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <Waves />
    </Provider>
  </React.StrictMode>,
)
