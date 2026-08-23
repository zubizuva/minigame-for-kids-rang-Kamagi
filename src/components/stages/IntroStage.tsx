import React from 'react';
import { RangiCharacter } from '../RangiCharacter';
import { KkamakiCharacter } from '../KkamakiCharacter';
import { Sparkles, Compass, Footprints, Feather } from 'lucide-react';
import { soundManager } from '../../utils/audio';

interface IntroStageProps {
  onStart: () => void;
  onOpenGuide: () => void;
}

export const IntroStage: React.FC<IntroStageProps> = ({ onStart, onOpenGuide }) => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[560px] p-4 text-center">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-white/80 border-2 border-[#CBD5E0] text-[#4A4238] px-5 py-1.5 rounded-full child-font text-2xl shadow-sm mb-4">
        <Sparkles className="w-5 h-5 text-[#FF9F1C]" />
        <span>만 4세 동화 연계 대집단 놀이</span>
      </div>

      {/* Main Title */}
      <h1 className="child-font text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#4A4238] mb-2">
        랑이와 까막이의 동네 탐험대
      </h1>
      <p className="child-font text-2xl sm:text-3xl text-[#718096] max-w-2xl mx-auto mb-8 leading-relaxed">
        동화 <span className="font-bold text-[#FF6321]">「랑이와 까막이의 동네 한 바퀴」</span>를 읽고<br />
        우리 반 친구들과 함께 동네를 탐험해 보아요!
      </p>

      {/* Characters Showcase in Geometric Balance Card */}
      <div className="w-full max-w-4xl bg-white/80 rounded-[32px] p-6 sm:p-8 border-4 border-[#E2DCC8] shadow-md mb-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        {/* Rangi Card */}
        <div className="bg-[#FDFBF0] rounded-3xl p-6 border-2 border-[#CBD5E0] flex flex-col items-center transform transition-transform hover:scale-102">
          <div className="relative mb-2">
            <div className="character-wiggle">
              <RangiCharacter pose="happy" size={140} />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#FF9F1C] text-white p-2 rounded-full shadow-md border-2 border-white">
              <Footprints className="w-5 h-5" />
            </div>
          </div>
          <h2 className="child-font text-3xl font-bold text-[#4A4238] mt-1">고양이 랑이</h2>
          <p className="text-sm sm:text-base text-[#718096] mt-1">
            살금살금 호기심 많은 길고양이
          </p>
          <span className="mt-2.5 text-xs font-bold text-[#C05621] bg-[#FEEBC8] px-3.5 py-1 rounded-full border border-[#FBD38D]">
            골목 & 화단 탐험
          </span>
        </div>

        {/* Kkamaki Card */}
        <div className="bg-[#FDFBF0] rounded-3xl p-6 border-2 border-[#CBD5E0] flex flex-col items-center transform transition-transform hover:scale-102">
          <div className="relative mb-2">
            <div className="floating">
              <KkamakiCharacter pose="happy" size={130} />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#4A5568] text-white p-2 rounded-full shadow-md border-2 border-white">
              <Feather className="w-5 h-5" />
            </div>
          </div>
          <h2 className="child-font text-3xl font-bold text-[#4A4238] mt-1">까마귀 까막이</h2>
          <p className="text-sm sm:text-base text-[#718096] mt-1">
            하늘에서 요리조리 똑똑한 까마귀
          </p>
          <span className="mt-2.5 text-xs font-bold text-[#2D3748] bg-[#E2E8F0] px-3.5 py-1 rounded-full border border-[#CBD5E0]">
            높은 곳 & 하늘 관찰
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
        <button
          id="btn-start-exploration"
          onClick={() => {
            soundManager.playFanfare();
            soundManager.speak("동네 탐험대로 출발해 볼까요?");
            onStart();
          }}
          className="w-full bg-[#FF6321] text-white px-12 py-4 rounded-3xl child-font text-3xl sm:text-4xl font-bold border-b-8 border-[#C05621] hover:translate-y-1 hover:border-b-4 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl active:translate-y-2"
        >
          <Compass className="w-8 h-8 text-white animate-spin" style={{ animationDuration: '8s' }} />
          <span>동네 탐험 시작하기 ▶</span>
        </button>
      </div>

      {/* Gentle notice for teacher */}
      <p className="mt-4 text-xs sm:text-sm text-[#718096] font-medium">
        * 교사가 마우스 또는 터치로 조작하며, 아이들과 함께 대화하며 진행합니다.
      </p>
    </div>
  );
};
