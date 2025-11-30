import React from 'react';
import { Download, RefreshCw, Maximize2 } from 'lucide-react';

interface ResultDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
  isLoading: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, isLoading }) => {
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `visionary-redesign-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!originalImage && !generatedImage) {
    return (
      <div className="h-full min-h-[400px] flex items-center justify-center bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-center text-slate-400 p-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                <Maximize2 className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-lg font-medium">No designs yet</p>
            <p className="text-sm">Upload an image and generate to see results here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">
            {isLoading ? 'Designing in progress...' : generatedImage ? 'Design Result' : 'Ready to Design'}
        </h3>
        {generatedImage && !isLoading && (
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-indigo-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download HD
          </button>
        )}
      </div>

      <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-2xl aspect-video group">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-white z-20">
             <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-6"></div>
             <p className="text-lg font-light tracking-wide animate-pulse">Analyzing Space Structure...</p>
             <p className="text-sm text-indigo-300 mt-2 font-light">Applying textures and lighting</p>
          </div>
        ) : generatedImage ? (
          <img 
            src={generatedImage} 
            alt="Generated Design" 
            className="w-full h-full object-cover"
          />
        ) : (
             <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/50 font-light">Waiting for input...</p>
             </div>
        )}
      </div>

      {generatedImage && !isLoading && (
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
            <div className="bg-blue-100 p-1.5 rounded-full text-blue-600 mt-0.5">
                <RefreshCw className="w-4 h-4" />
            </div>
            <div>
                <h4 className="text-sm font-semibold text-blue-900">Want to refine this look?</h4>
                <p className="text-xs text-blue-700 mt-1">
                    You can modify the instructions on the left and click "Generate Redesign" again. 
                    Try adding specific colors or changing the style.
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;