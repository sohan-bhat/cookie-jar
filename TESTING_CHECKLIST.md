# Testing Checklist

Use this checklist to verify the Cookie Jar extension is working correctly.

## Installation Testing

- [ ] Extension loads without errors in `chrome://extensions/`
- [ ] Extension icon appears in browser toolbar
- [ ] No error messages in extension details page
- [ ] All files are present (manifest, background.js, content.js, popup files, icons)

## Basic Functionality

- [ ] Clicking extension icon opens popup
- [ ] Popup displays without layout issues
- [ ] Popup is responsive and properly sized (400px width)
- [ ] All UI elements render correctly

## Cookie Analysis

### First Visit to a Site
- [ ] Badge shows "?" before analysis
- [ ] Badge has gray background color
- [ ] Clicking icon triggers analysis
- [ ] Loading spinner appears in popup
- [ ] Analysis completes successfully

### After Analysis
- [ ] Badge shows numeric score (0-100)
- [ ] Badge color matches risk level:
  - [ ] Green for 80+
  - [ ] Yellow for 60-79
  - [ ] Orange for 40-59
  - [ ] Red for 0-39
- [ ] Popup shows privacy score
- [ ] Score circle has correct color border
- [ ] Risk level text displays correctly
- [ ] Total cookie count is accurate

## Category Breakdown

- [ ] Cookie categories are displayed
- [ ] Category counts are correct
- [ ] Categories are sorted by count (descending)
- [ ] Each category shows description
- [ ] Category risk colors match severity
- [ ] Categories with 0 cookies are hidden

## Cookie Details

- [ ] "Show Details" button is visible
- [ ] Clicking button expands cookie details
- [ ] Button text changes to "Hide Details"
- [ ] Individual cookies are listed by category
- [ ] Cookie information includes:
  - [ ] Name
  - [ ] Domain
  - [ ] Expiration (days or "Session")
  - [ ] Secure flag
  - [ ] HttpOnly flag
  - [ ] SameSite attribute (if present)

## Recommendations

- [ ] Recommendations section appears
- [ ] Recommendations match privacy score
- [ ] Warning colors match severity:
  - [ ] Green background for positive
  - [ ] Yellow/orange for warnings
  - [ ] Red for danger
- [ ] Tracking warnings appear for high tracker counts
- [ ] Social media warnings appear when detected
- [ ] Long-term cookie warnings appear when applicable

## Refresh Functionality

- [ ] "Refresh Analysis" button is visible
- [ ] Clicking button re-analyzes cookies
- [ ] Loading state appears during refresh
- [ ] Updated results display correctly
- [ ] Badge updates after refresh

## In-Page Notifications

### Cookie Banner Detection
- [ ] Visit a site with a cookie banner
- [ ] Notification appears in top-right corner
- [ ] Notification slides in smoothly
- [ ] Notification displays privacy score
- [ ] Notification shows risk level
- [ ] Notification includes summary text

### Notification Interaction
- [ ] Close button (X) is functional
- [ ] Clicking X removes notification
- [ ] "View Detailed Analysis" button works
- [ ] Notification auto-hides after 10 seconds
- [ ] Only one notification appears per page load

## Multi-Tab Testing

- [ ] Each tab shows correct badge for its site
- [ ] Switching tabs updates badge correctly
- [ ] Analysis persists across tab switches
- [ ] No interference between tabs

## Different Website Types

### Low Risk Sites (Expected: 80+)
Test sites like:
- [ ] Wikipedia.org
- [ ] Gov.uk
- [ ] Simple blogs

Results:
- [ ] Score is 80+
- [ ] Badge is green
- [ ] Few or no tracking cookies
- [ ] Positive recommendations

### Medium Risk Sites (Expected: 60-79)
Test sites like:
- [ ] BBC.com
- [ ] Reddit.com
- [ ] News sites

Results:
- [ ] Score is 60-79
- [ ] Badge is yellow
- [ ] Some analytics cookies
- [ ] Cautionary recommendations

### High Risk Sites (Expected: 40-59)
Test sites like:
- [ ] Social media platforms
- [ ] E-commerce sites
- [ ] Content streaming

Results:
- [ ] Score is 40-59
- [ ] Badge is orange
- [ ] Multiple tracking cookies
- [ ] Warning recommendations

### Very High Risk Sites (Expected: 0-39)
Test sites with heavy ads:
- [ ] Free content sites
- [ ] Sites with many third-party scripts

Results:
- [ ] Score is 0-39
- [ ] Badge is red
- [ ] Many tracking/social cookies
- [ ] Strong warning recommendations

## Edge Cases

- [ ] Sites with no cookies show appropriate message
- [ ] Sites with only session cookies score high
- [ ] Sites with 100+ cookies handle correctly
- [ ] Extension works on HTTPS and HTTP sites
- [ ] Extension disabled on chrome:// and file:// URLs
- [ ] Rapid tab switching doesn't cause errors

## Performance

- [ ] Analysis completes in under 2 seconds
- [ ] Popup opens instantly
- [ ] No browser lag or freezing
- [ ] Smooth animations and transitions
- [ ] Memory usage is reasonable

## Browser Console

Check for errors:
- [ ] No errors in extension background console
- [ ] No errors in page console
- [ ] No errors in popup console
- [ ] Only expected log messages appear

## Data Persistence

- [ ] Analysis results are cached
- [ ] Cached results load instantly on revisit
- [ ] Refresh button gets new analysis
- [ ] Storage doesn't grow excessively

## Accessibility

- [ ] Text is readable at normal zoom
- [ ] Colors have sufficient contrast
- [ ] Buttons are clickable
- [ ] Keyboard navigation works
- [ ] Screen reader friendly (basic check)

## Cross-Browser Testing

If testing in multiple browsers:

### Chrome
- [ ] All features work
- [ ] Badge updates correctly
- [ ] No browser-specific issues

### Edge
- [ ] All features work
- [ ] Badge updates correctly
- [ ] No browser-specific issues

### Brave
- [ ] All features work
- [ ] Badge updates correctly
- [ ] Shield settings don't interfere

### Firefox (Temporary)
- [ ] Extension loads
- [ ] Basic functionality works
- [ ] Removes when browser closes

## Error Handling

- [ ] Invalid URLs don't crash extension
- [ ] Network errors are handled gracefully
- [ ] Missing permissions show appropriate message
- [ ] Corrupt cookies don't break analysis

## Known Limitations

Note any issues found:
- [ ] Some sites block extension access
- [ ] Dynamic cookies may require refresh
- [ ] Some cookie banners not detected

## Final Verification

- [ ] All critical features work
- [ ] No major bugs found
- [ ] User experience is smooth
- [ ] Extension ready for use

## Recommendations for Improvement

Document any suggestions:
1.
2.
3.

## Testing Notes

Date tested: _____________

Browser: _____________

Version: _____________

Additional notes:
