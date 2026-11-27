import metadata from "./block.json";

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	InnerBlocks,
	useSettings,
	useBlockProps,
	InspectorControls,
} from "@wordpress/block-editor";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

import ColorsPanel from "../components/panels/ColorsPanel";
import GeneralPanel from "../components/panels/GeneralPanel";
import SettingsPanel from "../components/panels/SettingsPanel";
import IconSelectionPanel from "../components/panels/IconSelectionPanel";
import IconAppearancePanel from "../components/panels/IconAppearancePanel";
import LayoutPanel from "../components/panels/LayoutPanel";
import TypographyPanel from "../components/panels/TypographyPanel";
/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */

export default function Edit({ attributes, setAttributes }) {
	const {
		textColor = {},
		backgroundColor = {},
		accordionGap,
		headerPadding = {},
		contentPadding = {},
		contentSpacing,
		borderRadius = {},
		customAccordionIcons,
		defaultAccordionIcons,
		iconType,
		headingTag,
		iconColor = {},
		multiple,
		fontSize = {},
		iconSize,
		headingTextAlign,
	} = attributes;

	const [themeColors = []] = useSettings("color.palette");
	const blockProps = useBlockProps({
		style: {
			// Background Color
			"--accordion-bg": backgroundColor.bgColor || "",
			"--accordion-active-bg": backgroundColor.activeBgColor || "",
			"--accordion-header-bg": backgroundColor.headerBgColor || "",
			"--accordion-content-bg": backgroundColor.contentBgColor || "",

			// Text Color
			"--accordion-header-color": textColor.headingColor || "",
			"--accordion-active-header-color": textColor.activeHeadingColor || "",
			"--accordion-content-color": textColor.contentColor || "",

			// Spacing
			"--accordion-gap": accordionGap || "24px",
			"--accordion-content-spacing": contentSpacing || "8px",

			// Padding
			"--accordion-headerPadding-top": headerPadding.top || "16px",
			"--accordion-headerPadding-right": headerPadding.right || "16px",
			"--accordion-headerPadding-bottom": headerPadding.bottom || "16px",
			"--accordion-headerPadding-left": headerPadding.left || "16px",

			"--accordion-contentPadding-top": contentPadding.top || "16px",
			"--accordion-contentPadding-right": contentPadding.right || "16px",
			"--accordion-contentPadding-bottom": contentPadding.bottom || "16px",
			"--accordion-contentPadding-left": contentPadding.left || "16px",

			// Border
			"--accordion-radius-top": borderRadius.top || "8px",
			"--accordion-radius-right": borderRadius.right || "8px",
			"--accordion-radius-bottom": borderRadius.bottom || "8px",
			"--accordion-radius-left": borderRadius.left || "8px",

			// Icon
			"--accordion-icon-size": iconSize || "24px",
			"--accordion-icon-color": iconColor.normal || "#000000",
			"--accordion-icon-active-color": iconColor.active || "",

			// Font
			"--accordion-heading-fontsize": fontSize.heading || "22px",
			"--accordion-heading-fontweight": fontSize.headingWeight || "500",
			"--accordion-heading-lineheight": fontSize.headerLineHeight || "1.2",
			"--accordion-heading-letterspacing": fontSize.headerLetterSpacing || "normal",
			"--accordion-content-fontsize": fontSize.content || "16px",
		},
		"data-multiple": multiple,
	});

	return (
		<>
			<InspectorControls group="settings">
				<GeneralPanel
					headingTag={headingTag}
					headingTextAlign={headingTextAlign}
					setAttributes={setAttributes}
				/>

				<SettingsPanel
					multiple={multiple}
					setAttributes={setAttributes}
				/>
			</InspectorControls>

			<InspectorControls group="styles">
				<ColorsPanel
					backgroundColor={backgroundColor}
					textColor={textColor}
					themeColors={themeColors}
					setAttributes={setAttributes}
				/>

				<IconSelectionPanel
					iconType={iconType}
					customAccordionIcons={customAccordionIcons}
					defaultAccordionIcons={defaultAccordionIcons}
					setAttributes={setAttributes}
				/>

				<IconAppearancePanel
					iconColor={iconColor}
					iconSize={iconSize}
					themeColors={themeColors}
					setAttributes={setAttributes}
				/>

				<LayoutPanel
					attributes={attributes}
					setAttributes={setAttributes}
				/>

				<TypographyPanel
					fontSize={fontSize}
					setAttributes={setAttributes}
				/>
			</InspectorControls>

			<div {...blockProps}>
				<InnerBlocks
					allowedBlocks={metadata.allowedBlocks}
					template={[["custom-blocks/accordion-item"]]}
					orientation="vertical"
					renderAppender={InnerBlocks.ButtonBlockAppender}
				/>
			</div>
		</>
	);
}
