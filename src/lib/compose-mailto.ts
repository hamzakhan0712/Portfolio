/** Builds the mailto link the message form opens: topic and company in the subject, name signed below. */
export function composeMailto(
  email: string,
  { topic, name, company, message }: { topic: string; name: string; company?: string; message: string },
) {
  const org = company?.trim();
  const subject = `${topic}${org ? `, ${org}` : ""}`;
  const body = `${message.trim()}\n\n${name.trim()}${org ? `\n${org}` : ""}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
