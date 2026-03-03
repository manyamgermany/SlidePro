import React from 'react';
import { DeckSettings } from '../types';
import { Settings, Sliders, Type, LayoutTemplate, Palette, FileText, Image as ImageIcon, Plus, Globe, MapPin, Key } from 'lucide-react';

interface SidebarProps {
  settings: DeckSettings;
  onChange: (settings: DeckSettings) => void;
  onNew: () => void;
  hasKey?: boolean;
  onSelectKey?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ settings, onChange, onNew, hasKey, onSelectKey }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    onChange({ ...settings, [name]: val });
  };

  return (
    <div className="w-80 glass-panel border-r border-white/50 h-full flex flex-col overflow-y-auto z-10">
      <div className="p-4 border-b border-white/40 flex items-center justify-between bg-white/20">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-700" />
          <h2 className="font-semibold text-zinc-900">Deck Settings</h2>
        </div>
        <button 
          onClick={onNew}
          className="p-1.5 text-zinc-600 hover:text-indigo-700 hover:bg-white/50 rounded-md transition-all"
          title="New Presentation"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Meta */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
            <FileText className="w-4 h-4" />
            <span>Meta</span>
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-600">Title</label>
            <input
              type="text"
              name="title"
              value={settings.title}
              onChange={handleChange}
              className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              placeholder="e.g. Q3 Roadmap"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-600">Audience</label>
            <select
              name="audience"
              value={settings.audience}
              onChange={handleChange}
              className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
            >
              <option value="executive">Executive</option>
              <option value="technical">Technical</option>
              <option value="sales">Sales</option>
              <option value="students">Students</option>
              <option value="general">General Public</option>
            </select>
          </div>
        </section>

        {/* Style & Tone */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
            <Palette className="w-4 h-4" />
            <span>Style & Tone</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-600">Style</label>
              <select
                name="style"
                value={settings.style}
                onChange={handleChange}
                className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              >
                <option value="minimal">Minimal</option>
                <option value="corporate">Corporate</option>
                <option value="playful">Playful</option>
                <option value="bold">Bold</option>
                <option value="data-heavy">Data-Heavy</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-600">Tone</label>
              <select
                name="tone"
                value={settings.tone}
                onChange={handleChange}
                className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              >
                <option value="formal">Formal</option>
                <option value="informal">Informal</option>
                <option value="storytelling">Storytelling</option>
                <option value="reporting">Reporting</option>
              </select>
            </div>
          </div>
        </section>

        {/* Content Options */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
            <LayoutTemplate className="w-4 h-4" />
            <span>Content Options</span>
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-600">Slide Count: {settings.slideCount}</label>
            <input
              type="range"
              name="slideCount"
              min="5"
              max="30"
              value={settings.slideCount}
              onChange={handleChange}
              className="w-full accent-indigo-600 bg-white/30 rounded-full h-2 appearance-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-600">Density</label>
              <select
                name="density"
                value={settings.density}
                onChange={handleChange}
                className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              >
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="dense">Dense</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-zinc-800 cursor-pointer pt-2">
            <input
              type="checkbox"
              name="includeNotes"
              checked={settings.includeNotes}
              onChange={handleChange}
              className="rounded text-indigo-600 focus:ring-indigo-500 bg-white/50 border-white/60"
            />
            Include Speaker Notes
          </label>
        </section>

        {/* AI Data Sources */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
            <Globe className="w-4 h-4" />
            <span>AI Data Sources</span>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-zinc-800 cursor-pointer pt-1">
            <input
              type="checkbox"
              name="useSearch"
              checked={settings.useSearch}
              onChange={handleChange}
              className="rounded text-indigo-600 focus:ring-indigo-500 bg-white/50 border-white/60"
            />
            <Globe className="w-3 h-3 text-zinc-500" />
            Use Google Search
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-zinc-800 cursor-pointer pt-1">
            <input
              type="checkbox"
              name="useMaps"
              checked={settings.useMaps}
              onChange={handleChange}
              className="rounded text-indigo-600 focus:ring-indigo-500 bg-white/50 border-white/60"
            />
            <MapPin className="w-3 h-3 text-zinc-500" />
            Use Google Maps
          </label>
        </section>

        {/* Visuals */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
            <ImageIcon className="w-4 h-4" />
            <span>Visuals</span>
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-600">Visual Density</label>
            <select
              name="visualDensity"
              value={settings.visualDensity}
              onChange={handleChange}
              className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
            >
              <option value="low">Low (Text focus)</option>
              <option value="medium">Medium (Balanced)</option>
              <option value="high">High (Visual focus)</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-600">Image Size</label>
              <select
                name="imageSize"
                value={settings.imageSize}
                onChange={handleChange}
                className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              >
                <option value="1K">1K</option>
                <option value="2K">2K</option>
                <option value="4K">4K</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-zinc-600">Aspect Ratio</label>
              <select
                name="aspectRatio"
                value={settings.aspectRatio}
                onChange={handleChange}
                className="w-full text-sm p-2 rounded-md glass-input text-zinc-900"
              >
                <option value="16:9">16:9</option>
                <option value="4:3">4:3</option>
                <option value="1:1">1:1</option>
                <option value="3:4">3:4</option>
                <option value="9:16">9:16</option>
              </select>
            </div>
          </div>
        </section>

        {/* Advanced Features */}
        <section className="space-y-3 pt-4 border-t border-white/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-zinc-800">
              <Key className="w-4 h-4" />
              <span>API Key Management</span>
            </div>
            {hasKey && (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            )}
          </div>
          <div className="space-y-3">
            <p className="text-xs text-zinc-600 leading-relaxed">
              {hasKey 
                ? "Your API Key is configured. You have access to advanced features like Veo Video Generation and high-quality image generation."
                : "Select your Gemini API key to enable advanced features like Veo Video Generation and high-quality image generation."}
            </p>
            {onSelectKey && (
              <button 
                onClick={onSelectKey}
                className={`w-full py-2 px-3 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${
                  hasKey 
                    ? "bg-white/60 hover:bg-white/80 text-zinc-700 border border-zinc-200 shadow-sm" 
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
                }`}
              >
                <Key className="w-4 h-4" />
                {hasKey ? "Change API Key" : "Connect API Key"}
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
