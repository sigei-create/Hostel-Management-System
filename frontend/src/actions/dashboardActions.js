import axios from "axios";
import {
  DASHBOARD_SUMMARY_REQUEST,
  DASHBOARD_SUMMARY_SUCCESS,
  DASHBOARD_SUMMARY_FAIL,
  STUDENT_SUMMARY_REQUEST,
  STUDENT_SUMMARY_SUCCESS,
  STUDENT_SUMMARY_FAIL,
} from "../constants/dashboardConstants";

// Admin dashboard summary
export const getAdminDashboardSummary = () => async (dispatch, getState) => {
  try {
    dispatch({ type: DASHBOARD_SUMMARY_REQUEST });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: { Authorization: `Bearer ${userInfo.token}` },
    };

    const { data } = await axios.get("/api/dashboard/summary", config);

    dispatch({ type: DASHBOARD_SUMMARY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: DASHBOARD_SUMMARY_FAIL,
      payload:
        error.response?.data.message ? error.response.data.message : error.message,
    });
  }
};

// Student dashboard summary
export const getStudentDashboardSummary = () => async (dispatch, getState) => {
  try {
    dispatch({ type: STUDENT_SUMMARY_REQUEST });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: { Authorization: `Bearer ${userInfo.token}` },
    };

    const { data } = await axios.get("/api/dashboard/student-summary", config);

    dispatch({ type: STUDENT_SUMMARY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: STUDENT_SUMMARY_FAIL,
      payload:
        error.response?.data.message ? error.response.data.message : error.message,
    });
  }
};


