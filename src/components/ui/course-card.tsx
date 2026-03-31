import React from "react";
import { Star, Users, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Badge } from "./badge";
import { Card, CardContent, CardFooter } from "./card";

interface CourseCardProps {
  title: string;
  instructor?: string;
  price: string | number;
  rating: number;
  students?: number | string;
  image: string;
  category?: string;
  progress?: number;
  status?: "published" | "draft";
  className?: string;
  key?: React.Key;
}

export function CourseCard({
  title,
  instructor,
  price,
  rating,
  students,
  image,
  category,
  progress,
  status,
  className,
}: CourseCardProps) {
  return (
    <Card
      className={cn(
        "group overflow-hidden border-[#e3e7f2] rounded-[16px] bg-white shadow-figma transition-all duration-300 hover:shadow-card hover:-translate-y-1 w-[350px] min-w-[350px]",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />

        {status && (
          <div className="absolute top-3 right-3">
            <div
              className={cn(
                "font-medium px-[10px] py-[4px] text-[12px] rounded-full border border-solid",
                status === "published"
                  ? "bg-[#edf5ff] text-[#2d5198] border-[#cbdef8]"
                  : "bg-[#fff3e0] text-[#aa660d] border-[#f8d28f]",
              )}
            >
              {status === "published" ? "بيتعلم" : "مجاني"}
            </div>
          </div>
        )}
      </div>

      <CardContent className="p-[18px] space-y-[14px]">
        <div className="flex items-center justify-between flex-row-reverse">
          <Badge variant="secondary" className="shadow-none">
            {category || "برمجة"}
          </Badge>
          <div className="flex items-center gap-[6px] text-yellow-500">
            <Star className="w-[16px] h-[16px] fill-current" />
            <span className="text-[12px] font-medium text-[#5b6c87]">
              {rating || "4.8"}
            </span>
          </div>
        </div>

        <h3 className="font-semibold text-[18px] text-[#0f1828] leading-[28px] line-clamp-2 h-14 text-right">
          {title}
        </h3>

        <div className="flex items-center justify-between text-[13px] text-[#5b6c87] font-medium flex-row-reverse">
          <div className="flex items-center gap-[8px]">
            <span className="text-[13px]">{instructor || "أ. علي السيد"}</span>
            <div className="size-[28px] rounded-full bg-[#edf5ff] border border-[#cbdef8] flex items-center justify-center overflow-hidden">
              <User className="w-[14px] h-[14px] text-[#2d5198]" />
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{students || "0"} طالب</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-[18px] pt-0 flex items-center justify-between border-t border-slate-50 mt-1 flex-row-reverse">
        <div className="flex flex-col items-end">
          <span className="text-[12px] text-[#6f7690] font-medium">السعر</span>
          <span className="text-[18px] font-bold text-[#0a0a0a]">
            {price} ج.م
          </span>
        </div>
        <Button
          size="sm"
          className="bg-primary hover:bg-[#e6d95b] text-black border-2 border-black font-bold h-[40px] px-6 rounded-[10px] shadow-[1px_1px_0px_0px_black] text-[14px]"
        >
          عرض التفاصيل
        </Button>
      </CardFooter>
    </Card>
  );
}
