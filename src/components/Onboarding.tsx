import React from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  Backpack,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { OnboardingData } from "../types";

interface OnboardingProps {
  step: number;
  data: OnboardingData;
  setData: (data: OnboardingData) => void;
  setStep: (step: number) => void;
  error: string | null;
  setError: (err: string | null) => void;
  loading: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  verificationCode: string;
  setVerificationCode: (code: string) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({
  step,
  data,
  setData,
  setStep,
  error,
  setError,
  loading,
  onSubmit,
  onCancel,
  verificationCode,
  setVerificationCode,
}) => {
  return (
    <motion.div
      key={`onboarding-step-${step}`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      {/* Progress Bar */}
      <div className="space-y-4">
        <div className="flex gap-3 h-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={cn(
                "flex-1 rounded-full border border-border transition-all duration-500",
                i <= step ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>

        {step !== 2 && (
          <div className="text-right">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
              الخطوة {step} من 5
            </span>
            <h2 className="text-2xl font-black mt-1">
              {step === 1 && "البيانات الأساسية"}
              {step === 3 && "الموقع الجغرافي"}
              {step === 4 && "المراحل التعليمية"}
              {step === 5 && "تفاصيل المراحل"}
            </h2>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="bg-destructive/10 border border-destructive text-destructive p-4 rounded-[12px] flex items-center gap-3 font-bold text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </motion.div>
      )}

      {/* Step Content */}
      <div className="space-y-5">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <>
            <div className="space-y-2">
              <Label htmlFor="fullName">الاسم الكامل</Label>
              <Input
                id="fullName"
                placeholder="أدخل اسمك الثلاثي"
                className="h-12"
                value={data.fullName}
                onChange={(e) => setData({ ...data, fullName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneOnboarding">رقم الموبايل</Label>
              <Input
                id="phoneOnboarding"
                placeholder="01xxxxxxxxx"
                type="tel"
                dir="ltr"
                className="h-12"
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
              />
            </div>
          </>
        )}

        {/* Step 2: OTP Verification */}
        {step === 2 && (
          <div className="space-y-8 pt-2 pb-4">
            <div className="text-right space-y-2">
              <h2 className="text-3xl font-black">أدخل رمز التحقق</h2>
              <p className="text-muted-foreground">
                أرسلنا رمز التحقق إلى رقم هاتفك
              </p>
            </div>

            <div className="space-y-4">
              <Label>رمز التحقق</Label>
              <div className="flex justify-between gap-3 relative" dir="ltr">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex-1 w-12 h-16 border border-border rounded-[12px] bg-card flex items-center justify-center transition-all relative",
                      verificationCode.length === index
                        ? "ring-2 ring-primary/20 -translate-y-px shadow-brutal-sm"
                        : verificationCode[index]
                          ? "bg-accent"
                          : "bg-muted/30 opacity-50",
                    )}
                  >
                    <span
                      className={cn(
                        "text-3xl font-black",
                        verificationCode[index]
                          ? "text-foreground"
                          : "text-muted-foreground/30",
                      )}
                    >
                      {verificationCode[index] || "•"}
                    </span>
                  </div>
                ))}
                <input
                  type="tel"
                  maxLength={6}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  autoFocus
                  value={verificationCode}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    if (val.length <= 6) setVerificationCode(val);
                  }}
                />
              </div>
            </div>

            <Button
              variant="brutal"
              className="w-full h-12 text-base font-bold"
              onClick={() => setStep(3)}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> جاري التحقق...
                </>
              ) : (
                "متابعة"
              )}
            </Button>
          </div>
        )}

        {/* Step 3: Country */}
        {step === 3 && (
          <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
            {["مصر", "السعودية", "الإمارات", "الكويت"].map((country) => (
              <button
                key={country}
                onClick={() => setData({ ...data, country })}
                className={cn(
                  "w-full p-5 rounded-[12px] font-black text-lg transition-all flex items-center justify-between border border-border",
                  data.country === country
                    ? "bg-primary text-white shadow-brutal -translate-x-px -translate-y-px"
                    : "bg-card hover:bg-accent",
                )}
              >
                <span>{country}</span>
                {data.country === country && (
                  <CheckCircle2 className="w-6 h-6" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Step 4: Educational Levels */}
        {step === 4 && (
          <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
            {[
              { name: "الابتدائية", icon: Backpack },
              { name: "الإعدادية", icon: BookOpen },
              { name: "الثانوية", icon: FlaskConical },
              { name: "الجامعية", icon: GraduationCap },
            ].map((level) => (
              <button
                key={level.name}
                onClick={() => {
                  const newLevels = data.levels.includes(level.name)
                    ? data.levels.filter((l) => l !== level.name)
                    : [...data.levels, level.name];
                  setData({ ...data, levels: newLevels });
                }}
                className={cn(
                  "w-full p-5 rounded-[12px] font-black text-lg transition-all flex items-center justify-between border border-border",
                  data.levels.includes(level.name)
                    ? "bg-primary text-white shadow-brutal -translate-x-px -translate-y-px"
                    : "bg-card hover:bg-accent",
                )}
              >
                <span>{level.name}</span>
                <level.icon className="w-6 h-6" />
              </button>
            ))}
          </div>
        )}

        {/* Step 5: Level Details */}
        {step === 5 && (
          <div className="space-y-6 max-h-[45vh] overflow-y-auto pr-1">
            {data.levels.map((level) => (
              <div
                key={level}
                className="p-5 border border-border rounded-[12px] bg-card space-y-4"
              >
                <h3 className="font-bold text-base border-b pb-3">{level}</h3>
                {level === "الثانوية" ? (
                  <div className="space-y-2">
                    <Label>الشعبة</Label>
                    <div className="flex gap-2 flex-wrap">
                      {["علمي علوم", "علمي رياضة", "أدبي"].map((opt) => (
                        <button
                          key={opt}
                          onClick={() =>
                            setData({
                              ...data,
                              levelDetails: {
                                ...data.levelDetails,
                                [level]: opt,
                              },
                            })
                          }
                          className={cn(
                            "px-4 py-2 rounded-[12px] text-sm font-medium border-2 transition-all",
                            data.levelDetails[level] === opt
                              ? "bg-primary text-primary-foreground border-primary"
                              : "border-border hover:border-primary/50",
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label htmlFor={`detail-${level}`}>التخصص</Label>
                    <Input
                      id={`detail-${level}`}
                      placeholder="أدخل التخصص"
                      className="h-11"
                      value={data.levelDetails[level] || ""}
                      onChange={(e) =>
                        setData({
                          ...data,
                          levelDetails: {
                            ...data.levelDetails,
                            [level]: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      {step !== 2 && (
        <div className="flex gap-3 pt-2">
          <Button variant="outline" className="flex-1 h-11" onClick={onCancel}>
            <ChevronRight className="w-4 h-4" /> السابق
          </Button>
          <Button
            variant="brutal"
            className="flex-1 h-11 font-bold"
            onClick={onSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> جاري الإرسال...
              </>
            ) : (
              <>
                {step === 5 ? "إرسال الطلب" : "التالي"}{" "}
                <ChevronLeft className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </motion.div>
  );
};
