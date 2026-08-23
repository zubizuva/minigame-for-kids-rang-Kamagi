import React, { useState } from 'react';
import { RangiCharacter } from '../RangiCharacter';
import { BrickWall, NeighborhoodCar, FlowerBed } from '../SceneryGraphics';
import { Sparkles, ArrowRight, CheckCircle, Search, HelpCircle } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface Stage1Props {
  onNext: () => void;
}

export const Stage1FindRangi: React.FC<Stage1Props> = ({ onNext }) => {
  const [isFound, setIsFound] = useState(false);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const handleCorrectClick = () => {
    if (isFound) return;
    setIsFound(true);
    setHintMessage(null);
    soundManager.playMeow();
    setTimeout(() => {
      soundManager.playCorrect();
    }, 250);
    soundManager.speak("찾았다! 랑이가 화단 뒤를 살금살금 다니고 있었어요.");
  };

  const handleWrongClick = (locationName: string) => {
    if (isFound) return;
    soundManager.playHint();
    setHintMessage(`여기는 ${locationName}이에요! 랑이는 알록달록 꽃이 있는 화단 뒤에 숨어 있을지도 몰라요.`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      {/* Question Prompt Banner */}
      <div className="w-full bg-white/80 rounded-3xl p-4 sm:p-5 border-4 border-[#E2DCC8] shadow-sm mb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#FF9F1C] flex items-center justify-center border-2 border-white shadow-sm shrink-0">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="child-font text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A4238]">
              골목길 어딘가에 숨어 있는 랑이를 찾아볼까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] font-medium mt-0.5">
              아이들이 손으로 가리키거나 말하면, 해당 위치를 클릭해 주세요!
            </p>
          </div>
        </div>

        {/* Status Indicator */}
        {isFound ? (
          <div className="bg-[#E6FFFA] border-2 border-[#38B2AC] text-[#234E52] px-4 py-2 rounded-2xl child-font text-2xl font-bold flex items-center gap-2 shrink-0 animate-bounce">
            <CheckCircle className="w-6 h-6 text-[#319795]" />
            <span>랑이 발견 완료!</span>
          </div>
        ) : (
          <div className="bg-[#F7FAFC] border-2 border-[#CBD5E0] text-[#718096] px-4 py-2 rounded-2xl child-font text-xl font-bold shrink-0 flex items-center gap-1.5">
            <HelpCircle className="w-5 h-5 text-[#FF9F1C]" />
            <span>숨은 곳을 찾아 클릭하세요</span>
          </div>
        )}
      </div>

      {/* Interactive Scene Viewport with Geometric Balance styling */}
      <div className="w-full bg-[#BEE3F8] rounded-[32px] border-4 border-[#4A4238] shadow-xl relative overflow-hidden h-[420px] sm:h-[480px] select-none">
        {/* Background: Brick Wall & Distant Scenery */}
        <div className="absolute top-0 left-0 right-0 h-44 z-0 opacity-85">
          <BrickWall className="h-full" />
        </div>

        {/* Ground with Geometric Balance Grass tone */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-[#9ED468] border-t-8 border-[#86B952] z-0" />

        {/* Decorative Geometric House Roof on top right */}
        <div className="absolute top-2 right-12 w-28 h-20 bg-[#F6AD55] rounded-t-2xl border-2 border-[#C05621] opacity-70 pointer-events-none hidden sm:block">
          <div className="w-8 h-10 bg-[#EBF8FF] mx-auto mt-4 rounded border border-[#63B3ED]" />
        </div>

        {/* Wrong spot 1: Wall Corner */}
        <button
          id="spot-wall-corner"
          onClick={() => handleWrongClick('담장 위')}
          className="absolute top-8 left-12 w-28 h-20 rounded-xl cursor-pointer hover:bg-white/10 active:scale-95 transition-all z-10"
          title="담장 위 살펴보기"
        />

        {/* Scenery: Yellow Car */}
        <div className="absolute bottom-16 left-8 sm:left-16 z-10">
          <NeighborhoodCar size={340} />
          {/* Clickable spot behind car wheel */}
          {!isFound && (
            <button
              id="spot-car-bottom"
              onClick={() => handleWrongClick('자동차 아래')}
              className="absolute bottom-0 left-12 w-24 h-12 rounded-lg cursor-pointer hover:bg-amber-400/20 active:scale-95 transition-all"
              title="자동차 아래 살펴보기"
            />
          )}
        </div>

        {/* Flower Bed across bottom right */}
        <div className="absolute bottom-0 right-0 w-3/5 sm:w-1/2 z-20">
          <FlowerBed />
        </div>

        {/* Correct Spot: Rangi peeking behind the colorful flower bed */}
        <div className="absolute bottom-20 sm:bottom-24 right-28 sm:right-40 z-15">
          {!isFound ? (
            /* Peeking Target button */
            <button
              id="spot-rangi-hiding"
              onClick={handleCorrectClick}
              className="relative p-2 rounded-2xl cursor-pointer group hover:scale-105 active:scale-95 transition-all focus:outline-none"
              title="여기에 랑이가 숨어있어요!"
            >
              {/* Ears and top of head peeking out with character wiggle */}
              <div className="opacity-95 transform -translate-y-2 group-hover:-translate-y-4 transition-transform duration-300 character-wiggle">
                <RangiCharacter pose="peeking" size={130} />
              </div>
              <span className="absolute top-0 right-4 w-4 h-4 bg-[#FF9F1C] rounded-full animate-ping opacity-75" />
            </button>
          ) : (
            /* Found: Rangi stretches happily with heart animations */
            <div className="relative animate-in zoom-in-75 duration-500 flex flex-col items-center">
              <div className="absolute -top-12 flex items-center gap-1.5 bg-white px-4 py-1.5 rounded-full shadow-lg border-2 border-[#4A4238] animate-bounce">
                <Sparkles className="w-5 h-5 text-[#FF9F1C]" />
                <span className="child-font text-2xl font-bold text-[#4A4238]">야옹~! 찾았다!</span>
              </div>
              <RangiCharacter pose="stretching" size={190} />
            </div>
          )}
        </div>

        {/* Wrong spot 2: Empty Ground Area */}
        <button
          id="spot-empty-ground"
          onClick={() => handleWrongClick('골목 바닥')}
          className="absolute bottom-4 left-1/3 w-28 h-16 rounded-xl cursor-pointer hover:bg-white/10 active:scale-95 transition-all z-10"
          title="골목 바닥 살펴보기"
        />

        {/* Soft Feedback Bubble when clicking wrong spots */}
        {hintMessage && !isFound && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/95 border-4 border-[#4A4238] text-[#4A4238] px-6 py-3 rounded-[32px] shadow-xl z-30 child-font text-2xl animate-in fade-in slide-in-from-top duration-300 flex items-center gap-2">
            <span>🐾 {hintMessage}</span>
          </div>
        )}
      </div>

      {/* Found Explanation Card & Next Action */}
      {isFound ? (
        <div className="w-full mt-5 bg-white/90 border-4 border-[#E2DCC8] rounded-[32px] p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 bg-[#FF9F1C] text-white rounded-2xl flex items-center justify-center child-font text-3xl font-bold shrink-0 shadow-md border-2 border-white">
              🎉
            </div>
            <div>
              <p className="child-font text-3xl sm:text-4xl font-bold text-[#4A4238]">
                “찾았다! 랑이가 화단 뒤를 살금살금 다니고 있었어요.”
              </p>
              <p className="text-xs sm:text-sm text-[#718096] font-medium mt-1">
                랑이는 호기심이 많지만 조심스러운 고양이라서 화단 뒤로 살금살금 걸어 다녀요.
              </p>
            </div>
          </div>

          <button
            id="btn-stage1-next"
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
          💡 힌트: 골목 오른편의 알록달록한 화단 뒤쪽을 잘 살펴보세요!
        </div>
      )}
    </div>
  );
};
