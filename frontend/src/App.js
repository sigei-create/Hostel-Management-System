import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import Header from "./components/header";
import Footer from "./components/footer";

// Hostel management screens
import Dashboard from "./screens/Dashboard";          
import StudentsTableView from "./screens/StudentsTableView";
import RoomsTableView from "./screens/RoomsTableView";       
import AddRoomView from "./screens/AddRoomView";             
import AddStudentView from "./screens/AddStudentView";       
import StudentDetailsView from "./screens/StudentDetailsView"; 
import AnalysisView from "./screens/AnalysisView";           
import AttendanceView from "./screens/AttendanceView";       

// Authentication & user management
import LoginView from "./screens/AuthenticationScreens/LoginView";   
import RegisterView from "./screens/AuthenticationScreens/RegisterView";
import ProfileView from "./screens/ProfileView";           
import UserListView from "./screens/UserListView";         
import UserEditView from "./screens/UserEditView";         

// General views
import HomeView from "./screens/HomeView";                 

const App = () => {
  return (
    <Router>
      <Header />
      <main className="py-3">
        <Container>
          <Routes>
            {/* General routes */}
            <Route path="/" element={<HomeView />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/register" element={<RegisterView />} />

            {/* User management */}
            <Route path="/user/:userId/edit" element={<UserEditView />} />
            <Route path="/userList" element={<UserListView />} />
            <Route path="/profile" element={<ProfileView />} />

            {/* Hostel management */}
            <Route path="/students" element={<StudentsTableView />} />
            <Route path="/rooms" element={<RoomsTableView />} />
            <Route path="/addRoom" element={<AddRoomView />} />
            <Route path="/addStudent" element={<AddStudentView />} />
            <Route path="/student/edit/:id" element={<AddStudentView />} />
            <Route path="/student/:id" element={<StudentDetailsView />} />
            <Route path="/analysis" element={<AnalysisView />} />
            <Route path="/attendance" element={<AttendanceView />} />

            {/* Authentication */}
            <Route path="/login" element={<LoginView />} />

            {/* Home variations */}
            <Route path="/search/:keyword" element={<HomeView />} />
            <Route path="/page/:pageNumber" element={<HomeView />} />
            <Route path="/search/:keyword/page/:pageNumber" element={<HomeView />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </Router>
  );
};

export default App;








