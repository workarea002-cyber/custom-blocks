
import {
    PanelBody,
    BoxControl,
    __experimentalVStack as VStack,
    __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import {
    paddingControl,
    blockGapControl,
} from "../../constants";

export default function LayoutPanel({
    attributes,
    setAttributes,
}) {
    const { borderRadius } = attributes;

    return (
        <PanelBody title="Layout" initialOpen={false}>
            <VStack direction="column" spacing={6}>
                <VStack direction="column" spacing={3}>
                    {paddingControl.map(({ label, attribute }) => (
                        <BoxControl
                            key={label}
                            label={label}
                            values={attributes[attribute]}
                            onChange={(newValues) =>
                                setAttributes({
                                    [attribute]: newValues,
                                })
                            }
                        />
                    ))}
                </VStack>

                <VStack direction="column" spacing={3}>
                    {blockGapControl.map(({ label, attribute }) => (
                        <UnitControl
                            key={label}
                            label={label}
                            value={attributes[attribute]}
                            onChange={(newValue) =>
                                setAttributes({
                                    [attribute]: newValue,
                                })
                            }
                        />
                    ))}
                </VStack>

                <BoxControl
                    label="Border Radius"
                    values={borderRadius}
                    onChange={(newValues) =>
                        setAttributes({ borderRadius: newValues })
                    }
                />
            </VStack>
        </PanelBody>
    );
}
