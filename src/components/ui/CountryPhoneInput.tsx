"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRY_PHONE_CODES, type CountryPhoneCode } from "@/data/countryPhoneCodes";

function CountryFlag({ iso }: { iso: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="inline-flex items-center justify-center w-[18px] h-[13px] rounded-[2px] bg-[#0B0D12]/10 font-mono text-[8px] font-bold text-[#0B0D12] shrink-0">
        {iso}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt={iso}
      width={18}
      height={13}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-[18px] h-[13px] object-cover rounded-[2px] border border-black/10 shrink-0"
    />
  );
}

export default function CountryPhoneInput({
  inputId = "modal-phone",
  selectedCountry,
  onSelectCountry,
  value,
  onChangeDigits,
}: {
  inputId?: string;
  selectedCountry: CountryPhoneCode;
  onSelectCountry: (country: CountryPhoneCode) => void;
  value: string;
  onChangeDigits: (digits: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    const focusTimer = setTimeout(() => searchInputRef.current?.focus(), 20);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRY_PHONE_CODES;
    return COUNTRY_PHONE_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dial.includes(q)
    );
  }, [query]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-stretch rounded-lg sm:rounded-xl bg-[#F6F5F0] border border-black/10 focus-within:bg-white focus-within:border-[#DF1F26] transition-colors">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={`Country code ${selectedCountry.name} +${selectedCountry.dial}`}
          className="inline-flex items-center gap-1.5 pl-2.5 pr-2 py-2 sm:pl-3 sm:pr-2.5 sm:py-3 border-r border-black/10 text-xs sm:text-sm font-semibold text-[#0B0D12] hover:bg-black/[0.04] rounded-l-lg sm:rounded-l-xl shrink-0"
        >
          <CountryFlag key={selectedCountry.iso} iso={selectedCountry.iso} />
          <span className="tabular-nums">+{selectedCountry.dial}</span>
          <ChevronDown
            size={12}
            className={`text-[#0B0D12]/55 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        <input
          id={inputId}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={selectedCountry.maxDigits}
          value={value}
          onChange={(e) => {
            const digits = e.target.value
              .replace(/\D/g, "")
              .slice(0, selectedCountry.maxDigits);
            onChangeDigits(digits);
          }}
          className="w-full min-w-0 bg-transparent px-2.5 py-2 sm:px-3 sm:py-3 text-xs sm:text-sm text-[#0B0D12] outline-none tabular-nums"
        />
      </div>

      {open && (
        <div className="absolute top-full left-0 sm:left-auto sm:right-0 mt-1.5 z-40 w-[260px] sm:w-[290px] max-w-[calc(100vw-3rem)] rounded-xl bg-white border border-black/15 shadow-studio-lg overflow-hidden">
          <div className="flex items-center gap-2 px-2.5 py-2 border-b border-black/10 bg-[#F6F5F0]/70">
            <Search size={13} className="text-[#0B0D12]/45 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full bg-transparent text-xs text-[#0B0D12] placeholder:text-[#0B0D12]/40 outline-none"
            />
          </div>

          <div className="max-h-[155px] overflow-y-auto divide-y divide-black/5">
            {filteredCountries.length === 0 ? (
              <p className="px-3 py-3 text-xs text-[#0B0D12]/50 text-center">
                No matching country
              </p>
            ) : (
              filteredCountries.map((c) => {
                const isSelected = c.iso === selectedCountry.iso;
                const digitText =
                  c.minDigits === c.maxDigits
                    ? `${c.maxDigits}d`
                    : `${c.minDigits}-${c.maxDigits}d`;

                return (
                  <button
                    key={c.iso}
                    type="button"
                    onClick={() => {
                      onSelectCountry(c);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs transition-colors ${
                      isSelected
                        ? "bg-[#DF1F26]/10 text-[#DF1F26] font-semibold"
                        : "hover:bg-[#F6F5F0] text-[#0B0D12]"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CountryFlag iso={c.iso} />
                      <span className="truncate">{c.name}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#0B0D12]/60 shrink-0">
                      <span>+{c.dial}</span>
                      <span className="px-1 py-0.5 rounded bg-black/[0.05] text-[9px]">
                        {digitText}
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
