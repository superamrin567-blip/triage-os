# Icon Upload Instructions

The following binary icon files need to be uploaded separately via GitHub's web interface or git CLI:

## Files to Upload:
1. **icon-192.png** (2 KB) → Upload to `icons/icon-192.png`
2. **icon-512.png** (6 KB) → Upload to `icons/icon-512.png`

## Via GitHub Web Interface:
1. Go to: https://github.com/superamrin567-blip/triage-os
2. Click **Add file** → **Upload files**
3. Create folder structure and drag your PNG files
4. Commit changes

## Via Git CLI:
```bash
git clone https://github.com/superamrin567-blip/triage-os.git
cd triage-os
mkdir -p icons
# Copy icon-192.png and icon-512.png to icons/ folder
git add icons/
git commit -m "Add PWA icon assets"
git push
```

The PWA will function without icons but will display properly once they are added.