/** Everything here is invented for the demo. Nothing is fetched or checked. */
export const exampleClaim = "5G damages your DNA";

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
  label: string;
  platform: string;
}

export type SilenceType = "Immune" | "Skeptical" | "Saturated" | "Suppressed";

export interface SilentRegion {
  lat: number;
  lng: number;
  label: string;
  type: SilenceType;
  radius: number;
  description: string;
}

export interface NetworkNode {
  id: string;
  label: string;
  platform: string;
  size: number;
  tier: number; // 0=origin, 1=first hop, 2=second hop, 3=leaf
  followers?: string;
  timestamp?: string;
  x?: number;
  y?: number;
}

export interface NetworkLink {
  source: string;
  target: string;
  strength: number;
  type: "seed" | "amplify" | "launder" | "organic";
}

export interface NetworkEvent {
  time: string;
  source: string;
  target: string;
  action: string;
  platform: string;
}

export interface TimelinePoint {
  date: string;
  reddit: number;
  youtube: number;
  total: number;
}

export interface AIInsight {
  credibilityScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  originPlatform: string;
  originDate: string;
  semanticAnchor: string;
  explanation: string;
  halfTruths: { claim: string; verdict: "TRUE" | "FALSE" | "MISLEADING" }[];
  spreadProbability: number;
}

export const mockHeatmapPoints: HeatmapPoint[] = [
  { lat: 37.7749, lng: -122.4194, intensity: 0.95, label: "San Francisco", platform: "Reddit" },
  { lat: 40.7128, lng: -74.006, intensity: 0.88, label: "New York", platform: "YouTube" },
  { lat: 51.5074, lng: -0.1278, intensity: 0.82, label: "London", platform: "Reddit" },
  { lat: 28.6139, lng: 77.209, intensity: 0.76, label: "New Delhi", platform: "YouTube" },
  { lat: 35.6762, lng: 139.6503, intensity: 0.7, label: "Tokyo", platform: "Reddit" },
  { lat: -33.8688, lng: 151.2093, intensity: 0.55, label: "Sydney", platform: "YouTube" },
  { lat: 48.8566, lng: 2.3522, intensity: 0.65, label: "Paris", platform: "Reddit" },
  { lat: 55.7558, lng: 37.6173, intensity: 0.6, label: "Moscow", platform: "YouTube" },
  { lat: -23.5505, lng: -46.6333, intensity: 0.72, label: "São Paulo", platform: "Reddit" },
  { lat: 1.3521, lng: 103.8198, intensity: 0.48, label: "Singapore", platform: "YouTube" },
  { lat: 52.52, lng: 13.405, intensity: 0.58, label: "Berlin", platform: "Reddit" },
  { lat: 34.0522, lng: -118.2437, intensity: 0.84, label: "Los Angeles", platform: "YouTube" },
  { lat: 41.9028, lng: 12.4964, intensity: 0.42, label: "Rome", platform: "Reddit" },
  { lat: 31.2304, lng: 121.4737, intensity: 0.38, label: "Shanghai", platform: "YouTube" },
  { lat: 19.4326, lng: -99.1332, intensity: 0.52, label: "Mexico City", platform: "Reddit" },
  { lat: -1.2921, lng: 36.8219, intensity: 0.35, label: "Nairobi", platform: "YouTube" },
  { lat: 25.2048, lng: 55.2708, intensity: 0.45, label: "Dubai", platform: "Reddit" },
  { lat: 59.9139, lng: 10.7522, intensity: 0.3, label: "Oslo", platform: "Reddit" },
  { lat: 39.9042, lng: 116.4074, intensity: 0.5, label: "Beijing", platform: "YouTube" },
  { lat: 6.5244, lng: 3.3792, intensity: 0.4, label: "Lagos", platform: "Reddit" },
];

