'use client'

import { LucideIcon } from 'lucide-react';

interface SideBarMenuProps {
    id: number;
    icon: LucideIcon;
    label: string;
    color: string;
    isActive: boolean;
    onClick: () => void;
}

const SideBarMenu = ({ id, icon: Icon, label, color, isActive, onClick }: SideBarMenuProps) => {
    return (
        <button
            onClick={onClick}
            key={id}
            className={`relative w-14 md:w-16 h-14 md:h-16 flex flex-col items-center justify-center rounded-xl transition-all duration-300 group
                ${isActive 
                    ? 'scale-105 shadow-lg bg-white dark:bg-secondary/20' 
                    : 'hover:scale-105 hover:shadow-md hover:bg-white/50 dark:hover:bg-secondary/10'
                }`}
        >
            {isActive && (
                <>
                    <div className="absolute inset-0 rounded-xl bg-white dark:bg-secondary/20" />
                    <div 
                        className="absolute inset-0 rounded-xl opacity-20 bg-gradient-to-br" 
                        style={{ backgroundImage: `linear-gradient(135deg, ${color}, transparent)` }}
                    />
                    <div className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl bg-gradient-to-b from-white/50 to-transparent dark:from-white/5" />
                    <div 
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full" 
                        style={{ backgroundColor: color }}
                    />
                    <div 
                        className="absolute -inset-[2px] rounded-xl opacity-20 blur-sm transition-opacity duration-300"
                        style={{ backgroundColor: color }}
                    />
                </>
            )}
            
            <Icon 
                className={`relative z-10 w-6 h-6 mb-2 transition-all duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}
                style={{ color: isActive ? color : 'var(--foreground)', strokeWidth: isActive ? 2.5 : 2, opacity: isActive ? 1 : 0.7 }}
            />
            <span 
                className={`relative z-10 text-xs md:text-sm font-medium transition-all duration-300 ${isActive ? 'font-semibold' : 'font-medium'}`}
                style={{ color: isActive ? color : 'var(--foreground)', opacity: isActive ? 1 : 0.7 }}
            >
                {label}
            </span>
            <div className="absolute left-24 hidden group-hover:flex items-center z-50">
                
            </div>
        </button>
    );
};

export default SideBarMenu;