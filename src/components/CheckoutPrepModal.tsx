import { useEffect, useMemo, useState } from 'react';
import { Check, ChefHat, Send, ShoppingBag, X } from 'lucide-react';
import { fillingOptions, flavorOptions, formatCurrency, frostingOptions } from '../data/cakeOptions';
import { getThemeById } from '../data/cakeThemes';
import { useCakeStore } from '../store/useCakeStore';
import type { Filling, FrostingColor } from '../types/cake';

interface CheckoutPrepModalProps {
  open: boolean;
  total: number;
  whatsappUrl: string;
  onClose: () => void;
}

const tintToHex = (tint: number) => `#${tint.toString(16).padStart(6, '0')}`;

const getFrostingHex = (color: FrostingColor) => frostingOptions.find((option) => option.value === color)?.color ?? '#f9a8d4';

const getFillingHex = (filling: Filling) => tintToHex(fillingOptions.find((option) => option.value === filling)?.stripe ?? 0xfff5db);

const getFillingLabel = (filling: Filling) => fillingOptions.find((option) => option.value === filling)?.label ?? filling;

const hexToRgb = (hex: string) => {
  const clean = hex.replace('#', '');
  const normalized = clean.length === 3 ? clean.split('').map((char) => char + char).join('') : clean;

  return {
    r: Number.parseInt(normalized.slice(0, 2), 16) / 255,
    g: Number.parseInt(normalized.slice(2, 4), 16) / 255,
    b: Number.parseInt(normalized.slice(4, 6), 16) / 255,
  };
};

