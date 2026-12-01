import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { Platform } from "react-native";
import { ChatScreen } from "./src/ChatScreen";

// HARNESS: port 8200 -> 8361 (harness port block 836x; the runtime is started with the doc's own PORT=8361)
const runtimeUrl =
  Platform.OS === "android"
    ? "http://10.0.2.2:8361/api/copilotkit"
    : "http://localhost:8361/api/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <ChatScreen />
    </CopilotKitProvider>
  );
}
