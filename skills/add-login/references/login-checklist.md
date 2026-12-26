# Login checklist

Every line is yes/no. "Stops" says which attack it blocks.

## Provider and keys
- [ ] A proven provider handles passwords and sessions (stops: weak home-made hashing and session bugs)
- [ ] Secret key only on the server; only the publishable key reaches browser or app (stops: account takeover of your whole backend)
- [ ] Redirect URLs listed exactly for each environment, no wildcards (stops: login links sending tokens to an attacker's site)
- [ ] Email confirmation on for email sign up (stops: accounts made with other people's emails)

## Passwords and messages
- [ ] Long passwords and paste allowed; no forced symbol rules (helps password managers)
- [ ] Common and known-leaked passwords blocked, if the provider supports it (stops: dictionary attacks and credential stuffing)
- [ ] Passwords can't contain the user's own name or birth date
- [ ] One generic message for wrong email or wrong password (stops: finding out who has an account)
- [ ] Reset and sign up don't reveal whether an email exists
- [ ] Reset links expire and work once

## Sessions
- [ ] Session cookies are Secure, HttpOnly and SameSite=Lax or Strict (stops: theft by scripts and other sites)
- [ ] Cookie Domain not set unless needed (stops: cookies leaking to every subdomain)
- [ ] HTTPS on every page and API
- [ ] New session ID after login and after a permission change (stops: session fixation)
- [ ] Sessions expire after inactivity and have a maximum age
- [ ] Log out ends the session on the server
- [ ] No session tokens in URLs
- [ ] Login tokens are not kept in localStorage (stops: theft by a bad script on the page)

## Attacks on the login form
- [ ] Failed logins are rate limited or slowed down per account and per IP (stops: password guessing)
- [ ] Failed and successful logins are logged, without passwords
- [ ] Sign up, reset and lookup endpoints are rate limited too (stops: finding which emails have accounts)

## Sensitive actions
- [ ] Changing email or password, or deleting the account, asks for the password or a code again
- [ ] Email change notifies the old address
- [ ] Two-factor (app codes or passkeys) available; required for admins
- [ ] Users can delete their account in settings

## Server checks
- [ ] Every protected page, API route and server action checks the user on the server
- [ ] Every read or write of a record checks the user owns it (or has the role)
- [ ] Database rules (RLS) back this up (see add-a-table)
- [ ] Public IDs for users and private records are random (UUIDs), not 1, 2, 3 (stops: guessing the next record)
- [ ] Users only ever see generic error messages, never raw server or database errors (stops: leaking data and how the app is built)

## Tests
- [ ] Logged-out tests for every protected page and action
- [ ] User B cannot read or change user A's records, even with the exact ID
