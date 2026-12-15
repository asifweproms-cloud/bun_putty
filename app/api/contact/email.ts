const entities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => entities[character]);

export function formatContactEmail(title: string, details: [string, string][]) {
  const text = [title, "", ...details.map(([label, value]) => `${label}: ${value || "Not provided"}`)].join("\r\n");
  const rows = details.map(([label, value]) => `
    <tr><td style="padding:14px 24px;border-bottom:1px solid #e1e6db">
      <strong style="font-size:12px;color:#45622a">${escapeHtml(label)}</strong><br>
      <span style="font-size:16px;overflow-wrap:anywhere">${escapeHtml(value || "Not provided").replace(/\r\n|\r|\n/g, "<br>")}</span>
    </td></tr>`).join("");
  const html = `<!doctype html><html lang="en"><body style="margin:0;padding:24px 12px;background:#f2f4ed;color:#161b10;font-family:Arial,sans-serif">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #e1e6db">
      <tr><td style="background:#161b10;color:#fff;padding:24px;border-top:5px solid #8dc63f">
        <p style="margin:0 0 8px;color:#b7df82;font-size:12px;letter-spacing:2px">BUN &amp; PATTY WEBSITE</p>
        <h1 style="margin:0;font-size:25px">${escapeHtml(title)}</h1>
      </td></tr>
      ${rows}
      <tr><td style="padding:16px 24px;color:#4d5746;font-size:13px">Reply to this email to contact the sender.</td></tr>
    </table>
  </body></html>`;
  return { text, html };
}
