# Words: connect-my-domain

- **Domain**: the name people type (example.com). You rent it yearly from a registrar.
- **Registrar**: the company you pay for the domain.
- **DNS**: the internet's phone book, turning names into addresses.
- **Nameservers**: the computers that answer DNS questions for your domain. Whoever runs them controls your records.
- **Record**: one line in the phone book. A = address (IPv4), AAAA = address (IPv6), CNAME = "same as this other name", MX = where email goes, TXT = free text used for checks.
- **TTL (time to live)**: how many seconds the world may remember a record before asking again.
- **Bare domain / apex**: example.com with nothing in front.
- **HTTPS / certificate**: the padlock; proves the site is really yours and encrypts the connection.
- **SPF, DKIM, DMARC**: three email records that prove mail from your domain is genuine.
- **Propagation**: the wait while the world's caches pick up a change.
