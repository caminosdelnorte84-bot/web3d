import React, { useState, useRef, useMemo } from 'react';
import { Product } from '../types.ts';
import macetaBulbasaurImg from '../assets/images/maceta_bulbasaur_3d_1797171674495.jpg';

interface Studio3DCustomizerProps {
  onAddCustomToCart: (product: Product, quantity: number, selectedColor?: string) => void;
}

type MaterialId = 'pla-plus' | 'petg-termico' | 'resina-8k';
type FinishId = 'crudo' | 'pintado-artesanal' | 'metalizado';

interface StlAnalysis {
  fileName: string;
  fileSizeKB: number;
  triangles: number | null;
}

const MATERIALS: {
  id: MaterialId;
  name: string;
  subtitle: string;
  multiplier: number;
  layerHeight: string;
}[] = [
  {
    id: 'pla-plus',
    name: 'PLA+ Alta Densidad',
    subtitle: 'Ideal para figuras y deco',
    multiplier: 1,
    layerHeight: '0.12 mm',
  },
  {
    id: 'petg-termico',
    name: 'PETG Térmico',
    subtitle: 'Mayor resistencia térmica y mecánica',
    multiplier: 1.2,
    layerHeight: '0.16 mm',
  },
  {
    id: 'resina-8k',
    name: 'Resina SLA 8K',
    subtitle: 'Detalle microscópico de museo',
    multiplier: 1.65,
    layerHeight: '0.03 mm',
  },
];

const FINISHES: {
  id: FinishId;
  name: string;
  subtitle: string;
  surchargeRate: number;
}[] = [
  {
    id: 'crudo',
    name: 'Impresión limpia',
    subtitle: 'Sin soportes, lista para usar o pintar',
    surchargeRate: 0,
  },
  {
    id: 'pintado-artesanal',
    name: 'Pintado artesanal',
    subtitle: 'Aerógrafo cel-shading + laca mate',
    surchargeRate: 0.45,
  },
  {
    id: 'metalizado',
    name: 'Metalizado estudio',
    subtitle: 'Acabado oro, bronce o grafito metálico',
    surchargeRate: 0.35,
  },
];

const COLORS = [
  { name: 'Negro Mate', hex: '#1E222A' },
  { name: 'Rojo Carmesí', hex: '#FF4D52' },
  { name: 'Blanco Hueso', hex: '#E8E6DF' },
  { name: 'Cian Eléctrico', hex: '#38BDF8' },
  { name: 'Oro Silk', hex: '#D4AF37' },
  { name: 'Turquesa', hex: '#14B8A6' },
];

const PRESET_TEMPLATES = [
  { id: 'busto', label: 'Busto / Figura', basePrice: 12000 },
  { id: 'soporte', label: 'Soporte Gamer', basePrice: 11000 },
  { id: 'logo', label: 'Logo Corpóreo', basePrice: 14500 },
  { id: 'llavero', label: 'Pack Merch / Llaveros', basePrice: 4800 },
];

