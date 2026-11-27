
import {
    PanelBody,
    ToggleControl,
} from "@wordpress/components";

export default function SettingsPanel({
    multiple,
    setAttributes,
}) {
    return (
        <PanelBody title="Settings" initialOpen={false}>
            <ToggleControl
                label="Multi Open Accordion"
                checked={multiple}
                onChange={(newValue) =>
                    setAttributes({ multiple: newValue })
                }
            />
        </PanelBody>
    );
}
