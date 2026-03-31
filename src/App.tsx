/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  GraduationCap,
  LogIn,
  UserPlus,
  AlertCircle,
  CheckCircle2,
  Clock,
  ChevronRight,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import TeacherDashboard from "./components/TeacherDashboard";
import { Onboarding } from "./components/Onboarding";
import { ScreenState, OnboardingData } from "./types";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { cn } from "./lib/utils";

export default function App() {
  const [screen, setScreen] = useState<ScreenState>("DASHBOARD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    fullName: "",
    phone: "",
    country: "",
    levels: [],
    levelDetails: {},
    cv: null,
    introVideoUrl: "",
  });
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [verificationCode, setVerificationCode] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [resetPhone, setResetPhone] = useState("");

  // Login State
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handlePerformLogin = () => {
    if (!loginPhone.trim() || !loginPassword.trim()) {
      setError("يرجى إدخال رقم الموبايل وكلمة المرور");
      return;
    }
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      setScreen("DASHBOARD");
    }, 1500);
  };

  const handleLogout = () => {
    setScreen("WELCOME");
  };

  if (screen === "DASHBOARD") {
    return <TeacherDashboard onLogout={handleLogout} />;
  }

  return (
    <div
      className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden"
      dir="rtl"
    >
      {/* Left Side: Illustration */}
      <div className="hidden md:block md:w-1/2 relative h-screen">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
          alt="Learning Illustration"
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />

        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        <div className="absolute inset-0 flex flex-col justify-end p-16 text-white pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-6xl font-black mb-6 leading-tight drop-shadow-lg">
              تميز في تعليمك،
              <br />
              واترك أثرك.
            </h2>
            <p className="text-2xl opacity-90 max-w-lg font-bold">
              انضم إلى أكبر منصة تعليمية في الوطن العربي وشارك خبراتك مع آلاف
              الطلاب.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Side: Auth Card */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center p-6 md:p-12">
        <motion.div
          layout
          className="w-full max-w-[540px] bg-card border-[1.5px] border-border rounded-3xl shadow-brutal overflow-hidden"
        >
          <div className="p-8 md:p-14">
            <AnimatePresence mode="wait">
              {/* Screen: Welcome */}
              {screen === "WELCOME" && (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div className="text-center space-y-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-primary border-[1.5px] border-border shadow-brutal rounded-2xl mb-2 mx-auto">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h1 className="text-4xl font-black mb-2">منصة تميز</h1>
                      <p className="text-muted-foreground text-lg font-medium">
                        ابدأ رحلتك التعليمية معانا النهارده
                      </p>
                    </div>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="bg-destructive/10 border-[1.5px] border-destructive text-destructive p-4 rounded-xl flex items-center gap-3 font-bold text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </motion.div>
                  )}

                  <div className="space-y-4">
                    <Button
                      size="lg"
                      className="w-full h-14 text-lg font-black"
                      onClick={() => setScreen("LOGIN")}
                    >
                      <LogIn className="w-6 h-6 ms-2" />
                      دخول المعلمين
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full h-14 text-lg font-black"
                      onClick={() => {
                        setScreen("ONBOARDING");
                        setOnboardingStep(1);
                      }}
                    >
                      <UserPlus className="w-6 h-6 ms-2" />
                      تقديم طلب انضمام
                    </Button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-card px-4 text-sm text-muted-foreground">
                        أو
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full h-12 text-base font-medium gap-3"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />

                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />

                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                      />

                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    المتابعة مع Google
                  </Button>
                </motion.div>
              )}

              {/* Screen: Login */}
              {screen === "LOGIN" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <button
                      onClick={() => setScreen("WELCOME")}
                      className="flex items-center gap-1 text-muted-foreground hover:text-foreground font-medium transition-colors mb-4 text-sm"
                    >
                      <ChevronRight className="w-4 h-4" />
                      العودة
                    </button>
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-xl mb-3">
                      <LogIn className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl font-black">تسجيل الدخول</h2>
                    <p className="text-muted-foreground">
                      مرحباً بك مجدداً في منصة تميز
                    </p>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="bg-destructive/10 border border-destructive/30 text-destructive p-4 rounded-xl flex items-center gap-3 font-medium text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </motion.div>
                  )}

                  <div className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="loginPhone">رقم الموبايل</Label>
                      <Input
                        id="loginPhone"
                        placeholder="01xxxxxxxxx"
                        type="tel"
                        dir="ltr"
                        className="h-12 text-base"
                        value={loginPhone}
                        onChange={(e) => {
                          setLoginPhone(e.target.value);
                          if (error) setError(null);
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            setScreen("FORGOT_PASSWORD");
                            setError(null);
                          }}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          نسيت كلمة المرور؟
                        </button>
                        <Label htmlFor="loginPassword">كلمة المرور</Label>
                      </div>
                      <div className="relative">
                        <Input
                          id="loginPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          dir="ltr"
                          className="h-12 text-base pl-10"
                          value={loginPassword}
                          onChange={(e) => {
                            setLoginPassword(e.target.value);
                            if (error) setError(null);
                          }}
                          onKeyDown={(e) =>
                            e.key === "Enter" && handlePerformLogin()
                          }
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button
                      className="w-full h-12 text-base font-bold"
                      onClick={handlePerformLogin}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> جاري
                          الدخول...
                        </>
                      ) : (
                        "دخول"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Screen: Forgot Password */}
              {screen === "FORGOT_PASSWORD" && (
                <motion.div
                  key="forgot-password"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        setScreen("LOGIN");
                        setResetSent(false);
                        setResetPhone("");
                        setError(null);
                      }}
                      className="flex items-center gap-1 text-muted-foreground hover:text-foreground font-medium transition-colors mb-4 text-sm"
                    >
                      <ChevronRight className="w-4 h-4" />
                      العودة لتسجيل الدخول
                    </button>
                    <h2 className="text-3xl font-black">استعادة كلمة المرور</h2>
                    {!resetSent && (
                      <p className="text-muted-foreground">
                        أدخل رقم الموبايل المسجل وسنرسل لك رمز التحقق
                      </p>
                    )}
                  </div>

                  {error && !resetSent && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="bg-destructive/10 border border-destructive/30 text-destructive p-4 rounded-xl flex items-center gap-3 font-medium text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </motion.div>
                  )}

                  {resetSent ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl text-center space-y-4"
                    >
                      <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto" />
                      <div className="space-y-2">
                        <p className="font-bold text-lg">تم إرسال الرمز!</p>
                        <p className="text-sm text-green-600">
                          يرجى التحقق من رسائل SMS على هاتفك لاستكمال عملية
                          استعادة كلمة المرور.
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-2"
                        onClick={() => {
                          setScreen("LOGIN");
                          setResetSent(false);
                          setResetPhone("");
                        }}
                      >
                        العودة لتسجيل الدخول
                      </Button>
                    </motion.div>
                  ) : (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="resetPhone">رقم الموبايل</Label>
                        <Input
                          id="resetPhone"
                          placeholder="01xxxxxxxxx"
                          type="tel"
                          dir="ltr"
                          className="h-12 text-base"
                          value={resetPhone}
                          onChange={(e) => {
                            setResetPhone(e.target.value);
                            if (error) setError(null);
                          }}
                        />
                      </div>
                      <Button
                        className="w-full h-12 text-base font-bold"
                        disabled={loading}
                        onClick={() => {
                          if (!resetPhone.trim()) {
                            setError("يرجى إدخال رقم الموبايل أولاً");
                            return;
                          }
                          setLoading(true);
                          setError(null);
                          setTimeout(() => {
                            setLoading(false);
                            setResetSent(true);
                          }, 1500);
                        }}
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" /> جاري
                            الإرسال...
                          </>
                        ) : (
                          "إرسال رمز التحقق"
                        )}
                      </Button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Screen: Onboarding */}
              {screen === "ONBOARDING" && (
                <Onboarding
                  step={onboardingStep}
                  data={onboardingData}
                  setData={setOnboardingData}
                  setStep={setOnboardingStep}
                  error={error}
                  setError={setError}
                  loading={loading}
                  onSubmit={() => {
                    if (onboardingStep === 5) {
                      setLoading(true);
                      setTimeout(() => {
                        setLoading(false);
                        setScreen("PENDING");
                      }, 1500);
                    } else {
                      setOnboardingStep(onboardingStep + 1);
                    }
                  }}
                  onCancel={() => {
                    if (onboardingStep === 1) setScreen("WELCOME");
                    else setOnboardingStep(onboardingStep - 1);
                  }}
                  verificationCode={verificationCode}
                  setVerificationCode={setVerificationCode}
                />
              )}

              {/* Screen: Pending Approval */}
              {screen === "PENDING" && (
                <motion.div
                  key="pending"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-8 py-8"
                >
                  <div className="relative inline-block">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg mx-auto">
                      <Clock className="w-12 h-12 text-primary-foreground" />
                    </div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-2 border-4 border-dashed border-primary/40 rounded-full"
                    />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black">طلبك قيد المراجعة</h2>
                    <p className="text-muted-foreground text-lg max-w-sm mx-auto leading-relaxed font-medium">
                      شكراً لانضمامك إلينا! سيقوم فريقنا بمراجعة بياناتك
                      والتواصل معك خلال 24 ساعة.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full h-12 text-base"
                    onClick={() => setScreen("WELCOME")}
                  >
                    العودة للرئيسية
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
