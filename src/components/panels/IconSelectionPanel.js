import { useState } from "react";

import {
    Flex,
    Button,
    Popover,
    PanelBody,
    RadioControl,
    __experimentalText as Text,
    __experimentalVStack as VStack,
} from "@wordpress/components";

import { MediaUpload } from "@wordpress/block-editor";

import {
    Icons,
    customAccordionIconControl,
    defaultAccordionIconControl,
} from "../../constants";

export default function IconSelectionPanel({
    iconType,
    customAccordionIcons,
    defaultAccordionIcons,
    setAttributes,
}) {
    const [visibleControl, setVisibleControl] = useState(null);

    const toggleVisible = (label) => {
        setVisibleControl((prev) => (prev === label ? null : label));
    };

    return (
        <PanelBody title="Icon Selection" initialOpen={false}>
            <VStack direction="column" spacing={3}>
                <RadioControl
                    label="Icon Type"
                    selected={iconType}
                    onChange={(value) => setAttributes({ iconType: value })}
                    options={[
                        { label: "Custom Icons", value: "custom" },
                        { label: "Default Icons", value: "default" },
                    ]}
                />
                {iconType === "custom" ? (
                    <VStack className="media-lib-selector">
                        <Text upperCase>Custom Icons</Text>
                        {customAccordionIconControl.map(
                            ({ title, attributeId, attributeUrl }) => (
                                <VStack className="select-open-icon" key={title}>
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
                                            if (customAccordionIcons?.[attributeId] === 0) {
                                                return (
                                                    <Button
                                                        className="components-button is-primary"
                                                        onClick={open}
                                                        text="Select"
                                                    />
                                                );
                                            } else {
                                                return (
                                                    <VStack direction="column">
                                                        <Button
                                                            variant="tertiary"
                                                            onClick={open}
                                                            label="Change custom accordion icon"
                                                        >
                                                            <img
                                                                src={customAccordionIcons?.[attributeUrl]}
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
                                                            className="components-button is-secondary"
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
                                            }
                                        }}
                                    />
                                </VStack>
                            ),
                        )}
                    </VStack>
                ) : (
                    <VStack className="icons-selector" direction="column">
                        <Text upperCase>Default Icons</Text>
                        <VStack direction="column">
                            {defaultAccordionIconControl.map(({ title, attributeId }) => (
                                <Button
                                    key={title + attributeId}
                                    variant="secondary"
                                    onClick={() => toggleVisible(title)}
                                >
                                    <VStack direction="row">
                                        <span
                                            className="selected-icon"
                                            dangerouslySetInnerHTML={{
                                                __html: Icons.find(
                                                    (i) =>
                                                        i.id === defaultAccordionIcons?.[attributeId],
                                                )?.svg,
                                            }}
                                        />
                                        <Text>{title}</Text>
                                    </VStack>
                                    {visibleControl === title && (
                                        <Popover
                                            className="accordion-icon-popover" placement="left-end" offset={20}>
                                            <Flex direction="row" wrap={true} gap="2">
                                                {Icons.map(({ id, label, svg }) => (
                                                    <Button
                                                        key={id}
                                                        className={`components-button is-${defaultAccordionIcons?.[attributeId] === id
                                                            ? "primary"
                                                            : "secondary"
                                                            }`}
                                                        title={label}
                                                        onClick={() =>
                                                            setAttributes({
                                                                defaultAccordionIcons: {
                                                                    ...defaultAccordionIcons,
                                                                    [attributeId]: id,
                                                                },
                                                            })
                                                        }
                                                    >
                                                        <span
                                                            className="span-svg"
                                                            dangerouslySetInnerHTML={{ __html: svg }}
                                                        />
                                                    </Button>
                                                ))}
                                            </Flex>
                                        </Popover>
                                    )}
                                </Button>
                            ))}
                        </VStack>
                    </VStack>
                )}
            </VStack>
        </PanelBody>
    )
}