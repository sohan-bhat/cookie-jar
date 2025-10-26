# Quick Start Guide

## Install in 3 Steps

### Chrome / Edge / Brave

1. **Open Extensions Page**
   - Type `chrome://extensions/` in your address bar and press Enter
   - OR click the three dots menu → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Look for the toggle switch labeled "Developer mode" in the top-right
   - Click it to turn it ON

3. **Load the Extension**
   - Click the "Load unpacked" button
   - Browse to this folder: `/Users/sohanb/Documents/Code/Personal/Hackathons/SpeakEasy`
   - Click "Select" or "Open"

**Done!** You should see the cookie icon in your toolbar.

### Firefox

1. **Open Add-ons Manager**
   - Type `about:addons` in your address bar and press Enter

2. **Load Extension**
   - Click the gear icon (⚙️) at the top
   - Select "Install Add-on From File..."
   - Navigate to this folder and select `manifest.json`
   - Click "Open"

**Done!** The extension will persist across browser restarts.

## Test It Out

1. **Visit a website** like CNN.com or NYTimes.com
2. **Click the extension icon** in your toolbar
3. **See the privacy score** and cookie analysis

### What You'll See

- **Badge Number**: Shows the privacy score (0-100)
- **Badge Color**:
  - Green = Safe
  - Yellow = Review carefully
  - Orange = Be cautious
  - Red = High risk
- **Popup**: Detailed breakdown of all cookies

## Understanding the Results

### Privacy Score Guide

| Score | What It Means | Action |
|-------|---------------|--------|
| 80-100 | Low risk, good privacy | Safe to accept |
| 60-79 | Some tracking | Review before accepting |
| 40-59 | Significant tracking | Consider rejecting |
| 0-39 | Heavy tracking | Reject non-essential cookies |

### Cookie Categories

The extension categorizes cookies into:

1. **Tracking** (High Risk) - Advertising and cross-site tracking
2. **Social** (Medium-High Risk) - Facebook, Twitter, etc.
3. **Analytics** (Medium Risk) - Google Analytics, usage stats
4. **Functional** (Low-Medium Risk) - Site preferences
5. **Auth** (Low Risk) - Login sessions
6. **Essential** (Low Risk) - Shopping cart, core features

## Troubleshooting

**"No cookies found"**
- The site might not have cookies yet
- Click "Refresh Analysis" after the page loads completely
- Try another website to verify the extension works

**Extension not showing up**
- Make sure Developer Mode is enabled
- Check for errors at `chrome://extensions/`
- Try reloading the extension

**Badge shows "?"**
- This means the site hasn't been analyzed yet
- Click the extension icon to trigger analysis
- The badge will update with a score

## Need Help?

Check the full [README.md](README.md) for detailed documentation and troubleshooting.
