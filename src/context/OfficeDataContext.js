/**
 * OfficeDataContext
 * ------------------
 * A MOCK data layer (no backend) that backs all of Office Mode's
 * profession-focused features: calendar/email sync, tasks, today's
 * schedule, voice notes, knowledge library, and (for lawyers) cases.
 * Lives in-memory only, same spirit as AuthContext — reset on reload,
 * swap for real APIs later.
 *
 * PROFESSION AWARENESS (NEW):
 * Office Mode originally only spoke to doctors. Since a user's role(s)
 * are already captured at signup ("Which role defines you?"), this
 * context now derives a `profession` — 'lawyer' if the signed-in user
 * picked the Lawyer chip, otherwise it falls back to the original
 * doctor-flavored experience — and swaps in the matching mock dataset
 * (schedule, tasks) plus a lawyer-only `cases` dataset. Screens read
 * `profession` from here to decide copy ("Hi, Dr." vs "Hi, Adv.") and
 * which sections to show (Knowledge library vs My cases).
 *
 * Pulling this into its own context (instead of local state per screen)
 * means "View all" screens and the Home dashboard always agree — ticking
 * a task off in the Tasks screen updates the Home summary automatically.
 */
import React, { createContext, useContext, useState, useMemo, useEffect, useRef } from 'react';
import { useAuth } from './AuthContext';

const OfficeDataContext = createContext(null);

// ---------------------------------------------------------------------
// Doctor dataset (original Office Mode spec)
// ---------------------------------------------------------------------
const DOCTOR_SCHEDULE = [
  { id: 's1', time: '9:00 AM', title: 'Patient Consultation', location: 'Room 203', color: '#FFB627', icon: 'person' },
  { id: 's2', time: '10:30 AM', title: 'Patient Follow-up', location: 'Room 203', color: '#2B4C7E', icon: 'person' },
  { id: 's3', time: '11:30 AM', title: 'Surgery', location: 'OT-2', color: '#E63946', icon: 'medkit' },
  { id: 's4', time: '2:00 PM', title: 'Review Reports', location: 'Room 204', color: '#4ECDC4', icon: 'document-text' },
  { id: 's5', time: '3:30 PM', title: 'Video Consultation', location: 'Online', color: '#6B7280', icon: 'videocam' },
  { id: 's6', time: '5:00 PM', title: 'Team Meeting', location: 'Conference Room', color: '#3AA76D', icon: 'people' },
];

const DOCTOR_TASKS = [
  { id: 't1', label: 'Call Laboratory', time: '1:00 PM', done: false },
  { id: 't2', label: 'Sign Prescriptions', time: '3:00 PM', done: false },
  { id: 't3', label: 'Update Patient Record', time: '6:00 PM', done: false },
  { id: 't4', label: 'Review MRI', time: '9:05 AM', done: true },
  { id: 't5', label: 'Check lab results', time: '10:00 AM', done: true },
  { id: 't6', label: 'Morning rounds notes', time: '8:30 AM', done: true },
];

// ---------------------------------------------------------------------
// Lawyer dataset — NEW, matches "Office mode - Lawyer" spec PDF
// ---------------------------------------------------------------------
const LAWYER_SCHEDULE = [
  { id: 'ls1', time: '10:00 AM', title: 'State vs Rohan Mehta', location: 'Courtroom 3', color: '#FFB627', icon: 'briefcase' },
  { id: 'ls2', time: '12:30 PM', title: 'Client meeting', location: 'Acme corp.contract case', color: '#2B4C7E', icon: 'person' },
  { id: 'ls3', time: '3:00 PM', title: 'Civil hearing', location: 'Sharma vs Gupta, courtroom 1', color: '#E63946', icon: 'hammer' },
  { id: 'ls4', time: '5:30 PM', title: 'Draft Review Deadline', location: 'Employment case', color: '#4ECDC4', icon: 'document-text' },
];

const LAWYER_TASKS = [
  { id: 'lt1', label: 'Review contract draft', time: '', done: false, sub: 'Acme corp case' },
  { id: 'lt2', label: 'File affidavit', time: '', done: false, sub: '' },
  { id: 'lt3', label: 'Prepare for bail hearing', time: '', done: false, sub: 'State vs Rohan Mehta' },
  { id: 'lt4', label: 'Call client- Agreement update', time: '', done: true, sub: 'Mehta Property case' },
  { id: 'lt5', label: 'Send document to opposing counsel', time: '', done: true, sub: 'Rao vs Iyer' },
  { id: 'lt6', label: 'Prepare for bail hearing', time: '', done: true, sub: 'Verma vs Singh' },
];

