type Message = {
  id: string;
  sender: "customer" | "agent";
  content: string;
  createdAt: string;
};

export function ChatBubble({ message }: { message: Message }) {
  const isAgent = message.sender === "agent";

  return (
    <div className={`flex ${isAgent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-lg text-sm
        ${
          isAgent
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        <p>{message.content}</p>
        <span className="block text-[10px] mt-1 opacity-70">
          {new Date(message.createdAt).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
}
