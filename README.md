# Cookie Jar

A browser extension that analyzes website cookies and provides users with privacy scores and insights to help make informed decisions about cookie consent.

## Features

- **Privacy Score**: Calculates a 0-100 privacy score based on cookie analysis (100 = best privacy)
- **Risk Assessment**: Categorizes cookies by risk level (Low, Medium, High, Very High)
- **Cookie Categories**: Breaks down cookies into categories:
  - Tracking & Advertising (High Risk)
  - Social Media (Medium-High Risk)
  - Analytics (Medium Risk)
  - Functional (Low-Medium Risk)
  - Authentication (Low Risk)
  - Essential (Low Risk)
- **Detailed Insights**: Shows cookie names, domains, expiration times, and security flags
- **Smart Recommendations**: Provides actionable advice based on the analysis
- **Visual Notifications**: Displays privacy alerts when cookie banners are detected
- **Badge Indicator**: Shows privacy score in the extension badge

## Installation

### Chrome/Chromium-based Browsers (Chrome, Edge, Brave, etc.)

1. **Download the Extension**
   - The extension files are located in this directory

2. **Open Extension Management**
   - Navigate to `chrome://extensions/` in your browser
   - Or go to Menu → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Navigate to this directory: `/Users/sohanb/Documents/Code/Personal/Hackathons/SpeakEasy`
   - Click "Select" or "Open"

5. **Verify Installation**
   - You should see "Cookie Jar" in your extensions list
   - The cookie icon should appear in your browser toolbar

### Firefox

1. **Open Firefox**
   - Navigate to `about:addons`

2. **Click the gear icon** and select "Install Add-on From File..."
   - Navigate to this directory and select `manifest.json`
   - Click "Open"

3. **Verify Installation**
   - You should see "Cookie Jar" in your extensions list
   - The extension should persist across browser restarts

**Note**: This extension uses Manifest V2 which is compatible with both Chrome and Firefox.

## How to Use

### Basic Usage

1. **Visit any website** - The extension automatically analyzes cookies
2. **Check the badge** - The extension badge shows the privacy score
3. **Click the extension icon** - View detailed analysis in the popup
4. **Review categories** - See which types of cookies are present
5. **Read recommendations** - Get advice on whether to accept cookies

### Understanding the Privacy Score

- **80-100 (Green)**: Low risk - Safe to accept cookies
- **60-79 (Yellow)**: Medium risk - Review before accepting
- **40-59 (Orange)**: High risk - Consider rejecting
- **0-39 (Red)**: Very High risk - Strongly recommend rejecting

### Popup Features

- **Privacy Score Circle**: Visual indicator with color-coded risk level
- **Cookie Summary**: Total count of cookies detected
- **Category Breakdown**: Organized view of cookie types
- **Show Details**: Expand to see individual cookie information
- **Recommendations**: Personalized privacy advice
- **Refresh Analysis**: Re-scan cookies on the current page

### In-Page Notifications

When you visit a website with a cookie banner, the extension will:
1. Detect the cookie consent banner
2. Analyze all cookies on the page
3. Display a notification with privacy score and quick summary
4. Auto-hide after 10 seconds (or click the X to close)

## Testing the Extension

### Test Sites to Try

Here are some websites to test the extension's functionality:

1. **Low Risk Sites** (Expected score: 80+)
   - Government websites (e.g., gov.uk)
   - Simple blogs or personal sites
   - Privacy-focused services

2. **Medium Risk Sites** (Expected score: 60-79)
   - News websites
   - Educational sites
   - Professional services

3. **High Risk Sites** (Expected score: 40-59)
   - Social media platforms
   - Online retailers
   - Content streaming services

4. **Very High Risk Sites** (Expected score: 0-39)
   - Sites with extensive advertising networks
   - Free content sites with many trackers
   - Sites with multiple third-party integrations

### Testing Checklist

- [ ] Extension loads without errors
- [ ] Badge shows "?" on first visit to a site
- [ ] Clicking extension icon triggers analysis
- [ ] Privacy score appears in badge
- [ ] Badge color matches risk level
- [ ] Popup displays correctly with all sections
- [ ] Category breakdown shows cookie types
- [ ] "Show Details" button expands cookie information
- [ ] Recommendations are relevant to the score
- [ ] "Refresh Analysis" button works
- [ ] In-page notification appears on sites with cookie banners
- [ ] Notification auto-hides after 10 seconds
- [ ] Different sites show different scores

### Troubleshooting

**Extension doesn't load:**
- Make sure Developer Mode is enabled
- Check that all files are in the same directory
- Look for errors in the console at `chrome://extensions/`

**No cookies detected:**
- Some sites load cookies dynamically
- Click "Refresh Analysis" after the page fully loads
- Check browser DevTools → Application → Cookies

**Badge doesn't update:**
- Click the extension icon to trigger analysis
- Refresh the webpage
- Check that the extension has permission to access the site

**Notification doesn't appear:**
- The site may not have a cookie banner
- The notification may have auto-hidden
- Check browser console for errors

## Privacy & Permissions

This extension requires the following permissions:

- **cookies**: To read and analyze cookies on websites
- **storage**: To cache analysis results
- **activeTab**: To analyze the current tab
- **tabs**: To update badge and detect tab changes
- **host_permissions (<all_urls>)**: To analyze cookies on any website

**Privacy Notice**: This extension processes all data locally in your browser. No cookie data or analysis results are sent to external servers.

## How It Works

### Cookie Analysis Algorithm

1. **Collection**: Reads all cookies for the current domain
2. **Categorization**: Matches cookie names/domains against known patterns
3. **Risk Calculation**: Assigns risk scores based on:
   - Cookie category (tracking, social, analytics, etc.)
   - Expiration time (long-term cookies = higher risk)
   - Security flags (missing security = higher risk)
   - Total count of cookies
4. **Scoring**: Calculates privacy score (0-100, inverted from risk)
5. **Recommendations**: Generates advice based on score and categories

### Cookie Categories

- **Tracking/Advertising**: Third-party trackers, ad networks
- **Social Media**: Facebook, Twitter, LinkedIn integrations
- **Analytics**: Google Analytics, usage tracking
- **Functional**: User preferences, settings
- **Authentication**: Login sessions, security tokens
- **Essential**: Shopping carts, core functionality

## Development

### File Structure

```
SpeakEasy/
├── manifest.json          # Extension configuration
├── background.js          # Service worker (cookie analysis)
├── content.js            # Content script (banner detection)
├── popup.html            # Extension popup UI
├── popup.css             # Popup styling
├── popup.js              # Popup logic
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

### Technologies Used

- Manifest V2 (compatible with Chrome and Firefox)
- Vanilla JavaScript (no frameworks)
- WebExtensions API
- Local Storage API

## Contributing

This is a defensive security tool designed to help users make informed privacy decisions. Do not modify this tool for malicious purposes.

## License

Created for educational and privacy protection purposes.

## Future Enhancements

Potential features for future versions:
- Export cookie analysis reports
- Custom cookie pattern definitions
- Whitelist/blacklist for trusted sites
- Integration with cookie auto-reject tools
- Historical tracking of site privacy scores
- Comparison with other popular sites
- Machine learning for better categorization

Built by [Sohan Bhat](https://sohanbhat.me/).
