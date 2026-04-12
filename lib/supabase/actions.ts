import { Channel, Deal } from '../types';
import { createClient as createBrowserClient } from './client';
// These functions use the browser client exclusively for client-side interactions
const getClient = () => {
  return createBrowserClient();
};

export async function signOut() {
  const supabase = await getClient();
  await supabase.auth.signOut();
}

// Channels
export async function getChannels() {
  const supabase = await getClient();
  const { data, error } = await supabase.from('channels').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as Channel[];
}

export async function createChannel(channel: Omit<Channel, 'id' | 'created_at' | 'user_id'>) {
  const supabase = await getClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("User not authenticated");

  const { data, error } = await supabase.from('channels').insert({
    ...channel,
    user_id: user.id
  }).select().single();
  
  if (error) throw error;
  return data as Channel;
}

export async function updateChannel(id: string, updates: Partial<Channel>) {
  const supabase = await getClient();
  const { data, error } = await supabase.from('channels').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Channel;
}

export async function deleteChannel(id: string) {
  const supabase = await getClient();
  const { error } = await supabase.from('channels').delete().eq('id', id);
  if (error) throw error;
}

// Deals
export async function getDeals() {
  const supabase = await getClient();
  const { data, error } = await supabase.from('deals').select('*').order('deadline', { ascending: true });
  if (error) throw error;
  return data as Deal[];
}

export async function createDeal(deal: Omit<Deal, 'id' | 'created_at' | 'user_id'>) {
  const supabase = await getClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("User not authenticated");

  const { data, error } = await supabase.from('deals').insert({
    ...deal,
    user_id: user.id
  }).select().single();

  if (error) throw error;
  return data as Deal;
}

export async function updateDeal(id: string, updates: Partial<Deal>) {
  const supabase = await getClient();
  const { data, error } = await supabase.from('deals').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Deal;
}

export async function deleteDeal(id: string) {
  const supabase = await getClient();
  const { error } = await supabase.from('deals').delete().eq('id', id);
  if (error) throw error;
}

export function computeHealthScore(deal: Deal) {
  let score = 100;
  
  // 1. Deadline urgency
  const deadlineDate = new Date(deal.deadline);
  const today = new Date();
  const diffDays = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (deal.status !== 'paid') {
    if (diffDays < 0) score -= 40; // Overdue
    else if (diffDays <= 3) score -= 20; // Very close
    else if (diffDays <= 7) score -= 10; // Approaching
  }
  
  // 2. Status check
  if (deal.status === 'pitched' && diffDays < 14) score -= 5;
  if (deal.status === 'negotiating' && diffDays < 7) score -= 10;
  
  return Math.max(0, Math.min(100, score));
}
