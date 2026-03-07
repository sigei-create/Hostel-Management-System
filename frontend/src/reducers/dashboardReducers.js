import {
  DASHBOARD_SUMMARY_REQUEST,
  DASHBOARD_SUMMARY_SUCCESS,
  DASHBOARD_SUMMARY_FAIL,
  STUDENT_SUMMARY_REQUEST,
  STUDENT_SUMMARY_SUCCESS,
  STUDENT_SUMMARY_FAIL,
} from "../constants/dashboardConstants";

// Admin dashboard reducer
export const dashboardSummaryReducer = (state = { summary: {} }, action) => {
  switch (action.type) {
    case DASHBOARD_SUMMARY_REQUEST:
      return { loading: true };
    case DASHBOARD_SUMMARY_SUCCESS:
      return { loading: false, summary: action.payload };
    case DASHBOARD_SUMMARY_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

// Student dashboard reducer
export const studentSummaryReducer = (state = { summary: {} }, action) => {
  switch (action.type) {
    case STUDENT_SUMMARY_REQUEST:
      return { loading: true };
    case STUDENT_SUMMARY_SUCCESS:
      return { loading: false, summary: action.payload };
    case STUDENT_SUMMARY_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};


