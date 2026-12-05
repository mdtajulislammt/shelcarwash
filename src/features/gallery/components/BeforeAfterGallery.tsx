import { useState } from 'react';
import { ArrowRightLeft, CheckCircle2, Sparkles, Star } from 'lucide-react';
import { BEFORE_AFTER_GALLERY, WORK_GALLERY } from '@/data/gallery';

export function BeforeAfterGallery() {
  const [sliderPositions, setSliderPositions] = useState<Record<string, number>>({});

  const handleSliderChange = (id: string, val: number) => {
    setSliderPositions((prev) => ({ ...prev, [id]: val }));
  };

  return (
    <div className="space-y-10 py-8">
      <div>
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-brand text-ink">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand">
            Showroom Transformation Gallery
          </span>
        </div>
        <h2 className="text-3xl font-extrabold text-white mt-2">
          Interactive Before & After Results
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
          Drag the slider to compare real Constant Clean jobs — interior extraction and engine bay
          detailing, plus a gallery of recent exterior, ceramic, and polish work.
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-8 ${
          BEFORE_AFTER_GALLERY.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
        }`}
      >
        {BEFORE_AFTER_GALLERY.map((item) => {
          const pos = sliderPositions[item.id] ?? 50;

          return (
            <div
              key={item.id}
              className="bg-surface-2 rounded-3xl border border-zinc-800 p-5 space-y-4 shadow-xl flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{item.title}</h3>
                <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{item.description}</p>
              </div>

              {/* Interactive Image Comparison Box */}
              <div className="relative h-64 w-full rounded-2xl overflow-hidden select-none border border-zinc-700/80">
                {/* AFTER image (base layer) */}
                <img
                  src={item.afterUrl}
                  alt={`${item.title} After`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-lime-400 backdrop-blur-md text-ink font-extrabold text-[10px] uppercase tracking-wider z-10 shadow-md">
                  AFTER
                </span>

                {/* BEFORE image (clipped layer) */}
                <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
                  <img
                    src={item.beforeUrl}
                    alt={`${item.title} Before`}
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-zinc-200 font-extrabold text-[10px] uppercase tracking-wider z-10">
                    BEFORE
                  </span>
                </div>

                {/* Vertical Divider line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-brand shadow-lg pointer-events-none z-20"
                  style={{ left: `${pos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-brand text-ink flex items-center justify-center shadow-lg font-bold">
                    <ArrowRightLeft className="w-4 h-4 text-ink" />
                  </div>
                </div>

                {/* Slider Input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={pos}
                  onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                  aria-label={`Compare before and after: ${item.title}`}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                <span>← Drag to compare</span>
                <span className="text-lime-400 font-bold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>100% Guaranteed</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand">Our Work</span>
          <h3 className="text-2xl font-extrabold text-white mt-2">Recent jobs from the team</h3>
          <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
            Exterior details, ceramic coatings, paint polish, and interior work — all photographed
            on real Constant Clean appointments.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORK_GALLERY.map((photo) => (
            <figure
              key={photo.id}
              className="bg-surface-2 rounded-3xl border border-zinc-800 overflow-hidden shadow-xl flex flex-col"
            >
              <div className="relative h-64 w-full">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand">
                  {photo.category}
                </span>
                <p className="text-sm font-semibold text-white mt-0.5">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
        <div className="p-5 rounded-2xl bg-surface-2 border border-zinc-800 text-center">
          <span className="text-3xl font-black text-brand">1,400+</span>
          <span className="block text-xs text-zinc-400 mt-1 font-medium">Vehicles Detailed</span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-2 border border-zinc-800 text-center flex flex-col items-center justify-center">
          <div className="flex items-center space-x-1 py-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-brand fill-brand" />
            ))}
          </div>
          <span className="block text-xs text-zinc-400 mt-1 font-medium">Google Reviews</span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-2 border border-zinc-800 text-center">
          <span className="text-3xl font-black text-brand">100%</span>
          <span className="block text-xs text-zinc-400 mt-1 font-medium">
            Satisfaction Guarantee
          </span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-2 border border-zinc-800 text-center">
          <span className="text-3xl font-black text-lime-400">3 Years</span>
          <span className="block text-xs text-zinc-400 mt-1 font-medium">
            Ceramic Coating Warranty
          </span>
        </div>
      </div>
    </div>
  );
}
