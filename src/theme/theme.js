// InnoToys design tokens
// Palette: a toy-box brought to life — deep "shelf" blue as the base,
// with three primary-toned accents (sunburst, bubblegum, mint) standing in
// for the plastic/wood/paint colors of the products themselves.
export const colors = {
  cobalt: '#2B4C7E',      // primary — deep toy-shelf blue
  cobaltDark: '#1D3557',  // pressed/dark state
  sunburst: '#FFB627',    // accent — building-block yellow
  bubblegum: '#FF6B6B',   // accent — secondary CTA / alerts
  mint: '#4ECDC4',        // accent — success / tertiary
  cloud: '#FAFAFA',       // background
  sand: '#FBF1E6',        // warm background used on mode dashboards
  card: '#FFFFFF',
  ink: '#1A1A2E',         // primary text
  slate: '#6B7280',       // secondary text
  line: '#E8E6E1',        // hairline / borders
  danger: '#E63946',
  success: '#3AA76D',
  // mode identity tints
  homeMode: '#4ECDC4',
  parentMode: '#FFB627',
  officeMode: '#2B4C7E',
  teacherMode: '#FF6B6B',
};

export const type = {
  display: 'FredokaOne', // loaded via expo-font, falls back to system if missing
  body: 'System',
};

export const spacing = (n) => n * 8;

export const radii = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#1A1A2E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
};
