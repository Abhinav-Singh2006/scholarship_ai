import { useState } from "react";

function AIChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! 👋 I'm ScholarSense AI. How can I help you find the right scholarship?",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "I can help you understand scholarship eligibility, required documents, deadlines, and your scholarship matches. 🎓",
        },
      ]);
    }, 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      {/* ================= FLOATING BUTTON ================= */}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="
            fixed
            bottom-6
            right-6
            z-[100]
            w-16
            h-16
            rounded-full
            bg-gradient-to-br
            from-blue-600
            to-indigo-600
            text-white
            shadow-2xl
            flex
            items-center
            justify-center
            text-2xl
            hover:scale-110
            transition-all
            duration-300
          "
          aria-label="Open ScholarSense AI"
        >
          🤖
        </button>
      )}


      {/* ================= CHAT WINDOW ================= */}

      {isOpen && (
        <div
          className="
            fixed
            bottom-6
            right-6
            z-[100]
            w-[calc(100vw-2rem)]
            sm:w-[400px]
            h-[600px]
            max-h-[calc(100vh-3rem)]
            bg-white
            rounded-3xl
            shadow-2xl
            border
            border-gray-200
            overflow-hidden
            flex
            flex-col
          "
        >

          {/* ================= HEADER ================= */}

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-4">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-xl">
                  🤖
                </div>

                <div>

                  <h3 className="font-bold">
                    ScholarSense AI
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-blue-100">

                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>

                    Online

                  </div>

                </div>

              </div>


              <button
                onClick={() => setIsOpen(false)}
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-white/10
                  hover:bg-white/20
                  flex
                  items-center
                  justify-center
                  text-lg
                  transition
                "
              >
                ×
              </button>

            </div>

          </div>


          {/* ================= CHAT AREA ================= */}

          <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-md"
                      : "bg-white text-gray-700 border shadow-sm rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>

              </div>

            ))}

          </div>


          {/* ================= QUICK QUESTIONS ================= */}

          <div className="px-4 pt-3 bg-white">

            <p className="text-xs text-gray-400 mb-2">
              Try asking
            </p>

            <div className="flex gap-2 overflow-x-auto pb-3">

              <button
                onClick={() =>
                  setMessage("Which scholarships am I eligible for?")
                }
                className="
                  whitespace-nowrap
                  bg-blue-50
                  text-blue-600
                  px-3
                  py-2
                  rounded-full
                  text-xs
                  font-semibold
                  hover:bg-blue-100
                "
              >
                🎓 My scholarships
              </button>

              <button
                onClick={() =>
                  setMessage("What documents do I need?")
                }
                className="
                  whitespace-nowrap
                  bg-blue-50
                  text-blue-600
                  px-3
                  py-2
                  rounded-full
                  text-xs
                  font-semibold
                  hover:bg-blue-100
                "
              >
                📄 Documents
              </button>

              <button
                onClick={() =>
                  setMessage("How do I apply?")
                }
                className="
                  whitespace-nowrap
                  bg-blue-50
                  text-blue-600
                  px-3
                  py-2
                  rounded-full
                  text-xs
                  font-semibold
                  hover:bg-blue-100
                "
              >
                📝 How to apply
              </button>

            </div>

          </div>


          {/* ================= INPUT ================= */}

          <div className="border-t bg-white p-4">

            <div className="flex items-center gap-2">

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask ScholarSense AI..."
                className="
                  flex-1
                  bg-gray-100
                  border
                  border-gray-200
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  focus:bg-white
                "
              />

              <button
                onClick={handleSend}
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-blue-600
                  text-white
                  flex
                  items-center
                  justify-center
                  hover:bg-blue-700
                  transition
                  text-lg
                "
              >
                ➤
              </button>

            </div>

            <p className="text-[10px] text-gray-400 text-center mt-2">
              ScholarSense AI • Scholarship Assistant
            </p>

          </div>

        </div>
      )}
    </>
  );
}

export default AIChatbox;
