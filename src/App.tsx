/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GameStageId, StageInfo } from './types';
import { StageHeader } from './components/StageHeader';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { IntroStage } from './components/stages/IntroStage';
import { Stage1FindRangi } from './components/stages/Stage1FindRangi';
import { Stage2FindKkamaki } from './components/stages/Stage2FindKkamaki';
import { Stage3RangiChoice } from './components/stages/Stage3RangiChoice';
import { Stage4KkamakiChoice } from './components/stages/Stage4KkamakiChoice';
import { Stage5MeetingRangi } from './components/stages/Stage5MeetingRangi';
import { OutroStage } from './components/stages/OutroStage';
import { soundManager } from './utils/audio';

const STAGES: Record<number, StageInfo> = {
  1: {
    id: 1,
    stageNumber: 'Stage 1',
    title: '랑이를 찾아라!',
    subtitle: '골목 화단 뒤에 숨어 있는 랑이를 찾아보세요.',
    teacherPrompt: '“랑이는 살금살금 걷는 걸 좋아해요. 어디에 꼬리와 귀가 살짝 보이나요? 손가락으로 콕 짚어볼까요?”',
  },
  2: {
    id: 2,
    stageNumber: 'Stage 2',
    title: '까막이를 찾아라!',
    subtitle: '동네 높은 곳에서 내려다보고 있는 까막이를 찾아보세요.',
    teacherPrompt: '“까막이는 날개를 펴고 높은 곳에 앉아 동네를 내려다본대요. 높은 곳 어디에 까만 친구가 앉아 있나요?”',
  },
  3: {
    id: 3,
    stageNumber: 'Stage 3',
    title: '랑이라면 어떻게 할까?',
    subtitle: '아이들이 뛰어올 때 랑이가 할 행동을 골라보세요.',
    teacherPrompt: '“친구들이 신나게 달려오면 조그만 랑이는 어떤 기분일까요? 랑이는 어떻게 행동할지 골라볼까요?”',
  },
  4: {
    id: 4,
    stageNumber: 'Stage 4',
    title: '까막이라면 어디로 갈까?',
    subtitle: '동네를 잘 살펴보기 위해 까막이가 갈 곳을 골라보세요.',
    teacherPrompt: '“까막이가 동네를 한눈에 쏙 내려다보려면 화단, 나뭇가지, 놀이터 바닥 중 어디가 제일 좋을까요?”',
  },
  5: {
    id: 5,
    stageNumber: 'Stage 5',
    title: '동네에서 랑이를 만났어요!',
    subtitle: '놀이터에서 랑이를 만났을 때의 올바른 행동을 골라보세요.',
    teacherPrompt: '“놀이터에서 진짜 길고양이를 만나면 큰 소리로 쫓아가야 할까요, 아니면 조금 떨어져서 바라봐야 할까요?”',
  },
};

export default function App() {
  const [currentStage, setCurrentStage] = useState<GameStageId>(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundManager.enabled = nextState;
  };

  const handleRestart = () => {
    soundManager.stopSpeak();
    setCurrentStage(0);
  };

  const handleNextStage = () => {
    soundManager.stopSpeak();
    if (currentStage < 6) {
      setCurrentStage((prev) => (prev + 1) as GameStageId);
    }
  };

  const handleReadNarration = () => {
    if (currentStage === 1) {
      soundManager.speak("골목길 어딘가에 숨어 있는 랑이를 찾아볼까요?");
    } else if (currentStage === 2) {
      soundManager.speak("동네 높은 곳에서 내려다보고 있는 까막이를 찾아볼까요?");
    } else if (currentStage === 3) {
      soundManager.speak("아이들이 놀이터에서 뛰어오고 있어요. 랑이는 어떻게 할까요?");
    } else if (currentStage === 4) {
      soundManager.speak("까막이가 동네를 잘 살펴보고 싶어요. 어디로 가면 좋을까요?");
    } else if (currentStage === 5) {
      soundManager.speak("놀이터에서 랑이를 만났어요. 어떻게 하면 좋을까요?");
    }
  };

  const stageData = STAGES[currentStage];

  return (
    <div className="min-h-screen bg-[#FDFBF0] flex flex-col justify-between text-[#4A4238]">
      {/* Top Header (Shown on Stages 1 to 5) */}
      {currentStage >= 1 && currentStage <= 5 && stageData && (
        <StageHeader
          stageNumber={stageData.stageNumber}
          stageTitle={stageData.title}
          stageSubtitle={stageData.subtitle}
          teacherPrompt={stageData.teacherPrompt}
          onRestart={handleRestart}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onOpenGuide={() => setIsGuideOpen(true)}
          onReadNarration={handleReadNarration}
        />
      )}

      {/* Main Content Arena */}
      <main className="flex-1 flex flex-col items-center justify-center p-3 sm:p-6 w-full max-w-7xl mx-auto">
        {currentStage === 0 && (
          <IntroStage
            onStart={() => setCurrentStage(1)}
            onOpenGuide={() => setIsGuideOpen(true)}
          />
        )}

        {currentStage === 1 && (
          <Stage1FindRangi onNext={handleNextStage} />
        )}

        {currentStage === 2 && (
          <Stage2FindKkamaki onNext={handleNextStage} />
        )}

        {currentStage === 3 && (
          <Stage3RangiChoice onNext={handleNextStage} />
        )}

        {currentStage === 4 && (
          <Stage4KkamakiChoice onNext={handleNextStage} />
        )}

        {currentStage === 5 && (
          <Stage5MeetingRangi onNext={handleNextStage} />
        )}

        {currentStage === 6 && (
          <OutroStage onRestart={handleRestart} />
        )}
      </main>

      {/* Footer info bar */}
      <footer className="w-full bg-[#FDFBF0] border-t-2 border-[#E2DCC8] py-2.5 px-4 text-center text-xs sm:text-sm text-[#718096] flex items-center justify-center gap-2">
        <span className="child-font text-lg font-bold text-[#4A4238]">동화 「랑이와 까막이의 동네 한 바퀴」 연계 활동</span>
        <span>•</span>
        <span className="child-font text-base font-semibold">만 4세 대집단 상호작용 놀이</span>
      </footer>

      {/* Teacher Guide Prompt Modal */}
      <TeacherGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        currentStageId={currentStage}
      />
    </div>
  );
}
