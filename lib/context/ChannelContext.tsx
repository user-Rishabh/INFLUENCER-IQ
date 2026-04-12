'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Channel } from '@/lib/types';
import { getChannels } from '@/lib/supabase/actions';

interface ChannelContextType {
  selectedChannel: Channel | null;
  setSelectedChannel: (channel: Channel | null) => void;
  channels: Channel[];
  refreshChannels: () => Promise<void>;
}

const ChannelContext = createContext<ChannelContextType | undefined>(undefined);

export function ChannelProvider({ children }: { children: React.ReactNode }) {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);

  const refreshChannels = async () => {
    try {
      const data = await getChannels();
      setChannels(data);
    } catch (err) {
      console.error("Failed to load channels in context", err);
    }
  };

  useEffect(() => {
    refreshChannels();
  }, []);

  return (
    <ChannelContext.Provider value={{ selectedChannel, setSelectedChannel, channels, refreshChannels }}>
      {children}
    </ChannelContext.Provider>
  );
}

export function useChannel() {
  const context = useContext(ChannelContext);
  if (context === undefined) {
    throw new Error('useChannel must be used within a ChannelProvider');
  }
  return context;
}
