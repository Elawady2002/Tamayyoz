import React from 'react';
import { Loader2, ChevronDown as ChevronDownIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Button = ({
    children,
    variant = 'primary',
    className = '',
    loading = false,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    loading?: boolean;
}) => {
    const baseStyles = "w-full py-4 px-8 rounded-2xl font-black text-lg transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
        primary: "bg-[#f6e96b] text-[#161616] hover:bg-[#f6e96b]/90 border-2 border-[#161616] shadow-brutal-sm active:shadow-none active:translate-x-[1px] active:translate-y-[1px]",
        secondary: "bg-white text-[#161616] border-2 border-[#161616] hover:bg-gray-50 shadow-brutal-sm active:shadow-none active:translate-x-[1px] active:translate-y-[1px]",
        outline: "bg-transparent text-[#161616] border-2 border-[#161616] hover:bg-[#161616]/5",
        ghost: "bg-transparent text-[#161616] hover:bg-[#161616]/5"
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} disabled={loading} {...props}>
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : children}
        </button>
    );
};

export const Input = ({ label, icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: any }) => (
    <div className="space-y-3 text-right">
        <label className="block text-lg font-black text-black">{label}</label>
        <div className="relative">
            {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />}
            <input
                className="w-full p-4 bg-white border-2 border-[#161616] rounded-2xl text-right font-bold text-lg focus:outline-none focus:ring-4 focus:ring-[#161616]/10 transition-all shadow-brutal-sm focus:shadow-none focus:translate-x-px focus:translate-y-px"
                {...props}
            />
        </div>
    </div>
);

export const Select = ({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (val: string) => void }) => (
    <div className="space-y-2 text-right">
        <label className="block text-lg font-bold text-black/80">{label}</label>
        <div className="relative">
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-12 px-4 bg-white border-2 border-[#161616] rounded-2xl text-right font-bold text-lg focus:outline-none focus:ring-4 focus:ring-[#161616]/10 transition-all shadow-brutal-sm focus:shadow-none focus:translate-x-px focus:translate-y-px appearance-none cursor-pointer"
            >
                <option value="" disabled>اختر التخصص</option>
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDownIcon className="w-5 h-5 text-gray-400" />
            </div>
        </div>
    </div>
);
export const PageHeading = ({ title, subtitle, className = "" }: { title: string; subtitle?: string; className?: string }) => (
    <div className={cn("space-y-1 mb-8 text-right", className)}>
        <h1 className="text-[30px] font-black text-[#0a0a0a] tracking-tight leading-none">{title}</h1>
        {subtitle && <p className="text-[14px] text-[#717182] font-medium leading-normal mt-1">{subtitle}</p>}
    </div>
);

export const FilterChip = ({ 
    children, 
    active, 
    onClick,
    className = "",
    ...props
}: { 
    children: React.ReactNode; 
    active?: boolean; 
    onClick?: () => void;
    className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button 
        onClick={onClick}
        {...props}
        className={cn(
            "flex items-center justify-center px-6 h-10 rounded-full text-[14px] font-medium transition-all",
            active 
                ? "bg-primary text-[#161616] border-none shadow-none" 
                : "bg-white text-[#828282] border border-[#ebebeb] hover:bg-accent/5",
            className
        )}
    >
        {children}
    </button>
);
