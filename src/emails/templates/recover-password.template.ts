import type { EmailTemplate } from './register.template.js';

export interface RecoverPasswordTemplateParams {
    name: string;
    token: string;
    frontendUrl: string;
    appName?: string;
}

const escapeHtml = (value: string): string =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const recoverPasswordTemplate = ({
    name,
    token,
    frontendUrl,
    appName = "What's Next",
}: RecoverPasswordTemplateParams): EmailTemplate => {
    const baseUrl = frontendUrl.replace(/\/+$/, '');
    const resetUrl = `${baseUrl}${encodeURI('/recuperar-contraseña')}?token=${encodeURIComponent(token)}`;

    const safeName = escapeHtml(name);
    const safeApp = escapeHtml(appName);
    const safeUrl = escapeHtml(resetUrl);

    const subject = `${appName}: recupera tu contraseña`;

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <span style="display:none;max-height:0;overflow:hidden;">Solicitaste restablecer tu contraseña en ${safeApp}</span>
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
                Recibimos una solicitud para restablecer la contraseña de tu cuenta en ${safeApp}. Haz clic en el siguiente botón para crear una nueva contraseña:
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:8px 0 24px;">
                    <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 32px;background-color:#4f46e5;border-radius:8px;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">
                      Restablecer contraseña
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#6b7280;">
                Si el botón no funciona, copia y pega este enlace en tu navegador:
              </p>
              <p style="margin:0 0 24px;font-size:13px;line-height:1.6;word-break:break-all;">
                <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color:#4f46e5;">${safeUrl}</a>
              </p>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;">
                El enlace es válido por solamente 1 hora.
              </p>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;">
                Si no solicitaste este cambio, puedes ignorar este correo; tu contraseña no será modificada.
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
        `Recibimos una solicitud para restablecer la contraseña de tu cuenta en ${appName}. Abre el siguiente enlace para crear una nueva contraseña:`,
        '',
        resetUrl,
        '',
        'El enlace es válido por solamente 1 hora.',
        'Si no solicitaste este cambio, puedes ignorar este correo; tu contraseña no será modificada.',
    ].join('\n');

    return { subject, html, text };
};
