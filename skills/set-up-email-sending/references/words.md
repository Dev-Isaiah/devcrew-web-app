# Words: set-up-email-sending

- **Transactional email (must-arrive)**: email one person triggered, like a password reset or receipt.
- **Marketing email**: email sent to many people at once, like a newsletter.
- **Sending service**: a company that sends your app's email and keeps its reputation clean (Resend, Postmark, Amazon SES and others).
- **SPF**: a DNS record listing which services may send mail as your domain.
- **DKIM**: a signature on each email proving it wasn't faked or changed.
- **DMARC**: a DNS record telling mail providers what to do when SPF or DKIM fail, and where to send reports.
- **Alignment**: the From domain matches the domain that passed SPF or DKIM.
- **Bounce**: an email that couldn't be delivered. Hard bounce: the address doesn't exist.
- **Complaint**: someone clicked "report spam".
- **Suppression list**: addresses you must never mail again.
- **Spam rate**: share of your mail people report as spam. Gmail shows it in Postmaster Tools.
- **One-click unsubscribe**: email headers that let Gmail and others show an "Unsubscribe" button that works without visiting a page.
