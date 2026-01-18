import { Navigate, Outlet, useLocation } from "react-router-dom";

const TeacherRoute = () => {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const userType = localStorage.getItem("user_type");
  const role = localStorage.getItem("role");

  // Faqat o'qituvchiga tegishli ekanini qat'iy tekshiramiz
    const isTeacher = token && userType === "teacher" && role === "TEACHER";
    console.log(isTeacher);

  if (!isTeacher) {
    // Agar o'qituvchi bo'lmasa, login sahifasiga
    return <Navigate to="/teacher/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default TeacherRoute;