import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";

import {
  userLoginReducer,
  userRegisterReducer,
  userDetailsReducer,
  userUpdateProfileReducer,
  userListReducer,
  userDeleteReducer,
  userUpdateReducer,
} from "./reducers/userReducers";

import {
  dashboardSummaryReducer,
  studentSummaryReducer,
} from "./reducers/dashboardReducers";

import { roomListReducer } from "./reducers/roomReducers";

import {
  studentListReducer,
  studentAddReducer,
  studentDetailsReducer,
  studentUpdateReducer,
  studentDeleteReducer,
  getStudentsByRoomNoReducer,
} from "./reducers/studentReducers";

// Combine all reducers
const reducer = combineReducers({
  // User reducers
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  userDetails: userDetailsReducer,
  userUpdateProfile: userUpdateProfileReducer,
  userList: userListReducer,
  userDelete: userDeleteReducer,
  userUpdate: userUpdateReducer,

  // Dashboard reducers
  dashboardSummary: dashboardSummaryReducer,   // Admin dashboard
  studentSummary: studentSummaryReducer,       // Student dashboard

  // Room reducers
  roomList: roomListReducer,

  // Student reducers
  studentList: studentListReducer,
  studentAdd: studentAddReducer,
  studentDetails: studentDetailsReducer,
  studentUpdate: studentUpdateReducer,
  studentDelete: studentDeleteReducer,
  studentsByRoomNo: getStudentsByRoomNoReducer,
});

// Load user info from localStorage
const userInfoFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

const initialState = {
  userLogin: { userInfo: userInfoFromStorage },
};

const middleware = [thunk];

const store = createStore(
  reducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;







