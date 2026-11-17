import { type wavesResult } from "./wavesAPI";
import { type likesResult } from "./likesAPI";

export const WAVES_MOCK: wavesResult = {
  resultCount: 6,
  results: [
    { id: 1, status:"OK", name: "Радио", desc: "Излучение диапазона радиоволн", lowWave: 0.00003, highWave: 300, img: "", video: "" },
    { id: 2, status:"OK", name: "ИК", desc: "Инфракрасное излучение", lowWave: 300, highWave: 400000, img: "", video: "" },
    { id: 3, status:"OK", name: "Видимый свет", desc: "Излучение видимого света", lowWave: 400000, highWave: 750000, img: "", video: "" },
    { id: 4, status:"OK", name: "УФ", desc: "Ультрафиолетовое излучение", lowWave: 750000, highWave: 1000000, img: "", video: "" },
    { id: 5, status:"draft", name: "Рентген", desc: "Рентгеновское излучение", lowWave: 1000000, highWave: 50000000, img: "", video: "" },
    { id: 6, status:"del", name: "Короткие волны", desc: "Те, что в высоковольтных проводах", lowWave: 0.00001, highWave: 0.00003, img: "", video: "" }
  ],
};

export const LIKES_MOCK: likesResult = {
  resultCount: 6,
  results: [
      { id: 1, userId: 2, waveId: 1 },
      { id: 2, userId: 2, waveId: 2 },
      { id: 3, userId: 2, waveId: 3 },
      { id: 4, userId: 2, waveId: 4 },
      { id: 5, userId: 2, waveId: 1 },
      { id: 6, userId: 2, waveId: 3 }
    ],
}