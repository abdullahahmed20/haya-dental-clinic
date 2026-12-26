import React from 'react';
import { DentalService } from '@/data/clinic';

export function ServiceVisualIllustration({
  variant,
}: {
  variant: DentalService['visualVariant'];
}) {
  return (
    <div className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#C6A66B]/22 bg-gradient-to-br from-[#F8F6F1] via-[#FFFFFF] to-[#E9E1D5]/65">
      {/* Soft Champagne Aura */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-40 blur-2xl"
        style={{ background: 'radial-gradient(circle, #C6A66B 0%, transparent 70%)' }}
      />

      {variant === 'ceramic' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M42 18C34 18 29 25 31 35C33 46 37 64 43 64C47 64 49 52 54 52C59 52 61 64 65 64C71 64 75 46 77 35C79 25 74 18 66 18C61 18 57 21 54 21C51 21 47 18 42 18Z"
            fill="#FFFFFF"
            stroke="#C6A66B"
            strokeWidth="1.6"
          />
          <path d="M36 28C43 32 65 32 72 28" stroke="#DFC79A" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="88" cy="24" r="2.2" fill="#C6A66B" />
          <path d="M88 16V32M80 24H96" stroke="#C6A66B" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'radiance' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <circle cx="60" cy="40" r="20" stroke="#C6A66B" strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M46 27C41 27 38 32 40 39C42 46 45 55 49 55C52 55 54 48 60 48C66 48 68 55 71 55C75 55 78 46 80 39C82 32 79 27 74 27C70 27 66 29 60 29C54 29 50 27 46 27Z"
            fill="#FFFFFF"
            stroke="#202020"
            strokeWidth="1.4"
          />
          <path d="M26 40H34M86 40H94M60 12V18M60 62V68" stroke="#C6A66B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'implant' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M46 14H74C77 14 79 18 77 25C75 31 71 36 60 36C49 36 45 31 43 25C41 18 43 14 46 14Z"
            fill="#FFFFFF"
            stroke="#202020"
            strokeWidth="1.4"
          />
          <path d="M52 36H68L65 66C64.5 68.5 55.5 68.5 55 66L52 36Z" fill="#EFE7D8" stroke="#C6A66B" strokeWidth="1.4" />
          <path d="M52 44H68M53 51H67M54 58H66" stroke="#C6A66B" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'endodontic' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M44 16C37 16 34 22 36 31C38 41 42 64 47 64C50 64 53 47 60 47C67 47 70 64 73 64C78 64 82 41 84 31C86 22 83 16 76 16C70 16 66 20 60 20C54 20 50 16 44 16Z"
            fill="#FFFFFF"
            stroke="#202020"
            strokeWidth="1.3"
          />
          <path
            d="M48 31C50 40 48 53 47 60M72 31C70 40 72 53 73 60M52 29C56 33 64 33 68 29"
            stroke="#C6A66B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'orthodontic' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path d="M22 44C42 54 78 54 98 44" stroke="#C6A66B" strokeWidth="1.8" strokeLinecap="round" />
          {[32, 48, 72, 88].map((x, idx) => (
            <rect
              key={idx}
              x={x - 6}
              y={idx === 1 || idx === 2 ? 32 : 29}
              width="12"
              height="20"
              rx="4"
              fill="#FFFFFF"
              stroke="#202020"
              strokeWidth="1.2"
            />
          ))}
          {[32, 48, 72, 88].map((x, idx) => (
            <rect
              key={idx}
              x={x - 2.5}
              y={idx === 1 || idx === 2 ? 40 : 37}
              width="5"
              height="5"
              rx="1"
              fill="#C6A66B"
            />
          ))}
        </svg>
      )}

      {variant === 'aligner' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M24 34C36 22 84 22 96 34C98 44 92 56 82 56C68 56 52 56 38 56C28 56 22 44 24 34Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
            stroke="#C6A66B"
            strokeWidth="1.6"
          />
          <path
            d="M34 38C45 45 75 45 86 38"
            stroke="#202020"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'veneer' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M43 18H77C80 18 82 22 81 33C80 47 75 61 60 61C45 61 40 47 39 33C38 22 40 18 43 18Z"
            fill="#FFFFFF"
            stroke="#202020"
            strokeWidth="1.3"
          />
          <path
            d="M47 23H73C75 23 76 26 75 34C74 44 70 54 60 54C50 54 46 44 45 34C44 26 45 23 47 23Z"
            fill="#F8F3E8"
            stroke="#C6A66B"
            strokeWidth="1.5"
          />
        </svg>
      )}

      {variant === 'hygiene' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path
            d="M36 46C46 56 74 56 84 46"
            stroke="#C6A66B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="48" cy="30" r="8" fill="#FFFFFF" stroke="#C6A66B" strokeWidth="1.3" />
          <circle cx="67" cy="24" r="5" fill="#FFFFFF" stroke="#202020" strokeWidth="1.2" />
          <circle cx="78" cy="35" r="3.5" fill="#C6A66B" fillOpacity="0.45" />
        </svg>
      )}

      {variant === 'pediatric' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <circle cx="46" cy="40" r="16" fill="#FFFFFF" stroke="#C6A66B" strokeWidth="1.4" />
          <circle cx="76" cy="42" r="11" fill="#F8F6F1" stroke="#202020" strokeWidth="1.2" />
          <path d="M40 41C43 45 49 45 52 41" stroke="#202020" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M72 43C74 46 78 46 80 43" stroke="#C6A66B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === 'makeover' && (
        <svg viewBox="0 0 120 80" className="h-20 w-28" fill="none">
          <path d="M20 34C38 56 82 56 100 34" stroke="#C6A66B" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M28 33C42 46 78 46 92 33"
            stroke="#202020"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="60" cy="22" r="3.2" fill="#C6A66B" />
          <circle cx="44" cy="25" r="2" fill="#202020" />
          <circle cx="76" cy="25" r="2" fill="#202020" />
        </svg>
      )}
    </div>
  );
}
