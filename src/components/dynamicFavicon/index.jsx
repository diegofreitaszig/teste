import { useEffect } from 'react';
import { useWhiteLabelToken } from '../../hooks/useWhiteLabelToken';
import { getFaviconUrl } from '../../services/whitelabel';

const DynamicFavicon = () => {
    const { tokens, isWhiteLabel } = useWhiteLabelToken();

    useEffect(() => {
        const updateFavicon = () => {
            const faviconUrl = getFaviconUrl(tokens?.WHITELABEL_SLUG);

            let favicon = document.querySelector('link[rel="icon"]') ||
                document.querySelector('link[rel="shortcut icon"]');

            if (!favicon) {
                favicon = document.createElement('link');
                favicon.rel = 'icon';
                document.head.appendChild(favicon);
            }

            favicon.href = faviconUrl;

            if (tokens?.BRAND_NAME) {
                document.title = `${tokens?.BRAND_NAME} - Dashboard`;
            }
        };

        updateFavicon();
    }, [tokens, isWhiteLabel]);

    return null;
};

export default DynamicFavicon;
