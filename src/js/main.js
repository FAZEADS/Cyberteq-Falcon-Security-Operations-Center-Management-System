import { icons } from './src/js/icons.js';

document.addEventListener('DOMContentLoaded', () => {
    // Mapping HTML IDs to the icon keys in icons.js
    const iconMapping = {
        'dashboard-icon': 'dashboard',
        'incidents-icon': 'incidents',
        'compliance-icon': 'compliance',
        'users-icon': 'users',
        'settings-icon': 'settings',
        'notification-icon': 'notification',
        'download-icon': 'download',
        'report-icon-1': 'compliance' // Using compliance icon for the report
    };

    // Inject icons into elements
    Object.entries(iconMapping).forEach(([id, iconName]) => {
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = icons[iconName];
        }
    });

    // Handle the Brand Logo separately if needed
    const brandLogo = document.querySelector('.brand-logo');
    if (brandLogo) {
        brandLogo.innerHTML = icons.securityLogo;
    }
});