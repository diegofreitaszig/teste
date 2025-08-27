import { useWhiteLabelContext } from '../contexts/whitelabel-context';

export const useWhiteLabelToken = () => {
    const { tokens, isWhiteLabel, whiteLabelSlug } = useWhiteLabelContext();

    return {
        tokens,
        isWhiteLabel,
        whiteLabelSlug
    };
};
