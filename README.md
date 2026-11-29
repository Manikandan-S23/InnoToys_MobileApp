# Companion — AI Pet Agent app (InnoToys hardware)

A ready-to-run Expo (React Native) app implementing the full onboarding →
assembly → naming → role selection → signup → mode-selection flow, plus
four fully separate mode dashboards (Home / Office / Parent / Teacher),
each with its own Home / Chat / Settings tabs.

## Full flow (matches the product design doc)

| # | Screen | File |
|---|--------|------|
| 1 | Splash — squirrel logo + "Companion" wordmark | `src/screens/onboarding/OnboardingScreen.js` |
| 2 | Assembly guide — Unbox → Assemble me → Charge & connect (progress bar, one step per screen) | `src/screens/onboarding/AssembleToyScreen.js` |
| 3 | Name your pet | `src/screens/onboarding/NamePetScreen.js` |
| 4 | Which role defines you? (multi-select chips) | `src/screens/onboarding/UserRoleScreen.js` |
| 5 | Signup (name, email, child name/age *if applicable*, password, confirm) | `src/screens/onboarding/RegisterScreen.js` |
| 6 | Choose mode — Home / Office / Parent / Teacher | `src/screens/onboarding/ChooseModeScreen.js` |
| 7 | Home mode dashboard (+ Chat + Settings) | `src/screens/modes/home/` |
| 8 | Parent mode dashboard (+ Conversations + Sessions) | `src/screens/modes/parent/` |
| 9 | Office mode dashboard (+ Chat + Settings) | `src/screens/modes/office/` |
| — | Teacher mode dashboard (+ Chat + Settings) — included since it's in the Choose Mode list | `src/screens/modes/teacher/` |

Existing **Sign In** / **Forgot Password** screens are reachable via "Already
have an account? Log in" on the splash screen, for returning users.

## Run it

```bash
cd innotoys-app
npm install
npx expo start -c
```

## How the code is organized

```
src/
├── context/
│   ├── AuthContext.js         # mock auth: signIn/signUp/setMode/signOut, holds `user`
│   └── OnboardingContext.js   # transient wizard state: petName, roles[] (before signup)
├── navigation/
│   ├── RootNavigator.js       # picks Onboarding vs ChooseMode vs ModeTabs based on `user`
│   ├── OnboardingNavigator.js # stack: Splash -> Assemble -> NamePet -> UserRole -> Signup (+ SignIn)
│   └── ModeTabsNavigator.js   # bottom tabs; swaps in the right Home/Chat/Settings trio per mode
├── components/
│   ├── FieldInput.js, PillButton.js, BlockLogo.js   # basic building blocks
│   ├── RoleChips.js           # multi-select pill chips (screen 4)
│   ├── GenericChatScreen.js   # shared chat UI reused by Home/Office/Teacher Chat tabs
│   └── ModeSettingsBase.js    # shared "account + switch mode + sign out" footer for Settings tabs
├── screens/
│   ├── SignInScreen.js, ForgotPasswordScreen.js      # returning-user flow
│   ├── onboarding/            # screens 1–6 (see table above)
│   └── modes/
│       ├── home/              # HomeModeHomeScreen (accordion notifications + routine editor),
│       │                      # HomeModeChatScreen, HomeModeSettingsScreen
│       ├── parent/            # ParentModeHomeScreen (quick controls),
│       │                      # ParentModeChatScreen ("Conversations" review feed),
│       │                      # ParentModeSettingsScreen ("Sessions" content manager)
│       ├── office/            # OfficeModeHomeScreen (meetings/tasks), Chat, Settings
│       └── teacher/           # TeacherModeHomeScreen (roster/lessons), Chat, Settings
└── theme/
    └── theme.js                # colors (incl. per-mode tint colors), spacing, radii, shadows
```

Every screen file has a comment block at the top explaining what it does
and why — start there if you're getting oriented.

## Key behaviors worth knowing

- **Roles are multi-select.** A user can be both "Parent" and "Software
  Developer" — `OnboardingContext.roles` is an array. The Signup screen
  only asks for a child's name/age if `parent` or `teacher` is among the
  selected roles (`CHILD_RELATED_ROLES` in `OnboardingContext.js`).
- **Parent Mode's Chat tab is a review feed, not a live chat.** It shows
  what the kid asked the AI pet and its answer, with a "Personalize this
  answer" / "Update answer" flow for the parent to edit responses.
- **Parent Mode's Settings tab doubles as "Sessions".** Three collapsible
  sections (Study, Stories & Rhymes, Quizz) where items can be removed and
  new ones added, matching the reference design's upload/add-new forms.
- **Home Mode's Home tab is one screen with two accordions** (Notifications,
  Routine) that expand in place — no extra navigation needed.
- Everything is **mock data / mock auth** — no backend calls happen
  anywhere. Swap the functions in `AuthContext.js` for real API calls when
  you're ready; the rest of the app doesn't need to change since every
  screen only talks to `useAuth()` / `useOnboarding()`.

## Try it end to end
1. Get started → 3 assembly steps → name your buddy → select role chips
   (try including **Parent** or **Teacher** to see child fields on Signup).
2. Signup with any email + a 6+ character password + matching confirm password.
3. Pick a mode on Choose Mode.
4. Explore that mode's Home/Chat/Settings tabs. In Parent Mode, tap "Happy"
   (goes to Chat/Conversations) or "Study" (goes to Settings/Sessions).
5. In Settings, **Switch mode** goes back to Choose Mode; **Sign out**
   returns to onboarding/sign in.
