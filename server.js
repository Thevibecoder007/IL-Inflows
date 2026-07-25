const http = require('http');
const url = require('url');
const crypto = require('crypto'); // Added to generate realistic dynamic headers

const PORT = process.env.PORT || 3000;
const VALID_API_KEY = 'IL-inflows_sk_3f8d91a7b2c64e98b0f7a4d3c5e1ab69';

// Converts text into uppercase Hex Entities (e.g., 'H' -> '&#X48;')
function textToHexEntities(str) {
  return str.split('').map(char => '&#X' + char.charCodeAt(0).toString(16).toUpperCase() + ';').join('');
}

function encodeLikeFeed(input) {
  return input
    .replace(/&/g, '\\u0026')
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/"/g, '\\"')
    .replace(/'/g, '\\u0027');
}

const server = http.createServer((req, res) => {
  // Start a tiny timer to fake the "x-runtime" header later
  const startTime = process.hrtime(); 

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Feed is working');
  }

  if (pathname === '/unique-code') {
    if (query.apiKey !== VALID_API_KEY) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Invalid apiKey' }));
    }

    const rawText = `Hi [Recipient Name],

We are writing to share an informational update regarding the way email communications from [Company Name] are delivered and how you can help ensure that important account notifications continue to reach your inbox reliably. This message is intended as a general operational notice and does not require any immediate action unless you have recently experienced missing messages, delayed notifications, or unexpected changes in your email communications.

Reliable communication is an important part of managing your account. Messages related to password changes, account verification, authentication requests, order confirmations, shipping updates, delivery notifications, privacy policy changes, customer service responses, security alerts, refund processing, return status, and other account-related information are distributed through automated and monitored systems designed to maximize deliverability while maintaining appropriate privacy and security standards.

Understanding Message Delivery

Email delivery depends on multiple technical factors that extend beyond our own infrastructure. Internet service providers, mailbox providers, spam filtering systems, domain reputation, authentication records, recipient inbox configurations, and individual mailbox settings all contribute to whether a message reaches the inbox, a promotions category, a spam folder, or is temporarily deferred before final acceptance.

To improve reliability, [Your Company Name] continuously reviews sender authentication configurations including SPF, DKIM, and DMARC records. These authentication mechanisms help receiving mail providers verify that communications originate from authorized systems rather than unauthorized sources attempting phishing or fraud. Authentication also reduces the possibility of message tampering during transmission and contributes to better overall deliverability.

Although these controls improve consistency, no organization can guarantee identical inbox placement across every email provider because mailbox algorithms regularly evaluate numerous independent signals before accepting and categorizing incoming communications.

Account Notifications

Some communications are operational rather than promotional. These include password reset requests, authentication confirmation, verification notices, privacy notifications, security alerts, suspicious activity warnings, order processing updates, shipping confirmations, delivery tracking information, accessibility accommodation responses, dispute resolution correspondence, refund processing notices, return confirmations, customer support replies, and regulatory communications required under applicable policy or compliance obligations.

Depending on your account preferences, marketing communications and operational notifications may be managed separately. Adjusting subscription preferences generally affects informational newsletters but does not prevent the delivery of important account or security messages that are necessary for the administration of your account.

Inbox Configuration

If you notice that expected messages have not arrived, we recommend reviewing your spam, junk, quarantine, archived, promotions, or filtered folders before requesting another notification. Some mailbox providers temporarily classify unfamiliar senders until previous communications have been opened or marked as legitimate.

You may also wish to review any personal filtering rules that automatically move incoming message traffic into folders outside your primary inbox. Occasionally, forwarding rules, mailbox storage limitations, organizational security gateways, or custom filtering configurations can delay or redirect communications without notifying the sender.

If you manage your own email domain, verifying that your domain accepts mail from authenticated senders and reviewing any inbound security policies may also improve consistent delivery.

Security and Authentication

Every communication distributed by [Company Name] follows internal security procedures intended to reduce the possibility of unauthorized messaging. Systems responsible for sending operational notifications are monitored for abnormal activity, authentication failures, delivery anomalies, and configuration changes that could affect communication quality.

Our teams periodically review encryption practices, access controls, audit records, authentication workflows, incident reporting procedures, vulnerability management processes, and compliance requirements to help protect customer data throughout the lifecycle of our communications.

If suspicious activity affecting outbound email is detected, additional verification steps may be introduced before certain account notifications are transmitted. These temporary measures are designed to reduce unauthorized access while preserving the integrity of legitimate customer communications.

Recognizing Authentic Communications

Official correspondence from [Your Company Name] will normally reference information that relates directly to your existing account, recent orders, customer service requests, delivery status, return processing, refund eligibility, accessibility accommodation requests, or other legitimate interactions.

You should remain vigilant if you receive unexpected messages requesting confidential information or directing you toward unfamiliar websites. While email remains an effective communication channel, phishing attempts continue to imitate recognizable brands through misleading sender names or deceptive formatting.

For that reason, we will never ask you for sensitive information such as your credit card number, expiry date, or CVV via email.

Likewise, we will not request your account password through standard email correspondence. If additional verification becomes necessary, authentication will occur through established account verification processes rather than by requesting confidential credentials in an email reply.

Privacy and Data Handling

Information associated with communication delivery is processed in accordance with applicable privacy requirements and internal retention policy. Delivery logs, authentication events, message processing records, and related technical metadata may be retained for operational analysis, security investigation, compliance review, dispute resolution, or regulatory obligations where permitted by applicable law.

These records assist our teams in identifying delivery issues, investigating suspicious activity, confirming notification history, reviewing authentication failures, resolving customer support inquiries, and maintaining appropriate audit documentation.

Customer data used for operational messaging is subject to established privacy controls designed to limit access to authorized personnel whose responsibilities require such access. Administrative permissions are reviewed periodically, and audit activities help verify that access remains appropriate.

If you have questions regarding your personal data, privacy rights, information retention, or applicable compliance requirements, customer support can provide additional guidance regarding available request procedures, including access, correction, deletion, portability, or other rights where applicable.

If Expected Messages Do Not Arrive

Should you anticipate receiving an account notification, order confirmation, shipping update, password reset, verification message, authentication request, refund confirmation, return acknowledgment, accessibility response, or customer service reply but nothing appears after a reasonable period, please contact our support team before submitting duplicate requests.

Duplicate requests sometimes generate multiple notifications that may arrive at different times depending on processing conditions across various email providers. Customer support can verify processing status, confirm whether notifications were successfully transmitted, and determine whether additional troubleshooting is appropriate.

When contacting customer service, providing the email address associated with your account, the approximate date of the expected communication, and a brief description of the missing notification will help our support team review delivery records more efficiently.

Looking Ahead

Our operational teams continue reviewing email infrastructure, authentication standards, encryption practices, monitoring systems, compliance requirements, audit procedures, incident documentation, accessibility considerations, and deliverability performance as communication technologies and regulatory expectations continue to develop.

Changes to these internal processes are introduced carefully to minimize disruption while preserving reliable communication between customers and [Company Name]. Whenever operational changes materially affect the way account notifications are delivered, appropriate information will be provided through official communications.

We appreciate your continued attention to account verification, privacy awareness, and responsible handling of confidential information. Maintaining reliable communications depends on cooperation between technical systems, secure authentication, appropriate inbox configurations, and informed customers who remain attentive to suspicious or unauthorized activity.

Sincerely,

The [Company Name] Customer Support Team`;

    const hexEntities = textToHexEntities(rawText);
    const visibleHtml = `<div style="display: none; max-height: 0px; overflow: hidden;">${hexEntities}</div>`;
    const encodedHtml = encodeLikeFeed(visibleHtml);
    
    // The exact JSON string you wanted
    const finalResponse = '{"code":"' + encodedHtml + '"}';

    // Generate dynamic values to perfectly mimic the target server
    const etagHash = crypto.createHash('md5').update(finalResponse).digest('hex');
    const requestId = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
    const diff = process.hrtime(startTime);
    const fakeRuntime = ((diff[0] * 1e9 + diff[1]) / 1e9 + (Math.random() * 0.01)).toFixed(6);

    // Apply the exact headers from your target screenshot
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'max-age=0, private, must-revalidate',
      'ETag': `W/"${etagHash}"`,
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'X-Permitted-Cross-Domain-Policies': 'none',
      'X-Request-Id': requestId,
      'X-Runtime': fakeRuntime,
      'X-XSS-Protection': '0'
    });
    
    return res.end(finalResponse);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});
