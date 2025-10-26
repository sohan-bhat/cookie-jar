document.addEventListener('DOMContentLoaded', async () => {
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const results = document.getElementById('results');
  const toggleDetailsBtn = document.getElementById('toggleDetails');
  const refreshBtn = document.getElementById('refreshBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url || (!tab.url.startsWith('http://') && !tab.url.startsWith('https://'))) {
    loading.classList.add('hidden');
    error.classList.remove('hidden');
    return;
  }

  loadAnalysis(tab.url);
  loadSettings();

  settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
    if (!settingsPanel.classList.contains('hidden')) {
      results.classList.add('hidden');
    } else {
      results.classList.remove('hidden');
    }
  });

  toggleDetailsBtn.addEventListener('click', () => {
    const detailsDiv = document.getElementById('technicalDetails');
    if (detailsDiv.classList.contains('hidden')) {
      detailsDiv.classList.remove('hidden');
      toggleDetailsBtn.textContent = 'Hide Technical Details';
    } else {
      detailsDiv.classList.add('hidden');
      toggleDetailsBtn.textContent = 'Show Technical Details';
    }
  });

  refreshBtn.addEventListener('click', () => {
    results.classList.add('hidden');
    loading.classList.remove('hidden');
    loadAnalysis(tab.url, true);
  });

  document.querySelectorAll('input[name="notifMode"]').forEach(radio => {
    radio.addEventListener('change', saveSettings);
  });
});

function loadSettings() {
  chrome.storage.local.get(['notificationMode'], (result) => {
    const mode = result.notificationMode || 'always';
    document.querySelector(`input[name="notifMode"][value="${mode}"]`).checked = true;
  });
}

function saveSettings() {
  const mode = document.querySelector('input[name="notifMode"]:checked').value;
  chrome.storage.local.set({
    notificationMode: mode
  });
}

async function loadAnalysis(url, forceRefresh = false) {
  const loading = document.getElementById('loading');
  const results = document.getElementById('results');

  try {
    let analysis;

    if (!forceRefresh) {
      const response = await chrome.runtime.sendMessage({
        action: 'getAnalysis',
        url: url
      });

      if (response && response.success && response.data) {
        analysis = response.data.analysis;
      }
    }

    if (!analysis || forceRefresh) {
      const response = await chrome.runtime.sendMessage({
        action: 'analyzeCookies',
        url: url
      });

      if (response && response.success) {
        analysis = response.analysis;
      }
    }

    if (analysis) {
      displayAnalysis(analysis);
      loading.classList.add('hidden');
      results.classList.remove('hidden');
    }
  } catch (err) {
    console.error('Error loading analysis:', err);
    loading.classList.add('hidden');
    document.getElementById('error').classList.remove('hidden');
  }
}

function displayAnalysis(analysis) {
  const threatBanner = document.getElementById('threatBanner');
  const threatLevelText = document.getElementById('threatLevelText');
  const threatSubtitle = document.getElementById('threatSubtitle');

  const riskLevel = analysis.riskLevel || 'Unknown';
  let threatText = '';
  let subtitle = '';

  switch(riskLevel) {
    case 'Safe':
      threatBanner.className = 'threat-banner threat-safe';
      threatText = 'Verified Safe Website';
      subtitle = 'This is a well-known, trusted website';
      break;
    case 'None':
      threatBanner.className = 'threat-banner threat-none';
      threatText = 'No Threats Detected';
      subtitle = 'This website appears to be privacy-friendly';
      break;
    case 'Low':
      threatBanner.className = 'threat-banner threat-low';
      threatText = 'Low Threat Level';
      subtitle = 'Minimal privacy concerns detected';
      break;
    case 'Medium':
      threatBanner.className = 'threat-banner threat-medium';
      threatText = 'Medium Threat Level';
      subtitle = 'Some privacy concerns require attention';
      break;
    case 'High':
      threatBanner.className = 'threat-banner threat-high';
      threatText = 'High Threat Level';
      subtitle = 'Significant privacy risks detected';
      break;
    case 'Critical':
      threatBanner.className = 'threat-banner threat-critical';
      threatText = 'Critical Threat Level';
      subtitle = 'Severe privacy violations detected';
      break;
    default:
      threatBanner.className = 'threat-banner threat-none';
      threatText = 'Analysis in Progress';
      subtitle = 'Gathering threat intelligence';
  }

  threatLevelText.textContent = threatText;
  threatSubtitle.textContent = subtitle;

  document.getElementById('totalCookies').textContent = analysis.cookieAnalysis?.total || 0;
  document.getElementById('trackingCount').textContent = analysis.cookieAnalysis?.tracking || 0;
  document.getElementById('threatCount').textContent = analysis.detected?.length || 0;

  displayRecommendations(analysis);
  displayThreats(analysis);
  displayTechnicalDetails(analysis);
}

