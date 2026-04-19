import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

const DEFAULT_PROBLEM = "Write a highly optimized function to find the longest palindromic substring in a given string. Explain your approach and space/time complexity gracefully.";

export default function App() {
  const [battleState, setBattleState] = useState('idle'); // 'idle', 'battling', 'finished'
  const [problemInput, setProblemInput] = useState('');
  const [battleData, setBattleData] = useState(null);

  const handleInitiateBattle = async () => {
    let finalProblem = problemInput.trim();
    if (!finalProblem) {
      finalProblem = DEFAULT_PROBLEM;
      setProblemInput(finalProblem);
    }
    
    setBattleState('battling');

    try {
      const response = await axios.post("http://localhost:3000/invoke", {
        input: finalProblem
      });

      const data = response.data;
      console.log("Battle API Response:", data);

      setBattleData({
        problem: finalProblem,
        ...data.result
      });
      
      setBattleState('finished');
    } catch (error) {
      console.error("Error invoking battle graph:", error);
      // Revert or show error depending on preference. Going back to idle for now.
      setBattleState('idle');
    }
  };

  const resetArena = () => {
    setBattleState('idle');
    setProblemInput('');
    setBattleData(null);
  };

  const handleSuggestionClick = (text) => {
    setProblemInput(text);
  };

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd] p-8 md:p-12 xl:p-20 font-body relative overflow-x-hidden transition-all duration-700">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#2fd9f4] rounded-full blur-[180px] opacity-10 pointer-events-none transition-all duration-1000"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#fbabff] rounded-full blur-[180px] opacity-10 pointer-events-none transition-all duration-1000"></div>

      <header className="mb-12 flex flex-col items-center justify-center space-y-4 relative z-10 transition-all duration-700">
        <div className="px-4 py-1.5 rounded-full border border-[#3d494c]/40 bg-[#131b2e]/50 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-[#bcc9cd]">
          The Synthetic Colosseum
        </div>
        <h1 
          className="text-4xl md:text-5xl font-black font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#bcc9cd] cursor-pointer"
          onClick={resetArena}
        >
          AI Battle Arena
        </h1>
      </header>

      <main className="max-w-[1600px] mx-auto relative z-10 transition-all duration-700">
        
        {/* ================= IDLE STATE: HEROS & INPUT ================= */}
        {battleState === 'idle' && (
          <div className="max-w-5xl mx-auto flex flex-col items-center animate-in fade-in zoom-in duration-500 mt-16 md:mt-24">
            
            {/* Cinematic Hero Description */}
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-wide">
                Forge high-intelligence solutions.
              </h2>
              <p className="text-lg md:text-xl text-[#bcc9cd] font-light max-w-3xl mx-auto leading-relaxed">
                Pitch your most complex architectural problems and code challenges against dual state-of-the-art AI models. Witness the duel in real-time, adjudicated by an impartial synthetic Verdict Engine.
              </p>
            </div>

            {/* Sleek Command-Line Input */}
            <div className="w-full relative group max-w-4xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#2fd9f4] to-[#fbabff] rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative bg-[#060e20]/90 backdrop-blur-3xl rounded-[2rem] border border-[#3d494c]/50 p-2 flex flex-col md:flex-row items-center focus-within:border-[#2fd9f4]/50 focus-within:ring-1 focus-within:ring-[#2fd9f4]/50 transition-all duration-300 shadow-2xl">
                <div className="hidden md:flex items-center justify-center pl-6 pr-4">
                  <span className="text-[#2fd9f4] font-display font-medium text-lg">&gt;</span>
                </div>
                <input
                  type="text"
                  className="w-full h-16 md:h-18 bg-transparent text-[#dae2fd] text-lg font-light placeholder-[#bcc9cd]/40 
                             focus:outline-none px-6 md:px-2 rounded-[2rem]"
                  placeholder="Define your challenge, e.g., 'Optimize longest palindromic substring...'"
                  value={problemInput}
                  onChange={(e) => setProblemInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleInitiateBattle() }}
                />
                
                <button 
                  onClick={handleInitiateBattle}
                  className="mt-4 md:mt-0 md:ml-4 w-full md:w-auto px-8 py-4 h-14 md:h-16 rounded-3xl font-display font-bold tracking-widest text-sm uppercase overflow-hidden relative group/btn flex-shrink-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2fd9f4] to-[#00b7cf] opacity-90 group-hover/btn:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#ffffff]/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                  <span className="relative text-[#001f25]">Initiate Battle</span>
                </button>
              </div>
            </div>

            {/* Subtle Prompts/Suggestions */}
            <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm font-light text-[#bcc9cd]/70">
              <span className="opacity-60 hidden md:block mt-2 font-display uppercase tracking-widest text-xs">Simulations:</span>
              <button onClick={() => handleSuggestionClick("Build a React Hook for handling WebSocket connections with auto-reconnect.")} className="px-5 py-2 rounded-full border border-[#3d494c]/30 hover:border-[#2fd9f4]/50 transition-colors bg-[#131b2e]/30 hover:bg-[#131b2e]/60">
                WebSocket Hook
              </button>
              <button onClick={() => handleSuggestionClick("Explain the difference between optimistic and pessimistic concurrency control.")} className="px-5 py-2 rounded-full border border-[#3d494c]/30 hover:border-[#fbabff]/50 transition-colors bg-[#131b2e]/30 hover:bg-[#131b2e]/60">
                Concurrency Control
              </button>
            </div>

          </div>
        )}

        {/* ================= BATTLING STATE: LOADING ================= */}
        {battleState === 'battling' && (
          <div className="flex flex-col items-center justify-center p-20 space-y-12 animate-in fade-in duration-500 min-h-[50vh]">
            <div className="flex space-x-16 items-center">
               <div className="flex flex-col items-center space-y-4">
                 <div className="h-4 w-4 rounded-full bg-[#2fd9f4] animate-ping opacity-75"></div>
                 <div className="text-[#2fd9f4] font-display tracking-widest text-sm font-bold">Mistral THINKING</div>
               </div>
               
               <div className="h-px w-24 bg-gradient-to-r from-[#2fd9f4]/0 via-[#bcc9cd]/50 to-[#fbabff]/0"></div>

               <div className="flex flex-col items-center space-y-4">
                 <div className="h-4 w-4 rounded-full bg-[#fbabff] animate-ping opacity-75 delay-150"></div>
                 <div className="text-[#fbabff] font-display tracking-widest text-sm font-bold">Cohere  THINKING</div>
               </div>
            </div>
            
            <p className="text-[#bcc9cd]/70 font-light border border-[#3d494c]/30 px-6 py-2 rounded-full backdrop-blur-md">
              Synthesizing parameters and dispatching agents...
            </p>
          </div>
        )}

        {/* ================= FINISHED STATE: RESULTS ================= */}
        {battleState === 'finished' && battleData && (
          <div className="space-y-12 animate-in slide-in-from-bottom-8 fade-in flex flex-col items-center w-full duration-700">
            
            {/* Problem Section */}
            <section className="glass-panel w-full rounded-2xl bg-[#131b2e]/80 border-t border-[#dae2fd]/10 p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#bcc9cd]/30"></div>
              <h2 className="text-sm font-semibold tracking-widest text-[#bcc9cd] uppercase mb-4">Problem Statement</h2>
              <p className="text-xl md:text-2xl font-light text-white leading-relaxed break-words whitespace-pre-wrap">
                {battleData.problem}
              </p>
            </section>

            {/* AI Solutions Grid */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              
              {/* Solution 1 Panel */}
              <section className="glass-panel rounded-2xl bg-[#131b2e]/60 border-t border-[#2fd9f4]/20 p-8 md:p-10 flex flex-col glow-primary relative transition-transform duration-300 hover:translate-y-[-4px]">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2fd9f4] to-[#00b7cf] opacity-50 rounded-t-2xl"></div>
                
                <header className="flex justify-between items-center mb-8 border-b border-[#3d494c]/40 pb-6">
                  <div className="flex items-center space-x-3">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2fd9f4] opacity-50"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#2fd9f4]"></span>
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white">Model Mistral</h3>
                  </div>
                  <span className="px-3 py-1 bg-[#001f25] text-[#2fd9f4] rounded md text-sm font-bold tracking-wide">
                    CHALLENGER
                  </span>
                </header>
                
                <div className="flex-grow markdown-body text-[#dae2fd]">
                  <ReactMarkdown>{battleData.solution_1 || "Gathering outputs..."}</ReactMarkdown>
                </div>
              </section>

              {/* Solution 2 Panel */}
              <section className="glass-panel rounded-2xl bg-[#131b2e]/60 border-t border-[#fbabff]/20 p-8 md:p-10 flex flex-col glow-secondary relative transition-transform duration-300 hover:translate-y-[-4px]">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#fbabff] to-[#ae05c6] opacity-50 rounded-t-2xl"></div>
                
                <header className="flex justify-between items-center mb-8 border-b border-[#3d494c]/40 pb-6">
                  <div className="flex items-center space-x-3">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fbabff] opacity-50"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#fbabff]"></span>
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white">Model Cohere </h3>
                  </div>
                  <span className="px-3 py-1 bg-[#36003e] text-[#fbabff] rounded md text-sm font-bold tracking-wide">
                    CHAMPION
                  </span>
                </header>

                <div className="flex-grow markdown-body text-[#dae2fd]">
                  <ReactMarkdown>{battleData.solution_2 || "Gathering outputs..."}</ReactMarkdown>
                </div>
              </section>
            </div>

            {/* Judge Recommendation */}
            <section className="mt-16 w-full glass-panel rounded-3xl bg-[#060e20]/90 border border-[#3d494c] p-1 shadow-2xl">
              <div className="bg-[#131b2e] rounded-[22px] p-8 md:p-12 relative overflow-hidden">
                <h2 className="text-center font-display font-bold text-4xl text-white mb-12">Judge Verdict</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#3d494c]">
                  
                  {/* Judge Solution 1 */}
                  <div className="pr-0 md:pr-8 flex flex-col items-center text-center space-y-6 pt-8 md:pt-0">
                    <div className="text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-[#2fd9f4] to-[#00b7cf]">
                      {battleData.judge_recommendation?.solution1_score}<span className="text-3xl text-[#3d494c]">/10</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-3 tracking-wide">Model Mistral Evaluation</h4>
                      <p className="text-[#bcc9cd] leading-relaxed md:text-lg">
                        {battleData.judge_recommendation?.solution_1_reasoning}
                      </p>
                    </div>
                  </div>

                  {/* Judge Solution 2 */}
                  <div className="pl-0 md:pl-8 flex flex-col items-center text-center space-y-6 pt-8 md:pt-0">
                    <div className="text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-[#fbabff] to-[#ae05c6]">
                      {battleData.judge_recommendation?.solution2_score}<span className="text-3xl text-[#3d494c]">/10</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-3 tracking-wide">Model Cohere  Evaluation</h4>
                      <p className="text-[#bcc9cd] leading-relaxed md:text-lg">
                        {battleData.judge_recommendation?.solution_2_reasoning}
                      </p>
                    </div>
                  </div>
                  
                </div>

                <div className="mt-16 text-center">
                  <button 
                    onClick={resetArena}
                    className="px-8 py-3 rounded text-[#dae2fd] border border-[#3d494c] hover:bg-[#20262f] hover:border-[#dae2fd]/30 transition-all font-display tracking-widest text-sm uppercase"
                  >
                    Start New Battle
                  </button>
                </div>

              </div>
            </section>

          </div>
        )}

      </main>

    </div>
  );
}
