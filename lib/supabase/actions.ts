import { Channel, Deal } from '../types';
import { createClient as createBrowserClient } from './client';
import { createClient as createServerClient } from './server';

// These functions will use the appropriate client based on the environment
const getClient = () => {
  if (typeof window === 'undefined') {
    return createServerClient();
  }
  return createBrowserClient();
};

// Channels
export async function getChannels() {
  const supabase = getClient();
  const { data, error } = await supabase.from('channels').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as Channel[];
}

export async function createChannel(channel: Omit<Channel, 'id' | 'created_at'>) {
  const supabase = getClient();
  const { data, error } = await supabase.from('channels').insert(channel).select().single();
  if (error) throw error;
  return data as Channel;
}

export async function updateChannel(id: string, updates: Partial<Channel>) {
  const supabase = getClient();
  const { data, error } = await supabase.from('channels').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Channel;
}

export async function deleteChannel(id: string) {
  const supabase = getClient();
  const { error } = await supabase.from('channels').delete().eq('id', id);
  if (error) throw error;
}

// Deals
export async function getDeals() {
  const supabase = getClient();
  const { data, error } = await supabase.from('deals').select('*').order('deadline', { ascending: true });
  if (error) throw error;
  return data as Deal[];
}

export async function createDeal(deal: Omit<Deal, 'id' | 'created_at'>) {
  const supabase = getClient();
  const { data, error } = await supabase.from('deals').insert(deal).select().single();
  if (error) throw error;
  return data as Deal;
}

export async function updateDeal(id: string, updates: Partial<Deal>) {
  const supabase = getClient();
  const { data, error } = await supabase.from('deals').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data as Deal;
}

export async function deleteDeal(id: string) {
  const supabase = getClient();
  const { error } = await supabase.from('deals').delete().eq('id', id);
  if (error) throw error;
}
