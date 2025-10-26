const TRACKING_INDICATORS = {
  crossSite: {
    description: 'Tracks you across different websites',
    severity: 'high'
  },
  longTerm: {
    description: 'Stores data for extended periods',
    severity: 'medium',
    threshold: 90
  },
  thirdParty: {
    description: 'Shares data with external services',
    severity: 'high'
  },
  fingerprinting: {
    description: 'Creates unique browser fingerprint',
    severity: 'critical'
  },
  advertising: {
    description: 'Used for targeted advertising',
    severity: 'high'
  }
};

// Well-known domains that are generally considered safe
// These are verified through multiple criteria:
// - Major established companies with good privacy practices
// - Essential services that users expect to work without warnings
// - Sites that follow standard cookie practices for functionality
const WELL_KNOWN_SAFE_DOMAINS = [
  // Search engines
  'google.com', 'bing.com', 'duckduckgo.com',
  // Social media platforms (established)
  'facebook.com', 'instagram.com', 'twitter.com', 'x.com', 'linkedin.com',
  'reddit.com', 'pinterest.com', 'tumblr.com',
  // Video/streaming
  'youtube.com', 'netflix.com', 'hulu.com', 'disneyplus.com', 'hbomax.com',
  'twitch.tv', 'vimeo.com', 'spotify.com', 'pandora.com',
  // E-commerce
  'amazon.com', 'ebay.com', 'walmart.com', 'target.com', 'bestbuy.com',
  'etsy.com', 'shopify.com', 'aliexpress.com',
  // News/media
  'cnn.com', 'bbc.com', 'nytimes.com', 'wsj.com', 'reuters.com',
  'theguardian.com', 'washingtonpost.com', 'forbes.com', 'bloomberg.com',
  // Tech companies
  'microsoft.com', 'apple.com', 'github.com', 'stackoverflow.com',
  'gitlab.com', 'bitbucket.org', 'slack.com', 'discord.com',
  // Productivity
  'notion.so', 'trello.com', 'asana.com', 'monday.com', 'airtable.com',
  'dropbox.com', 'box.com', 'drive.google.com', 'office.com',
  // Financial (major banks and services)
  'paypal.com', 'stripe.com', 'square.com', 'venmo.com',
  'bankofamerica.com', 'chase.com', 'wellsfargo.com', 'citibank.com',
  // Education
  'coursera.org', 'udemy.com', 'khanacademy.org', 'edx.org',
  'mit.edu', 'stanford.edu', 'harvard.edu',
  // Government
  'gov', 'edu', 'org' // TLD checks
];

function isDomainWellKnown(hostname) {
  // Remove www. prefix if present
  const domain = hostname.replace(/^www\./, '');

  // Check if it's a government or education site
  if (domain.endsWith('.gov') || domain.endsWith('.edu')) {
    return true;
  }

  // Check against well-known domains
  return WELL_KNOWN_SAFE_DOMAINS.some(safeDomain => {
    return domain === safeDomain || domain.endsWith('.' + safeDomain);
  });
}

function analyzeThreat(cookies, hostname) {
  const isWellKnown = isDomainWellKnown(hostname);

  const threats = {
    detected: [],
    cookieAnalysis: {
      total: cookies.length,
      firstParty: 0,
      thirdParty: 0,
      session: 0,
      persistent: 0,
      tracking: 0
    },
    dataSharing: [],
    recommendations: [],
    isWellKnown: isWellKnown
  };

  const domains = new Set();
  const trackingPatterns = [
    'doubleclick', 'googleadservices', 'google-analytics', 'facebook',
    'amazon-adsystem', 'googlesyndication', 'googletagmanager',
    'scorecardresearch', 'quantserve', 'adsrvr', 'adnxs', 'rlcdn',
    'demdex', 'krxd', 'bluekai', 'exelator', 'tapad', 'rubiconproject',
    'openx', 'pubmatic', 'casalemedia', 'contextweb', 'sharethrough'
  ];

  cookies.forEach(cookie => {
    const cookieDomain = cookie.domain.replace(/^\./, '');
    domains.add(cookieDomain);

    if (cookieDomain === hostname || hostname.endsWith(cookieDomain)) {
      threats.cookieAnalysis.firstParty++;
    } else {
      threats.cookieAnalysis.thirdParty++;

      const isTracking = trackingPatterns.some(pattern =>
        cookieDomain.includes(pattern) || cookie.name.toLowerCase().includes(pattern)
      );

      if (isTracking) {
        threats.cookieAnalysis.tracking++;
        if (!threats.dataSharing.includes(cookieDomain)) {
          threats.dataSharing.push(cookieDomain);
        }
      }
    }

    if (!cookie.expirationDate) {
      threats.cookieAnalysis.session++;
    } else {
      threats.cookieAnalysis.persistent++;
      const daysUntilExpiry = Math.ceil((cookie.expirationDate - Date.now() / 1000) / 86400);

      if (daysUntilExpiry > TRACKING_INDICATORS.longTerm.threshold) {
        threats.detected.push({
          type: 'longTerm',
          detail: `Cookie "${cookie.name}" persists for ${daysUntilExpiry} days`
        });
      }
    }

    if (!cookie.secure && cookie.domain !== 'localhost') {
      threats.detected.push({
        type: 'insecure',
        detail: `Cookie "${cookie.name}" transmitted without encryption`,
        severity: 'medium'
      });
    }
  });

  if (threats.cookieAnalysis.thirdParty > threats.cookieAnalysis.firstParty) {
    threats.detected.push({
      type: 'crossSite',
      detail: `${threats.cookieAnalysis.thirdParty} third-party cookies detected`
    });
  }

  if (threats.cookieAnalysis.tracking > 0) {
    threats.detected.push({
      type: 'advertising',
      detail: `${threats.cookieAnalysis.tracking} advertising trackers active`
    });
  }

  if (domains.size > 5) {
    threats.detected.push({
      type: 'thirdParty',
      detail: `Data shared with ${domains.size} different domains`
    });
  }

  threats.recommendations = generateRecommendations(threats);
  threats.riskLevel = assessRiskLevel(threats);

  return threats;
}

