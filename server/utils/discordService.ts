import fetch from "node-fetch";

// Function to send message to Discord webhook
export async function sendDiscordNotification(leadData: { name: string; email_from: string; description: string; expected_revenue: number; }) {
  // Read at runtime from NUXT_DISCORD_WEBHOOK_URL (never hardcode the URL: the repo is public)
  const webhookUrl = useRuntimeConfig().discordWebhookUrl;
  if (!webhookUrl) {
    console.warn("Discord webhook not configured (NUXT_DISCORD_WEBHOOK_URL); skipping notification");
    return;
  }

  const message = {
    username: "Offload Lead Bot",
    avatar_url: "https://cal.com/api/avatar/73e14d16-1231-4b06-8fff-3a049b478a11.png", // Replace with your desired avatar URL
    embeds: [
      {
        title: "New Lead Created",
        description: "A new lead has been created with the following details:",
        color: 5814783, // You can change the color code
        fields: [
          {
            name: "Name",
            value: leadData.name,
            inline: true
          },
          {
            name: "Email",
            value: leadData.email_from,
            inline: true
          },
          {
            name: "Message",
            value: leadData.description,
            inline: false
          },
          {
            name: "Expected Revenue",
            value: `$${leadData.expected_revenue}`,
            inline: true
          }
        ],
        timestamp: new Date().toISOString(),
        footer: {
          text: "Lead Bot",
          icon_url: "https://cal.com/api/avatar/73e14d16-1231-4b06-8fff-3a049b478a11.png" // Replace with your desired footer icon URL
        }
      }
    ]
  };
  await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
} 