function displayRecommendations(analysis) {
  const recommendationsBox = document.getElementById('recommendations');
  recommendationsBox.innerHTML = '';

  const recommendations = analysis.recommendations || [];

  if (recommendations.length === 0) {
    recommendationsBox.innerHTML = '<div class="recommendation-item">No specific actions required</div>';
    return;
  }

  recommendations.forEach(rec => {
    const item = document.createElement('div');
    item.className = 'recommendation-item';
    item.innerHTML = `
      <span class="recommendation-bullet">•</span>
      <span>${rec}</span>
    `;
    recommendationsBox.appendChild(item);
  });
}

function displayThreats(analysis) {
  const threatList = document.getElementById('threatList');
  threatList.innerHTML = '';

  const threats = analysis.detected || [];

  if (threats.length === 0) {
    threatList.innerHTML = '<div class="no-threats-message">No privacy threats detected on this website</div>';
    return;
  }

  threats.forEach(threat => {
    const threatDiv = document.createElement('div');
    threatDiv.className = 'threat-item';

    const typeText = threat.type ? threat.type.replace(/([A-Z])/g, ' $1').trim() : 'Unknown';

    threatDiv.innerHTML = `
      <div class="threat-type">${typeText}</div>
      <div class="threat-detail">${threat.detail || 'No details available'}</div>
    `;

    threatList.appendChild(threatDiv);
  });
}

function displayTechnicalDetails(analysis) {
  const detailsPanel = document.getElementById('technicalDetails');
  detailsPanel.innerHTML = '';

  if (analysis.cookieAnalysis) {
    const cookieSection = document.createElement('div');
    cookieSection.className = 'detail-section';
    cookieSection.innerHTML = `
      <div class="detail-title">Cookie Analysis</div>
      <div class="detail-content">
        Total Cookies: ${analysis.cookieAnalysis.total}<br>
        First-Party: ${analysis.cookieAnalysis.firstParty}<br>
        Third-Party: ${analysis.cookieAnalysis.thirdParty}<br>
        Session Cookies: ${analysis.cookieAnalysis.session}<br>
        Persistent Cookies: ${analysis.cookieAnalysis.persistent}<br>
        Tracking Cookies: ${analysis.cookieAnalysis.tracking}
      </div>
    `;
    detailsPanel.appendChild(cookieSection);
  }

  if (analysis.dataSharing && analysis.dataSharing.length > 0) {
    const sharingSection = document.createElement('div');
    sharingSection.className = 'detail-section';
    sharingSection.innerHTML = `
      <div class="detail-title">Data Sharing Domains</div>
      <div class="detail-content">
        ${analysis.dataSharing.join('<br>')}
      </div>
    `;
    detailsPanel.appendChild(sharingSection);
  }

  const threatsSection = document.createElement('div');
  threatsSection.className = 'detail-section';
  threatsSection.innerHTML = `
    <div class="detail-title">Threat Summary</div>
    <div class="detail-content">
      Risk Level: ${analysis.riskLevel}<br>
      Total Threats: ${analysis.detected?.length || 0}<br>
      Analysis Time: ${new Date().toLocaleTimeString()}
    </div>
  `;
  detailsPanel.appendChild(threatsSection);
}