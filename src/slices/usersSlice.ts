import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

import { api } from "../wavesAPI";

interface UsersState {
  isAutentificated: boolean;
  authError: boolean;
  curName: string;
  curPass: string;
}

const vInitialState: UsersState = {
  isAutentificated: false,
  authError: false,
  curName: "",
  curPass: ""
};

export const login = createAsyncThunk(
  'users/login',
  async (_, { getState, rejectWithValue }) => {
    const { curUser }: any = getState();
    try {
      await api.api.usersControllerLogin({nickName: curUser.curName, password: curUser.curPass})
    }
    catch (error) {
        return rejectWithValue('Неверные логин или пароль');
    }
  }
);

export const logout = createAsyncThunk(
  'users/logout',
  async (_, { rejectWithValue }) => {
    try {
      await api.api.usersControllerLogout()
    }
    catch (error) {
      return rejectWithValue('Ошибка');
    }
  }
);

const usersSlice = createSlice({
    name: "users",
    initialState: vInitialState,
    reducers: {
        setLogin(state, action) {
            state.curName = action.payload;
        },
        setPass(state, action) {
            state.curPass = action.payload;
        },
        restart(state) {
            state.curName = "";
            state.curPass = "";
        }
    },
    extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state) => {
        state.authError = false;
        state.isAutentificated = true;
        state.curPass = "";
      })
      .addCase(login.rejected, (state) => {
        state.authError = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.curName = ""
        state.curPass = ""
        state.isAutentificated = false
        state.authError = false
      })
    }
})

export const { setLogin, setPass, restart } = usersSlice.actions
export default usersSlice.reducer