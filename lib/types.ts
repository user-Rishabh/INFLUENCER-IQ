export interface Channel {
  id: string;
  name: string;
  platform: 'youtube' | 'instagram' | 'twitter';
  handle: string;
  color: string;
  created_at: string;
}

export interface Deal {
  id: string;
  brand_name: string;
  deliverable: string;
  amount: number;
  status: 'pitched' | 'negotiating' | 'live' | 'paid' | 'overdue';
  deadline: string;
  channel_id: string;
  user_id: string;
  notes?: string;
  created_at: string;
}
