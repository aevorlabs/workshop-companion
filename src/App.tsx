import { Routes, Route, Navigate } from "react-router";
import { Sidebar } from "@/components/Sidebar";
import Installation from "@/pages/intro/Installation";
import ClaudeSetup from "@/pages/intro/ClaudeSetup";
import Basics from "@/pages/websites/Basics";
import Llm from "@/pages/Llm";

function App() {
	return (
		<div className="flex h-screen overflow-hidden">
			<Sidebar />
			<main className="flex-1 overflow-y-auto">
				<div className="p-8">
					<Routes>
						<Route path="/" element={<Navigate to="/intro/installation" replace />} />
						<Route path="/intro/installation" element={<Installation />} />
						<Route path="/intro/claude-setup" element={<ClaudeSetup />} />
						<Route path="/websites/basics" element={<Basics />} />
						<Route path="/llm" element={<Llm />} />
					</Routes>
				</div>
			</main>
		</div>
	);
}

export default App;
