import React from 'react';
import GenericChatScreen from '../../../components/GenericChatScreen';
import { colors } from '../../../theme/theme';

const INITIAL = [
  { id: '1', from: 'assistant', text: "All quiet at home right now. I'll ping you if anything changes." },
];

function reply(text) {
  const t = text.toLowerCase();
  if (t.includes('camera')) return 'Pulling up the front camera feed for you now.';
  if (t.includes('door')) return 'All doors are showing closed and locked.';
  return "Got it — I'll keep watching and let you know if anything looks off.";
}

export default function HomeModeChatScreen() {
  return (
    <GenericChatScreen
      title="Home watch"
      subtitle="Ask about sensors, cameras, or recent activity"
      tint={colors.homeMode}
      initialMessages={INITIAL}
      replyFor={reply}
    />
  );
}
