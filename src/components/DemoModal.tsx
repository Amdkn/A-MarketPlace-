import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { validateDemoForm, type DemoFormInput } from '../utils/marketplace';

interface DemoModalProps {
  open: boolean;
  initialPlan: string;
  onClose: () => void;
}

export function DemoModal({ open, initialPlan, onClose }: DemoModalProps) {
  const [form, setForm] = useState<DemoFormInput>({
    fullName: '',
    email: '',
    company: '',
    plan: initialPlan || 'Pro',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormInput, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [website, setWebsite] = useState('');

  useEffect(() => {
    if (open) {
      setForm((prev) => ({ ...prev, plan: initialPlan || 'Pro' }));
    }
  }, [open, initialPlan]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSubmittedRef(null);
        setErrors({});
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateDemoForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSendError(null);
    setSending(true);
    try {
      // La confirmation n'apparaît que si la demande est réellement enregistrée.
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website }),
      });
      const payload = (await response.json().catch(() => null)) as { reference?: string } | null;
      if (response.status === 201 && payload?.reference) {
        setSubmittedRef(payload.reference);
      } else {
        setSendError('Votre demande n’a pas pu être enregistrée. Réessayez dans un instant.');
      }
    } catch {
      setSendError('Connexion impossible. Votre demande n’a pas été envoyée.');
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    setSubmittedRef(null);
    setSendError(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg bg-surface-container border border-primary/30 shadow-[0_24px_64px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="px-5 py-4 bg-surface-container-low border-b border-primary/15 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              SESSION ARCHITECTURE ASPACE
            </div>
            <h2
              id="demo-modal-title"
              className="text-[18px] leading-[24px] font-semibold text-on-surface mt-0.5"
            >
              Planifier une Démonstration Personnalisée
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la fenêtre de démonstration"
            className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center mx-auto text-primary">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-[11px] text-primary uppercase">
                DEMANDE ENREGISTRÉE • {submittedRef}
              </div>
              <h3 className="text-[20px] font-semibold text-on-surface mt-1">
                Merci {form.fullName}
              </h3>
              <p className="text-[13px] leading-[20px] text-on-surface-variant mt-2">
                Votre demande ({form.plan || initialPlan}) est enregistrée. Nous vous répondons à{' '}
                <strong className="text-on-surface">{form.email}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded bg-primary text-on-primary font-mono text-[11px] font-semibold hover:bg-primary-fixed cursor-pointer"
            >
              Retourner sur Aspace Marketplace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-5 space-y-3.5">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
            />
            <div>
              <label
                htmlFor="demo-fullname"
                className="block font-mono text-[10px] uppercase text-on-surface-variant mb-1"
              >
                Nom complet *
              </label>
              <input
                id="demo-fullname"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="ex. Camille Laurent"
                className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary"
              />
              {errors.fullName && (
                <p role="alert" className="text-[11px] text-error mt-1 font-mono">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="demo-email"
                  className="block font-mono text-[10px] uppercase text-on-surface-variant mb-1"
                >
                  E-mail professionnel *
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="camille@entreprise.fr"
                  className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary"
                />
                {errors.email && (
                  <p role="alert" className="text-[11px] text-error mt-1 font-mono">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-company"
                  className="block font-mono text-[10px] uppercase text-on-surface-variant mb-1"
                >
                  Entreprise *
                </label>
                <input
                  id="demo-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Atelier Nord SAS"
                  className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary"
                />
                {errors.company && (
                  <p role="alert" className="text-[11px] text-error mt-1 font-mono">
                    {errors.company}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-plan"
                className="block font-mono text-[10px] uppercase text-on-surface-variant mb-1"
              >
                Offre ou périmètre visé
              </label>
              <select
                id="demo-plan"
                value={form.plan || initialPlan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-[13px] text-on-surface focus:outline-none focus:border-secondary"
              >
                <option value="Basic">Basic (25 $/mois)</option>
                <option value="Pro">Pro (125 $/mois)</option>
                <option value="Plus">Plus · Souverain (625 $/mois)</option>
                <option value="Platform Creation">Platform Creation (sur devis)</option>
                <option value="Architecture">Revue Architecture &amp; Connecteurs</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="demo-notes"
                className="block font-mono text-[10px] uppercase text-on-surface-variant mb-1"
              >
                Contexte opérationnel (optionnel)
              </label>
              <textarea
                id="demo-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Décrivez vos outils actuels, nombre d'espaces ou connecteurs prioritaires..."
                className="w-full px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-mono text-[11px] cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={sending}
                className="px-5 py-2 rounded bg-primary text-on-primary font-mono text-[11px] font-semibold hover:bg-primary-fixed shadow-[0_0_16px_rgba(78,222,163,0.3)] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {sending ? 'Envoi en cours…' : 'Envoyer la demande →'}
              </button>
            </div>
            {sendError && (
              <p role="alert" className="text-[12px] text-error">
                {sendError}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
