import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';
import { differenceInDays } from 'date-fns';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const { dealId, userEmail, userName, brandName, deadline, amount, deliverable, channelName } = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const formattedDate = new Date(deadline).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: 'Helvetica', Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 20px auto; background-color: #07080a; color: #ffffff; border-radius: 20px; overflow: hidden; }
            .header { padding: 40px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.05); }
            .logo { font-size: 24px; font-weight: bold; color: #ffffff; }
            .logo span { color: #D4AF37; }
            .content { padding: 40px; }
            .card { background-color: rgba(255,255,255,0.05); padding: 30px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); }
            .label { font-size: 10px; font-weight: 900; text-transform: uppercase; color: rgba(255,255,255,0.4); letter-spacing: 2px; margin-bottom: 5px; }
            .value { font-size: 18px; font-weight: bold; margin-bottom: 20px; }
            .amount { color: #D4AF37; font-size: 24px; }
            .cta { display: block; width: 100%; padding: 20px; background-color: #D4AF37; color: #07080a; text-decoration: none; text-align: center; border-radius: 12px; font-weight: 900; margin-top: 30px; }
            .footer { padding: 40px; text-align: center; font-size: 12px; color: rgba(255,255,255,0.2); }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
               <div class="logo">Influencer<span>IQ</span></div>
            </div>
            <div class="content">
              <h1 style="font-size: 24px; margin-bottom: 20px;">Hey ${userName}!</h1>
              <p style="color: rgba(255,255,255,0.6); line-height: 1.6; margin-bottom: 30px;">
                Your brand deal deadline is approaching. We're sending this reminder to help you stay on track and maintain your completion rate.
              </p>
              
              <div class="card">
                <div class="label">Brand</div>
                <div class="value">${brandName}</div>
                
                <div class="label">Deliverable</div>
                <div class="value">${deliverable}</div>
                
                <div class="label">Amount</div>
                <div class="value amount">₹${amount}</div>
                
                <div class="label">Deadline</div>
                <div class="value">${formattedDate}</div>
                
                <div class="label">Channel</div>
                <div class="value">${channelName}</div>
              </div>

              <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/board" class="cta">VIEW DEAL DASHBOARD</a>
            </div>
            <div class="footer">
              Sent by InfluencerIQ • You're receiving this because you have an upcoming deadline.
            </div>
          </div>
        </body>
      </html>
    `;

    const daysRemaining = differenceInDays(new Date(deadline), new Date());
    const relativeTime = daysRemaining <= 0 ? 'Today or Overdue' : `in ${daysRemaining} day${daysRemaining > 1 ? 's' : ''}`;

    const info = await transporter.sendMail({
      from: `"InfluencerIQ" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: `⚠️ Reminder: [${brandName}] deal deadline ${relativeTime} — InfluencerIQ`,
      html: htmlContent,
    });

    if (dealId) {
        await supabase
          .from('deals')
          .update({ reminder_sent: true })
          .eq('id', dealId);
    }

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: unknown) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
