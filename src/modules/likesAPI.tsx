import { LIKES_MOCK } from "./mock";

export interface like {
  id: number;
  userId: number;
  waveId: number;
}

export interface likesResult {
  resultCount: number;
  results: like[];
}

export const getLikesByWaveId = async (id: number): Promise<likesResult> => {
    const fLikes = LIKES_MOCK.results.filter((like) => (like.waveId === id));
    return {
        resultCount: fLikes.length,
        results: fLikes
    }
};