export const mockNetworkNodes: NetworkNode[] = [
  { id: "origin", label: "ConspiracyBlog.net", platform: "Blog", size: 34, tier: 0, followers: "12K", timestamp: "Mar 1, 08:14" },
  { id: "r1", label: "r/conspiracy", platform: "Reddit", size: 26, tier: 1, followers: "1.8M", timestamp: "Mar 2, 11:03" },
  { id: "r2", label: "r/news", platform: "Reddit", size: 22, tier: 2, followers: "28M", timestamp: "Mar 5, 14:22" },
  { id: "r3", label: "r/science", platform: "Reddit", size: 18, tier: 3, followers: "31M", timestamp: "Mar 7, 09:41" },
  { id: "y1", label: "TruthSeeker TV", platform: "YouTube", size: 24, tier: 1, followers: "340K", timestamp: "Mar 3, 16:55" },
  { id: "y2", label: "Dr. FakeName", platform: "YouTube", size: 22, tier: 2, followers: "890K", timestamp: "Mar 6, 20:12" },
  { id: "y3", label: "NewsAnalysis", platform: "YouTube", size: 16, tier: 3, followers: "52K", timestamp: "Mar 8, 11:30" },
  { id: "t1", label: "@InfoWarrior", platform: "Twitter", size: 26, tier: 1, followers: "420K", timestamp: "Mar 2, 09:31" },
  { id: "t2", label: "@HealthTruth", platform: "Twitter", size: 20, tier: 2, followers: "185K", timestamp: "Mar 4, 13:07" },
  { id: "t3", label: "@SenatorX", platform: "Twitter", size: 30, tier: 2, followers: "2.1M", timestamp: "Mar 9, 08:00" },
  { id: "n1", label: "LocalNews.com", platform: "News", size: 18, tier: 2, followers: "45K", timestamp: "Mar 7, 06:15" },
  { id: "n2", label: "CableNews Tonight", platform: "News", size: 24, tier: 2, followers: "3.2M", timestamp: "Mar 10, 19:00" },
  { id: "f1", label: "FB Group: Truth", platform: "Facebook", size: 15, tier: 3, followers: "28K", timestamp: "Mar 8, 22:40" },
  { id: "f2", label: "FB Page: Health", platform: "Facebook", size: 13, tier: 3, followers: "15K", timestamp: "Mar 9, 14:18" },
  { id: "tg1", label: "TG: RedPill", platform: "Telegram", size: 17, tier: 3, followers: "62K", timestamp: "Mar 10, 03:22" },
  { id: "p1", label: "Podcast: WakeUp", platform: "Podcast", size: 19, tier: 2, followers: "110K", timestamp: "Mar 8, 07:00" },
];

export const mockNetworkLinks: NetworkLink[] = [
  { source: "origin", target: "r1", strength: 0.95, type: "seed" },
  { source: "origin", target: "t1", strength: 0.9, type: "seed" },
  { source: "r1", target: "r2", strength: 0.7, type: "organic" },
  { source: "r1", target: "y1", strength: 0.8, type: "amplify" },
  { source: "t1", target: "t2", strength: 0.85, type: "amplify" },
  { source: "t1", target: "y2", strength: 0.6, type: "amplify" },
  { source: "y1", target: "n1", strength: 0.7, type: "launder" },
  { source: "t2", target: "t3", strength: 0.75, type: "launder" },
  { source: "n1", target: "n2", strength: 0.8, type: "launder" },
  { source: "n2", target: "t3", strength: 0.85, type: "launder" },
  { source: "r2", target: "r3", strength: 0.5, type: "organic" },
  { source: "y2", target: "f1", strength: 0.55, type: "organic" },
  { source: "t2", target: "f2", strength: 0.45, type: "organic" },
  { source: "y1", target: "y3", strength: 0.5, type: "organic" },
  { source: "y2", target: "p1", strength: 0.6, type: "amplify" },
  { source: "f1", target: "tg1", strength: 0.5, type: "organic" },
  { source: "t3", target: "p1", strength: 0.65, type: "amplify" },
];

export const mockNetworkEvents: NetworkEvent[] = [
  { time: "00:00", source: "ConspiracyBlog.net", target: "r/conspiracy", action: "Posted article link", platform: "Reddit" },
  { time: "00:12", source: "ConspiracyBlog.net", target: "@InfoWarrior", action: "Shared via DM", platform: "Twitter" },
  { time: "01:45", source: "@InfoWarrior", target: "@HealthTruth", action: "Retweeted with commentary", platform: "Twitter" },
  { time: "03:20", source: "r/conspiracy", target: "TruthSeeker TV", action: "Video created from thread", platform: "YouTube" },
  { time: "06:10", source: "@HealthTruth", target: "@SenatorX", action: "Quoted tweet with endorsement", platform: "Twitter" },
  { time: "08:30", source: "TruthSeeker TV", target: "LocalNews.com", action: "Cited as source in article", platform: "News" },
  { time: "12:00", source: "@InfoWarrior", target: "Dr. FakeName", action: "Interview clip shared", platform: "YouTube" },
  { time: "14:45", source: "r/conspiracy", target: "r/news", action: "Cross-posted by user", platform: "Reddit" },
  { time: "18:00", source: "LocalNews.com", target: "CableNews Tonight", action: "Picked up for broadcast", platform: "News" },
  { time: "22:30", source: "Dr. FakeName", target: "FB Group: Truth", action: "Video reshared", platform: "Facebook" },
  { time: "24:00", source: "CableNews Tonight", target: "@SenatorX", action: "Senator references on-air", platform: "News" },
  { time: "26:15", source: "r/news", target: "r/science", action: "Debunk thread created", platform: "Reddit" },
  { time: "28:00", source: "@HealthTruth", target: "FB Page: Health", action: "Cross-platform share", platform: "Facebook" },
  { time: "30:45", source: "Dr. FakeName", target: "Podcast: WakeUp", action: "Guest appearance booked", platform: "Podcast" },
  { time: "33:00", source: "FB Group: Truth", target: "TG: RedPill", action: "Forwarded to Telegram channel", platform: "Telegram" },
];

