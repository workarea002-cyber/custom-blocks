import {
    PanelBody,
    ColorPalette,
    __experimentalText as Text,
    __experimentalVStack as VStack,
    __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import { iconColorControl } from "../../constants";

export default function IconAppearancePanel({
    iconSize,
    iconColor,
    themeColors,
    setAttributes,
}) {
    return (
        <PanelBody title="Icon Appearance" initialOpen={false}>
            <VStack direction="column">
                <UnitControl
                    label="Size"
                    value={iconSize}
                    onChange={(newValue) =>
                        setAttributes({ iconSize: newValue })
                    }
                />

                {iconColorControl.map(({ label, attribute }) => (
                    <VStack key={attribute} direction="column">
                        <Text>{label}</Text>

                        <ColorPalette
                            colors={themeColors}
                            enableAlpha
                            value={iconColor?.[attribute]}
                            disableCustomColors
                            onChange={(newColor) =>
                                setAttributes({
                                    iconColor: {
                                        ...iconColor,
                                        [attribute]: newColor,
                                    },
                                })
                            }
                        />
                    </VStack>
                ))}
            </VStack>
        </PanelBody>
    );
}