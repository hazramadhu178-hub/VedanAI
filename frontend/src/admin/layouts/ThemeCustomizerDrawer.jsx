import React from 'react';
import { X, RotateCcw } from 'lucide-react';
export const HEADER_THEMES = [
  {
    id: 'light',
    label: 'Default White',
    swatchClass: 'bg-white border border-gray-300',
    bgClass: 'bg-white',
    darkText: true,
  },
  {
    id: 'midnight',
    label: 'Midnight Bloom',
    swatchClass: 'bg-midnight-bloom',
    bgClass: 'bg-midnight-bloom',
    darkText: false,
  },
  {
    id: 'arielle',
    label: 'Arielle Smile',
    swatchClass: 'bg-arielle-smile',
    bgClass: 'bg-arielle-smile',
    darkText: false,
  },
  {
    id: 'grow',
    label: 'Grow Early',
    swatchClass: 'bg-grow-early',
    bgClass: 'bg-grow-early',
    darkText: false,
  },
  { id: 'royal', label: 'Royal Blue', swatchClass: 'bg-[#3f6ad8]', bgClass: 'bg-[#3f6ad8]', darkText: false },
  {
    id: 'charcoal',
    label: 'Dark Slate',
    swatchClass: 'bg-[#343a40]',
    bgClass: 'bg-[#343a40]',
    darkText: false,
  },
];
export const SIDEBAR_THEMES = [
  {
    id: 'light',
    label: 'Default White',
    swatchClass: 'bg-white border border-gray-300',
    bgClass: 'bg-white',
    darkText: true,
  },
  {
    id: 'midnight',
    label: 'Midnight Bloom',
    swatchClass: 'bg-midnight-bloom',
    bgClass: 'bg-midnight-bloom',
    darkText: false,
  },
  {
    id: 'charcoal',
    label: 'Dark Charcoal',
    swatchClass: 'bg-[#2b3035]',
    bgClass: 'bg-[#2b3035]',
    darkText: false,
  },
  {
    id: 'royal',
    label: 'Architect Blue',
    swatchClass: 'bg-[#284794]',
    bgClass: 'bg-[#284794]',
    darkText: false,
  },
];
export const ThemeCustomizerDrawer = ({
  open,
  onClose,
  headerThemeId,
  onSelectHeaderTheme,
  sidebarThemeId,
  onSelectSidebarTheme,
  showExtraWidgets,
  onToggleExtraWidgets,
  onResetDefaults,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/25 backdrop-blur-[1px]" onClick={onClose} />

      <div className="relative w-[330px] max-w-[90vw] bg-white h-full z-10 shadow-2xl flex flex-col">
        <div className="h-[60px] px-5 bg-[#f8f9fa] border-b border-gray-200 flex items-center justify-between">
          <div>
            <div className="text-[13.5px] font-bold uppercase tracking-wide text-[#495057]">
              Layout Options
            </div>
            <div className="text-[11.5px] text-[#868e96]">ArchitectUI Theme Customizer</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-gray-200/70 text-[#495057] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 architect-scroll">
          {/* Header Colors */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#3f6ad8]">
                Header Color Scheme
              </span>
              <button
                type="button"
                onClick={() => onSelectHeaderTheme(HEADER_THEMES[0])}
                className="text-[11.5px] text-[#6c757d] hover:text-[#3f6ad8] cursor-pointer"
              >
                Restore Default
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {HEADER_THEMES.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectHeaderTheme(preset)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-[4px] border text-center transition-all cursor-pointer ${
                    headerThemeId === preset.id
                      ? 'border-[#3f6ad8] bg-[#e0f3ff]/40'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className={`w-7 h-7 rounded-full shadow-xs ${preset.swatchClass}`} />
                  <span className="text-[11px] text-[#495057] font-medium leading-tight">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Colors */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#3f6ad8]">
                Sidebar Color Scheme
              </span>
              <button
                type="button"
                onClick={() => onSelectSidebarTheme(SIDEBAR_THEMES[0])}
                className="text-[11.5px] text-[#6c757d] hover:text-[#3f6ad8] cursor-pointer"
              >
                Restore Default
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SIDEBAR_THEMES.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectSidebarTheme(preset)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-[4px] border text-left transition-all cursor-pointer ${
                    sidebarThemeId === preset.id
                      ? 'border-[#3f6ad8] bg-[#e0f3ff]/40'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full shrink-0 shadow-xs ${preset.swatchClass}`} />
                  <span className="text-[11.5px] text-[#495057] font-medium leading-tight">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Extended Analytics Section Toggle */}
          <div className="pt-2 border-t border-gray-100">
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#3f6ad8] mb-3">
              Dashboard Sections
            </div>
            <label className="flex items-center justify-between p-3 rounded-[4px] bg-[#f8f9fa] border border-gray-200/70 cursor-pointer">
              <div>
                <div className="text-[13px] font-semibold text-[#495057]">Active Users Table</div>
                <div className="text-[11.5px] text-[#868e96]">Show extended orders table below reports</div>
              </div>
              <input
                type="checkbox"
                checked={showExtraWidgets}
                onChange={onToggleExtraWidgets}
                className="w-4 h-4 accent-[#3f6ad8] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-[#f8f9fa]">
          <button
            type="button"
            onClick={onResetDefaults}
            className="w-full py-2 px-4 rounded-[4px] bg-[#343a40] hover:bg-[#23272b] text-white text-[12.5px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All to Screenshot Default
          </button>
        </div>
      </div>
    </div>
  );
};