const rgbToHex = (r: number, g: number, b: number) =>
  `#${[r, g, b]
    .map((value) =>
      Math.round(Math.min(1, Math.max(0, value)) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

const rgbToHsl = ({ r, g, b }: ReturnType<typeof hexToRgb>) => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l: lightness };
  }

  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  const hue = max === r ? (g - b) / delta + (g < b ? 6 : 0) : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;

  return { h: hue / 6, s: saturation, l: lightness };
};

const hslToHex = (h: number, s: number, l: number) => {
  if (s === 0) {
    return rgbToHex(l, l, l);
  }

  const hueToRgb = (p: number, q: number, t: number) => {
    let normalized = t;
    if (normalized < 0) normalized += 1;
    if (normalized > 1) normalized -= 1;
    if (normalized < 1 / 6) return p + (q - p) * 6 * normalized;
    if (normalized < 1 / 2) return q;
    if (normalized < 2 / 3) return p + (q - p) * (2 / 3 - normalized) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return rgbToHex(hueToRgb(p, q, h + 1 / 3), hueToRgb(p, q, h), hueToRgb(p, q, h - 1 / 3));
};

const vibrantThemeHex = (hex: string) => {
  const hsl = rgbToHsl(hexToRgb(hex));

  if (hsl.l < 0.12) {
    return hslToHex(hsl.h, hsl.s, Math.max(0.025, hsl.l));
  }

  return hslToHex(hsl.h, Math.min(1, hsl.s * 1.35 + 0.08), Math.min(0.82, Math.max(0.36, hsl.l * 1.08)));
};

const getTierWidth = (circumference: number) => {
  const widths: Record<number, number> = {
    12: 42,
    15: 52,
    20: 66,
    25: 80,
    30: 92,
  };

  return widths[circumference] ?? 66;
};

export function CheckoutPrepModal({ open, total, whatsappUrl, onClose }: CheckoutPrepModalProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [animationRun, setAnimationRun] = useState(0);

  const { tiers, tierCircumferences, flavor, fillings, tierFrostingColors, topperMessage, topperType, themeId, customFilling } = useCakeStore();
  const selectedTheme = getThemeById(themeId);
  const flavorOption = flavorOptions.find((option) => option.value === flavor) ?? flavorOptions[0];
  const spongeColor = tintToHex(flavorOption.tint);
  const topperLines = topperMessage.split('\n').filter(Boolean);
  const fillingSummary = fillings
    .slice(0, tiers)
    .map((filling) => (filling === 'other' ? `Outro: ${customFilling || 'a informar'}` : getFillingLabel(filling)))
    .join(', ');
  const prepSteps = useMemo(
    () => [
      `massa ${flavorOption.label.toLowerCase()}`,
      `${tiers} ${tiers === 1 ? 'andar recheado' : 'andares recheados'}`,
      'cobertura nas cores escolhidas',
      topperType === 'custom' ? 'topo personalizado' : 'topo simples',
    ],
    [flavorOption.label, tiers, topperType],
  );

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    setAnimationRun((run) => run + 1);
    setActiveStep(0);
    setFinished(false);

    const timers = [
      window.setTimeout(() => setActiveStep(1), 2300),
      window.setTimeout(() => setActiveStep(2), 3900),
      window.setTimeout(() => setActiveStep(3), 5600),
      window.setTimeout(() => setFinished(true), 7200),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [open, tiers, flavor, fillings, tierFrostingColors, topperType]);

  if (!open) {
    return null;
  }

  return (
    <div className="checkout-prep-overlay fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#2c1b16]/72 px-3 py-4 backdrop-blur-md sm:px-4 sm:py-6">
      <div key={animationRun} className="checkout-prep-panel relative grid max-h-[calc(100vh-2rem)] w-full max-w-5xl overflow-y-auto rounded-[8px] bg-[#fffaf5] shadow-2xl lg:grid-cols-[1.16fr_0.84fr]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#3f2a21] shadow-soft transition hover:bg-white"
          title="Fechar"
        >
          <X size={18} />
        </button>

        <div className="prep-scene relative min-h-[420px] overflow-hidden p-4 sm:min-h-[520px] sm:p-6">
          <div className="absolute left-8 top-8 rounded-full border border-[#7c4a35]/10 bg-white/60 px-4 py-2 text-sm font-black text-[#7c2d12] shadow-soft backdrop-blur-md">
            bolo em preparo
          </div>
          <div className="prep-utensil prep-utensil-left" />
          <div className="prep-utensil prep-utensil-right" />

          <div className="prep-cake-stage absolute bottom-8 left-1/2 h-[340px] w-[82%] min-w-[250px] max-w-[500px] -translate-x-1/2 sm:bottom-10 sm:h-[410px] sm:w-[74%] sm:min-w-[300px]">
            <div className="prep-turntable absolute bottom-0 left-1/2 h-16 w-[92%] -translate-x-1/2 rounded-[50%] bg-[#ead8c8] shadow-[0_24px_45px_rgba(44,27,22,0.35)]" />
            <div className="prep-cake-stack absolute bottom-10 left-1/2 flex w-full -translate-x-1/2 flex-col-reverse items-center">
              {Array.from({ length: tiers }, (_, tierIndex) => {
                const circumference = tierCircumferences[tierIndex] ?? 20;
                const frosting =
                  themeId !== 'none'
                    ? vibrantThemeHex(selectedTheme.palette[tierIndex % selectedTheme.palette.length])
                    : getFrostingHex(tierFrostingColors[tierIndex] ?? tierFrostingColors[0] ?? 'pink');
                const filling = fillings[tierIndex] ?? fillings[0] ?? 'ninho';
                const fillingColor = getFillingHex(filling);
                const width = getTierWidth(circumference);
                const height = circumference >= 25 ? 82 : circumference >= 20 ? 72 : 62;

                return (
                  <div
                    key={`${tierIndex}-${circumference}-${frosting}-${filling}`}
                    className="prep-tier prep-tier-cartoon relative"
                    style={{
                      width: `${width}%`,
                      height,
                      ['--sponge-color' as string]: spongeColor,
                      ['--frosting-color' as string]: frosting,
                      ['--tier-delay' as string]: `${0.65 + tierIndex * 0.28}s`,
                    }}
                  >
                    <div className="prep-tier-crumb absolute inset-x-[2%] bottom-0" style={{ backgroundColor: spongeColor }} />
                    <div className="prep-tier-top absolute inset-x-[2%] top-0" style={{ backgroundColor: spongeColor }} />
                    <div className="prep-tier-cut absolute left-[7%] right-[7%] top-[22%] space-y-1.5">
                      <div className="prep-sponge h-4 rounded-full" style={{ backgroundColor: spongeColor, ['--layer-delay' as string]: `${1.25 + tierIndex * 0.18}s` }} />
                      <div className="prep-filling h-3 rounded-full" style={{ backgroundColor: fillingColor, ['--layer-delay' as string]: `${2.6 + tierIndex * 0.16}s` }} />
                      <div className="prep-sponge h-4 rounded-full" style={{ backgroundColor: spongeColor, ['--layer-delay' as string]: `${1.42 + tierIndex * 0.18}s` }} />
                      <div className="prep-filling h-3 rounded-full" style={{ backgroundColor: fillingColor, ['--layer-delay' as string]: `${2.78 + tierIndex * 0.16}s` }} />
                    </div>
                    <div
                      className="prep-frosting prep-frosting-fill prep-frosting-side absolute inset-x-0 bottom-0 opacity-0"
                      style={{
                        ['--frosting-delay' as string]: `${4.05 + tierIndex * 0.18}s`,
                      }}
                    />
                    <div className="prep-frosting prep-frosting-top absolute inset-x-0 top-0 opacity-0" style={{ ['--frosting-delay' as string]: `${4.05 + tierIndex * 0.18}s` }} />
                    <div className="prep-frosting prep-frosting-drips absolute inset-x-0 top-4 opacity-0" style={{ ['--frosting-delay' as string]: `${4.08 + tierIndex * 0.18}s` }}>
                      <span className="left-[12%] h-7 w-5" />
                      <span className="left-[34%] h-4 w-4" />
                      <span className="left-[61%] h-8 w-5" />
                      <span className="left-[82%] h-5 w-4" />
                    </div>
                    <div className="prep-tier-highlight absolute left-[12%] top-[18%] h-5 w-[28%] rounded-full bg-white/20 blur-sm" />
                  </div>
                );
              })}

              <div className="prep-topper mb-1 flex flex-col items-center opacity-0">
                {selectedTheme.topperAsset ? (
                  <img src={selectedTheme.topperAsset} alt="" className="max-h-24 max-w-36 object-contain drop-shadow-xl" />
                ) : (
                  <div className="rounded-[8px] border-2 border-[#3f2a21] bg-[#fffaf5] px-4 py-2 text-center text-sm font-black text-[#3f2a21] shadow-soft">
                    {(topperLines.length ? topperLines : ['Parabens']).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </div>
                )}
                <div className="h-12 w-1 rounded-full bg-[#3f2a21]" />
              </div>
            </div>

            {['#fffaf5', '#be3455', '#8dd3c7', '#ffe08a', '#fffaf5', '#be3455'].map((color, index) => (
              <span
                key={`${color}-${index}`}
                className="prep-spark absolute h-3 w-3 rounded-full opacity-0"
                style={{ backgroundColor: color, left: `${35 + index * 10}%`, bottom: `${260 + (index % 2) * 22}px` }}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-[420px] min-w-0 flex-col p-5 sm:min-h-[520px] sm:p-7">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fff1f5] px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#be3455]">
              <ChefHat size={15} />
              finalizacao
            </p>
            <h2 className="mt-4 text-2xl font-black leading-tight text-[#3f2a21] sm:text-3xl">Seu bolo esta sendo montado como no pedido.</h2>
            <p className="mt-3 text-sm font-semibold leading-6 text-[#775f54]">
              A animacao segue a ordem real: massa, recheio de cada andar, cobertura nas cores escolhidas e topo com a mensagem.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {prepSteps.map((step, index) => {
              const done = finished || index < activeStep;
              const active = index === activeStep && !finished;

              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 rounded-[8px] border px-4 py-3 transition ${
                    done || active ? 'border-[#be3455] bg-[#fff1f5]' : 'border-[#ead8c8] bg-white'
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full text-sm font-black ${
                      done ? 'bg-[#be3455] text-white' : active ? 'bg-[#f5b6c6] text-[#3f2a21]' : 'bg-[#f8f1ea] text-[#8b6d60]'
                    }`}
                  >
                    {done ? <Check size={16} /> : index + 1}
                  </span>
                  <span className="min-w-0 break-words font-bold text-[#3f2a21]">{step}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid gap-2 rounded-[8px] border border-[#ead8c8] bg-white p-4 text-sm font-semibold text-[#765448]">
            <div className="flex justify-between gap-4">
              <span>Massa</span>
              <strong className="text-[#3f2a21]">{flavorOption.label}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span>Recheios</span>
              <strong className="min-w-0 break-words text-right text-[#3f2a21]">{fillingSummary}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span>Topo</span>
              <strong className="min-w-0 whitespace-pre-line break-words text-right text-[#3f2a21]">{topperMessage || selectedTheme.topperMessage}</strong>
            </div>
          </div>

          <div className="mt-auto pt-5">
            <div className="prep-done rounded-[8px] border border-[#ead8c8] bg-white p-4">
              <div className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-[#765448]">Total do pedido</span>
                  <strong className="mt-1 block text-2xl text-[#3f2a21]">{formatCurrency(total)}</strong>
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#3f2a21] text-white">
                  <ShoppingBag size={20} />
                </span>
              </div>
              {finished && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#25d366] px-4 font-black text-[#102b1a] transition hover:bg-[#37e278]"
                >
                  <Send size={18} />
                  Enviar pedido
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
