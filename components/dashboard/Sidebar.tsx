import { LayoutTemplate, User, GraduationCap, Briefcase, Rocket, Lightbulb, Trophy } from 'lucide-react';
import SideBarMenu from './SideBarMenu';

interface SidebarProps {
    activeMenu: number;
    setActiveMenu: (id: number) => void;
}

const Sidebar = ({ activeMenu, setActiveMenu }: SidebarProps) => {
    const menuItems = [
        { id: 0, icon: LayoutTemplate, label: 'Templates', color: 'var(--chart-1)' },
        { id: 1, icon: User, label: 'About', color: 'var(--chart-2)' },
        { id: 2, icon: GraduationCap, label: 'Education', color: 'var(--chart-3)' },
        { id: 3, icon: Briefcase, label: 'Experience', color: 'var(--chart-4)' },
        { id: 4, icon: Rocket, label: 'Projects', color: 'var(--chart-5)' },
        { id: 5, icon: Lightbulb, label: 'Skills', color: 'var(--chart-1)' },
        { id: 6, icon: Trophy, label: 'References', color: 'var(--chart-2)' },
    ];

    return (
        <div className="flex flex-col h-full w-20 md:w-24 bg-background dark:bg-darkBackground border-r shadow-lg  relative">
            <div className="absolute inset-0 bg-background/40 dark:bg-darkBackground/40 backdrop-blur-md" />
            <div className="flex-1 py-6 flex flex-col items-center space-y-6 md:space-y-8 relative">
                {menuItems.map((item) => (
                    <SideBarMenu
                        key={item.id}
                        {...item}
                        isActive={activeMenu === item.id}
                        onClick={() => setActiveMenu(item.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
