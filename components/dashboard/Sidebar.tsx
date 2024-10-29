'use client'

import { memo } from 'react';
import { LayoutTemplate, User, GraduationCap, Briefcase, Rocket, Lightbulb, Trophy } from 'lucide-react';

interface SidebarProps {
    activeMenu: number;
    setActiveMenu: (id: number) => void;
}

const Sidebar = memo(({ activeMenu, setActiveMenu }: SidebarProps) => {
    const menuItems = [
        { id: 0, icon: LayoutTemplate, label: 'Templates', color: 'var(--chart-1)' },
        { id: 1, icon: User, label: 'About', color: 'var(--chart-2)' },
        { id: 2, icon: GraduationCap, label: 'Education', color: 'var(--chart-3)' },
        { id: 3, icon: Briefcase, label: 'Experience', color: 'var(--chart-4)' },
        { id: 4, icon: Rocket, label: 'Projects', color: 'var(--chart-5)' },
        { id: 5, icon: Lightbulb, label: 'Skills', color: 'var(--chart-1)' },
        { id: 6, icon: Trophy, label: 'Achievements', color: 'var(--chart-2)' },
    ];

    return (
        <div className="flex flex-col h-screen w-20 md:w-24 bg-background dark:bg-darkBackground border-r border-background/10 shadow-lg  relative">
            <div className="absolute inset-0 bg-background/40 dark:bg-darkBackground/40 backdrop-blur-md" />
            <div className="flex-1 py-6 flex flex-col items-center space-y-6 md:space-y-8 relative">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeMenu === item.id;
                    
                    return (
                        <button
                            onClick={() => setActiveMenu(item.id)}
                            key={item.id}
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
                                        style={{ backgroundImage: `linear-gradient(135deg, ${item.color}, transparent)` }}
                                    />
                                    <div className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl bg-gradient-to-b from-white/50 to-transparent dark:from-white/5" />
                                    <div 
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full" 
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <div 
                                        className="absolute -inset-[2px] rounded-xl opacity-20 blur-sm transition-opacity duration-300"
                                        style={{ backgroundColor: item.color }}
                                    />
                                </>
                            )}
                            
                            <Icon 
                                className={`relative z-10 w-6 h-6 mb-2 transition-all duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}
                                style={{ color: isActive ? item.color : 'var(--foreground)', strokeWidth: isActive ? 2.5 : 2, opacity: isActive ? 1 : 0.7 }}
                            />
                            <span 
                                className={`relative z-10 text-xs md:text-sm font-medium transition-all duration-300 ${isActive ? 'font-semibold' : 'font-medium'}`}
                                style={{ color: isActive ? item.color : 'var(--foreground)', opacity: isActive ? 1 : 0.7 }}
                            >
                                {item.label}
                            </span>
                            <div className="absolute left-24 hidden group-hover:flex items-center z-50">
                                <div className="px-4 py-2.5 bg-background/90 dark:bg-darkBackground/90 border border-border/10 text-foreground dark:text-white text-sm font-medium rounded-lg whitespace-nowrap shadow-xl backdrop-blur-sm">
                                    {item.label}
                                    <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-background dark:bg-darkBackground border-l border-t border-border/10 rotate-45" />
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;
