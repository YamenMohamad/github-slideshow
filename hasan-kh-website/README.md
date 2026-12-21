# Hasan KH – coach website

One-page website for bodybuilding coach Hasan KH, in the dark gold "glass" design with the typewriter hero text. Arabic first, with English and German.

This is the latest version of the claude.ai artifact "Hasan KH | نسخة ذهبية داكنة لامعة" (version `1797729725-11b9`, 20 Dec 2026), copied as is.

## Files

- `index.html` – the whole page (HTML, CSS and JS in one file)
- `img/` – the photos the page uses

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
cd hasan-kh-website
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The sign-up form uses Netlify Forms (`data-netlify="true"`), so it only collects entries when the folder is deployed on Netlify. Set the Netlify base/publish directory to `hasan-kh-website`.
