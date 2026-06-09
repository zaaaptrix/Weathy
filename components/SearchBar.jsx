"use client";

import { useState, useRef, useEffect } from "react";
import { IoSearch, IoLocation } from "react-icons/io5";

export default function SearchBar({ onSelect, onDetectLocation, isDetecting }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const debounceRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch(value) {
    setQuery(value);
    clearTimeout(debounceRef.current);

    if (value.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(value)}`);
        const data = await res.json();
        setResults(data.results || []);
        setIsOpen(true);
      } catch {
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 350);
  }

  function handleSelect(place) {
    setQuery(place.name);
    setIsOpen(false);
    onSelect(place);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 text-lg" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => results.length > 0 && setIsOpen(true)}
            placeholder="Search for a city..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
          />
          {isSearching && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          )}
        </div>
        <button
          onClick={onDetectLocation}
          disabled={isDetecting}
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30 transition-all disabled:opacity-50 shrink-0"
          title="Detect my location"
        >
          <IoLocation className={`text-xl ${isDetecting ? "animate-pulse" : ""}`} />
          <span className="hidden sm:inline text-sm font-medium">
            {isDetecting ? "Detecting..." : "My Location"}
          </span>
        </button>
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden z-50 shadow-2xl">
          {results.map((place, i) => (
            <button
              key={`${place.lat}-${place.lon}-${i}`}
              onClick={() => handleSelect(place)}
              className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors border-b border-white/10 last:border-0"
            >
              <p className="text-white font-medium">{place.name}</p>
              <p className="text-white/50 text-sm truncate">{place.displayName}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
