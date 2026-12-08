import { Volume2, VolumeX } from 'lucide-react';
import {
  SA_BASE_HZ,
  THINAI_ORDER,
  TOLKAPPIYAM_MATRIX,
} from '../data/tolkappiyamMatrix';
import type { ThinaiId } from '../data/types';
import { TamilText } from './TamilText';
import { ThinaiGlyph } from './ThinaiGlyph';
import { Drawer } from './ui/Drawer';

interface AudioDrawerProps {
  activeThinai: ThinaiId;
  playing: boolean;
  volume: number;
  droneEnabled: boolean;
  plucksEnabled: boolean;
  onTogglePlay: () => void;
  onChangeVolume: (vol: number) => void;
  onChangeLayers: (drone: boolean, plucks: boolean) => void;
  onSelectThinai: (thinai: ThinaiId) => void;
  onPluckSwara: (idx: number) => void;
  onClose: () => void;
}

export function AudioDrawer({
  activeThinai,
  playing,
  volume,
  droneEnabled,
  plucksEnabled,
  onTogglePlay,
  onChangeVolume,
  onChangeLayers,
  onSelectThinai,
  onPluckSwara,
  onClose,
}: AudioDrawerProps) {
  const thinaiEntry = TOLKAPPIYAM_MATRIX[activeThinai];
  const { pan } = thinaiEntry;

  return (
    <Drawer
      id="drawer-audio"
      title="Acoustic Paṇ Soundscape"
      subtitle="Web Audio Just-Intonation Yāḻ synthesis · Muted by default"
      onClose={onClose}
      className="md:max-w-md"
    >
      <div className="space-y-5 px-5 py-4">
        {/* Primary Play / Mute Control */}
        <div className="border border-line-strong bg-surface p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <ThinaiGlyph thinai={activeThinai} size={14} />
                <span>{pan.panName}</span>
              </div>
              <div className="font-tamil-serif mt-0.5 text-xs text-accent">
                <TamilText>{pan.tamilPanName}</TamilText> · {pan.harpName}
              </div>
            </div>
            <button
              type="button"
              onClick={onTogglePlay}
              aria-pressed={playing}
              className={`flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium transition-colors active:translate-y-px ${
                playing
                  ? 'bg-ink text-on-accent hover:opacity-90'
                  : 'bg-accent text-on-accent hover:bg-accent-hover'
              }`}
            >
              {playing ? (
                <>
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                  <span>Stop Soundscape</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Start Soundscape</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex justify-between text-xs text-ink-muted">
                <label htmlFor="audio-volume">Master Volume</label>
                <span className="font-mono-tabular">
                  {Math.round(volume * 100)}%
                </span>
              </div>
              <input
                id="audio-volume"
                type="range"
                min={0}
                max={0.8}
                step={0.01}
                value={volume}
                onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                className="mt-1 w-full accent-accent"
              />
            </div>

            <div className="flex items-center gap-4 text-xs text-ink">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={droneEnabled}
                  onChange={(e) =>
                    onChangeLayers(e.target.checked, plucksEnabled)
                  }
                  className="h-4 w-4 accent-accent"
                />
                <span>Sa–Pa Drone</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={plucksEnabled}
                  onChange={(e) =>
                    onChangeLayers(droneEnabled, e.target.checked)
                  }
                  className="h-4 w-4 accent-accent"
                />
                <span>Modal Yāḻ Plucks</span>
              </label>
            </div>
          </div>
        </div>

        {/* Switch Active Thinai Mode */}
        <section>
          <h3 className="text-xs font-semibold text-ink-muted">
            Select Sangam Paṇ Scale
          </h3>
          <div className="mt-2 grid grid-cols-1 gap-1.5">
            {THINAI_ORDER.map((tId) => {
              const entry = TOLKAPPIYAM_MATRIX[tId];
              const isSelected = tId === activeThinai;
              return (
                <button
                  key={tId}
                  type="button"
                  onClick={() => onSelectThinai(tId)}
                  className={`flex min-h-[40px] items-center justify-between border px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'border-accent bg-surface-folio font-semibold text-ink'
                      : 'border-line bg-surface-elevated text-ink-muted hover:border-line-strong'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ThinaiGlyph thinai={tId} size={12} />
                    <span>{entry.pan.panName}</span>
                  </span>
                  <TamilText className="font-tamil-serif text-xs">
                    {entry.tamilName}
                  </TamilText>
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Just-Intonation Swara Strings */}
        <section className="border-t border-line pt-4">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs font-semibold text-ink-muted">
              Just-Intonation Yāḻ Strings (Sa = {SA_BASE_HZ} Hz)
            </h3>
            <span className="text-xs text-ink-muted">Click to pluck</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-7">
            {pan.swaras.map((swara, idx) => (
              <button
                key={swara}
                type="button"
                onClick={() => onPluckSwara(idx)}
                className="flex min-h-[54px] flex-col items-center justify-center border border-line-strong bg-surface p-1.5 text-center hover:border-accent hover:bg-surface-folio"
              >
                <span className="text-xs font-semibold text-ink">
                  {swara}
                </span>
                <span className="font-mono-tabular mt-0.5 text-xs text-ink-muted">
                  {pan.frequenciesHz[idx]}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Transparent Musicological Lineage Note */}
        <section className="border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
          <h3 className="font-semibold text-ink">
            Musicological Scale Lineage
          </h3>
          <p className="mt-1">{pan.lineageNote}</p>
          <p className="mt-2 text-xs">
            Synthesized natively in the browser using rational Just-Intonation intervals (e.g., Pa = 3/2 = 392.4 Hz) to ensure zero iOS Safari Ogg decode errors.
          </p>
        </section>
      </div>
    </Drawer>
  );
}
