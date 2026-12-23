import { Form, useActionData, useNavigation } from '@remix-run/react';
import { json } from '@remix-run/cloudflare';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import config from '~/config.json';
import { baseMeta } from '~/utils/meta';
export const meta = () =>
  baseMeta({
    title: 'Contact',
    description: 'Contact Oluwatosin Afolabi about engineering projects and research.',
  });
const MAX_EMAIL_LENGTH = 512;
const MAX_MESSAGE_LENGTH = 4096;
const EMAIL_PATTERN = /(.+)@(.+){2,}\.(.+){2,}/;

export async function action({ context, request }) {
  const ses = new SESClient({
    region: 'us-east-1',
    credentials: {
      accessKeyId: context.cloudflare.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: context.cloudflare.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  const formData = await request.formData();
  const isBot = String(formData.get('name'));
  const email = String(formData.get('email'));
  const message = String(formData.get('message'));
  const errors = {};

  // Return without sending if a bot trips the honeypot
  if (isBot) return json({ success: true });

  // Handle input validation on the server
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    errors.email = `Email address must be shorter than ${MAX_EMAIL_LENGTH} characters.`;
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be shorter than ${MAX_MESSAGE_LENGTH} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return json({ errors });
  }

  // Send email via Amazon SES
  try {
    await ses.send(
      new SendEmailCommand({
        Destination: {
          ToAddresses: [context.cloudflare.env.EMAIL],
        },
        Message: {
          Body: {
            Text: {
              Data: `From: ${email}\n\n${message}`,
            },
          },
          Subject: {
            Data: `Portfolio message from ${email}`,
          },
        },
        Source: `Portfolio <${context.cloudflare.env.FROM_EMAIL}>`,
        ReplyToAddresses: [email],
      })
    );
  } catch {
    return json(
      { errors: { delivery: 'Delivery failed. Please use the email link above.' } },
      { status: 502 }
    );
  }
  return json({ success: true });
}

export function Contact() {
  const data = useActionData();
  const sending = useNavigation().state === 'submitting';
  return (
    <section className="page">
      <h1>
        Get in <em>touch</em>
      </h1>
      <p>
        Tell me about your project or research. You can also reach me at{' '}
        <a href={'mailto:' + config.email}>{config.email}</a>.
      </p>
      {data?.success ? (
        <p role="status">Thanks for getting in touch. Your message was sent.</p>
      ) : (
        <Form method="post">
          <input name="name" hidden autoComplete="off" />
          <label>
            Your email
            <input
              name="email"
              type="email"
              required
              maxLength={MAX_EMAIL_LENGTH}
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea name="message" rows="6" required maxLength={MAX_MESSAGE_LENGTH} />
          </label>
          {data?.errors && <p role="alert">{Object.values(data.errors).join(' ')}</p>}
          <button className="button" disabled={sending}>
            {sending ? 'Sending…' : 'Send message ↗'}
          </button>
        </Form>
      )}
    </section>
  );
}
