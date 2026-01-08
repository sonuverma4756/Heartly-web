import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Upload, 
  Save, 
  ArrowLeft, 
  FileBox, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  Lock
} from 'lucide-react';
import { ApkConfig } from '../types';

interface AdminPanelProps {
  currentConfig: ApkConfig;
  onSave: (config: ApkConfig) => void;
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ currentConfig, onSave, onBack }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Form State
  const [version, setVersion] = useState(currentConfig.version);
  const [url, setUrl] = useState(currentConfig.url);
  const [notes, setNotes] = useState(currentConfig.releaseNotes);
  
  // Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Check for new password "nayandeep"
    if (password === 'nayandeep') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid Access Key');
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate network upload
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // In a real app, this would be the response from the server
          setUrl(`https://cdn.heartlyvoice.com/builds/${file.name}`);
          setVersion((prev) => {
             // Try to guess version from filename like "app-v2.3.apk"
             const match = file.name.match(/v(\d+(\.\d+)*)/);
             return match ? match[1] : prev;
          });
          return 100;
        }
        return prev + 5; // increment progress
      });
    }, 100);
  };

  const handleSave = () => {
    onSave({
      version,
      url,
      releaseNotes: notes,
      lastUpdated: new Date().toISOString()
    });
    alert('Settings Saved Successfully');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#020205] flex items-center justify-center px-4 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-900/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="glass-card w-full max-w-md p-8 rounded-3xl relative z-10 border border-white/10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center mb-4 shadow-lg border border-white/5">
              <Lock className="w-8 h-8 text-violet-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Admin Access</h2>
            <p className="text-gray-400 text-sm">Enter security key to manage application.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password (nayandeep)"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>
            {error && <p className="text-red-400 text-sm flex items-center"><AlertCircle className="w-3 h-3 mr-1"/> {error}</p>}
            
            <button 
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-violet-900/20"
            >
              Access Dashboard
            </button>
            <button 
              type="button"
              onClick={onBack}
              className="w-full text-gray-500 text-sm hover:text-white py-2"
            >
              Return to Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020205] text-white">
      {/* Header */}
      <div className="glass-nav sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 rounded-full hover:bg-white/5 transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </button>
            <h1 className="text-xl font-bold">Admin Console</h1>
          </div>
          <div className="flex items-center space-x-2">
            <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center">
              <ShieldCheck className="w-3 h-3 mr-1" />
              SECURE
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        
        {/* Version Info Card */}
        <div className="glass-card p-8 rounded-3xl border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <FileBox className="w-5 h-5 mr-2 text-violet-400" />
            APK Management
          </h2>

          <div className="space-y-6">
            
            {/* Drag & Drop Zone */}
            <div 
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                dragActive ? 'border-violet-500 bg-violet-500/5' : 'border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
               <input 
                  type="file" 
                  id="apk-upload" 
                  className="hidden" 
                  accept=".apk" 
                  onChange={handleFileSelect}
                />
               
               {isUploading ? (
                 <div className="py-4">
                    <Loader2 className="w-10 h-10 text-violet-500 animate-spin mx-auto mb-4" />
                    <p className="text-white font-medium mb-2">Uploading Build...</p>
                    <div className="w-full max-w-[200px] h-1.5 bg-gray-700 rounded-full mx-auto overflow-hidden">
                       <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                 </div>
               ) : (
                 <div className="py-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-lg font-medium mb-1">Upload New Version</p>
                    <p className="text-sm text-gray-500 mb-4">Drag & drop your .apk file here or browse</p>
                    <label 
                      htmlFor="apk-upload"
                      className="inline-block px-6 py-2 bg-white text-black text-sm font-bold rounded-full cursor-pointer hover:bg-gray-200 transition-colors"
                    >
                      Choose File
                    </label>
                 </div>
               )}
            </div>

            {/* Manual Entry Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Version Number</label>
                <input 
                  type="text" 
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 transition-colors"
                  placeholder="e.g. 2.1.0"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium">Download URL</label>
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 transition-colors"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm text-gray-400 font-medium">Release Notes / What's New</label>
               <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                  placeholder="Describe the updates in this version..."
               />
            </div>

          </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-end">
          <button 
            onClick={handleSave}
            className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 transition-opacity px-8 py-3 rounded-xl font-bold text-white shadow-lg shadow-violet-900/20"
          >
            <Save className="w-5 h-5" />
            <span>Save & Publish</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminPanel;