# rafael-tiram-law-site

Static website (plain HTML/CSS/JS) for the law office of עו"ד רפאל תמיר תירם, rebuilt from the original WordPress site.

- Live: http://ravivh.com/rafael-tiram-law-site/ (GitHub Pages from the `main` branch; every push updates the site)
- Contact form sends email through [Web3Forms](https://web3forms.com); the access key is `WEB3FORMS_KEY` in `main.js`.

Run locally:

    python -m http.server 8000
    # open http://localhost:8000

A backup of the original WordPress copy (themes, uploads, database, full git history) is kept outside this repo in `raviv-games/backups/rafael-tiram-law-wordpress.bundle`. Restore it with `git clone rafael-tiram-law-wordpress.bundle`.
