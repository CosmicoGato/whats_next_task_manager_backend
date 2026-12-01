export interface RegisterTemplateParams {
    name: string;
    token: string;
    appName?: string;
}

export interface EmailTemplate {
    subject: string;
    html: string;
    text: string;
}

const escapeHtml = (value: string): string =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const registerTemplate = ({ name, token, appName = "What's Next" }: RegisterTemplateParams): EmailTemplate => {
    const safeName = escapeHtml(name);
    const safeApp = escapeHtml(appName);
    const safeToken = escapeHtml(token);

    const subject = `${appName}: confirma tu cuenta`;

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <span style="display:none;max-height:0;overflow:hidden;">Tu código de confirmación es ${safeToken}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:#ffffff;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background-color:#4f46e5;padding:24px 32px;">
              <h1 style="margin:0;font-size:22px;color:#ffffff;">${safeApp}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px;font-size:16px;">Hola <strong>${safeName}</strong>,</p>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;">
                Gracias por registrarte en ${safeApp}. Para confirmar tu cuenta, ingresa el siguiente código en la aplicación:
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:8px 0 24px;">
                    <div style="display:inline-block;padding:16px 28px;background-color:#eef2ff;border:2px dashed #4f46e5;border-radius:8px;font-family:'Courier New',Courier,monospace;font-size:32px;font-weight:bold;letter-spacing:8px;color:#312e81;">
                      ${safeToken}
                    </div>
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;">
                El token es válido por solamente 1 hora.
              </p>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;">
                Si no creaste una cuenta, puedes ignorar este correo.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px;background-color:#f9fafb;font-size:12px;color:#9ca3af;text-align:center;">
              &copy; ${new Date().getFullYear()} ${safeApp}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const text = [
        `Hola ${name},`,
        '',
        `Gracias por registrarte en ${appName}. Para confirmar tu cuenta, ingresa el siguiente código en la aplicación:`,
        '',
        token,
        '',
        'Si no creaste una cuenta, puedes ignorar este correo.',
    ].join('\n');

    return { subject, html, text };
};
