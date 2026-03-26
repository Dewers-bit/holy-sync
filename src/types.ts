export interface Story {
  id: string;
  name: string;
  imageUrl: string;
  isLive?: boolean;
}

export interface Post {
  id: string;
  author: {
    name: string;
    campus?: string;
    imageUrl: string;
  };
  type: 'image' | 'announcement';
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isBookmarked?: boolean;
}

export interface Member {
  id: string;
  name: string;
  imageUrl: string;
  status: string;
  department: string;
  isVerified?: boolean;
}

export interface Metric {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'stable';
  icon: string;
  color: string;
}

export interface Activity {
  id: string;
  user: {
    name: string;
    imageUrl: string;
  };
  action: string;
  target: string;
  timestamp: string;
  location?: string;
}
