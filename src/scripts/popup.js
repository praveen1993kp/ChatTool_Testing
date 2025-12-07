// Initialize app configuration first
import { initializeAppConfig } from '../config/configUtils.js';
initializeAppConfig();

// No settings logic needed

document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Ensure config is applied
    initializeAppConfig();
    
    // Initialize connection with content script
    const initializeConnection = async () => {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab || !tab.url || tab.url.startsWith('chrome://')) {
          console.log('Cannot inject scripts into chrome:// pages');
          return;
        }

        // Inject content scripts if not already injected
        try {
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['src/content/content.js']
          });
        } catch (error) {
          // Ignore if scripts are already injected
          if (!error.message.includes('The content script has already been injected')) {
            console.error('Error injecting scripts:', error);
          }
        }

        // Establish connection with retry mechanism
        let port = null;
        let retryCount = 0;
        const maxRetries = 3;

        const connectWithRetry = async () => {
          try {
            port = chrome.tabs.connect(tab.id, { name: 'inspector-connection' });
            
            port.onDisconnect.addListener((p) => {
              const error = chrome.runtime.lastError;
              if (error) {
                console.log('Connection lost:', error.message);
                // If it's a bfcache error, attempt to reconnect
                if (error.message.includes('back/forward cache')) {
                  if (retryCount < maxRetries) {
                    retryCount++;
                    console.log(`Attempting to reconnect (${retryCount}/${maxRetries})...`);
                    setTimeout(connectWithRetry, 1000); // Wait 1 second before retrying
                  }
                }
              }
            });

            // Reset retry count on successful connection
            retryCount = 0;
            return port;
          } catch (error) {
            console.error('Error establishing connection:', error);
            if (retryCount < maxRetries) {
              retryCount++;
              console.log(`Attempting to reconnect (${retryCount}/${maxRetries})...`);
              await new Promise(resolve => setTimeout(resolve, 1000));
              return connectWithRetry();
            }
            throw error;
          }
        };

        return connectWithRetry();
      } catch (error) {
        console.error('Error in initializeConnection:', error);
      }
    };

    // Initialize connection and store the port
    const port = await initializeConnection();

    // Add event listener for page visibility changes
    document.addEventListener('visibilitychange', async () => {
      if (document.visibilityState === 'visible') {
        console.log('Page became visible, reinitializing connection...');
        await initializeConnection();
      }
    });

    // Add event listener for tab activation
    chrome.tabs.onActivated.addListener(async () => {
      console.log('Tab activated, reinitializing connection...');
      await initializeConnection();
    });









    // Handle DOM changes
    const domChangesTextarea = document.getElementById('domChanges');
    if (domChangesTextarea) {
        // Listen for changes from background script
        chrome.runtime.onMessage.addListener((message) => {
            if (message.type === 'UPDATE_CHANGES') {
                const formattedChanges = message.changes
                    .map(change => {
                        return `[${change.timestamp}] ${change.type.toUpperCase()}\n` +
                               `Target: ${change.target.tagName} (${change.target.path})\n` +
                               (change.added ? `Added: ${change.added.length} nodes\n` : '') +
                               (change.removed ? `Removed: ${change.removed.length} nodes\n` : '') +
                               (change.attributeName ? `Attribute: ${change.attributeName} changed from "${change.oldValue}" to "${change.newValue}"\n` : '') +
                               '-------------------\n';
                    })
                    .join('\n');
                
                domChangesTextarea.value = formattedChanges;
                // Auto-scroll to bottom
                domChangesTextarea.scrollTop = domChangesTextarea.scrollHeight;
            }
        });
    }

    // Cleanup when window is closed
    window.addEventListener('unload', async () => {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab) {
          try {
            await chrome.tabs.sendMessage(tab.id, { type: 'CLEANUP' });
          } catch (error) {
            // Ignore connection errors during cleanup
            console.log('Cleanup message not sent:', error);
          }
        }
      } catch (error) {
        console.error('Error during cleanup:', error);
      }
    });
  } catch (error) {
    console.error('Error initializing extension:', error);
  }
}); 