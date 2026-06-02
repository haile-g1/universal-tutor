import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Play, FileText, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { MOCK_MATERIALS } from '../data/mockData';
import { ScrollArea } from '../components/ui/scroll-area';

const VideoLesson = () => {
  const { id } = useParams();
  const videoMaterials = MOCK_MATERIALS.filter(m => m.category === 'Videos');
  const currentVideo = videoMaterials.find(v => v.id === id) || videoMaterials[0];
  const [selectedId, setSelectedId] = useState(currentVideo.id);

  const activeVideo = videoMaterials.find(v => v.id === selectedId) || currentVideo;

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Header */}
      <div className="h-16 border-b border-slate-800 flex items-center px-4 justify-between bg-slate-950">
        <Link to="/materials" className="flex items-center text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="text-sm font-medium">Back to Materials</span>
        </Link>
        <div className="text-sm font-medium text-slate-300 hidden sm:block">
          {activeVideo.course_code}: {activeVideo.title}
        </div>
        <div className="w-24"></div> {/* Spacer */}
      </div>

      <div className="flex flex-col lg:flex-row flex-grow overflow-hidden">
        {/* Sidebar */}
        <div className="w-full lg:w-80 border-r border-slate-800 bg-slate-950/50">
          <div className="p-4 border-b border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Course Lessons</h3>
          </div>
          <ScrollArea className="h-[300px] lg:h-[calc(100vh-112px)]">
            <div className="flex flex-col">
              {videoMaterials.map((video) => (
                <button
                  key={video.id}
                  onClick={() => setSelectedId(video.id)}
                  className={`flex items-start gap-3 p-4 text-left transition-colors border-b border-slate-800/50 ${
                    selectedId === video.id 
                      ? 'bg-blue-600/10 border-l-4 border-l-blue-600' 
                      : 'hover:bg-slate-800'
                  }`}
                >
                  <div className={`mt-1 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    selectedId === video.id ? 'bg-blue-600' : 'bg-slate-800'
                  }`}>
                    {selectedId === video.id ? <Play className="h-3 w-3 text-white fill-current" /> : <div className="h-2 w-2 rounded-full bg-slate-600" />}
                  </div>
                  <div className="flex-grow">
                    <p className={`text-sm font-medium leading-tight mb-1 ${
                      selectedId === video.id ? 'text-blue-400' : 'text-slate-200'
                    }`}>
                      {video.title}
                    </p>
                    <p className="text-xs text-slate-500">{video.course_code}</p>
                  </div>
                  {selectedId === video.id && <ChevronRight className="h-4 w-4 text-blue-600 self-center" />}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Content */}
        <div className="flex-grow flex flex-col bg-black">
          <div className="aspect-video w-full max-w-5xl mx-auto">
            <iframe
              src={activeVideo.video_url}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={activeVideo.title}
            ></iframe>
          </div>

          <div className="p-6 lg:p-10 bg-slate-900 border-t border-slate-800 flex-grow">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {activeVideo.course_code}
                  </span>
                  <span className="text-slate-500 text-sm">•</span>
                  <span className="text-slate-400 text-sm">Lesson 04</span>
                </div>
                <h1 className="text-2xl font-bold mb-4">{activeVideo.title}</h1>
                <p className="text-slate-400 leading-relaxed max-w-2xl">
                  {activeVideo.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto flex-shrink-0">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12 px-6"
                  onClick={() => window.open(activeVideo.file_url, '_blank')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Notes
                </Button>
                <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <FileText className="h-4 w-4 text-blue-400" />
                    <span>Calculus_Module4.pdf</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoLesson;