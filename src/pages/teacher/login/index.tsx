import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  CheckCircle2,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  RefreshCcw,
} from "lucide-react";
import { useMutationHandler } from "../../../hooks/useMutation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";

const LoginTeacher = () => {
  const { teacherId: urlId } = useParams();
  const navigate = useNavigate();
  const mutation = useMutationHandler();
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(urlId ? 2 : 1);
  const [teacherId, setTeacherId] = useState(urlId || "");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(120);

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({
    phone: "",
    password: "",
    confirm: "",
  });

  useEffect(() => {
    if (urlId) {
      setTeacherId(urlId);
      setStep(2);
    }
  }, [urlId]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (step === 3 && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step, timer]);

  useEffect(() => {
    const token = searchParams.get("token");
    const role = searchParams.get("role");
    const fullName = searchParams.get("fullName");

    if (token && role === "TEACHER") {
      localStorage.clear();
      localStorage.setItem("token", token);
      localStorage.setItem("role", "TEACHER");
      localStorage.setItem("user_type", "teacher");
      if (fullName) {
        localStorage.setItem("fullName", decodeURIComponent(fullName));
      }

      toast.success("Google orqali kirdingiz!");
      navigate("/teacher/lessons");
    }
  }, [searchParams, navigate]);

  const timeLeft = useMemo(() => {
    const m = Math.floor(timer / 60);
    const s = timer % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }, [timer]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.clear();

    mutation.mutate({
      url: "auth/teacher/sign-in",
      values: loginData,
      onSuccess: (res: any) => {
        const responseData = res.data || res;

        if (responseData?.accessToken) {
          localStorage.setItem("token", responseData.accessToken);
          localStorage.setItem("role", "TEACHER");
          localStorage.setItem("user_type", "teacher");
          localStorage.setItem(
            "fullName",
            responseData.fullName || "O'qituvchi",
          );

          toast.success("Xush kelibsiz!");
          setTimeout(() => navigate("/teacher/lessons"), 100);
        }
      },
    });
  };

  const handleStep2 = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (regData.phone.length < 9)
      return toast.error("Telefon raqami noto'g'ri");
    if (regData.password.length < 6)
      return toast.error("Parol kamida 6 ta belgi");
    if (regData.password !== regData.confirm)
      return toast.error("Parollar mos emas");

    mutation.mutate({
      url: `auth/teacher/register/step2/${teacherId}`,
      values: { phone: regData.phone, password: regData.password },
      onSuccess: () => {
        setStep(3);
        setTimer(120);
        toast.success("Tasdiqlash kodi yuborildi");
      },
    });
  };

  const handleStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({
      url: `auth/teacher/register/step3`,
      values: { teacherId, otpCode: otp },
      onSuccess: (res: any) => {
        const responseData = res.data || res;
        const token = responseData.accessToken;
        const name = responseData.fullName || responseData.data?.fullName;

        localStorage.setItem("role", "TEACHER");
        localStorage.setItem("user_type", "teacher");
        if (token) localStorage.setItem("token", token);
        if (name) localStorage.setItem("fullName", name);

        toast.success("Profil faollashtirildi!");
        navigate("/teacher/lessons");
      },
    });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f8fafc] p-4 font-sans">
      <Card className="w-full max-w-105 shadow-2xl border-none overflow-hidden bg-white">
        <div className="h-2 bg-primary w-full" />
        <CardHeader className="space-y-1 pt-8">
          <CardTitle className="text-3xl font-extrabold tracking-tight text-center">
            {step === 1 && "Kirish"}
            {step === 2 && "Ro'yxatdan o'tish"}
            {step === 3 && "Tasdiqlash"}
          </CardTitle>
          <CardDescription className="text-center text-base px-2">
            {step === 1 && "Tizimga kirish uchun ma'lumotlarni kiriting"}
            {step === 2 && "Telefon raqami va parol o'rnating"}
            {step === 3 && "Emailga yuborilgan kodni kiriting"}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-8 pt-2">
          {step === 1 && (
            <div className="space-y-5">
              <Button
                variant="outline"
                className="w-full h-12 border-2 hover:bg-slate-50 font-semibold flex gap-3"
                onClick={() =>
                  (window.location.href = `${import.meta.env.VITE_BASE_URL}/auth/teacher/google`)
                }
              >
                <img
                  src="https://www.svgrepo.com/show/355037/google.svg"
                  className="w-5 h-5"
                  alt="G"
                />
                Google orqali davom etish
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-slate-400 font-medium">
                    Yoki email bilan
                  </span>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-700">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      className="pl-10 h-11 bg-slate-50/50"
                      type="email"
                      placeholder="example@gmail.com"
                      required
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-slate-700">
                    Parol
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      className="pl-10 h-11 bg-slate-50/50"
                      type="password"
                      placeholder="••••••••"
                      required
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 text-lg font-bold"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Yuklanmoqda..." : "Tizimga kirish"}
                </Button>
              </form>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Telefon raqam
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                  <Input
                    className="pl-10 h-11 bg-slate-50/50"
                    placeholder="+998"
                    required
                    onChange={(e) =>
                      setRegData({ ...regData, phone: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Yangi parol
                </Label>
                <Input
                  className="h-11 bg-slate-50/50"
                  type="password"
                  placeholder="Kamida 6 belgi"
                  required
                  onChange={(e) =>
                    setRegData({ ...regData, password: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">
                  Parolni tasdiqlash
                </Label>
                <Input
                  className="h-11 bg-slate-50/50"
                  type="password"
                  placeholder="Qayta kiriting"
                  required
                  onChange={(e) =>
                    setRegData({ ...regData, confirm: e.target.value })
                  }
                />
              </div>
              <Button
                type="submit"
                className="w-full h-11 text-lg font-bold mt-4"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Yuborilmoqda..." : "Kodni olish"}{" "}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleStep3} className="space-y-6">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div
                  className={`text-4xl font-mono font-black ${timer < 30 ? "text-red-500 animate-pulse" : "text-primary"}`}
                >
                  {timeLeft}
                </div>
                <p className="text-sm text-center text-slate-500">
                  Emailingizga yuborilgan kodni kiriting.
                </p>
              </div>
              <div className="space-y-4">
                <Input
                  maxLength={6}
                  className="text-center text-3xl font-bold tracking-[0.5em] h-16 bg-slate-50"
                  placeholder="000000"
                  disabled={timer === 0}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                />
                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold"
                  disabled={otp.length < 6 || mutation.isPending || timer === 0}
                >
                  {mutation.isPending ? "Tekshirilmoqda..." : "Tasdiqlash"}{" "}
                  <CheckCircle2 className="ml-2 w-5 h-5" />
                </Button>
                {timer === 0 && (
                  <Button
                    variant="ghost"
                    type="button"
                    className="w-full text-primary font-semibold"
                    onClick={() => handleStep2()}
                  >
                    <RefreshCcw className="mr-2 w-4 h-4" /> Kodni qayta yuborish
                  </Button>
                )}
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginTeacher;
