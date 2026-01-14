import React, { useState, useEffect } from 'react';
import { PenTool, MessageSquare, Heart, Clock, AlertCircle, Sparkles, Feather, X, Type, Globe, Timer, Languages, Coffee, ExternalLink, Info } from 'lucide-react';

// NOT: Bu kod Canvas önizlemesi için DEMO modundadır.
// Gerçek Firebase bağlantısı için rehberdeki adımları takip edin.

export default function App() {
  const [view, setView] = useState('feed'); // 'feed', 'write'
  const [showSupport, setShowSupport] = useState(false); // Support modal state
  const [showManifesto, setShowManifesto] = useState(false); // Manifesto modal state
  const [timeLeft, setTimeLeft] = useState('');
  
  // 1. Veri State'i (Demo Verileri)
  const [stories, setStories] = useState([
    {
      id: 1,
      title: "The Midnight Train",
      content: "I boarded the train at 11:55 PM, expecting an empty carriage. Instead, I found a jazz band playing silently. No sound, just movement. They bowed as I sat down. When I blinked, they were gone, leaving only a single trumpet on the seat.",
      translation: "Trene gece 23:55'te bindim, vagonun boş olmasını bekliyordum. Bunun yerine sessizce çalan bir caz grubu buldum. Ses yok, sadece hareket. Ben otururken eğildiler. Gözümü kırptığımda gitmişlerdi, koltukta sadece tek bir trompet kalmıştı.",
      date: "2 HOURS AGO",
      likes: 84,
      avatarColor: "bg-[#C05636]", 
      lang: "en",
      showTranslation: false
    },
    {
      id: 2,
      title: "Kaybolan Çoraplar",
      content: "Çamaşır makinesinin arkasında bir portal olduğuna eminim artık. Her yıkamada bir teki kaybolan çoraplarımın başka bir evrende mutlu bir hayat sürdüğüne inanmak istiyorum. Belki de orada çoraplar insanları giyiyordur?",
      translation: "I am sure now that there is a portal behind the washing machine. I want to believe that my socks, one of which disappears in every wash, are living a happy life in another universe. Maybe socks wear people there?",
      date: "5 HOURS AGO",
      likes: 42,
      avatarColor: "bg-[#4A6C6F]", 
      lang: "tr",
      showTranslation: false
    }
  ]);
  
  const [newStory, setNewStory] = useState({ title: '', content: '' });
  const [sentenceCount, setSentenceCount] = useState(0);

  // Geri Sayım Sayacı
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setUTCHours(24, 0, 0, 0);
      const diff = tomorrow - now;
      
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      
      setTimeLeft(`${hours}h ${minutes}m`);
    };
    updateTimer();
    const interval = setInterval(updateTimer, 60000); 
    return () => clearInterval(interval);
  }, []);

  const countSentences = (text) => {
    if (!text) return 0;
    const matches = text.match(/[^\.!\?。！？]+[\.!\?。！？]+/g);
    return matches ? matches.length : 0;
  };

  const handleContentChange = (e) => {
    const text = e.target.value;
    setNewStory({ ...newStory, content: text });
    setSentenceCount(countSentences(text));
  };

  const toggleTranslation = (id) => {
    setStories(stories.map(story => 
      story.id === id ? { ...story, showTranslation: !story.showTranslation } : story
    ));
  };

  // 4. Hikaye Gönderme Fonksiyonunu (Demo Versiyonu)
  const handleSubmit = () => {
    if (!newStory.title.trim() || !newStory.content.trim()) return;
    
    // Rastgele renk seçimi
    const colors = [
      "bg-[#C05636]", "bg-[#D4A03D]", "bg-[#5D6D38]", 
      "bg-[#4A6C6F]", "bg-[#8C4B4B]", "bg-[#5C4B51]"
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const story = {
      id: Date.now(),
      title: newStory.title,
      content: newStory.content,
      translation: "Translation not available in demo mode.",
      date: "JUST NOW",
      likes: 0,
      avatarColor: randomColor,
      lang: "auto",
      showTranslation: false
    };
      
    setStories([story, ...stories]);
    setNewStory({ title: '', content: '' });
    setSentenceCount(0);
    setView('feed');
  };

  return (
    <div className="min-h-screen bg-[#F2E8D5] font-serif text-[#2C241B]">
      
      {/* Manifesto/About Modal */}
      {showManifesto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C241B]/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#F9F4E8] border-2 border-[#2C241B] p-8 max-w-lg w-full shadow-[12px_12px_0px_0px_rgba(44,36,27,1)] relative rotate-1">
            <button 
              onClick={() => setShowManifesto(false)}
              className="absolute top-4 right-4 p-1 hover:bg-[#E6DCC9] transition-colors border-2 border-transparent hover:border-[#2C241B]"
            >
              <X size={24} className="text-[#2C241B]" />
            </button>
            
            <div className="space-y-6">
              <div className="border-b-2 border-[#2C241B] pb-4 mb-6">
                 <h3 className="text-4xl font-black text-[#C05636] uppercase tracking-tighter transform -rotate-2">Manifesto</h3>
              </div>
              
              <div className="space-y-4 text-lg leading-relaxed font-medium">
                <p>
                  <span className="font-bold text-[#C05636]">"The internet remembers everything. We don't."</span>
                </p>
                <p>
                  Here, you are a ghost. No names, no profiles, no history.
                </p>
                <p>
                  Speak in your mother tongue. Every language is welcome here.
                </p>
                <p>
                  You have <span className="bg-[#2C241B] text-[#F2E8D5] px-1">50 sentences</span> to speak your truth. 
                  At midnight, the slate is wiped clean. Like a whisper in a crowded jazz club—heard once, felt deeply, then gone forever.
                </p>
                <p className="font-bold italic">
                  Write without fear.
                </p>
              </div>

              <div className="pt-6 mt-4 border-t-2 border-[#2C241B]/20 border-dashed flex justify-center">
                <button 
                  onClick={() => { setShowManifesto(false); setView('write'); }}
                  className="px-8 py-3 bg-[#2C241B] text-[#F2E8D5] font-bold uppercase tracking-widest hover:bg-[#4A3B2C] shadow-[4px_4px_0px_0px_rgba(192,86,54,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  Start Writing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {showSupport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C241B]/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#F9F4E8] border-2 border-[#2C241B] p-8 max-w-md w-full shadow-[8px_8px_0px_0px_rgba(192,86,54,1)] relative">
            <button 
              onClick={() => setShowSupport(false)}
              className="absolute top-4 right-4 p-1 hover:bg-[#E6DCC9] transition-colors"
            >
              <X size={24} className="text-[#2C241B]" />
            </button>
            
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 bg-[#C05636] text-[#F2E8D5] flex items-center justify-center rounded-full border-2 border-[#2C241B]">
                <Coffee size={32} />
              </div>
              
              <div>
                <h3 className="text-2xl font-black text-[#2C241B] uppercase tracking-tight mb-2">Keep the Stories Alive</h3>
                <p className="text-[#2C241B]/80 font-serif leading-relaxed">
                  "50 Sentences" is a free, independent space for anonymous expression. Your support helps cover server costs and keeps the platform ad-free.
                </p>
              </div>

              <a 
                href="#" 
                target="_blank" 
                className="w-full py-4 bg-[#D4A03D] hover:bg-[#B8862D] text-[#2C241B] font-bold uppercase tracking-widest border-2 border-[#2C241B] shadow-[4px_4px_0px_0px_rgba(44,36,27,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center gap-2 transition-all"
              >
                <span>Buy Me a Coffee</span>
                <ExternalLink size={16} />
              </a>
              
              <div className="text-xs font-mono text-[#2C241B]/40 uppercase tracking-widest">
                Thank you for reading & writing.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Header */}
      <header className="sticky top-0 z-10 bg-[#F2E8D5] border-b-2 border-[#2C241B]">
        <div className="max-w-2xl mx-auto px-4 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView('feed')}
          >
            <div className="w-10 h-10 bg-[#C05636] border-2 border-[#2C241B] text-[#F2E8D5] rounded-none flex items-center justify-center transform group-hover:-rotate-6 transition-transform shadow-[4px_4px_0px_0px_rgba(44,36,27,1)]">
              <Type size={24} />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-black tracking-tighter uppercase text-[#2C241B] leading-none">50 Sentences</h1>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#2C241B]/60 block mt-1">Global • Ephemeral</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden sm:flex flex-col items-end">
              <div className="flex items-center gap-1 text-[#C05636] font-bold text-xs uppercase tracking-widest">
                <Timer size={12} />
                <span>Wipe In</span>
              </div>
              <span className="font-mono text-lg leading-none font-bold text-[#2C241B]">{timeLeft}</span>
            </div>

            <div className="flex items-center gap-2">
               <button
                onClick={() => setShowManifesto(true)}
                className="p-2 text-[#2C241B] hover:text-[#4A6C6F] transition-colors relative group"
                title="Manifesto"
              >
                <Info size={24} />
              </button>

              <button
                onClick={() => setShowSupport(true)}
                className="p-2 text-[#2C241B] hover:text-[#C05636] transition-colors relative group"
                title="Support"
              >
                <Coffee size={24} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C05636] rounded-full animate-pulse"></span>
              </button>

              {view === 'feed' && (
                <button 
                  onClick={() => setView('write')}
                  className="px-4 sm:px-6 py-2 bg-[#2C241B] text-[#F2E8D5] text-sm font-bold tracking-widest hover:bg-[#4A3B2C] transition-all flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(192,86,54,1)] border-2 border-[#2C241B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none uppercase"
                >
                  <PenTool size={16} />
                  <span className="hidden sm:inline">Write</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Info Banner for Mobile */}
      <div className="sm:hidden bg-[#C05636] text-[#F2E8D5] text-xs font-mono font-bold text-center py-1 uppercase tracking-widest border-b-2 border-[#2C241B]">
        Data wipes in {timeLeft} • Write in any language
      </div>

      <main className="max-w-2xl mx-auto p-6">
        
        {/* WRITE SCREEN */}
        {view === 'write' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-[#F9F4E8] border-2 border-[#2C241B] p-8 shadow-[8px_8px_0px_0px_rgba(44,36,27,0.2)] relative">
              <div className="flex justify-between items-center mb-8 border-b-2 border-[#2C241B]/20 pb-4">
                <h2 className="text-3xl font-black text-[#2C241B] tracking-tight uppercase">Tell Your Story</h2>
                <button 
                  onClick={() => setView('feed')}
                  className="p-2 hover:bg-[#E6DCC9] border-2 border-transparent hover:border-[#2C241B] transition-colors"
                >
                  <X size={24} className="text-[#2C241B]" />
                </button>
              </div>

              <div className="space-y-6">
                <input
                  type="text"
                  dir="auto"
                  placeholder="TITLE (OPTIONAL)"
                  className="w-full text-2xl font-bold placeholder:text-[#2C241B]/40 border-b-2 border-[#2C241B]/20 focus:border-[#C05636] border-t-0 border-x-0 bg-transparent text-[#2C241B] px-0 py-2 focus:ring-0 uppercase font-serif tracking-wide"
                  value={newStory.title}
                  onChange={(e) => setNewStory({...newStory, title: e.target.value})}
                  maxLength={50}
                />
                
                <div className="relative">
                  <textarea
                    dir="auto"
                    placeholder="Type in English, Türkçe, Español, 日本語..."
                    className="w-full h-72 resize-none text-lg leading-loose text-[#2C241B] placeholder:text-[#2C241B]/40 border-2 border-[#2C241B]/10 focus:border-[#2C241B] focus:ring-0 p-4 bg-[#F2E8D5]/50 font-mono"
                    value={newStory.content}
                    onChange={handleContentChange}
                  />
                  
                  <div className={`absolute -bottom-3 right-4 px-4 py-1 text-xs font-bold border-2 tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    sentenceCount > 50 
                      ? 'bg-[#8C4B4B] text-[#F9F4E8] border-[#2C241B]' 
                      : sentenceCount > 40 
                        ? 'bg-[#D4A03D] text-[#2C241B] border-[#2C241B]'
                        : 'bg-[#F2E8D5] text-[#2C241B] border-[#2C241B]'
                  }`}>
                    {sentenceCount} / 50 SENTENCES
                  </div>
                </div>

                <div className="pt-8 flex justify-between items-center">
                  <div className="flex flex-col gap-1">
                    <div className="text-xs font-mono text-[#2C241B]/60 flex items-center gap-2 uppercase tracking-widest">
                      <AlertCircle size={14} />
                      <span>Anonymous</span>
                    </div>
                    <div className="text-xs font-mono text-[#2C241B]/60 flex items-center gap-2 uppercase tracking-widest">
                      <Clock size={14} />
                      <span>Vanish in 24h</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleSubmit}
                    disabled={sentenceCount > 50 || !newStory.content.trim()}
                    className={`px-8 py-3 font-bold border-2 border-[#2C241B] transition-all uppercase tracking-widest ${
                      sentenceCount > 50 || !newStory.content.trim()
                        ? 'bg-[#E6DCC9] text-[#2C241B]/40 cursor-not-allowed border-dashed'
                        : 'bg-[#C05636] text-[#F9F4E8] hover:bg-[#A84526] shadow-[4px_4px_0px_0px_rgba(44,36,27,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                    }`}
                  >
                    Publish
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FEED SCREEN */}
        {view === 'feed' && (
          <div className="space-y-8">
            {stories.length === 0 ? (
              <div className="text-center py-20 opacity-50">
                <p className="text-xl font-bold">No stories yet.</p>
                <p>Be the first ghost to whisper.</p>
              </div>
            ) : (
              stories.map(story => (
                <div 
                  key={story.id} 
                  className="bg-[#F9F4E8] border-2 border-[#2C241B] p-8 shadow-[6px_6px_0px_0px_rgba(44,36,27,0.15)] hover:shadow-[8px_8px_0px_0px_rgba(192,86,54,1)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-[#2C241B]/10 border-dashed">
                    <div className={`w-10 h-10 border-2 border-[#2C241B] ${story.avatarColor} flex items-center justify-center text-[#F9F4E8]`}>
                      <Globe size={18} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif font-black text-xl text-[#2C241B] uppercase tracking-wide leading-none mb-1" dir="auto">
                        {story.title || "UNTITLED STORY"}
                      </h3>
                      <div className="text-xs font-mono text-[#2C241B]/50 flex items-center gap-1 uppercase tracking-widest">
                        <Clock size={12} />
                        <span>{story.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative min-h-[4rem]">
                    <p className={`text-[#2C241B] text-lg leading-relaxed font-serif transition-opacity duration-300 ${story.showTranslation ? 'opacity-0 absolute inset-0' : 'opacity-100'}`} dir="auto">
                      {story.content}
                    </p>
                    <p className={`text-[#C05636] text-lg leading-relaxed font-serif transition-opacity duration-300 ${story.showTranslation ? 'opacity-100' : 'opacity-0 absolute inset-0'}`} dir="auto">
                      {story.translation || "Translation not available"}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 flex items-center justify-between border-t-2 border-[#2C241B]/5 border-dashed">
                    <button className="flex items-center gap-2 text-[#2C241B]/60 hover:text-[#8C4B4B] transition-colors text-sm font-bold uppercase tracking-wider group/btn">
                      <Heart size={18} className="group-hover/btn:fill-current transition-colors border-2 border-transparent" />
                      <span className="font-mono">{story.likes} LIKES</span>
                    </button>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => toggleTranslation(story.id)}
                        className={`flex items-center gap-2 transition-colors text-sm font-bold uppercase tracking-wider ${story.showTranslation ? 'text-[#C05636]' : 'text-[#2C241B]/60 hover:text-[#4A6C6F]'}`}
                        title="Translate"
                      >
                        <Languages size={18} />
                        <span className="font-mono hidden sm:inline">{story.showTranslation ? 'ORIGINAL' : 'TRANSLATE'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            <div className="py-12 text-center border-t-2 border-[#2C241B]/10 border-dashed mt-8">
              <p className="font-mono text-[#2C241B]/50 text-sm uppercase tracking-widest mb-4">-- END OF DAY --</p>
              <button 
                onClick={() => setView('write')}
                className="text-[#C05636] font-black hover:underline uppercase tracking-widest text-sm"
              >
                Add Your Story
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}