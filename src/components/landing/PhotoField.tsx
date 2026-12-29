import { useEffect, useRef, useState } from 'react';
import { useDict } from '../../i18n/context';
import { MAX_ORIGINAL_MB, MAX_PHOTO_BYTES, MAX_PHOTOS, PHOTO_TYPES } from '../../contact-form';
import { readPhoto, toJpeg } from '../simulator/photo';

export type Photo = { url: string; blob: Blob };

/** Fotos opcionales del terreno. Se reducen en el dispositivo del visitante antes de enviarlas. */
export default function PhotoField({
  photos,
  onChange,
  preparing,
  onPreparing,
}: {
  photos: Photo[];
  onChange: (update: (current: Photo[]) => Photo[]) => void;
  preparing: boolean;
  onPreparing: (preparing: boolean) => void;
}) {
  const t = useDict().contact.form;
  const input = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const latest = useRef(photos);
  latest.current = photos;
  useEffect(() => () => latest.current.forEach((photo) => URL.revokeObjectURL(photo.url)), []);

  const add = async (files: File[]) => {
    const room = MAX_PHOTOS - photos.length;
    const problems: string[] = [];
    if (files.length > room) problems.push(t.photosTooMany.replace('{max}', String(MAX_PHOTOS)));

    setErrors([]);
    onPreparing(true);
    // De una en una: varias fotos grandes abiertas a la vez agotan la memoria de un móvil
    for (const file of files.slice(0, room)) {
      if (!PHOTO_TYPES.includes(file.type)) {
        problems.push(t.photosUnreadable.replace('{name}', file.name));
        continue;
      }
      if (file.size > MAX_ORIGINAL_MB * 1024 * 1024) {
        problems.push(t.photosTooBig.replace('{name}', file.name).replace('{size}', String(MAX_ORIGINAL_MB)));
        continue;
      }
      try {
        const blob = await toJpeg(await readPhoto(file), MAX_PHOTO_BYTES);
        const photo = { blob, url: URL.createObjectURL(blob) };
        onChange((current) => [...current, photo]);
      } catch {
        problems.push(t.photosUnreadable.replace('{name}', file.name));
      }
    }
    setErrors([...new Set(problems)]);
    onPreparing(false);
  };

  const remove = (photo: Photo) => {
    URL.revokeObjectURL(photo.url);
    setErrors([]);
    onChange((current) => current.filter((other) => other !== photo));
  };

  return (
    <div role="group" aria-labelledby="fotos-titulo" aria-describedby="fotos-limites">
      <span id="fotos-titulo" className="mb-1 block text-[11px] font-medium tracking-[0.25em] text-sky/80 uppercase">
        {t.photos} <span className="tracking-normal text-white/60 normal-case">({t.optional})</span>
      </span>
      <p id="fotos-limites" className="text-xs font-light text-white/60">
        {t.photosHint.replace('{max}', String(MAX_PHOTOS)).replace('{size}', String(MAX_ORIGINAL_MB))}
      </p>
      <input
        ref={input}
        type="file"
        accept={PHOTO_TYPES.join(',')}
        multiple
        hidden
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = ''; // para poder elegir la misma foto otra vez
          if (files.length) void add(files);
        }}
      />
      <div className="mt-3 flex flex-wrap gap-3">
        {photos.map((photo, i) => (
          <div key={photo.url} className="relative h-20 w-20">
            <img src={photo.url} alt="" className="h-full w-full rounded-xl border border-white/25 object-cover" />
            <button
              type="button"
              onClick={() => remove(photo)}
              aria-label={t.photosRemove.replace('{n}', String(i + 1))}
              className="absolute -top-2 -right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-md transition-colors hover:bg-sky"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        ))}
        {photos.length < MAX_PHOTOS && (
          <button
            type="button"
            disabled={preparing}
            onClick={() => input.current?.click()}
            className="flex h-20 min-w-20 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/35 px-5 text-sm font-light text-white/85 transition-colors hover:border-sky hover:text-sky disabled:cursor-wait disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            {preparing ? t.photosPreparing : t.photosAdd}
          </button>
        )}
      </div>
      <div role="alert">
        {errors.map((message) => (
          <p key={message} className="mt-2 text-sm text-red-300">
            {message}
          </p>
        ))}
      </div>
    </div>
  );
}
