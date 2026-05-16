import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import {
  X, Home, User, Sparkles, MessageSquare, Users, UserCircle,
  Package, ArrowLeftRight, UsersRound, Newspaper, Store, Gift, Bell, Settings,
  Search, ArrowUpFromLine, ArrowDownToLine, Loader2, Calendar, Info,
  type LucideIcon
} from "lucide-react";
import { searchRobloxUsers } from "@/lib/roblox.functions";
import robuxIcon from "../../image1.png";
import sendRobuxIcon from "../../image2.png";
import rivalsIcon from "../../image3.png";

export const Route = createFileRoute("/")({
  component: RobloxPage,
});

type Step = "closed" | "search" | "amount" | "confirm";
type RUser = { id: number; name: string; displayName: string; avatar: string };

const PRESETS = [25, 50, 100, 200];

// Roblox-style Robux coin icon
function Robux({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <img src={robuxIcon} width={size} height={size} className={className} alt="Robux" />
  );
}

function RobloxLogo() {
  return (
    <div className="flex items-center gap-2 font-extrabold text-[22px] tracking-tight select-none">
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white text-black text-[14px] font-black leading-none">R</span>
      <span>Roblox</span>
    </div>
  );
}

const BONUS_BANNER = "https://tr.rbxcdn.com/180DAY-227c6dec8836586299536584513dd518/768/432/Image/Png/noFilter";

const SIDE_ITEMS: [LucideIcon, string][] = [
  [Home, "Home"], [User, "Profile"], [Sparkles, "Roblox Plus"],
  [MessageSquare, "Messages"], [Users, "Friends"], [UserCircle, "Avatar"],
  [Package, "Inventory"], [ArrowLeftRight, "Trade"], [UsersRound, "Communities"],
  [Newspaper, "Blog"], [Store, "Official Store"], [Gift, "Buy Gift Cards"],
];

