import { Component, type ErrorInfo, type ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recoverModuleLoad } from "@/lib/moduleRecovery";

export class ModuleErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page loading failed:", error, info.componentStack);
    recoverModuleLoad(error);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background text-foreground px-6 text-center">
        <h1 className="text-2xl font-semibold">This page couldn’t load</h1>
        <p className="text-muted-foreground">Check your connection, then try again.</p>
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4" /> Reload page
        </Button>
      </main>
    );
  }
}