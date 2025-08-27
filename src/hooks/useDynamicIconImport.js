import { useEffect, useState } from "react";
import { useWhiteLabelToken } from "./useWhiteLabelToken";

export function useDynamicIconImport({ name, path = "svg", extension = "svg" }) {
    const [Icon, setIcon] = useState();
    const { tokens } = useWhiteLabelToken();
    
    console.log("name",path)
    useEffect(() => {
        const loadIcon = async () => {
            try {
                const importedIcon = await import(`../assets/${path}/${tokens?.WHITELABEL_SLUG}/${name}.${extension}`);

                console.log(importedIcon.default);
                setIcon(importedIcon.default);
            } catch (error) {
                console.error("Erro ao carregar o ícone:", error);
            }
        };

        if (tokens?.WHITELABEL_SLUG) loadIcon();
    }, [extension, name, path, tokens]);

    return { Icon };
}
