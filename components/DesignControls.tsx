import React, { useState } from 'react';
import { DesignRequest, DesignCategory, ROOM_TYPES, DESIGN_STYLES } from '../types';
import { Sparkles, ArrowRight, Wand2, Settings2 } from 'lucide-react';

interface DesignControlsProps {
  request: DesignRequest;
  isLoading: boolean;
  onRequestChange: (newRequest: DesignRequest) => void;
  onSubmit: () => void;
}

const DesignControls: React.FC<DesignControlsProps> = ({ request, isLoading, onRequestChange, onSubmit }) => {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>(DesignCategory.INTERIOR);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleCategoryChange = (category: DesignCategory) => {
    setActiveCategory(category);
    // Reset room type to first in new category
    onRequestChange({ ...request, roomType: ROOM_TYPES[category][0] });
  };

  const isReady = !!request.image || request.prompt.trim().length > 0;

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 h-full">
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-1">Design Parameters</h2>
        <p className="text-slate-500 text-sm">Configure your renovation goals</p>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Design Category</label>
        <div className="flex p-1 bg-slate-100 rounded-lg">
          {Object.values(DesignCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                activeCategory === cat 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Room Type */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Space Type</label>
          <select
            value={request.roomType}
            onChange={(e) => onRequestChange({ ...request, roomType: e.target.value })}
            className="w-full rounded-lg border-slate-200 bg-slate-50 text-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
          >
            {ROOM_TYPES[activeCategory].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Style */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Style</label>
          <select
            value={request.designStyle}
            onChange={(e) => onRequestChange({ ...request, designStyle: e.target.value })}
            className="w-full rounded-lg border-slate-200 bg-slate-50 text-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
          >
            <option value="" disabled>Select a style</option>
            {DESIGN_STYLES.map((style) => (
              <option key={style} value={style}>{style}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Prompt */}
      <div className="space-y-2">
        <label className="flex items-center justify-between text-sm font-medium text-slate-700">
            <span>Vision & Instructions</span>
            <Wand2 className="w-4 h-4 text-indigo-400" />
        </label>
        <textarea
          value={request.prompt}
          onChange={(e) => onRequestChange({ ...request, prompt: e.target.value })}
          placeholder="E.g., I want an open concept with large windows, light wood flooring, and a marble kitchen island. Make it feel airy and bright."
          className="w-full h-32 rounded-lg border-slate-200 bg-slate-50 text-sm focus:border-indigo-500 focus:ring-indigo-500 resize-none p-3 placeholder:text-slate-400"
        />
      </div>

      {/* Advanced Toggle */}
      <div>
        <button 
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
        >
            <Settings2 className="w-4 h-4" />
            {showAdvanced ? 'Hide Constraints' : 'Add Constraints & Requirements'}
        </button>
        
        {showAdvanced && (
             <div className="mt-3 space-y-2 animate-in fade-in slide-in-from-top-2">
                <label className="block text-xs font-medium text-slate-600">Must-haves / Limitations</label>
                <textarea
                    value={request.constraints}
                    onChange={(e) => onRequestChange({ ...request, constraints: e.target.value })}
                    placeholder="E.g., Keep the original ceiling beams. Budget friendly materials. Must accommodate a 6-person dining table."
                    className="w-full h-20 rounded-lg border-slate-200 bg-slate-50 text-sm focus:border-indigo-500 focus:ring-indigo-500 resize-none p-3"
                />
             </div>
        )}
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <button
          onClick={onSubmit}
          disabled={!isReady || isLoading}
          className={`
            w-full py-4 px-6 rounded-xl flex items-center justify-center gap-3 font-semibold text-white shadow-lg shadow-indigo-200
            transition-all duration-300
            ${!isReady 
                ? 'bg-slate-300 cursor-not-allowed' 
                : isLoading 
                    ? 'bg-indigo-500 cursor-wait opacity-90' 
                    : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:scale-[1.02] active:scale-[0.98]'
            }
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>{request.image ? 'Redesigning Space...' : 'Generating Design...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>{request.image ? 'Redesign Space' : 'Generate New Design'}</span>
              <ArrowRight className="w-5 h-5 opacity-70" />
            </>
          )}
        </button>
        {!isReady && (
            <p className="text-center text-xs text-amber-600 mt-3 font-medium">
                Upload a photo to redesign, or enter a description to start.
            </p>
        )}
      </div>
    </div>
  );
};

export default DesignControls;