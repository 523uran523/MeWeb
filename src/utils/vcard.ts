import { PROFILE } from '../data/portfolio';

export function buildVCardString(): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Юрьев;Юрий;;;',
    `FN:${PROFILE.name}`,
    `TITLE:${PROFILE.role}`,
    'ORG:ООО «Ритм» / Самозанятый',
    `TEL;TYPE=CELL,VOICE:${PROFILE.phoneRaw}`,
    `EMAIL;TYPE=PREF,INTERNET:${PROFILE.email}`,
    `URL:${PROFILE.telegramUrl}`,
    `X-SOCIALPROFILE;TYPE=telegram:${PROFILE.telegramUrl}`,
    `X-SOCIALPROFILE;TYPE=github:${PROFILE.githubUrl}`,
    `ADR;TYPE=HOME:;;${PROFILE.city};;;Россия`,
    'NOTE:Разработка сайтов, Telegram/MAX-ботов, CRM, приложений (Windows/Android) и инженерного ПО (ЦОС, ПЛИС, Engee).',
    'END:VCARD',
  ];
  return lines.join('\r\n');
}

export function downloadVCard(): void {
  const content = buildVCardString();
  const blob = new Blob([content], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Yury_Yurev.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