export const Studio3DCustomizer: React.FC<Studio3DCustomizerProps> = ({
  onAddCustomToCart,
}) => {
  const [stlFile, setStlFile] = useState<StlAnalysis | null>(null);
  const [templateId, setTemplateId] = useState<string>('busto');
  const [materialId, setMaterialId] = useState<MaterialId>('pla-plus');
  const [finishId, setFinishId] = useState<FinishId>('pintado-artesanal');
  const [heightCm, setHeightCm] = useState<number>(22);
  const [selectedColor, setSelectedColor] = useState<string>('Negro Mate');
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const analyzeFile = async (file: File) => {
    const fileSizeKB = Math.max(1, Math.round(file.size / 1024));
    let triangles: number | null = null;

    try {
      if (file.name.toLowerCase().endsWith('.stl') && file.size > 84) {
        const headerSlice = file.slice(80, 84);
        const buffer = await headerSlice.arrayBuffer();
        const view = new DataView(buffer);
        const count = view.getUint32(0, true);
        // Sanity check for binary STL
        if (count > 0 && 84 + count * 50 === file.size) {
          triangles = count;
        }
      }
    } catch {
      triangles = null;
    }

    setStlFile({
      fileName: file.name,
      fileSizeKB,
      triangles,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) analyzeFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) analyzeFile(file);
  };

  const pricing = useMemo(() => {
    const template = PRESET_TEMPLATES.find((t) => t.id === templateId) || PRESET_TEMPLATES[0];
    const material = MATERIALS.find((m) => m.id === materialId) || MATERIALS[0];
    const finish = FINISHES.find((f) => f.id === finishId) || FINISHES[0];

    const scaleFactor = Math.pow(heightCm / 15, 1.45);
    const fileComplexityBonus = stlFile
      ? Math.min(1.25, 1 + (stlFile.fileSizeKB / 45000))
      : 1;

    const rawUnit =
      template.basePrice *
      scaleFactor *
      material.multiplier *
      (1 + finish.surchargeRate) *
      fileComplexityBonus;

    // Wholesale tier discount
    const discountRate = quantity >= 25 ? 0.25 : quantity >= 10 ? 0.15 : 0;
    const unitPrice = Math.round((rawUnit * (1 - discountRate)) / 100) * 100;
    const totalPrice = unitPrice * quantity;
    const estimatedGrams = Math.round(Math.pow(heightCm / 10, 2.2) * 38);
    const estimatedHours = Math.max(2, Math.round(estimatedGrams / 16));

    return {
      unitPrice,
      totalPrice,
      discountRate,
      estimatedGrams,
      estimatedHours,
      material,
      finish,
      template,
    };
  }, [templateId, materialId, finishId, heightCm, quantity, stlFile]);

  const handleAddCustomOrder = () => {
    const titleLabel = stlFile
      ? `Impresión STL: ${stlFile.fileName}`
      : `Pedido Custom: ${pricing.template.label}`;

    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: `${titleLabel} (${heightCm} cm)`,
      category: `${pricing.material.name} · ${pricing.finish.name}`,
      categorySlug: 'figuras',
      price: pricing.unitPrice,
      badge: 'A MEDIDA',
      badgeColor: 'secondary',
      image: macetaBulbasaurImg,
      altText: `Impresión 3D personalizada ${titleLabel}`,
      description:
        notes.trim() ||
        `Pieza a medida de ${heightCm} cm en ${pricing.material.name} (${pricing.material.layerHeight}), terminación ${pricing.finish.name}, color base ${selectedColor}.`,
      specs: {
        height: `${heightCm} cm`,
        material: pricing.material.name,
        finish: pricing.finish.name,
        printTech: `Resolución ${pricing.material.layerHeight} · ~${pricing.estimatedGrams}g`,
      },
      freeShipping: pricing.totalPrice >= 30000,
      installments: `3 cuotas sin interés de $${Math.round(pricing.unitPrice / 3).toLocaleString('es-AR')}`,
    };

    onAddCustomToCart(customProduct, quantity, selectedColor);
  };

  const whatsappText = encodeURIComponent(
    `Hola Cstore.3d! Cotizé una impresión 3D a medida:\n` +
      `• Modelo: ${stlFile ? stlFile.fileName : pricing.template.label}\n` +
      `• Altura: ${heightCm} cm\n` +
      `• Material: ${pricing.material.name}\n` +
      `• Acabado: ${pricing.finish.name}\n` +
      `• Color: ${selectedColor}\n` +
      `• Cantidad: ${quantity} u.\n` +
      `• Presupuesto estimado: $${pricing.totalPrice.toLocaleString('es-AR')}` +
      (notes ? `\n• Notas: ${notes}` : '') +
      `&utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=impresion3d-lanzamiento`
  );

  return (
    <section
      id="cotizador-3d"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full"
    >
      <div className="bg-[#151922] rounded-2xl border border-[#242B38] overflow-hidden">
        {/* Top Studio Bar */}
        <div className="p-6 sm:p-8 border-b border-[#242B38] flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#11141B]">
          <div>
            <span className="text-[#7df4ff] text-xs font-semibold block">
              Laboratorio 3D a Medida
            </span>
            <h2 className="text-headline-lg text-[#F8FAFC] mt-1">
              Cotizador Instantáneo de Impresión 3D
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 max-w-2xl">
              Subí tu archivo <span className="font-mono text-[#E6E9F0]">.STL / .OBJ / .3MF</span> o elegí una referencia para calcular escala, material, acabado artesanal y tiempo de taller al instante.
            </p>
          </div>
          <div className="text-xs text-[#64748B] font-mono tabular-nums shrink-0">
            Resolución desde 0.03 mm · Envíos a todo el país
          </div>
        </div>

        {/* Main 2-Column Studio Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: File Upload & Parameters */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#242B38]">
            {/* STL Upload Zone */}
            <div>
              <span className="text-xs font-semibold text-[#F8FAFC] block mb-2.5">
                1. Archivo 3D o tipo de pieza
              </span>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`p-4 rounded-xl border border-dashed transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                  isDragging
                    ? 'border-[#7df4ff] bg-[#7df4ff]/10'
                    : stlFile
                    ? 'border-[#00E599]/50 bg-[#00E599]/5'
                    : 'border-[#364054] bg-[#0F1218] hover:border-[#FF4D52]/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".stl,.obj,.3mf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#1A1F2B] border border-[#242B38] flex items-center justify-center text-[#7df4ff] shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {stlFile ? 'check_circle' : 'upload_file'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    {stlFile ? (
                      <>
                        <p className="text-xs font-semibold text-white truncate">
                          {stlFile.fileName}
                        </p>
                        <p className="text-[11px] text-[#00E599] font-mono tabular-nums">
                          {stlFile.fileSizeKB.toLocaleString('es-AR')} KB
                          {stlFile.triangles
                            ? ` · ${stlFile.triangles.toLocaleString('es-AR')} polígonos`
                            : ' · Archivo listo para laminar'}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-semibold text-[#E6E9F0]">
                          Arrastrá tu archivo .STL, .OBJ o .3MF aquí
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          O hacé clic para seleccionarlo desde tu dispositivo
                        </p>
                      </>
                    )}
                  </div>
                </div>
                {stlFile ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setStlFile(null);
                    }}
                    className="px-2.5 py-1 text-[11px] font-medium text-[#94A3B8] hover:text-white bg-[#1A1F2B] rounded-md border border-[#242B38] cursor-pointer shrink-0"
                  >
                    Quitar
                  </button>
                ) : (
                  <span className="px-3 py-1.5 text-[11px] font-semibold text-[#E6E9F0] bg-[#1A1F2B] rounded-md border border-[#242B38] shrink-0">
                    Subir 3D
                  </span>
                )}
              </div>

              {/* Preset Templates if no STL */}
              {!stlFile && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                  {PRESET_TEMPLATES.map((tpl) => {
                    const active = templateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setTemplateId(tpl.id)}
                        className={`p-2.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#232A3A] border-[#FF4D52] text-white'
                            : 'bg-[#0F1218] border-[#242B38] text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        <span className="block truncate">{tpl.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Material Selector */}
            <div>
              <span className="text-xs font-semibold text-[#F8FAFC] block mb-2.5">
                2. Tecnología y material
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {MATERIALS.map((mat) => {
                  const active = materialId === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setMaterialId(mat.id)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F2533] border-[#FF4D52]'
                          : 'bg-[#0F1218] border-[#242B38] hover:border-[#364054]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white">{mat.name}</span>
                      </div>
                      <span className="text-[11px] text-[#94A3B8] block mt-0.5">
                        {mat.subtitle}
                      </span>
                      <span className="text-[10px] font-mono text-[#7df4ff] block mt-1.5">
                        Capa {mat.layerHeight}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Height Slider & Color Swatches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="height-slider" className="text-xs font-semibold text-[#F8FAFC]">
                    3. Altura / Escala
                  </label>
                  <span className="text-sm font-bold text-[#00E599] font-mono tabular-nums">
                    {heightCm} cm
                  </span>
                </div>
                <input
                  id="height-slider"
                  type="range"
                  min={10}
                  max={80}
                  step={2}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-[#FF4D52] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#64748B] font-mono tabular-nums mt-1">
                  <span>10 cm (Escritorio)</span>
                  <span>45 cm</span>
                  <span>80 cm (Exhibición)</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[#F8FAFC] block mb-2">
                  4. Color base: <span className="text-[#94A3B8] font-normal">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        title={c.name}
                        aria-label={`Color ${c.name}`}
                        className={`w-8 h-8 rounded-full transition-transform cursor-pointer border-2 ${
                          active
                            ? 'border-white scale-110'
                            : 'border-[#364054] hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Finish Selector */}
            <div>
              <span className="text-xs font-semibold text-[#F8FAFC] block mb-2.5">
                5. Terminación superficial
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {FINISHES.map((fin) => {
                  const active = finishId === fin.id;
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => setFinishId(fin.id)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F2533] border-[#00E599]'
                          : 'bg-[#0F1218] border-[#242B38] hover:border-[#364054]'
                      }`}
                    >
                      <span className="text-xs font-bold text-white block">{fin.name}</span>
                      <span className="text-[11px] text-[#94A3B8] block mt-0.5">{fin.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Custom Notes */}
            <div>
              <label htmlFor="custom-notes" className="text-xs font-semibold text-[#F8FAFC] block mb-1.5">
                Notas o referencia del modelo (opcional)
              </label>
              <input
                id="custom-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej: Nombre para grabar, link de Thingiverse/Cults3D, pose específica..."
                className="w-full h-10 px-3.5 bg-[#0F1218] border border-[#242B38] rounded-lg text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#FF4D52]"
              />
            </div>
          </div>

          {/* Right: Live Quote Summary */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#11141B] flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#242B38]">
                <span className="text-xs font-semibold text-[#94A3B8]">
                  Resumen de fabricación
                </span>
                <span className="text-xs font-mono tabular-nums text-[#7df4ff]">
                  ~{pricing.estimatedHours} hs de máquina
                </span>
              </div>

              {/* Technical Specs Breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Modelo base</span>
                  <span className="text-white font-medium truncate max-w-[200px]">
                    {stlFile ? stlFile.fileName : pricing.template.label}
                  </span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Material y resolución</span>
                  <span className="text-white font-medium">
                    {pricing.material.name} ({pricing.material.layerHeight})
                  </span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Altura / Peso estimado</span>
                  <span className="text-white font-mono tabular-nums">
                    {heightCm} cm · ~{pricing.estimatedGrams} g
                  </span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Acabado</span>
                  <span className="text-white font-medium">{pricing.finish.name}</span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Color</span>
                  <span className="text-white font-medium">{selectedColor}</span>
                </div>
              </div>

              {/* Quantity Stepper with Wholesale Tier Info */}
              <div className="p-3.5 bg-[#151922] rounded-xl border border-[#242B38] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-white block">Cantidad de unidades</span>
                  <span className="text-[11px] text-[#00E599]">
                    {pricing.discountRate > 0
                      ? `Descuento mayorista aplicado (-${pricing.discountRate * 100}%)`
                      : '15% OFF desde 10 u. · 25% OFF desde 25 u.'}
                  </span>
                </div>
                <div className="flex items-center border border-[#364054] rounded-lg bg-[#0B0D11]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 text-sm text-[#94A3B8] hover:text-white cursor-pointer"
                    aria-label="Restar unidad"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-white font-mono tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 text-sm text-[#94A3B8] hover:text-white cursor-pointer"
                    aria-label="Sumar unidad"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Display Box */}
              <div className="p-4 bg-[#151922] rounded-xl border border-[#242B38] space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#94A3B8]">Total estimado</span>
                  <span className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums">
                    ${pricing.totalPrice.toLocaleString('es-AR')}
                  </span>
                </div>
                {quantity > 1 && (
                  <div className="flex justify-between text-[11px] text-[#64748B] font-mono tabular-nums">
                    <span>Valor unitario</span>
                    <span>${pricing.unitPrice.toLocaleString('es-AR')} c/u</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#242B38] flex flex-col gap-1 text-xs">
                  <span className="text-[#00E599] font-medium font-mono tabular-nums">
                    3 cuotas sin interés de ${Math.round(pricing.totalPrice / 3).toLocaleString('es-AR')}
                  </span>
                  <span className="text-[#7df4ff] font-medium font-mono tabular-nums">
                    ${Math.round(pricing.totalPrice * 0.85).toLocaleString('es-AR')} abonando por transferencia (-15%)
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleAddCustomOrder}
                className="w-full py-3.5 px-5 bg-[#FF4D52] hover:bg-[#e63c41] text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">add_shopping_cart</span>
                <span>Agregar pedido a medida al carrito</span>
              </button>

              <a
                href={`https://wa.me/541138226627?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 bg-[#151922] hover:bg-[#232A3A] text-[#4edea3] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 border border-[#242B38]"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Enviar archivo / cotización por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};






