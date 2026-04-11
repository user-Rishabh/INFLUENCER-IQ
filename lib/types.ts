export interface Channel {
  id: string;
  name: string;
  platform: string;
  handle: string;
  subscriber_count: number;
  created_at: string;
}

export interface Deal {
  id: string;
  title: string;
  brand: string;
  amount: number;
  status: 'draft' | 'pending' | 'active' | 'completed' | 'cancelled';
  deadline: string;
  channel_id: string;
  created_at: string;
}
