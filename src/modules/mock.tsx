export interface wave {
  id: number;
  name: string;
  desc: string;
  lowWave: number;
  highWave: number;
  img: string;
  video: string;
  likes: number;
  liked: boolean | null;
  owner: boolean | null;
}

export interface wavesResult {
  resultCount: number;
  results: wave[];
}

export const WAVES_MOCK: wavesResult = {
  resultCount: 3,
  results: [
    { id: 3, name: "Видимый свет", desc: "Излучение видимого света", lowWave: 400000, highWave: 750000, img: "/gearsLoading.png", video: "/UVVideo.mp4", likes: 2, liked: false, owner: false },
    { id: 4, name: "УФ", desc: "Ультрафиолетовое излучение", lowWave: 750000, highWave: 1000000, img: "/gearsLoading.png", video: "/UVVideo.mp4", likes: 5, liked: true, owner: false },
    { id: 5, name: "Рентген", desc: "Рентгеновское излучение", lowWave: 1000000, highWave: 50000000, img: "/gearsLoading.png", video: "/UVVideo.mp4", likes: 1, liked: false, owner: false },
  ]
};