import {
    PanelBody,
    RadioControl,
    __experimentalVStack as VStack,
} from "@wordpress/components";

import DefaultIconPicker from "../DefaultIconPicker";
import CustomIconPicker from "../CustomIconPicker";

export default function IconSelectionPanel({
    iconType,
    customAccordionIcons,
    defaultAccordionIcons,
    setAttributes,
}) {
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
                    <CustomIconPicker
                        customAccordionIcons={customAccordionIcons}
                        setAttributes={setAttributes}
                    />
                ) : (
                    <DefaultIconPicker
                        defaultAccordionIcons={defaultAccordionIcons}
                        setAttributes={setAttributes}
                    />
                )}
            </VStack>
        </PanelBody>
    )
}