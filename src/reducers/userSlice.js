import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user_id: "",
  username: "",
  email: "",
  phone: "",
  access_token: "",
  isLoggedIn: false,
  role: "",
};

const initialStateOfAuthInfo = {
  response_type: "code",
  //   client_id: "2baad688-c054-11f0-96b5-022f3517f97b",
  redirect_uri: "http://http://localhost:5173/login",
  state: "xyz",
  //   code_challenge: "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM",
  //   code_challenge_method: "S256",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      const { username, access_token, user_id, email, phone, role } =
        action.payload;
      state.user_id = user_id;
      state.username = username;
      state.email = email;
      state.phone = phone;
      state.access_token = access_token;
      state.isLoggedIn = true;
      state.role = role;
    },
    logoutUser: (state) => {
      state.user_id = "";
      state.username = "";
      state.access_token = "";
      state.email = "";
      state.isLoggedIn = false;
      state.phone = "";
      state.role = "";
    },
  },
});

const authSlice = createSlice({
  name: "auth",
  initialState: initialStateOfAuthInfo,
  reducers: {
    setClientInfo: (authstate, action) => {
      const {
        response_type,
        client_id,
        redirect_uri,
        state,
        // code_challenge,
        // code_challenge_method,
      } = action.payload;
      authstate.response_type = response_type;
      authstate.client_id = client_id;
      authstate.redirect_uri = redirect_uri;
      authstate.state = state;
      //   authstate.code_challenge = code_challenge;
      //   authstate.code_challenge_method = code_challenge_method;
    },
  },
});

export const { loginUser, logoutUser } = userSlice.actions;
export const { setClientInfo } = authSlice.actions;

export const userReducer = userSlice.reducer;
export const authReducer = authSlice.reducer;
