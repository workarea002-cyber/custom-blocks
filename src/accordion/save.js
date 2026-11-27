/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save({ attributes }) {
	const {
		textColor = {},
		backgroundColor = {},
		accordionGap,
		headerPadding = {},
		contentPadding = {},
		contentSpacing,
		borderRadius = {},
		iconColor = {},
		multiple,
		fontSize = {},
		iconSize,
	} = attributes;

	const blockProps = useBlockProps.save({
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
		<div {...blockProps}>
			<InnerBlocks.Content />
		</div>
	);
}
