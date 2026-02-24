import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationProvider";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { UserDashboard } from "./components/users/UserDashboard";
import { UserProfile } from "./components/users/UserProfile";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { AuthBootstrap } from "./components/auth/AuthBootstrap";
import { ForgotPassword } from "./components/pages/ForgotPassword";
import { ResetPassword } from "./components/pages/ResetPassword";
import { ChangePassword } from "./components/pages/ChangePassword";
import OAuthSuccess from "./components/auth/OAuthSuccess";
import { SetPassWord } from "./components/pages/SetPassword";

function App() {
  return (
    <Router>
      <AuthProvider>
        <AuthBootstrap>
          <NotificationProvider>
            <Routes>
              <Route path="/signin" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/forgot-password" element={<ForgotPassword/>} />
              <Route path="/reset-password" element={<ResetPassword/>} />
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/oauth-success" element={<OAuthSuccess />} />
              <Route path="/set-password" element = {<SetPassWord/>}/>
              
              <Route
                path="/Admindashboard"
                element={
                  <ProtectedRoute role="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </NotificationProvider>
        </AuthBootstrap>
      </AuthProvider>
    </Router>
  );
}

export default App;