function RobloxPage() {
  const [balance, setBalance] = useState(5561122);
  const [step, setStep] = useState<Step>("closed");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<RUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RUser | null>(null);
  const [amount, setAmount] = useState(0);
  const [customMode, setCustomMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const search = useServerFn(searchRobloxUsers);

  useEffect(() => {
    if (step !== "search") return;
    const q = query.trim();
    if (!q) { setResults([]); return; }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const r = await search({ keyword: q });
        setResults(r);
      } catch { setResults([]); }
      finally { setLoading(false); }
    }, 350);
    return () => clearTimeout(t);
  }, [query, step, search]);

  const close = () => {
    setStep("closed"); setQuery(""); setResults([]);
    setSelectedUser(null); setAmount(0); setCustomMode(false);
  };

  const handleSend = () => {
    if (!selectedUser || amount <= 0 || amount > balance) return;
    setBalance((b) => b - amount);
    setToast(`✓ Sent ${amount.toLocaleString()} Robux to ${selectedUser.displayName}`);
    setTimeout(() => setToast(null), 3500);
    close();
  };

  return (
    <div className="min-h-screen bg-[#0f1114] text-white flex flex-col" style={{ fontFamily: "'Inter','HelveticaNeue',sans-serif" }}>
      {/* Top nav */}
      <header className="h-[54px] bg-[#0a0c0f] border-b border-white/[0.06] flex items-center px-5 gap-6 sticky top-0 z-30">
        <RobloxLogo />
        <nav className="flex items-center gap-6 text-[14px] text-neutral-200">
          <a className="hover:text-white">Charts</a>
          <a className="hover:text-white">Marketplace</a>
          <a className="hover:text-white">Create</a>
          <a className="hover:text-white">Robux</a>
        </nav>
        <div className="flex-1 max-w-[420px] relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input placeholder="Search" className="w-full h-9 bg-[#191b1f] border border-white/[0.06] rounded-full pl-9 pr-3 text-[13px] outline-none focus:border-white/20 placeholder:text-neutral-500" />
        </div>
        <div className="flex items-center gap-5 ml-auto text-[13px]">
          <button className="flex items-center gap-2 hover:opacity-80">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-700 ring-1 ring-white/20" />
            <span>Cosplayer1207</span>
          </button>
          <div className="relative">
            <Bell className="w-[18px] h-[18px] text-neutral-300" />
            <span className="absolute -top-1.5 -right-2 bg-[#e51a25] text-[10px] font-bold rounded-full min-w-[16px] h-[16px] px-1 flex items-center justify-center">18</span>
          </div>
          <span className="flex items-center gap-1.5 font-semibold"><Robux size={18} /> {balance.toLocaleString()}</span>
          <Settings className="w-[18px] h-[18px] text-neutral-300" />
        </div>
      </header>

      <div className="flex flex-1">
        {/* Left rail */}
        <aside className="w-[260px] shrink-0 bg-[#0a0c0f] border-r border-white/[0.06] py-3 hidden md:block">
          <nav className="px-2 space-y-0.5 text-[14px]">
            <SideItem avatar label="Cosplayer1207" badge />
            {SIDE_ITEMS.map(([Icon, label]) => (
              <SideItem key={label} icon={<Icon className="w-[18px] h-[18px]" />} label={label} />
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 relative bg-[#0f1114]">
          {/* dotted background */}
          <div className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "linear-gradient(to bottom, black 0%, transparent 90%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 90%)",
            }} />

          <div className="relative max-w-[780px] mx-auto px-6 pt-6 pb-20">
            {/* Balance + Send/Request bar */}
            <div className="flex justify-end items-center gap-3 mb-10">
              <div className="flex items-center gap-1.5 text-[22px] font-extrabold">
                <Robux size={22} className="text-white" /> {balance.toLocaleString()}
              </div>
              <button onClick={() => setStep("search")} className="h-9 inline-flex items-center gap-1.5 bg-[#1c1f24] hover:bg-[#23272e] border border-white/[0.08] rounded-full px-4 text-[13px] font-semibold">
                <ArrowUpFromLine className="w-4 h-4" /> Send
              </button>
              <button className="h-9 inline-flex items-center gap-1.5 bg-[#1c1f24] hover:bg-[#23272e] border border-white/[0.08] rounded-full px-4 text-[13px] font-semibold">
                <ArrowDownToLine className="w-4 h-4" /> Request
              </button>
            </div>

            <h1 className="text-center text-[44px] font-extrabold tracking-tight leading-[1.1] mb-12">
              Enjoy up to 25%<br />more Robux
            </h1>

            {/* Bonus item section */}
            <h2 className="text-[18px] font-bold mb-3">Bonus item we picked for you</h2>
            <div className="rounded-2xl border border-white/[0.08] bg-[#16191e] overflow-hidden">
              {/* Banner */}
              <div className="relative h-[140px] overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${BONUS_BANNER})`, filter: "brightness(0.6)" }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #16191e 0%, rgba(22,25,30,0.6) 45%, rgba(22,25,30,0.1) 100%)" }} />
                <div className="relative h-full flex items-center px-5 gap-4">
                  <img src={rivalsIcon} alt="RIVALS" className="w-[72px] h-[72px] rounded-xl ring-1 ring-white/10 object-cover bg-black/40" />
                  <div>
                    <div className="flex items-center gap-1.5 text-[22px] font-extrabold tracking-wide">
                      RIVALS
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/40 text-[11px] font-bold text-white/70">i</span>
                    </div>
                    <div className="text-[15px] text-neutral-200">RPG Bundle!</div>
                  </div>
                </div>
              </div>
              {/* Rows */}
              <div>
                {[
                  [24000, 22500, 1500, "$199.99"],
                  [11000, 10000, 1000, "$99.99"],
                  [5250, 4500, 750, "$49.99"],
                  [2000, 1700, 300, "$19.99"],
                ].map(([rb, old, more, price]) => (
                  <RobuxRow key={rb} amount={rb as number} oldAmount={old as number} bonus={more as number} price={price as string} />
                ))}
              </div>
            </div>

            {/* Robux packages */}
            <h2 className="text-[18px] font-bold mt-10 mb-3">Robux packages</h2>
            <div className="rounded-2xl border border-white/[0.08] bg-[#16191e] overflow-hidden">
              {[
                [1000, 800, 200, "$9.99"],
                [500, 400, 100, "$4.99"],
              ].map(([rb, old, more, price]) => (
                <RobuxRow key={rb} amount={rb as number} oldAmount={old as number} bonus={more as number} price={price as string} />
              ))}
            </div>
          </div>

          {/* Modal */}
          {step !== "closed" && (
            <div className="fixed inset-0 z-40 bg-black/70 flex items-center justify-center p-4" onClick={close}>
              <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[420px] bg-[#16191e] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden">
                {step === "search" && (
                  <>
                    <ModalHeader balance={balance} onClose={close} />
                    <div className="p-5 pt-3">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search username"
                          className="w-full h-10 bg-[#1c1f24] border border-white/[0.06] rounded-full pl-9 pr-3 text-[13px] outline-none focus:border-white/20" />
                      </div>
                      <div className="mt-3 max-h-72 overflow-y-auto">
                        {loading && <div className="flex items-center gap-2 text-xs text-neutral-400 p-3"><Loader2 className="w-3 h-3 animate-spin" /> Searching…</div>}
                        {!loading && query.trim() && results.length === 0 && (
                          <p className="text-xs text-neutral-500 p-3">No users found</p>
                        )}
                        <div className="space-y-1">
                          {results.map((u) => (
                            <button key={u.id} onClick={() => { setSelectedUser(u); setStep("amount"); }}
                              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.04]">
                              {u.avatar ? (
                                <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full bg-neutral-800 object-cover" />
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-rose-600" />
                              )}
                              <div className="text-left">
                                <div className="text-sm font-semibold">{u.displayName}</div>
                                <div className="text-xs text-neutral-400">@{u.name}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {step === "amount" && selectedUser && (
                  <>
                    <ModalHeader balance={balance} onClose={close} />
                    <div className="px-6 pt-4 pb-5 flex flex-col items-center">
                      {selectedUser.avatar ? (
                        <img src={selectedUser.avatar} alt="" className="w-16 h-16 rounded-full bg-neutral-800 object-cover mb-2 ring-1 ring-white/10" />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-600 mb-2" />
                      )}
                      <div className="font-semibold text-[15px] mb-4">{selectedUser.displayName}</div>
                      <div className="flex items-center gap-2 mb-5">
                        <Robux size={36} />
                        {customMode ? (
                          <input autoFocus type="number" value={amount || ""}
                            onChange={(e) => setAmount(Math.max(0, parseInt(e.target.value, 10) || 0))}
                            className="text-[40px] font-extrabold bg-transparent border-b border-neutral-700 outline-none w-48 text-center" placeholder="0" />
                        ) : (
                          <button onClick={() => { setCustomMode(true); setAmount(0); }}
                            className="text-[40px] font-extrabold hover:text-indigo-400" title="Click to enter custom amount">
                            {amount.toLocaleString()}
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-2 w-full mb-5">
                        {PRESETS.map((v) => (
                          <button key={v} onClick={() => { setAmount(v); setCustomMode(false); }}
                            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition ${amount === v && !customMode ? "bg-white text-black" : "bg-[#1c1f24] hover:bg-[#23272e]"}`}>
                            <Robux size={16} /> {v}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="px-6 pb-5">
                      {amount > balance && <p className="text-xs text-red-400 mb-2 text-center">Not enough Robux</p>}
                      <button disabled={amount <= 0 || amount > balance} onClick={() => setStep("confirm")}
                        className="w-full h-11 rounded-full bg-white text-black hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-500 font-bold text-[14px]">
                        Next
                      </button>
                      <p className="text-[11px] text-neutral-500 mt-3 text-center">Robux are sent instantly with no fees</p>
                    </div>
                  </>
                )}

                {step === "confirm" && selectedUser && (
                  <>
                    <ModalHeader balance={balance} onClose={close} />
                    <div className="p-4 space-y-3">
                      <div className="bg-[#1c1f24] rounded-2xl p-5 flex flex-col items-center">
                        {selectedUser.avatar ? (
                          <img src={selectedUser.avatar} alt="" className="w-16 h-16 rounded-full object-cover mb-2 ring-1 ring-white/10" />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-600 mb-2" />
                        )}
                        <div className="font-semibold">{selectedUser.displayName}</div>
                        <div className="text-xs text-neutral-400 mb-3">@{selectedUser.name}</div>
                        <div className="flex items-center gap-4 text-xs text-neutral-300 mb-2">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> New friend</span>
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> 11 mutual Friends</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-neutral-400">
                          <Info className="w-3.5 h-3.5" /> Joined in 2025
                        </div>
                      </div>
                      <div className="bg-[#1c1f24] rounded-2xl py-5 flex items-center justify-center gap-2">
                        <Robux size={32} />
                        <span className="text-[32px] font-extrabold">{amount.toLocaleString()}</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={handleSend} className="flex-1 h-11 rounded-full bg-white text-black hover:bg-neutral-200 font-bold">Send</button>
                        <button onClick={() => setStep("amount")} className="flex-1 h-11 rounded-full bg-[#1c1f24] hover:bg-[#23272e] font-bold">Edit</button>
                      </div>
                      <p className="text-[11px] text-neutral-500 px-1">
                        You need an age check or parental consent to send Robux. Once you send, you cannot cancel.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {toast && (
            <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 font-semibold">
              {toast}
            </div>
          )}

          {/* Chat widget */}
          <div className="fixed bottom-0 right-6 z-30">
            <button className="flex items-center gap-2 bg-[#1c1f24] hover:bg-[#23272e] border border-white/[0.08] border-b-0 rounded-t-xl px-4 py-2 text-[13px] font-semibold">
              <MessageSquare className="w-4 h-4" /> Chat
              <span className="bg-neutral-600 text-[10px] rounded-full w-4 h-4 flex items-center justify-center">1</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

function SideItem({ icon, label, badge, avatar }: { icon?: React.ReactNode; label: string; badge?: boolean; avatar?: boolean }) {
  return (
    <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/[0.05] text-neutral-100 cursor-pointer">
      <span className="w-7 h-7 flex items-center justify-center">
        {avatar ? <span className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-700 ring-1 ring-white/15" /> : icon}
      </span>
      <span className="flex-1 truncate">{label}</span>
      {badge && <Sparkles className="w-3.5 h-3.5 text-indigo-400" />}
    </a>
  );
}

function RobuxRow({ amount, oldAmount, bonus, price }: { amount: number; oldAmount: number; bonus: number; price: string }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-t border-white/[0.05] first:border-t-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 min-w-[120px]">
          <Robux size={22} />
          <span className="text-[22px] font-extrabold leading-none">{amount.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 text-neutral-500 relative">
          <Robux size={16} />
          <span className="text-[14px] line-through">{oldAmount.toLocaleString()}</span>
        </div>
        <div className="hidden md:inline-flex items-center rounded-full border border-white/[0.12] px-3 py-1 text-[11px] font-semibold text-neutral-300">
          + {bonus.toLocaleString()} more
        </div>
      </div>
      <button className="h-9 px-5 rounded-full bg-white text-black hover:bg-neutral-200 text-[13px] font-bold">
        {price}
      </button>
    </div>
  );
}

function ModalHeader({ balance, onClose }: { balance: number; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
      <div className="flex items-center gap-2.5 font-bold text-[15px]">
        <img src={sendRobuxIcon} className="w-6 h-6 object-contain" alt="" />
        <span>Send Robux</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-neutral-200">
        <span className="flex items-center gap-1 font-semibold"><Robux size={16} /> {balance.toLocaleString()}</span>
        <button onClick={onClose} className="hover:text-white text-neutral-400"><X className="w-5 h-5" /></button>
      </div>
    </div>
  );
}
