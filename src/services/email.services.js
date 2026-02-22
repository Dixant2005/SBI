const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});
// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});
// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"State bank of india" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });
    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
async function sendregisterationEmail(userEmail, name) {
  const subject = "Registration Confirmation";
  const text = `Dear ${name},\n\nThank you for registering with State Bank of India.\n\nRegards,\nState Bank of India`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2 style="color: #003366;">Registration Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Thank you for registering with State Bank of India.</p>
      <p>Your account has been successfully created.</p>
      <p>You can now login to your account using your credentials.</p>
      <p>Regards,</p>
      <p><strong>State Bank of India</strong></p>
    </div>
  `;
  await sendEmail(userEmail, subject, text, html);
}

async function sendLoginEmail(userEmail, name, loginTime, ipAddress, device) {
  const subject = "Security Notice: New Login to Your SBI Account";
  const text = `Dear ${name},\n\nWe are writing to inform you that your SBI account was accessed.\n\nDate & Time: ${loginTime}\nIP Address: ${ipAddress}\nDevice: ${device}\n\nIf you do not recognize this activity, please contact us immediately at 1800-11-2211 (24x7, Toll Free).\n\nYours sincerely,\nSBI Customer Security Team`;

  const formattedTime = loginTime || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const formattedDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
</head>
<body style="margin:0;padding:0;background:#f5f4f0;font-family:'EB Garamond',Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4f0;padding:56px 24px;">
    <tr>
      <td align="center">
        <table width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#fafaf8;border:1px solid #dedad2;">

          <!-- Top accent -->
          <tr><td style="background:#003399;height:4px;"></td></tr>

          <!-- Letter body -->
          <tr>
            <td style="padding:48px 56px 40px;">

              <!-- Sender label -->
              <p style="font-family:'DM Mono',monospace;font-size:10px;color:#003399;letter-spacing:2px;text-transform:uppercase;margin:0 0 32px;">State Bank of India &mdash; Security Notice</p>

              <!-- Date -->
              <p style="font-size:13px;color:#888;margin:0 0 28px;font-style:italic;">${formattedDate}</p>

              <!-- Salutation -->
              <p style="font-size:18px;color:#1a1a1a;margin:0 0 20px;">Dear ${name},</p>

              <!-- Opening -->
              <p style="font-size:16px;color:#333;line-height:1.85;margin:0 0 28px;">
                We are writing to inform you that your SBI account was accessed with the following details. If this login was initiated by you, no further action is required.
              </p>

              <!-- Details table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dedad2;border-bottom:1px solid #dedad2;margin:0 0 28px;">
                <tr>
                  <td style="padding:14px 0;border-bottom:1px solid #eeebe4;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">Date &amp; Time</span>
                    <span style="font-size:15px;color:#1a1a1a;">${formattedTime} IST</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 0;border-bottom:1px solid #eeebe4;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">IP Address</span>
                    <span style="font-size:15px;color:#1a1a1a;font-family:'DM Mono',monospace;">${ipAddress || 'N/A'}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 0;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">Device</span>
                    <span style="font-size:15px;color:#1a1a1a;">${device || 'Web Browser'}</span>
                  </td>
                </tr>
              </table>

              <!-- Warning -->
              <p style="font-size:15px;color:#333;line-height:1.85;margin:0 0 32px;">
                If you do not recognize this activity, please contact us immediately at <span style="color:#003399;font-weight:500;">1800-11-2211</span> (24&times;7, Toll Free) or visit your nearest SBI branch. Do not share your PIN, password, or OTP with anyone.
              </p>

              <!-- Sign-off -->
              <p style="font-size:16px;color:#1a1a1a;margin:0 0 4px;">Yours sincerely,</p>
              <p style="font-size:16px;color:#003399;font-weight:500;margin:0 0 40px;">SBI Customer Security Team</p>

              <!-- Disclaimer -->
              <div style="border-top:1px solid #dedad2;padding-top:20px;">
                <p style="font-family:'DM Mono',monospace;font-size:10px;color:#bbb;line-height:1.8;margin:0;letter-spacing:0.3px;">
                  This is an automated security notice. Please do not reply.<br/>
                  &copy; ${new Date().getFullYear()} State Bank of India. All rights reserved.
                </p>
              </div>

            </td>
          </tr>

          <!-- Bottom accent -->
          <tr><td style="background:#003399;height:2px;"></td></tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionNotificationEmail(userEmail, name, amount, type, accountA, accountB) {
  const isDebit = type === "debit";
  const actionText = isDebit
    ? `debited by ₹${amount} for a transfer to ${accountB}`
    : `credited with ₹${amount} from ${accountA}`;

  const subject = `SBI Transaction Alert: ₹${amount} ${isDebit ? 'Debited' : 'Credited'}`;
  const text = `Dear ${name},\n\nWe would like to inform you that your SBI account ${isDebit ? accountA : accountB} has been ${actionText}.\n\nIf you do not recognize this activity, please contact us immediately at 1800-11-2211 (24x7, Toll Free).\n\nYours sincerely,\nSBI Customer Security Team`;

  const dateStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'long', timeStyle: 'short' });

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
</head>
<body style="margin:0;padding:0;background:#f5f4f0;font-family:'EB Garamond',Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f4f0;padding:56px 24px;">
    <tr>
      <td align="center">
        <table width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#fafaf8;border:1px solid #dedad2;">
          
          <!-- Top accent -->
          <tr><td style="background:#003399;height:4px;"></td></tr>

          <!-- Letter body -->
          <tr>
            <td style="padding:48px 56px 40px;">

              <!-- Sender label -->
              <p style="font-family:'DM Mono',monospace;font-size:10px;color:#003399;letter-spacing:2px;text-transform:uppercase;margin:0 0 32px;">State Bank of India &mdash; Transaction Alert</p>

              <!-- Date -->
              <p style="font-size:13px;color:#888;margin:0 0 28px;font-style:italic;">${dateStr} IST</p>

              <!-- Salutation -->
              <p style="font-size:18px;color:#1a1a1a;margin:0 0 20px;">Dear ${name},</p>

              <!-- Opening -->
              <p style="font-size:16px;color:#333;line-height:1.85;margin:0 0 28px;">
                We would like to inform you that a transaction has been processed in your SBI account. 
              </p>

              <!-- Details table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #dedad2;border-bottom:1px solid #dedad2;margin:0 0 28px;">
                <tr>
                  <td style="padding:14px 0;border-bottom:1px solid #eeebe4;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">Transaction Type</span>
                    <span style="font-size:15px;color:${isDebit ? '#cc0000' : '#006600'};font-weight:bold;">${isDebit ? 'DEBIT' : 'CREDIT'}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 0;border-bottom:1px solid #eeebe4;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">Amount</span>
                    <span style="font-size:15px;color:#1a1a1a;font-family:'DM Mono',monospace;font-weight:bold;">₹${amount}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 0;border-bottom:1px solid #eeebe4;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">Account Affected</span>
                    <span style="font-size:15px;color:#1a1a1a;font-family:'DM Mono',monospace;">${isDebit ? accountA : accountB}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 0;">
                    <span style="font-family:'DM Mono',monospace;font-size:10px;color:#999;letter-spacing:1.5px;text-transform:uppercase;display:block;margin-bottom:4px;">${isDebit ? 'Transferred To' : 'Received From'}</span>
                    <span style="font-size:15px;color:#1a1a1a;font-family:'DM Mono',monospace;">${isDebit ? accountB : accountA}</span>
                  </td>
                </tr>
              </table>

              <!-- Warning -->
              <p style="font-size:15px;color:#333;line-height:1.85;margin:0 0 32px;">
                If you do not recognize this activity, please contact us immediately at <span style="color:#003399;font-weight:500;">1800-11-2211</span> (24&times;7, Toll Free) or visit your nearest SBI branch.
              </p>

              <!-- Sign-off -->
              <p style="font-size:16px;color:#1a1a1a;margin:0 0 4px;">Yours sincerely,</p>
              <p style="font-size:16px;color:#003399;font-weight:500;margin:0 0 40px;">SBI Customer Security Team</p>

              <!-- Disclaimer -->
              <div style="border-top:1px solid #dedad2;padding-top:20px;">
                <p style="font-family:'DM Mono',monospace;font-size:10px;color:#bbb;line-height:1.8;margin:0;letter-spacing:0.3px;">
                  This is an automated transaction alert. Please do not reply.<br/>
                  &copy; ${new Date().getFullYear()} State Bank of India. All rights reserved.
                </p>
              </div>

            </td>
          </tr>

          <!-- Bottom accent -->
          <tr><td style="background:#003399;height:2px;"></td></tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  await sendEmail(userEmail, subject, text, html);
}
async function sendOTPEmail(userEmail, otp) {
  const subject = "Your SBI Registration Verification Code";
  const text = `Dear Customer,\n\nYour One Time Password (OTP) for SBI Registration is ${otp}. This code is valid for 5 minutes.\n\nDo not share this OTP with anyone.\n\nRegards,\nState Bank of India`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
      <h2 style="color: #1d70b8; border-bottom: 2px solid #1d70b8; padding-bottom: 10px;">Verification Code</h2>
      <p>Dear Customer,</p>
      <p>Your One Time Password (OTP) for registering with OnlineSBI is:</p>
      <div style="background-color: #f4f6f8; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0;">
        <span style="font-size: 32px; font-weight: bold; font-family: monospace; letter-spacing: 5px; color: #1d70b8;">${otp}</span>
      </div>
      <p style="color: #666; font-size: 14px;">This code is valid for exactly <strong>5 minutes</strong>. For your security, please do not share this OTP with anyone.</p>
      <p>If you did not initiate this request, please ignore this email.</p>
      <p style="margin-top: 30px;">Regards,</p>
      <p><strong>State Bank of India</strong><br/><span style="font-size: 12px; color: #999;">Customer Security Team</span></p>
    </div>
  `;
  await sendEmail(userEmail, subject, text, html);
}

module.exports = { sendEmail, sendregisterationEmail, sendLoginEmail, sendTransactionNotificationEmail, sendOTPEmail };