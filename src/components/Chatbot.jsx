import { useState } from "react";
import { Bot, ChevronDown, MessageCircle, Send, X } from "lucide-react";

const answers = [
  { keys: ["delivery", "deliver", "time"], answer: "We deliver across Karachi from 11 AM to midnight. Most orders arrive in 30-45 minutes." },
  { keys: ["hours", "open", "timing"], answer: "BurgerBite is open every day from 11:00 AM to 12:00 AM." },
  { keys: ["recommend", "best", "burger"], answer: "Try our Smoky BBQ Burger for a rich bite, or the Zinger Crunch if you like a crispy kick." },
  { keys: ["price", "cost", "pkr"], answer: "Our menu starts at PKR 349 for shakes and goes up to PKR 799 for our Double Cheese Burger." },
  { keys: ["contact", "phone", "call"], answer: "You can reach us at +92 300 1234567 or burgerbite009@gmail.com." },
  { keys: ["vegetarian", "veggie"], answer: "Please call us before ordering so our team can suggest the freshest meat-free option available today." }
];

function getAnswer(message) {
  const match = answers.find(({ keys }) => keys.some((key) => message.toLowerCase().includes(key)));
  return match?.answer || "I can help with menu recommendations, delivery, opening hours, prices and contact details. What would you like to know?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: "Hey! I’m BiteBot. Ask me anything about BurgerBite." }]);

  const ask = (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    setMessages((current) => [...current, { from: "user", text: input }, { from: "bot", text: getAnswer(input) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-2xl shadow-stone-900/20">
          <div className="flex items-center justify-between bg-stone-950 px-5 py-4 text-white">
            <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500"><Bot size={19} /></span><div><p className="font-black">BiteBot</p><p className="text-xs text-stone-400">Online & ready to help</p></div></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((message, index) => <div key={`${message.text}-${index}`} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-5 ${message.from === "user" ? "self-end bg-orange-500 text-white" : "bg-orange-50 text-stone-700"}`}>{message.text}</div>)}
          </div>
          <form onSubmit={ask} className="flex gap-2 border-t border-orange-100 p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about BurgerBite..." className="min-w-0 flex-1 rounded-xl bg-stone-100 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-200" />
            <button className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-stone-900 text-white transition hover:bg-orange-500" aria-label="Send message"><Send size={16} /></button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3.5 font-black text-white shadow-xl shadow-orange-300/50 transition hover:bg-orange-600" aria-label="Open chat">
        {open ? <ChevronDown size={18} /> : <MessageCircle size={18} />} {open ? "Close" : "Chat with us"}
      </button>
    </div>
  );
}