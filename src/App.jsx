import { useState } from 'react'
import { Copy, Sparkles, MessageSquare, Zap, ChevronDown } from 'lucide-react'

function App() {
  const [brainrot, setBrainrot] = useState('');
  const [rarity, setRarity] = useState('Infinity');
  const [mutations, setMutations] = useState('');
  
  // Title & Description States
  const [generatedTitle, setGeneratedTitle] = useState('');
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [copiedTitle, setCopiedTitle] = useState(false);
  const [copiedDesc, setCopiedDesc] = useState(false);
  
  // AI Chat States
  const [customerMessage, setCustomerMessage] = useState('');
  const [tone, setTone] = useState('Firm (Set boundaries)');
  const [aiReply, setAiReply] = useState('');
  const [copiedReply, setCopiedReply] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerateOffer = () => {
    const nameUpper = brainrot.toUpperCase() || 'ITEM NAME';
    const rarityUpper = rarity.toUpperCase();
    const mutsArray = mutations ? mutations.split(',').map(m => m.trim()).filter(Boolean) : ['No'];
    
    const pipeMuts = mutsArray.join(' | ');
    const slashMuts = mutsArray.join(' / ');
    
    let ampMuts = mutsArray[0];
    if (mutsArray.length > 1) {
      const last = mutsArray.pop();
      ampMuts = mutsArray.join(', ') + ' & ' + last;
    }
    
    const title = `🔥 ${nameUpper} ${rarityUpper} 🔥 ${pipeMuts} Mutations | Clean | Fast Private Server Delivery`;
    setGeneratedTitle(title);

    const desc = `🔥 ${nameUpper} ${rarityUpper} – ${slashMuts} Mutations 🔥\n\nFast and smooth delivery ✅\n\n━━━━━━━━━━━━━━━━━━\n📦 ITEM DELIVERY INSTRUCTIONS\n\n➊ After payment, please provide your Roblox username for verification.\n➋ I will add you as a friend on Roblox.\n➌ Once accepted, you can join my private server directly for the trade.\n\n━━━━━━━━━━━━━━━━━━\n🛡️ IMPORTANT NOTES\n\n• 100% Clean Item (NOT DUPED / NOT EXPLOITED / NO HACKS)\n• Personally farmed and obtained through gameplay\n• Available in ${ampMuts} Mutations\n• Different sizes may be available (message first to confirm stock)\n• Safe and secure private server transaction\n• Fast response and reliable seller\n\n━━━━━━━━━━━━━━━━━━\n\nThank you for your purchase!\nMessage me if you have any questions 🙂`;
    setGeneratedDescription(desc);
  };

  const handleCopyTitle = async () => {
    await navigator.clipboard.writeText(generatedTitle);
    setCopiedTitle(true); setTimeout(() => setCopiedTitle(false), 2000);
  };
  const handleCopyDesc = async () => {
    await navigator.clipboard.writeText(generatedDescription);
    setCopiedDesc(true); setTimeout(() => setCopiedDesc(false), 2000);
  };
  const handleCopyReply = async () => {
    await navigator.clipboard.writeText(aiReply);
    setCopiedReply(true); setTimeout(() => setCopiedReply(false), 2000);
  };

  const handleGenerateReply = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://roblox-seller-api.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerMessage, tone })
      });
      const data = await response.json();
      setAiReply(data.reply);
    } catch (error) {
      setAiReply("Error connecting to server. Please ensure the backend is running.");
    }
    setLoading(false);
  };

  // Modern UI Classes
  const inputContainer = "relative bg-[#15141f] border border-white/5 rounded-2xl focus-within:border-purple-500/50 focus-within:ring-1 focus-within:ring-purple-500/50 transition-all duration-300";
  const inputStyle = "w-full bg-transparent p-4 text-white placeholder-slate-500 outline-none rounded-2xl appearance-none";
  const labelStyle = "block text-sm font-medium text-slate-400 mb-2 ml-1";
  const neonButton = "w-full relative group overflow-hidden rounded-2xl p-[1px]";
  const neonButtonInner = "relative w-full bg-[#15141f] group-hover:bg-opacity-0 transition-all duration-300 rounded-2xl py-4 px-6 font-bold text-white flex items-center justify-center gap-2";

  return (
    <div className="min-h-screen p-6 md:p-12 flex justify-center relative z-0">
      
      {/* Abstract Glowing Background Orbs (From your reference image) */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] -z-10 pointer-events-none"></div>
      <div className="fixed top-[40%] left-[50%] w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[150px] -z-10 pointer-events-none transform -translate-x-1/2"></div>

      <div className="w-full max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <header className="mb-16 text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              Seller <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Toolkit.</span>
            </h1>
          </div>
          <p className="text-slate-400 text-lg">Creating your listings and replies in a unique way</p>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          {/* SECTION 1: OFFER GENERATOR */}
          <section className="bg-[#111018]/80 backdrop-blur-xl rounded-[2rem] border border-white/5 p-8 shadow-2xl relative overflow-hidden group">
            {/* Subtle accent line at top of card */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-transparent opacity-50"></div>
            
            <div className="flex items-center mb-8">
              <div className="p-3 rounded-2xl bg-[#1a1926] border border-white/5 mr-4 text-purple-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-wide">Listing Setup</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className={labelStyle}>Item Name</label>
                <div className={inputContainer}>
                  <input placeholder="e.g., Meta Technetta" value={brainrot} onChange={e => setBrainrot(e.target.value)} className={inputStyle} />
                </div>
              </div>
              
              <div>
                <label className={labelStyle}>Rarity</label>
                <div className={inputContainer}>
                  <select value={rarity} onChange={e => setRarity(e.target.value)} className={inputStyle}>
                    <option className="bg-[#15141f]">Infinity</option>
                    <option className="bg-[#15141f]">Divine</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none w-5 h-5" />
                </div>
              </div>
              
              <div>
                <label className={labelStyle}>Mutations</label>
                <div className={inputContainer}>
                  <input placeholder="e.g., Diamond, Emerald, Normal" value={mutations} onChange={e => setMutations(e.target.value)} className={inputStyle} />
                </div>
              </div>

              {/* Gradient Neon Button */}
              <button onClick={handleGenerateOffer} className={neonButton}>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500 rounded-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>
                <div className={neonButtonInner}>
                  <Sparkles className="w-5 h-5" /> Generate Output
                </div>
              </button>

              {generatedTitle && (
                <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-5 bg-[#0c0b10] rounded-2xl border border-white/5">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-3 block">📝 Title</span>
                    <p className="text-white text-sm leading-relaxed font-mono bg-[#15141f] p-4 rounded-xl mb-4 break-words">{generatedTitle}</p>
                    <button onClick={handleCopyTitle} className={`w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${copiedTitle ? 'bg-green-500/20 text-green-400' : 'bg-[#1a1926] hover:bg-[#222033] text-white'}`}>
                      <Copy className="w-4 h-4" /> {copiedTitle ? 'Copied!' : 'Copy Title'}
                    </button>
                  </div>

                  <div className="p-5 bg-[#0c0b10] rounded-2xl border border-white/5">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-3 block">📋 Description</span>
                    <div className="bg-[#15141f] p-4 rounded-xl mb-4 max-h-64 overflow-y-auto">
                      <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{generatedDescription}</p>
                    </div>
                    <button onClick={handleCopyDesc} className={`w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${copiedDesc ? 'bg-green-500/20 text-green-400' : 'bg-[#1a1926] hover:bg-[#222033] text-white'}`}>
                      <Copy className="w-4 h-4" /> {copiedDesc ? 'Copied!' : 'Copy Description'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* SECTION 2: CHAT ASSISTANT */}
          <section className="bg-[#111018]/80 backdrop-blur-xl rounded-[2rem] border border-white/5 p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-transparent opacity-50"></div>
            
            <div className="flex items-center mb-8">
              <div className="p-3 rounded-2xl bg-[#1a1926] border border-white/5 mr-4 text-cyan-400">
                <Zap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-wide">Smart AI Reply</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className={labelStyle}>Customer Message</label>
                <div className={inputContainer}>
                  <textarea placeholder='"Can you do 4k robux instead?"' value={customerMessage} onChange={e => setCustomerMessage(e.target.value)} className={`${inputStyle} h-36 resize-none`} />
                </div>
              </div>
              
              <div>
                <label className={labelStyle}>AI Tone</label>
                <div className={inputContainer}>
                  <select value={tone} onChange={e => setTone(e.target.value)} className={inputStyle}>
                    <option className="bg-[#15141f]">Firm (Set boundaries)</option>
                    <option className="bg-[#15141f]">Professional (Polite & strictly business)</option>
                    <option className="bg-[#15141f]">Casual (Like a Discord message)</option>
                    <option className="bg-[#15141f]">Friendly (Warm & accommodating)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none w-5 h-5" />
                </div>
              </div>

              <button onClick={handleGenerateReply} disabled={loading || !customerMessage.trim()} className={`${neonButton} ${loading || !customerMessage.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>
                <div className={neonButtonInner}>
                  <Zap className="w-5 h-5" /> {loading ? 'Generating...' : 'Generate Reply'}
                </div>
              </button>

              {aiReply && (
                <div className="mt-8 p-5 bg-[#0c0b10] rounded-2xl border border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3 block">💬 AI Suggestion</span>
                  <p className="text-slate-300 text-sm leading-relaxed bg-[#15141f] p-4 rounded-xl mb-4 whitespace-pre-wrap">{aiReply}</p>
                  <button onClick={handleCopyReply} className={`w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${copiedReply ? 'bg-green-500/20 text-green-400' : 'bg-[#1a1926] hover:bg-[#222033] text-white'}`}>
                    <Copy className="w-4 h-4" /> {copiedReply ? 'Copied!' : 'Copy Reply'}
                  </button>
                </div>
              )}
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default App