# Installation & Testing Guide

## Prerequisites

- Chrome, Edge, Brave, or any Chromium-based browser
- OR Firefox

## Step-by-Step Installation

### For Chrome/Edge/Brave/Chromium Browsers

#### Step 1: Open Extensions Page
Choose one method:
- **Method A**: Type `chrome://extensions/` in the address bar and press Enter
- **Method B**: Click the three-dot menu (⋮) → More Tools → Extensions
- **Method C**: Click the puzzle piece icon → Manage Extensions

#### Step 2: Enable Developer Mode
- Look for the toggle switch labeled "Developer mode" in the **top-right corner**
- Click it to turn it **ON** (it should turn blue/enabled)

#### Step 3: Load the Extension
1. Click the **"Load unpacked"** button (appears after enabling Developer mode)
2. A file browser will open
3. Navigate to: `/Users/sohanb/Documents/Code/Personal/Hackathons/SpeakEasy`
4. Click **"Select"** or **"Open"** (depending on your OS)

#### Step 4: Verify Installation
You should see:
- ✅ "Cookie Jar" in your extensions list
- ✅ A cookie icon in your browser toolbar
- ✅ Extension status shows "Enabled"
- ✅ No error messages

If you see errors:
- Check that all files are in the directory
- Make sure Developer mode is enabled
- Try clicking the "Reload" button on the extension card

### For Firefox

#### Step 1: Open Add-ons Manager
- Type `about:addons` in the address bar
- Press Enter

#### Step 2: Load Extension
1. Click the **gear icon (⚙️)** at the top
2. Select **"Install Add-on From File..."**
3. Navigate to: `/Users/sohanb/Documents/Code/Personal/Hackathons/SpeakEasy`
4. Select the **`manifest.json`** file
5. Click **"Open"**

#### Step 3: Verify Installation
You should see:
- ✅ "Cookie Jar" in your extensions list
- ✅ Extension persists across browser restarts
- ✅ Extension status shows "Enabled"

**Note**: This extension uses Manifest V2 which is fully compatible with Firefox.

## First Test

### Quick Test (2 minutes)

1. **Open the test page**
   - Open `test-page.html` in your browser (from the extension folder)
   - OR visit any major website like CNN.com or NYTimes.com

2. **Check the badge**
   - Look at the extension icon in your toolbar
   - It should show a "?" initially (gray background)

3. **Click the extension icon**
   - A popup should appear
   - You should see a loading spinner briefly
   - Then the analysis results appear

4. **Verify the results**
   - Privacy score is displayed (0-100)
   - Badge shows the score with a colored background
   - Categories show cookie types
   - Recommendations are displayed

### Using the Test Page

The included `test-page.html` file lets you test different cookie scenarios:

1. **Open test-page.html** in your browser
2. **Click different buttons** to set various cookie types:
   - "Set Tracking Cookies" → Should give LOW score (high risk)
   - "Set Social Media Cookies" → Medium-high risk
   - "Set Analytics Cookies" → Medium risk
   - "Set Functional Cookies" → Low-medium risk
   - "Set Auth Cookies" → Low risk
   - "Set All Cookie Types" → Very LOW score (very high risk)
3. **Click the extension icon** after each test
4. **Verify the privacy score matches** the risk level

Expected Results:
- Only tracking cookies → Score ~20-40 (RED badge)
- Only functional cookies → Score ~75-85 (YELLOW/GREEN badge)
- All cookies → Score ~10-30 (RED badge)
- No cookies → Score 100 (GREEN badge)

### Testing on Real Websites

Try these websites for different privacy profiles:

**Low Risk (Score 80+)**
- Wikipedia.org - Minimal tracking
- Gov.uk - Government site
- Archive.org - Archive website

**Medium Risk (Score 60-79)**
- BBC.com - News with some analytics
- Reddit.com - Social platform
- Stack Overflow - Developer community

**High Risk (Score 40-59)**
- Facebook.com - Heavy social tracking
- Amazon.com - E-commerce with many cookies
- YouTube.com - Video platform

**Very High Risk (Score 0-39)**
- Sites with many ads
- Free content sites
- Marketing-heavy platforms

## Common Issues & Solutions

### Extension doesn't appear in toolbar
**Solution**:
- Click the puzzle piece icon in Chrome
- Find "Cookie Jar"
- Click the pin icon to pin it to toolbar

### Badge shows "?" and doesn't update
**Solution**:
- Click the extension icon to trigger analysis
- Make sure you're on an http:// or https:// page
- Extension doesn't work on chrome://, about:, or file:// URLs

### Popup shows "Unable to analyze this page"
**Solution**:
- You're likely on a restricted page (chrome://, file://, etc.)
- Navigate to a regular website
- Try again

### No cookies detected
**Solution**:
- Some sites load cookies after the page loads
- Click "Refresh Analysis" in the popup
- Try a different website to verify extension works
- Check browser DevTools → Application → Cookies

### Extension has errors
**Solution**:
- Go to `chrome://extensions/`
- Find Cookie Jar
- Click "Details"
- Click "Inspect views: service worker" (check console for errors)
- If errors exist, try:
  - Reload the extension
  - Remove and re-add the extension
  - Check all files are present

### In-page notification doesn't appear
**Solution**:
- Not all sites have cookie banners
- The notification only appears when a banner is detected
- It auto-hides after 10 seconds
- Look for cookie consent popups on the page

## Uninstallation

### Chrome/Edge/Brave
1. Go to `chrome://extensions/`
2. Find "Cookie Jar"
3. Click "Remove"
4. Confirm deletion

### Firefox
1. The extension auto-removes when browser closes
2. OR go to `about:addons`
3. Find the extension
4. Click "Remove"

## Next Steps

✅ **Extension installed and working?** Great! Check out:
- [QUICKSTART.md](QUICKSTART.md) - Learn how to use the extension
- [FEATURES.md](FEATURES.md) - Explore all features
- [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md) - Comprehensive testing guide
- [README.md](README.md) - Full documentation

## Getting Help

If you encounter issues:

1. **Check the console** at `chrome://extensions/` for errors
2. **Review the README** for detailed documentation
3. **Try the test page** to verify basic functionality
4. **Test on different websites** to isolate the issue

## Security Note

This extension:
- ✅ Processes all data locally (no external servers)
- ✅ Doesn't send any data anywhere
- ✅ Doesn't track your browsing
- ✅ Only reads cookies (doesn't modify or delete them)
- ✅ Open source - you can review all code

The extension requires permissions to:
- Read cookies on all sites (to analyze them)
- Access current tab (to show badge and popup)
- Store data locally (to cache analysis results)

These are necessary for the extension to function.
