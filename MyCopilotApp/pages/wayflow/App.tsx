// CHANGED: the WayFlow page's UI step is "npx copilotkit@latest create" / the Next.js starter and says to follow
// the quickstart. For React Native that is the quickstart app (App.tsx + src/ChatScreen.tsx), pointed at this
// page's backend/app.py instead of the quickstart's built-in agent.
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { ChatScreen } from "../quickstart/src/ChatScreen";

// CHANGED: per-page runtime on :8362 via the emulator alias (quickstart runtime -> WayFlow agent on :8363/wayflow/).
const runtimeUrl = "http://10.0.2.2:8362/api/wayflow/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <ChatScreen />
    </CopilotKitProvider>
  );
}
