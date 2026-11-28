
import { useState } from "react";

import {
    Button,
    Flex,
    Popover,
    __experimentalText as Text,
    __experimentalVStack as VStack,
} from "@wordpress/components";

import {
    Icons,
    getAccordionIcon,
    defaultAccordionIconControl,
} from "../constants";

function IconPickerItem({
    title,
    attributeId,
    defaultAccordionIcons,
    setAttributes,
}) {
    const [isOpen, setIsOpen] = useState(false);

    const selectedIcon = defaultAccordionIcons?.[attributeId];

    return (
        <VStack className="default-icon-picker">
            <Button
                variant="secondary"
                onClick={() => setIsOpen((previous) => !previous)}
            >
                <VStack direction="row">
                    <span
                        className="selected-icon"
                        dangerouslySetInnerHTML={{
                            __html: getAccordionIcon(selectedIcon),
                        }}
                    />
                    <Text>{title}</Text>
                </VStack>
            </Button>

            {isOpen && (
                <Popover
                    className="accordion-icon-popover"
                    placement="left-end"
                    offset={20}
                    onClose={() => setIsOpen(false)}
                >
                    <Flex direction="row" wrap gap="2">
                        {Icons.map(({ id, label, svg }) => (
                            <Button
                                key={id}
                                variant={
                                    selectedIcon === id
                                        ? "primary"
                                        : "secondary"
                                }
                                title={label}
                                onClick={() => {
                                    setAttributes({
                                        defaultAccordionIcons: {
                                            ...defaultAccordionIcons,
                                            [attributeId]: id,
                                        },
                                    });
                                    setIsOpen(false);
                                }}
                            >
                                <span
                                    className="span-svg"
                                    dangerouslySetInnerHTML={{
                                        __html: svg,
                                    }}
                                />
                            </Button>
                        ))}
                    </Flex>
                </Popover>
            )}
        </VStack>
    );
}

export default function DefaultIconPicker({
    defaultAccordionIcons,
    setAttributes,
}) {
    return (
        <VStack className="icons-selector" direction="column">
            <Text upperCase>Default Icons</Text>

            {defaultAccordionIconControl.map(
                ({ title, attributeId }) => (
                    <IconPickerItem
                        key={attributeId}
                        title={title}
                        attributeId={attributeId}
                        defaultAccordionIcons={defaultAccordionIcons}
                        setAttributes={setAttributes}
                    />
                )
            )}
        </VStack>
    );
}
