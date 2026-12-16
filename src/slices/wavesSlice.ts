import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

import { WAVES_MOCK, type wave } from "../modules/mock";

import { api } from "../wavesAPI";

interface WavesState {
  curWaveSelected: number;
  cards: wave[];
  cardDraft: wave | null;
  loadedImg: File | null;
  loadedVideo: File | null;
  FID: number;
  loading: boolean;
}

const vInitialState: WavesState = {
  curWaveSelected: 0,
  cards: [],
  cardDraft: null,
  loadedImg: null,
  loadedVideo: null,
  FID: 1,
  loading: false,
};

export const getCardsList = createAsyncThunk(
  'waveCards/getCardsList',
  async (_, { getState, rejectWithValue }) => {
    const { curCards }: any = getState();
    try {
      let response = await api.api.wavesControllerGetAllWaves();
      if (curCards.curWaveSelected && curCards.curWaveSelected !== 0) {
        response = (await api.api.wavesControllerGetAllWaves({reqFreq: curCards.curWaveSelected}));
      }
      return response.data;
    }
    catch (error) {
      return rejectWithValue('Ошибка при загрузке данных');
    }
  }
);

export const getDraft = createAsyncThunk(
  'waveCards/getDraft',
  async (_, { rejectWithValue }) => {
    try {
      let response = await api.api.wavesControllerGetDraft();
      return response.data;
    }
    catch (error) {
      return rejectWithValue('Ошибка при загрузке данных');
    }
  }
);

const wavesSlice = createSlice({
    name: "waveCards",
    initialState: vInitialState,
    reducers: {
        setCurWaveSelected(state, action) {
          state.curWaveSelected = action.payload;
        },
        setCurDraft(state, action) {
          state.cardDraft = action.payload;
        },
        setDraftValue(state, action) {
          if (action.payload.VID === 0 && state.cardDraft) {
            state.cardDraft.name = action.payload.str
            console.log("name changed")
          }
          if (action.payload.VID === 1 && state.cardDraft) {
            state.cardDraft.desc = action.payload.str
            console.log("desc changed")
          }
          if (action.payload.VID === 2 && state.cardDraft) {
            if (action.payload.str === "") state.cardDraft.lowWave = 0
            else state.cardDraft.lowWave = Number(action.payload.str as string)
            console.log("LW changed")
          }
          if (action.payload.VID === 3 && state.cardDraft) {
            if (action.payload.str === "") state.cardDraft.highWave = 0
            state.cardDraft.highWave = Number(action.payload.str as string)
            console.log("HW changed")
          }
        },
        setImage(state, action) {
          state.loadedImg = (action.payload as FileList)[0]
          console.log("image changed")
          console.log(state.loadedImg.size)
        },
        setVideo(state, action) {
          state.loadedVideo = (action.payload as FileList)[0]
          console.log("video changed")
          console.log(state.loadedVideo.size)
        }
    },
    extraReducers: (builder) => {
    builder
      .addCase(getCardsList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCardsList.fulfilled, (state, action) => {
        state.loading = false;
        state.cards = action.payload;
        if (state.cards.length > 0) state.FID = state.cards[0].id
      })
      .addCase(getCardsList.rejected, (state) => {
        state.loading = false;
        if (state.curWaveSelected === 0) {
          state.cards = WAVES_MOCK.results;
          if (state.cards.length > 0) state.FID = state.cards[0].id
        }
        else {
          state.cards = WAVES_MOCK.results.filter((item) => (item.highWave >= state.curWaveSelected && item.lowWave < state.curWaveSelected));
        }
      })
      .addCase(getDraft.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDraft.fulfilled, (state, action) => {
        state.cardDraft = action.payload
      })
      .addCase(getDraft.rejected, (state) => {
        state.cardDraft = {id: 0, name: "", desc: "", lowWave: 0, highWave: 0, img: "", video: "", likes: 0, liked: null, owner: null}
      })
    }
})

export const { setCurWaveSelected, setCurDraft, setDraftValue, setImage, setVideo } = wavesSlice.actions
export default wavesSlice.reducer