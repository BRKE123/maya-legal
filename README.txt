MAYA WEBSITE — GitHub Pages deployment

CONTENTS
- index.html: landing page with interactive front-end demo
- commands.html: example command documentation (verify against actual bot commands)
- sources.html: music source information (provider names intentionally not assumed)
- invite.html: invite setup instructions
- support.html: support/contact page
- terms.html: Terms of Service draft
- privacy.html: Privacy Policy draft
- assets/style.css and assets/app.js: styling and demo interactions

PUBLISH
1. Extract the ZIP.
2. In GitHub repository BRKE123/maya-legal, upload the CONTENTS of this folder
   to the repository root (not the enclosing maya-website folder).
3. Commit changes to main.
4. Repository Settings -> Pages -> Deploy from a branch -> main -> /(root) -> Save.
5. Wait for Pages deployment, then visit:
   https://brke123.github.io/maya-legal/

CONFIGURE BEFORE SHARING
- invite.html: add the real Discord Application ID and generate an invite URL with
  only the permissions the bot needs. Never publish the bot token.
- support.html: add your permanent support-server invite if available.
- commands.html: replace illustrative slash commands with the actual registered commands.
- sources.html and privacy.html: list actual music providers used by the deployed bot.
- privacy.html: complete storage, logging and retention details from code/configuration.
- Review legal drafts for applicable laws. These are templates, not legal advice.

NOTES
- The music dashboard is a visual front-end demo only. It does not control the live bot,
  connect to Discord, or stream audio.
- The site uses Google Fonts when internet access is available and system fallbacks otherwise.
- No build step or framework is required; suitable for GitHub Pages.