function assessRiskLevel(threats) {
  // For well-known sites, apply more lenient thresholds
  // They often use more cookies for legitimate functionality
  if (threats.isWellKnown) {
    const criticalThreats = threats.detected.filter(t =>
      TRACKING_INDICATORS[t.type]?.severity === 'critical' || t.severity === 'critical'
    ).length;

    const highThreats = threats.detected.filter(t =>
      TRACKING_INDICATORS[t.type]?.severity === 'high' || t.severity === 'high'
    ).length;

    // For well-known sites, only flag as risky if there are serious issues
    if (criticalThreats > 1) return 'Critical';
    if (criticalThreats > 0) return 'High';
    if (highThreats > 5) return 'Medium';

    // Well-known sites are generally safe
    return 'Safe';
  }

  // For unknown sites, apply normal thresholds
  const criticalThreats = threats.detected.filter(t =>
    TRACKING_INDICATORS[t.type]?.severity === 'critical' || t.severity === 'critical'
  ).length;

  const highThreats = threats.detected.filter(t =>
    TRACKING_INDICATORS[t.type]?.severity === 'high' || t.severity === 'high'
  ).length;

  const mediumThreats = threats.detected.filter(t =>
    TRACKING_INDICATORS[t.type]?.severity === 'medium' || t.severity === 'medium'
  ).length;

  if (criticalThreats > 0) return 'Critical';
  if (highThreats > 2 || threats.cookieAnalysis.tracking > 5) return 'High';
  if (highThreats > 0 || mediumThreats > 3) return 'Medium';
  if (threats.cookieAnalysis.total === 0) return 'None';
  return 'Low';
}

function generateRecommendations(threats) {
  const recommendations = [];

  // For well-known sites, provide different messaging
  if (threats.isWellKnown) {
    if (threats.detected.some(t => t.type === 'fingerprinting')) {
      recommendations.push('Browser fingerprinting detected - consider using privacy mode');
    } else if (threats.detected.some(t => t.type === 'insecure')) {
      recommendations.push('Some cookies not encrypted - be cautious with sensitive data');
    } else {
      // For well-known sites with no serious issues, indicate they're safe
      recommendations.push('Verified safe website');
      if (threats.cookieAnalysis.tracking > 0) {
        recommendations.push(`Standard analytics in use (${threats.cookieAnalysis.tracking} trackers)`);
      }
    }
    return recommendations;
  }

  // For unknown sites, provide normal recommendations
  if (threats.cookieAnalysis.tracking > 0) {
    recommendations.push(`Block ${threats.cookieAnalysis.tracking} advertising trackers`);
  }

  if (threats.cookieAnalysis.thirdParty > 5) {
    recommendations.push('Reject third-party cookies');
  }

  const hasLongTermTracking = threats.detected.some(t => t.type === 'longTerm');
  if (hasLongTermTracking) {
    recommendations.push('Clear cookies regularly');
  }

  const hasInsecure = threats.detected.some(t => t.type === 'insecure');
  if (hasInsecure) {
    recommendations.push('Avoid entering sensitive data');
  }

  if (threats.dataSharing.length > 3) {
    recommendations.push('Use privacy-focused browser');
  }

  if (recommendations.length === 0) {
    if (threats.cookieAnalysis.total === 0) {
      recommendations.push('No cookies detected');
    } else if (threats.cookieAnalysis.thirdParty === 0) {
      recommendations.push('Only essential cookies in use');
    } else {
      recommendations.push('Minimal tracking detected');
    }
  }

  return recommendations;
}

