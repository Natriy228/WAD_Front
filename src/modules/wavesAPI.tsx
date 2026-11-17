import { WAVES_MOCK } from "./mock";

export interface wave {
  id: number;
  status: string;
  name: string;
  desc: string;
  lowWave: number;
  highWave: number;
  img: string;
  video: string;
}

export interface wavesResult {
  resultCount: number;
  results: wave[];
}

export const getAllWaves = async (): Promise<wavesResult> => {
  const filtered = WAVES_MOCK.results.filter((wave) => (wave.status == "OK"));
  return {
    resultCount: filtered.length,
    results: filtered
  }
};

export const getWaveByFreq = async (freq: number): Promise<wavesResult> => {
  const filtered = WAVES_MOCK.results.filter((wave) => (wave.lowWave <= freq && wave.highWave > freq && wave.status == "OK"));
  return {
    resultCount: filtered.length,
    results: filtered
  }
};

export const getWaveById = async (id: number): Promise<wave> => {
  return WAVES_MOCK.results.filter((wave) => (wave.id == id))[0]
};