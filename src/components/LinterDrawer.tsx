import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FLAGSHIP_POEMS, POEM_MAP } from '../data/corpus';
import type { LintReport, PoemRecord } from '../data/types';
import { lintPoem } from '../engine/poeticLinter';
import { Drawer } from './ui/Drawer';

interface LinterDrawerProps {
  report: LintReport;
  onClose: () => void;
  onSelectPoem: (poemId: string) => void;
}

export function LinterDrawer({
  report,
  onClose,
  onSelectPoem,
}: LinterDrawerProps) {
  const [sandboxPoemId, setSandboxPoemId] = useState<string>('kuruntokai-003');
  const [injectDeityInUllurai, setInjectDeityInUllurai] = useState(false);
  const [mismatchUriporul, setMismatchUriporul] = useState(false);
  const [nambiOverride, setNambiOverride] = useState(false);
  const [mergeTwoLands, setMergeTwoLands] = useState(false);
  const [restrictedLicense, setRestrictedLicense] = useState(false);

  const sandboxDiagnostics = useMemo(() => {
    const base = POEM_MAP[sandboxPoemId] ?? FLAGSHIP_POEMS[0];
    const mutated: PoemRecord = {
      ...base,
      mutalporul: {
        ...base.mutalporul,
        secondaryLand: mergeTwoLands
          ? base.thinai === 'kurinji'
            ? 'neytal'
            : 'kurinji'
          : null,
      },
      uriporul:
        mismatchUriporul && base.corpusDivision === 'akam'
          ? base.uriporul === 'Oodal'
            ? 'Punartal'
            : 'Oodal'
          : base.uriporul,
      nambiAkapporulOverride: nambiOverride,
      translationLicense: restrictedLicense
        ? '© All Rights Reserved'
        : base.translationLicense,
      ullurai: injectDeityInUllurai
        ? {
            subtype: base.ullurai?.subtype ?? 'Sandbox Ullurai',
            literalElements: [
              ...(base.ullurai?.literalElements ?? ['karu-kurinji-flower']),
              'karu-seyon',
            ],
            impliedMeaning:
              base.ullurai?.impliedMeaning ?? 'Test deity injection in Uḷḷuṟai.',
          }
        : base.ullurai,
    };
    return lintPoem(mutated);
  }, [
    sandboxPoemId,
    injectDeityInUllurai,
    mismatchUriporul,
    nambiOverride,
    mergeTwoLands,
    restrictedLicense,
  ]);

  const sandboxErrors = sandboxDiagnostics.filter((d) => d.severity === 'error');

  return (
    <Drawer
      id="drawer-linter"
      title="Tolkāppiyam Poetic Linter"
      subtitle="Akattiṇaiyiyal 14–15, 21, 50 · Purattiṇaiyiyal · Provenance Gates"
      onClose={onClose}
      className="md:max-w-md"
    >
      <div className="space-y-6 px-5 py-4">
        {/* Corpus Summary */}
        <section>
          <h3 className="text-xs font-semibold text-ink-muted">
            Flagship Corpus Audit
          </h3>
          <div className="mt-2 grid grid-cols-2 divide-x divide-line border border-line bg-surface text-center sm:grid-cols-4">
            <div className="py-2.5">
              <div className="font-mono-tabular text-lg font-semibold text-success">
                {report.passedCount}/{report.totalPoems}
              </div>
              <div className="text-xs text-ink-muted">Verified</div>
            </div>
            <div className="py-2.5">
              <div className="font-mono-tabular text-lg font-semibold text-danger">
                {report.errorCount}
              </div>
              <div className="text-xs text-ink-muted">Errors</div>
            </div>
            <div className="border-t border-line py-2.5 sm:border-t-0">
              <div className="font-mono-tabular text-lg font-semibold text-accent">
                {report.warningCount}
              </div>
              <div className="text-xs text-ink-muted">Warnings</div>
            </div>
            <div className="border-t border-line py-2.5 sm:border-t-0">
              <div className="font-mono-tabular text-lg font-semibold text-ink">
                {report.infoCount}
              </div>
              <div className="text-xs text-ink-muted">Mayakkam Notes</div>
            </div>
          </div>

          {report.diagnostics.length > 0 && (
            <ul className="mt-3 divide-y divide-divider border-y border-divider text-xs">
              {report.diagnostics.map((d, idx) => (
                <li key={idx} className="py-2">
                  <button
                    type="button"
                    onClick={() => onSelectPoem(d.poemId)}
                    className="block w-full text-left hover:text-accent"
                  >
                    <div className="flex items-center gap-1.5 font-medium text-ink">
                      <Info className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>
                        {POEM_MAP[d.poemId]?.work} {POEM_MAP[d.poemId]?.poemNumber} ·{' '}
                        {d.citation}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-5 text-ink-muted">{d.message}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Interactive Rule Sandbox */}
        <section className="border-t border-line pt-5">
          <h3 className="text-xs font-semibold text-ink-muted">
            Interactive Grammatical Rule Sandbox
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            Toggle classical rule mutations below to inspect live Tolkāppiyam validation diagnostics.
          </p>

          <div className="mt-3">
            <label
              htmlFor="linter-poem-select"
              className="block text-xs font-medium text-ink"
            >
              Base Poem Fixture
            </label>
            <select
              id="linter-poem-select"
              value={sandboxPoemId}
              onChange={(e) => setSandboxPoemId(e.target.value)}
              className="mt-1 min-h-[38px] w-full border border-line-strong bg-surface px-2.5 text-xs text-ink"
            >
              {FLAGSHIP_POEMS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.work} {p.poemNumber} — {p.title} ({p.thinai})
                </option>
              ))}
            </select>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <label className="flex cursor-pointer items-start gap-2.5 border border-divider bg-surface p-2.5">
              <input
                type="checkbox"
                checked={injectDeityInUllurai}
                onChange={(e) => setInjectDeityInUllurai(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent"
              />
              <span>
                <strong className="block text-ink">
                  Place Deity (Cēyōṉ) inside Uḷḷuṟai
                </strong>
                <span className="text-ink-muted">
                  Tests Akattiṇaiyiyal 50 non-deity Uḷḷuṟai rule
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 border border-divider bg-surface p-2.5">
              <input
                type="checkbox"
                checked={mismatchUriporul}
                onChange={(e) => setMismatchUriporul(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent"
              />
              <span>
                <strong className="block text-ink">
                  Blend Uripporuḷ across Tiṇai (e.g. Kuriñci + Ūṭal)
                </strong>
                <span className="text-ink-muted">
                  Tests Akattiṇaiyiyal 15 Uripporuḷ prohibition
                </span>
              </span>
            </label>

            {mismatchUriporul && (
              <label className="ml-5 flex cursor-pointer items-start gap-2.5 border border-line-strong bg-surface-folio p-2.5">
                <input
                  type="checkbox"
                  checked={nambiOverride}
                  onChange={(e) => setNambiOverride(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-accent"
                />
                <span>
                  <strong className="block text-ink">
                    Declare Nambi Akapporuḷ v. 251 Override
                  </strong>
                  <span className="text-ink-muted">
                    Permits commentarial Uripporuḷ blending as documented info
                  </span>
                </span>
              </label>
            )}

            <label className="flex cursor-pointer items-start gap-2.5 border border-divider bg-surface p-2.5">
              <input
                type="checkbox"
                checked={mergeTwoLands}
                onChange={(e) => setMergeTwoLands(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent"
              />
              <span>
                <strong className="block text-ink">
                  Merge two physical lands (Nilam)
                </strong>
                <span className="text-ink-muted">
                  Tests Akattiṇaiyiyal 14 physical land prohibition
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 border border-divider bg-surface p-2.5">
              <input
                type="checkbox"
                checked={restrictedLicense}
                onChange={(e) => setRestrictedLicense(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent"
              />
              <span>
                <strong className="block text-ink">
                  Set translation license to “© All Rights Reserved”
                </strong>
                <span className="text-ink-muted">
                  Tests copyright-safe corpus ingestion gate
                </span>
              </span>
            </label>
          </div>

          {/* Sandbox Output */}
          <div
            aria-live="polite"
            className="mt-4 border border-line-strong bg-surface p-3.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              {sandboxErrors.length > 0 ? (
                <>
                  <AlertTriangle
                    className="h-4 w-4 text-danger"
                    aria-hidden="true"
                  />
                  <span className="text-danger">
                    Build Blocked ({sandboxErrors.length}{' '}
                    {sandboxErrors.length === 1 ? 'Error' : 'Errors'})
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2
                    className="h-4 w-4 text-success"
                    aria-hidden="true"
                  />
                  <span className="text-success">
                    Sandbox Fixture Passes CI Linter
                  </span>
                </>
              )}
            </div>

            {sandboxDiagnostics.length > 0 && (
              <ul className="mt-2.5 space-y-2 text-xs">
                {sandboxDiagnostics.map((d, i) => (
                  <li
                    key={i}
                    className="border-t border-divider pt-2 leading-relaxed"
                  >
                    <div className="font-semibold text-ink">
                      [{d.severity.toUpperCase()}] {d.citation}
                    </div>
                    <p className="text-ink-muted">{d.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </Drawer>
  );
}
