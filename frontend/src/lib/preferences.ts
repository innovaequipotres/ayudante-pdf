export interface LumiPreferences {
  highContrast: boolean;
  pendingReviewReminders: boolean;
  reduceMotion: boolean;
  language: string;
}

export const DEFAULT_PREFERENCES: LumiPreferences = {
  highContrast: false,
  pendingReviewReminders: true,
  reduceMotion: false,
  language: "es-AR",
};

const PREFERENCES_KEY = "lumi.preferences";
const listeners = new Set<() => void>();
let preferencesSnapshot: LumiPreferences | null = null;

export function loadPreferences(): LumiPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const stored = window.localStorage.getItem(PREFERENCES_KEY);
    if (!stored) return DEFAULT_PREFERENCES;

    const parsed = JSON.parse(stored) as Partial<LumiPreferences>;
    return {
      highContrast: parsed.highContrast ?? DEFAULT_PREFERENCES.highContrast,
      pendingReviewReminders:
        parsed.pendingReviewReminders ??
        DEFAULT_PREFERENCES.pendingReviewReminders,
      reduceMotion: parsed.reduceMotion ?? DEFAULT_PREFERENCES.reduceMotion,
      language: parsed.language ?? DEFAULT_PREFERENCES.language,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function getPreferencesSnapshot(): LumiPreferences {
  preferencesSnapshot ??= loadPreferences();
  return preferencesSnapshot;
}

export function getServerPreferencesSnapshot(): LumiPreferences {
  return DEFAULT_PREFERENCES;
}

export function subscribeToPreferences(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyPreferenceListeners(): void {
  listeners.forEach((listener) => listener());
}

export function applyPreferences(preferences: LumiPreferences): void {
  if (typeof document === "undefined") return;

  document.documentElement.classList.toggle(
    "high-contrast",
    preferences.highContrast,
  );
  document.documentElement.classList.toggle(
    "reduce-motion",
    preferences.reduceMotion,
  );
}

export function savePreferences(preferences: LumiPreferences): void {
  window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  preferencesSnapshot = preferences;
  applyPreferences(preferences);
  notifyPreferenceListeners();
}

export function clearPreferences(): void {
  window.localStorage.removeItem(PREFERENCES_KEY);
  preferencesSnapshot = DEFAULT_PREFERENCES;
  applyPreferences(DEFAULT_PREFERENCES);
  notifyPreferenceListeners();
}
