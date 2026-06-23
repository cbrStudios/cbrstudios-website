# CBR Studios email setup

The website uses these addresses:

- `contact@cbrstudios.dev` — website inquiries and project requests
- `support@cbrstudios.dev` — customer support
- `kturner@cbrstudios.dev` — personal business email

## Receiving email with Cloudflare

Cloudflare Email Routing can forward all three addresses to an existing inbox without running a mail server.

1. Open the `cbrstudios.dev` domain in Cloudflare.
2. Go to **Email > Email Routing** and enable Email Routing.
3. Add and verify the destination inbox where messages should be delivered.
4. Create these custom addresses and route each one to the appropriate verified inbox:
   - `contact`
   - `support`
   - `kturner`
5. Allow Cloudflare to add the required MX and TXT records.
6. Send a test message to every address.

Cloudflare Email Routing is forwarding-only. It does not provide a mailbox or SMTP service for sending as an `@cbrstudios.dev` address.

## Sending as kturner@cbrstudios.dev

If `kturner@cbrstudios.dev` must send email, use a mailbox provider such as Google Workspace, Microsoft 365, Fastmail, or Zoho Mail. Follow that provider’s instructions for MX, SPF, DKIM, and DMARC records in Cloudflare.

Do not enable Cloudflare Email Routing MX records at the same time as a full mailbox provider’s MX records unless the provider explicitly documents that configuration.

## Activating the project form

The request form submits through FormSubmit to `contact@cbrstudios.dev`.

1. Deploy the website after email routing is working.
2. Submit the form once.
3. Open the activation email delivered to `contact@cbrstudios.dev`.
4. Approve the form endpoint.
5. Submit another request and confirm delivery.
