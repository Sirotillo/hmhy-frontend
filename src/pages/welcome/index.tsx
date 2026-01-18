import { Send, GraduationCap, ArrowRight, UserCircle } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { useNavigate } from "react-router-dom";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F9FAFB] p-6 font-sans">
      <Card className="w-full max-w-xl border border-gray-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-10 sm:p-16 text-center">
        <div className="flex justify-center mb-10">
          <div className="relative">
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
              <GraduationCap
                className="w-16 h-16 text-gray-800"
                strokeWidth={1.2}
              />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Xush kelibsiz!
          </h1>
          <p className="text-gray-500 text-lg max-w-70 mx-auto leading-relaxed">
            O'quv jarayonini biz bilan yanada samaraliroq boshlang.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            size="lg"
            className="h-15 px-8 text-base font-semibold bg-gray-900 text-white hover:bg-black rounded-2xl transition-all duration-300 shadow-lg shadow-gray-200"
            onClick={() => window.open("https://t.me/HMHYY_bot", "_blank")}
          >
            <Send className="w-4 h-4 mr-3" />
            Telegram Botga o‘tish
          </Button>

          <Button
            variant="ghost"
            size="lg"
            className="h-15 px-8 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-2xl transition-all"
            onClick={() => navigate("/teacher/login")}
          >
            <UserCircle className="w-4 h-4 mr-3 text-gray-400" />
            O‘qituvchi bo‘limi
            <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </Button>
        </div>

        <div className="mt-14 pt-8 border-t border-gray-50">
          <p className="text-[10px] text-gray-400 tracking-[0.2em] font-bold uppercase">
            E-Learning Platform • v2.0
          </p>
        </div>
      </Card>
    </div>
  );
};

export default WelcomePage;
