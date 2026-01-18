import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/main-layout";
import Home from "../pages/admin/home";
import AdminsPage from "../pages/admin/admins";
import TeachersPage from "../pages/admin/teachers";
import Students from "../pages/admin/students";
import LessonsManagement from "../pages/admin/lesson";
import AdminProfile from "../pages/admin/profile";
import Login from "../pages/admin/login";
import LoginTeacher from "../pages/teacher/login";
import WelcomePage from "../pages/welcome";
import { TeacherLessons } from "../pages/teacher/home";
import { TeacherProfile } from "../pages/teacher/profile";
import { LessonTemplate } from "../pages/teacher/lesson-template";
import AdminRoute from "./admin-router";
import TeacherRoute from "./teacher-router";

const RouteProviderConf = () => {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />

      <Route path="/admin" element={<AdminRoute />}>
        <Route element={<MainLayout role="admin" />}>
          <Route path="dashboard" element={<Home />} />
          <Route path="admins" element={<AdminsPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="students" element={<Students />} />
          <Route path="lessons" element={<LessonsManagement />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Route>

      <Route path="/teacher" element={<TeacherRoute />}>
        <Route element={<MainLayout role="teacher" />}>
          <Route path="lessons" element={<TeacherLessons />} />
          <Route path="profile" element={<TeacherProfile />} />
          <Route path="lesson-template" element={<LessonTemplate />} />
        </Route>
      </Route>

      <Route path="/admin/login" element={<Login />} />
      <Route path="/teacher/login" element={<LoginTeacher />} />
      <Route
        path="/auth/teacher/register/step2/:teacherId"
        element={<LoginTeacher />}
      />
    </Routes>
  );
};

export default RouteProviderConf;
