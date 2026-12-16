import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

import { WAVES_MOCK, type wave } from "../modules/mock";

import { api } from "../wavesAPI";

interface WavesState {
  //filter
  curWaveSelected: number;
  //crrent fetched cards
  cards: wave[];
  curPage: number;
  totalPages: number;
  //draft
  cardDraft: wave | null;
  loadedImg: File | null;
  loadedVideo: File | null;
  //tape features
  curTapeWaveID: number;
  curTapeWave: wave | null;
  //loading trigger
  loading: boolean;
}

const vInitialState: WavesState = {
  curWaveSelected: 0,
  cards: [],
  cardDraft: null,
  loadedImg: null,
  loadedVideo: null,
  curTapeWaveID: 1,
  curTapeWave: null,
  loading: false,
  curPage: 1,
  totalPages: 1
};

export const getCardsList = createAsyncThunk(
  'waveCards/getCardsList',
  async (_, { getState, rejectWithValue }) => {
    const { curCards }: any = getState();
    try {
      let response = await api.api.wavesControllerGetAllWaves({limit: 10, offset: (curCards.curPage - 1) * 10});
      if (curCards.curWaveSelected && curCards.curWaveSelected !== 0) {
        response = (await api.api.wavesControllerGetAllWaves({reqFreq: curCards.curWaveSelected, limit: 10, offset: (curCards.curPage - 1) * 10}));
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

export const getWave = createAsyncThunk(
  'waveCards/getWave',
  async (next: boolean, { getState, rejectWithValue }) => {
    const { curCards }: any = getState();
    try {
      if (next) {
        const response = await api.api.wavesControllerGetWaveById(curCards.curTapeWaveID, {next: next});
        return response.data;
      }
      else {
        const response = await api.api.wavesControllerGetWaveById(curCards.curTapeWaveID);
        return response.data;
      }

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
          }
          if (action.payload.VID === 1 && state.cardDraft) {
            state.cardDraft.desc = action.payload.str
          }
          if (action.payload.VID === 2 && state.cardDraft) {
            if (action.payload.str === "") state.cardDraft.lowWave = 0
            else state.cardDraft.lowWave = Number(action.payload.str as string)
          }
          if (action.payload.VID === 3 && state.cardDraft) {
            if (action.payload.str === "") state.cardDraft.highWave = 0
            state.cardDraft.highWave = Number(action.payload.str as string)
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
        },
        setCurrentPage(state, action) {
          state.curPage = action.payload
        },
        setTapeWaveID(state, action) {
          state.curTapeWaveID = action.payload
        }
    },
    extraReducers: (builder) => {
    builder
      .addCase(getCardsList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCardsList.fulfilled, (state, action) => {
        state.loading = false;
        state.cards = action.payload.waves;
        state.curTapeWaveID = state.cards[0].id
        state.totalPages = Math.floor(action.payload.total / 10);
      })
      .addCase(getCardsList.rejected, (state) => {
        state.loading = false;
        state.curPage = 1
        state.totalPages = 1
        if (state.curWaveSelected === 0) {
          state.cards = WAVES_MOCK.results;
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
      .addCase(getWave.fulfilled, (state, action) => {
        state.curTapeWave = action.payload
        state.curTapeWaveID = state.curTapeWave.id
      })
      .addCase(getWave.rejected, (state) => {
        state.curTapeWave = null;
      })
    }
})

export const { setCurWaveSelected, setCurDraft, setDraftValue, setImage, setVideo, setCurrentPage, setTapeWaveID } = wavesSlice.actions
export default wavesSlice.reducer