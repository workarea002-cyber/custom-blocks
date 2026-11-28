
import {
    Button,
    __experimentalText as Text,
    __experimentalVStack as VStack,
} from "@wordpress/components";

import { MediaUpload } from "@wordpress/block-editor";

import { customAccordionIconControl } from "../constants";

export default function CustomIconPicker({
    customAccordionIcons,
    setAttributes,
}) {
    return (
        <VStack className="media-lib-selector">
            <Text upperCase>Custom Icons</Text>

            {customAccordionIconControl.map(
                ({ title, attributeId, attributeUrl }) => (
                    <VStack
                        className="select-open-icon"
                        key={title}
                    >
                        <Text>{title}</Text>

                        <MediaUpload
                            title="Select Image"
                            allowedTypes={[
                                "image/jpeg",
                                "image/png",
                                "image/webp",
                                "image/svg+xml",
                            ]}
                            value={customAccordionIcons?.[attributeId]}
                            onSelect={(newImage) =>
                                setAttributes({
                                    customAccordionIcons: {
                                        ...customAccordionIcons,
                                        [attributeId]: newImage.id,
                                        [attributeUrl]: newImage.url,
                                    },
                                })
                            }
                            render={({ open }) => {
                                if (
                                    !customAccordionIcons?.[attributeId]
                                ) {
                                    return (
                                        <Button
                                            variant="primary"
                                            onClick={open}
                                            text="Select"
                                        />
                                    );
                                }

                                return (
                                    <VStack direction="column">
                                        <Button
                                            variant="tertiary"
                                            onClick={open}
                                            label="Change custom accordion icon"
                                        >
                                            <img
                                                src={
                                                    customAccordionIcons?.[
                                                    attributeUrl
                                                    ]
                                                }
                                                style={{
                                                    aspectRatio: "1/1",
                                                    objectFit: "contain",
                                                }}
                                                width={50}
                                                height={50}
                                                alt="Selected custom accordion icon"
                                            />
                                        </Button>

                                        <Button
                                            variant="secondary"
                                            text="Delete"
                                            onClick={() =>
                                                setAttributes({
                                                    customAccordionIcons: {
                                                        ...customAccordionIcons,
                                                        [attributeId]: 0,
                                                        [attributeUrl]: "",
                                                    },
                                                })
                                            }
                                        />
                                    </VStack>
                                );
                            }}
                        />
                    </VStack>
                )
            )}
        </VStack>
    );
}
