
import {
    AlignmentControl,
} from "@wordpress/block-editor";

import {
    PanelBody,
    SelectControl,
    __experimentalVStack as VStack,
} from "@wordpress/components";

export default function GeneralPanel({
    headingTag,
    headingTextAlign,
    setAttributes,
}) {
    return (
        <PanelBody title="General" initialOpen={true}>
            <SelectControl
                label="Heading Tag"
                value={headingTag}
                options={[
                    { label: "H1", value: "h1" },
                    { label: "H2", value: "h2" },
                    { label: "H3", value: "h3" },
                    { label: "H4", value: "h4" },
                    { label: "H5", value: "h5" },
                    { label: "H6", value: "h6" },
                ]}
                onChange={(newTag) =>
                    setAttributes({ headingTag: newTag })
                }
            />

            <VStack direction="column">
                <span className="components-base-control__label">
                    Heading Alignment
                </span>

                <AlignmentControl
                    value={headingTextAlign || "left"}
                    onChange={(newAlignment) =>
                        setAttributes({
                            headingTextAlign: newAlignment,
                        })
                    }
                />
            </VStack>
        </PanelBody>
    );
}
