import { useState } from "react";

function AIChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "🤖",
      text: "Hello! I'm ScholarSense AI. I can help you find scholarships, understand eligibility, check documents, and guide you through the application process.",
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
          text: "I can help you understand scholarship eligibility, required documents, deadlines, and your scholarship matches.",
        },
      ]);
    }, 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleQuickQuestion = (question) => {
    setMessage(question);
  };

  return (
    <>
      {/* =====================================================
          FLOATING AI BUTTON
      ===================================================== */}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open ScholarSense AI"
          className="
            fixed
            bottom-6
            right-6
            z-[100]
            w-16
            h-16
            rounded-2xl
            bg-[#102f54]
            text-white
            shadow-xl
            border
            border-white/20
            flex
            items-center
            justify-center
            hover:bg-blue-700
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          <div className="relative flex items-center justify-center">
            <span className="text-2xl">🤖</span>

            <span
              className="
                absolute
                -right-2
                -top-2
                w-3
                h-3
                bg-emerald-400
                rounded-full
                border-2
                border-[#102f54]
              "
            />
          </div>
        </button>
      )}

      {/* =====================================================
          CHAT WINDOW
      ===================================================== */}

      {isOpen && (
        <div
          className="
            fixed
            bottom-6
            right-6
            z-[100]
            w-[calc(100vw-2rem)]
            sm:w-[410px]
            h-[620px]
            max-h-[calc(100vh-3rem)]
            bg-white
            rounded-3xl
            shadow-2xl
            border
            border-slate-200
            overflow-hidden
            flex
            flex-col
          "
        >
          {/* =================================================
              HEADER
          ================================================= */}

          <div className="bg-[#102f54] text-white px-5 py-4">

            <div className="flex items-center justify-between">

              {/* LEFT */}

              <div className="flex items-center gap-3">

                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-white/10
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                  "
                >
                  <span className="text-sm font-bold text-blue-200">
                    🤖
                  </span>
                </div>

                <div>

                  <h3 className="font-bold text-sm sm:text-base">
                    ScholarSense AI
                  </h3>

                  <div className="flex items-center gap-2 mt-1">

                    <span className="w-2 h-2 bg-emerald-400 rounded-full" />

                    <span className="text-xs text-blue-100">
                      Scholarship Assistant
                    </span>

                  </div>

                </div>

              </div>

              {/* CLOSE */}

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="
                  w-9
                  h-9
                  rounded-xl
                  bg-white/10
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-lg
                  hover:bg-white/20
                  transition
                "
              >
                ×
              </button>

            </div>

          </div>


          {/* =================================================
              CHAT INTRO BAR
          ================================================= */}

          <div className="bg-blue-50 border-b border-blue-100 px-5 py-3">

            <div className="flex items-center gap-3">

              <div
                className="
                  w-8
                  h-8
                  rounded-lg
                  bg-white
                  border
                  border-blue-100
                  flex
                  items-center
                  justify-center
                  text-blue-600
                  font-bold
                  text-xs
                "
              >
                🤖
              </div>

              <div>

                <p className="text-xs font-semibold text-slate-700">
                  Scholarship Guidance
                </p>

                <p className="text-[11px] text-slate-500 mt-0.5">
                  Ask anything about scholarships
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              CHAT AREA
          ================================================= */}

          <div
            className="
              flex-1
              overflow-y-auto
              bg-[#f8fafc]
              px-4
              py-5
              space-y-4
            "
          >

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {/* AI ICON */}

                {msg.sender === "ai" && (
                  <div
                    className="
                      w-8
                      h-8
                      shrink-0
                      mr-2
                      mt-1
                      rounded-lg
                      bg-blue-50
                      border
                      border-blue-100
                      flex
                      items-center
                      justify-center
                      text-[10px]
                      font-bold
                      text-blue-600
                    "
                  >
                    🤖
                  </div>
                )}

                {/* MESSAGE */}

                <div
                  className={`
                    max-w-[78%]
                    px-4
                    py-3
                    text-sm
                    leading-6
                    rounded-2xl
                    ${
                      msg.sender === "user"
                        ? `
                          bg-[#102f54]
                          text-white
                          rounded-br-md
                          shadow-sm
                        `
                        : `
                          bg-white
                          text-slate-700
                          border
                          border-slate-200
                          rounded-bl-md
                          shadow-sm
                        `
                    }
                  `}
                >
                  {msg.text}
                </div>

              </div>

            ))}

          </div>


          {/* =================================================
              QUICK QUESTIONS
          ================================================= */}

          <div className="bg-white border-t border-slate-100 px-4 pt-3">

            <div className="flex items-center justify-between mb-2">

              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                Quick Questions
              </p>

            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">

              {/* QUESTION 1 */}

              <button
                type="button"
                onClick={() =>
                  handleQuickQuestion(
                    "Which scholarships am I eligible for?"
                  )
                }
                className="
                  whitespace-nowrap
                  px-3
                  py-2
                  rounded-xl
                  bg-blue-50
                  border
                  border-blue-100
                  text-blue-700
                  text-xs
                  font-semibold
                  hover:bg-blue-100
                  transition
                "
              >
                My Scholarships
              </button>


              {/* QUESTION 2 */}

              <button
                type="button"
                onClick={() =>
                  handleQuickQuestion(
                    "What documents do I need?"
                  )
                }
                className="
                  whitespace-nowrap
                  px-3
                  py-2
                  rounded-xl
                  bg-slate-50
                  border
                  border-slate-200
                  text-slate-700
                  text-xs
                  font-semibold
                  hover:bg-slate-100
                  transition
                "
              >
                Documents
              </button>


              {/* QUESTION 3 */}

              <button
                type="button"
                onClick={() =>
                  handleQuickQuestion("How do I apply?")
                }
                className="
                  whitespace-nowrap
                  px-3
                  py-2
                  rounded-xl
                  bg-slate-50
                  border
                  border-slate-200
                  text-slate-700
                  text-xs
                  font-semibold
                  hover:bg-slate-100
                  transition
                "
              >
                How to Apply
              </button>

            </div>

          </div>


          {/* =================================================
              INPUT
          ================================================= */}

          <div className="bg-white border-t border-slate-200 p-4">

            <div
              className="
                flex
                items-center
                gap-2
                bg-slate-50
                border
                border-slate-200
                rounded-2xl
                p-1.5
                focus-within:border-blue-400
                focus-within:ring-2
                focus-within:ring-blue-100
                transition
              "
            >

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about scholarships..."
                className="
                  flex-1
                  bg-transparent
                  px-3
                  py-2.5
                  text-sm
                  text-slate-700
                  placeholder:text-slate-400
                  outline-none
                "
              />

              <button
                onClick={handleSend}
                disabled={!message.trim()}
                aria-label="Send message"
                className="
                  w-10
                  h-10
                  rounded-xl
                  bg-[#102f54]
                  text-white
                  flex
                  items-center
                  justify-center
                  font-semibold
                  hover:bg-blue-600
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  transition
                "
              >
                →
              </button>

            </div>

            <p className="text-[10px] text-slate-400 text-center mt-2">
              ScholarSense AI • Intelligent Scholarship Assistant
            </p>

          </div>

        </div>
      )}
    </>
  );
}

export default AIChatbox;