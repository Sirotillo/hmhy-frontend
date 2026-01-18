import {
  BookOpen,
  DollarSign,
  GraduationCap,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TeacherCard } from "./components/TeacherCard";
import { StudentCard } from "./components/StudentCard";
import { LessonCard } from "./components/LessonCard";
import { StatCard } from "./components/StatCard";
import { StudentDetailCard } from "./components/StudentDetailCard";
import { TeacherDetailCard } from "./components/TeacherDetailCard";
import { PaymentDetailCard } from "./components/PaymentDetailCard";

const Home = () => {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem("fullName");
    if (storedName) {
      setUserName(storedName);
    }
  }, []);
  return (
    <div>
      <div className="w-full rounded-2xl p-8 mb-8 bg-linear-to-r from-[#009292] via-[#007ba7] to-[#0055ff] shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
            Xush kelibsiz, {userName}!
          </h2>

          <p className="text-blue-50/90 text-lg font-medium tracking-wide">
            Bugungi platformangiz statistikasi
          </p>
        </div>

        <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        <TeacherCard />
        <StudentCard />
        <LessonCard />
        <StatCard
          title="Daromad"
          count={0}
          subText="Jami tushgan mablag'lar"
          icon={DollarSign}
          color="yellow"
          isLoading={false}
          onClick={() => navigate("/app/admin/payments")}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
        <StudentDetailCard />
        <TeacherDetailCard />
        <PaymentDetailCard />
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mt-7">
        <h2 className="font-semibold mb-4">Tezkor harakatlar</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            onClick={() => navigate("/admin/teachers")}
            className="bg-blue-50 rounded-2xl p-6 flex flex-col items-center gap-2 hover:bg-blue-100"
          >
            <Users className="w-6 h-6 text-blue-600" />
            <span className="font-medium">Ustozlar</span>
          </button>

          <button
            onClick={() => navigate("/admin/students")}
            className="bg-green-50 rounded-2xl p-6 flex flex-col items-center gap-2 hover:bg-green-100"
          >
            <GraduationCap className="w-6 h-6 text-green-600" />
            <span className="font-medium">Talabalar</span>
          </button>

          <button
            onClick={() => navigate("/admin/lessons")}
            className="bg-purple-50 rounded-2xl p-6 flex flex-col items-center gap-2 hover:bg-purple-100"
          >
            <BookOpen className="w-6 h-6 text-purple-600" />
            <span className="font-medium">Darslar</span>
          </button>

          <button
            onClick={() => navigate("/admin/payments")}
            className="bg-yellow-50 rounded-2xl p-6 flex flex-col items-center gap-2 hover:bg-yellow-100"
          >
            <DollarSign className="w-6 h-6 text-yellow-600" />
            <span className="font-medium">To‘lovlar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
