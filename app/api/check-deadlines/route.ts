import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { addDays, format } from 'date-fns';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const targetDate = format(addDays(new Date(), 3), 'yyyy-MM-dd');
    
    // 1. Find all deals with deadline on or before 3 days that haven't had reminders sent
    interface DealWithJoins {
      id: string;
      brand_name: string;
      deadline: string;
      amount: number;
      deliverable: string;
      profiles: { email: string; name: string };
      channels: { name: string };
    }

    const { data: deals, error: dealsError } = await supabase
      .from('deals')
      .select(`
        *,
        profiles:user_id (email, name),
        channels:channel_id (name)
      `)
      .lte('deadline', targetDate)
      .eq('reminder_sent', false)
      .neq('status', 'paid');

    if (dealsError) throw dealsError;

    let processed = 0;
    let sent = 0;
    const errors: string[] = [];

    for (const deal of (deals as unknown as DealWithJoins[] || [])) {
      processed++;
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/send-reminder`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dealId: deal.id,
            userEmail: deal.profiles.email,
            userName: deal.profiles.name,
            brandName: deal.brand_name,
            deadline: deal.deadline,
            amount: deal.amount,
            deliverable: deal.deliverable,
            channelName: deal.channels.name
          }),
        });

        const result = await response.json();
        if (result.success) {
          sent++;
        } else {
          errors.push(`Failed for deal ${deal.id}: ${result.error}`);
        }
      } catch (err: unknown) {
        errors.push(`Error processing deal ${deal.id}: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    }

    return NextResponse.json({
      processed,
      sent,
      errors
    });
  } catch (error: unknown) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
