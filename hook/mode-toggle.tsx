'use client';
import { useState, useEffect } from "react";

import { 
     DropdownMenu,
     DropdownMenuContent,
     DropdownMenuItem,
     DropdownMenuTrigger, 
    } from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon, SunMoon } from "lucide-react";

const ModeToggle = () => {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    {theme === "system" ? (
                        <SunMoon className="mr-2" />
                    ) : theme === "light" ? (
                        <Sun className="mr-2" />
                    ) : (
                        <Moon className="mr-2" />
                    )}
                    {theme === "system"
                        ? "Light Mode"
                        : theme === "light"
                        ? "Dark Mode"
                        : "System"}
                </Button>
            </DropdownMenuTrigger>
        </DropdownMenu>
    );
}

export default ModeToggle;
