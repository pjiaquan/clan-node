import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useI18n } from '../i18n';

export type DialogTone = 'primary' | 'danger' | 'warning';

export type ConfirmDialogOptions = {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: DialogTone;
};

export type PromptDialogOptions = {
  title?: string;
  message: string;
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  inputType?: 'text' | 'password';
  required?: boolean;
  requiredMatchText?: string;
  matchErrorMessage?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: DialogTone;
};

type ActiveDialog =
  | {
      kind: 'confirm';
      options: ConfirmDialogOptions;
      resolve: (value: boolean) => void;
    }
  | {
      kind: 'prompt';
      options: PromptDialogOptions;
      resolve: (value: string | null) => void;
    };

type DialogContextValue = {
  confirm: (options: ConfirmDialogOptions) => Promise<boolean>;
  prompt: (options: PromptDialogOptions) => Promise<string | null>;
};

const fallbackDialog: DialogContextValue = {
  confirm: async (options) => window.confirm(options.message),
  prompt: async (options) => window.prompt(options.message, options.defaultValue ?? ''),
};

const DialogContext = createContext<DialogContextValue>(fallbackDialog);

export const DialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useI18n();
  const [queue, setQueue] = useState<ActiveDialog[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const titleId = useId();
  const descId = useId();
  const inputId = useId();
  const activeDialog = queue[0] ?? null;
  const activeDialogRef = useRef<ActiveDialog | null>(null);

  useEffect(() => {
    activeDialogRef.current = activeDialog;
  }, [activeDialog]);

  useEffect(() => {
    if (!activeDialog) {
      setInputValue('');
      setError(null);
      return;
    }
    setError(null);
    if (activeDialog.kind === 'prompt') {
      setInputValue(activeDialog.options.defaultValue ?? '');
    } else {
      setInputValue('');
    }
  }, [activeDialog]);

  const dismissActive = useCallback((confirmed: boolean, submittedValue?: string) => {
    const current = activeDialogRef.current;
    if (!current) return;
    activeDialogRef.current = null;
    setQueue((prev) => prev.slice(1));
    if (current.kind === 'confirm') {
      current.resolve(confirmed);
    } else {
      current.resolve(confirmed ? (submittedValue ?? '') : null);
    }
  }, []);

  useEffect(() => {
    if (!activeDialog) return undefined;
    // Capture phase so Escape closes only this dialog, not an underlying modal.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      dismissActive(false);
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [activeDialog, dismissActive]);

  const confirm = useCallback((options: ConfirmDialogOptions) => (
    new Promise<boolean>((resolve) => {
      setQueue((prev) => [...prev, { kind: 'confirm', options, resolve }]);
    })
  ), []);

  const prompt = useCallback((options: PromptDialogOptions) => (
    new Promise<string | null>((resolve) => {
      setQueue((prev) => [...prev, { kind: 'prompt', options, resolve }]);
    })
  ), []);

  const contextValue = useMemo<DialogContextValue>(() => ({ confirm, prompt }), [confirm, prompt]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeDialog) return;
    if (activeDialog.kind === 'confirm') {
      dismissActive(true);
      return;
    }
    const opts = activeDialog.options;
    const trimmed = inputValue.trim();
    if (opts.requiredMatchText && trimmed !== opts.requiredMatchText) {
      setError(opts.matchErrorMessage || t('dialog.matchError', { text: opts.requiredMatchText }));
      return;
    }
    if (opts.required && !trimmed) {
      setError(t('dialog.requiredError'));
      return;
    }
    dismissActive(true, inputValue);
  };

  const tone: DialogTone = activeDialog?.options.tone ?? 'primary';
  const matchMismatch = Boolean(
    activeDialog?.kind === 'prompt'
    && activeDialog.options.requiredMatchText
    && inputValue.trim() !== activeDialog.options.requiredMatchText
  );

  return (
    <DialogContext.Provider value={contextValue}>
      {children}
      {activeDialog && (
        <div
          className="modal-overlay stitch-dialog-overlay"
          onClick={() => dismissActive(false)}
        >
          <div
            className={`modal stitch-dialog stitch-dialog--${tone}`}
            role={tone === 'danger' ? 'alertdialog' : 'dialog'}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="stitch-dialog-head">
              <h2 id={titleId}>
                {activeDialog.options.title
                  || (tone === 'danger'
                    ? t('dialog.confirmDangerTitle')
                    : t('dialog.confirmTitle'))}
              </h2>
              <button
                type="button"
                className="stitch-dialog-close"
                aria-label={t('common.cancel')}
                onClick={() => dismissActive(false)}
              >
                ×
              </button>
            </div>
            <form className="stitch-dialog-form" onSubmit={handleSubmit}>
              <p id={descId} className="stitch-dialog-message">
                {activeDialog.options.message}
              </p>
              {activeDialog.kind === 'prompt' && (
                <div className="form-group">
                  {activeDialog.options.label && (
                    <label htmlFor={inputId}>{activeDialog.options.label}</label>
                  )}
                  <input
                    id={inputId}
                    type={activeDialog.options.inputType || 'text'}
                    value={inputValue}
                    placeholder={
                      activeDialog.options.placeholder
                      ?? activeDialog.options.requiredMatchText
                      ?? undefined
                    }
                    onChange={(event) => {
                      setInputValue(event.target.value);
                      if (error) setError(null);
                    }}
                    autoFocus
                    required={activeDialog.options.required || Boolean(activeDialog.options.requiredMatchText)}
                  />
                </div>
              )}
              {error && <div className="stitch-dialog-error" role="alert">{error}</div>}
              <div className="stitch-dialog-actions">
                <button
                  type="button"
                  className="stitch-btn stitch-btn--secondary"
                  onClick={() => dismissActive(false)}
                >
                  {activeDialog.options.cancelLabel || t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className={`stitch-btn stitch-btn--${tone}`}
                  autoFocus={activeDialog.kind === 'confirm' && tone !== 'danger'}
                  disabled={matchMismatch}
                >
                  {activeDialog.options.confirmLabel || t('dialog.confirm')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DialogContext.Provider>
  );
};

export const useDialog = () => useContext(DialogContext);