export const mockTimeline: TimelinePoint[] = [
  { date: "Mar 1", reddit: 2, youtube: 0, total: 2 },
  { date: "Mar 3", reddit: 5, youtube: 1, total: 6 },
  { date: "Mar 5", reddit: 12, youtube: 3, total: 15 },
  { date: "Mar 7", reddit: 28, youtube: 8, total: 36 },
  { date: "Mar 9", reddit: 55, youtube: 22, total: 77 },
  { date: "Mar 11", reddit: 120, youtube: 65, total: 185 },
  { date: "Mar 13", reddit: 310, youtube: 180, total: 490 },
  { date: "Mar 15", reddit: 580, youtube: 420, total: 1000 },
  { date: "Mar 17", reddit: 850, youtube: 720, total: 1570 },
  { date: "Mar 19", reddit: 1100, youtube: 950, total: 2050 },
  { date: "Mar 21", reddit: 980, youtube: 1100, total: 2080 },
  { date: "Mar 23", reddit: 750, youtube: 880, total: 1630 },
  { date: "Mar 25", reddit: 520, youtube: 600, total: 1120 },
  { date: "Mar 27", reddit: 350, youtube: 400, total: 750 },
  { date: "Mar 29", reddit: 200, youtube: 250, total: 450 },
];

export const mockAIInsight: AIInsight = {
  credibilityScore: 18,
  riskLevel: "CRITICAL",
  originPlatform: "ConspiracyBlog.net",
  originDate: "2024-03-01",
  semanticAnchor: "5G radiation causes cellular DNA fragmentation",
  explanation:
    "This claim originated from a fringe conspiracy blog and was rapidly amplified through Reddit's r/conspiracy before being laundered through pseudo-scientific YouTube channels. A key inflection point occurred when a former academic with revoked credentials cited fabricated studies, giving the claim a veneer of authority. The narrative exploits legitimate concerns about electromagnetic radiation while making unfounded causal leaps to DNA damage. Cross-platform amplification followed the classic institutional laundering pattern: blog → social media → alt-news → mainstream coverage.",
  halfTruths: [
    { claim: "5G uses higher frequency radio waves than 4G", verdict: "TRUE" },
    { claim: "Radio waves can interact with biological tissue", verdict: "TRUE" },
    { claim: "5G frequencies cause DNA strand breaks", verdict: "FALSE" },
    { claim: "WHO has classified 5G as a carcinogen", verdict: "FALSE" },
    { claim: "Some scientists have raised concerns about long-term effects", verdict: "MISLEADING" },
  ],
  spreadProbability: 0.78,
};

export const mockMetrics = {
  redditPosts: 4230,
  redditComments: 18940,
  youtubeVideos: 342,
  youtubeViews: 2_840_000,
  twitterMentions: 12_500,
  engagementScore: 8.7,
  platformsAffected: 6,
  countriesReached: 34,
};

export const loadingSteps = [
  { label: "Opening the example rumour...", icon: "signal" },
  { label: "Loading sample Reddit & YouTube posts...", icon: "search" },
  { label: "Laying out the story...", icon: "brain" },
  { label: "Drawing the spread curve...", icon: "chart" },
  { label: "Placing the sample accounts...", icon: "cpu" },
  { label: "Drawing the map...", icon: "map" },
];

export const mockSilentRegions: SilentRegion[] = [
  { lat: 60.1699, lng: 24.9384, label: "Helsinki", type: "Immune", radius: 12, description: "High media literacy; claim gained no traction" },
  { lat: 64.1466, lng: -21.9426, label: "Reykjavik", type: "Immune", radius: 10, description: "Strong public trust in institutions" },
  { lat: 56.9496, lng: 24.1052, label: "Riga", type: "Immune", radius: 9, description: "Active fact-checking ecosystem" },
  { lat: 35.6895, lng: 51.389, label: "Tehran", type: "Suppressed", radius: 14, description: "State-level content filtering detected" },
  { lat: 22.3193, lng: 114.1694, label: "Hong Kong", type: "Suppressed", radius: 11, description: "Platform restrictions limit spread" },
  { lat: 21.0285, lng: 105.8542, label: "Hanoi", type: "Suppressed", radius: 10, description: "Government content moderation active" },
  { lat: -34.6037, lng: -58.3816, label: "Buenos Aires", type: "Skeptical", radius: 13, description: "Community debunking countered narrative" },
  { lat: 50.0755, lng: 14.4378, label: "Prague", type: "Skeptical", radius: 11, description: "Counter-narratives dominated discourse" },
  { lat: 37.5665, lng: 126.978, label: "Seoul", type: "Skeptical", radius: 12, description: "Rapid fact-check response neutralized claim" },
  { lat: 45.4215, lng: -75.6972, label: "Ottawa", type: "Saturated", radius: 13, description: "Audience already exposed to similar claims" },
  { lat: 47.4979, lng: 19.0402, label: "Budapest", type: "Saturated", radius: 10, description: "Topic fatigue — engagement declined rapidly" },
  { lat: -37.8136, lng: 144.9631, label: "Melbourne", type: "Saturated", radius: 12, description: "Prior waves exhausted audience attention" },
];
