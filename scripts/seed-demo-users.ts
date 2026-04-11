import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '../.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function seed() {
  console.log('🚀 Starting seeding process...');

  const demoUsers = [
    {
      email: 'techraj@demo.com',
      password: 'demo1234',
      name: 'TechRaj',
      channels: [
        { name: 'TechRaj YT', platform: 'youtube', handle: '@techraj', color: '#ff0000' },
        { name: 'TechRaj IG', platform: 'instagram', handle: 'techraj.official', color: '#e1306c' },
        { name: 'TechRaj Twitter', platform: 'twitter', handle: 'techraj', color: '#1da1f2' }
      ],
      deals: [
        { brand_name: 'NordVPN', deliverable: '60s Integration', amount: 45000, status: 'paid', deadline: '2024-03-15' },
        { brand_name: 'Skillshare', deliverable: 'Dedicated Video', amount: 120000, status: 'live', deadline: '2024-04-20' },
        { brand_name: 'Samsung', deliverable: 'S24 Review', amount: 85000, status: 'negotiating', deadline: '2024-05-10' }
      ]
    },
    {
      email: 'sneha@demo.com',
      password: 'demo1234',
      name: 'SnehaBuilds',
      channels: [
        { name: 'SnehaBuilds YT', platform: 'youtube', handle: '@snehabuilds', color: '#ff0000' },
        { name: 'Sneha IG', platform: 'instagram', handle: 'snehabuilds', color: '#e1306c' }
      ],
      deals: [
        { brand_name: 'Notion', deliverable: 'IG Story Set', amount: 25000, status: 'paid', deadline: '2024-03-10' },
        { brand_name: 'Stripe', deliverable: 'Case Study', amount: 65000, status: 'live', deadline: '2024-04-25' }
      ]
    }
  ];

  for (const user of demoUsers) {
    console.log(`\n👤 Processing user: ${user.email}`);

    // 1. Check if user exists
    const { data: existingUser } = await supabase.auth.admin.listUsers();
    const userFound = existingUser?.users.find(u => u.email === user.email);

    let userId: string;

    if (userFound) {
      console.log('✅ User already exists');
      userId = userFound.id;
    } else {
      // 2. Create user in auth
      const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
        user_metadata: { name: user.name }
      });

      if (createError) {
        console.error(`❌ Error creating user ${user.email}:`, createError.message);
        continue;
      }
      console.log('✨ User created successfully');
      userId = newUser.user.id;
    }

    // Profiles table is handled by trigger, but we ensure it's there
    const { data: profile } = await supabase.from('profiles').select('id').eq('id', userId).single();
    if (!profile) {
        // If trigger didn't run for some reason (e.g. user already existed in auth but not profile)
        await supabase.from('profiles').upsert({ id: userId, name: user.name });
    }

    // 3. Create Channels
    console.log('📺 Creating channels...');
    for (const channelData of user.channels) {
      const { data: channel, error: chError } = await supabase
        .from('channels')
        .upsert({ ...channelData, user_id: userId }, { onConflict: 'user_id,name' })
        .select()
        .single();
      
      if (chError) {
        console.error(`❌ Error creating channel ${channelData.name}:`, chError.message);
        continue;
      }

      // 4. Create sample deals for this channel
      console.log(`💼 Creating deals for ${channelData.name}...`);
      const channelDeals = user.deals.slice(0, 2); // Just add some deals
      for (const dealData of channelDeals) {
        const { error: dError } = await supabase.from('deals').insert({
          ...dealData,
          user_id: userId,
          channel_id: channel.id
        });
        if (dError) console.error(`❌ Error creating deal ${dealData.brand_name}:`, dError.message);
      }
    }
  }

  console.log('\n✅ Seeding complete!');
}

seed().catch(err => {
  console.error('💥 Fatal error during seeding:', err);
  process.exit(1);
});