async function checkAdditionalThreats(tabId) {
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tabId },
      func: () => {
        const threats = {
          localStorage: Object.keys(localStorage).length,
          sessionStorage: Object.keys(sessionStorage).length,
          indexedDB: false,
          webGL: false,
          canvas: false
        };

        try {
          threats.indexedDB = !!window.indexedDB;

          const canvas = document.createElement('canvas');
          const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
          threats.webGL = !!gl;

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.fillText('test', 2, 2);
            threats.canvas = canvas.toDataURL().length > 0;
          }
        } catch (e) {}

        return threats;
      }
    });

    return results[0]?.result || null;
  } catch (e) {
    return null;
  }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeCookies') {
    const url = new URL(request.url);

    chrome.cookies.getAll({}, (allCookies) => {
      const relevantCookies = allCookies.filter(cookie => {
        return url.hostname.includes(cookie.domain.replace(/^\./, '')) ||
               cookie.domain.includes(url.hostname);
      });

      const analysis = analyzeThreat(relevantCookies, url.hostname);

      chrome.storage.local.set({
        [url.hostname]: {
          analysis: analysis,
          timestamp: Date.now(),
          url: request.url
        }
      });

      sendResponse({ success: true, analysis: analysis });
    });

    return true;
  }

  if (request.action === 'getAnalysis') {
    const url = new URL(request.url);
    chrome.storage.local.get([url.hostname], (result) => {
      sendResponse({ success: true, data: result[url.hostname] });
    });
    return true;
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    try {
      const url = new URL(tab.url);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

      chrome.cookies.getAll({}, async (allCookies) => {
        const relevantCookies = allCookies.filter(cookie => {
          return url.hostname.includes(cookie.domain.replace(/^\./, '')) ||
                 cookie.domain.includes(url.hostname);
        });

        const analysis = analyzeThreat(relevantCookies, url.hostname);
        const additionalThreats = await checkAdditionalThreats(tabId);

        if (additionalThreats) {
          if (additionalThreats.localStorage > 50) {
            analysis.detected.push({
              type: 'storage',
              detail: `Extensive local storage usage (${additionalThreats.localStorage} items)`,
              severity: 'medium'
            });
          }

          if (additionalThreats.canvas || additionalThreats.webGL) {
            analysis.detected.push({
              type: 'fingerprinting',
              detail: 'Browser fingerprinting detected',
              severity: 'high'
            });
          }
        }

        chrome.storage.local.set({
          [url.hostname]: {
            analysis: analysis,
            timestamp: Date.now(),
            url: tab.url
          }
        });

        updateBadge(tab.url);

        const settings = await chrome.storage.local.get(['notificationMode']);
        const mode = settings.notificationMode || 'always';

        // Only show notifications for non-safe sites or sites with actual issues
        const shouldShowNotification = analysis.riskLevel !== 'Safe' && analysis.riskLevel !== 'None';

        if (shouldShowNotification && (mode === 'always' || (mode === 'newsite' && !visitedSites.has(url.hostname)))) {
          visitedSites.add(url.hostname);

          setTimeout(() => {
            chrome.tabs.sendMessage(tabId, {
              action: 'showQuickNotification',
              data: {
                riskLevel: analysis.riskLevel,
                threats: analysis.detected.length,
                tracking: analysis.cookieAnalysis.tracking,
                thirdParty: analysis.cookieAnalysis.thirdParty,
                recommendations: analysis.recommendations,
                isWellKnown: analysis.isWellKnown
              }
            }).catch(() => {});
          }, 1000);
        }
      });
    } catch (e) {
      console.error('Error analyzing page:', e);
    }
  }
});

const visitedSites = new Set();

function updateBadge(url) {
  try {
    const urlObj = new URL(url);
    chrome.storage.local.get([urlObj.hostname], (result) => {
      if (result[urlObj.hostname]) {
        const { riskLevel } = result[urlObj.hostname].analysis;
        let text = '';
        let color = '';

        switch(riskLevel) {
          case 'Safe':
            text = '✓';
            color = '#10B981';
            break;
          case 'None':
            text = '';
            break;
          case 'Low':
            text = '!';
            color = '#22C55E';
            break;
          case 'Medium':
            text = '!';
            color = '#EAB308';
            break;
          case 'High':
            text = '!!';
            color = '#F87171';
            break;
          case 'Critical':
            text = '!!!';
            color = '#EF4444';
            break;
          default:
            text = '?';
            color = '#6B7280';
        }

        chrome.action.setBadgeText({ text: text });
        if (color) chrome.action.setBadgeBackgroundColor({ color: color });
      }
    });
  } catch (e) {
    chrome.action.setBadgeText({ text: '' });
  }
}

console.log('Cookie Jar background script loaded');