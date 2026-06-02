import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, BookOpen, GraduationCap, Video, ExternalLink, Play } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { MOCK_MATERIALS } from '../data/mockData';
import { Category, Material } from '../types';

const Materials = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<Category>('Short Notes');

  const filteredMaterials = MOCK_MATERIALS.filter(item => {
    const matchesCategory = item.category === activeTab;
    const matchesSearch = item.course_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const CategoryIcon = ({ category }: { category: Category }) => {
    switch (category) {
      case 'Short Notes': return <FileText className="h-5 w-5" />;
      case 'Worked Exercises': return <BookOpen className="h-5 w-5" />;
      case 'Previous Exams': return <GraduationCap className="h-5 w-5" />;
      case 'Videos': return <Video className="h-5 w-5" />;
    }
  };

  const MaterialCard = ({ material }: { material: Material }) => (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100 uppercase tracking-wide">
            {material.course_code}
          </span>
          <CategoryIcon category={material.category} />
        </div>
        <CardTitle className="text-lg font-bold text-slate-900 leading-tight">
          {material.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow pb-4">
        <p className="text-sm text-slate-500 line-clamp-2">
          {material.description}
        </p>
      </CardContent>
      <CardFooter className="pt-0">
        {material.category === 'Videos' ? (
          <Link to={`/materials/video/${material.id}`} className="w-full">
            <Button variant="default" className="w-full bg-blue-600 hover:bg-blue-700">
              <Play className="h-4 w-4 mr-2" />
              Watch Now
            </Button>
          </Link>
        ) : (
          <Button 
            variant="outline" 
            className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
            onClick={() => window.open(material.file_url, '_blank')}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Open PDF
          </Button>
        )}
      </CardFooter>
    </Card>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Materials Dashboard</h1>
          <p className="text-slate-600">Access your university-level support materials.</p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Filter by course code (e.g., CS101)..."
              className="pl-10 h-11 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Tabs 
            value={activeTab} 
            onValueChange={(val) => setActiveTab(val as Category)}
            className="w-full md:w-auto"
          >
            <TabsList className="bg-slate-200/50 p-1">
              <TabsTrigger value="Short Notes" className="data-[state=active]:bg-white">Notes</TabsTrigger>
              <TabsTrigger value="Worked Exercises" className="data-[state=active]:bg-white">Exercises</TabsTrigger>
              <TabsTrigger value="Previous Exams" className="data-[state=active]:bg-white">Exams</TabsTrigger>
              <TabsTrigger value="Videos" className="data-[state=active]:bg-white">Videos</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((material) => (
              <MaterialCard key={material.id} material={material} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-slate-300">
              <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No materials found matching your search.</p>
              <Button 
                variant="ghost" 
                onClick={() => setSearchQuery('')}
                className="mt-2 text-blue-600"
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Materials;