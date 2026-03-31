import React from "react";
import { cn } from "@/lib/utils";
import { Star, Download, ShoppingCart } from "lucide-react";
import { Button } from "./button";
import { Card, CardContent, CardFooter } from "./card";

interface BookCardProps {
  title: string;
  rating: number;
  reviewsCount?: number;
  thumbnail: string;
  instructorName?: string;
  instructorAvatar?: string;
  price?: string | number;
  className?: string;
}

export const BookCard: React.FC<BookCardProps> = ({
  title,
  rating,
  reviewsCount = 210,
  thumbnail,
  instructorName = "م. إسلام محمود",
  instructorAvatar,
  price = 120,
  className,
}) => {
  return (
    <Card
      className={cn(
        "group overflow-hidden border-none rounded-[16px] bg-white shadow-book transition-all duration-300 hover:-translate-y-1 w-[282px] flex flex-col h-[400px]",
        className,
      )}
    >
      {/* Book Cover Area */}
      <div className="relative h-[234px] bg-[#ececf0] overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Yellow Spine - Figma Node 195:12028: Corrected to 10px wide on the left (matches Figma RTL logic) */}
        <div className="absolute top-0 left-0 h-full w-[10px] bg-primary" />
      </div>

      <CardContent className="p-4 pt-[18px] flex flex-col gap-3 flex-1">
        <div className="flex flex-col gap-[10px]">
          <h3 className="text-[18px] font-semibold text-[#0f1828] leading-[28px] line-clamp-1 text-right font-alexandria">
            {title}
          </h3>

          <div className="flex items-center justify-between w-full">
            {/* Rating Meta */}
            <div className="flex items-center gap-[6px]">
              <Star className="w-4 h-4 fill-[#F6E96B] text-[#F6E96B]" />
              <span className="text-[12px] font-medium text-[#5b6c87] font-alexandria">
                {rating} ({reviewsCount})
              </span>
            </div>

            {/* Instructor Meta */}
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-[#5b6c87] font-alexandria">
                {instructorName}
              </span>
              <div className="size-7 rounded-full border border-[#cbdef8] bg-[#edf5ff] overflow-hidden">
                {instructorAvatar ? (
                  <img
                    src={instructorAvatar}
                    alt={instructorName}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="size-full flex items-center justify-center text-[10px] font-bold text-[#2d5198]">
                    {instructorName[0]}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Price Row */}
        <div className="mt-auto flex justify-end">
          <span className="text-[13px] font-semibold text-[#e77d16] font-alexandria">
            {price} جنيه
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full h-[40px] rounded-[10px] bg-primary border-2 border-black hover:bg-primary/90 text-black text-[14px] font-bold shadow-[1px_1px_0px_0px_black] transition-all active:translate-x-px active:translate-y-px active:shadow-none font-alexandria">
          اشتري
        </Button>
      </CardFooter>
    </Card>
  );
};
