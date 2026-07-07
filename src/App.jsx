import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [chapter, setChapter] = useState(1);
  const [leadInput, setLeadInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const savedChapter = localStorage.getItem('detectiveChapter');
    if (savedChapter) {
      setChapter(parseInt(savedChapter, 10));
    }
  }, []);

  const advanceChapter = (newChapter) => {
    setChapter(newChapter);
    localStorage.setItem('detectiveChapter', newChapter);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (leadInput.trim().toLowerCase() === 'svaneti') {
      setErrorMsg('');
      setLeadInput('');
      advanceChapter(2);
    } else {
      setErrorMsg('Invalid lead. Try again.');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-gray-300 font-serif flex flex-col items-center py-10 px-4">
      <div className="max-w-6xl w-full">
        <h1 className="text-4xl font-bold text-center text-red-700 tracking-widest mb-8 border-b border-red-900 pb-4 uppercase">Detective Dashboard</h1>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <main className="flex-1 w-full">
            {chapter === 1 && (
              <div className="bg-stone-200 text-stone-900 p-8 shadow-2xl rounded-sm transform md:-rotate-1 border border-stone-300">
                <div className="border-b-4 border-stone-900 pb-4 mb-6">
                  <h2 className="text-5xl font-black text-center font-serif leading-tight">Climber Found Dead on Gonio Trail</h2>
                  <p className="text-center text-sm font-bold mt-2 uppercase tracking-widest border-t border-b border-stone-900 py-1">The Daily Chronicle • Vol. CLIV • Oct 14th</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 mb-6">
                  <div className="lg:w-1/2">
                    <div className="w-full h-64 bg-gray-500 rounded flex items-center justify-center overflow-hidden grayscale blur-[2px] mb-2 border-2 border-stone-400">
                      <span className="text-gray-300 text-xl font-bold tracking-widest">CRIME SCENE PHOTO</span>
                    </div>
                    <p className="text-xs italic text-stone-600 text-center">Body found at the foot of Gonio trail cliff.</p>
                  </div>

                  <div className="lg:w-1/2 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-3 border-b-2 border-stone-900 inline-block">Key Facts</h3>
                      <ul className="list-disc list-inside space-y-2 font-medium">
                        <li><strong>Victim:</strong> Maxim Volkov, 31</li>
                        <li><strong>Occupation:</strong> Co-owner, 'Vertical' Climbing Center (Batumi)</li>
                        <li><strong>Status:</strong> Police suspect an accident; family suspects foul play.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="border-t-2 border-stone-900 pt-6">
                  <h3 className="text-2xl font-bold mb-4">Interviews & Quotes</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-stone-100 p-4 border border-stone-300">
                      <h4 className="font-bold text-stone-800 border-b border-stone-300 mb-2">Helena Volkova (Sister)</h4>
                      <p className="italic text-sm">"Max didn't just fall. He was the best climber I knew. Someone did this to him."</p>
                    </div>
                    <div className="bg-stone-100 p-4 border border-stone-300">
                      <h4 className="font-bold text-stone-800 border-b border-stone-300 mb-2">Maria Volkova (Wife)</h4>
                      <p className="italic text-sm">"We had our problems, like any couple. But he loved climbing more than anything."</p>
                    </div>
                    <div className="bg-stone-100 p-4 border border-stone-300">
                      <h4 className="font-bold text-stone-800 border-b border-stone-300 mb-2">Sergey Kashin (Partner)</h4>
                      <p className="italic text-sm">"A tragic accident. The business will be hard to run without him, but we'll manage."</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 bg-stone-300 p-4 italic text-sm border-l-4 border-stone-600">
                  <p><strong>Note from the editor:</strong> In his last interview before his death, Volkov mentioned his first real ascent was to <strong>"Svaneti"</strong>, following in the footsteps of his idol.</p>
                </div>
              </div>
            )}

            {chapter === 2 && (
              <div className="bg-zinc-900 p-8 shadow-2xl rounded-sm border border-zinc-800 w-full animate-fade-in font-sans">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-100 mb-2 tracking-widest uppercase">Chapter 2</h2>
                  <h3 className="text-xl text-red-600 italic">The Witness Interrogations</h3>
                  <div className="w-24 h-1 bg-red-800 mx-auto mt-4"></div>
                </div>

                <div className="space-y-6 text-gray-300 leading-relaxed">
                  <p>
                    Your discovery of "Svaneti" as the key location opens up new avenues. You pull up the interrogation files for the main suspects. The tension is palpable in the transcripts.
                  </p>

                  <div className="bg-zinc-950 p-4 rounded border-l-4 border-zinc-700">
                    <p className="text-sm font-mono text-zinc-500 mb-2">TRANSCRIPT_EXCERPT_01 // S.KASHIN</p>
                    <p className="italic">"Look, I didn't want to bring this up, but Max owed people money. Bad people. Svaneti wasn't just a climbing trip, he was looking for a way out."</p>
                  </div>

                  <p className="text-sm text-zinc-400 mt-4 text-center">More files pending decryption...</p>
                </div>

                <div className="mt-10 text-center">
                  <button
                    onClick={() => advanceChapter(1)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-gray-300 font-bold py-2 px-6 rounded transition-colors border border-zinc-700 text-sm tracking-wide"
                  >
                    Return to Case Files (Restart)
                  </button>
                </div>
              </div>
            )}
          </main>

          <aside className="w-full md:w-80 bg-zinc-900 border border-zinc-800 rounded p-6 shadow-xl shrink-0 font-sans">
            <h2 className="text-xl font-bold text-red-600 mb-4 border-b border-zinc-800 pb-2 uppercase tracking-wide font-serif">Investigation Notes</h2>
            <p className="text-sm text-gray-400 mb-6">Review the case file. Look for key locations, names, or clues that might uncover the truth.</p>

            {chapter === 1 && (
              <form onSubmit={handleLeadSubmit} className="flex flex-col gap-3">
                <label htmlFor="leadInput" className="text-sm font-semibold text-gray-300">Enter Lead / Unlock Next Clue:</label>
                <input
                  type="text"
                  id="leadInput"
                  value={leadInput}
                  onChange={(e) => setLeadInput(e.target.value)}
                  placeholder="Type clue here..."
                  className="bg-zinc-800 border border-zinc-700 rounded p-2 text-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-colors"
                  autoComplete="off"
                />
                {errorMsg && <p className="text-red-500 text-xs mt-1">{errorMsg}</p>}
                <button
                  type="submit"
                  className="bg-red-900 hover:bg-red-800 text-white font-bold py-2 px-4 rounded transition-colors mt-2"
                >
                  Investigate
                </button>
              </form>
            )}

            {chapter === 2 && (
              <div className="text-green-500 text-sm p-3 bg-zinc-800 rounded border border-green-900">
                <p className="font-bold mb-1 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Lead Confirmed: SVANETI
                </p>
                <p className="text-gray-400">New clues unlocked. Proceed to interrogations.</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;