const INITIAL_CASES = [
  {
    id: 'c1',
    name: 'Ramesh vs State',
    caseNumber: 'CR/1123/2026',
    clientName: 'Ramesh Kumar',
    type: 'Bail Application',
    court: 'Sessions court',
    archived: false,
    nextHearing: { date: '22 Jul 2026', time: '10:30 AM', court: 'High court, Delhi' },
    hearings: [
      { id: 'h1', date: '22.07.2026', time: '10:00 AM', court: 'High court' },
      { id: 'h2', date: '28.07.2026', time: '12:30 PM', court: 'High court' },
      { id: 'h3', date: '02.08.2026', time: '03:00 PM', court: 'High court' },
    ],
    documents: [
      { id: 'd1', title: 'FIR Copy', meta: '10 Jan 2026 , 235kb' },
      { id: 'd2', title: 'Evidence Photos', meta: '15 Jan 2026, 2.5MB' },
      { id: 'd3', title: 'Evidence Photos', meta: '16 Jan 2026, 2.5MB' },
    ],
    notes: [
      { id: 'n1', title: 'Client Meeting', time: '19 May 2026, 10:15AM' },
      { id: 'n2', title: 'Court discussion', time: '15 May 2026, 8:45AM' },
      { id: 'n3', title: 'Strategy discussion', time: '12 May 2026, 4:30PM' },
    ],
  },
  {
    id: 'c2',
    name: 'Sharma vs Gupta',
    caseNumber: 'CS/0456/2026',
    clientName: 'Anil Sharma',
    type: 'Civil Suit',
    court: 'District Court',
    archived: false,
    nextHearing: { date: '20 May 2026', time: '3:00 PM', court: 'District Court' },
    hearings: [{ id: 'h4', date: '20.05.2026', time: '03:00 PM', court: 'District Court' }],
    documents: [],
    notes: [],
  },
  {
    id: 'c3',
    name: 'Acme corp.contract case',
    caseNumber: 'CD/0789/2026',
    clientName: 'Acme Corp',
    type: 'Commercial Dispute',
    court: 'High court',
    archived: false,
    nextHearing: { date: '20 May 2026', time: '12:30 PM', court: 'High court' },
    hearings: [{ id: 'h5', date: '20.05.2026', time: '12:30 PM', court: 'High court' }],
    documents: [],
    notes: [],
  },
  {
    id: 'c4',
    name: 'Verma vs Singh',
    caseNumber: 'NI/0234/2026',
    clientName: 'Suresh Verma',
    type: 'Negotiable Instruments Act',
    court: 'Magistrate Court',
    archived: false,
    nextHearing: null,
    hearings: [],
    documents: [],
    notes: [],
  },
  {
    id: 'c5',
    name: 'State vs Rohan Mehta',
    caseNumber: 'CR/0987/2026',
    clientName: 'Rohan Mehta',
    type: 'Bail Application',
    court: 'Sessions court',
    archived: true,
    nextHearing: null,
    hearings: [],
    documents: [],
    notes: [],
  },
];

const INITIAL_VOICE_NOTES = [
  { id: 'v1', day: 'Today', title: 'Morning Ward Round', time: '08:15 AM', duration: '02:14', tag: 'Ward round' },
  { id: 'v2', day: 'Today', title: 'Surgery Reminder', time: '11:20 AM', duration: '00:38', tag: 'Reminder' },
  { id: 'v3', day: 'Today', title: 'Patient Observation', time: '02:45 PM', duration: '01:58', tag: 'Patient' },
  { id: 'v4', day: 'Yesterday', title: 'Follow-up Discussion', time: '04:10 PM', duration: '01:32', tag: 'Discussion' },
  { id: 'v5', day: 'Yesterday', title: 'Lab Result Note', time: '06:30 PM', duration: '00:45', tag: 'Lab' },
];

const INITIAL_KNOWLEDGE_DOCS = [
  { id: 'k1', title: 'Hypertension Guidelines 2024', updatedLabel: 'Updated 2 days ago', notes: '' },
  { id: 'k2', title: 'Post-op Care Checklist', updatedLabel: 'Updated 5 days ago', notes: '' },
];

let nextTaskId = 100;
let nextNoteId = 100;
let nextDocId = 100;
let nextCaseId = 100;
let nextHearingId = 100;
let nextCaseDocId = 100;
let nextCaseNoteId = 100;

