import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function seed() {
  console.log('🚀 Starting comprehensive seeding process...');

  const demoUsers = [
    {
      email: 'techraj@demo.com',
      password: 'demo1234',
      name: 'TechRaj',
      channels: [
        { name: 'YouTube', platform: 'youtube', handle: '@techraj', color: '#e06060' },
        { name: 'Instagram', platform: 'instagram', handle: '@techraj.ig', color: '#9080e0' },
        { name: 'Twitter', platform: 'twitter', handle: '@techraj_tw', color: '#6090d8' }
      ],
      deals: [
        { brand_name: 'Skillshare', deliverable: 'YouTube integration', amount: 60000, deadline: '2026-04-08', status: 'live' },
        { brand_name: 'NordPass', deliverable: 'YouTube video', amount: 45000, deadline: '2026-04-12', status: 'live' },
        { brand_name: 'Hostinger', deliverable: 'YouTube mention', amount: 38000, deadline: '2026-04-18', status: 'negotiating' },
        { brand_name: '1Password', deliverable: 'YouTube integration', amount: 50000, deadline: '2026-04-25', status: 'negotiating' },
        { brand_name: 'boAt', deliverable: 'Earphones review', amount: 35000, deadline: null, status: 'pitched' },
        { brand_name: 'Canva Pro', deliverable: 'Tutorial sponsorship', amount: 32000, deadline: '2026-03-28', status: 'paid' },
        { brand_name: 'Amazfit', deliverable: 'Instagram Reel', amount: 28000, deadline: '2026-04-20', status: 'live' },
        { brand_name: 'Noise', deliverable: 'Instagram story', amount: 18000, deadline: '2026-04-15', status: 'live' },
        { brand_name: 'OnePlus', deliverable: 'Instagram collab', amount: 42000, deadline: null, status: 'pitched' },
        { brand_name: 'Namecheap', deliverable: 'Twitter thread', amount: 22000, deadline: '2026-04-14', status: 'negotiating' },
        { brand_name: 'GitHub Copilot', deliverable: 'Sponsored tweets', amount: 30000, deadline: '2026-04-22', status: 'pitched' }
      ]
    },
    {
      email: 'sneha@demo.com',
      password: 'demo1234',
      name: 'SnehaBuilds',
      channels: [
        { name: 'YouTube', platform: 'youtube', handle: '@snehabuilds', color: '#e06060' },
        { name: 'Instagram', platform: 'instagram', handle: '@snehabuilds.ig', color: '#9080e0' }
      ],
      deals: [
        { brand_name: 'Notion', deliverable: 'YouTube walkthrough', amount: 40000, deadline: '2026-04-10', status: 'live' },
        { brand_name: 'Vercel', deliverable: 'YouTube sponsorship', amount: 55000, deadline: '2026-04-17', status: 'negotiating' },
        { brand_name: 'MongoDB Atlas', deliverable: 'Tutorial series', amount: 70000, deadline: '2026-04-30', status: 'pitched' },
        { brand_name: 'Figma', deliverable: 'YouTube integration', amount: 35000, deadline: '2026-03-25', status: 'paid' },
        { brand_name: 'Linear', deliverable: 'Instagram carousel', amount: 20000, deadline: '2026-04-13', status: 'live' },
        { brand_name: 'Raycast', deliverable: 'Instagram story', amount: 16000, deadline: '2026-04-08', status: 'live' }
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

    // 3. Profiles table
    await supabase.from('profiles').upsert({ id: userId, name: user.name, email: user.email });

    // 4. Create Channels
    console.log('📺 Creating channels...');
    const channelsMap: Record<string, string> = {};
    for (const channelData of user.channels) {
      // Check if exists
      const { data: existingCh } = await supabase
        .from('channels')
        .select('id')
        .eq('user_id', userId)
        .eq('handle', channelData.handle)
        .single();

      let chId: string;
      if (existingCh) {
        chId = existingCh.id;
      } else {
        const { data: channel, error: chError } = await supabase
          .from('channels')
          .insert({ ...channelData, user_id: userId })
          .select()
          .single();
        
        if (chError) {
          console.error(`❌ Error creating channel ${channelData.name}:`, chError.message);
          continue;
        }
        chId = channel.id;
      }
      channelsMap[channelData.platform] = chId;
    }

    // 5. Create Deals
    console.log('💼 Creating deals...');
    // Delete existing deals to avoid duplicates for clean seed
    await supabase.from('deals').delete().eq('user_id', userId);

    for (const dealData of user.deals) {
      // Map deal to appropriate channel or the first one if not specified
      const platform = dealData.deliverable.toLowerCase().includes('youtube') ? 'youtube' : 
                       dealData.deliverable.toLowerCase().includes('instagram') ? 'instagram' : 
                       dealData.deliverable.toLowerCase().includes('twitter') ? 'twitter' : 'youtube';
      
      const channelId = channelsMap[platform] || Object.values(channelsMap)[0];

      const { error: dError } = await supabase.from('deals').insert({
        ...dealData,
        user_id: userId,
        channel_id: channelId
      });
      if (dError) console.error(`❌ Error creating deal ${dealData.brand_name}:`, dError.message);
    }
  }

  console.log('\n✅ Seeding complete!');
}

seed().catch(err => {
  console.error('💥 Fatal error during seeding:', err);
  process.exit(1);
});
