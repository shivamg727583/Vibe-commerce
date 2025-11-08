
import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="relative">
        <div className="absolute inset-0 rounded-full border-4 border-blue-300 animate-ping"></div>
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
      </div>

      <h2 className="mt-6 text-2xl font-semibold text-gray-800">
        Loading ...
      </h2>
      <p className="text-gray-500 mt-2 text-sm">
        Please wait while we prepare everything for you.
      </p>

      <div className="mt-4 flex space-x-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
      </div>
    </div>
  );
}
