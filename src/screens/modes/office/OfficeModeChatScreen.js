import React from 'react';
import GenericChatScreen from '../../../components/GenericChatScreen';
import { colors } from '../../../theme/theme';

function reply(text) {
  const t = text.toLowerCase();
  if (t.includes('schedule') || t.includes('meeting')) return "I found a free slot at 2:30 PM tomorrow — want me to send the invite?";
  if (t.includes('task') || t.includes('todo')) return "I've added that to your task list for today.";
  if (t.includes('remind')) return "Sure — I'll remind you 15 minutes before.";
  return "On it — I'll take care of that and update your dashboard.";
}

export default function OfficeModeChatScreen() {
  return (
    <GenericChatScreen
      title="Office assistant"
      subtitle="Schedule meetings, manage tasks, set reminders"
      tint={colors.officeMode}
      initialMessages={[
        { id: '1', from: 'assistant', text: 'Good morning! You have 3 meetings today and 1 task overdue. Want the details?' },
      ]}
      replyFor={reply}
    />
  );
}
