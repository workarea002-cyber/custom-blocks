import {
    Button,
    Popover,
    PanelBody,
    ColorPalette,
    ColorIndicator,
    __experimentalText as Text,
    __experimentalVStack as VStack,
} from "@wordpress/components";

import {
    bgColorControl,
    textColorControl,
} from "../../constants";
import { useState } from "react";

export default function ColorsPanel({
    backgroundColor,
    textColor,
    themeColors,
    setAttributes,
}) {
    const [visibleControl, setVisibleControl] = useState(null);

    const toggleVisible = (label) => {
        setVisibleControl((prev) => (prev === label ? null : label));
    };

    const renderColorControls = (title, controls, values, attributeName) => (
        <VStack direction="column">
            <Text>{title}</Text>

            {controls.map(({ label, attribute }) => (
                <Button
                    key={attribute}
                    variant="secondary"
                    onClick={() => toggleVisible(label)}
                >
                    <VStack direction="row">
                        <ColorIndicator colorValue={values?.[attribute]} />
                        <Text>{label}</Text>
                    </VStack>

                    {visibleControl === label && (
                        <Popover placement="left-end" offset={20}>
                            <VStack direction="column">
                                <Text>Theme Colors</Text>
                                <ColorPalette
                                    colors={themeColors}
                                    enableAlpha
                                    value={values?.[attribute]}
                                    disableCustomColors
                                    onChange={(newColor) =>
                                        setAttributes({
                                            [attributeName]: {
                                                ...values,
                                                [attribute]: newColor,
                                            },
                                        })
                                    }
                                />
                            </VStack>
                        </Popover>
                    )}
                </Button>
            ))}
        </VStack>
    );
    return (
        <PanelBody title="Colors" initialOpen={false}>
            {renderColorControls(
                "Background Color",
                bgColorControl,
                backgroundColor,
                "backgroundColor"
            )}

            {renderColorControls(
                "Text Color",
                textColorControl,
                textColor,
                "textColor"
            )}
        </PanelBody>
    )
}
