export type ToolCategory =
  | "content-generation"
  | "instagram"
  | "engagement"
  | "analytics"
  | "multi-platform"
  | "premium";

export type ToolDefinition = {
  slug: string;
  name: string;
  category: ToolCategory;
  creditsCost: number;
  description: string;
};

export const TOOL_DEFINITIONS: ToolDefinition[] = [
  { slug: "ai-caption-generator", name: "AI Caption Generator", category: "content-generation", creditsCost: 2, description: "Generate engaging captions with hashtag bundles." },
  { slug: "ai-hashtag-generator", name: "AI Hashtag Generator", category: "content-generation", creditsCost: 2, description: "Create niche-aware and trending hashtag sets." },
  { slug: "post-idea-generator", name: "Post Idea Generator", category: "content-generation", creditsCost: 2, description: "Generate post ideas based on your industry and audience." },
  { slug: "ai-comment-generator", name: "AI Comment Generator", category: "content-generation", creditsCost: 2, description: "Create authentic comments for engagement workflows." },
  { slug: "fake-post-creator", name: "Fake Post/Tweet Creator", category: "content-generation", creditsCost: 3, description: "Build realistic mock social posts for demos and presentations." },
  { slug: "instagram-story-viewer", name: "Anonymous Instagram Story Viewer", category: "instagram", creditsCost: 4, description: "Analyze publicly available story data via compliant integrations." },
  { slug: "recently-following-viewer", name: "Recently Following Viewer", category: "instagram", creditsCost: 4, description: "Track newly-followed public accounts from profile snapshots." },
  { slug: "instagram-followers-export", name: "Download Followers List", category: "instagram", creditsCost: 3, description: "Export followers for public accounts to CSV/Excel/JSON." },
  { slug: "instagram-following-export", name: "Download Following List", category: "instagram", creditsCost: 3, description: "Export following lists for public accounts." },
  { slug: "instagram-comments-export", name: "Download Comments", category: "instagram", creditsCost: 3, description: "Bulk export comments from selected posts." },
  { slug: "anonymous-post-reel-viewer", name: "Anonymous Post/Reel Viewer", category: "instagram", creditsCost: 4, description: "Open compliant public post/reel previews for research workflows." },
  { slug: "random-comment-picker", name: "Random Comment Picker", category: "engagement", creditsCost: 2, description: "Fair winner selection from a comment dataset." },
  { slug: "contest-manager", name: "Contest Manager", category: "engagement", creditsCost: 4, description: "Manage multiple campaigns and entrant rules." },
  { slug: "bulk-account-analyzer", name: "Bulk Account Analyzer", category: "engagement", creditsCost: 5, description: "Score accounts by activity and quality signals." },
  { slug: "engagement-filter", name: "Engagement Filter", category: "engagement", creditsCost: 3, description: "Filter comments by relevance, quality and keyword rules." },
  { slug: "winner-notification-manager", name: "Winner Notification Manager", category: "engagement", creditsCost: 3, description: "Queue winner notifications by email/DM templates." },
  { slug: "followers-following-export", name: "Followers/Following Export", category: "analytics", creditsCost: 3, description: "Export profile graph with lightweight analytics." },
  { slug: "comments-export-tool", name: "Comments Export Tool", category: "analytics", creditsCost: 3, description: "Bulk comments export with metadata." },
  { slug: "engagement-report-generator", name: "Engagement Report Generator", category: "analytics", creditsCost: 5, description: "Generate detailed engagement reports by platform." },
  { slug: "audience-analytics-dashboard", name: "Audience Analytics Dashboard", category: "analytics", creditsCost: 5, description: "Demographics and engagement pattern summaries." },
  { slug: "campaign-report-builder", name: "Campaign Report Builder", category: "analytics", creditsCost: 5, description: "Campaign-specific KPI reporting and exports." },
  { slug: "tiktok-video-downloader", name: "TikTok Video Downloader", category: "multi-platform", creditsCost: 4, description: "Download supported TikTok public videos." },
  { slug: "tiktok-comments-export", name: "TikTok Comments Export", category: "multi-platform", creditsCost: 4, description: "Export TikTok comments and metadata." },
  { slug: "twitter-thread-analyzer", name: "Twitter Thread Analyzer", category: "multi-platform", creditsCost: 4, description: "Analyze thread engagement and sentiment." },
  { slug: "youtube-video-analyzer", name: "YouTube Video Analyzer", category: "multi-platform", creditsCost: 4, description: "Analyze YouTube comments and watch engagement." },
  { slug: "facebook-page-tools", name: "Facebook Page Tools", category: "multi-platform", creditsCost: 4, description: "Export page posts, comments and audience stats." },
  { slug: "bulk-dm-sender", name: "Bulk DM Sender", category: "premium", creditsCost: 8, description: "Schedule safe-rate bulk messaging workflows." },
  { slug: "account-scheduler", name: "Account Scheduler", category: "premium", creditsCost: 6, description: "Schedule cross-platform posts and reminders." },
  { slug: "developer-api-access", name: "API Access", category: "premium", creditsCost: 1, description: "Manage API keys and usage for custom integrations." },
  { slug: "white-label-solution", name: "White-label Solution", category: "premium", creditsCost: 10, description: "Branding and workspace controls for agencies." },
];

export const TOOL_BY_SLUG = Object.fromEntries(
  TOOL_DEFINITIONS.map((tool) => [tool.slug, tool]),
) as Record<string, ToolDefinition>;
