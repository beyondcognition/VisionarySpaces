import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import DesignControls from './components/DesignControls';
import ResultDisplay from './components/ResultDisplay';
import { DesignRequest, ROOM_TYPES, DesignCategory } from './types';
import { generateRedesign } from './services/geminiService';

const App: React.FC = () => {
  const [request, setRequest] = useState<DesignRequest>({
    image: null,
    imageBase64: null,
    roomType: ROOM_TYPES[DesignCategory.INTERIOR][0],
    designStyle: 'Modern',
    prompt: '',
    constraints: ''
  });

  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (file: File | null, base64: string | null) => {
    setRequest(prev => ({
      ...prev,
      image: file,
      imageBase64: base64
    }));
    // Clear previous results when new image uploaded
    setGeneratedImage(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!request.image && !request.prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const resultImage = await generateRedesign(request);
      setGeneratedImage(resultImage);
    } catch (err) {
      setError("Failed to generate design. Please try again. " + (err instanceof Error ? err.message : ''));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2 text-sm">
            <span className="font-bold">Error:</span> {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input & Controls (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Current Space</h2>
              <ImageUploader 
                currentImage={request.imageBase64} 
                onImageSelected={handleImageSelected} 
              />
            </section>

            <section>
              <DesignControls 
                request={request}
                isLoading={isLoading}
                onRequestChange={setRequest}
                onSubmit={handleSubmit}
              />
            </section>
          </div>

          {/* Right Column: Results (7 columns) */}
          <div className="lg:col-span-7">
             <div className="sticky top-24">
               <ResultDisplay 
                 originalImage={request.imageBase64}
                 generatedImage={generatedImage}
                 isLoading={isLoading}
               />

               {/* Tips Section */}
               {!isLoading && !generatedImage && (
                 <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <div className="text-indigo-600 font-semibold mb-2 text-sm">Detailed Prompts</div>
                        <p className="text-xs text-slate-500">
                           Describe materials, colors, and specific furniture pieces for better results.
                        </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <div className="text-indigo-600 font-semibold mb-2 text-sm">Upload High Quality</div>
                        <p className="text-xs text-slate-500">
                           Clear, well-lit photos of the entire room work best for structural redesigns.
                        </p>
                    </div>
                    <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <div className="text-indigo-600 font-semibold mb-2 text-sm">Iterate</div>
                        <p className="text-xs text-slate-500">
                           Don't like the result? Tweak the style or constraints and try again.
                        </p>
                    </div>
                 </div>
               )}
             </div>
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} VisionarySpaces AI. All rights reserved.</p>
          <p className="mt-1">Powered by Google Gemini</p>
        </div>
      </footer>
    </div>
  );
};

export default App;