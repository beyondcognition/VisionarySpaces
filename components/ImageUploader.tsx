import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  currentImage: string | null;
  onImageSelected: (file: File | null, base64: string | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ currentImage, onImageSelected }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelected(file, e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelected(null, null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={inputRef}
        onChange={handleChange}
        accept="image/*"
        className="hidden"
      />
      
      {!currentImage ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200
            flex flex-col items-center justify-center min-h-[300px]
            ${isDragging 
              ? 'border-indigo-500 bg-indigo-50 scale-[1.01]' 
              : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50 bg-white'
            }
          `}
        >
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">Upload your space</h3>
          <p className="text-slate-500 mb-4 max-w-xs text-sm">
            Drag and drop your photo here, or click to browse files.
          </p>
          <div className="text-xs text-slate-400">Supports JPG, PNG (Max 5MB)</div>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden shadow-md border border-slate-200 group">
          <img 
            src={currentImage} 
            alt="Original Space" 
            className="w-full h-auto max-h-[500px] object-cover"
          />
          <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex justify-between items-center text-white">
                <span className="flex items-center gap-2 text-sm font-medium"><ImageIcon className="w-4 h-4" /> Original Image</span>
                <button 
                  onClick={removeImage}
                  className="p-1.5 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
            </div>
          </div>
          <div className="absolute bottom-4 right-4">
             <button 
               onClick={() => inputRef.current?.click()}
               className="bg-white/90 hover:bg-white text-slate-800 text-xs font-semibold py-2 px-4 rounded-full shadow-lg backdrop-blur-sm transition-all"
             >
               Change Photo
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;