import { memo } from 'react';
import SafetyNoticeBackground from './Hero2Background';

const SafetyNoticePage = memo(() => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <SafetyNoticeBackground />
    </div>
  );
});

SafetyNoticePage.displayName = 'SafetyNoticePage';

export default SafetyNoticePage;