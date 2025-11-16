import { Link, useLocation } from "wouter";
import {
  Home,
  BookOpen,
  ClipboardList,
  CheckSquare,
  Target,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
    testId: "link-dashboard",
  },
  {
    title: "Lectures",
    url: "/lectures",
    icon: BookOpen,
    testId: "link-lectures",
  },
  {
    title: "Checklists",
    url: "/checklists",
    icon: ClipboardList,
    testId: "link-checklists",
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: CheckSquare,
    testId: "link-tasks",
  },
  {
    title: "Goals",
    url: "/goals",
    icon: Target,
    testId: "link-goals",
  },
];

const settingsItem = {
  title: "Settings",
  url: "/settings",
  icon: Settings,
  testId: "link-settings",
};

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold">Study Hub</h1>
            <p className="text-xs text-muted-foreground">Organize & Learn</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider">
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={item.testId}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === settingsItem.url}>
                  <Link href={settingsItem.url} data-testid={settingsItem.testId}>
                    <settingsItem.icon className="h-5 w-5" />
                    <span>{settingsItem.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
