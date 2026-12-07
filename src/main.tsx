// v2 - Agent portal consolidated into admin
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ModuleErrorBoundary } from "./components/ModuleErrorBoundary";
import { installModuleRecovery } from "./lib/moduleRecovery";
import { installAnalytics } from "./lib/analytics";

installModuleRecovery();
installAnalytics();

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<ModuleErrorBoundary><App /></ModuleErrorBoundary>);
}
