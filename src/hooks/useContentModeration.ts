import { useState, useCallback } from 'react';
import { checkProfanity } from '../utils/profanityFilter';
import { moderateWithGemini } from '../services/geminiModeration';

const PROFANITY_MSG = 'Nội dung chứa từ ngữ không phù hợp! / Profanity detected!';

interface State {
  localError: string | null;
  geminiError: string | null;
  isGeminiChecking: boolean;
}

export function useContentModeration() {
  const [state, setState] = useState<State>({
    localError: null,
    geminiError: null,
    isGeminiChecking: false,
  });

  /** Synchronous local-blacklist check — call on every onChange. */
  const checkLocal = useCallback((text: string) => {
    const matches = checkProfanity(text);
    setState(s => ({
      ...s,
      localError: matches.length > 0 ? PROFANITY_MSG : null,
      // Invalidate any previous Gemini result when text changes
      geminiError: null,
      isGeminiChecking: false,
    }));
  }, []);

  /** Async Gemini check — call on onBlur. No-ops when VITE_GEMINI is unset. */
  const checkWithGemini = useCallback(async (text: string) => {
    const apiKey = import.meta.env.VITE_GEMINI as string | undefined;
    if (!apiKey || !text.trim()) return;

    setState(s => ({ ...s, isGeminiChecking: true, geminiError: null }));
    try {
      const result = await moderateWithGemini(text, apiKey);
      setState(s => ({
        ...s,
        isGeminiChecking: false,
        geminiError: result.safe
          ? null
          : `AI: ${result.reason || 'Inappropriate content detected.'}`,
      }));
    } catch {
      // Network / quota errors → fail open; never block the user on API issues
      setState(s => ({ ...s, isGeminiChecking: false }));
    }
  }, []);

  /** Clear all moderation state (e.g. on content-type switch). */
  const clearErrors = useCallback(() => {
    setState({ localError: null, geminiError: null, isGeminiChecking: false });
  }, []);

  return {
    /** Non-null when either local or Gemini check found an issue. */
    moderationError: state.localError ?? state.geminiError,
    localError: state.localError,
    geminiError: state.geminiError,
    isGeminiChecking: state.isGeminiChecking,
    checkLocal,
    checkWithGemini,
    clearErrors,
  };
}
