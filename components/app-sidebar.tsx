"use client";

import Link from "next/link";
import {
    DatabaseIcon,
    GaugeCircleIcon,
    NetworkIcon,
    ServerIcon,
} from "lucide-react";

import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavMain } from "@/components/nav-main";

const navMain = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: GaugeCircleIcon,
        items: [
            {
                title: "Perangkat Jaringan",
                url: "/dashboard/perangkat-jaringan",
            },
            {
                title: "Lisensi",
                url: "/dashboard/lisensi",
            },
        ],
    },

    {
        title: "Aset",
        url: "/aset",
        icon: ServerIcon,
        items: [
            {
                title: "Belanja",
                url: "/aset/belanja",
            },
            {
                title: "Aset",
                url: "/aset/main",
            },
        ],
    },

    {
        title: "Master",
        url: "/master",
        icon: DatabaseIcon,
        items: [
            {
                title: "PIC",
                url: "/master/pic",
            },
            {
                title: "Kantor",
                url: "/master/kantor",
            },
        ],
    },
];

function AppSidebar() {
    return (
        <Sidebar variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            render={
                                <Link href="/dashboard/perangkat-jaringan" />
                            }
                        >
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                                <NetworkIcon className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">
                                    PPKLJ
                                </span>
                                <span className="truncate text-xs">
                                    Monitoring Aset
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navMain} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

export { AppSidebar };
