import React, { useState } from 'react';
import { KkamakiCharacter } from '../KkamakiCharacter';
import { DaycareBuilding, NeighborhoodTree, FlowerBed } from '../SceneryGraphics';
import { Sparkles, ArrowRight, CheckCircle, Search, HelpCircle } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface Stage2Props {
  onNext: () => void;
}

export const Stage2FindKkamaki: React.FC<Stage2Props> = ({ onNext }) => {
  const [isFound, setIsFound] = useState(false);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const handleCorrectClick = () => {
    if (isFound) return;
    setIsFound(true);
    setHintMessage(null);
    soundManager.playCrow();
    setTimeout(() => {
      soundManager.playCorrect();
    }, 300);
    soundManager.speak("찾았다! 까막이는 높은 곳에서 동네를 살펴보고 있었어요.");
  };

  const handleWrongClick = (locationName: string) => {
    if (isFound) return;
    soundManager.playHint();
    setHintMessage(`여기는 ${locationName}이에요! 까막이는 하늘 높이 전깃줄이나 지붕 위에 앉아 있어요.`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Question Prompt Banner */}
      <div className="w-full bg-white/80 rounded-3xl p-4 sm:p-5 border-4 border-[#E2DCC8] shadow-sm mb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#4A5568] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A4238]">
              동네 높은 곳에서 내려다보고 있는 까막이를 찾아볼까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium mt-0.5">
              아이들이 하늘이나 높은 곳을 가리키면, 해당 위치를 콕 클릭해 주세요!
            </p>
          </div>
        </div>

        {/* Status Indicator */}
        {isFound ? (
          <div className="bg-[#E6FFFA] border-2 border-[#38B2AC] text-[#234E52] px-4 py-2 rounded-2xl child-font text-2xl font-bold flex items-center gap-2 shrink-0 animate-bounce">
            <CheckCircle className="w-6 h-6 text-[#319795]" />
            <span>까막이 발견 완료!</span>
          </div>
        ) : (
          <div className="bg-[#F7FAFC] border-2 border-[#CBD5E0] text-[#718096] px-4 py-2 rounded-2xl child-font text-xl font-bold shrink-0 flex items-center gap-1.5">
            <HelpCircle className="w-5 h-5 text-[#4A5568]" />
            <span>높은 곳을 찾아 클릭하세요</span>
          </div>
        )}
      </div>

      {/* Interactive Scene Viewport with Geometric Balance styling */}
      <div className="w-full bg-[#BEE3F8] rounded-[32px] border-4 border-[#4A4238] shadow-xl relative overflow-hidden h-[420px] sm:h-[480px] select-none">
        {/* Soft Fluffy Clouds in Sky */}
        <div className="absolute top-4 left-16 w-32 h-12 bg-white/80 rounded-full blur-xs pointer-events-none" />
        <div className="absolute top-8 right-24 w-40 h-14 bg-white/75 rounded-full blur-xs pointer-events-none" />

        {/* Electric Wire lines across top sky */}
        <svg viewBox="0 0 1000 200" className="absolute top-0 left-0 w-full h-44 z-10 pointer-events-none" preserveAspectRatio="none">
          <path d="M0 60 Q500 110 1000 50" stroke="#2D3748" strokeWidth="3.5" fill="none" />
          <path d="M0 80 Q500 130 1000 70" stroke="#4A5568" strokeWidth="3" fill="none" opacity="0.8" />
        </svg>

        {/* Telephone Pole on Left */}
        <div className="absolute top-0 left-6 sm:left-12 w-5 h-full bg-[#718096] border-r-2 border-[#4A5568] z-5">
          <div className="absolute top-12 -left-6 w-18 h-3.5 bg-[#4A5568] rounded" />
          <div className="absolute top-20 -left-6 w-18 h-3.5 bg-[#4A5568] rounded" />
        </div>

        {/* Background Daycare Center */}
        <div className="absolute bottom-10 right-6 sm:right-16 z-5">
          <DaycareBuilding size={270} />
          {/* Wrong spot: Daycare door */}
          {!isFound && (
            <button
              id="spot-daycare-door"
              onClick={() => handleWrongClick('어린이집 문 앞')}
              className="absolute bottom-2 left-28 w-16 h-20 rounded-lg cursor-pointer hover:bg-white/20 active:scale-95 transition-all"
              title="어린이집 문 앞 살펴보기"
            />
          )}
        </div>

        {/* Big Tree on Left Middle */}
        <div className="absolute bottom-0 left-20 sm:left-32 z-15 pointer-events-none">
          <NeighborhoodTree size={260} />
        </div>

        {/* Ground & Grass */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#9ED468] border-t-8 border-[#86B952] z-10" />
        <div className="absolute bottom-0 left-44 w-1/2 z-20 pointer-events-none">
          <FlowerBed />
        </div>

        {/* Correct Spot: Kkamaki perched on the high telephone wire */}
        <div className="absolute top-10 sm:top-12 left-1/2 -translate-x-1/2 z-25">
          {!isFound ? (
            /* Perched Crow on wire with floating animation */
            <button
              id="spot-kkamaki-hiding"
              onClick={handleCorrectClick}
              className="relative p-2 rounded-2xl cursor-pointer group hover:scale-110 active:scale-95 transition-all focus:outline-none floating"
              title="여기에 까막이가 앉아있어요!"
            >
              <div className="transform group-hover:-translate-y-2 transition-transform duration-200">
                <KkamakiCharacter pose="perched" size={110} />
              </div>
              <span className="absolute top-0 right-2 w-4 h-4 bg-white rounded-full animate-ping opacity-75" />
            </button>
          ) : (
            /* Found: Kkamaki spreads wings flapping */
            <div className="relative animate-in zoom-in-75 duration-500 flex flex-col items-center">
              <div className="absolute -top-12 flex items-center gap-1.5 bg-[#2D3748] text-white px-4 py-1.5 rounded-full shadow-xl border-2 border-white animate-bounce">
                <Sparkles className="w-5 h-5 text-[#ECC94B]" />
                <span className="child-font text-2xl font-bold">까악 까악~! 찾았다!</span>
              </div>
              <KkamakiCharacter pose="flapping" size={160} />
            </div>
          )}
        </div>

        {/* Wrong spot 1: Low Tree base */}
        <button
          id="spot-tree-bottom"
          onClick={() => handleWrongClick('나무 아래')}
          className="absolute bottom-6 left-36 w-24 h-16 rounded-xl cursor-pointer hover:bg-white/10 active:scale-95 transition-all z-20"
          title="나무 아래 살펴보기"
        />

        {/* Wrong spot 2: Ground Grass */}
        <button
          id="spot-ground-grass"
          onClick={() => handleWrongClick('놀이터 바닥')}
          className="absolute bottom-2 left-2/3 w-28 h-12 rounded-xl cursor-pointer hover:bg-white/10 active:scale-95 transition-all z-20"
          title="바닥 잔디 살펴보기"
        />

        {/* Soft Feedback Bubble */}
        {hintMessage && !isFound && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/95 border-4 border-[#4A4238] text-[#4A4238] px-6 py-3 rounded-[32px] shadow-xl z-30 child-font text-2xl animate-in fade-in slide-in-from-top duration-300 flex items-center gap-2">
            <span>🐦 {hintMessage}</span>
          </div>
        )}
      </div>

      {/* Found Explanation Card & Next Action */}
      {isFound ? (
        <div className="w-full mt-5 bg-white/90 border-4 border-[#E2DCC8] rounded-[32px] p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 bg-[#4A5568] text-white rounded-2xl flex items-center justify-center child-font text-3xl font-bold shrink-0 shadow-md border-2 border-white">
              🦅
            </div>
            <div>
              <p className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">
                “찾았다! 까막이는 높은 곳에서 동네를 살펴보고 있었어요.”
              </p>
              <p className="text-xs sm:text-sm text-[#718096] font-medium mt-1">
                까막이는 눈이 반짝반짝하고 똑똑해서, 높은 전깃줄 위에서 동네 친구들을 잘 내려다보아요.
              </p>
            </div>
          </div>

          <button
            id="btn-stage2-next"
            onClick={() => {
              soundManager.playPop();
              onNext();
            }}
            className="w-full sm:w-auto bg-[#FF6321] text-white px-10 py-3.5 rounded-3xl child-font text-3xl font-bold border-b-8 border-[#C05621] hover:translate-y-1 hover:border-b-4 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg active:translate-y-2 shrink-0"
          >
            <span>다음 단계 ▶</span>
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>
      ) : (
        <div className="w-full mt-3 text-center py-1 text-[#718096] font-medium text-xs sm:text-sm child-font text-lg">
          💡 힌트: 하늘 높이 지나가는 까만 전깃줄 위를 콕 짚어보세요!
        </div>
      )}
    </div>
  );
};
