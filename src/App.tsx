import React, { useState, useMemo } from 'react';
import { sports } from './data/sports';
import { Calculator, Map, Maximize } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [inputValue, setInputValue] = useState<string>('100000');
  const [selectedSport, setSelectedSport] = useState<string>('american-football');

  const parsedValue = parseFloat(inputValue);
  const isValidInput = !isNaN(parsedValue) && parsedValue > 0;

  const result = useMemo(() => {
    if (!isValidInput) return null;

    const sport = sports.find((s) => s.id === selectedSport);

    if (!sport) return null;

    const areaInSqm = parsedValue;
    const pitches = areaInSqm / sport.areaSqm;

    return {
      pitches: pitches,
      sportName: sport.name,
      sportColor: sport.color,
      sportDesc: sport.description,
      sportAreaSqm: sport.areaSqm,
      venueSingular: sport.venueSingular,
      venuePlural: sport.venuePlural,
      markingsColor: sport.markingsColor || 'rgba(255, 255, 255, 0.3)',
    };
  }, [parsedValue, isValidInput, selectedSport]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-green-200">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-2xl mb-6">
            <Calculator className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4">
            How Many Fields?
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Visualize the size of any area by converting it into the number of sports pitches.
            Because saying "it's 6 football fields long" just makes sense.
          </p>
        </header>

        {/* Main Calculator Card */}
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 md:p-10 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Area Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Maximize className="w-4 h-4" />
                Area Size (m²)
              </label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="e.g. 100000"
                min="0"
                className="w-full text-2xl md:text-3xl font-light border-b-2 border-gray-200 focus:border-green-500 bg-transparent py-2 outline-none transition-colors"
              />
            </div>

            {/* Sport Select */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Map className="w-4 h-4" />
                Favorite Sport
              </label>
              <div className="relative">
                <select
                  value={selectedSport}
                  onChange={(e) => setSelectedSport(e.target.value)}
                  className="w-full text-xl md:text-2xl font-light border-b-2 border-gray-200 focus:border-green-500 bg-transparent py-2 outline-none appearance-none cursor-pointer transition-colors"
                >
                  {sports.map((sport) => (
                    <option key={sport.id} value={sport.id}>
                      {sport.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Results Area */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={selectedSport + inputValue}
            className="bg-gray-900 rounded-[32px] p-8 md:p-12 text-white overflow-hidden relative"
          >
            {/* Background decorative element */}
            <div 
              className="absolute top-0 right-0 w-64 h-64 opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
              style={{ backgroundColor: result.sportColor }}
            />

            <div className="relative z-10 text-center">
              <p className="text-gray-400 font-medium uppercase tracking-widest text-sm mb-4">
                Equivalent To
              </p>
              
              <div className="flex flex-col items-center justify-center mb-6">
                <span className="text-7xl md:text-9xl font-bold tracking-tighter" style={{ color: result.sportColor }}>
                  {result.pitches.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
                <span className="text-2xl md:text-4xl font-light mt-2">
                  {result.sportName} {result.pitches === 1 ? result.venueSingular : result.venuePlural}
                </span>
              </div>

              <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base">
                Based on a standard area of {result.sportAreaSqm.toLocaleString()} m² per {result.venueSingular.toLowerCase()}.
                <br />
                <span className="italic opacity-75">{result.sportDesc}</span>
              </p>

              {/* Visualization Grid */}
              <div className="mt-12">
                <Visualization 
                  pitches={result.pitches} 
                  color={result.sportColor} 
                  venuePlural={result.venuePlural} 
                  venueSingular={result.venueSingular} 
                  markingsColor={result.markingsColor}
                />
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}

function Visualization({ pitches, color, venuePlural, venueSingular, markingsColor }: { pitches: number; color: string; venuePlural: string; venueSingular: string; markingsColor: string }) {
  // Cap visualization to avoid performance issues with huge numbers
  const maxVisualized = 500;
  const isCapped = pitches > maxVisualized;
  const displayPitches = isCapped ? maxVisualized : pitches;
  
  const fullPitches = Math.floor(displayPitches);
  const fractionalPitch = displayPitches - fullPitches;

  let borderRadius = '0.125rem'; // rounded-sm
  let innerBorderRadius = '1px';

  if (venueSingular === 'Oval') {
    borderRadius = '50%';
    innerBorderRadius = '50%';
  } else if (venueSingular === 'Rink') {
    borderRadius = '0.5rem'; // rounded-lg
    innerBorderRadius = '0.375rem';
  } else if (venueSingular === 'Pool') {
    borderRadius = '0';
    innerBorderRadius = '0';
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: fullPitches }).map((_, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: Math.min(i * 0.02, 1) }}
            key={i}
            className="w-8 h-12 md:w-10 md:h-14 border-2 border-white/20 relative overflow-hidden"
            style={{ backgroundColor: color, borderRadius }}
          >
            {/* Pitch markings (generic) */}
            <div className="absolute inset-0 border m-1" style={{ borderRadius: innerBorderRadius, borderColor: markingsColor }} />
            <div className="absolute top-1/2 left-0 right-0 h-px" style={{ backgroundColor: markingsColor }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border" style={{ borderColor: markingsColor }} />
          </motion.div>
        ))}
        
        {fractionalPitch > 0.01 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: Math.min(fullPitches * 0.02, 1) }}
            className="w-8 h-12 md:w-10 md:h-14 border-2 border-white/20 relative overflow-hidden bg-gray-800"
            style={{ borderRadius }}
          >
            <div 
              className="absolute bottom-0 left-0 right-0"
              style={{ 
                height: `${fractionalPitch * 100}%`,
                backgroundColor: color 
              }}
            />
            {/* Pitch markings (generic) */}
            <div className="absolute inset-0 border m-1" style={{ borderRadius: innerBorderRadius, borderColor: markingsColor }} />
            <div className="absolute top-1/2 left-0 right-0 h-px" style={{ backgroundColor: markingsColor }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border" style={{ borderColor: markingsColor }} />
          </motion.div>
        )}
      </div>
      
      {isCapped && (
        <p className="text-gray-500 text-sm mt-6 italic">
          Visualization capped at {maxVisualized} {venuePlural.toLowerCase()}. That's a lot of {venuePlural.toLowerCase()}!
        </p>
      )}
    </div>
  );
}
