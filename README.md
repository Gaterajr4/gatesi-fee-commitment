# Gatesi Excellence Academy — Fee Payment Commitment

Parent fee payment commitment signing portal (English / Ikinyarwanda), hosted on GitHub Pages.

- Parent form: https://gaterajr4.github.io/gatesi-fee-commitment/
- Kinyarwanda: https://gaterajr4.github.io/gatesi-fee-commitment/?lang=rw
- School Admin link builder: https://gaterajr4.github.io/gatesi-fee-commitment/?admin=1

## Personalized parent links

Pupil details are passed only through URL parameters, never stored in this repository:

`?pupil=<name>&class=<class>&balance=<RWF>&parent=<optional>&term=<optional>&lang=rw|en&wa=<optional school WhatsApp digits>`

Parents sign on their phone, download the signed receipt image (PNG), print/save as PDF, or send the confirmation back to the school on WhatsApp.
The site is static: signed commitments are not stored on a server. The admin's "Recent Links" list is saved only in that browser (localStorage).
