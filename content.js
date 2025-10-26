let notificationShown = false;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'showQuickNotification') {
    showNotification(request.data);
  }
});

function showNotification(data) {
  const existing = document.getElementById('cookie-jar-notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.id = 'cookie-jar-notification';

  let bgColor = '#6B7280';
  let borderColor = '#E5E7EB';

  switch(data.riskLevel) {
    case 'Low':
      bgColor = '#22C55E';
      borderColor = '#16A34A';
      break;
    case 'Medium':
      bgColor = '#EAB308';
      borderColor = '#CA8A04';
      break;
    case 'High':
      bgColor = '#F87171';
      borderColor = '#DC2626';
      break;
    case 'Critical':
      bgColor = '#EF4444';
      borderColor = '#B91C1C';
      break;
  }

  const mainRecommendation = data.recommendations && data.recommendations.length > 0
    ? data.recommendations[0]
    : 'Click for detailed analysis';

  notification.innerHTML = `
    <style>
      #cookie-jar-notification {
        position: fixed;
        top: 15px;
        right: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
        padding: 16px;
        z-index: 2147483647;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        animation: slideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        width: 340px;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 2px solid ${borderColor};
      }

      #cookie-jar-notification::before {
        content: '';
        position: absolute;
        top: -6px;
        right: 40px;
        width: 12px;
        height: 12px;
        background: white;
        transform: rotate(45deg);
        box-shadow: -2px -2px 4px rgba(0, 0, 0, 0.05);
        border-left: 2px solid ${borderColor};
        border-top: 2px solid ${borderColor};
      }

      #cookie-jar-notification:hover {
        transform: translateY(2px);
        box-shadow: 0 6px 32px rgba(0, 0, 0, 0.2);
      }

      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .cjn-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .cjn-badge {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .cjn-indicator {
        width: 40px;
        height: 40px;
        background: ${bgColor};
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 18px;
      }

      .cjn-title {
        flex: 1;
      }

      .cjn-main {
        font-size: 16px;
        font-weight: 700;
        color: #111827;
        line-height: 1.2;
      }

      .cjn-sub {
        font-size: 12px;
        color: #6B7280;
        margin-top: 2px;
        font-weight: 500;
      }

      .cjn-recommendation {
        background: #FEF3C7;
        border: 1px solid #F59E0B;
        border-radius: 8px;
        padding: 12px;
        margin-bottom: 14px;
      }

      .cjn-recommendation-text {
        font-size: 14px;
        font-weight: 600;
        color: #92400E;
        line-height: 1.4;
      }

      .cjn-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        margin-bottom: 14px;
      }

      .cjn-stat {
        text-align: center;
        padding: 10px 6px;
        background: #F9FAFB;
        border-radius: 8px;
        border: 1px solid #E5E7EB;
      }

      .cjn-stat-value {
        font-size: 20px;
        font-weight: 700;
        color: #111827;
        display: block;
      }

      .cjn-stat-label {
        font-size: 11px;
        color: #6B7280;
        margin-top: 2px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .cjn-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 12px;
        border-top: 1px solid #E5E7EB;
      }

      .cjn-message {
        font-size: 12px;
        color: #6B7280;
        font-weight: 500;
      }

      .cjn-close {
        background: none;
        border: none;
        color: #9CA3AF;
        cursor: pointer;
        padding: 4px 8px;
        font-size: 20px;
        line-height: 1;
        transition: color 0.2s;
      }

      .cjn-close:hover {
        color: #111827;
      }
    </style>

    <div class="cjn-header">
      <div class="cjn-badge">
        <div class="cjn-indicator">${data.threats || '?'}</div>
        <div class="cjn-title">
          <div class="cjn-main">${data.riskLevel} Risk - ${data.threats} Threat${data.threats !== 1 ? 's' : ''} Detected</div>
          <div class="cjn-sub">Privacy analysis complete</div>
        </div>
      </div>
      <button class="cjn-close" id="cjn-close">&times;</button>
    </div>

    <div class="cjn-recommendation">
      <div class="cjn-recommendation-text">
        ${mainRecommendation}
      </div>
    </div>

    <div class="cjn-stats">
      <div class="cjn-stat">
        <span class="cjn-stat-value">${data.tracking || 0}</span>
        <span class="cjn-stat-label">Trackers</span>
      </div>
      <div class="cjn-stat">
        <span class="cjn-stat-value">${data.thirdParty || 0}</span>
        <span class="cjn-stat-label">3rd Party</span>
      </div>
      <div class="cjn-stat">
        <span class="cjn-stat-value">${data.threats || 0}</span>
        <span class="cjn-stat-label">Threats</span>
      </div>
    </div>

    <div class="cjn-footer">
      <div class="cjn-message">Click for detailed threat analysis</div>
    </div>
  `;

  document.body.appendChild(notification);

  const closeBtn = document.getElementById('cjn-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notification.style.animation = 'slideDown 0.3s ease reverse';
      setTimeout(() => notification.remove(), 300);
    });
  }

  notification.addEventListener('click', (e) => {
    if (!e.target.closest('#cjn-close')) {
      chrome.runtime.sendMessage({ action: 'openPopup' }).catch(() => {});
    }
  });

  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideDown 0.3s ease reverse';
      setTimeout(() => {
        if (notification.parentNode) notification.remove();
        notificationShown = false;
      }, 300);
    }
  }, 8000);
}

console.log('Cookie Jar content script loaded');