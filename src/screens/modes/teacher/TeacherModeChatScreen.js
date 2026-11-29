import React from 'react';
import GenericChatScreen from '../../../components/GenericChatScreen';
import { colors } from '../../../theme/theme';

function reply(text) {
  const t = text.toLowerCase();
  if (t.includes('progress')) return "Aiko and Sam are ahead of pace; Marcus could use a nudge on this week's lesson.";
  if (t.includes('assign') || t.includes('lesson')) return "I've queued that up — it'll show up for the whole class next session.";
  return "Got it — I'll keep the class roster updated as they work through it.";
}

export default function TeacherModeChatScreen() {
  return (
    <GenericChatScreen
      title="Classroom assistant"
      subtitle="Ask about student progress or assign lessons"
      tint={colors.teacherMode}
      initialMessages={[
        { id: '1', from: 'assistant', text: 'Good morning! 3 of 4 students completed yesterday\u2019s lesson.' },
      ]}
      replyFor={reply}
    />
  );
}
