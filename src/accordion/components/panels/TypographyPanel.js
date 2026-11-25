
import {
    PanelBody,
    FontSizePicker,
    SelectControl,
    TextControl,
    __experimentalText as Text,
    __experimentalVStack as VStack,
} from "@wordpress/components";

export default function TypographyPanel({
    fontSize,
    setAttributes,
}) {
    const updateFontSize = (key, value) => {
        setAttributes({
            fontSize: {
                ...fontSize,
                [key]: value,
            },
        });
    };

    return (
        <PanelBody title="Typography" initialOpen={false}>
            <VStack spacing={6} direction="column">
                <VStack direction="column" spacing={3}>
                    <Text>Heading Styles</Text>

                    <FontSizePicker
                        value={fontSize.heading}
                        onChange={(newSize) =>
                            updateFontSize("heading", newSize)
                        }
                        withSlider
                    />

                    <SelectControl
                        label="Font Weight"
                        value={fontSize.headingWeight}
                        options={[
                            { label: "Default", value: "" },
                            { label: "100 (Thin)", value: "100" },
                            { label: "200 (ExtraLight)", value: "200" },
                            { label: "300 (Light)", value: "300" },
                            { label: "400 (Normal)", value: "400" },
                            { label: "500 (Medium)", value: "500" },
                            { label: "600 (SemiBold)", value: "600" },
                            { label: "700 (Bold)", value: "700" },
                            { label: "800 (ExtraBold)", value: "800" },
                            { label: "900 (Black)", value: "900" },
                        ]}
                        onChange={(value) =>
                            updateFontSize("headingWeight", value)
                        }
                    />

                    <VStack>
                        <TextControl
                            label="Line Height"
                            onChange={(value) =>
                                updateFontSize("headerLineHeight", value)
                            }
                            placeholder="1.2 (default)"
                            value={fontSize.headerLineHeight}
                        />

                        <Text variant="muted">
                            Enter a line-height value (unitless like 1.5 or
                            with units like 20px, 1rem, 1.2em).
                        </Text>
                    </VStack>

                    <VStack>
                        <TextControl
                            label="Letter Spacing"
                            onChange={(value) =>
                                updateFontSize("headerLetterSpacing", value)
                            }
                            placeholder="normal (default)"
                            value={fontSize.headerLetterSpacing}
                        />

                        <Text variant="muted">
                            Enter a value with units (e.g., 16px, 1rem, 1em).
                        </Text>
                    </VStack>
                </VStack>

                <VStack direction="column">
                    <Text>Content Styles</Text>

                    <FontSizePicker
                        value={fontSize.content}
                        onChange={(newSize) =>
                            updateFontSize("content", newSize)
                        }
                        withSlider
                    />
                </VStack>
            </VStack>
        </PanelBody>
    );
}
