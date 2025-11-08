"use client";

import { useState } from "react";
import { Search, Sparkles, Target, TrendingUp, Globe, Instagram, Filter } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  industry: string;
  location: string;
  platform: string;
  score: number;
  description: string;
  url: string;
  engagement: string;
  visualStyle: string;
  matchReason: string[];
}

export default function Home() {
  const [searching, setSearching] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filters, setFilters] = useState({
    industry: "all",
    location: "all",
    minScore: 70,
  });

  const mockLeads: Lead[] = [
    {
      id: "1",
      name: "Aether Studio",
      industry: "Fashion",
      location: "UK",
      platform: "Instagram",
      score: 95,
      description: "Minimalist luxury fashion brand with strong visual identity",
      url: "instagram.com/aetherstudio",
      engagement: "High (8.5%)",
      visualStyle: "Minimal, Premium, Black & White",
      matchReason: ["Premium aesthetic", "Regular posting", "Visual excellence", "Strong brand identity"]
    },
    {
      id: "2",
      name: "Kinetic Labs",
      industry: "Tech",
      location: "India",
      platform: "Instagram",
      score: 92,
      description: "AI-powered wearable tech with futuristic branding",
      url: "instagram.com/kineticlabs",
      engagement: "Very High (12.3%)",
      visualStyle: "Futuristic, Red accents, Tech-forward",
      matchReason: ["Tech innovation focus", "Cinematic content", "Modern design", "Growing brand"]
    },
    {
      id: "3",
      name: "Noir Gastronomy",
      industry: "F&B",
      location: "UAE",
      platform: "Instagram",
      score: 88,
      description: "High-end dining experience with artistic plating",
      url: "instagram.com/noirgastronomy",
      engagement: "High (9.1%)",
      visualStyle: "Dark, Elegant, Premium",
      matchReason: ["Visual storytelling", "Premium positioning", "Consistent aesthetic", "Active social presence"]
    },
    {
      id: "4",
      name: "Luma Beauty",
      industry: "Beauty",
      location: "USA",
      platform: "Instagram",
      score: 90,
      description: "Clean beauty brand with minimalist packaging",
      url: "instagram.com/lumabeauty",
      engagement: "Very High (11.7%)",
      visualStyle: "Clean, White & Red, Minimal",
      matchReason: ["Perfect color match", "Product storytelling", "Modern aesthetic", "Growth trajectory"]
    },
    {
      id: "5",
      name: "Velocity Lifestyle",
      industry: "Lifestyle",
      location: "India",
      platform: "Instagram",
      score: 86,
      description: "Urban lifestyle brand targeting young professionals",
      url: "instagram.com/velocitylifestyle",
      engagement: "High (8.9%)",
      visualStyle: "Urban, Modern, Cinematic",
      matchReason: ["Target demographic", "Content quality", "Brand evolution", "Collaboration-friendly"]
    },
    {
      id: "6",
      name: "Echo Entertainment",
      industry: "Entertainment",
      location: "UK",
      platform: "Instagram",
      score: 94,
      description: "Indie film production house with unique visual language",
      url: "instagram.com/echoentertainment",
      engagement: "High (10.2%)",
      visualStyle: "Cinematic, Bold, Artistic",
      matchReason: ["Film industry connection", "Visual excellence", "Storytelling focus", "Premium projects"]
    }
  ];

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      setLeads(mockLeads);
      setSearching(false);
    }, 2000);
  };

  const filteredLeads = leads.filter(lead => {
    if (filters.industry !== "all" && lead.industry !== filters.industry) return false;
    if (filters.location !== "all" && lead.location !== filters.location) return false;
    if (lead.score < filters.minScore) return false;
    return true;
  });

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-500";
    if (score >= 80) return "text-yellow-500";
    return "text-orange-500";
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-red-500" />
            <h1 className="text-4xl font-bold tracking-tight">Nodi Verse</h1>
          </div>
          <p className="text-xl text-white/60 mb-2">Lead Research Agent</p>
          <p className="text-white/40 max-w-2xl">
            Identifying premium creative collaboration opportunities for next-gen animation and design
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Controls */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm text-white/60 mb-2">Industry</label>
              <select
                value={filters.industry}
                onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
                className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="all">All Industries</option>
                <option value="Fashion">Fashion</option>
                <option value="Tech">Tech</option>
                <option value="F&B">F&B</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Beauty">Beauty</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm text-white/60 mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="w-full bg-black border border-white/20 rounded px-4 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="all">All Locations</option>
                <option value="India">India</option>
                <option value="UAE">UAE</option>
                <option value="UK">UK</option>
                <option value="USA">USA</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm text-white/60 mb-2">Min Score</label>
              <input
                type="range"
                min="60"
                max="100"
                value={filters.minScore}
                onChange={(e) => setFilters({ ...filters, minScore: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="text-sm text-white/60 mt-1">{filters.minScore}+</div>
            </div>
          </div>
          <button
            onClick={handleSearch}
            disabled={searching}
            className="w-full bg-red-500 hover:bg-red-600 disabled:bg-red-500/50 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {searching ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                Researching Premium Leads...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Search Premium Brands
              </>
            )}
          </button>
        </div>

        {/* Stats Overview */}
        {leads.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-red-500" />
                <span className="text-sm text-white/60">Total Leads</span>
              </div>
              <div className="text-2xl font-bold">{filteredLeads.length}</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-sm text-white/60">Avg Score</span>
              </div>
              <div className="text-2xl font-bold">
                {Math.round(filteredLeads.reduce((acc, lead) => acc + lead.score, 0) / filteredLeads.length)}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Instagram className="w-5 h-5 text-pink-500" />
                <span className="text-sm text-white/60">Instagram</span>
              </div>
              <div className="text-2xl font-bold">
                {filteredLeads.filter(l => l.platform === "Instagram").length}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-white/60">Locations</span>
              </div>
              <div className="text-2xl font-bold">
                {new Set(filteredLeads.map(l => l.location)).size}
              </div>
            </div>
          </div>
        )}

        {/* Leads Grid */}
        {filteredLeads.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-red-500/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{lead.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-white/60">
                      <span className="px-2 py-1 bg-white/10 rounded">{lead.industry}</span>
                      <span className="px-2 py-1 bg-white/10 rounded">{lead.location}</span>
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${getScoreColor(lead.score)}`}>
                    {lead.score}
                  </div>
                </div>

                <p className="text-white/70 mb-4">{lead.description}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="text-xs text-white/40 mb-1">Visual Style</div>
                    <div className="text-sm text-white/80">{lead.visualStyle}</div>
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-1">Engagement</div>
                    <div className="text-sm text-white/80">{lead.engagement}</div>
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-1">Platform</div>
                    <div className="flex items-center gap-2 text-sm text-white/80">
                      <Instagram className="w-4 h-4" />
                      {lead.url}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs text-white/40 mb-2">Match Reasons</div>
                  <div className="flex flex-wrap gap-2">
                    {lead.matchReason.map((reason, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-red-500/20 text-red-300 rounded"
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://${lead.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full bg-white/10 hover:bg-white/20 text-center py-2 rounded transition-colors"
                >
                  View Profile
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {leads.length === 0 && !searching && (
          <div className="text-center py-16">
            <Sparkles className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-white/60">Ready to Find Premium Leads</h3>
            <p className="text-white/40">
              Click the search button to discover brands that align with Nodi Verse's vision
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-white/40 text-sm">
          <p>Nodi Verse Lead Research Agent • AI-Powered Brand Discovery</p>
        </div>
      </div>
    </div>
  );
}
