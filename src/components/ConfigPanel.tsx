import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, ImagePlus, Send, X } from 'lucide-react';
import { circumferenceOptions, fillingOptions, flavorOptions, formatCurrency, frostingOptions, sizeOptions } from '../data/cakeOptions';
import { cakeThemes, getThemeById } from '../data/cakeThemes';
import { useCakeStore } from '../store/useCakeStore';
import type { CakeFlavor, CakeSize, CakeThemeId, DecorationFinish, Filling, FrostingColor, SavoryType, TierCircumference, TopperType } from '../types/cake';
import { CheckoutPrepModal } from './CheckoutPrepModal';

const steps = ['Andares', 'Tema', 'Referencia', 'Massa', 'Recheios', 'Decoracao', 'Topo', 'Extras', 'Entrega'];
const whatsappNumber = '5571985127819';
const savoryOptions: Array<{ value: SavoryType; label: string }> = [
  { value: 'coxinha', label: 'Coxinha' },
  { value: 'risole', label: 'Risole' },
  { value: 'empada', label: 'Empada' },
  { value: 'elisabeth', label: 'Elisabeth' },
];

export function ConfigPanel() {
  const [currentStep, setCurrentStep] = useState(0);
  const [themeSearch, setThemeSearch] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [fulfillmentType, setFulfillmentType] = useState<'retirada' | 'entrega'>('retirada');
  const [fulfillmentDate, setFulfillmentDate] = useState('');
  const [referencePhoto, setReferencePhoto] = useState<{ name: string; previewUrl: string } | null>(null);

  const {
    size,
    tiers,
    tierCircumferences,
    flavor,
    fillings,
    frostingColor,
    tierFrostingColors,
    themeId,
    topperType,
    topperMessage,
    cupcakeQuantity,
    savoryCenterQuantity,
    savoryDistribution,
    decorationFinish,
    setSize,
    setTierCircumference,
    setFlavor,
    setFilling,
    setFrostingColor,
    setTierFrostingColor,
    setTheme,
    setTopperType,
    setTopperMessage,
    setCupcakeQuantity,
    setSavoryCenterQuantity,
    setSavoryDistribution,
    setDecorationFinish,
    getTotalPrice,
  } = useCakeStore();

  const total = getTotalPrice();
  const activeTitle = steps[currentStep];
  const selectedTheme = getThemeById(themeId);

  useEffect(
    () => () => {
      if (referencePhoto?.previewUrl) {
        URL.revokeObjectURL(referencePhoto.previewUrl);
      }
    },
    [referencePhoto],
  );

  const filteredThemes = useMemo(() => {
    const normalized = themeSearch.trim().toLowerCase();

    if (!normalized) {
      return cakeThemes;
    }

    return cakeThemes.filter((theme) =>
      [theme.name, theme.category, ...theme.tags, ...theme.visualElements].some((item) => item.toLowerCase().includes(normalized)),
    );
  }, [themeSearch]);

  const orderMessage = useMemo(() => {
    const flavorLabel = flavorOptions.find((option) => option.value === flavor)?.label ?? flavor;
    const themeLabel = selectedTheme.name;
    const fillingLabels = fillings
      .slice(0, tiers)
      .map((filling, index) => `Andar ${index + 1}: ${fillingOptions.find((option) => option.value === filling)?.label ?? filling}`)
      .join('\n');
    const colorLabels =
      themeId !== 'none'
        ? selectedTheme.palette.slice(0, tiers).map((color, index) => `Andar ${index + 1}: ${color}`).join('\n')
        : tierFrostingColors
            .slice(0, tiers)
            .map((color, index) => `Andar ${index + 1}: ${frostingOptions.find((option) => option.value === color)?.label ?? color}`)
            .join('\n');
    const circumferenceLabels = tierCircumferences.slice(0, tiers).map((circumference, index) => `Andar ${index + 1}: ${circumference} cm`).join('\n');
    const savoryLabels = savoryOptions.map((option) => `${option.label}: ${savoryDistribution[option.value]}`).join('\n');
    const extrasLabels = [
      `• Cupcakes: ${cupcakeQuantity} unidade(s) - ${formatCurrency(cupcakeQuantity * 8)}`,
      `• Centros de salgados: ${savoryCenterQuantity} - ${formatCurrency(savoryCenterQuantity * 120)}`,
      savoryCenterQuantity > 0 ? `• Distribuicao dos salgados:\n${savoryLabels}` : '• Distribuicao dos salgados: nao informada',
      `• Acabamento decorativo: ${decorationFinish === 'glitter' ? 'Glitter (+ R$ 10,00)' : 'Po decorado (sem acrescimo)'}`,
    ].join('\n');
    const deliveryLabel = fulfillmentType === 'entrega' ? 'Entrega' : 'Retirada';
    const dateLabel = fulfillmentDate ? new Date(`${fulfillmentDate}T12:00:00`).toLocaleDateString('pt-BR') : 'A combinar';
    const referenceLabel = referencePhoto ? `${referencePhoto.name} (vou enviar a foto em seguida no WhatsApp)` : 'Sem foto de referencia';
    const decorationLabels = decorationFinish === 'glitter' ? 'Glitter (+ R$ 10,00)' : 'Po decorado (sem acrescimo)';

    const sections = [
      'Olá! Quero enviar este pedido de bolo personalizado:',
      '',
      `Tema: ${themeLabel}`,
      `Foto de referencia: ${referenceLabel}`,
      `Tamanho: ${size} - ${tiers} ${tiers === 1 ? 'andar' : 'andares'}`,
      'Circunferência:',
      circumferenceLabels,
      `Massa: ${flavorLabel}`,
      'Recheios:',
      fillingLabels,
      'Cores/cobertura:',
      colorLabels,
      `Adicionais: ${decorationLabels}`,
      `Topo: ${topperType === 'custom' ? 'Personalizado' : 'Simples'}`,
      `Mensagem do topo: ${topperMessage || 'Sem mensagem'}`,
      `${deliveryLabel} em: ${dateLabel}`,
      `Total estimado: ${formatCurrency(total)}`,
    ];

    const richSections = [
      'NOVO PEDIDO DE BOLO PERSONALIZADO',
      '━━━━━━━━━━━━━━━━━━━━',
      '',
      `Tema: ${themeLabel}`,
      `Foto de referencia: ${referenceLabel}`,
      '',
      'ESTRUTURA DO BOLO',
      `• Tamanho: ${size}`,
      `• Andares: ${tiers}`,
      '• Circunferencia:',
      circumferenceLabels,
      '',
      'SABORES E RECHEIOS',
      `• Massa: ${flavorLabel}`,
      '• Recheios:',
      fillingLabels,
      '',
      'COBERTURA E DECORACAO',
      '• Cores/cobertura:',
      colorLabels,
      `• Acabamento decorativo: ${decorationFinish === 'glitter' ? 'Glitter (+ R$ 10,00)' : 'Po decorado (sem acrescimo)'}`,
      '',
      'EXTRAS',
      extrasLabels,
      '',
      'TOPO DO BOLO',
      `• Tipo: ${topperType === 'custom' ? 'Personalizado' : 'Simples'}`,
      `• Mensagem: ${topperMessage || 'Sem mensagem'}`,
      '',
      'RECEBIMENTO',
      `• Modalidade: ${deliveryLabel}`,
      `• Data: ${dateLabel}`,
      '',
      'TOTAL ESTIMADO',
      formatCurrency(total),
      '',
      '━━━━━━━━━━━━━━━━━━━━',
      'Gostaria de confirmar disponibilidade e detalhes do pedido.',
    ];

    return richSections.join('\n');
  }, [
    decorationFinish,
    fillings,
    flavor,
    fulfillmentDate,
    fulfillmentType,
    referencePhoto,
    selectedTheme,
    size,
    cupcakeQuantity,
    savoryCenterQuantity,
    savoryDistribution,
    themeId,
    tierCircumferences,
    tierFrostingColors,
    tiers,
    topperMessage,
    topperType,
    total,
  ]);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  const finalizeOrder = () => {
    setCheckoutOpen(true);
  };

  const handleReferencePhoto = (file?: File) => {
    if (!file) {
      return;
    }

    if (referencePhoto?.previewUrl) {
      URL.revokeObjectURL(referencePhoto.previewUrl);
    }

    setReferencePhoto({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    });
  };

  const removeReferencePhoto = () => {
    if (referencePhoto?.previewUrl) {
      URL.revokeObjectURL(referencePhoto.previewUrl);
    }

    setReferencePhoto(null);
  };

  return (
    <>
      <aside className="flex min-h-[640px] min-w-0 flex-col border-t border-[#ead8c8] bg-white lg:max-h-[720px] lg:border-l lg:border-t-0">
        <div className="border-b border-[#ead8c8] px-5 py-5 sm:px-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#be3455]">FB Confeitaria</p>
          <h1 className="mt-2 text-2xl font-bold text-[#3f2a21]">Monte seu bolo personalizado</h1>
        </div>

      <div className="flex gap-2 overflow-x-auto border-b border-[#ead8c8] px-4 py-4 sm:px-7">
        {steps.map((step, index) => (
          <button
            key={step}
            type="button"
            onClick={() => setCurrentStep(index)}
            className={`flex min-w-[104px] items-center gap-2 rounded-[8px] border px-3 py-2 text-left text-xs font-semibold transition sm:min-w-[120px] sm:text-sm ${
              currentStep === index
                ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
            }`}
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-current text-[11px] text-white">
              {index < currentStep ? <Check size={14} /> : index + 1}
            </span>
            {step}
          </button>
        ))}
      </div>

      <div className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#3f2a21]">{activeTitle}</h2>
          <span className="rounded-[8px] bg-[#f8f1ea] px-3 py-1 text-sm font-semibold text-[#765448]">
            {currentStep + 1}/{steps.length}
          </span>
        </div>

        {currentStep === 0 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Quantidade de andares</p>
              <div className="grid gap-3">
                {sizeOptions.map((option) => (
                  <OptionButton
                    key={option.value}
                    selected={size === option.value}
                    label={option.label}
                    description={`${option.description} - estrutura ${formatCurrency(option.basePrice)}`}
                    onClick={() => setSize(option.value as CakeSize)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold text-[#5b4036]">Circunferencia por andar</p>
              {Array.from({ length: tiers }, (_, tierIndex) => (
                <div key={tierIndex}>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]">Andar {tierIndex + 1}</p>
                  <div className="grid grid-cols-5 gap-2">
                    {circumferenceOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setTierCircumference(tierIndex, option.valueNumber as TierCircumference)}
                        className={`rounded-[8px] border px-2 py-3 text-center text-sm font-bold transition ${
                          tierCircumferences[tierIndex] === option.valueNumber
                            ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                            : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <input
              type="search"
              value={themeSearch}
              onChange={(event) => setThemeSearch(event.target.value)}
              placeholder="Buscar tema: safari, gamer, princesa..."
              className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
            />

            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex min-w-0 gap-4">
                {selectedTheme.topperAsset && (
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-[8px] bg-white p-2">
                    <img src={selectedTheme.topperAsset} alt={`Topo ${selectedTheme.name}`} className="max-h-full max-w-full object-contain" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="break-words text-sm font-bold text-[#3f2a21]">{selectedTheme.name}</p>
                  <p className="mt-1 text-xs font-semibold text-[#8b6d60]">
                    {selectedTheme.category} - {selectedTheme.visualElements.join(', ')}
                  </p>
                  <div className="mt-3 flex gap-2">
                    {selectedTheme.palette.map((color) => (
                      <span key={color} className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:max-h-[460px]">
              {filteredThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setTheme(theme.id as CakeThemeId)}
                  className={`rounded-[8px] border p-3 text-left transition ${
                    themeId === theme.id ? 'border-[#be3455] bg-[#fff1f5]' : 'border-[#ead8c8] bg-white hover:border-[#d8b8aa]'
                  }`}
                >
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    {theme.topperAsset && (
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[8px] bg-[#fffaf7] p-1.5">
                        <img src={theme.topperAsset} alt="" className="max-h-full max-w-full object-contain" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-black text-[#3f2a21]">{theme.name}</span>
                      <span className="mt-1 block text-xs font-semibold text-[#8b6d60]">{theme.category}</span>
                    </span>
                    <span className="shrink-0 text-xs font-bold text-[#be3455]">+ {formatCurrency(theme.price)}</span>
                  </div>
                  <div className="mt-3 flex gap-1.5">
                    {theme.palette.map((color) => (
                      <span key={color} className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-5">
            <label className="block cursor-pointer rounded-[8px] border border-dashed border-[#d8b8aa] bg-[#fffaf7] p-5 text-center transition hover:border-[#be3455] hover:bg-[#fff1f5]">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => handleReferencePhoto(event.target.files?.[0])}
              />
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-[#be3455] shadow-soft">
                <ImagePlus size={22} />
              </span>
              <span className="mt-3 block text-base font-black text-[#3f2a21]">Adicionar foto de referencia</span>
              <span className="mt-1 block text-sm font-semibold leading-6 text-[#775f54]">
                Use uma imagem de inspiracao para tema, cores, topo ou acabamento.
              </span>
            </label>

            {referencePhoto && (
              <div className="overflow-hidden rounded-[8px] border border-[#ead8c8] bg-white">
                <div className="relative aspect-video bg-[#f8f1ea]">
                  <img src={referencePhoto.previewUrl} alt="Referencia do bolo" className="h-full w-full object-contain" />
                  <button
                    type="button"
                    onClick={removeReferencePhoto}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/92 text-[#3f2a21] shadow-soft"
                    title="Remover foto"
                  >
                    <X size={17} />
                  </button>
                </div>
                <p className="truncate px-4 py-3 text-sm font-bold text-[#5b4036]">{referencePhoto.name}</p>
              </div>
            )}

            <p className="rounded-[8px] bg-[#f8f1ea] p-4 text-sm font-semibold leading-6 text-[#775f54]">
              Por limitacao do WhatsApp Web, a foto nao vai anexada automaticamente. O pedido vai avisar que voce enviara a imagem logo depois.
            </p>
          </div>
        )}

        {currentStep === 3 && (
          <div className="grid gap-3">
            {flavorOptions.map((option) => (
              <OptionButton
                key={option.value}
                selected={flavor === option.value}
                label={option.label}
                description={option.description}
                onClick={() => setFlavor(option.value as CakeFlavor)}
              />
            ))}
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-5">
            {Array.from({ length: tiers }, (_, tierIndex) => (
              <div key={tierIndex}>
                <p className="mb-2 text-sm font-bold text-[#5b4036]">Andar {tierIndex + 1}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {fillingOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFilling(tierIndex, option.value as Filling)}
                      className={`rounded-[8px] border px-3 py-3 text-left text-sm transition ${
                        fillings[tierIndex] === option.value
                          ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]'
                          : 'border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]'
                      }`}
                    >
                      <span className="block font-bold">{option.label}</span>
                      <span className="mt-1 block text-xs opacity-75">+ {formatCurrency(option.price ?? 0)}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-7">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Cor por andar</p>
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => setFrostingColor(frostingColor)}
                  className="rounded-[8px] border border-[#ead8c8] bg-white px-3 py-2 text-sm font-bold text-[#6f5a50] transition hover:border-[#d8b8aa]"
                >
                  Aplicar cor atual em todos
                </button>
              </div>
              <div className="space-y-4">
                {Array.from({ length: tiers }, (_, tierIndex) => (
                  <div key={tierIndex}>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]">Andar {tierIndex + 1}</p>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3">
                      {frostingOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          title={`${option.label} - andar ${tierIndex + 1}`}
                          onClick={() => setTierFrostingColor(tierIndex, option.value as FrostingColor)}
                          className={`grid aspect-square place-items-center rounded-[8px] border transition ${
                            tierFrostingColors[tierIndex] === option.value ? 'border-[#be3455] ring-2 ring-[#f9a8d4]' : 'border-[#ead8c8]'
                          }`}
                        >
                          <span className="h-8 w-8 rounded-full border border-black/10" style={{ backgroundColor: option.color }} />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Acabamento decorativo</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionButton
                  selected={decorationFinish === 'powder'}
                  label="Po decorado"
                  description="Sem acrescimo"
                  onClick={() => setDecorationFinish('powder' as DecorationFinish)}
                />
                <OptionButton
                  selected={decorationFinish === 'glitter'}
                  label="Glitter"
                  description="+ R$ 10,00"
                  onClick={() => setDecorationFinish('glitter' as DecorationFinish)}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Tipo do topo</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionButton
                  selected={topperType === 'simple'}
                  label="Topo simples"
                  description="+ R$ 14,00"
                  onClick={() => setTopperType('simple' as TopperType)}
                />
                <OptionButton
                  selected={topperType === 'custom'}
                  label="Topo personalizado"
                  description="+ R$ 35,00"
                  onClick={() => setTopperType('custom' as TopperType)}
                />
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#5b4036]">Mensagem do topo</span>
              <input
                type="text"
                value={topperMessage}
                onChange={(event) => setTopperMessage(event.target.value)}
                placeholder={topperType === 'custom' ? 'Ex: Feliz 30, Ana!' : 'Ex: Parabens'}
                className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
              />
              <span className="mt-2 block text-xs font-semibold text-[#8b6d60]">{topperMessage.length}/28 caracteres</span>
            </label>
          </div>
        )}

        {currentStep === 7 && (
          <div className="space-y-7">
            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-black text-[#3f2a21]">Cupcakes</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-[#775f54]">R$ 8,00 por unidade.</p>
                </div>
                <strong className="shrink-0 text-[#be3455]">{formatCurrency(cupcakeQuantity * 8)}</strong>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-bold text-[#5b4036]">Quantidade de cupcakes</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={cupcakeQuantity}
                  onChange={(event) => setCupcakeQuantity(Number(event.target.value))}
                  className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                />
              </label>
            </div>

            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-black text-[#3f2a21]">Salgados diversos</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-[#775f54]">Cada centro de salgados custa R$ 120,00.</p>
                </div>
                <strong className="shrink-0 text-[#be3455]">{formatCurrency(savoryCenterQuantity * 120)}</strong>
              </div>

              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-bold text-[#5b4036]">Quantidade de centros</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={savoryCenterQuantity}
                  onChange={(event) => setSavoryCenterQuantity(Number(event.target.value))}
                  className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                />
              </label>

              <div className="mt-5">
                <p className="mb-3 text-sm font-bold text-[#5b4036]">Distribuicao entre as opcoes</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {savoryOptions.map((option) => (
                    <label key={option.value} className="block">
                      <span className="mb-1 block text-xs font-bold uppercase tracking-[0.12em] text-[#8b6d60]">{option.label}</span>
                      <input
                        type="number"
                        min={0}
                        inputMode="numeric"
                        value={savoryDistribution[option.value]}
                        onChange={(event) => setSavoryDistribution(option.value, Number(event.target.value))}
                        className="h-11 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-3 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {currentStep === 8 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-bold text-[#5b4036]">Como voce quer receber?</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <OptionButton
                  selected={fulfillmentType === 'retirada'}
                  label="Retirada"
                  description="Buscar no atelier"
                  onClick={() => setFulfillmentType('retirada')}
                />
                <OptionButton
                  selected={fulfillmentType === 'entrega'}
                  label="Entrega"
                  description="Combinar endereco no WhatsApp"
                  onClick={() => setFulfillmentType('entrega')}
                />
              </div>
            </div>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#5b4036]">
                <CalendarDays size={17} />
                Data do bolo
              </span>
              <input
                type="date"
                value={fulfillmentDate}
                onChange={(event) => setFulfillmentDate(event.target.value)}
                className="h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"
              />
              <span className="mt-2 block text-xs font-semibold text-[#8b6d60]">
                A confirmacao de disponibilidade acontece pelo WhatsApp.
              </span>
            </label>

            <div className="rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4 text-sm font-semibold leading-6 text-[#6f5a50]">
              <p className="font-black text-[#3f2a21]">Resumo para envio</p>
              <p className="mt-2 break-words">Tema: {selectedTheme.name}</p>
              <p className="break-words">{tiers} {tiers === 1 ? 'andar' : 'andares'} - {tierCircumferences.slice(0, tiers).join(', ')} cm</p>
              <p className="break-words">Referencia: {referencePhoto?.name ?? 'sem foto'}</p>
              <p className="break-words">Cupcakes: {cupcakeQuantity} unidade(s)</p>
              <p className="break-words">Centros de salgados: {savoryCenterQuantity}</p>
              <p className="break-words">Decoracao: {decorationFinish === 'glitter' ? 'Glitter' : 'Po decorado'}</p>
              <p className="break-words">{fulfillmentType === 'entrega' ? 'Entrega' : 'Retirada'}: {fulfillmentDate ? new Date(`${fulfillmentDate}T12:00:00`).toLocaleDateString('pt-BR') : 'data a combinar'}</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-[#ead8c8] bg-[#fffaf7] px-5 py-5 sm:px-7">
        <div className="mb-4 flex items-end justify-between gap-4">
          <span className="text-sm font-semibold text-[#765448]">Total atualizado</span>
          <strong className="text-2xl text-[#3f2a21]">{formatCurrency(total)}</strong>
        </div>
        <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] gap-2 sm:grid-cols-[48px_1fr_48px] sm:gap-3">
          <button
            type="button"
            title="Etapa anterior"
            onClick={() => setCurrentStep((step) => Math.max(0, step - 1))}
            disabled={currentStep === 0}
            className="grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={20} />
          </button>
          {currentStep === steps.length - 1 ? (
            <button
              type="button"
              onClick={finalizeOrder}
              className="flex h-12 min-w-0 items-center justify-center gap-2 rounded-[8px] bg-[#be3455] px-3 text-sm font-bold text-white transition hover:bg-[#a92847] sm:px-4 sm:text-base"
            >
              <Send size={19} />
              Finalizar pedido
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentStep((step) => Math.min(steps.length - 1, step + 1))}
              className="h-12 rounded-[8px] bg-[#3f2a21] px-3 text-sm font-bold text-white transition hover:bg-[#2d1d17] sm:px-4 sm:text-base"
            >
              Continuar
            </button>
          )}
          <button
            type="button"
            title="Proxima etapa"
            onClick={() => setCurrentStep((step) => Math.min(steps.length - 1, step + 1))}
            disabled={currentStep === steps.length - 1}
            className="grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      </aside>
      <CheckoutPrepModal open={checkoutOpen} total={total} whatsappUrl={whatsappUrl} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}

interface OptionButtonProps {
  selected: boolean;
  label: string;
  description?: string;
  onClick: () => void;
}

function OptionButton({ selected, label, description, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-w-0 rounded-[8px] border px-4 py-4 text-left transition ${
        selected ? 'border-[#be3455] bg-[#fff1f5] text-[#8a2340]' : 'border-[#ead8c8] bg-white text-[#5b4036] hover:border-[#d8b8aa]'
      }`}
    >
      <span className="block break-words text-base font-bold">{label}</span>
      {description && <span className="mt-1 block break-words text-sm opacity-75">{description}</span>}
    </button>
  );
}
