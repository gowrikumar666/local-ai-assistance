import ChatApp from "../frontend/components/ChatApp";
import { config } from "../backend/lib/config";

export default function Page() {
	return <ChatApp modelName={config.ollamaModel} />;
}
