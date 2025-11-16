import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/theme-provider";
import { Settings as SettingsIcon, Moon, Sun } from "lucide-react";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Customize your study hub experience
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between" data-testid="setting-theme-toggle">
              <div className="space-y-0.5">
                <Label className="text-base" data-testid="label-dark-mode">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Toggle between light and dark themes
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-muted-foreground" data-testid="icon-light-theme" />
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                  data-testid="switch-theme"
                />
                <Moon className="h-4 w-4 text-muted-foreground" data-testid="icon-dark-theme" />
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <h3 className="text-sm font-medium">About</h3>
              <p className="text-sm text-muted-foreground">
                Agentic RAG Study Hub - Version 1.0.0
              </p>
              <p className="text-sm text-muted-foreground">
                A comprehensive study management platform for organizing lecture materials,
                tracking progress, and achieving learning goals.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Storage</h3>
              <p className="text-sm text-muted-foreground">
                All data is stored in memory and will be reset when the server restarts.
                For persistent storage, the application can be configured to use a database.
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Privacy</h3>
              <p className="text-sm text-muted-foreground">
                No telemetry or analytics are collected. All your study data stays local.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