export function OfficeDataProvider({ children }) {
  const { user } = useAuth();
  // Derive which profession's dashboard Office Mode should show. Lawyer
  // is the only alternate persona wired up so far — everyone else keeps
  // the original doctor-focused experience.
  const profession = user?.roles?.includes('lawyer') ? 'lawyer' : 'doctor';

  const [schedule, setSchedule] = useState(profession === 'lawyer' ? LAWYER_SCHEDULE : DOCTOR_SCHEDULE);
  const [tasks, setTasks] = useState(profession === 'lawyer' ? LAWYER_TASKS : DOCTOR_TASKS);
  const [cases, setCases] = useState(INITIAL_CASES);
  const [voiceNotes, setVoiceNotes] = useState(INITIAL_VOICE_NOTES);
  const [knowledgeDocs, setKnowledgeDocs] = useState(INITIAL_KNOWLEDGE_DOCS);

  const [sync, setSync] = useState({
    calendarConnected: false,
    emailConnected: false,
    meetingInvites: false,
    deadlineReminders: false,
  });

  // If the signed-in profession changes (e.g. a different account signs
  // in this session), reset schedule/tasks to that profession's demo
  // data — but only once per change, so ticking tasks off doesn't get
  // silently reverted on every re-render.
  const lastProfession = useRef(profession);
  useEffect(() => {
    if (lastProfession.current !== profession) {
      lastProfession.current = profession;
      setSchedule(profession === 'lawyer' ? LAWYER_SCHEDULE : DOCTOR_SCHEDULE);
      setTasks(profession === 'lawyer' ? LAWYER_TASKS : DOCTOR_TASKS);
    }
  }, [profession]);

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const addTask = (label, time = '') =>
    setTasks((prev) => [...prev, { id: `t${nextTaskId++}`, label, time, done: false }]);

  const addVoiceNote = (title = 'New voice note') =>
    setVoiceNotes((prev) => [
      { id: `v${nextNoteId++}`, day: 'Today', title, time: 'Just now', duration: '00:05', tag: 'New' },
      ...prev,
    ]);

  const deleteVoiceNote = (id) => setVoiceNotes((prev) => prev.filter((n) => n.id !== id));

  const addKnowledgeDoc = (title, notes) =>
    setKnowledgeDocs((prev) => [
      { id: `k${nextDocId++}`, title, updatedLabel: 'Updated just now', notes: notes || '' },
      ...prev,
    ]);

  const deleteKnowledgeDoc = (id) => setKnowledgeDocs((prev) => prev.filter((d) => d.id !== id));

  const toggleCalendarConnect = () =>
    setSync((prev) => ({ ...prev, calendarConnected: !prev.calendarConnected }));
  const toggleEmailConnect = () =>
    setSync((prev) => ({ ...prev, emailConnected: !prev.emailConnected }));
  const toggleSyncPref = (key) =>
    setSync((prev) => ({ ...prev, [key]: !prev[key] }));

  // --- Lawyer-only: My Cases -----------------------------------------
  const getCase = (id) => cases.find((c) => c.id === id);

  const addCase = ({ name, caseNumber, clientName, nextHearingDate, notes }) => {
    const id = `c${nextCaseId++}`;
    setCases((prev) => [
      {
        id,
        name,
        caseNumber: caseNumber || '',
        clientName: clientName || '',
        type: '',
        court: '',
        archived: false,
        nextHearing: nextHearingDate ? { date: nextHearingDate, time: '', court: '' } : null,
        hearings: [],
        documents: [],
        notes: notes ? [{ id: `cn${nextCaseNoteId++}`, title: 'Notes', time: 'Just now', body: notes }] : [],
      },
      ...prev,
    ]);
    return id;
  };

  const archiveCase = (id, archived = true) =>
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, archived } : c)));

  const deleteCase = (id) => setCases((prev) => prev.filter((c) => c.id !== id));

  const addHearing = (caseId, { date, time, court }) =>
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c;
        const hearing = { id: `h${nextHearingId++}`, date, time, court };
        return {
          ...c,
          hearings: [...c.hearings, hearing],
          nextHearing: c.nextHearing || { date, time, court },
        };
      })
    );

  const addCaseDocument = (caseId, title) =>
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? { ...c, documents: [{ id: `cd${nextCaseDocId++}`, title, meta: 'Just now' }, ...c.documents] }
          : c
      )
    );

  const deleteCaseDocument = (caseId, docId) =>
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId ? { ...c, documents: c.documents.filter((d) => d.id !== docId) } : c
      )
    );

  const addCaseNote = (caseId, title, body) =>
    setCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? { ...c, notes: [{ id: `cn${nextCaseNoteId++}`, title, time: 'Just now', body }, ...c.notes] }
          : c
      )
    );

  const deleteCaseNote = (caseId, noteId) =>
    setCases((prev) =>
      prev.map((c) => (c.id === caseId ? { ...c, notes: c.notes.filter((n) => n.id !== noteId) } : c))
    );

  const value = useMemo(
    () => ({
      profession,
      schedule,
      tasks,
      toggleTask,
      addTask,
      voiceNotes,
      addVoiceNote,
      deleteVoiceNote,
      knowledgeDocs,
      addKnowledgeDoc,
      deleteKnowledgeDoc,
      sync,
      toggleCalendarConnect,
      toggleEmailConnect,
      toggleSyncPref,
      cases,
      getCase,
      addCase,
      archiveCase,
      deleteCase,
      addHearing,
      addCaseDocument,
      deleteCaseDocument,
      addCaseNote,
      deleteCaseNote,
    }),
    [profession, schedule, tasks, voiceNotes, knowledgeDocs, sync, cases]
  );

  return <OfficeDataContext.Provider value={value}>{children}</OfficeDataContext.Provider>;
}

export function useOfficeData() {
  const ctx = useContext(OfficeDataContext);
  if (!ctx) throw new Error('useOfficeData must be used within OfficeDataProvider');
  return ctx;
}
