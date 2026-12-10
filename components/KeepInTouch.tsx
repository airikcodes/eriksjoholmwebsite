import BeehiivForm from './BeehiivForm';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

export type KeepInTouchVariant = 'generic' | 'works' | 'work' | 'live' | 'notes' | 'note';

interface Props {
  variant?: KeepInTouchVariant;
  locale?: string;
  overrideHeading?: string;
  overrideBody?: string;
}

export default async function KeepInTouch({ variant = 'generic', locale = 'en', overrideHeading, overrideBody }: Props) {
  const safeLocale = hasLocale(locale) ? locale : 'en';
  const t = await getDictionary(safeLocale);
  const kit = t.keepInTouch as Record<string, string>;
  const frm = t.form as Record<string, string>;

  const displayHeading = overrideHeading ?? frm.newsletterTitle;

  return (
    <div>
      <p style={{
        fontFamily:     'var(--font-inter)',
        fontSize:       '1.05rem',
        fontWeight:     600,
        color:          'var(--color-ink-primary)',
        letterSpacing:  '0.01em',
        lineHeight:     1.2,
        marginBottom:   '0.75rem',
      }}>
        {displayHeading}
      </p>
      <BeehiivForm
        subscribeLabel={frm.subscribe}
        successMsg={frm.success}
        errorMsg={frm.error}
        consent={frm.consentOne}
      />
    </div>
  );
}
