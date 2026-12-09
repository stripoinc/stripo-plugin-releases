var _BaseValidatedClass$1 = class _BaseValidatedClass {
  /**
   * Validates that all required methods are properly implemented in the subclass.
   * @param requiredMethods - Array of method names that must be implemented
   * @param classRef - Reference to the class constructor for validation caching
   */
  constructor(requiredMethods, classRef) {
    if (classRef !== _BaseValidatedClass) {
      if (!_BaseValidatedClass.validatedClasses.has(classRef)) {
        this.validateImplementation(requiredMethods, classRef);
      }
      const errors = _BaseValidatedClass.validationErrors.get(classRef);
      if (errors && errors.length > 0) {
        throw new Error(
          `${classRef.name} has validation errors:
${errors.map((e) => `  - ${e}`).join("\n")}`
        );
      }
    }
  }
  /**
   * Validates that all required methods are properly implemented in the subclass.
   * This validation runs only once per class type and results are cached.
   */
  validateImplementation(requiredMethods, classRef) {
    const errors = [];
    const className = classRef.name;
    const proto = Object.getPrototypeOf(this);
    requiredMethods.forEach((methodName) => {
      const method = this[methodName];
      if (typeof method !== "function") {
        errors.push(`Method ${methodName}() is not defined`);
        return;
      }
      if (proto[methodName] === classRef.prototype[methodName]) {
        errors.push(`Method ${methodName}() must be implemented (currently using base class error-throwing implementation)`);
      }
    });
    _BaseValidatedClass.validatedClasses.add(classRef);
    if (errors.length > 0) {
      _BaseValidatedClass.validationErrors.set(classRef, errors);
      console.error(`[${className} Validation] ${className} validation failed:`, errors);
    } else {
      if (typeof process !== "undefined" && process.env?.NODE_ENV === "development") {
        console.log(`[${className} Validation] ✅ ${className} validated successfully`);
      }
    }
  }
  /**
   * Lifecycle method for cleaning up resources (e.g., removing DOM artifacts from document.body).
   * Override this method in subclasses to implement custom cleanup logic.
   * Called when the editor is reinitialized or the extension is uninstalled.
   */
  destroy() {
  }
};
_BaseValidatedClass$1.validatedClasses = /* @__PURE__ */ new Set();
_BaseValidatedClass$1.validationErrors = /* @__PURE__ */ new Map();
var BaseValidatedClass$1 = _BaseValidatedClass$1;
var BlockCompositionType = /* @__PURE__ */ ((BlockCompositionType2) => {
  BlockCompositionType2["BLOCK"] = "BLOCK";
  BlockCompositionType2["CONTAINER"] = "CONTAINER";
  BlockCompositionType2["STRUCTURE"] = "STRUCTURE";
  BlockCompositionType2["STRIPE"] = "STRIPE";
  return BlockCompositionType2;
})(BlockCompositionType || {});
var _Block$1 = class _Block extends BaseValidatedClass$1 {
  constructor() {
    super(_Block.REQUIRED_METHODS, _Block);
  }
  /**
   * Determines if the block should be available for use in the editor.
   * Override to provide custom logic based on editor state or configuration.
   * @returns True if the block is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Determines if the block can be saved as a reusable module by the user.
   * @returns True if the block can be saved as a module, false otherwise. Defaults to false.
   */
  canBeSavedAsModule() {
    return false;
  }
  /**
   * Specifies the context actions available for this block.
   * If not overridden, the editor might use a default set of actions.
   * Use IDs from {@link ContextActionType} or custom action IDs.
   * @returns An array of context action IDs, or undefined to use defaults (if any).
   */
  getContextActionsIds() {
    return void 0;
  }
  /**
   * Provides a custom renderer class for this block, allowing for specialized rendering logic.
   * @returns A constructor for a class extending {@link BlockRenderer}, or undefined to use the default renderer.
   */
  getCustomRenderer() {
    return void 0;
  }
  /**
   * Gets a unique CSS class name specifically for this block type.
   * Used for targeting styles.
   * @returns A unique CSS class name. Defaults to `esd-{blockId}`.
   */
  getUniqueBlockClassname() {
    return `esd-${this.getId()}`;
  }
  /**
   * Lifecycle hook called when the editor document is initialized.
   * Useful for performing initial setup or modifications on existing block instances in the template.
   */
  onDocumentInit() {
  }
  /**
   * Lifecycle hook called when an instance of this block is selected in the editor.
   * @param node - The immutable HTML node representing the selected block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onSelect(node) {
  }
  /**
   * Lifecycle hook called when an instance of this block is copied.
   * @param modifier - The HTML node modifier to apply changes to the copied block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onCopy(modifier) {
  }
  /**
   * Lifecycle hook called when an instance of this block is deleted.
   * @param node - The immutable HTML node representing the block instance being deleted.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDelete(node) {
  }
  /**
   * Lifecycle hook called after a new instance of this block is created and added to the document (e.g., via drag-and-drop).
   * @param node - The immutable HTML node representing the newly created block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onCreated(node) {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   * @param node - The immutable HTML node representing current node instance
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDocumentChanged(node) {
  }
  /**
   * @description Determines if block is atomic or composite.
   * {@link BlockCompositionType.BLOCK} - atomic block which can be inserted inside other container and cannot hold other objects
   * {@link BlockCompositionType.STRUCTURE} - composite block which can serve as a container for another atomic block
   * @returns The type of the block. Defaults to {@link BlockCompositionType.BLOCK}.
   */
  getBlockCompositionType() {
    return "BLOCK";
  }
  /**
   * @description Determines if block should be included in empty container quick insert actions list.
   * @returns True to show a quick-add icon for this block in empty containers, false otherwise. Defaults to false.
   */
  shouldDisplayQuickAddIcon() {
    return false;
  }
  /**
   * Determines if the block should be shown in the blocks panel.
   * Override to hide the block from the blocks panel while keeping it available elsewhere.
   * @returns True if the block should appear in the blocks panel. Defaults to true.
   */
  shouldDisplayInBlocksPanel() {
    return true;
  }
  /**
   * @description Determines if nested blocks selection allowed in extension of type {@link BlockCompositionType.STRUCTURE}
   */
  allowInnerBlocksSelection() {
    return true;
  }
  /**
   * @description Determines if nested blocks drag and drop allowed in extension of type {@link BlockCompositionType.STRUCTURE}
   */
  allowInnerBlocksDND() {
    return true;
  }
  /**
   * Determines whether standard image blocks nested anywhere inside this extension block
   * expose the on-canvas resize control.
   * @returns True to allow nested image resize. Defaults to true.
   */
  isNestedImageResizeEnabled() {
    return true;
  }
  allowInteractWithAMPWhenSelected() {
    return true;
  }
  /**
   * Gets the unique identifier for this block type.
   * This ID is used for registration and referencing the block.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the initial structure of this block.
   * This template will be used when the block is dragged into the editor.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Gets a CSS template string that contains the custom styles that apply to the block.
   * This CSS will be used when a block is dragged into the editor and removed when the last block is deleted.
   * @returns An CSS string.
   */
  getTemplateStyles() {
    return "";
  }
  /**
   * Gets the URL or path to the icon representing this block in the editor's block panel.
   * @returns A string representing the icon source (e.g., URL, data URI).
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the block shown to the user in the block panel.
   * Use `this.api.translate()` for localization.
   * @returns The localized block name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Retrieves the name of block in the block panel.
   * Can contain html markup
   * If not implemented by the subclass, getName() function will be used to display name in the block panel
   *
   * @return {string} The name of the block panel.
   */
  getSettingsPanelTitleHtml() {
    return "";
  }
  /**
   * Gets a short description of the block shown to the user, often as a tooltip in the block panel.
   * Use `this.api.translate()` for localization.
   * @returns The localized description string.
   */
  getDescription() {
    throw new Error("Method getDescription() must be implemented by the subclass");
  }
};
_Block$1.REQUIRED_METHODS = ["getId", "getTemplate", "getIcon", "getName", "getDescription"];
var Block$1 = _Block$1;
var _BlockRenderer$1 = class _BlockRenderer extends BaseValidatedClass$1 {
  constructor() {
    super(_BlockRenderer.REQUIRED_METHODS, _BlockRenderer);
  }
  /**
   * @deprecated - use {@link getPreviewInnerHtml} instead
   */
  getPreviewHtml(_node) {
    return void 0;
  }
  /**
   * @description returns custom content to be displayed inside the {@link Block} root TD element
   */
  getPreviewInnerHtml(_node) {
    throw new Error("Method getPreviewInnerHtml() must be implemented by the subclass");
  }
};
_BlockRenderer$1.REQUIRED_METHODS = ["getPreviewInnerHtml"];
var BlockRenderer = _BlockRenderer$1;
var BlocksPanel$1 = class BlocksPanel {
  /**
   * Generates HTML representation for a block item
   * @param block - The block item to generate HTML for
   * @returns HTML string representation of the block or undefined if default representation should be used
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getBlockItemHtml(block) {
    return void 0;
  }
  /**
   * Determines whether a hint should be displayed for the block
   * @param block - The block item to check hint visibility for
   * @returns True if the hint should be visible, false otherwise
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isBlockHintVisible(block) {
    return true;
  }
  /**
   * Determines whether a draggable handle should be displayed in modules panel
   * @returns True if the block panel should be reorderable
   */
  isPanelPlacementChangeEnabled() {
    return true;
  }
  /**
   * Gets the hint text for a block
   * @param block - The block item to get hint for
   * @returns The hint text for the block or undefined if default hint should be used
   */
  getBlockHint(block) {
    return {
      title: block.title,
      description: block.description
    };
  }
  /**
   * Generates HTML representation for the blocks panel header
   * @returns HTML string representation of the blocks panel header or undefined if header should not be shown
   */
  getBlocksPanelHeaderHtml() {
    return void 0;
  }
  /**
   * Generates HTML representation for the modules panel in collapsed state
   * @returns HTML string representation of the collapsed modules panel or undefined if default representation should be used
   */
  getModulesPanelCollapsedHtml() {
    return void 0;
  }
  /**
   * Determines whether a hint should be displayed for the collapsed modules panel
   * @returns True if the hint should be visible, false otherwise
   */
  isModulesPanelCollapsedHintVisible() {
    return true;
  }
  /**
   * Gets the custom delay for showing hints
   * @returns The delay in milliseconds or undefined to use the default delay
   */
  getHintDelay() {
    return void 0;
  }
  /**
   * Gets the hint text for a modules panel block
   * @returns The hint text for the modules panel or undefined if default hint should be used
   */
  getModulesPanelHint() {
    return void 0;
  }
  /**
   * Gets the icon name for the modules tab
   * @returns The icon name for the modules tab or undefined if default icon or text should be used
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getModulesTabIconName(modulesTab) {
    return void 0;
  }
};
var _ContextAction$1 = class _ContextAction extends BaseValidatedClass$1 {
  constructor() {
    super(_ContextAction.REQUIRED_METHODS, _ContextAction);
  }
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  getLabel() {
    throw new Error("Method getLabel() must be implemented by the subclass");
  }
  onClick(_node) {
    throw new Error("Method onClick() must be implemented by the subclass");
  }
};
_ContextAction$1.REQUIRED_METHODS = ["getId", "getIcon", "getLabel", "onClick"];
var ContextAction = _ContextAction$1;
var ADD_CUSTOM_FONT_OPTION = "ADD_CUSTOM_FONT_OPTION";
var containerAttributes = {
  widthPercent: "width-percent"
};
var emptyContainerAttributes = {
  ...containerAttributes,
  blocks: "blocks"
};
var imageAttributes = {
  src: "src",
  alt: "alt",
  href: "href",
  width: "width",
  height: "height"
};
var buttonAttributes = {
  href: "href"
};
var BlockAttr = {
  EMPTY_CONTAINER: emptyContainerAttributes,
  CONTAINER: containerAttributes,
  BLOCK_IMAGE: imageAttributes,
  BLOCK_BUTTON: buttonAttributes
};
var ESD_BLOCK_BUTTON$2 = "esd-block-button";
var ESD_BLOCK_TEXT$2 = "esd-block-text";
var ESD_BLOCK_IMAGE$2 = "esd-block-image";
var ESD_BLOCK_STRUCTURE$2 = "esd-structure";
var ESD_BLOCK_VIDEO$2 = "esd-block-video";
var ESD_BLOCK_SOCIAL$2 = "esd-block-social";
var ESD_BLOCK_BANNER$2 = "esd-block-banner";
var ESD_BLOCK_TIMER$2 = "esd-block-timer";
var ESD_BLOCK_MENU$2 = "esd-block-menu";
var ESD_BLOCK_HTML$2 = "esd-block-html";
var ESD_BLOCK_SPACER$2 = "esd-block-spacer";
var ESD_BLOCK_CONTAINER$2 = "esd-container-frame";
var ESD_BLOCK_STRIPE$2 = "esd-stripe";
var ESD_BLOCK_FORM$2 = "esd-amp-form";
var BlockSelector$2 = ((BlockSelector2) => {
  BlockSelector2["BUTTON"] = `.${ESD_BLOCK_BUTTON$2}`;
  BlockSelector2["TEXT"] = `.${ESD_BLOCK_TEXT$2}`;
  BlockSelector2["IMAGE"] = `.${ESD_BLOCK_IMAGE$2}`;
  BlockSelector2["STRUCTURE"] = `.${ESD_BLOCK_STRUCTURE$2}`;
  BlockSelector2["VIDEO"] = `.${ESD_BLOCK_VIDEO$2}`;
  BlockSelector2["SOCIAL"] = `.${ESD_BLOCK_SOCIAL$2}`;
  BlockSelector2["BANNER"] = `.${ESD_BLOCK_BANNER$2}`;
  BlockSelector2["TIMER"] = `.${ESD_BLOCK_TIMER$2}`;
  BlockSelector2["MENU"] = `.${ESD_BLOCK_MENU$2}`;
  BlockSelector2["HTML"] = `.${ESD_BLOCK_HTML$2}`;
  BlockSelector2["SPACER"] = `.${ESD_BLOCK_SPACER$2}`;
  BlockSelector2["CONTAINER"] = `.${ESD_BLOCK_CONTAINER$2}`;
  BlockSelector2["STRIPE"] = `.${ESD_BLOCK_STRIPE$2}`;
  BlockSelector2["FORM"] = `.${ESD_BLOCK_FORM$2}`;
  return BlockSelector2;
})(BlockSelector$2 || {});
var BlockType = /* @__PURE__ */ ((BlockType2) => {
  BlockType2["BLOCK_IMAGE"] = "BLOCK_IMAGE";
  BlockType2["BLOCK_TEXT"] = "BLOCK_TEXT";
  BlockType2["BLOCK_BUTTON"] = "BLOCK_BUTTON";
  BlockType2["BLOCK_SPACER"] = "BLOCK_SPACER";
  BlockType2["BLOCK_VIDEO"] = "BLOCK_VIDEO";
  BlockType2["BLOCK_SOCIAL"] = "BLOCK_SOCIAL";
  BlockType2["BLOCK_BANNER"] = "BLOCK_BANNER";
  BlockType2["BLOCK_TIMER"] = "BLOCK_TIMER";
  BlockType2["BLOCK_MENU"] = "BLOCK_MENU";
  BlockType2["BLOCK_MENU_ITEM"] = "BLOCK_MENU_ITEM";
  BlockType2["BLOCK_HTML"] = "BLOCK_HTML";
  BlockType2["BLOCK_AMP_CAROUSEL"] = "BLOCK_AMP_CAROUSEL";
  BlockType2["BLOCK_AMP_ACCORDION"] = "BLOCK_AMP_ACCORDION";
  BlockType2["BLOCK_AMP_FORM"] = "BLOCK_AMP_FORM";
  BlockType2["CONTAINER"] = "CONTAINER";
  BlockType2["FORM_CONTAINER"] = "FORM_CONTAINER";
  BlockType2["STRUCTURE"] = "STRUCTURE";
  BlockType2["STRIPE"] = "STRIPE";
  BlockType2["EMPTY_CONTAINER"] = "EMPTY_CONTAINER";
  BlockType2["CUSTOM_BLOCK_LINK"] = "CUSTOM_BLOCK_LINK";
  BlockType2["CUSTOM_BLOCK_IMAGE"] = "CUSTOM_BLOCK_IMAGE";
  BlockType2["CUSTOM_BLOCK_TEXT"] = "CUSTOM_BLOCK_TEXT";
  return BlockType2;
})(BlockType || {});
var GeneralControls = /* @__PURE__ */ ((GeneralControls2) => {
  GeneralControls2["ANCHOR_LINK_CONTAINER"] = "anchorLinkFormContainer";
  GeneralControls2["APPLY_CONDITION"] = "applyCondition";
  GeneralControls2["APPLY_CONDITION_SWITCHER"] = "applyConditionSwitcher";
  GeneralControls2["BACKGROUND_COLOR"] = "backgroundColor";
  GeneralControls2["BACKGROUND_IMAGE"] = "generalImageContainer";
  GeneralControls2["TEXT_COLOR"] = "textColor";
  GeneralControls2["TEXT_STYLE"] = "textStyle";
  GeneralControls2["TEXT_SIZE"] = "textSize";
  GeneralControls2["TEXT_LINE_SPACING"] = "textLineSpacing";
  GeneralControls2["TEXT_ALIGN"] = "textAlign";
  GeneralControls2["FIXED_HEIGHT_SWITCHER"] = "fixedHeightSwitcherForm";
  GeneralControls2["HIDDEN_NODE"] = "hiddenNode";
  GeneralControls2["SMART_BLOCK"] = "smartBlock";
  GeneralControls2["SYNCHRONIZED_MODULE"] = "synchronizedModuleForm";
  GeneralControls2["FONT_FAMILY"] = "generalFontFamilyForm";
  GeneralControls2["BLOCK_INTERNAL_INDENTS"] = "generalBlockInternalIndents";
  GeneralControls2["STRUCTURE_INTERNAL_INDENTS"] = "generalStructureInternalIndents";
  return GeneralControls2;
})(GeneralControls || {});
var ButtonControls = /* @__PURE__ */ ((ButtonControls2) => {
  ButtonControls2["ADJUST_TO_WIDTH"] = "adjustToWidth";
  ButtonControls2["ALIGNMENT"] = "buttonAlignment";
  ButtonControls2["BORDER"] = "buttonBorder";
  ButtonControls2["BORDER_RADIUS"] = "buttonBorderRadius";
  ButtonControls2["COLOR"] = "buttonColor";
  ButtonControls2["BUTTON_BLOCK_BACKGROUND_COLOR"] = "buttonBlockBackgroundColor";
  ButtonControls2["EXTERNAL_INDENTS"] = "buttonExternalIndents";
  ButtonControls2["FIXED_HEIGHT"] = "buttonFixedHeightForm";
  ButtonControls2["FONT_COLOR"] = "buttonFontColor";
  ButtonControls2["FONT_FAMILY"] = "buttonFontFamily";
  ButtonControls2["FONT_SIZE"] = "buttonFontSize";
  ButtonControls2["FONT_WEIGHT"] = "buttonFontWeight";
  ButtonControls2["ICON"] = "buttonIconContainer";
  ButtonControls2["ICON_ALIGN"] = "buttonIconAlign";
  ButtonControls2["ICON_INDENT"] = "buttonIconIndent";
  ButtonControls2["ICON_WIDTH"] = "buttonIconWidth";
  ButtonControls2["IMAGE"] = "buttonImageForm";
  ButtonControls2["INTERNAL_INDENTS"] = "buttonInternalIndents";
  ButtonControls2["LINK"] = "buttonLink";
  ButtonControls2["MIME_TYPE"] = "buttonMimeTypeForm";
  ButtonControls2["SWITCHER_HOVERED_STYLES"] = "buttonSwitcherHoveredStylesForm";
  ButtonControls2["TEXT"] = "buttonText";
  ButtonControls2["TEXT_STYLE_AND_COLOR"] = "buttonTextStyleAndColorForm";
  ButtonControls2["HOVERED_BORDER_COLOR"] = "hoveredStyleBorderButtonForm";
  ButtonControls2["HOVERED_COLOR"] = "hoveredButtonColorForm";
  ButtonControls2["HOVERED_TEXT_COLOR"] = "hoveredButtonTextColorForm";
  return ButtonControls2;
})(ButtonControls || {});
var TextControls = /* @__PURE__ */ ((TextControls2) => {
  TextControls2["HIDDEN_NODE"] = "hiddenNodeText";
  TextControls2["PARAGRAPH_STYLE"] = "paragraphStyleForm";
  TextControls2["ALIGN"] = "textAlignmentForm";
  TextControls2["ANCHOR_CONTAINER"] = "textAnchorForm";
  TextControls2["FONT_BACKGROUND_COLOR"] = "textBlockFontBackgroundColor";
  TextControls2["TEXT_BLOCK_BACKGROUND_COLOR"] = "textBlockBackgroundColor";
  TextControls2["FONT_COLOR"] = "textBlockFontColor";
  TextControls2["TEXT_BLOCK_FONT_FAMILY"] = "textBlockFontFamily";
  TextControls2["FONT_FAMILY"] = "textFontFamily";
  TextControls2["FONT_SIZE"] = "textBlockFontSize";
  TextControls2["FONT_WEIGHT"] = "textBlockFontWeight";
  TextControls2["DIRECTION"] = "textBlockDirectionForm";
  TextControls2["INSERT_FORM"] = "textBlockInsertForm";
  TextControls2["LETTER_SPACING"] = "textBlockLetterSpacing";
  TextControls2["LINK_DATA"] = "textBlockLinkDataForm";
  TextControls2["FORMAT"] = "textBlockTextFormatForm";
  TextControls2["FIXED_HEIGHT"] = "textFixedHeightForm";
  TextControls2["INTERNAL_INDENTS"] = "textInternalIndents";
  TextControls2["LINE_HEIGHT"] = "textLineHeightForm";
  TextControls2["MIME_TYPE"] = "textMimeTypeForm";
  TextControls2["NO_LINE_WRAPS"] = "textNoLineWrapsForm";
  return TextControls2;
})(TextControls || {});
var SpacerControls = /* @__PURE__ */ ((SpacerControls2) => {
  SpacerControls2["ALIGNMENT"] = "spacerAlignment";
  SpacerControls2["BORDER"] = "spacerBorder";
  SpacerControls2["EXTERNAL_INDENTS"] = "spacerExternalIndents";
  SpacerControls2["MIME_TYPE"] = "spacerMimeTypeForm";
  SpacerControls2["MODE"] = "spacerMode";
  SpacerControls2["SIZE"] = "spacerSize";
  SpacerControls2["BACKGROUND_COLOR"] = "spacerBackgroundColor";
  SpacerControls2["BACKGROUND_COLOR_LINE"] = "spacerBackgroundColorLine";
  return SpacerControls2;
})(SpacerControls || {});
var ImageControls = /* @__PURE__ */ ((ImageControls2) => {
  ImageControls2["ALT_TEXT"] = "altText";
  ImageControls2["LINK"] = "blockLink";
  ImageControls2["ALIGNMENT"] = "imageAlignment";
  ImageControls2["ANCHOR_LINK_CONTAINER"] = "imageAnchorLinkContainerForm";
  ImageControls2["BORDER_RADIUS"] = "imageBorderRadiusForm";
  ImageControls2["IMAGE"] = "imageImageForm";
  ImageControls2["EXTERNAL_INDENTS"] = "imageExternalIndents";
  ImageControls2["MIME_TYPE"] = "imageMimeTypeForm";
  ImageControls2["RESPONSIVE"] = "imageResponsive";
  ImageControls2["ROLLOVER_IMAGE"] = "imageRolloverImageForm";
  ImageControls2["ROLLOVER_SWITCHER"] = "imageRolloverSwitcherForm";
  ImageControls2["SIZE"] = "imageSizeContainer";
  return ImageControls2;
})(ImageControls || {});
var StructureControls = /* @__PURE__ */ ((StructureControls2) => {
  StructureControls2["RESPONSIVE_STRUCTURE"] = "responsiveStructure";
  StructureControls2["BACKGROUND_COLOR"] = "structureBackgroundColor";
  StructureControls2["BORDER_RADIUS"] = "structureBorderRadiusForm";
  StructureControls2["CONTAINER_GAP"] = "structureContainerGap";
  StructureControls2["CONTAINER_INVERSION"] = "structureContainerInversion";
  StructureControls2["DYNAMIC_CONTAINERS"] = "structureDynamicContainers";
  StructureControls2["EXTERNAL_INDENTS"] = "structureExternalIndents";
  StructureControls2["IMAGE_CONTAINER"] = "structureImageContainerForm";
  StructureControls2["INTERNAL_INDENTS"] = "structureInternalIndents";
  StructureControls2["ITEM"] = "structureItem";
  StructureControls2["MIME_TYPE"] = "structureMimeType";
  StructureControls2["BORDER_FORM"] = "structureBorderForm";
  return StructureControls2;
})(StructureControls || {});
var ContainerControls = /* @__PURE__ */ ((ContainerControls2) => {
  ContainerControls2["BACKGROUND_COLOR"] = "containerBackgroundColorForm";
  ContainerControls2["BORDER_FORM"] = "containerBorderForm";
  ContainerControls2["BORDER_RADIUS"] = "containerBorderRadiusForm";
  ContainerControls2["EXTERNAL_INDENTS"] = "containerExternalIndentsForm";
  ContainerControls2["IMAGE_CONTAINER"] = "containerImageContainerForm";
  ContainerControls2["MIME_TYPE"] = "containerMimeTypeForm";
  ContainerControls2["DISPLAY_CONDITIONS"] = "displayConditions";
  ContainerControls2["HIDDEN_NODE"] = "containerHiddenNodeForm";
  return ContainerControls2;
})(ContainerControls || {});
var BuiltInControlTypes = {
  [
    "BLOCK_BUTTON"
    /* BLOCK_BUTTON */
  ]: ButtonControls,
  [
    "BLOCK_TEXT"
    /* BLOCK_TEXT */
  ]: TextControls,
  [
    "BLOCK_SPACER"
    /* BLOCK_SPACER */
  ]: SpacerControls,
  [
    "BLOCK_IMAGE"
    /* BLOCK_IMAGE */
  ]: ImageControls,
  [
    "STRUCTURE"
    /* STRUCTURE */
  ]: StructureControls,
  [
    "CONTAINER"
    /* CONTAINER */
  ]: ContainerControls,
  GENERAL: GeneralControls
};
var ContextActionType = /* @__PURE__ */ ((ContextActionType2) => {
  ContextActionType2["SAVE_AS_MODULE"] = "saveAsModule";
  ContextActionType2["IMPROVE_WITH_AI"] = "improveWithAI";
  ContextActionType2["MOVE"] = "move";
  ContextActionType2["COPY"] = "copy";
  ContextActionType2["REMOVE"] = "remove";
  ContextActionType2["CLEAR_CONTAINER"] = "clearContainer";
  ContextActionType2["EXTERNAL_DISPLAY_CONDITION"] = "externalDisplayCondition";
  return ContextActionType2;
})(ContextActionType || {});
var EditorStatePropertyType = /* @__PURE__ */ ((EditorStatePropertyType2) => {
  EditorStatePropertyType2["previewDeviceMode"] = "previewDeviceMode";
  EditorStatePropertyType2["panelPosition"] = "panelPosition";
  EditorStatePropertyType2["themeMode"] = "themeMode";
  return EditorStatePropertyType2;
})(EditorStatePropertyType || {});
var ElementLockCategory = /* @__PURE__ */ ((ElementLockCategory2) => {
  ElementLockCategory2["CONTENT"] = "content";
  ElementLockCategory2["STYLE"] = "style";
  return ElementLockCategory2;
})(ElementLockCategory || {});
var OrderableItemIconPosition = /* @__PURE__ */ ((OrderableItemIconPosition2) => {
  OrderableItemIconPosition2["TOP"] = "TOP";
  OrderableItemIconPosition2["LEFT"] = "LEFT";
  return OrderableItemIconPosition2;
})(OrderableItemIconPosition || {});
var PreviewDeviceMode = /* @__PURE__ */ ((PreviewDeviceMode2) => {
  PreviewDeviceMode2["DESKTOP"] = "DESKTOP";
  PreviewDeviceMode2["MOBILE"] = "MOBILE";
  return PreviewDeviceMode2;
})(PreviewDeviceMode || {});
var SettingsTab = /* @__PURE__ */ ((SettingsTab2) => {
  SettingsTab2["SETTINGS"] = "settings";
  SettingsTab2["STYLES"] = "styles";
  SettingsTab2["DATA"] = "data";
  return SettingsTab2;
})(SettingsTab || {});
var ThemeMode = /* @__PURE__ */ ((ThemeMode2) => {
  ThemeMode2["LIGHT"] = "LIGHT";
  ThemeMode2["DARK"] = "DARK";
  return ThemeMode2;
})(ThemeMode || {});
var UIElementAttributes$1 = {
  name: "name",
  disabled: "disabled"
};
var buttonAttributes2$1 = {
  ...UIElementAttributes$1,
  caption: "caption",
  icon: "icon"
};
var checkBoxAttributes = {
  ...UIElementAttributes$1,
  caption: "caption"
};
var counterAttributes = {
  ...UIElementAttributes$1,
  minValue: "min-value",
  maxValue: "max-value",
  step: "step"
};
var datePickerAttributes = {
  ...UIElementAttributes$1
};
var labelAttributes$1 = {
  ...UIElementAttributes$1,
  text: "text"
};
var messageAttributes = {
  ...UIElementAttributes$1,
  type: "type",
  icon: "icon"
};
var radioButtonsAttributes = {
  ...UIElementAttributes$1,
  buttons: "buttons"
};
var selectAttributes = {
  ...UIElementAttributes$1,
  multiSelect: "multi-select",
  placeholder: "placeholder",
  items: "items"
};
var fontFamilySelectAttributes = {
  addCustomFontOption: "add-custom-font-option"
};
var selectItemAttributes = {
  text: "text",
  value: "value"
};
var checkItemAttributes = {
  text: "text",
  hint: "hint",
  icon: "icon",
  value: "value"
};
var checkButtonsAttributes = {
  ...UIElementAttributes$1
};
var radioItemAttributes = {
  ...UIElementAttributes$1,
  text: "text",
  hint: "hint",
  icon: "icon",
  value: "value"
};
var textAttributes = {
  ...UIElementAttributes$1,
  placeholder: "placeholder"
};
var richTextAttributes = {
  ...textAttributes,
  hasMergeTagIcon: "has-merge-tag-icon",
  maxLength: "max-length",
  singleLine: "single-line"
};
var textAreaAttributes = {
  ...UIElementAttributes$1,
  placeholder: "placeholder"
};
var nestedControlAttributes = {
  ...UIElementAttributes$1,
  controlId: "control-id"
};
var expandableAttributes = {
  ...UIElementAttributes$1,
  expanded: "expanded"
};
var orderableAttributes = {
  ...UIElementAttributes$1,
  icon: "icon",
  position: "position"
};
var orderableIconAttributes = {
  icon: "icon"
};
var repeatableAttributes = {
  ...UIElementAttributes$1
};
var draggableBlockAttributes$1 = {
  ...UIElementAttributes$1,
  blockId: "block-id"
};
var ampFormServicePickerAttributes$1 = {
  ...UIElementAttributes$1
};
var MultipleSelectAttributes = {
  ...UIElementAttributes$1,
  placeholder: "placeholder"
};
var UEAttr$1 = {
  DEFAULT: UIElementAttributes$1,
  BUTTON: buttonAttributes2$1,
  CHECKBOX: checkBoxAttributes,
  CHECK_BUTTONS: checkButtonsAttributes,
  COLOR: UIElementAttributes$1,
  COUNTER: counterAttributes,
  DATEPICKER: datePickerAttributes,
  LABEL: labelAttributes$1,
  MESSAGE: messageAttributes,
  RADIO_BUTTONS: radioButtonsAttributes,
  SELECTPICKER: selectAttributes,
  FONT_FAMILY_SELECT: fontFamilySelectAttributes,
  SWITCHER: UIElementAttributes$1,
  TEXT: textAttributes,
  RICH_TEXT: richTextAttributes,
  TEXTAREA: textAreaAttributes,
  CHECK_ITEM: checkItemAttributes,
  SELECT_ITEM: selectItemAttributes,
  RADIO_ITEM: radioItemAttributes,
  NESTED_CONTROL: nestedControlAttributes,
  EXPANDABLE: expandableAttributes,
  ORDERABLE: orderableAttributes,
  ORDERABLE_ICON: orderableIconAttributes,
  REPEATABLE: repeatableAttributes,
  DRAGGABLE_BLOCK: draggableBlockAttributes$1,
  AMP_FORM_SERVICE_PICKER: ampFormServicePickerAttributes$1,
  MULTIPLE_SELECT: MultipleSelectAttributes
};
var UIElementType$1 = /* @__PURE__ */ ((UIElementType2) => {
  UIElementType2["BUTTON"] = "UE-BUTTON";
  UIElementType2["CHECKBOX"] = "UE-CHECKBOX";
  UIElementType2["CHECK_BUTTONS"] = "UE-CHECK-BUTTONS";
  UIElementType2["COLOR"] = "UE-COLOR";
  UIElementType2["COUNTER"] = "UE-COUNTER";
  UIElementType2["DATEPICKER"] = "UE-DATEPICKER";
  UIElementType2["LABEL"] = "UE-LABEL";
  UIElementType2["MESSAGE"] = "UE-MESSAGE";
  UIElementType2["RADIO_BUTTONS"] = "UE-RADIO-BUTTONS";
  UIElementType2["SELECTPICKER"] = "UE-SELECT";
  UIElementType2["SWITCHER"] = "UE-SWITCHER";
  UIElementType2["TEXT"] = "UE-TEXT";
  UIElementType2["RICH_TEXT"] = "UE-RICH-TEXT";
  UIElementType2["TEXTAREA"] = "UE-TEXTAREA";
  UIElementType2["CHECK_ITEM"] = "UE-CHECK-ITEM";
  UIElementType2["RADIO_ITEM"] = "UE-RADIO-ITEM";
  UIElementType2["SELECT_ITEM"] = "UE-SELECT-ITEM";
  UIElementType2["ICON"] = "UE-ICON";
  UIElementType2["MERGETAGS"] = "UE-MERGETAGS";
  UIElementType2["FONT_FAMILY_SELECT"] = "UE-FONT-FAMILY-SELECT";
  UIElementType2["NESTED_CONTROL"] = "UE-NESTED-CONTROL";
  UIElementType2["EXPANDABLE"] = "UE-EXPANDABLE";
  UIElementType2["EXPANDABLE_HEADER"] = "UE-EXPANDABLE_HEADER";
  UIElementType2["EXPANDABLE_CONTENT"] = "UE-EXPANDABLE_CONTENT";
  UIElementType2["ORDERABLE"] = "UE-ORDERABLE";
  UIElementType2["ORDERABLE_ITEM"] = "UE-ORDERABLE-ITEM";
  UIElementType2["ORDERABLE_ICON"] = "UE-ORDERABLE-ICON";
  UIElementType2["REPEATABLE"] = "UE-REPEATABLE";
  UIElementType2["DRAGGABLE_BLOCK"] = "UE-DRAGGABLE-BLOCK";
  UIElementType2["AMP_FORM_SERVICE_PICKER"] = "UE-AMP-FORM-SERVICE-PICKER";
  UIElementType2["MULTIPLE_SELECT"] = "UE-MULTIPLE_SELECT";
  UIElementType2["SCROLLABLE"] = "UE-SCROLLABLE-CONTAINER";
  UIElementType2["POPUP_PANEL"] = "UE-POPUP-PANEL";
  return UIElementType2;
})(UIElementType$1 || {});
var BuiltInControl = class {
  /**
   * @description returns map of nodes parent control operates on
   */
  getTargetNodes(root) {
    return [root];
  }
  /**
   * @description returns map of labels used by parent control UI
   */
  getLabels() {
    return void 0;
  }
  /**
   * @description returns custom description for parent modifications
   */
  getModificationDescription() {
    return void 0;
  }
  /**
   * @description returns custom modifications to be included in the parent control patch
   */
  getAdditionalModifications(_root) {
    return void 0;
  }
  /**
   * Determines whether the specified HTML node is visible.
   *
   * @param _node - The HTML node to evaluate for visibility, provided as an immutable object.
   * @return A boolean value indicating whether the node is visible. Returns `true` if the node is visible, otherwise `false`.
   */
  isVisible(_node) {
    return true;
  }
  /**
   * Element Lock category of this control. Return `undefined` (the default) to inherit the category of
   * the extended parent control — a control extending a style parent is governed by the style-lock
   * automatically. Override with an explicit {@link ElementLockCategory} only to change that.
   * @returns The Element Lock category, or `undefined` to inherit from the parent control.
   */
  getElementLockCategory() {
    return void 0;
  }
};
var ButtonBuiltInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const buttons = root.querySelectorAll(BlockSelector$2.BUTTON);
    const button = root.asElement().hasClass(ESD_BLOCK_BUTTON$2) ? [root] : [];
    return buttons.length ? buttons : button;
  }
};
var ButtonBorderRadiusBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].BORDER_RADIUS;
  }
  getLabels() {
    return void 0;
  }
};
var ButtonAlignBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].ALIGNMENT;
  }
};
var ButtonBackgroundColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.BACKGROUND_COLOR;
  }
};
var ButtonBlockBackgroundColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].BUTTON_BLOCK_BACKGROUND_COLOR;
  }
};
var ButtonBorderBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].BORDER;
  }
  getLabels() {
    return void 0;
  }
};
var ButtonColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].COLOR;
  }
};
var ButtonFitToContainerBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].ADJUST_TO_WIDTH;
  }
};
var ButtonFixedHeightBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].FIXED_HEIGHT;
  }
  getLabels() {
    return void 0;
  }
};
var ButtonFontFamilyBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].FONT_FAMILY;
  }
};
var ButtonHoverBorderColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].HOVERED_BORDER_COLOR;
  }
};
var ButtonHoverColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].HOVERED_COLOR;
  }
};
var ButtonHoverTextColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].HOVERED_TEXT_COLOR;
  }
};
var ButtonMarginsBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].EXTERNAL_INDENTS;
  }
};
var ButtonPaddingsBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].INTERNAL_INDENTS;
  }
};
var ButtonTextBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].TEXT;
  }
};
var ButtonTextSizeBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].FONT_SIZE;
  }
};
var ButtonTextStyleAndFontColorBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ].TEXT_STYLE_AND_COLOR;
  }
  getLabels() {
    return void 0;
  }
};
var ButtonVisibilityBuiltInControl = class extends ButtonBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.HIDDEN_NODE;
  }
};
var ContainerBuiltInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const containers = root.querySelectorAll(BlockSelector$2.CONTAINER);
    const container = root.asElement().hasClass(ESD_BLOCK_CONTAINER$2) ? [root] : [];
    return containers.length ? containers : container;
  }
};
var ContainerBackgroundColorBuiltInControl = class extends ContainerBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "CONTAINER"
      /* CONTAINER */
    ].BACKGROUND_COLOR;
  }
};
var ContainerBackgroundImageBuiltInControl = class extends ContainerBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "CONTAINER"
      /* CONTAINER */
    ].IMAGE_CONTAINER;
  }
  getLabels() {
    return void 0;
  }
};
var ContainerBorderBuiltInControl = class extends ContainerBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "CONTAINER"
      /* CONTAINER */
    ].BORDER_FORM;
  }
  getLabels() {
    return void 0;
  }
};
var ContainerBorderRadiusBuiltInControl = class extends ContainerBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "CONTAINER"
      /* CONTAINER */
    ].BORDER_RADIUS;
  }
};
var ContainerVisibilityBuiltInControl = class extends ContainerBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "CONTAINER"
      /* CONTAINER */
    ].HIDDEN_NODE;
  }
};
var _Control$1 = class _Control extends BaseValidatedClass$1 {
  constructor() {
    super(_Control.REQUIRED_METHODS, _Control);
  }
  /**
   * @description Allows to determine if control should be visible or hidden in control panel.
   * Called on every node modification.
   */
  isVisible(_node) {
    return true;
  }
  /**
   * Optional hook called when the control is initially rendered.
   * Use this for setup tasks like attaching event listeners to the control's template elements.
   */
  onRender() {
  }
  /**
   * Optional cleanup hook called when the control is being destroyed.
   * Use this to remove event listeners or perform other cleanup tasks.
   */
  onDestroy() {
  }
  /**
   * Gets the unique identifier for this UI control type.
   * This ID is used for registration and referencing.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the structure of this UI control,
   * typically containing one or more UI elements (e.g., `<UE-TEXT>`, `<UE-BUTTON>`).
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Hook called whenever the underlying template node associated with this control's context
   * (e.g., the selected block's  HTMLnode) is updated.
   * Implement this to react to changes in the block/structure and update the control's UI elements accordingly.
   * @param node - The updated immutable HTML node representing the control's context.
   */
  onTemplateNodeUpdated(_node) {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   * @param _node - The immutable HTML node representing current node instance
   */
  onDocumentChanged(_node) {
  }
  /**
   * Element Lock category of this control. Under `preventContentEdit` the editor disables (and rejects
   * patches from) controls categorised as `content`; under `preventStyleEdit` — the `style` ones.
   * Defaults to {@link ElementLockCategory.CONTENT}; override and return {@link ElementLockCategory.STYLE}
   * for controls that edit visual styling so they are governed by the style-lock instead.
   * @returns The Element Lock category governing this control.
   */
  getElementLockCategory() {
    return "content";
  }
};
_Control$1.REQUIRED_METHODS = ["getId", "getTemplate"];
var Control$1 = _Control$1;
var _GeneralPanelTab$1 = class _GeneralPanelTab extends BaseValidatedClass$1 {
  constructor() {
    super(_GeneralPanelTab.REQUIRED_METHODS, _GeneralPanelTab);
  }
  /**
   * Gets the unique identifier for this tab.
   * This ID is used for registration.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the icon key representing this tab in the header.
   * @returns A string representing the icon key from the IconsRegistry
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the tab associated with the panel.
   * The index represents the position/order of the tab in the UI.
   *
   * @returns {number} The index of the tab.
   */
  getTabIndex() {
    throw new Error("Method getTabIndex() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the tab shown to the user in the header hint.
   * Use `this.api.translate()` for localization.
   * @returns The localized tab name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Determines if the tab should be available for use in the editor.
   * Override to provide custom logic based on the editor state or configuration.
   * @returns True if the tab is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Gets the HTML template string that defines the initial template of general tab.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   */
  onDocumentChanged() {
  }
  /**
   * Optional hook called when the general panel tab is initially rendered.
   * Use this for setup tasks like attaching event listeners to the panel's template elements.
   */
  onRender() {
  }
  /**
   * Optional cleanup hook called when the general panel tab is being destroyed.
   */
  onDestroy() {
  }
};
_GeneralPanelTab$1.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
var GeneralPanelTab = _GeneralPanelTab$1;
var ImageBuiltInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const images = root.querySelectorAll(BlockSelector$2.IMAGE);
    const image = root.asElement().hasClass(ESD_BLOCK_IMAGE$2) ? [root] : [];
    return images.length ? images : image;
  }
};
var ImageAlignmentBuiltInControl = class extends ImageBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_IMAGE"
      /* BLOCK_IMAGE */
    ].ALIGNMENT;
  }
};
var ImageMarginsBuiltInControl = class extends ImageBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_IMAGE"
      /* BLOCK_IMAGE */
    ].EXTERNAL_INDENTS;
  }
};
var ImageSizeBuiltInControl = class extends ImageBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_IMAGE"
      /* BLOCK_IMAGE */
    ].SIZE;
  }
};
var ImageVisibilityBuiltInControl = class extends ImageBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.HIDDEN_NODE;
  }
};
var _ModulesPanelTab$1 = class _ModulesPanelTab extends BaseValidatedClass$1 {
  constructor() {
    super(_ModulesPanelTab.REQUIRED_METHODS, _ModulesPanelTab);
  }
  /**
   * Gets the unique identifier for this tab.
   * This ID is used for registration.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the icon key representing this tab in the header.
   * @returns A string representing the icon key from the IconsRegistry
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the tab associated with the panel.
   * The index represents the position/order of the tab in the UI.
   *
   * @returns {number} The index of the tab.
   */
  getTabIndex() {
    throw new Error("Method getTabIndex() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the tab shown to the user in the header hint.
   * Use `this.api.translate()` for localization.
   * @returns The localized tab name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Determines if the tab should be available for use in the editor.
   * Override to provide custom logic based on the editor state or configuration.
   * @returns True if the tab is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Gets the HTML template string that defines the initial structure of this tab.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Optional hook called when the modules panel tab is initially rendered.
   * Use this for setup tasks like attaching event listeners to the panel's template elements.
   */
  onRender() {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   */
  onDocumentChanged() {
  }
};
_ModulesPanelTab$1.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
var ModulesPanelTab$1 = _ModulesPanelTab$1;
var _SettingsPanelRegistry$1 = class _SettingsPanelRegistry extends BaseValidatedClass$1 {
  constructor() {
    super(_SettingsPanelRegistry.REQUIRED_METHODS, _SettingsPanelRegistry);
  }
  registerBlockControls(_blockControlsMap) {
    throw new Error("Method registerBlockControls() must be implemented by the subclass");
  }
  /**
   * Optional hook to place controls in the settings panel header of a block, next to the "level up" button.
   * Add the IDs of registered controls under the block ID; a control receives the selected node via
   * {@link Control.onTemplateNodeUpdated} and is shown only when its {@link Control.isVisible} returns true.
   * @param _blockHeaderControlsMap - Map of block ID to the IDs of controls shown in its settings panel header.
   * Empty by default.
   */
  registerBlockHeaderControls(_blockHeaderControlsMap) {
  }
};
_SettingsPanelRegistry$1.REQUIRED_METHODS = ["registerBlockControls"];
var SettingsPanelRegistry$1 = _SettingsPanelRegistry$1;
var SettingsPanelTab$1 = class _SettingsPanelTab {
  constructor(tabId, controls2) {
    this.tabId = tabId;
    this.controls = controls2.map(_SettingsPanelTab.normalizeControl);
  }
  getTabId() {
    return this.tabId;
  }
  getLabel() {
    return this.label;
  }
  getControlsIds() {
    return this.controls.map((c) => c.id);
  }
  getControls() {
    return this.controls;
  }
  withLabel(label) {
    this.label = label;
    return this;
  }
  addControl(control, position) {
    const normalized = _SettingsPanelTab.normalizeControl(control);
    if (position < 0) {
      this.controls.unshift(normalized);
    } else if (position > this.controls.length) {
      this.controls.push(normalized);
    } else {
      this.controls.splice(position, 0, normalized);
    }
    return this;
  }
  deleteControl(controlId) {
    const index = this.controls.findIndex((c) => c.id === controlId);
    if (index !== -1) {
      this.controls.splice(index, 1);
    }
  }
  static normalizeControl(control) {
    if (typeof control === "string") {
      return { id: control };
    }
    if (!control.id) {
      throw new Error("SettingsPanelTabControlConfig.id is required");
    }
    return {
      ...control,
      id: control.id
    };
  }
};
var SpacerBuildInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const spacers = root.querySelectorAll(BlockSelector$2.SPACER);
    const spacer = root.asElement().hasClass(ESD_BLOCK_SPACER$2) ? [root] : [];
    return spacers.length ? spacers : spacer;
  }
};
var SpacerBackgroundColorBuiltInControl = class extends SpacerBuildInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_SPACER"
      /* BLOCK_SPACER */
    ].BACKGROUND_COLOR;
  }
};
var SpacerMarginsBuiltInControl = class extends SpacerBuildInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_SPACER"
      /* BLOCK_SPACER */
    ].EXTERNAL_INDENTS;
  }
};
var StructureBuiltInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const structures = root.querySelectorAll(BlockSelector$2.STRUCTURE);
    const structure = root.asElement().hasClass(ESD_BLOCK_STRUCTURE$2) ? [root] : [];
    return structures.length ? structures : structure;
  }
};
var StructureAdaptBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "STRUCTURE"
      /* STRUCTURE */
    ].RESPONSIVE_STRUCTURE;
  }
  getLabels() {
    return void 0;
  }
};
var StructureBackgroundColorBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "STRUCTURE"
      /* STRUCTURE */
    ].BACKGROUND_COLOR;
  }
};
var StructureBackgroundImageBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "STRUCTURE"
      /* STRUCTURE */
    ].IMAGE_CONTAINER;
  }
  getLabels() {
    return void 0;
  }
};
var StructureBorderBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "STRUCTURE"
      /* STRUCTURE */
    ].BORDER_FORM;
  }
  getLabels() {
    return void 0;
  }
};
var StructureMarginsBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "STRUCTURE"
      /* STRUCTURE */
    ].EXTERNAL_INDENTS;
  }
};
var StructurePaddingsBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.STRUCTURE_INTERNAL_INDENTS;
  }
};
var StructureVisibilityBuiltInControl = class extends StructureBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.HIDDEN_NODE;
  }
};
var TextBuiltInControl = class extends BuiltInControl {
  getTargetNodes(root) {
    const texts = root.querySelectorAll(BlockSelector$2.TEXT);
    const text = root.asElement().hasClass(ESD_BLOCK_TEXT$2) ? [root] : [];
    return texts.length ? texts : text;
  }
};
var TextAlignBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.TEXT_ALIGN;
  }
};
var TextBlockBackgroundBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_TEXT"
      /* BLOCK_TEXT */
    ].TEXT_BLOCK_BACKGROUND_COLOR;
  }
};
var TextColorBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.TEXT_COLOR;
  }
};
var TextFixedHeightBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_TEXT"
      /* BLOCK_TEXT */
    ].FIXED_HEIGHT;
  }
  getLabels() {
    return void 0;
  }
};
var TextFontFamilyBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_TEXT"
      /* BLOCK_TEXT */
    ].FONT_FAMILY;
  }
};
var TextLineSpacingBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.TEXT_LINE_SPACING;
  }
};
var TextPaddingsBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes[
      "BLOCK_TEXT"
      /* BLOCK_TEXT */
    ].INTERNAL_INDENTS;
  }
};
var TextSizeBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.TEXT_SIZE;
  }
};
var TextStyleBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.TEXT_STYLE;
  }
};
var TextVisibilityBuiltInControl = class extends TextBuiltInControl {
  getParentControlId() {
    return BuiltInControlTypes.GENERAL.HIDDEN_NODE;
  }
};
var Extension$1 = class Extension {
  constructor(options) {
    this.uiElements = [];
    this.controls = [];
    this.contextActions = [];
    this.blocks = [];
    this.generalPanelTabs = [];
    this.modulesPanelTabs = [];
    this.i18n = options?.i18n;
    this.styles = options?.styles;
    this.previewStyles = options?.previewStyles;
    this.uiElements = options?.uiElements ?? [];
    this.uiElementTagRegistry = options?.uiElementTagRegistry;
    this.controls = options?.controls ?? [];
    this.settingsPanelRegistry = options?.settingsPanelRegistry;
    this.contextActions = options?.contextActions ?? [];
    this.blocks = options?.blocks ?? [];
    this.generalPanelTabs = options?.generalPanelTabs ?? [];
    this.modulesPanelTabs = options?.modulesPanelTabs ?? [];
    this.externalSmartElementsLibrary = options?.externalSmartElementsLibrary;
    this.externalImageLibrary = options?.externalImageLibrary;
    this.externalImageLibraryTab = options?.externalImageLibraryTab;
    this.externalMergeTagsLibrary = options?.externalMergeTagsLibrary;
    this.externalAiAssistant = options?.externalAiAssistant;
    this.externalDisplayConditionsLibrary = options?.externalDisplayConditionsLibrary;
    this.externalVideoLibrary = options?.externalVideoLibrary;
    this.blocksPanel = options?.blocksPanel;
    this.iconsRegistry = options?.iconsRegistry;
    this.id = Math.random().toString(36).substring(2);
  }
  getI18n() {
    return this.i18n;
  }
  getStyles() {
    return this.styles;
  }
  getPreviewStyles() {
    return this.previewStyles;
  }
  getUiElements() {
    return this.uiElements;
  }
  getUiElementTagRegistry() {
    return this.uiElementTagRegistry;
  }
  getControls() {
    return this.controls;
  }
  getSettingsPanelRegistry() {
    return this.settingsPanelRegistry;
  }
  getContextActions() {
    return this.contextActions;
  }
  getBlocks() {
    return this.blocks;
  }
  getId() {
    return this.id;
  }
  getExternalSmartElementsLibrary() {
    return this.externalSmartElementsLibrary;
  }
  getExternalImageLibrary() {
    return this.externalImageLibrary;
  }
  getExternalImageLibraryTab() {
    return this.externalImageLibraryTab;
  }
  getExternalMergeTagsLibrary() {
    return this.externalMergeTagsLibrary;
  }
  getExternalAiAssistant() {
    return this.externalAiAssistant;
  }
  getExternalDisplayConditionsLibrary() {
    return this.externalDisplayConditionsLibrary;
  }
  getExternalVideoLibrary() {
    return this.externalVideoLibrary;
  }
  getBlocksPanel() {
    return this.blocksPanel;
  }
  getIconsRegistry() {
    return this.iconsRegistry;
  }
  getGeneralPanelTabs() {
    return this.generalPanelTabs;
  }
  getModulesPanelTabs() {
    return this.modulesPanelTabs;
  }
};
var ExtensionBuilder$1 = class ExtensionBuilder {
  constructor() {
    this.styles = [];
    this.uiElements = [];
    this.controls = [];
    this.contextActions = [];
    this.blocks = [];
    this.generalPanelTabs = [];
    this.modulesPanelTabs = [];
  }
  withLocalization(i18n) {
    this.i18n = i18n;
    return this;
  }
  /**
   * @deprecated Use addStyles() instead. This method will be removed in a future version.
   */
  withStyles(styles) {
    this.styles = [styles];
    return this;
  }
  addStyles(styles) {
    this.styles.push(styles);
    return this;
  }
  /**
   * @description defines custom developer styles to use inside the editor document preview
   */
  withPreviewStyles(styles) {
    this.previewStyles = styles;
    return this;
  }
  addContextAction(contextAction) {
    this.contextActions.push(contextAction);
    return this;
  }
  addUiElement(uiElement) {
    this.uiElements.push(uiElement);
    return this;
  }
  withUiElementTagRegistry(uiElementTagRegistry) {
    this.uiElementTagRegistry = uiElementTagRegistry;
    return this;
  }
  addControl(control) {
    this.controls.push(control);
    return this;
  }
  withSettingsPanelRegistry(settingsPanelRegistry) {
    this.settingsPanelRegistry = settingsPanelRegistry;
    return this;
  }
  withExternalSmartElementsLibrary(externalSmartElementsLibrary2) {
    this.externalSmartElementsLibrary = externalSmartElementsLibrary2;
    return this;
  }
  withExternalImageLibrary(externalImageLibrary) {
    this.externalImageLibrary = externalImageLibrary;
    return this;
  }
  withExternalImageLibraryTab(externalImageLibraryTab) {
    this.externalImageLibraryTab = externalImageLibraryTab;
    return this;
  }
  withExternalMergeTagsLibrary(externalMergeTagsLibrary) {
    this.externalMergeTagsLibrary = externalMergeTagsLibrary;
    return this;
  }
  withExternalAiAssistant(externalAiAssistant2) {
    this.externalAiAssistant = externalAiAssistant2;
    return this;
  }
  withExternalDisplayCondition(externalDisplayCondition) {
    this.externalDisplayConditionsLibrary = externalDisplayCondition;
    return this;
  }
  withExternalVideosLibrary(externalVideoLibrary) {
    this.externalVideoLibrary = externalVideoLibrary;
    return this;
  }
  withBlocksPanel(blocksPanel) {
    this.blocksPanel = blocksPanel;
    return this;
  }
  addBlock(block) {
    this.blocks.push(block);
    return this;
  }
  withIconsRegistry(iconsRegistry) {
    this.iconsRegistry = iconsRegistry;
    return this;
  }
  addGeneralPanelTab(tab) {
    this.generalPanelTabs.push(tab);
    return this;
  }
  addModulesPanelTab(tab) {
    this.modulesPanelTabs.push(tab);
    return this;
  }
  build() {
    return new Extension$1({
      i18n: this.i18n,
      styles: this.styles.map((style) => style.trim()).join("\n"),
      uiElements: this.uiElements,
      uiElementTagRegistry: this.uiElementTagRegistry,
      controls: this.controls,
      settingsPanelRegistry: this.settingsPanelRegistry,
      contextActions: this.contextActions,
      blocks: this.blocks,
      externalSmartElementsLibrary: this.externalSmartElementsLibrary,
      externalImageLibrary: this.externalImageLibrary,
      previewStyles: this.previewStyles,
      externalAiAssistant: this.externalAiAssistant,
      externalDisplayConditionsLibrary: this.externalDisplayConditionsLibrary,
      externalVideoLibrary: this.externalVideoLibrary,
      blocksPanel: this.blocksPanel,
      iconsRegistry: this.iconsRegistry,
      externalImageLibraryTab: this.externalImageLibraryTab,
      externalMergeTagsLibrary: this.externalMergeTagsLibrary,
      generalPanelTabs: this.generalPanelTabs,
      modulesPanelTabs: this.modulesPanelTabs
    });
  }
};
var _ExternalAiAssistant$1 = class _ExternalAiAssistant extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalAiAssistant.REQUIRED_METHODS, _ExternalAiAssistant);
  }
  openAiAssistant(_options) {
    throw new Error("Method openAiAssistant() must be implemented by the subclass");
  }
};
_ExternalAiAssistant$1.REQUIRED_METHODS = ["openAiAssistant"];
var _ExternalDisplayConditionsLibrary$1 = class _ExternalDisplayConditionsLibrary extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalDisplayConditionsLibrary.REQUIRED_METHODS, _ExternalDisplayConditionsLibrary);
  }
  /**
   * Retrieves the name of the category.
   *
   * @return {string} The name of the category.
   */
  getCategoryName() {
    throw new Error("Method getCategoryName() must be implemented by the subclass");
  }
  /**
   * Opens a popup dialog for creating or updating a display condition.
   *
   * @param {DisplayCondition} _currentCondition - The currently selected display condition to edit.
   * @param {ExternalDisplayConditionSelectedCB} _successCallback - Callback executed with the updated or newly created condition upon success.
   * @param {() => void} _cancelCallback - Callback executed when the dialog is closed without making changes.
   */
  openExternalDisplayConditionsDialog(_currentCondition, _successCallback, _cancelCallback) {
    throw new Error("Method openExternalDisplayConditionsDialog() must be implemented by the subclass");
  }
  /**
   * Determines if the context action associated with this library is enabled.
   *
   * @returns {boolean} `true` if the context action is enabled, otherwise `false`.
   */
  getIsContextActionEnabled() {
    throw new Error("Method getIsContextActionEnabled() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the context action associated with this library.
   * The index represents the position/order of the action in the UI.
   *
   * @returns {number} The index of the context action.
   */
  getContextActionIndex() {
    throw new Error("Method getContextActionIndex() must be implemented by the subclass");
  }
};
_ExternalDisplayConditionsLibrary$1.REQUIRED_METHODS = ["getCategoryName", "openExternalDisplayConditionsDialog"];
var ExternalDisplayConditionsLibrary = _ExternalDisplayConditionsLibrary$1;
var _ExternalImageLibrary$1 = class _ExternalImageLibrary extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalImageLibrary.REQUIRED_METHODS, _ExternalImageLibrary);
  }
  openImageLibrary(_currentImageUrl, _onImageSelectCallback, _onCancelCallback) {
    throw new Error("Method openImageLibrary() must be implemented by the subclass");
  }
};
_ExternalImageLibrary$1.REQUIRED_METHODS = ["openImageLibrary"];
var _ExternalImageLibraryTab$1 = class _ExternalImageLibraryTab extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalImageLibraryTab.REQUIRED_METHODS, _ExternalImageLibraryTab);
  }
  /**
   * @description Returns the translated name/label for the tab
   * @returns Translation key or text to display as tab label
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * @description Opens the external image library tab and provides a container for rendering
   * @param _container - DOM element container where the external library UI should be rendered
   * @param _onImageSelectCallback - Callback to invoke when an image is selected
   * @param _selectedNode - (Optional) Selected node for which the gallery is being opened
   */
  openImageLibraryTab(_container, _onImageSelectCallback, _selectedNode) {
    throw new Error("Method openImageLibraryTab() must be implemented by the subclass");
  }
};
_ExternalImageLibraryTab$1.REQUIRED_METHODS = ["getName", "openImageLibraryTab"];
var ExternalImageLibraryTab = _ExternalImageLibraryTab$1;
var _ExternalMergeTagsLibrary$1 = class _ExternalMergeTagsLibrary extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalMergeTagsLibrary.REQUIRED_METHODS, _ExternalMergeTagsLibrary);
  }
  openMergeTagsLibrary(_currentValue, _onSelectCallback, _onCancelCallback, _context) {
    throw new Error("Method openMergeTagsLibrary() must be implemented by the subclass");
  }
};
_ExternalMergeTagsLibrary$1.REQUIRED_METHODS = ["openMergeTagsLibrary"];
var ExternalMergeTagsLibrary$2 = _ExternalMergeTagsLibrary$1;
var _ExternalSmartElementsLibrary$1 = class _ExternalSmartElementsLibrary extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalSmartElementsLibrary.REQUIRED_METHODS, _ExternalSmartElementsLibrary);
  }
  openSmartElementsLibrary(_onDataSelectCallback, _onCancelCallback) {
    throw new Error("Method openSmartElementsLibrary() must be implemented by the subclass");
  }
};
_ExternalSmartElementsLibrary$1.REQUIRED_METHODS = ["openSmartElementsLibrary"];
var _ExternalVideosLibrary$1 = class _ExternalVideosLibrary extends BaseValidatedClass$1 {
  constructor() {
    super(_ExternalVideosLibrary.REQUIRED_METHODS, _ExternalVideosLibrary);
  }
  openExternalVideosLibraryDialog(_currentValue, _successCallback, _cancelCallback) {
    throw new Error("Method openExternalVideosLibraryDialog() must be implemented by the subclass");
  }
};
_ExternalVideosLibrary$1.REQUIRED_METHODS = ["openExternalVideosLibraryDialog"];
var _IconsRegistry$1 = class _IconsRegistry extends BaseValidatedClass$1 {
  constructor() {
    super(_IconsRegistry.REQUIRED_METHODS, _IconsRegistry);
  }
  registerIconsSvg(_iconsMap) {
    throw new Error("Method registerIconsSvg() must be implemented by the subclass");
  }
};
_IconsRegistry$1.REQUIRED_METHODS = ["registerIconsSvg"];
var IconsRegistry = _IconsRegistry$1;
var ModificationDescription$1 = class ModificationDescription {
  constructor(key) {
    this.hidden = false;
    this.key = key;
  }
  withParams(params) {
    this.params = params;
    return this;
  }
  /**
   * Marks the modification as a background change.
   *
   * @description
   * The modification is applied to the template as usual, but the patch it produces is kept out of
   * the version history UI and out of undo/redo, so the user never sees (nor can accidentally undo)
   * a change they did not make. The change still belongs to the document, so restoring an older
   * version keeps it consistent with the rest of the template.
   *
   * The patch is saved like any other, but the host application is not notified about it: the
   * `onDataChanged` callback stays silent for background modifications. Do not rely on it to track
   * changes an extension makes this way.
   *
   * @summary Hides the modification from version history and undo/redo.
   *
   * @param hidden - Pass false to keep the modification visible. Defaults to true.
   * @returns The current ModificationDescription instance for method chaining.
   */
  asHidden(hidden = true) {
    this.hidden = hidden;
    return this;
  }
  /**
   * Tells whether the modification was marked as a background change via {@link asHidden}.
   *
   * @returns True when the produced patch must stay out of version history and undo/redo.
   */
  isHidden() {
    return this.hidden;
  }
  getValue() {
    return {
      key: this.key,
      params: this.params
    };
  }
};
var _UIElement$1 = class _UIElement extends BaseValidatedClass$1 {
  constructor() {
    super(_UIElement.REQUIRED_METHODS, _UIElement);
  }
  /**
   * Called when the UI element should render its content into the provided container.
   * @param container - The HTMLElement where the UI element should be rendered.
   */
  onRender(_container) {
    throw new Error("Method onRender() must be implemented by the subclass");
  }
  /**
   * Optional cleanup hook called when the UI element is being destroyed.
   * Use this to remove event listeners or perform other cleanup tasks.
   */
  onDestroy() {
  }
  /**
   * Optional method to get the current value of the UI element.
   * Implement this if the element manages a state or value (e.g., input fields).
   * @returns The current value of the element.
   */
  getValue() {
  }
  /**
   * Optional method to set the value of the UI element.
   * Implement this if the element manages a state or value and needs to be updated externally.
   * @param value - The new value to set.
   */
  setValue(_value) {
  }
  /**
   * @description Optional hook called when one of the element's supported attributes ({@link UEAttr}) gets updated externally.
   * Implement this to react to attribute changes (e.g., visibility, disabled state).
   * @param name - The name of the attribute that was updated.
   * @param value - The new value of the attribute.
   */
  onAttributeUpdated(_name, _value) {
  }
  /**
   * Gets the unique identifier for this UI element type.
   * This ID is used for registration and referencing within controls.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the structure of this UI element.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
};
_UIElement$1.REQUIRED_METHODS = ["onRender", "getId", "getTemplate"];
var UIElement$1 = _UIElement$1;
var _UIElementTagRegistry$1 = class _UIElementTagRegistry extends BaseValidatedClass$1 {
  constructor() {
    super(_UIElementTagRegistry.REQUIRED_METHODS, _UIElementTagRegistry);
  }
  registerUiElements(_uiElementsTagsMap) {
    throw new Error("Method registerUiElements() must be implemented by the subclass");
  }
};
_UIElementTagRegistry$1.REQUIRED_METHODS = ["registerUiElements"];
var UIElementTagRegistry = _UIElementTagRegistry$1;
const BLOCK_ID$s = "amp-data-service-widget-extension";
const CONTROL_ID$h = "amp-data-service-widget-control";
function getServiceUrl(nodeConfig) {
  return nodeConfig?.jsonConfig?.amp_service_url;
}
function getWidgetNodeConfig(serviceUrl = "") {
  return {
    jsonConfig: {
      amp_service_url: serviceUrl
    }
  };
}
function getWidgetMarkup(serviceUrl = "") {
  return `
    <table width="100%" cellspacing="0" cellpadding="0">
      <tbody>
        <tr class="es-visible-amp-html-only">
          <td align="left">
            <form class="e2e-widget-amp-form" method="post" action-xhr="${serviceUrl}">
              <button type="submit">Send AMP</button>
            </form>
          </td>
        </tr>
        <tr class="es-visible-simple-html-only">
          <td align="left">
            <form class="e2e-widget-html-form" method="post" action="${serviceUrl}">
              <button type="submit">Send HTML</button>
            </form>
          </td>
        </tr>
      </tbody>
    </table>
  `;
}
class AmpDataServiceWidgetPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$s] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$h])];
  }
}
class AmpDataServiceWidgetControl extends Control$1 {
  getId() {
    return CONTROL_ID$h;
  }
  getTemplate() {
    return `
      <div class="container e2e-widget-data-service-control">
        <${UIElementType$1.AMP_FORM_SERVICE_PICKER} ${UEAttr$1.AMP_FORM_SERVICE_PICKER.name}="dataService"></${UIElementType$1.AMP_FORM_SERVICE_PICKER}>
      </div>
    `;
  }
  onRender() {
    this.api.onValueChanged("dataService", (serviceUrl) => {
      this.api.getDocumentModifier().modifyHtml(this.node).setAttribute("data-widget-service-url", serviceUrl).setNodeConfig(getWidgetNodeConfig(serviceUrl)).setInnerHtml(getWidgetMarkup(serviceUrl)).apply(new ModificationDescription$1("Widget data service has been updated"));
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this.api.updateValues({
      dataService: getServiceUrl(this.node.getNodeConfig())
    });
  }
}
class AmpDataServiceWidgetBlock extends Block$1 {
  getId() {
    return BLOCK_ID$s;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "data";
  }
  getName() {
    return this.api.translate("AMP Data Service Widget");
  }
  getDescription() {
    return this.api.translate("Widget with AMP data service control");
  }
  getTemplate() {
    return `<td class="e2e-amp-data-service-widget">${getWidgetMarkup()}</td>`;
  }
  isEnabled() {
    return true;
  }
  onCreated(node) {
    this.api.getDocumentModifier().modifyHtml(node).setNodeConfig(getWidgetNodeConfig()).apply(new ModificationDescription$1("Initialized widget data service config"));
  }
}
const ampDataServiceWidget = new ExtensionBuilder$1().addControl(AmpDataServiceWidgetControl).withSettingsPanelRegistry(AmpDataServiceWidgetPanelRegistry).addBlock(AmpDataServiceWidgetBlock).build();
const IMAGE_BLOCK_ID = "atomic-block-image-alias-extension";
const TEXT_BLOCK_ID$1 = "atomic-block-text-alias-extension";
let PanelRegistry$R = class PanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[IMAGE_BLOCK_ID] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [BuiltInControlTypes.BLOCK_IMAGE.IMAGE])
    ];
  }
};
class AtomicBlockImageAlias extends Block$1 {
  getId() {
    return IMAGE_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Atomic Block Image Alias Extension");
  }
  getDescription() {
    return this.api.translate("Atomic Block Image Alias Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    const attrs = BlockAttr.BLOCK_IMAGE;
    return `<${BlockType.BLOCK_IMAGE} ${attrs.src}="src.jpg" ${attrs.alt}="alt" style="border: 2px solid blueviolet;"></${BlockType.BLOCK_IMAGE}>`;
  }
}
class AtomicBlockTextAlias extends Block$1 {
  getId() {
    return TEXT_BLOCK_ID$1;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Atomic Block Text Alias Extension");
  }
  getDescription() {
    return this.api.translate("Atomic Block Text Alias Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<${BlockType.BLOCK_TEXT} class="product-name" align="center"><h1>Hello world!</h1></${BlockType.BLOCK_TEXT}>`;
  }
}
const atomicBlockAlias = new ExtensionBuilder$1().addBlock(AtomicBlockImageAlias).withSettingsPanelRegistry(PanelRegistry$R).addBlock(AtomicBlockTextAlias).build();
const BLOCK_ID$r = "structure-wth-ondocumentChange-hook";
const CONTROL_ID$g = "structure-wth-ondocumentChange-hook-control";
let StructureExtensionControl$1 = class StructureExtensionControl extends StructureMarginsBuiltInControl {
  getId() {
    return CONTROL_ID$g;
  }
  getLabels() {
    return {
      title: "Structure Extension Control"
    };
  }
};
let StructureExtensionBlock$1 = class StructureExtensionBlock extends Block$1 {
  getId() {
    return BLOCK_ID$r;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Structure Extension");
  }
  getDescription() {
    return this.api.translate("Structure Extension Description");
  }
  isEnabled() {
    return true;
  }
  allowInnerBlocksSelection() {
    return true;
  }
  getTemplate() {
    return `<td>
              <h3>CUSTOM STRUCTURE</h3>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tbody>
                  <tr>
                    <td width="560" align="left" class="esd-container-frame">
                      <table cellpadding="0" cellspacing="0" role="presentation" width="100%">
                        <tbody>
                          <tr>
                            <td align="center" class="esd-block-button">
                              <span class="es-button-border">
                                <a href="" target="_blank" class="es-button">
                                  Button
                                </a>
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
  onDocumentChanged(_node) {
    this._documentChangedCount = (this._documentChangedCount || 0) + 1;
    console.warn(`onDocumentChanged: ${this._documentChangedCount}`);
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
};
let PanelRegistry$Q = class PanelRegistry2 extends SettingsPanelRegistry$1 {
  registerBlockControls(_blockControlsMap) {
    _blockControlsMap[BLOCK_ID$r] = [
      new SettingsPanelTab$1("Settings", [
        CONTROL_ID$g
      ]).withLabel("Settings")
    ];
  }
};
const blockWithDocumentChangedHook = new ExtensionBuilder$1().addBlock(StructureExtensionBlock$1).addControl(StructureExtensionControl$1).withSettingsPanelRegistry(PanelRegistry$Q).build();
const VISIBLE_ICON_SRC = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PC9zdmc+";
const HIDDEN_ICON_SRC = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMSIgaGVpZ2h0PSIxMSI+PC9zdmc+";
const VISIBLE_BLOCK_ID = "blocks-panel-legacy-visible";
const HIDDEN_BLOCK_ID = "blocks-panel-hidden";
class BlocksPanelHiddenBlock extends Block$1 {
  getId() {
    return HIDDEN_BLOCK_ID;
  }
  getIcon() {
    return HIDDEN_ICON_SRC;
  }
  getName() {
    return this.api.translate("Hidden blocks panel extension");
  }
  getDescription() {
    return this.api.translate("Hidden blocks panel extension description");
  }
  shouldDisplayInBlocksPanel() {
    return false;
  }
  getTemplate() {
    return "<td>Hidden blocks panel extension</td>";
  }
}
class BlocksPanelLegacyVisibleBlock extends Block$1 {
  constructor() {
    super();
    this.shouldDisplayInBlocksPanel = void 0;
  }
  getId() {
    return VISIBLE_BLOCK_ID;
  }
  getIcon() {
    return VISIBLE_ICON_SRC;
  }
  getName() {
    return this.api.translate("Legacy blocks panel extension");
  }
  getDescription() {
    return this.api.translate("Legacy blocks panel extension description");
  }
  getTemplate() {
    return "<td>Legacy blocks panel extension</td>";
  }
}
const blocksPanelVisibility = new ExtensionBuilder$1().addBlock(BlocksPanelLegacyVisibleBlock).addBlock(BlocksPanelHiddenBlock).build();
const BUTTON_ID$2 = "button-id";
class BlockExtensionButton extends Block$1 {
  getId() {
    return BUTTON_ID$2;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getTemplate() {
    const { BLOCK_BUTTON } = BlockType;
    return `
            <td>
                <table width="100%" cellspacing="0" cellpadding="0">
                    <${BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://aaaaa.stripo.email">
                        BUY NOW
                    </${BLOCK_BUTTON}>
               </table> 
            </td>
        `;
  }
  getName() {
    return this.api.translate("BUY NOW");
  }
  getDescription() {
    return this.api.translate("BUY NOW button");
  }
  isEnabled() {
    return true;
  }
  onCreated(node) {
    this.api.getDocumentModifier().modifyHtml(node).setAttribute("data-created", (/* @__PURE__ */ new Date()).toISOString()).apply(new ModificationDescription$1("Initialized new block"));
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
}
const buttonExtensionBlock = new ExtensionBuilder$1().addBlock(BlockExtensionButton).build();
const BLOCK_ID$q = "callbacks-block-extension";
const CALLBACK_COUNTER_KEY = "__extensionCallbackCounts";
const getCallbackStore = () => {
  const root = typeof window === "undefined" ? globalThis : window;
  if (!root[CALLBACK_COUNTER_KEY]) {
    root[CALLBACK_COUNTER_KEY] = {};
  }
  return root[CALLBACK_COUNTER_KEY];
};
const getCallbackCounts = () => {
  const store = getCallbackStore();
  if (!store[BLOCK_ID$q]) {
    store[BLOCK_ID$q] = {
      onCreated: 0,
      onCopy: 0,
      onDelete: 0
    };
  }
  return store[BLOCK_ID$q];
};
const incrementCount = (callbackName) => {
  const counts = getCallbackCounts();
  counts[callbackName] += 1;
  return counts[callbackName];
};
class BlockExtensionCallbackLifecycle extends Block$1 {
  getId() {
    return BLOCK_ID$q;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Callback Lifecycle Block");
  }
  getDescription() {
    return this.api.translate("Block with onCreated/onCopy/onDelete callbacks");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return "<td><h1>Callback lifecycle block</h1></td>";
  }
  onCreated(node) {
    const count = incrementCount("onCreated");
    this.api.getDocumentModifier().modifyHtml(node).setAttribute("data-on-created-count", String(count)).apply(new ModificationDescription$1("onCreated callback"));
  }
  onCopy(modifier) {
    const count = incrementCount("onCopy");
    modifier.setAttribute("data-on-copy-count", String(count));
  }
  onDelete(_node) {
    const count = incrementCount("onDelete");
    const body = this.api.getDocumentRootHtmlNode().querySelector("body");
    this.api.getDocumentModifier().modifyHtml(body).setAttribute("data-on-delete-count", String(count)).apply(new ModificationDescription$1("onDelete callback"));
  }
}
const callbackLifecycleBlock = new ExtensionBuilder$1().addBlock(BlockExtensionCallbackLifecycle).build();
var cjs;
var hasRequiredCjs;
function requireCjs() {
  if (hasRequiredCjs) return cjs;
  hasRequiredCjs = 1;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var index_exports = {};
  __export(index_exports, {
    ADD_CUSTOM_FONT_OPTION: () => ADD_CUSTOM_FONT_OPTION2,
    AccordionControls: () => AccordionControls,
    AiAssistantValueType: () => AiAssistantValueType,
    AmpFormControls: () => AmpFormControls,
    BannerChildControls: () => BannerChildControls,
    BannerControls: () => BannerControls,
    Block: () => Block2,
    BlockAttr: () => BlockAttr2,
    BlockCompositionType: () => BlockCompositionType2,
    BlockName: () => BlockName,
    BlockRenderer: () => BlockRenderer2,
    BlockSelector: () => BlockSelector2,
    BlockType: () => BlockType2,
    BlocksPanel: () => BlocksPanel3,
    BuiltInControl: () => BuiltInControl2,
    BuiltInControlTypes: () => BuiltInControlTypes2,
    ButtonAlignBuiltInControl: () => ButtonAlignBuiltInControl2,
    ButtonBackgroundColorBuiltInControl: () => ButtonBackgroundColorBuiltInControl2,
    ButtonBlockBackgroundColorBuiltInControl: () => ButtonBlockBackgroundColorBuiltInControl2,
    ButtonBorderBuiltInControl: () => ButtonBorderBuiltInControl2,
    ButtonBorderRadiusBuiltInControl: () => ButtonBorderRadiusBuiltInControl2,
    ButtonColorBuiltInControl: () => ButtonColorBuiltInControl2,
    ButtonControls: () => ButtonControls2,
    ButtonFitToContainerBuiltInControl: () => ButtonFitToContainerBuiltInControl2,
    ButtonFixedHeightBuiltInControl: () => ButtonFixedHeightBuiltInControl2,
    ButtonFontFamilyBuiltInControl: () => ButtonFontFamilyBuiltInControl2,
    ButtonHoverBorderColorBuiltInControl: () => ButtonHoverBorderColorBuiltInControl2,
    ButtonHoverColorBuiltInControl: () => ButtonHoverColorBuiltInControl2,
    ButtonHoverTextColorBuiltInControl: () => ButtonHoverTextColorBuiltInControl2,
    ButtonMarginsBuiltInControl: () => ButtonMarginsBuiltInControl2,
    ButtonPaddingsBuiltInControl: () => ButtonPaddingsBuiltInControl2,
    ButtonTextBuiltInControl: () => ButtonTextBuiltInControl2,
    ButtonTextSizeBuiltInControl: () => ButtonTextSizeBuiltInControl2,
    ButtonTextStyleAndFontColorBuiltInControl: () => ButtonTextStyleAndFontColorBuiltInControl2,
    ButtonVisibilityBuiltInControl: () => ButtonVisibilityBuiltInControl2,
    CarouselControls: () => CarouselControls,
    ContainerBackgroundColorBuiltInControl: () => ContainerBackgroundColorBuiltInControl2,
    ContainerBackgroundImageBuiltInControl: () => ContainerBackgroundImageBuiltInControl2,
    ContainerBorderBuiltInControl: () => ContainerBorderBuiltInControl2,
    ContainerBorderRadiusBuiltInControl: () => ContainerBorderRadiusBuiltInControl2,
    ContainerControls: () => ContainerControls2,
    ContainerVisibilityBuiltInControl: () => ContainerVisibilityBuiltInControl2,
    ContextAction: () => ContextAction2,
    ContextActionType: () => ContextActionType2,
    Control: () => Control2,
    CustomImageControls: () => CustomImageControls,
    CustomLinkControls: () => CustomLinkControls,
    CustomTextControls: () => CustomTextControls,
    EditorStatePropertyType: () => EditorStatePropertyType2,
    ElementLockCategory: () => ElementLockCategory2,
    Extension: () => Extension3,
    ExtensionBuilder: () => ExtensionBuilder3,
    ExtensionPopoverType: () => ExtensionPopoverType,
    ExternalAiAssistant: () => ExternalAiAssistant2,
    ExternalDisplayConditionsLibrary: () => ExternalDisplayConditionsLibrary2,
    ExternalImageLibrary: () => ExternalImageLibrary,
    ExternalImageLibraryTab: () => ExternalImageLibraryTab2,
    ExternalMergeTagsLibrary: () => ExternalMergeTagsLibrary3,
    ExternalSmartElementsLibrary: () => ExternalSmartElementsLibrary2,
    ExternalVideosLibrary: () => ExternalVideosLibrary,
    GeneralControls: () => GeneralControls2,
    GeneralPanelTab: () => GeneralPanelTab2,
    GeneralStylesControls: () => GeneralStylesControls,
    HTMLControls: () => HTMLControls,
    IconsRegistry: () => IconsRegistry2,
    ImageAlignmentBuiltInControl: () => ImageAlignmentBuiltInControl2,
    ImageControls: () => ImageControls2,
    ImageMarginsBuiltInControl: () => ImageMarginsBuiltInControl2,
    ImageSizeBuiltInControl: () => ImageSizeBuiltInControl2,
    ImageVisibilityBuiltInControl: () => ImageVisibilityBuiltInControl2,
    MenuControls: () => MenuControls,
    MessageSettingsControls: () => MessageSettingsControls,
    ModificationDescription: () => ModificationDescription3,
    ModulesPanelTab: () => ModulesPanelTab2,
    OrderableItemIconPosition: () => OrderableItemIconPosition2,
    PanelPosition: () => PanelPosition,
    PopoverSide: () => PopoverSide,
    PreviewDeviceMode: () => PreviewDeviceMode2,
    SettingsPanelRegistry: () => SettingsPanelRegistry2,
    SettingsPanelTab: () => SettingsPanelTab2,
    SettingsTab: () => SettingsTab2,
    SocialControls: () => SocialControls,
    SpacerBackgroundColorBuiltInControl: () => SpacerBackgroundColorBuiltInControl2,
    SpacerControls: () => SpacerControls2,
    SpacerMarginsBuiltInControl: () => SpacerMarginsBuiltInControl2,
    StripeControls: () => StripeControls,
    StructureAdaptBuiltInControl: () => StructureAdaptBuiltInControl2,
    StructureBackgroundColorBuiltInControl: () => StructureBackgroundColorBuiltInControl2,
    StructureBackgroundImageBuiltInControl: () => StructureBackgroundImageBuiltInControl2,
    StructureBorderBuiltInControl: () => StructureBorderBuiltInControl2,
    StructureControls: () => StructureControls2,
    StructureMarginsBuiltInControl: () => StructureMarginsBuiltInControl2,
    StructurePaddingsBuiltInControl: () => StructurePaddingsBuiltInControl2,
    StructureVisibilityBuiltInControl: () => StructureVisibilityBuiltInControl2,
    TextAlignBuiltInControl: () => TextAlignBuiltInControl2,
    TextBlockBackgroundBuiltInControl: () => TextBlockBackgroundBuiltInControl2,
    TextColorBuiltInControl: () => TextColorBuiltInControl2,
    TextControls: () => TextControls2,
    TextFixedHeightBuiltInControl: () => TextFixedHeightBuiltInControl2,
    TextFontFamilyBuiltInControl: () => TextFontFamilyBuiltInControl2,
    TextLineSpacingBuiltInControl: () => TextLineSpacingBuiltInControl2,
    TextPaddingsBuiltInControl: () => TextPaddingsBuiltInControl2,
    TextSizeBuiltInControl: () => TextSizeBuiltInControl2,
    TextStyleBuiltInControl: () => TextStyleBuiltInControl2,
    TextVisibilityBuiltInControl: () => TextVisibilityBuiltInControl2,
    ThemeMode: () => ThemeMode2,
    TimerControls: () => TimerControls,
    UEAttr: () => UEAttr2,
    UIElement: () => UIElement2,
    UIElementTagRegistry: () => UIElementTagRegistry2,
    UIElementType: () => UIElementType2,
    VideoControls: () => VideoControls
  });
  cjs = __toCommonJS(index_exports);
  var _BaseValidatedClass4 = class _BaseValidatedClass5 {
    /**
     * Validates that all required methods are properly implemented in the subclass.
     * @param requiredMethods - Array of method names that must be implemented
     * @param classRef - Reference to the class constructor for validation caching
     */
    constructor(requiredMethods, classRef) {
      if (classRef !== _BaseValidatedClass5) {
        if (!_BaseValidatedClass5.validatedClasses.has(classRef)) {
          this.validateImplementation(requiredMethods, classRef);
        }
        const errors = _BaseValidatedClass5.validationErrors.get(classRef);
        if (errors && errors.length > 0) {
          throw new Error(
            `${classRef.name} has validation errors:
${errors.map((e) => `  - ${e}`).join("\n")}`
          );
        }
      }
    }
    /**
     * Validates that all required methods are properly implemented in the subclass.
     * This validation runs only once per class type and results are cached.
     */
    validateImplementation(requiredMethods, classRef) {
      const errors = [];
      const className = classRef.name;
      const proto = Object.getPrototypeOf(this);
      requiredMethods.forEach((methodName) => {
        const method = this[methodName];
        if (typeof method !== "function") {
          errors.push(`Method ${methodName}() is not defined`);
          return;
        }
        if (proto[methodName] === classRef.prototype[methodName]) {
          errors.push(`Method ${methodName}() must be implemented (currently using base class error-throwing implementation)`);
        }
      });
      _BaseValidatedClass5.validatedClasses.add(classRef);
      if (errors.length > 0) {
        _BaseValidatedClass5.validationErrors.set(classRef, errors);
        console.error(`[${className} Validation] ${className} validation failed:`, errors);
      } else {
        if (typeof process !== "undefined" && process.env?.NODE_ENV === "development") {
          console.log(`[${className} Validation] ✅ ${className} validated successfully`);
        }
      }
    }
    /**
     * Lifecycle method for cleaning up resources (e.g., removing DOM artifacts from document.body).
     * Override this method in subclasses to implement custom cleanup logic.
     * Called when the editor is reinitialized or the extension is uninstalled.
     */
    destroy() {
    }
  };
  _BaseValidatedClass4.validatedClasses = /* @__PURE__ */ new Set();
  _BaseValidatedClass4.validationErrors = /* @__PURE__ */ new Map();
  var BaseValidatedClass2 = _BaseValidatedClass4;
  var BlockCompositionType2 = /* @__PURE__ */ ((BlockCompositionType22) => {
    BlockCompositionType22["BLOCK"] = "BLOCK";
    BlockCompositionType22["CONTAINER"] = "CONTAINER";
    BlockCompositionType22["STRUCTURE"] = "STRUCTURE";
    BlockCompositionType22["STRIPE"] = "STRIPE";
    return BlockCompositionType22;
  })(BlockCompositionType2 || {});
  var _Block4 = class _Block5 extends BaseValidatedClass2 {
    constructor() {
      super(_Block5.REQUIRED_METHODS, _Block5);
    }
    /**
     * Determines if the block should be available for use in the editor.
     * Override to provide custom logic based on editor state or configuration.
     * @returns True if the block is enabled, false otherwise. Defaults to true.
     */
    isEnabled() {
      return true;
    }
    /**
     * Determines if the block can be saved as a reusable module by the user.
     * @returns True if the block can be saved as a module, false otherwise. Defaults to false.
     */
    canBeSavedAsModule() {
      return false;
    }
    /**
     * Specifies the context actions available for this block.
     * If not overridden, the editor might use a default set of actions.
     * Use IDs from {@link ContextActionType} or custom action IDs.
     * @returns An array of context action IDs, or undefined to use defaults (if any).
     */
    getContextActionsIds() {
      return void 0;
    }
    /**
     * Provides a custom renderer class for this block, allowing for specialized rendering logic.
     * @returns A constructor for a class extending {@link BlockRenderer}, or undefined to use the default renderer.
     */
    getCustomRenderer() {
      return void 0;
    }
    /**
     * Gets a unique CSS class name specifically for this block type.
     * Used for targeting styles.
     * @returns A unique CSS class name. Defaults to `esd-{blockId}`.
     */
    getUniqueBlockClassname() {
      return `esd-${this.getId()}`;
    }
    /**
     * Lifecycle hook called when the editor document is initialized.
     * Useful for performing initial setup or modifications on existing block instances in the template.
     */
    onDocumentInit() {
    }
    /**
     * Lifecycle hook called when an instance of this block is selected in the editor.
     * @param node - The immutable HTML node representing the selected block instance.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onSelect(node) {
    }
    /**
     * Lifecycle hook called when an instance of this block is copied.
     * @param modifier - The HTML node modifier to apply changes to the copied block instance.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onCopy(modifier) {
    }
    /**
     * Lifecycle hook called when an instance of this block is deleted.
     * @param node - The immutable HTML node representing the block instance being deleted.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDelete(node) {
    }
    /**
     * Lifecycle hook called after a new instance of this block is created and added to the document (e.g., via drag-and-drop).
     * @param node - The immutable HTML node representing the newly created block instance.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onCreated(node) {
    }
    /**
     * Lifecycle hook called when any part of the document template has changed.
     * This can be frequent; use cautiously for performance-sensitive operations.
     * @param node - The immutable HTML node representing current node instance
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDocumentChanged(node) {
    }
    /**
     * @description Determines if block is atomic or composite.
     * {@link BlockCompositionType.BLOCK} - atomic block which can be inserted inside other container and cannot hold other objects
     * {@link BlockCompositionType.STRUCTURE} - composite block which can serve as a container for another atomic block
     * @returns The type of the block. Defaults to {@link BlockCompositionType.BLOCK}.
     */
    getBlockCompositionType() {
      return "BLOCK";
    }
    /**
     * @description Determines if block should be included in empty container quick insert actions list.
     * @returns True to show a quick-add icon for this block in empty containers, false otherwise. Defaults to false.
     */
    shouldDisplayQuickAddIcon() {
      return false;
    }
    /**
     * Determines if the block should be shown in the blocks panel.
     * Override to hide the block from the blocks panel while keeping it available elsewhere.
     * @returns True if the block should appear in the blocks panel. Defaults to true.
     */
    shouldDisplayInBlocksPanel() {
      return true;
    }
    /**
     * @description Determines if nested blocks selection allowed in extension of type {@link BlockCompositionType.STRUCTURE}
     */
    allowInnerBlocksSelection() {
      return true;
    }
    /**
     * @description Determines if nested blocks drag and drop allowed in extension of type {@link BlockCompositionType.STRUCTURE}
     */
    allowInnerBlocksDND() {
      return true;
    }
    /**
     * Determines whether standard image blocks nested anywhere inside this extension block
     * expose the on-canvas resize control.
     * @returns True to allow nested image resize. Defaults to true.
     */
    isNestedImageResizeEnabled() {
      return true;
    }
    allowInteractWithAMPWhenSelected() {
      return true;
    }
    /**
     * Gets the unique identifier for this block type.
     * This ID is used for registration and referencing the block.
     * @returns A unique string ID.
     */
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    /**
     * Gets the HTML template string that defines the initial structure of this block.
     * This template will be used when the block is dragged into the editor.
     * @returns An HTML string.
     */
    getTemplate() {
      throw new Error("Method getTemplate() must be implemented by the subclass");
    }
    /**
     * Gets a CSS template string that contains the custom styles that apply to the block.
     * This CSS will be used when a block is dragged into the editor and removed when the last block is deleted.
     * @returns An CSS string.
     */
    getTemplateStyles() {
      return "";
    }
    /**
     * Gets the URL or path to the icon representing this block in the editor's block panel.
     * @returns A string representing the icon source (e.g., URL, data URI).
     */
    getIcon() {
      throw new Error("Method getIcon() must be implemented by the subclass");
    }
    /**
     * Gets the display name of the block shown to the user in the block panel.
     * Use `this.api.translate()` for localization.
     * @returns The localized block name string.
     */
    getName() {
      throw new Error("Method getName() must be implemented by the subclass");
    }
    /**
     * Retrieves the name of block in the block panel.
     * Can contain html markup
     * If not implemented by the subclass, getName() function will be used to display name in the block panel
     *
     * @return {string} The name of the block panel.
     */
    getSettingsPanelTitleHtml() {
      return "";
    }
    /**
     * Gets a short description of the block shown to the user, often as a tooltip in the block panel.
     * Use `this.api.translate()` for localization.
     * @returns The localized description string.
     */
    getDescription() {
      throw new Error("Method getDescription() must be implemented by the subclass");
    }
  };
  _Block4.REQUIRED_METHODS = ["getId", "getTemplate", "getIcon", "getName", "getDescription"];
  var Block2 = _Block4;
  var _BlockRenderer4 = class _BlockRenderer5 extends BaseValidatedClass2 {
    constructor() {
      super(_BlockRenderer5.REQUIRED_METHODS, _BlockRenderer5);
    }
    /**
     * @deprecated - use {@link getPreviewInnerHtml} instead
     */
    getPreviewHtml(_node) {
      return void 0;
    }
    /**
     * @description returns custom content to be displayed inside the {@link Block} root TD element
     */
    getPreviewInnerHtml(_node) {
      throw new Error("Method getPreviewInnerHtml() must be implemented by the subclass");
    }
  };
  _BlockRenderer4.REQUIRED_METHODS = ["getPreviewInnerHtml"];
  var BlockRenderer2 = _BlockRenderer4;
  var BlocksPanel3 = class {
    /**
     * Generates HTML representation for a block item
     * @param block - The block item to generate HTML for
     * @returns HTML string representation of the block or undefined if default representation should be used
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getBlockItemHtml(block) {
      return void 0;
    }
    /**
     * Determines whether a hint should be displayed for the block
     * @param block - The block item to check hint visibility for
     * @returns True if the hint should be visible, false otherwise
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    isBlockHintVisible(block) {
      return true;
    }
    /**
     * Determines whether a draggable handle should be displayed in modules panel
     * @returns True if the block panel should be reorderable
     */
    isPanelPlacementChangeEnabled() {
      return true;
    }
    /**
     * Gets the hint text for a block
     * @param block - The block item to get hint for
     * @returns The hint text for the block or undefined if default hint should be used
     */
    getBlockHint(block) {
      return {
        title: block.title,
        description: block.description
      };
    }
    /**
     * Generates HTML representation for the blocks panel header
     * @returns HTML string representation of the blocks panel header or undefined if header should not be shown
     */
    getBlocksPanelHeaderHtml() {
      return void 0;
    }
    /**
     * Generates HTML representation for the modules panel in collapsed state
     * @returns HTML string representation of the collapsed modules panel or undefined if default representation should be used
     */
    getModulesPanelCollapsedHtml() {
      return void 0;
    }
    /**
     * Determines whether a hint should be displayed for the collapsed modules panel
     * @returns True if the hint should be visible, false otherwise
     */
    isModulesPanelCollapsedHintVisible() {
      return true;
    }
    /**
     * Gets the custom delay for showing hints
     * @returns The delay in milliseconds or undefined to use the default delay
     */
    getHintDelay() {
      return void 0;
    }
    /**
     * Gets the hint text for a modules panel block
     * @returns The hint text for the modules panel or undefined if default hint should be used
     */
    getModulesPanelHint() {
      return void 0;
    }
    /**
     * Gets the icon name for the modules tab
     * @returns The icon name for the modules tab or undefined if default icon or text should be used
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getModulesTabIconName(modulesTab) {
      return void 0;
    }
  };
  var _ContextAction4 = class _ContextAction5 extends BaseValidatedClass2 {
    constructor() {
      super(_ContextAction5.REQUIRED_METHODS, _ContextAction5);
    }
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    getIcon() {
      throw new Error("Method getIcon() must be implemented by the subclass");
    }
    getLabel() {
      throw new Error("Method getLabel() must be implemented by the subclass");
    }
    onClick(_node) {
      throw new Error("Method onClick() must be implemented by the subclass");
    }
  };
  _ContextAction4.REQUIRED_METHODS = ["getId", "getIcon", "getLabel", "onClick"];
  var ContextAction2 = _ContextAction4;
  var ADD_CUSTOM_FONT_OPTION2 = "ADD_CUSTOM_FONT_OPTION";
  var AiAssistantValueType = /* @__PURE__ */ ((AiAssistantValueType2) => {
    AiAssistantValueType2["SUBJECT"] = "subject";
    AiAssistantValueType2["HIDDEN_PREHEADER"] = "hiddenPreheader";
    AiAssistantValueType2["TEXT_BLOCK"] = "textBlock";
    return AiAssistantValueType2;
  })(AiAssistantValueType || {});
  var containerAttributes2 = {
    widthPercent: "width-percent"
  };
  var emptyContainerAttributes2 = {
    ...containerAttributes2,
    blocks: "blocks"
  };
  var imageAttributes2 = {
    src: "src",
    alt: "alt",
    href: "href",
    width: "width",
    height: "height"
  };
  var buttonAttributes3 = {
    href: "href"
  };
  var BlockAttr2 = {
    EMPTY_CONTAINER: emptyContainerAttributes2,
    CONTAINER: containerAttributes2,
    BLOCK_IMAGE: imageAttributes2,
    BLOCK_BUTTON: buttonAttributes3
  };
  var ESD_BLOCK_BUTTON2 = "esd-block-button";
  var ESD_BLOCK_TEXT2 = "esd-block-text";
  var ESD_BLOCK_IMAGE2 = "esd-block-image";
  var ESD_BLOCK_STRUCTURE2 = "esd-structure";
  var ESD_BLOCK_VIDEO2 = "esd-block-video";
  var ESD_BLOCK_SOCIAL2 = "esd-block-social";
  var ESD_BLOCK_BANNER2 = "esd-block-banner";
  var ESD_BLOCK_TIMER2 = "esd-block-timer";
  var ESD_BLOCK_MENU2 = "esd-block-menu";
  var ESD_BLOCK_HTML2 = "esd-block-html";
  var ESD_BLOCK_SPACER2 = "esd-block-spacer";
  var ESD_BLOCK_CONTAINER2 = "esd-container-frame";
  var ESD_BLOCK_STRIPE2 = "esd-stripe";
  var ESD_BLOCK_FORM2 = "esd-amp-form";
  var BlockName = /* @__PURE__ */ ((BlockName2) => {
    BlockName2[BlockName2["BUTTON"] = ESD_BLOCK_BUTTON2] = "BUTTON";
    BlockName2[BlockName2["TEXT"] = ESD_BLOCK_TEXT2] = "TEXT";
    BlockName2[BlockName2["IMAGE"] = ESD_BLOCK_IMAGE2] = "IMAGE";
    BlockName2[BlockName2["STRUCTURE"] = ESD_BLOCK_STRUCTURE2] = "STRUCTURE";
    BlockName2[BlockName2["VIDEO"] = ESD_BLOCK_VIDEO2] = "VIDEO";
    BlockName2[BlockName2["SOCIAL"] = ESD_BLOCK_SOCIAL2] = "SOCIAL";
    BlockName2[BlockName2["BANNER"] = ESD_BLOCK_BANNER2] = "BANNER";
    BlockName2[BlockName2["TIMER"] = ESD_BLOCK_TIMER2] = "TIMER";
    BlockName2[BlockName2["MENU"] = ESD_BLOCK_MENU2] = "MENU";
    BlockName2[BlockName2["HTML"] = ESD_BLOCK_HTML2] = "HTML";
    BlockName2[BlockName2["SPACER"] = ESD_BLOCK_SPACER2] = "SPACER";
    BlockName2[BlockName2["CONTAINER"] = ESD_BLOCK_CONTAINER2] = "CONTAINER";
    return BlockName2;
  })(BlockName || {});
  var BlockSelector2 = ((BlockSelector22) => {
    BlockSelector22["BUTTON"] = `.${ESD_BLOCK_BUTTON2}`;
    BlockSelector22["TEXT"] = `.${ESD_BLOCK_TEXT2}`;
    BlockSelector22["IMAGE"] = `.${ESD_BLOCK_IMAGE2}`;
    BlockSelector22["STRUCTURE"] = `.${ESD_BLOCK_STRUCTURE2}`;
    BlockSelector22["VIDEO"] = `.${ESD_BLOCK_VIDEO2}`;
    BlockSelector22["SOCIAL"] = `.${ESD_BLOCK_SOCIAL2}`;
    BlockSelector22["BANNER"] = `.${ESD_BLOCK_BANNER2}`;
    BlockSelector22["TIMER"] = `.${ESD_BLOCK_TIMER2}`;
    BlockSelector22["MENU"] = `.${ESD_BLOCK_MENU2}`;
    BlockSelector22["HTML"] = `.${ESD_BLOCK_HTML2}`;
    BlockSelector22["SPACER"] = `.${ESD_BLOCK_SPACER2}`;
    BlockSelector22["CONTAINER"] = `.${ESD_BLOCK_CONTAINER2}`;
    BlockSelector22["STRIPE"] = `.${ESD_BLOCK_STRIPE2}`;
    BlockSelector22["FORM"] = `.${ESD_BLOCK_FORM2}`;
    return BlockSelector22;
  })(BlockSelector2 || {});
  var BlockType2 = /* @__PURE__ */ ((BlockType22) => {
    BlockType22["BLOCK_IMAGE"] = "BLOCK_IMAGE";
    BlockType22["BLOCK_TEXT"] = "BLOCK_TEXT";
    BlockType22["BLOCK_BUTTON"] = "BLOCK_BUTTON";
    BlockType22["BLOCK_SPACER"] = "BLOCK_SPACER";
    BlockType22["BLOCK_VIDEO"] = "BLOCK_VIDEO";
    BlockType22["BLOCK_SOCIAL"] = "BLOCK_SOCIAL";
    BlockType22["BLOCK_BANNER"] = "BLOCK_BANNER";
    BlockType22["BLOCK_TIMER"] = "BLOCK_TIMER";
    BlockType22["BLOCK_MENU"] = "BLOCK_MENU";
    BlockType22["BLOCK_MENU_ITEM"] = "BLOCK_MENU_ITEM";
    BlockType22["BLOCK_HTML"] = "BLOCK_HTML";
    BlockType22["BLOCK_AMP_CAROUSEL"] = "BLOCK_AMP_CAROUSEL";
    BlockType22["BLOCK_AMP_ACCORDION"] = "BLOCK_AMP_ACCORDION";
    BlockType22["BLOCK_AMP_FORM"] = "BLOCK_AMP_FORM";
    BlockType22["CONTAINER"] = "CONTAINER";
    BlockType22["FORM_CONTAINER"] = "FORM_CONTAINER";
    BlockType22["STRUCTURE"] = "STRUCTURE";
    BlockType22["STRIPE"] = "STRIPE";
    BlockType22["EMPTY_CONTAINER"] = "EMPTY_CONTAINER";
    BlockType22["CUSTOM_BLOCK_LINK"] = "CUSTOM_BLOCK_LINK";
    BlockType22["CUSTOM_BLOCK_IMAGE"] = "CUSTOM_BLOCK_IMAGE";
    BlockType22["CUSTOM_BLOCK_TEXT"] = "CUSTOM_BLOCK_TEXT";
    return BlockType22;
  })(BlockType2 || {});
  var GeneralControls2 = /* @__PURE__ */ ((GeneralControls22) => {
    GeneralControls22["ANCHOR_LINK_CONTAINER"] = "anchorLinkFormContainer";
    GeneralControls22["APPLY_CONDITION"] = "applyCondition";
    GeneralControls22["APPLY_CONDITION_SWITCHER"] = "applyConditionSwitcher";
    GeneralControls22["BACKGROUND_COLOR"] = "backgroundColor";
    GeneralControls22["BACKGROUND_IMAGE"] = "generalImageContainer";
    GeneralControls22["TEXT_COLOR"] = "textColor";
    GeneralControls22["TEXT_STYLE"] = "textStyle";
    GeneralControls22["TEXT_SIZE"] = "textSize";
    GeneralControls22["TEXT_LINE_SPACING"] = "textLineSpacing";
    GeneralControls22["TEXT_ALIGN"] = "textAlign";
    GeneralControls22["FIXED_HEIGHT_SWITCHER"] = "fixedHeightSwitcherForm";
    GeneralControls22["HIDDEN_NODE"] = "hiddenNode";
    GeneralControls22["SMART_BLOCK"] = "smartBlock";
    GeneralControls22["SYNCHRONIZED_MODULE"] = "synchronizedModuleForm";
    GeneralControls22["FONT_FAMILY"] = "generalFontFamilyForm";
    GeneralControls22["BLOCK_INTERNAL_INDENTS"] = "generalBlockInternalIndents";
    GeneralControls22["STRUCTURE_INTERNAL_INDENTS"] = "generalStructureInternalIndents";
    return GeneralControls22;
  })(GeneralControls2 || {});
  var BannerControls = /* @__PURE__ */ ((BannerControls2) => {
    BannerControls2["ALIGNMENT"] = "bannerAlignment";
    BannerControls2["ALT_TEXT"] = "bannerAltText";
    BannerControls2["ANCHOR_LINK_CONTAINER"] = "bannerAnchorLinkContainerForm";
    BannerControls2["ASPECT_RATIO"] = "bannerAspectRatioForm";
    BannerControls2["BACKGROUND_COLOR"] = "bannerBackgroundColor";
    BannerControls2["BACKGROUND_IMAGE_CONTAINER"] = "bannerBackgroundImageContainer";
    BannerControls2["SIZE"] = "bannerBlockBannerSize";
    BannerControls2["BLOCK_LINK"] = "bannerBlockLink";
    BannerControls2["CHILD_ROTATION"] = "bannerChildRotationForm";
    BannerControls2["CROP"] = "bannerCropForm";
    BannerControls2["FILTER"] = "bannerFilter";
    BannerControls2["EXTERNAL_INDENTS"] = "bannerExternalIndents";
    BannerControls2["MIME_TYPE"] = "bannerMimeTypeForm";
    BannerControls2["RESPONSIVE_IMAGE"] = "bannerResponsiveImageForm";
    return BannerControls2;
  })(BannerControls || {});
  var BannerChildControls = /* @__PURE__ */ ((BannerChildControls2) => {
    BannerChildControls2["ADDITIONAL_IMAGE"] = "bannerAdditionalImageForm";
    BannerChildControls2["ADDITIONAL_IMAGE_ASPECT_RATIO"] = "bannerAdditionalImageAspectRatioForm";
    BannerChildControls2["CHILD_COLOR"] = "bannerChildColorForm";
    BannerChildControls2["CHILD_FLIP"] = "bannerChildFlipForm";
    BannerChildControls2["CHILD_OPACITY"] = "bannerChildOpacityForm";
    BannerChildControls2["TEXT_ALIGNMENT"] = "bannerTextAlignmentForm";
    BannerChildControls2["TEXT_DIRECTION"] = "bannerTextDirectionForm";
    BannerChildControls2["TEXT_FONT"] = "bannerTextFontContainer";
    BannerChildControls2["TEXT_LETTER_CASE"] = "bannerTextLetterCaseForm";
    BannerChildControls2["TEXT_LINE_HEIGHT"] = "bannerTextLineHeightForm";
    BannerChildControls2["TEXT_STYLE"] = "bannerTextStyleForm";
    return BannerChildControls2;
  })(BannerChildControls || {});
  var ButtonControls2 = /* @__PURE__ */ ((ButtonControls22) => {
    ButtonControls22["ADJUST_TO_WIDTH"] = "adjustToWidth";
    ButtonControls22["ALIGNMENT"] = "buttonAlignment";
    ButtonControls22["BORDER"] = "buttonBorder";
    ButtonControls22["BORDER_RADIUS"] = "buttonBorderRadius";
    ButtonControls22["COLOR"] = "buttonColor";
    ButtonControls22["BUTTON_BLOCK_BACKGROUND_COLOR"] = "buttonBlockBackgroundColor";
    ButtonControls22["EXTERNAL_INDENTS"] = "buttonExternalIndents";
    ButtonControls22["FIXED_HEIGHT"] = "buttonFixedHeightForm";
    ButtonControls22["FONT_COLOR"] = "buttonFontColor";
    ButtonControls22["FONT_FAMILY"] = "buttonFontFamily";
    ButtonControls22["FONT_SIZE"] = "buttonFontSize";
    ButtonControls22["FONT_WEIGHT"] = "buttonFontWeight";
    ButtonControls22["ICON"] = "buttonIconContainer";
    ButtonControls22["ICON_ALIGN"] = "buttonIconAlign";
    ButtonControls22["ICON_INDENT"] = "buttonIconIndent";
    ButtonControls22["ICON_WIDTH"] = "buttonIconWidth";
    ButtonControls22["IMAGE"] = "buttonImageForm";
    ButtonControls22["INTERNAL_INDENTS"] = "buttonInternalIndents";
    ButtonControls22["LINK"] = "buttonLink";
    ButtonControls22["MIME_TYPE"] = "buttonMimeTypeForm";
    ButtonControls22["SWITCHER_HOVERED_STYLES"] = "buttonSwitcherHoveredStylesForm";
    ButtonControls22["TEXT"] = "buttonText";
    ButtonControls22["TEXT_STYLE_AND_COLOR"] = "buttonTextStyleAndColorForm";
    ButtonControls22["HOVERED_BORDER_COLOR"] = "hoveredStyleBorderButtonForm";
    ButtonControls22["HOVERED_COLOR"] = "hoveredButtonColorForm";
    ButtonControls22["HOVERED_TEXT_COLOR"] = "hoveredButtonTextColorForm";
    return ButtonControls22;
  })(ButtonControls2 || {});
  var TextControls2 = /* @__PURE__ */ ((TextControls22) => {
    TextControls22["HIDDEN_NODE"] = "hiddenNodeText";
    TextControls22["PARAGRAPH_STYLE"] = "paragraphStyleForm";
    TextControls22["ALIGN"] = "textAlignmentForm";
    TextControls22["ANCHOR_CONTAINER"] = "textAnchorForm";
    TextControls22["FONT_BACKGROUND_COLOR"] = "textBlockFontBackgroundColor";
    TextControls22["TEXT_BLOCK_BACKGROUND_COLOR"] = "textBlockBackgroundColor";
    TextControls22["FONT_COLOR"] = "textBlockFontColor";
    TextControls22["TEXT_BLOCK_FONT_FAMILY"] = "textBlockFontFamily";
    TextControls22["FONT_FAMILY"] = "textFontFamily";
    TextControls22["FONT_SIZE"] = "textBlockFontSize";
    TextControls22["FONT_WEIGHT"] = "textBlockFontWeight";
    TextControls22["DIRECTION"] = "textBlockDirectionForm";
    TextControls22["INSERT_FORM"] = "textBlockInsertForm";
    TextControls22["LETTER_SPACING"] = "textBlockLetterSpacing";
    TextControls22["LINK_DATA"] = "textBlockLinkDataForm";
    TextControls22["FORMAT"] = "textBlockTextFormatForm";
    TextControls22["FIXED_HEIGHT"] = "textFixedHeightForm";
    TextControls22["INTERNAL_INDENTS"] = "textInternalIndents";
    TextControls22["LINE_HEIGHT"] = "textLineHeightForm";
    TextControls22["MIME_TYPE"] = "textMimeTypeForm";
    TextControls22["NO_LINE_WRAPS"] = "textNoLineWrapsForm";
    return TextControls22;
  })(TextControls2 || {});
  var AmpFormControls = /* @__PURE__ */ ((AmpFormControls2) => {
    AmpFormControls2["AMP_FORM_HIDDEN_NODE"] = "ampFormHiddenNodeForm";
    AmpFormControls2["AMP_FORM_DATA_COLLECTION"] = "ampFormDataCollectionForm";
    AmpFormControls2["AMP_FORM_MIME_TYPE"] = "ampFormMimeTypeForm";
    AmpFormControls2["BACKGROUND_COLOR"] = "ampFormBackgroundColorForm";
    return AmpFormControls2;
  })(AmpFormControls || {});
  var VideoControls = /* @__PURE__ */ ((VideoControls2) => {
    VideoControls2["CUSTOM_THUMBNAIL_CONTAINER"] = "customThumbnailContainerForm";
    VideoControls2["METADATA_LINK"] = "metadataLink";
    VideoControls2["PLAY_BUTTON"] = "playButton";
    VideoControls2["ALIGNMENT"] = "videoAlignment";
    VideoControls2["ALT_TEXT"] = "videoAltText";
    VideoControls2["EXTERNAL_INDENTS"] = "videoExternalIndents";
    VideoControls2["FALLBACK_GIF"] = "videoFallbackGif";
    VideoControls2["MIME_TYPE"] = "videoMimeTypeForm";
    VideoControls2["MODE"] = "videoMode";
    VideoControls2["MODE_NOTICE"] = "videoModeNotice";
    VideoControls2["PLAYBACK"] = "videoPlayback";
    VideoControls2["RESPONSIVE"] = "videoResponsive";
    VideoControls2["SIZE"] = "videoSizeContainer";
    VideoControls2["SOURCE"] = "videoSource";
    return VideoControls2;
  })(VideoControls || {});
  var TimerControls = /* @__PURE__ */ ((TimerControls2) => {
    TimerControls2["ALIGNMENT"] = "timerAlignment";
    TimerControls2["ALT_TEXT"] = "timerAltText";
    TimerControls2["BACKGROUND_COLOR"] = "timerBackgroundColor";
    TimerControls2["DATE_TIME"] = "timeDateTime";
    TimerControls2["DIGITAL_LABELS"] = "timerDigitalLabels";
    TimerControls2["DIGITS_FONT_COLOR_CONTAINER"] = "timerDigitsFontColorContainer";
    TimerControls2["DIGITS_FONT_CONTAINER"] = "timerDigitsFontContainer";
    TimerControls2["DISPLAY_DAYS_SWITCHER"] = "timerDisplayDaysSwitcher";
    TimerControls2["EXPIRATION_IMAGE"] = "timerExpirationImage";
    TimerControls2["EXPIRATION_IMAGE_SWITCHER"] = "timerExpirationSwitcher";
    TimerControls2["EXTERNAL_INDENTS"] = "timerExternalIndents";
    TimerControls2["LABELS_CASE"] = "timerLabelsCase";
    TimerControls2["LABELS_FONT_COLOR_CONTAINER"] = "timerLabelsFontColorContainer";
    TimerControls2["LABELS_FONT_CONTAINER"] = "timerLabelsFontContainer";
    TimerControls2["LABEL_LANGUAGE"] = "timerLabelsLanguage";
    TimerControls2["LINK"] = "timerLink";
    TimerControls2["MIME_TYPE"] = "timerMimeTypeForm";
    TimerControls2["RESPONSIVE"] = "timerResponsive";
    TimerControls2["RETINA_DISPLAY_SUPPORT"] = "timerRetinaDisplaySupport";
    TimerControls2["SEPARATOR"] = "timerSeparator";
    TimerControls2["SEPARATOR_FONT_COLOR"] = "timerSeparatorFontColor";
    TimerControls2["SEPARATOR_FONT_CONTAINER"] = "timerSeparatorFontContainer";
    TimerControls2["SIZE"] = "timerSize";
    TimerControls2["TIME_ZONE"] = "timerTimeZone";
    return TimerControls2;
  })(TimerControls || {});
  var SpacerControls2 = /* @__PURE__ */ ((SpacerControls22) => {
    SpacerControls22["ALIGNMENT"] = "spacerAlignment";
    SpacerControls22["BORDER"] = "spacerBorder";
    SpacerControls22["EXTERNAL_INDENTS"] = "spacerExternalIndents";
    SpacerControls22["MIME_TYPE"] = "spacerMimeTypeForm";
    SpacerControls22["MODE"] = "spacerMode";
    SpacerControls22["SIZE"] = "spacerSize";
    SpacerControls22["BACKGROUND_COLOR"] = "spacerBackgroundColor";
    SpacerControls22["BACKGROUND_COLOR_LINE"] = "spacerBackgroundColorLine";
    return SpacerControls22;
  })(SpacerControls2 || {});
  var ImageControls2 = /* @__PURE__ */ ((ImageControls22) => {
    ImageControls22["ALT_TEXT"] = "altText";
    ImageControls22["LINK"] = "blockLink";
    ImageControls22["ALIGNMENT"] = "imageAlignment";
    ImageControls22["ANCHOR_LINK_CONTAINER"] = "imageAnchorLinkContainerForm";
    ImageControls22["BORDER_RADIUS"] = "imageBorderRadiusForm";
    ImageControls22["IMAGE"] = "imageImageForm";
    ImageControls22["EXTERNAL_INDENTS"] = "imageExternalIndents";
    ImageControls22["MIME_TYPE"] = "imageMimeTypeForm";
    ImageControls22["RESPONSIVE"] = "imageResponsive";
    ImageControls22["ROLLOVER_IMAGE"] = "imageRolloverImageForm";
    ImageControls22["ROLLOVER_SWITCHER"] = "imageRolloverSwitcherForm";
    ImageControls22["SIZE"] = "imageSizeContainer";
    return ImageControls22;
  })(ImageControls2 || {});
  var HTMLControls = /* @__PURE__ */ ((HTMLControls2) => {
    HTMLControls2["EXTERNAL_INDENTS"] = "htmlExternalIndents";
    HTMLControls2["MIME_TYPE"] = "htmlMimeTypeForm";
    return HTMLControls2;
  })(HTMLControls || {});
  var CustomLinkControls = /* @__PURE__ */ ((CustomLinkControls2) => {
    CustomLinkControls2["IMAGE"] = "customBlockImageForm";
    CustomLinkControls2["COLOR_FORM"] = "customLinkColorForm";
    CustomLinkControls2["HREF_FORM"] = "customLinkHrefForm";
    CustomLinkControls2["TEXT_FORM"] = "customLinkTextForm";
    CustomLinkControls2["UNDERLINE_FORM"] = "customLinkUnderlineForm";
    CustomLinkControls2["WORD_BREAK_FORM"] = "customLinkWordBreakForm";
    return CustomLinkControls2;
  })(CustomLinkControls || {});
  var CustomImageControls = /* @__PURE__ */ ((CustomImageControls2) => {
    CustomImageControls2["ALT_TEXT_FORM"] = "customBlockImageAltTextForm";
    CustomImageControls2["WITHOUT_LINK_FORM"] = "customBlockImageWithOutLinkForm";
    return CustomImageControls2;
  })(CustomImageControls || {});
  var CustomTextControls = /* @__PURE__ */ ((CustomTextControls2) => {
    CustomTextControls2["ALIGN"] = "customTextBlockTextAlign";
    CustomTextControls2["FONT_SIZE"] = "customTextFontSizeController";
    return CustomTextControls2;
  })(CustomTextControls || {});
  var SocialControls = /* @__PURE__ */ ((SocialControls2) => {
    SocialControls2["ICON_SIZE"] = "iconSize";
    SocialControls2["EXTERNAL_INDENTS"] = "socialExternalIndents";
    SocialControls2["ICON_SPACER"] = "socialIconsSpacer";
    SocialControls2["ICON_TYPE"] = "socialIconTypeForm";
    SocialControls2["ITEM"] = "socialItemForm";
    SocialControls2["ITEM_TEXT_CUSTOMIZATION"] = "socialItemTextCustomizationForm";
    SocialControls2["MIME_TYPE"] = "socialMimeTypeForm";
    SocialControls2["NETWORK_ALIGNMENT"] = "socialNetworkAlignment";
    SocialControls2["BACKGROUND_COLOR"] = "socialBackgroundColor";
    return SocialControls2;
  })(SocialControls || {});
  var MenuControls = /* @__PURE__ */ ((MenuControls2) => {
    MenuControls2["EXTERNAL_INDENTS"] = "menuExternalIndents";
    MenuControls2["ALIGNMENT"] = "menuAlignment";
    MenuControls2["RESPONSIVE_MENU"] = "menuResponsive";
    MenuControls2["FIT_TO_CONTAINER"] = "menuFitToContainer";
    MenuControls2["FONT_FAMILY"] = "menuFontFamily";
    MenuControls2["FONT_SIZE"] = "menuFontSize";
    MenuControls2["HIDDEN"] = "menuHidden";
    MenuControls2["ICONS_CONFIGURATION"] = "menuIconsConfiguration";
    MenuControls2["ITEMS"] = "menuItemsForm";
    MenuControls2["ITEMS_COUNT"] = "menuItemsCount";
    MenuControls2["ITEM_INTERNAL_INDENTS"] = "menuItemInternalIndents";
    MenuControls2["MIME_TYPE"] = "menuMimeTypeForm";
    MenuControls2["SEPARATE_ITEMS"] = "menuSeparateItems";
    MenuControls2["SEPARATE_ITEMS_COLOR_SWITCHER"] = "menuSeparateItemsColorSwitcher";
    MenuControls2["SEPARATOR"] = "menuSeparatorForm";
    MenuControls2["STYLES"] = "menuStylesForm";
    MenuControls2["TEXT_STYLE_AND_COLOR"] = "menuTextStyleAndColor";
    MenuControls2["TYPE_CONTAINER"] = "menuTypeContainerForm";
    return MenuControls2;
  })(MenuControls || {});
  var AccordionControls = /* @__PURE__ */ ((AccordionControls2) => {
    AccordionControls2["MIME_TYPE"] = "ampAccordionMimeTypeForm";
    AccordionControls2["ANIMATED_OPENING"] = "ampAccordionAnimatedOpeningForm";
    AccordionControls2["AUTO_COLLAPSING"] = "ampAccordionAutoCollapsingForm";
    AccordionControls2["BORDER_FORM"] = "ampAccordionBorderForm";
    AccordionControls2["FONT_FAMILY"] = "ampAccordionFontFamily";
    AccordionControls2["ICON_SIZE"] = "ampAccordionIconSizeForm";
    AccordionControls2["HIDDEN_NODE"] = "ampAccordionHiddenNodeForm";
    AccordionControls2["SECTIONS_FORM"] = "ampAccordionSectionsForm";
    AccordionControls2["SECTIONS_GAP_FORM"] = "ampAccordionSectionsGapForm";
    AccordionControls2["SECTIONS_MAIN_FORM"] = "ampAccordionSectionsMainForm";
    AccordionControls2["TITLES_BACKGROUND_COLOR"] = "ampAccordionTitlesBackgroundColor";
    AccordionControls2["TITLE_ALIGNMENT_FORM"] = "ampAccordionTitleAlignmentForm";
    AccordionControls2["TITLE_FONT_SIZE"] = "AmpAccordionTitleFontSizeController";
    AccordionControls2["TITLE_RADIUS"] = "ampAccordionTitleRadiusForm";
    AccordionControls2["TITLE_ICON_IMAGE"] = "ampAccordionTitleIconImageForm";
    AccordionControls2["TITLE_ICON_SWITCHER"] = "ampAccordionTitleIconSwitcherForm";
    AccordionControls2["TITLE_TEXT_STYLE_AND_COLOR"] = "AmpAccordionTitleTextStyleAndColorController";
    return AccordionControls2;
  })(AccordionControls || {});
  var CarouselControls = /* @__PURE__ */ ((CarouselControls2) => {
    CarouselControls2["MIME_TYPE"] = "ampCarouselMimeTypeForm";
    CarouselControls2["AUTOPLAY"] = "ampCarouselAutoplayForm";
    CarouselControls2["AUTOPLAY_DELAY"] = "ampCarouselDelayForm";
    CarouselControls2["HIDDEN_NODE"] = "ampCarouselHiddenNodeForm";
    CarouselControls2["LOOP"] = "ampCarouselLoopForm";
    CarouselControls2["SLIDES"] = "ampSlidesForm";
    CarouselControls2["SLIDE_ALT_TEXT"] = "ampSlideAltTextForm";
    CarouselControls2["SLIDE_IMAGE"] = "ampSlideImageForm";
    CarouselControls2["SLIDE_IMAGE_FIT"] = "ampCarouselSlideImageFitForm";
    CarouselControls2["SLIDE_LINK"] = "ampSlideLinkForm";
    CarouselControls2["SLIDE_RADIUS"] = "ampCarouselSlideRadiusForm";
    CarouselControls2["SLIDE_THUMBNAIL_SWITCHER"] = "ampCarouselSlideThumbnailSwitcherForm";
    CarouselControls2["THUMBNAIL_BORDER_STYLE"] = "ampCarouselThumbnailBorderStyleForm";
    CarouselControls2["THUMBNAIL_CONTAINER"] = "ampCarouselThumbnailContainerForm";
    CarouselControls2["THUMBNAIL_CUSTOM_REVIEW"] = "ampCarouselThumbnailCustomPreviewImageForm";
    CarouselControls2["THUMBNAIL_RADIUS"] = "ampCarouselThumbnailRadiusForm";
    CarouselControls2["THUMBNAIL_COLOR"] = "ampCarouselThumbnailColorForm";
    CarouselControls2["AMP_GENERAL_LINK"] = "AMP_GENERAL_LINK_CONTROLLER";
    CarouselControls2["AMP_GENERAL_LINK_SWITCHER"] = "AMP_GENERAL_LINK_SWITCHER";
    return CarouselControls2;
  })(CarouselControls || {});
  var StripeControls = /* @__PURE__ */ ((StripeControls2) => {
    StripeControls2["BORDER_FORM"] = "stripeBorderForm";
    StripeControls2["COLOR"] = "stripeColorForm";
    StripeControls2["CONTENT_COLOR"] = "stripeContentColor";
    StripeControls2["IMAGE_CONTAINER"] = "stripeImageContainerForm";
    StripeControls2["INTERNAL_INDENTS"] = "stripeInternalIndents";
    StripeControls2["MESSAGE_AREA"] = "stripeMessageAreaForm";
    StripeControls2["MIME_TYPE"] = "stripeMimeTypeForm";
    return StripeControls2;
  })(StripeControls || {});
  var StructureControls2 = /* @__PURE__ */ ((StructureControls22) => {
    StructureControls22["RESPONSIVE_STRUCTURE"] = "responsiveStructure";
    StructureControls22["BACKGROUND_COLOR"] = "structureBackgroundColor";
    StructureControls22["BORDER_RADIUS"] = "structureBorderRadiusForm";
    StructureControls22["CONTAINER_GAP"] = "structureContainerGap";
    StructureControls22["CONTAINER_INVERSION"] = "structureContainerInversion";
    StructureControls22["DYNAMIC_CONTAINERS"] = "structureDynamicContainers";
    StructureControls22["EXTERNAL_INDENTS"] = "structureExternalIndents";
    StructureControls22["IMAGE_CONTAINER"] = "structureImageContainerForm";
    StructureControls22["INTERNAL_INDENTS"] = "structureInternalIndents";
    StructureControls22["ITEM"] = "structureItem";
    StructureControls22["MIME_TYPE"] = "structureMimeType";
    StructureControls22["BORDER_FORM"] = "structureBorderForm";
    return StructureControls22;
  })(StructureControls2 || {});
  var ContainerControls2 = /* @__PURE__ */ ((ContainerControls22) => {
    ContainerControls22["BACKGROUND_COLOR"] = "containerBackgroundColorForm";
    ContainerControls22["BORDER_FORM"] = "containerBorderForm";
    ContainerControls22["BORDER_RADIUS"] = "containerBorderRadiusForm";
    ContainerControls22["EXTERNAL_INDENTS"] = "containerExternalIndentsForm";
    ContainerControls22["IMAGE_CONTAINER"] = "containerImageContainerForm";
    ContainerControls22["MIME_TYPE"] = "containerMimeTypeForm";
    ContainerControls22["DISPLAY_CONDITIONS"] = "displayConditions";
    ContainerControls22["HIDDEN_NODE"] = "containerHiddenNodeForm";
    return ContainerControls22;
  })(ContainerControls2 || {});
  var MessageSettingsControls = /* @__PURE__ */ ((MessageSettingsControls2) => {
    MessageSettingsControls2["GMAIL_PROMOTIONS_SWITCHER"] = "gmailPromotionsSwitcherForm";
    MessageSettingsControls2["GMAIL_PROMOTIONS_TAB"] = "gmailPromotionsTabForm";
    MessageSettingsControls2["HIDDEN_PRE_HEADER"] = "hiddenPreHeaderForm";
    MessageSettingsControls2["SUBJECT_TITLE"] = "subjectTitleForm";
    MessageSettingsControls2["UTM_PARAMETERS"] = "utmParametersForm";
    MessageSettingsControls2["UTM_PARAMETERS_CAMPAIGN"] = "utmParameterCampaignForm";
    MessageSettingsControls2["UTM_PARAMETERS_CUSTOM"] = "utmParametersCustomForm";
    MessageSettingsControls2["UTM_PARAMETERS_CUSTOM_ITEM"] = "utmParametersCustomItemForm";
    return MessageSettingsControls2;
  })(MessageSettingsControls || {});
  var GeneralStylesControls = /* @__PURE__ */ ((GeneralStylesControls2) => {
    GeneralStylesControls2["BUTTONS_ADJUST_TO_WIDTH_CONTAINER"] = "buttonsAdjustToWidthFormContainer";
    GeneralStylesControls2["BUTTONS_BORDER"] = "buttonsBorder";
    GeneralStylesControls2["BUTTONS_BORDER_RADIUS_CONTAINER"] = "buttonsBorderRadiusContainer";
    GeneralStylesControls2["BUTTONS_COLOR_CONTAINER"] = "buttonsColorContainer";
    GeneralStylesControls2["BUTTONS_FONT_FAMILY_CONTAINER"] = "buttonsFontFamilyContainer";
    GeneralStylesControls2["BUTTONS_FONT_SIZE_CONTAINER"] = "buttonsFontSizeFormContainer";
    GeneralStylesControls2["BUTTONS_HOVERED_BUTTON_STYLE"] = "buttonsHoveredButtonStyleForm";
    GeneralStylesControls2["BUTTONS_INTERNAL_INDENTS_CONTAINER"] = "buttonsInternalIndentsContainer";
    GeneralStylesControls2["BUTTONS_LETTER_SPACING_CONTAINER"] = "buttonsLetterSpacingContainer";
    GeneralStylesControls2["BUTTONS_OUTLOOK_SUPPORT_CONTAINER"] = "buttonsOutlookSupportContainer";
    GeneralStylesControls2["BUTTONS_TEXT_STYLE_AND_COLOR_CONTAINER"] = "buttonsTextStyleAndColorFormContainer";
    GeneralStylesControls2["DEFAULT_STRUCTURE_INTERNAL_INDENTS"] = "defaultStructureInternalIndents";
    GeneralStylesControls2["GENERAL_BACKGROUND_COLOR_CONTAINER"] = "generalBackgroundColorContainer";
    GeneralStylesControls2["GENERAL_IMAGE_CONTAINER"] = "generalImageContainer";
    GeneralStylesControls2["HEADINGS_FONT_FAMILY_CONTAINER"] = "headingsFontFamilyContainer";
    GeneralStylesControls2["HEADINGS_H1_CONTROLS_CONTAINER"] = "headingH1controlsContainer";
    GeneralStylesControls2["HEADINGS_H2_CONTROLS_CONTAINER"] = "headingH2controlsContainer";
    GeneralStylesControls2["HEADINGS_H3_CONTROLS_CONTAINER"] = "headingH3controlsContainer";
    GeneralStylesControls2["HEADINGS_H4_CONTROLS_CONTAINER"] = "headingH4controlsContainer";
    GeneralStylesControls2["HEADINGS_H5_CONTROLS_CONTAINER"] = "headingH5controlsContainer";
    GeneralStylesControls2["HEADINGS_H6_CONTROLS_CONTAINER"] = "headingH6controlsContainer";
    GeneralStylesControls2["HEADINGS_LETTER_SPACING_CONTAINER"] = "headingsLetterSpacingFormContainer";
    GeneralStylesControls2["HEADINGS_PARAGRAPH_BOTTOM_MARGIN"] = "headingsParagraphBottomMarginForm";
    GeneralStylesControls2["HEADINGS_TYPES_BUTTON_BAR"] = "headingsTypesButtonBarForm";
    GeneralStylesControls2["LISTS_STYLES"] = "listsStyles";
    GeneralStylesControls2["MARGIN_AROUND_MESSAGE"] = "marginAroundMessage";
    GeneralStylesControls2["MESSAGE_ALIGNMENT"] = "messageAlignment";
    GeneralStylesControls2["MESSAGE_CONTENT_WIDTH"] = "messageContentWidth";
    GeneralStylesControls2["RESPONSIVE_DESIGN"] = "responsiveDesign";
    GeneralStylesControls2["HIDE_IMAGE_DOWNLOAD_ICONS"] = "hideImageDownloadIcons";
    GeneralStylesControls2["DEFAULT_STYLES"] = "defaultStyles";
    GeneralStylesControls2["RIGHT_TO_LEFT_CONTAINER"] = "rightToLeftContainer";
    GeneralStylesControls2["STRIPES_CONTENT_CONTROLS_CONTAINER"] = "stripesContentControlsContainer";
    GeneralStylesControls2["STRIPES_FONT_FAMILY_CONTAINER"] = "stripesFontFamilyFormContainer";
    GeneralStylesControls2["STRIPES_FOOTER_CONTROLS_CONTAINER"] = "stripesFooterControlsContainer";
    GeneralStylesControls2["STRIPES_HEADER_CONTROLS_CONTAINER"] = "stripesHeaderControlsContainer";
    GeneralStylesControls2["STRIPES_INFO_AREA_CONTROLS_CONTAINER"] = "stripesInfoAreaControlsContainer";
    GeneralStylesControls2["STRIPES_LETTER_SPACING_CONTAINER"] = "stripesLetterSpacingFormContainer";
    GeneralStylesControls2["STRIPES_LINE_HEIGHT_CONTAINER"] = "stripesLineHeightFormContainer";
    GeneralStylesControls2["STRIPE_TYPES_BUTTON_BAR"] = "stripeTypesButtonBarForm";
    GeneralStylesControls2["UNDERLINE_LINKS_CONTAINER"] = "underlineLinksContainer";
    return GeneralStylesControls2;
  })(GeneralStylesControls || {});
  var BuiltInControlTypes2 = {
    [
      "BLOCK_BANNER"
      /* BLOCK_BANNER */
    ]: BannerControls,
    [
      "BLOCK_BUTTON"
      /* BLOCK_BUTTON */
    ]: ButtonControls2,
    [
      "BLOCK_TEXT"
      /* BLOCK_TEXT */
    ]: TextControls2,
    [
      "BLOCK_VIDEO"
      /* BLOCK_VIDEO */
    ]: VideoControls,
    [
      "BLOCK_TIMER"
      /* BLOCK_TIMER */
    ]: TimerControls,
    [
      "BLOCK_SPACER"
      /* BLOCK_SPACER */
    ]: SpacerControls2,
    [
      "BLOCK_IMAGE"
      /* BLOCK_IMAGE */
    ]: ImageControls2,
    [
      "BLOCK_HTML"
      /* BLOCK_HTML */
    ]: HTMLControls,
    [
      "BLOCK_SOCIAL"
      /* BLOCK_SOCIAL */
    ]: SocialControls,
    [
      "BLOCK_MENU"
      /* BLOCK_MENU */
    ]: MenuControls,
    [
      "BLOCK_AMP_FORM"
      /* BLOCK_AMP_FORM */
    ]: AmpFormControls,
    [
      "BLOCK_AMP_ACCORDION"
      /* BLOCK_AMP_ACCORDION */
    ]: AccordionControls,
    [
      "BLOCK_AMP_CAROUSEL"
      /* BLOCK_AMP_CAROUSEL */
    ]: CarouselControls,
    [
      "STRIPE"
      /* STRIPE */
    ]: StripeControls,
    [
      "STRUCTURE"
      /* STRUCTURE */
    ]: StructureControls2,
    [
      "CONTAINER"
      /* CONTAINER */
    ]: ContainerControls2,
    [
      "CUSTOM_BLOCK_LINK"
      /* CUSTOM_BLOCK_LINK */
    ]: CustomLinkControls,
    [
      "CUSTOM_BLOCK_IMAGE"
      /* CUSTOM_BLOCK_IMAGE */
    ]: CustomImageControls,
    [
      "CUSTOM_BLOCK_TEXT"
      /* CUSTOM_BLOCK_TEXT */
    ]: CustomTextControls,
    BANNER_CHILD: BannerChildControls,
    MESSAGE_SETTINGS: MessageSettingsControls,
    GENERAL_STYLES: GeneralStylesControls,
    GENERAL: GeneralControls2
  };
  var ContextActionType2 = /* @__PURE__ */ ((ContextActionType22) => {
    ContextActionType22["SAVE_AS_MODULE"] = "saveAsModule";
    ContextActionType22["IMPROVE_WITH_AI"] = "improveWithAI";
    ContextActionType22["MOVE"] = "move";
    ContextActionType22["COPY"] = "copy";
    ContextActionType22["REMOVE"] = "remove";
    ContextActionType22["CLEAR_CONTAINER"] = "clearContainer";
    ContextActionType22["EXTERNAL_DISPLAY_CONDITION"] = "externalDisplayCondition";
    return ContextActionType22;
  })(ContextActionType2 || {});
  var EditorStatePropertyType2 = /* @__PURE__ */ ((EditorStatePropertyType22) => {
    EditorStatePropertyType22["previewDeviceMode"] = "previewDeviceMode";
    EditorStatePropertyType22["panelPosition"] = "panelPosition";
    EditorStatePropertyType22["themeMode"] = "themeMode";
    return EditorStatePropertyType22;
  })(EditorStatePropertyType2 || {});
  var ElementLockCategory2 = /* @__PURE__ */ ((ElementLockCategory22) => {
    ElementLockCategory22["CONTENT"] = "content";
    ElementLockCategory22["STYLE"] = "style";
    return ElementLockCategory22;
  })(ElementLockCategory2 || {});
  var OrderableItemIconPosition2 = /* @__PURE__ */ ((OrderableItemIconPosition22) => {
    OrderableItemIconPosition22["TOP"] = "TOP";
    OrderableItemIconPosition22["LEFT"] = "LEFT";
    return OrderableItemIconPosition22;
  })(OrderableItemIconPosition2 || {});
  var PanelPosition = /* @__PURE__ */ ((PanelPosition2) => {
    PanelPosition2["BLOCKS_SETTINGS"] = "BLOCKS_SETTINGS";
    PanelPosition2["SETTINGS_BLOCKS"] = "SETTINGS_BLOCKS";
    return PanelPosition2;
  })(PanelPosition || {});
  var PopoverSide = /* @__PURE__ */ ((PopoverSide2) => {
    PopoverSide2["TOP"] = "top";
    PopoverSide2["RIGHT"] = "right";
    PopoverSide2["BOTTOM"] = "bottom";
    PopoverSide2["LEFT"] = "left";
    return PopoverSide2;
  })(PopoverSide || {});
  var ExtensionPopoverType = /* @__PURE__ */ ((ExtensionPopoverType2) => {
    ExtensionPopoverType2["AI_HIDDEN_PREHEADER"] = "aiHiddenPreheader";
    ExtensionPopoverType2["AI_SUBJECT"] = "aiSubject";
    ExtensionPopoverType2["AI_TEXT"] = "aiText";
    return ExtensionPopoverType2;
  })(ExtensionPopoverType || {});
  var PreviewDeviceMode2 = /* @__PURE__ */ ((PreviewDeviceMode22) => {
    PreviewDeviceMode22["DESKTOP"] = "DESKTOP";
    PreviewDeviceMode22["MOBILE"] = "MOBILE";
    return PreviewDeviceMode22;
  })(PreviewDeviceMode2 || {});
  var SettingsTab2 = /* @__PURE__ */ ((SettingsTab22) => {
    SettingsTab22["SETTINGS"] = "settings";
    SettingsTab22["STYLES"] = "styles";
    SettingsTab22["DATA"] = "data";
    return SettingsTab22;
  })(SettingsTab2 || {});
  var ThemeMode2 = /* @__PURE__ */ ((ThemeMode22) => {
    ThemeMode22["LIGHT"] = "LIGHT";
    ThemeMode22["DARK"] = "DARK";
    return ThemeMode22;
  })(ThemeMode2 || {});
  var UIElementAttributes2 = {
    name: "name",
    disabled: "disabled"
  };
  var buttonAttributes22 = {
    ...UIElementAttributes2,
    caption: "caption",
    icon: "icon"
  };
  var checkBoxAttributes2 = {
    ...UIElementAttributes2,
    caption: "caption"
  };
  var counterAttributes2 = {
    ...UIElementAttributes2,
    minValue: "min-value",
    maxValue: "max-value",
    step: "step",
    counterRangeEnabled: "counter-range-enabled",
    counterRangeHeight: "counter-range-height"
  };
  var datePickerAttributes2 = {
    ...UIElementAttributes2,
    placeholder: "placeholder",
    minDate: "min-date"
  };
  var labelAttributes2 = {
    ...UIElementAttributes2,
    text: "text",
    hint: "hint"
  };
  var messageAttributes2 = {
    ...UIElementAttributes2,
    type: "type",
    icon: "icon"
  };
  var radioButtonsAttributes2 = {
    ...UIElementAttributes2,
    buttons: "buttons"
  };
  var selectAttributes2 = {
    ...UIElementAttributes2,
    searchable: "searchable",
    multiSelect: "multi-select",
    placeholder: "placeholder",
    items: "items"
  };
  var fontFamilySelectAttributes2 = {
    ...selectAttributes2,
    addCustomFontOption: "add-custom-font-option"
  };
  var selectItemAttributes2 = {
    ...UIElementAttributes2,
    text: "text",
    value: "value"
  };
  var checkItemAttributes2 = {
    ...UIElementAttributes2,
    text: "text",
    hint: "hint",
    icon: "icon",
    value: "value"
  };
  var checkButtonsAttributes2 = {
    ...UIElementAttributes2,
    buttons: "buttons"
  };
  var radioItemAttributes2 = {
    ...UIElementAttributes2,
    text: "text",
    hint: "hint",
    icon: "icon",
    value: "value"
  };
  var textAttributes2 = {
    ...UIElementAttributes2,
    placeholder: "placeholder"
  };
  var richTextAttributes2 = {
    ...textAttributes2,
    hasMergeTagIcon: "has-merge-tag-icon",
    maxLength: "max-length",
    singleLine: "single-line"
  };
  var textAreaAttributes2 = {
    ...UIElementAttributes2,
    resizable: "resizable",
    placeholder: "placeholder"
  };
  var iconAttributes = {
    ...UIElementAttributes2,
    img: "img",
    src: "src",
    title: "title",
    imageClass: "image-class",
    hint: "hint",
    disabled: "disabled",
    isActive: "is-active",
    visibility: "visibility",
    transform: "transform"
  };
  var nestedControlAttributes2 = {
    ...UIElementAttributes2,
    controlId: "control-id"
  };
  var expandableAttributes2 = {
    ...UIElementAttributes2,
    expanded: "expanded"
  };
  var orderableAttributes2 = {
    ...UIElementAttributes2,
    icon: "icon",
    position: "position"
  };
  var orderableItemAttributes = {
    ...UIElementAttributes2
  };
  var orderableIconAttributes2 = {
    ...UIElementAttributes2,
    icon: "icon"
  };
  var repeatableAttributes2 = {
    ...UIElementAttributes2
  };
  var draggableBlockAttributes2 = {
    ...UIElementAttributes2,
    blockId: "block-id"
  };
  var ampFormServicePickerAttributes2 = {
    ...UIElementAttributes2
  };
  var MultipleSelectAttributes2 = {
    ...UIElementAttributes2,
    placeholder: "placeholder"
  };
  var UEAttr2 = {
    DEFAULT: UIElementAttributes2,
    BUTTON: buttonAttributes22,
    CHECKBOX: checkBoxAttributes2,
    CHECK_BUTTONS: checkButtonsAttributes2,
    COLOR: UIElementAttributes2,
    COUNTER: counterAttributes2,
    DATEPICKER: datePickerAttributes2,
    LABEL: labelAttributes2,
    MESSAGE: messageAttributes2,
    RADIO_BUTTONS: radioButtonsAttributes2,
    SELECTPICKER: selectAttributes2,
    FONT_FAMILY_SELECT: fontFamilySelectAttributes2,
    SWITCHER: UIElementAttributes2,
    TEXT: textAttributes2,
    RICH_TEXT: richTextAttributes2,
    TEXTAREA: textAreaAttributes2,
    ICON: iconAttributes,
    CHECK_ITEM: checkItemAttributes2,
    SELECT_ITEM: selectItemAttributes2,
    RADIO_ITEM: radioItemAttributes2,
    NESTED_CONTROL: nestedControlAttributes2,
    EXPANDABLE: expandableAttributes2,
    ORDERABLE: orderableAttributes2,
    ORDERABLE_ITEM: orderableItemAttributes,
    ORDERABLE_ICON: orderableIconAttributes2,
    REPEATABLE: repeatableAttributes2,
    DRAGGABLE_BLOCK: draggableBlockAttributes2,
    AMP_FORM_SERVICE_PICKER: ampFormServicePickerAttributes2,
    MULTIPLE_SELECT: MultipleSelectAttributes2
  };
  var UIElementType2 = /* @__PURE__ */ ((UIElementType22) => {
    UIElementType22["BUTTON"] = "UE-BUTTON";
    UIElementType22["CHECKBOX"] = "UE-CHECKBOX";
    UIElementType22["CHECK_BUTTONS"] = "UE-CHECK-BUTTONS";
    UIElementType22["COLOR"] = "UE-COLOR";
    UIElementType22["COUNTER"] = "UE-COUNTER";
    UIElementType22["DATEPICKER"] = "UE-DATEPICKER";
    UIElementType22["LABEL"] = "UE-LABEL";
    UIElementType22["MESSAGE"] = "UE-MESSAGE";
    UIElementType22["RADIO_BUTTONS"] = "UE-RADIO-BUTTONS";
    UIElementType22["SELECTPICKER"] = "UE-SELECT";
    UIElementType22["SWITCHER"] = "UE-SWITCHER";
    UIElementType22["TEXT"] = "UE-TEXT";
    UIElementType22["RICH_TEXT"] = "UE-RICH-TEXT";
    UIElementType22["TEXTAREA"] = "UE-TEXTAREA";
    UIElementType22["CHECK_ITEM"] = "UE-CHECK-ITEM";
    UIElementType22["RADIO_ITEM"] = "UE-RADIO-ITEM";
    UIElementType22["SELECT_ITEM"] = "UE-SELECT-ITEM";
    UIElementType22["ICON"] = "UE-ICON";
    UIElementType22["MERGETAGS"] = "UE-MERGETAGS";
    UIElementType22["FONT_FAMILY_SELECT"] = "UE-FONT-FAMILY-SELECT";
    UIElementType22["NESTED_CONTROL"] = "UE-NESTED-CONTROL";
    UIElementType22["EXPANDABLE"] = "UE-EXPANDABLE";
    UIElementType22["EXPANDABLE_HEADER"] = "UE-EXPANDABLE_HEADER";
    UIElementType22["EXPANDABLE_CONTENT"] = "UE-EXPANDABLE_CONTENT";
    UIElementType22["ORDERABLE"] = "UE-ORDERABLE";
    UIElementType22["ORDERABLE_ITEM"] = "UE-ORDERABLE-ITEM";
    UIElementType22["ORDERABLE_ICON"] = "UE-ORDERABLE-ICON";
    UIElementType22["REPEATABLE"] = "UE-REPEATABLE";
    UIElementType22["DRAGGABLE_BLOCK"] = "UE-DRAGGABLE-BLOCK";
    UIElementType22["AMP_FORM_SERVICE_PICKER"] = "UE-AMP-FORM-SERVICE-PICKER";
    UIElementType22["MULTIPLE_SELECT"] = "UE-MULTIPLE_SELECT";
    UIElementType22["SCROLLABLE"] = "UE-SCROLLABLE-CONTAINER";
    UIElementType22["POPUP_PANEL"] = "UE-POPUP-PANEL";
    return UIElementType22;
  })(UIElementType2 || {});
  var BuiltInControl2 = class {
    /**
     * @description returns map of nodes parent control operates on
     */
    getTargetNodes(root) {
      return [root];
    }
    /**
     * @description returns map of labels used by parent control UI
     */
    getLabels() {
      return void 0;
    }
    /**
     * @description returns custom description for parent modifications
     */
    getModificationDescription() {
      return void 0;
    }
    /**
     * @description returns custom modifications to be included in the parent control patch
     */
    getAdditionalModifications(_root) {
      return void 0;
    }
    /**
     * Determines whether the specified HTML node is visible.
     *
     * @param _node - The HTML node to evaluate for visibility, provided as an immutable object.
     * @return A boolean value indicating whether the node is visible. Returns `true` if the node is visible, otherwise `false`.
     */
    isVisible(_node) {
      return true;
    }
    /**
     * Element Lock category of this control. Return `undefined` (the default) to inherit the category of
     * the extended parent control — a control extending a style parent is governed by the style-lock
     * automatically. Override with an explicit {@link ElementLockCategory} only to change that.
     * @returns The Element Lock category, or `undefined` to inherit from the parent control.
     */
    getElementLockCategory() {
      return void 0;
    }
  };
  var ButtonBuiltInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const buttons = root.querySelectorAll(BlockSelector2.BUTTON);
      const button = root.asElement().hasClass(ESD_BLOCK_BUTTON2) ? [root] : [];
      return buttons.length ? buttons : button;
    }
  };
  var ButtonBorderRadiusBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].BORDER_RADIUS;
    }
    getLabels() {
      return void 0;
    }
  };
  var ButtonAlignBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].ALIGNMENT;
    }
  };
  var ButtonBackgroundColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.BACKGROUND_COLOR;
    }
  };
  var ButtonBlockBackgroundColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].BUTTON_BLOCK_BACKGROUND_COLOR;
    }
  };
  var ButtonBorderBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].BORDER;
    }
    getLabels() {
      return void 0;
    }
  };
  var ButtonColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].COLOR;
    }
  };
  var ButtonFitToContainerBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].ADJUST_TO_WIDTH;
    }
  };
  var ButtonFixedHeightBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].FIXED_HEIGHT;
    }
    getLabels() {
      return void 0;
    }
  };
  var ButtonFontFamilyBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].FONT_FAMILY;
    }
  };
  var ButtonHoverBorderColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].HOVERED_BORDER_COLOR;
    }
  };
  var ButtonHoverColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].HOVERED_COLOR;
    }
  };
  var ButtonHoverTextColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].HOVERED_TEXT_COLOR;
    }
  };
  var ButtonMarginsBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].EXTERNAL_INDENTS;
    }
  };
  var ButtonPaddingsBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].INTERNAL_INDENTS;
    }
  };
  var ButtonTextBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].TEXT;
    }
  };
  var ButtonTextSizeBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].FONT_SIZE;
    }
  };
  var ButtonTextStyleAndFontColorBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_BUTTON"
        /* BLOCK_BUTTON */
      ].TEXT_STYLE_AND_COLOR;
    }
    getLabels() {
      return void 0;
    }
  };
  var ButtonVisibilityBuiltInControl2 = class extends ButtonBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.HIDDEN_NODE;
    }
  };
  var ContainerBuiltInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const containers = root.querySelectorAll(BlockSelector2.CONTAINER);
      const container = root.asElement().hasClass(ESD_BLOCK_CONTAINER2) ? [root] : [];
      return containers.length ? containers : container;
    }
  };
  var ContainerBackgroundColorBuiltInControl2 = class extends ContainerBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "CONTAINER"
        /* CONTAINER */
      ].BACKGROUND_COLOR;
    }
  };
  var ContainerBackgroundImageBuiltInControl2 = class extends ContainerBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "CONTAINER"
        /* CONTAINER */
      ].IMAGE_CONTAINER;
    }
    getLabels() {
      return void 0;
    }
  };
  var ContainerBorderBuiltInControl2 = class extends ContainerBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "CONTAINER"
        /* CONTAINER */
      ].BORDER_FORM;
    }
    getLabels() {
      return void 0;
    }
  };
  var ContainerBorderRadiusBuiltInControl2 = class extends ContainerBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "CONTAINER"
        /* CONTAINER */
      ].BORDER_RADIUS;
    }
  };
  var ContainerVisibilityBuiltInControl2 = class extends ContainerBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "CONTAINER"
        /* CONTAINER */
      ].HIDDEN_NODE;
    }
  };
  var _Control4 = class _Control5 extends BaseValidatedClass2 {
    constructor() {
      super(_Control5.REQUIRED_METHODS, _Control5);
    }
    /**
     * @description Allows to determine if control should be visible or hidden in control panel.
     * Called on every node modification.
     */
    isVisible(_node) {
      return true;
    }
    /**
     * Optional hook called when the control is initially rendered.
     * Use this for setup tasks like attaching event listeners to the control's template elements.
     */
    onRender() {
    }
    /**
     * Optional cleanup hook called when the control is being destroyed.
     * Use this to remove event listeners or perform other cleanup tasks.
     */
    onDestroy() {
    }
    /**
     * Gets the unique identifier for this UI control type.
     * This ID is used for registration and referencing.
     * @returns A unique string ID.
     */
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    /**
     * Gets the HTML template string that defines the structure of this UI control,
     * typically containing one or more UI elements (e.g., `<UE-TEXT>`, `<UE-BUTTON>`).
     * @returns An HTML string.
     */
    getTemplate() {
      throw new Error("Method getTemplate() must be implemented by the subclass");
    }
    /**
     * Hook called whenever the underlying template node associated with this control's context
     * (e.g., the selected block's  HTMLnode) is updated.
     * Implement this to react to changes in the block/structure and update the control's UI elements accordingly.
     * @param node - The updated immutable HTML node representing the control's context.
     */
    onTemplateNodeUpdated(_node) {
    }
    /**
     * Lifecycle hook called when any part of the document template has changed.
     * This can be frequent; use cautiously for performance-sensitive operations.
     * @param _node - The immutable HTML node representing current node instance
     */
    onDocumentChanged(_node) {
    }
    /**
     * Element Lock category of this control. Under `preventContentEdit` the editor disables (and rejects
     * patches from) controls categorised as `content`; under `preventStyleEdit` — the `style` ones.
     * Defaults to {@link ElementLockCategory.CONTENT}; override and return {@link ElementLockCategory.STYLE}
     * for controls that edit visual styling so they are governed by the style-lock instead.
     * @returns The Element Lock category governing this control.
     */
    getElementLockCategory() {
      return "content";
    }
  };
  _Control4.REQUIRED_METHODS = ["getId", "getTemplate"];
  var Control2 = _Control4;
  var _GeneralPanelTab4 = class _GeneralPanelTab5 extends BaseValidatedClass2 {
    constructor() {
      super(_GeneralPanelTab5.REQUIRED_METHODS, _GeneralPanelTab5);
    }
    /**
     * Gets the unique identifier for this tab.
     * This ID is used for registration.
     * @returns A unique string ID.
     */
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    /**
     * Gets the icon key representing this tab in the header.
     * @returns A string representing the icon key from the IconsRegistry
     */
    getIcon() {
      throw new Error("Method getIcon() must be implemented by the subclass");
    }
    /**
     * Retrieves the index of the tab associated with the panel.
     * The index represents the position/order of the tab in the UI.
     *
     * @returns {number} The index of the tab.
     */
    getTabIndex() {
      throw new Error("Method getTabIndex() must be implemented by the subclass");
    }
    /**
     * Gets the display name of the tab shown to the user in the header hint.
     * Use `this.api.translate()` for localization.
     * @returns The localized tab name string.
     */
    getName() {
      throw new Error("Method getName() must be implemented by the subclass");
    }
    /**
     * Determines if the tab should be available for use in the editor.
     * Override to provide custom logic based on the editor state or configuration.
     * @returns True if the tab is enabled, false otherwise. Defaults to true.
     */
    isEnabled() {
      return true;
    }
    /**
     * Gets the HTML template string that defines the initial template of general tab.
     * @returns An HTML string.
     */
    getTemplate() {
      throw new Error("Method getTemplate() must be implemented by the subclass");
    }
    /**
     * Lifecycle hook called when any part of the document template has changed.
     * This can be frequent; use cautiously for performance-sensitive operations.
     */
    onDocumentChanged() {
    }
    /**
     * Optional hook called when the general panel tab is initially rendered.
     * Use this for setup tasks like attaching event listeners to the panel's template elements.
     */
    onRender() {
    }
    /**
     * Optional cleanup hook called when the general panel tab is being destroyed.
     */
    onDestroy() {
    }
  };
  _GeneralPanelTab4.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
  var GeneralPanelTab2 = _GeneralPanelTab4;
  var ImageBuiltInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const images = root.querySelectorAll(BlockSelector2.IMAGE);
      const image = root.asElement().hasClass(ESD_BLOCK_IMAGE2) ? [root] : [];
      return images.length ? images : image;
    }
  };
  var ImageAlignmentBuiltInControl2 = class extends ImageBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_IMAGE"
        /* BLOCK_IMAGE */
      ].ALIGNMENT;
    }
  };
  var ImageMarginsBuiltInControl2 = class extends ImageBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_IMAGE"
        /* BLOCK_IMAGE */
      ].EXTERNAL_INDENTS;
    }
  };
  var ImageSizeBuiltInControl2 = class extends ImageBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_IMAGE"
        /* BLOCK_IMAGE */
      ].SIZE;
    }
  };
  var ImageVisibilityBuiltInControl2 = class extends ImageBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.HIDDEN_NODE;
    }
  };
  var _ModulesPanelTab4 = class _ModulesPanelTab5 extends BaseValidatedClass2 {
    constructor() {
      super(_ModulesPanelTab5.REQUIRED_METHODS, _ModulesPanelTab5);
    }
    /**
     * Gets the unique identifier for this tab.
     * This ID is used for registration.
     * @returns A unique string ID.
     */
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    /**
     * Gets the icon key representing this tab in the header.
     * @returns A string representing the icon key from the IconsRegistry
     */
    getIcon() {
      throw new Error("Method getIcon() must be implemented by the subclass");
    }
    /**
     * Retrieves the index of the tab associated with the panel.
     * The index represents the position/order of the tab in the UI.
     *
     * @returns {number} The index of the tab.
     */
    getTabIndex() {
      throw new Error("Method getTabIndex() must be implemented by the subclass");
    }
    /**
     * Gets the display name of the tab shown to the user in the header hint.
     * Use `this.api.translate()` for localization.
     * @returns The localized tab name string.
     */
    getName() {
      throw new Error("Method getName() must be implemented by the subclass");
    }
    /**
     * Determines if the tab should be available for use in the editor.
     * Override to provide custom logic based on the editor state or configuration.
     * @returns True if the tab is enabled, false otherwise. Defaults to true.
     */
    isEnabled() {
      return true;
    }
    /**
     * Gets the HTML template string that defines the initial structure of this tab.
     * @returns An HTML string.
     */
    getTemplate() {
      throw new Error("Method getTemplate() must be implemented by the subclass");
    }
    /**
     * Optional hook called when the modules panel tab is initially rendered.
     * Use this for setup tasks like attaching event listeners to the panel's template elements.
     */
    onRender() {
    }
    /**
     * Lifecycle hook called when any part of the document template has changed.
     * This can be frequent; use cautiously for performance-sensitive operations.
     */
    onDocumentChanged() {
    }
  };
  _ModulesPanelTab4.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
  var ModulesPanelTab2 = _ModulesPanelTab4;
  var _SettingsPanelRegistry4 = class _SettingsPanelRegistry5 extends BaseValidatedClass2 {
    constructor() {
      super(_SettingsPanelRegistry5.REQUIRED_METHODS, _SettingsPanelRegistry5);
    }
    registerBlockControls(_blockControlsMap) {
      throw new Error("Method registerBlockControls() must be implemented by the subclass");
    }
    /**
     * Optional hook to place controls in the settings panel header of a block, next to the "level up" button.
     * Add the IDs of registered controls under the block ID; a control receives the selected node via
     * {@link Control.onTemplateNodeUpdated} and is shown only when its {@link Control.isVisible} returns true.
     * @param _blockHeaderControlsMap - Map of block ID to the IDs of controls shown in its settings panel header.
     * Empty by default.
     */
    registerBlockHeaderControls(_blockHeaderControlsMap) {
    }
  };
  _SettingsPanelRegistry4.REQUIRED_METHODS = ["registerBlockControls"];
  var SettingsPanelRegistry2 = _SettingsPanelRegistry4;
  var SettingsPanelTab2 = class _SettingsPanelTab3 {
    constructor(tabId, controls2) {
      this.tabId = tabId;
      this.controls = controls2.map(_SettingsPanelTab3.normalizeControl);
    }
    getTabId() {
      return this.tabId;
    }
    getLabel() {
      return this.label;
    }
    getControlsIds() {
      return this.controls.map((c) => c.id);
    }
    getControls() {
      return this.controls;
    }
    withLabel(label) {
      this.label = label;
      return this;
    }
    addControl(control, position) {
      const normalized = _SettingsPanelTab3.normalizeControl(control);
      if (position < 0) {
        this.controls.unshift(normalized);
      } else if (position > this.controls.length) {
        this.controls.push(normalized);
      } else {
        this.controls.splice(position, 0, normalized);
      }
      return this;
    }
    deleteControl(controlId) {
      const index = this.controls.findIndex((c) => c.id === controlId);
      if (index !== -1) {
        this.controls.splice(index, 1);
      }
    }
    static normalizeControl(control) {
      if (typeof control === "string") {
        return { id: control };
      }
      if (!control.id) {
        throw new Error("SettingsPanelTabControlConfig.id is required");
      }
      return {
        ...control,
        id: control.id
      };
    }
  };
  var SpacerBuildInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const spacers = root.querySelectorAll(BlockSelector2.SPACER);
      const spacer = root.asElement().hasClass(ESD_BLOCK_SPACER2) ? [root] : [];
      return spacers.length ? spacers : spacer;
    }
  };
  var SpacerBackgroundColorBuiltInControl2 = class extends SpacerBuildInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_SPACER"
        /* BLOCK_SPACER */
      ].BACKGROUND_COLOR;
    }
  };
  var SpacerMarginsBuiltInControl2 = class extends SpacerBuildInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_SPACER"
        /* BLOCK_SPACER */
      ].EXTERNAL_INDENTS;
    }
  };
  var StructureBuiltInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const structures = root.querySelectorAll(BlockSelector2.STRUCTURE);
      const structure = root.asElement().hasClass(ESD_BLOCK_STRUCTURE2) ? [root] : [];
      return structures.length ? structures : structure;
    }
  };
  var StructureAdaptBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "STRUCTURE"
        /* STRUCTURE */
      ].RESPONSIVE_STRUCTURE;
    }
    getLabels() {
      return void 0;
    }
  };
  var StructureBackgroundColorBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "STRUCTURE"
        /* STRUCTURE */
      ].BACKGROUND_COLOR;
    }
  };
  var StructureBackgroundImageBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "STRUCTURE"
        /* STRUCTURE */
      ].IMAGE_CONTAINER;
    }
    getLabels() {
      return void 0;
    }
  };
  var StructureBorderBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "STRUCTURE"
        /* STRUCTURE */
      ].BORDER_FORM;
    }
    getLabels() {
      return void 0;
    }
  };
  var StructureMarginsBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "STRUCTURE"
        /* STRUCTURE */
      ].EXTERNAL_INDENTS;
    }
  };
  var StructurePaddingsBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.STRUCTURE_INTERNAL_INDENTS;
    }
  };
  var StructureVisibilityBuiltInControl2 = class extends StructureBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.HIDDEN_NODE;
    }
  };
  var TextBuiltInControl2 = class extends BuiltInControl2 {
    getTargetNodes(root) {
      const texts = root.querySelectorAll(BlockSelector2.TEXT);
      const text = root.asElement().hasClass(ESD_BLOCK_TEXT2) ? [root] : [];
      return texts.length ? texts : text;
    }
  };
  var TextAlignBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.TEXT_ALIGN;
    }
  };
  var TextBlockBackgroundBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_TEXT"
        /* BLOCK_TEXT */
      ].TEXT_BLOCK_BACKGROUND_COLOR;
    }
  };
  var TextColorBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.TEXT_COLOR;
    }
  };
  var TextFixedHeightBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_TEXT"
        /* BLOCK_TEXT */
      ].FIXED_HEIGHT;
    }
    getLabels() {
      return void 0;
    }
  };
  var TextFontFamilyBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_TEXT"
        /* BLOCK_TEXT */
      ].FONT_FAMILY;
    }
  };
  var TextLineSpacingBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.TEXT_LINE_SPACING;
    }
  };
  var TextPaddingsBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2[
        "BLOCK_TEXT"
        /* BLOCK_TEXT */
      ].INTERNAL_INDENTS;
    }
  };
  var TextSizeBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.TEXT_SIZE;
    }
  };
  var TextStyleBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.TEXT_STYLE;
    }
  };
  var TextVisibilityBuiltInControl2 = class extends TextBuiltInControl2 {
    getParentControlId() {
      return BuiltInControlTypes2.GENERAL.HIDDEN_NODE;
    }
  };
  var Extension3 = class {
    constructor(options) {
      this.uiElements = [];
      this.controls = [];
      this.contextActions = [];
      this.blocks = [];
      this.generalPanelTabs = [];
      this.modulesPanelTabs = [];
      this.i18n = options?.i18n;
      this.styles = options?.styles;
      this.previewStyles = options?.previewStyles;
      this.uiElements = options?.uiElements ?? [];
      this.uiElementTagRegistry = options?.uiElementTagRegistry;
      this.controls = options?.controls ?? [];
      this.settingsPanelRegistry = options?.settingsPanelRegistry;
      this.contextActions = options?.contextActions ?? [];
      this.blocks = options?.blocks ?? [];
      this.generalPanelTabs = options?.generalPanelTabs ?? [];
      this.modulesPanelTabs = options?.modulesPanelTabs ?? [];
      this.externalSmartElementsLibrary = options?.externalSmartElementsLibrary;
      this.externalImageLibrary = options?.externalImageLibrary;
      this.externalImageLibraryTab = options?.externalImageLibraryTab;
      this.externalMergeTagsLibrary = options?.externalMergeTagsLibrary;
      this.externalAiAssistant = options?.externalAiAssistant;
      this.externalDisplayConditionsLibrary = options?.externalDisplayConditionsLibrary;
      this.externalVideoLibrary = options?.externalVideoLibrary;
      this.blocksPanel = options?.blocksPanel;
      this.iconsRegistry = options?.iconsRegistry;
      this.id = Math.random().toString(36).substring(2);
    }
    getI18n() {
      return this.i18n;
    }
    getStyles() {
      return this.styles;
    }
    getPreviewStyles() {
      return this.previewStyles;
    }
    getUiElements() {
      return this.uiElements;
    }
    getUiElementTagRegistry() {
      return this.uiElementTagRegistry;
    }
    getControls() {
      return this.controls;
    }
    getSettingsPanelRegistry() {
      return this.settingsPanelRegistry;
    }
    getContextActions() {
      return this.contextActions;
    }
    getBlocks() {
      return this.blocks;
    }
    getId() {
      return this.id;
    }
    getExternalSmartElementsLibrary() {
      return this.externalSmartElementsLibrary;
    }
    getExternalImageLibrary() {
      return this.externalImageLibrary;
    }
    getExternalImageLibraryTab() {
      return this.externalImageLibraryTab;
    }
    getExternalMergeTagsLibrary() {
      return this.externalMergeTagsLibrary;
    }
    getExternalAiAssistant() {
      return this.externalAiAssistant;
    }
    getExternalDisplayConditionsLibrary() {
      return this.externalDisplayConditionsLibrary;
    }
    getExternalVideoLibrary() {
      return this.externalVideoLibrary;
    }
    getBlocksPanel() {
      return this.blocksPanel;
    }
    getIconsRegistry() {
      return this.iconsRegistry;
    }
    getGeneralPanelTabs() {
      return this.generalPanelTabs;
    }
    getModulesPanelTabs() {
      return this.modulesPanelTabs;
    }
  };
  var ExtensionBuilder3 = class {
    constructor() {
      this.styles = [];
      this.uiElements = [];
      this.controls = [];
      this.contextActions = [];
      this.blocks = [];
      this.generalPanelTabs = [];
      this.modulesPanelTabs = [];
    }
    withLocalization(i18n) {
      this.i18n = i18n;
      return this;
    }
    /**
     * @deprecated Use addStyles() instead. This method will be removed in a future version.
     */
    withStyles(styles) {
      this.styles = [styles];
      return this;
    }
    addStyles(styles) {
      this.styles.push(styles);
      return this;
    }
    /**
     * @description defines custom developer styles to use inside the editor document preview
     */
    withPreviewStyles(styles) {
      this.previewStyles = styles;
      return this;
    }
    addContextAction(contextAction) {
      this.contextActions.push(contextAction);
      return this;
    }
    addUiElement(uiElement) {
      this.uiElements.push(uiElement);
      return this;
    }
    withUiElementTagRegistry(uiElementTagRegistry) {
      this.uiElementTagRegistry = uiElementTagRegistry;
      return this;
    }
    addControl(control) {
      this.controls.push(control);
      return this;
    }
    withSettingsPanelRegistry(settingsPanelRegistry) {
      this.settingsPanelRegistry = settingsPanelRegistry;
      return this;
    }
    withExternalSmartElementsLibrary(externalSmartElementsLibrary2) {
      this.externalSmartElementsLibrary = externalSmartElementsLibrary2;
      return this;
    }
    withExternalImageLibrary(externalImageLibrary) {
      this.externalImageLibrary = externalImageLibrary;
      return this;
    }
    withExternalImageLibraryTab(externalImageLibraryTab) {
      this.externalImageLibraryTab = externalImageLibraryTab;
      return this;
    }
    withExternalMergeTagsLibrary(externalMergeTagsLibrary) {
      this.externalMergeTagsLibrary = externalMergeTagsLibrary;
      return this;
    }
    withExternalAiAssistant(externalAiAssistant2) {
      this.externalAiAssistant = externalAiAssistant2;
      return this;
    }
    withExternalDisplayCondition(externalDisplayCondition) {
      this.externalDisplayConditionsLibrary = externalDisplayCondition;
      return this;
    }
    withExternalVideosLibrary(externalVideoLibrary) {
      this.externalVideoLibrary = externalVideoLibrary;
      return this;
    }
    withBlocksPanel(blocksPanel) {
      this.blocksPanel = blocksPanel;
      return this;
    }
    addBlock(block) {
      this.blocks.push(block);
      return this;
    }
    withIconsRegistry(iconsRegistry) {
      this.iconsRegistry = iconsRegistry;
      return this;
    }
    addGeneralPanelTab(tab) {
      this.generalPanelTabs.push(tab);
      return this;
    }
    addModulesPanelTab(tab) {
      this.modulesPanelTabs.push(tab);
      return this;
    }
    build() {
      return new Extension3({
        i18n: this.i18n,
        styles: this.styles.map((style) => style.trim()).join("\n"),
        uiElements: this.uiElements,
        uiElementTagRegistry: this.uiElementTagRegistry,
        controls: this.controls,
        settingsPanelRegistry: this.settingsPanelRegistry,
        contextActions: this.contextActions,
        blocks: this.blocks,
        externalSmartElementsLibrary: this.externalSmartElementsLibrary,
        externalImageLibrary: this.externalImageLibrary,
        previewStyles: this.previewStyles,
        externalAiAssistant: this.externalAiAssistant,
        externalDisplayConditionsLibrary: this.externalDisplayConditionsLibrary,
        externalVideoLibrary: this.externalVideoLibrary,
        blocksPanel: this.blocksPanel,
        iconsRegistry: this.iconsRegistry,
        externalImageLibraryTab: this.externalImageLibraryTab,
        externalMergeTagsLibrary: this.externalMergeTagsLibrary,
        generalPanelTabs: this.generalPanelTabs,
        modulesPanelTabs: this.modulesPanelTabs
      });
    }
  };
  var _ExternalAiAssistant4 = class _ExternalAiAssistant5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalAiAssistant5.REQUIRED_METHODS, _ExternalAiAssistant5);
    }
    openAiAssistant(_options) {
      throw new Error("Method openAiAssistant() must be implemented by the subclass");
    }
  };
  _ExternalAiAssistant4.REQUIRED_METHODS = ["openAiAssistant"];
  var ExternalAiAssistant2 = _ExternalAiAssistant4;
  var _ExternalDisplayConditionsLibrary4 = class _ExternalDisplayConditionsLibrary5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalDisplayConditionsLibrary5.REQUIRED_METHODS, _ExternalDisplayConditionsLibrary5);
    }
    /**
     * Retrieves the name of the category.
     *
     * @return {string} The name of the category.
     */
    getCategoryName() {
      throw new Error("Method getCategoryName() must be implemented by the subclass");
    }
    /**
     * Opens a popup dialog for creating or updating a display condition.
     *
     * @param {DisplayCondition} _currentCondition - The currently selected display condition to edit.
     * @param {ExternalDisplayConditionSelectedCB} _successCallback - Callback executed with the updated or newly created condition upon success.
     * @param {() => void} _cancelCallback - Callback executed when the dialog is closed without making changes.
     */
    openExternalDisplayConditionsDialog(_currentCondition, _successCallback, _cancelCallback) {
      throw new Error("Method openExternalDisplayConditionsDialog() must be implemented by the subclass");
    }
    /**
     * Determines if the context action associated with this library is enabled.
     *
     * @returns {boolean} `true` if the context action is enabled, otherwise `false`.
     */
    getIsContextActionEnabled() {
      throw new Error("Method getIsContextActionEnabled() must be implemented by the subclass");
    }
    /**
     * Retrieves the index of the context action associated with this library.
     * The index represents the position/order of the action in the UI.
     *
     * @returns {number} The index of the context action.
     */
    getContextActionIndex() {
      throw new Error("Method getContextActionIndex() must be implemented by the subclass");
    }
  };
  _ExternalDisplayConditionsLibrary4.REQUIRED_METHODS = ["getCategoryName", "openExternalDisplayConditionsDialog"];
  var ExternalDisplayConditionsLibrary2 = _ExternalDisplayConditionsLibrary4;
  var _ExternalImageLibrary4 = class _ExternalImageLibrary5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalImageLibrary5.REQUIRED_METHODS, _ExternalImageLibrary5);
    }
    openImageLibrary(_currentImageUrl, _onImageSelectCallback, _onCancelCallback) {
      throw new Error("Method openImageLibrary() must be implemented by the subclass");
    }
  };
  _ExternalImageLibrary4.REQUIRED_METHODS = ["openImageLibrary"];
  var ExternalImageLibrary = _ExternalImageLibrary4;
  var _ExternalImageLibraryTab4 = class _ExternalImageLibraryTab5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalImageLibraryTab5.REQUIRED_METHODS, _ExternalImageLibraryTab5);
    }
    /**
     * @description Returns the translated name/label for the tab
     * @returns Translation key or text to display as tab label
     */
    getName() {
      throw new Error("Method getName() must be implemented by the subclass");
    }
    /**
     * @description Opens the external image library tab and provides a container for rendering
     * @param _container - DOM element container where the external library UI should be rendered
     * @param _onImageSelectCallback - Callback to invoke when an image is selected
     * @param _selectedNode - (Optional) Selected node for which the gallery is being opened
     */
    openImageLibraryTab(_container, _onImageSelectCallback, _selectedNode) {
      throw new Error("Method openImageLibraryTab() must be implemented by the subclass");
    }
  };
  _ExternalImageLibraryTab4.REQUIRED_METHODS = ["getName", "openImageLibraryTab"];
  var ExternalImageLibraryTab2 = _ExternalImageLibraryTab4;
  var _ExternalMergeTagsLibrary4 = class _ExternalMergeTagsLibrary5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalMergeTagsLibrary5.REQUIRED_METHODS, _ExternalMergeTagsLibrary5);
    }
    openMergeTagsLibrary(_currentValue, _onSelectCallback, _onCancelCallback, _context) {
      throw new Error("Method openMergeTagsLibrary() must be implemented by the subclass");
    }
  };
  _ExternalMergeTagsLibrary4.REQUIRED_METHODS = ["openMergeTagsLibrary"];
  var ExternalMergeTagsLibrary3 = _ExternalMergeTagsLibrary4;
  var _ExternalSmartElementsLibrary4 = class _ExternalSmartElementsLibrary5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalSmartElementsLibrary5.REQUIRED_METHODS, _ExternalSmartElementsLibrary5);
    }
    openSmartElementsLibrary(_onDataSelectCallback, _onCancelCallback) {
      throw new Error("Method openSmartElementsLibrary() must be implemented by the subclass");
    }
  };
  _ExternalSmartElementsLibrary4.REQUIRED_METHODS = ["openSmartElementsLibrary"];
  var ExternalSmartElementsLibrary2 = _ExternalSmartElementsLibrary4;
  var _ExternalVideosLibrary4 = class _ExternalVideosLibrary5 extends BaseValidatedClass2 {
    constructor() {
      super(_ExternalVideosLibrary5.REQUIRED_METHODS, _ExternalVideosLibrary5);
    }
    openExternalVideosLibraryDialog(_currentValue, _successCallback, _cancelCallback) {
      throw new Error("Method openExternalVideosLibraryDialog() must be implemented by the subclass");
    }
  };
  _ExternalVideosLibrary4.REQUIRED_METHODS = ["openExternalVideosLibraryDialog"];
  var ExternalVideosLibrary = _ExternalVideosLibrary4;
  var _IconsRegistry4 = class _IconsRegistry5 extends BaseValidatedClass2 {
    constructor() {
      super(_IconsRegistry5.REQUIRED_METHODS, _IconsRegistry5);
    }
    registerIconsSvg(_iconsMap) {
      throw new Error("Method registerIconsSvg() must be implemented by the subclass");
    }
  };
  _IconsRegistry4.REQUIRED_METHODS = ["registerIconsSvg"];
  var IconsRegistry2 = _IconsRegistry4;
  var ModificationDescription3 = class {
    constructor(key) {
      this.hidden = false;
      this.key = key;
    }
    withParams(params) {
      this.params = params;
      return this;
    }
    /**
     * Marks the modification as a background change.
     *
     * @description
     * The modification is applied to the template as usual, but the patch it produces is kept out of
     * the version history UI and out of undo/redo, so the user never sees (nor can accidentally undo)
     * a change they did not make. The change still belongs to the document, so restoring an older
     * version keeps it consistent with the rest of the template.
     *
     * The patch is saved like any other, but the host application is not notified about it: the
     * `onDataChanged` callback stays silent for background modifications. Do not rely on it to track
     * changes an extension makes this way.
     *
     * @summary Hides the modification from version history and undo/redo.
     *
     * @param hidden - Pass false to keep the modification visible. Defaults to true.
     * @returns The current ModificationDescription instance for method chaining.
     */
    asHidden(hidden = true) {
      this.hidden = hidden;
      return this;
    }
    /**
     * Tells whether the modification was marked as a background change via {@link asHidden}.
     *
     * @returns True when the produced patch must stay out of version history and undo/redo.
     */
    isHidden() {
      return this.hidden;
    }
    getValue() {
      return {
        key: this.key,
        params: this.params
      };
    }
  };
  var _UIElement4 = class _UIElement5 extends BaseValidatedClass2 {
    constructor() {
      super(_UIElement5.REQUIRED_METHODS, _UIElement5);
    }
    /**
     * Called when the UI element should render its content into the provided container.
     * @param container - The HTMLElement where the UI element should be rendered.
     */
    onRender(_container) {
      throw new Error("Method onRender() must be implemented by the subclass");
    }
    /**
     * Optional cleanup hook called when the UI element is being destroyed.
     * Use this to remove event listeners or perform other cleanup tasks.
     */
    onDestroy() {
    }
    /**
     * Optional method to get the current value of the UI element.
     * Implement this if the element manages a state or value (e.g., input fields).
     * @returns The current value of the element.
     */
    getValue() {
    }
    /**
     * Optional method to set the value of the UI element.
     * Implement this if the element manages a state or value and needs to be updated externally.
     * @param value - The new value to set.
     */
    setValue(_value) {
    }
    /**
     * @description Optional hook called when one of the element's supported attributes ({@link UEAttr}) gets updated externally.
     * Implement this to react to attribute changes (e.g., visibility, disabled state).
     * @param name - The name of the attribute that was updated.
     * @param value - The new value of the attribute.
     */
    onAttributeUpdated(_name, _value) {
    }
    /**
     * Gets the unique identifier for this UI element type.
     * This ID is used for registration and referencing within controls.
     * @returns A unique string ID.
     */
    getId() {
      throw new Error("Method getId() must be implemented by the subclass");
    }
    /**
     * Gets the HTML template string that defines the structure of this UI element.
     * @returns An HTML string.
     */
    getTemplate() {
      throw new Error("Method getTemplate() must be implemented by the subclass");
    }
  };
  _UIElement4.REQUIRED_METHODS = ["onRender", "getId", "getTemplate"];
  var UIElement2 = _UIElement4;
  var _UIElementTagRegistry4 = class _UIElementTagRegistry5 extends BaseValidatedClass2 {
    constructor() {
      super(_UIElementTagRegistry5.REQUIRED_METHODS, _UIElementTagRegistry5);
    }
    registerUiElements(_uiElementsTagsMap) {
      throw new Error("Method registerUiElements() must be implemented by the subclass");
    }
  };
  _UIElementTagRegistry4.REQUIRED_METHODS = ["registerUiElements"];
  var UIElementTagRegistry2 = _UIElementTagRegistry4;
  return cjs;
}
var cjsExports = /* @__PURE__ */ requireCjs();
const BLOCK_ID$p = "e2e-cjs-block";
class E2eCjsBlock extends cjsExports.Block {
  getId() {
    return BLOCK_ID$p;
  }
  getIcon() {
    return "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
  }
  getName() {
    return this.api.translate("E2E CJS Block");
  }
  getDescription() {
    return this.api.translate("E2E CJS Library Build Block");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td class="esd-${BLOCK_ID$p}"><h1>E2E CJS</h1></td>`;
  }
}
const cjsLib = new cjsExports.ExtensionBuilder().addBlock(E2eCjsBlock).build();
const EMPTY_CONTAINER_ID = "empty-container-extension";
const CONTAINER_ID$3 = "container-extension";
class EmptyContainerExtension extends Block$1 {
  getId() {
    return EMPTY_CONTAINER_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Empty Container Extension");
  }
  getDescription() {
    return this.api.translate("Empty Container Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    return `<td align="left" width="560" class="esd-container-frame">
              <h3>Empty Container Extension</h3>
              <table cellpadding="0" cellspacing="0" role="presentation" width="100%">
                <tbody>
                  <tr>
                    <td align="center" class="esd-empty-container" style="display: none"></td>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return true;
  }
}
let ContainerExtension$3 = class ContainerExtension extends Block$1 {
  getId() {
    return CONTAINER_ID$3;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Container Extension");
  }
  getDescription() {
    return this.api.translate("Container Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    const { CONTAINER: CONTAINER2, BLOCK_TEXT } = BlockType;
    return `<${CONTAINER2}><${BLOCK_TEXT}><p>Hello world!</p></${BLOCK_TEXT}></${CONTAINER2}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
};
const containerExtension = new ExtensionBuilder$1().addBlock(EmptyContainerExtension).addBlock(ContainerExtension$3).build();
const SINGLE_CONTAINER$1 = "single-container";
const CONTAINERS_ROW$1 = "containers-row";
const CONTAINERS_ROW2$1 = "containers-row2";
const CONTAINERS_ROW3 = "containers-row3";
const CONTAINERS_COLUMN$1 = "containers-column";
let BaseBlockExtension$3 = class BaseBlockExtension extends Block$1 {
  constructor(id, name, icon2) {
    super();
    this.id = id;
    this.name = name;
    this.icon = icon2;
  }
  getId() {
    return this.id;
  }
  getIcon() {
    return this.icon;
  }
  getName() {
    return this.api.translate(this.name);
  }
  getDescription() {
    return this.api.translate(`${this.name} description`);
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return false;
  }
  getTemplate() {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  _getImageBlock(url) {
    const tag = BlockType.BLOCK_IMAGE;
    const attrs = BlockAttr.BLOCK_IMAGE;
    return `<${tag} ${attrs.src}="${url}" ${attrs.alt}="Image block" ${attrs.href}="https://google.com"></${tag}>`;
  }
  _getTextBlock(content) {
    const tag = BlockType.BLOCK_TEXT;
    return `<${tag}>${content}</${tag}>`;
  }
  _getButtonBlock(content) {
    const tag = BlockType.BLOCK_BUTTON;
    const attrs = BlockAttr.BLOCK_BUTTON;
    return `<${tag} ${attrs.href}="https://google.com">${content}</${tag}>`;
  }
  _getContainer(content, width = void 0, marginLeft = 0, marginTop = 0) {
    const tag = BlockType.CONTAINER;
    const attrs = BlockAttr.CONTAINER;
    return `<${tag} ${`${attrs.widthPercent}="${width}"`}
                    ${marginLeft || marginTop ? `style="margin-left: ${marginLeft}%; margin-top: ${marginTop}px;"` : ""}>
                    ${content}    
            </${tag}>`;
  }
};
let SingleContainer$1 = class SingleContainer extends BaseBlockExtension$3 {
  constructor() {
    super(SINGLE_CONTAINER$1, "Single container", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Single container</h3>
              ${this._getContainer(this._getButtonBlock("Hello!"))}
            </td>`;
  }
};
let ContainersRow$1 = class ContainersRow extends BaseBlockExtension$3 {
  constructor() {
    super(CONTAINERS_ROW$1, "Containers row with custom content", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers row with custom content</h3>
              ${this._getContainer("<tr><td>custom html <b>1</b></td></tr>", 30)}
              ${this._getContainer("<tr><td>custom html <b>2</b></td></tr>", 65, 4)}
            </td>`;
  }
};
let ContainersRow2$1 = class ContainersRow2 extends BaseBlockExtension$3 {
  constructor() {
    super(CONTAINERS_ROW2$1, "Containers row with standard content", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers row with standard content</h3>
              ${this._getContainer(this._getTextBlock("<p><b>Hello!</b></p>"), 30)}
              ${this._getContainer(this._getImageBlock("https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png"), 65, 4)}
            </td>`;
  }
};
class ContainersRow3 extends BaseBlockExtension$3 {
  constructor() {
    super(CONTAINERS_ROW3, "Containers row with custom content in between", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers row with custom content in between</h3>
              ${this._getContainer(this._getTextBlock("<p><b>Hello!</b></p>"), 30)}
              <span class="es-left" style="font-weight: bold; color: red; border: 1px solid green; padding: 5px; margin-left: 4%;">Custom Content</span>
              ${this._getContainer(this._getImageBlock("https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png"), 30, 4)}
            </td>`;
  }
}
let ContainersColumn$1 = class ContainersColumn extends BaseBlockExtension$3 {
  constructor() {
    super(CONTAINERS_COLUMN$1, "Containers column", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers column</h3>
              ${this._getContainer(this._getButtonBlock("Hello!"), 100)}
              ${this._getContainer(this._getTextBlock("<p><b>Hello!</b></p>"), 100, 0, 20)}
            </td>`;
  }
};
const containerLayouts = new ExtensionBuilder$1().addBlock(SingleContainer$1).addBlock(ContainersRow$1).addBlock(ContainersRow2$1).addBlock(ContainersRow3).addBlock(ContainersColumn$1).build();
const BLOCK_ID$o = "test-block-extension";
const CONTROL_ID$f = "CONTROL_ID1";
let PanelRegistry$P = class PanelRegistry3 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$o] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$f])];
  }
};
class BlockControl extends Control$1 {
  getId() {
    return CONTROL_ID$f;
  }
  getTemplate() {
    const tag = UIElementType$1.SELECTPICKER;
    const list = [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc vel bibendum bibendum, nisl nunc bibendum nisl, vel bibendum nisl nunc vel bibendum nisl.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc vel bibendum bibendum, nisl nunc bibendum nisl, vel bibendum nisl nunc vel bibendum nisl. 2"
    ];
    return `<div class="container e2e-elements-container">
                <${tag}>
                    ${Object.values(list).map((item) => this._getSelectItem(item)).join("")}
                </${tag}>
            </div>`;
  }
  _getSelectItem(item) {
    const tag = UIElementType$1.SELECT_ITEM;
    const attr = UEAttr$1.SELECT_ITEM;
    return `<${tag} ${attr.text}="${item}" ${attr.value}="${item}"></${tag}>`;
  }
}
class BlockExtensionCustomBlockBasic extends Block$1 {
  getId() {
    return BLOCK_ID$o;
  }
  getIcon() {
    return "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
  }
  getName() {
    return this.api.translate("Test Block Extension");
  }
  getDescription() {
    return this.api.translate("Test Block Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  getTemplate() {
    return "<td><h1>Test block extension</h1></td>";
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  onCopy(modifier) {
    modifier.setAttribute("data-copied", "true");
  }
}
const customBlockBasic = new ExtensionBuilder$1().addControl(BlockControl).withSettingsPanelRegistry(PanelRegistry$P).addBlock(BlockExtensionCustomBlockBasic).build();
const BLOCK_ID$n = "test-context-action-block-extension";
const CONTEXT_ACTION_ID$1 = "test-block-context-action";
class BlockExtensionCustomBlockWithCustomContextAction extends Block$1 {
  getId() {
    return BLOCK_ID$n;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test Context Action Block Extension");
  }
  getDescription() {
    return this.api.translate("Test Context Action Block Extension");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  getTemplate() {
    return "<td><h1>Test Context Action Block Extension</h1></td>";
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getContextActionsIds() {
    return [ContextActionType.REMOVE, CONTEXT_ACTION_ID$1];
  }
}
let TestBlockContextAction$1 = class TestBlockContextAction extends ContextAction {
  getId() {
    return CONTEXT_ACTION_ID$1;
  }
  getLabel() {
    return this.api.translate("Test context action");
  }
  onClick(_node) {
  }
  getIcon() {
    return "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
  }
};
const customBlockWithCustomContextAction = new ExtensionBuilder$1().addBlock(BlockExtensionCustomBlockWithCustomContextAction).addContextAction(TestBlockContextAction$1).build();
const BLOCK_ID$m = "test-custom-renderer-block-extension";
class BlockExtensionCustomBlockWithCustomRenderer extends Block$1 {
  getId() {
    return BLOCK_ID$m;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test Custom Renderer Block Extension");
  }
  getDescription() {
    return this.api.translate("Test Custom Renderer Block Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer$4;
  }
  getTemplate() {
    return "<td><h1>Test custom renderer block extension</h1></td>";
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
}
let CustomRenderer$4 = class CustomRenderer extends BlockRenderer {
  getPreviewInnerHtml(_node) {
    return "<h1>Custom content</h1>";
  }
};
const customBlockWithCustomRenderer = new ExtensionBuilder$1().addBlock(BlockExtensionCustomBlockWithCustomRenderer).build();
const TEST_STRUCTURE_ID = "test-structure";
const CONTROL_PRODUCT_BLOCK_CARD_ORIENTATION_ID = "product-block-card-orientation-control";
const ORIENTATION_UI_ELEMENT_NAME = "cardOrientation";
let CustomBlock$1 = class CustomBlock extends Block$1 {
  getId() {
    return TEST_STRUCTURE_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test structure");
  }
  getDescription() {
    return this.api.translate("Test structure description");
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
            <${BlockType.STRUCTURE}>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="100">
                    <${BlockType.BLOCK_BUTTON}>
                        BUY
                    </${BlockType.BLOCK_BUTTON}>
                    <${BlockType.BLOCK_TEXT}>
                         <p>Lorem ipsum dolor sit amet</p>
                     </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
            </${BlockType.STRUCTURE}>
        `;
  }
};
let PanelRegistry$O = class PanelRegistry4 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[TEST_STRUCTURE_ID] = [
      new SettingsPanelTab$1(
        "Test tab",
        [
          CONTROL_PRODUCT_BLOCK_CARD_ORIENTATION_ID
        ]
      ).withLabel(this.api.translate("Test tab"))
    ];
  }
};
class CardOrientationControl extends Control$1 {
  #activePosition;
  getId() {
    return CONTROL_PRODUCT_BLOCK_CARD_ORIENTATION_ID;
  }
  getTemplate() {
    return `
            <div class="container two-columns">
                <${UIElementType$1.LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Orientation")}:"></${UIElementType$1.LABEL}>
                
                <${UIElementType$1.RADIO_BUTTONS} ${UEAttr$1.RADIO_BUTTONS.name}="${ORIENTATION_UI_ELEMENT_NAME}">
                    <${UIElementType$1.RADIO_ITEM} 
                        ${UEAttr$1.RADIO_ITEM.hint}="${this.api.translate("Horizontal")}" 
                        ${UEAttr$1.RADIO_ITEM.text}="${this.api.translate("Horizontal")}"
                        ${UEAttr$1.RADIO_ITEM.value}="horizontal">
                    </${UIElementType$1.RADIO_ITEM}>  
                    
                    <${UIElementType$1.RADIO_ITEM} 
                        ${UEAttr$1.RADIO_ITEM.hint}="${this.api.translate("Vertical")}" 
                        ${UEAttr$1.RADIO_ITEM.text}="${this.api.translate("Vertical")}" 
                        ${UEAttr$1.RADIO_ITEM.value}="vertical">
                    </${UIElementType$1.RADIO_ITEM}>                
                </${UIElementType$1.RADIO_BUTTONS}>
            </div>`;
  }
  onRender() {
    this.api.onValueChanged(ORIENTATION_UI_ELEMENT_NAME, (newValue, _) => {
      this.#activePosition = newValue;
      if (newValue === "horizontal") {
        this.api.getDocumentModifier().modifyHtml(this.node).multiRowStructureModifier().updateLayoutWithContent(
          [
            "40%",
            "60%"
          ],
          [
            '<div class="changed">Content1</div>',
            '<div class="changed">Content2</div>'
          ]
        ).apply(new ModificationDescription$1("Updated layout"));
      }
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this.api.updateValues({
      [ORIENTATION_UI_ELEMENT_NAME]: this.#activePosition ?? "vertical"
    });
  }
}
const extensionCustomBlockMultiRowModifier = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$O).addBlock(CustomBlock$1).addControl(CardOrientationControl).build();
const BLOCK_ID$l = "custom-nested-blocks-extension";
class CustomNestedBlocksExtension extends Block$1 {
  getId() {
    return BLOCK_ID$l;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Custom Nested Blocks Extension");
  }
  getDescription() {
    return this.api.translate("Custom Nested Blocks Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td class="es-p20t es-p20r es-p20l esd-structure" align="left">
    Block extension with custom nested blocks
    <table width="100%" cellspacing="0" cellpadding="0">
        <tbody>
            <tr>
                <td class="esd-container-frame" width="560" valign="top" align="center">
                    <table width="100%" cellspacing="0" cellpadding="0">
                        <tbody>
                            <tr>
                                <td align="left">
                                    <table class="es-columns-content" cellpadding="0" cellspacing="0" width="100%" height="100%">
                                        <tbody>
                                            <tr>
                                                <td width="50%" height="100%" class="esdev-column-container-frame esd-frame esdev-disable-select" >
                                                    <table width="100%" height="100%" cellspacing="0" cellpadding="0">
                                                        <tbody>
                                                            <tr>
                                                                <td align="center" class="esd-empty-container esdev-disable-select" style="display: none;"></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td width="50%" height="100%" class="esdev-column-container-frame esd-frame esdev-disable-select" >
                                                    <table width="100%" height="100%" cellspacing="0" cellpadding="0">
                                                        <tbody>
                                                            <tr>
                                                                <td align="center" class="esd-empty-container esdev-disable-select" style="display: none;"></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>
</td>`;
  }
}
const customNestedBlocks = new ExtensionBuilder$1().addBlock(CustomNestedBlocksExtension).build();
const STRUCTURE_ID$4 = "custom-renderer-structure";
const IMG_BLOCK_ID = "custom-renderer-img-block";
const IMG_SIZE_ID = "extended-img-size-control";
const FONT_FAMILY_ID = "extended-font-family-control";
const TEXT_COLOR_ID = "extended-text-color-control";
let CustomRenderer$3 = class CustomRenderer2 extends BlockRenderer {
  getPreviewInnerHtml(node) {
    return node.getInnerHTML();
  }
};
let CustomRendererStructureExtension$2 = class CustomRendererStructureExtension extends Block$1 {
  getId() {
    return STRUCTURE_ID$4;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Structure with Custom Renderer Extension");
  }
  getDescription() {
    return this.api.translate("Structure with Custom Renderer Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer$3;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    const { STRUCTURE, CONTAINER: CONTAINER2, BLOCK_TEXT, BLOCK_IMAGE } = BlockType;
    return `<${STRUCTURE}>
                <${CONTAINER2}>
                    <${BLOCK_TEXT}><h2>This H2 DOM node is not a part of the model nor is the IMG below</h2></${BLOCK_TEXT}>
                    <${BLOCK_IMAGE} src="https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png"></${BLOCK_IMAGE}>
                </${CONTAINER2}>                
            </${STRUCTURE}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
};
class CustomRendererImageBlockExtension extends Block$1 {
  getId() {
    return IMG_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Image Block with Custom Renderer Extension");
  }
  getDescription() {
    return this.api.translate("Image Block with Custom Renderer Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer$3;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
  getTemplate() {
    const { BLOCK_IMAGE } = BlockType;
    return `<${BLOCK_IMAGE} src="https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png"></${BLOCK_IMAGE}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
}
let ExtendedImageSizeControl$1 = class ExtendedImageSizeControl extends ImageSizeBuiltInControl {
  getId() {
    return IMG_SIZE_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image size control") : this.api.translate("Extended image size control on mobile")
    };
  }
};
class ExtendedFontFamilyControl extends TextFontFamilyBuiltInControl {
  getId() {
    return FONT_FAMILY_ID;
  }
  getLabels() {
    return {
      title: "Extended font family control"
    };
  }
  getModificationDescription() {
    return new ModificationDescription$1("Extended font family control modification.");
  }
}
const TEXT_FIXED_HEIGHT_CONTROL_ID$1 = "extendedTextFixedHeight";
let ExtendedTextColorControl$1 = class ExtendedTextColorControl extends TextColorBuiltInControl {
  getId() {
    return TEXT_COLOR_ID;
  }
  getLabels() {
    return {
      title: "Extended text color control"
    };
  }
};
let PanelRegistry$N = class PanelRegistry5 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[STRUCTURE_ID$4] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          IMG_SIZE_ID,
          FONT_FAMILY_ID,
          TEXT_FIXED_HEIGHT_CONTROL_ID$1,
          TEXT_COLOR_ID
        ]
      )
    ];
    controls2[IMG_BLOCK_ID] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          IMG_SIZE_ID
        ]
      )
    ];
  }
};
let TextFixedHeightControl$2 = class TextFixedHeightControl extends TextFixedHeightBuiltInControl {
  getId() {
    return TEXT_FIXED_HEIGHT_CONTROL_ID$1;
  }
  getLabels() {
    return {
      title: "Fixed text height",
      counterTitle: "Height",
      alignTitle: "Alignment"
    };
  }
};
const customRendererControls = new ExtensionBuilder$1().addBlock(CustomRendererStructureExtension$2).addBlock(CustomRendererImageBlockExtension).addControl(ExtendedImageSizeControl$1).addControl(ExtendedFontFamilyControl).addControl(TextFixedHeightControl$2).addControl(ExtendedTextColorControl$1).withSettingsPanelRegistry(PanelRegistry$N).build();
const STRUCTURE_ID$3 = "custom-renderer-structure";
const TEXT_BLOCK_ID = "custom-renderer-text-block";
let CustomRendererStructureExtension$1 = class CustomRendererStructureExtension2 extends Block$1 {
  getId() {
    return STRUCTURE_ID$3;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Structure with Custom Renderer Extension");
  }
  getDescription() {
    return this.api.translate("Structure with Custom Renderer Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer$2;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    const { STRUCTURE, CONTAINER: CONTAINER2, BLOCK_TEXT, BLOCK_BUTTON } = BlockType;
    return `<${STRUCTURE}>
                <${CONTAINER2}>
                    <${BLOCK_TEXT}><p>Don't edit me</p></${BLOCK_TEXT}>
                    <${BLOCK_BUTTON}>Don't push me</${BLOCK_BUTTON}>
                </${CONTAINER2}>                
            </${STRUCTURE}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
};
class CustomRendererTextBlockExtension extends Block$1 {
  getId() {
    return TEXT_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Text Block with Custom Renderer Extension");
  }
  getDescription() {
    return this.api.translate("Text Block with Custom Renderer Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer$2;
  }
  getTemplate() {
    const { BLOCK_TEXT } = BlockType;
    return `<${BLOCK_TEXT}><p>Don't edit me</p></${BLOCK_TEXT}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
}
let CustomRenderer$2 = class CustomRenderer3 extends BlockRenderer {
  getPreviewInnerHtml(node) {
    return node.getInnerHTML();
  }
};
const customRendererRestrictions = new ExtensionBuilder$1().addBlock(CustomRendererStructureExtension$1).addBlock(CustomRendererTextBlockExtension).build();
const BLOCK_ID$k = "test-deprecated-custom-renderer-block-extension";
class DeprecatedCustomRenderer extends BlockRenderer {
  getPreviewHtml(_node) {
    return "<td><h1>Deprecated custom content</h1></td>";
  }
}
class BlockExtensionWithDeprecatedCustomRenderer extends Block$1 {
  getId() {
    return BLOCK_ID$k;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test Deprecated Custom Renderer Block Extension");
  }
  getDescription() {
    return this.api.translate("Test Deprecated Custom Renderer Block Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return DeprecatedCustomRenderer;
  }
  getTemplate() {
    return "<td><h1>Test custom renderer block extension</h1></td>";
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
}
const customBlockWithDeprecatedCustomRenderer = new ExtensionBuilder$1().addBlock(BlockExtensionWithDeprecatedCustomRenderer).build();
const MEDIA_STRUCTURE_ID = "media-structure";
const MEDIA_BLOCK_ID = "media-block";
const QUICK_INSERT_BLOCK_ID = "quick-insert-block";
let BaseBlockExtension$2 = class BaseBlockExtension2 extends Block$1 {
  constructor(id, name, icon2, type) {
    super();
    this.id = id;
    this.name = name;
    this.icon = icon2;
    this.type = type;
  }
  getId() {
    return this.id;
  }
  getIcon() {
    return this.icon;
  }
  getName() {
    return this.api.translate(this.name);
  }
  getDescription() {
    return this.api.translate(`${this.name} description`);
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return false;
  }
  getTemplate() {
  }
  getBlockCompositionType() {
    return this.type;
  }
};
class MediaStructure extends BaseBlockExtension$2 {
  constructor() {
    super(MEDIA_STRUCTURE_ID, "Media structure", "new-window", BlockCompositionType.STRUCTURE);
  }
  _getEmptyContainer() {
    const tag = BlockType.EMPTY_CONTAINER;
    const attrs = BlockAttr.EMPTY_CONTAINER;
    return `<${tag} ${attrs.blocks}="${BlockType.BLOCK_IMAGE},${BlockType.BLOCK_BANNER},${BlockType.BLOCK_VIDEO},${BlockType.BLOCK_MENU},${MEDIA_BLOCK_ID}"></${tag}>`;
  }
  getTemplate() {
    return `<td>
              <h3>Media structure</h3>
              ${this._getEmptyContainer()}
            </td>`;
  }
}
class MediaBlock extends BaseBlockExtension$2 {
  constructor() {
    super(MEDIA_BLOCK_ID, "Media block", "magic", BlockCompositionType.BLOCK);
  }
  getTemplate() {
    return "<td><h4>Media block</h4></td>";
  }
}
class QuickInsertBlock extends BaseBlockExtension$2 {
  constructor() {
    super(QUICK_INSERT_BLOCK_ID, "Quick insert block", "save", BlockCompositionType.BLOCK);
  }
  getTemplate() {
    return "<td><h4>This block can be inserted in any empty container!</h4></td>";
  }
  shouldDisplayQuickAddIcon() {
    return true;
  }
}
const customEmptyContainer = new ExtensionBuilder$1().addBlock(MediaStructure).addBlock(MediaBlock).addBlock(QuickInsertBlock).build();
const SINGLE_CONTAINER = "single-empty-container";
const CONTAINERS_ROW = "containers-row";
const CONTAINERS_ROW2 = "containers-row2";
const CONTAINERS_COLUMN = "containers-column";
let BaseBlockExtension$1 = class BaseBlockExtension3 extends Block$1 {
  constructor(id, name, icon2) {
    super();
    this.id = id;
    this.name = name;
    this.icon = icon2;
  }
  getId() {
    return this.id;
  }
  getIcon() {
    return this.icon;
  }
  getName() {
    return this.api.translate(this.name);
  }
  getDescription() {
    return this.api.translate(`${this.name} description`);
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return false;
  }
  getTemplate() {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  _getEmptyContainer(width = void 0, marginLeft = 0, marginTop = 0) {
    const tag = BlockType.EMPTY_CONTAINER;
    const attrs = BlockAttr.EMPTY_CONTAINER;
    return `<${tag} ${attrs.widthPercent ? `${attrs.widthPercent}="${width}"` : ""}
                    ${marginLeft || marginTop ? `style="margin-left: ${marginLeft}%; margin-top: ${marginTop}px;"` : ""}>
            </${tag}>`;
  }
};
class SingleContainer2 extends BaseBlockExtension$1 {
  constructor() {
    super(SINGLE_CONTAINER, "Single container", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Single container</h3>
              ${this._getEmptyContainer()}
            </td>`;
  }
}
class ContainersRow4 extends BaseBlockExtension$1 {
  constructor() {
    super(CONTAINERS_ROW, "Containers row", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers row</h3>
              ${this._getEmptyContainer(30)}
              ${this._getEmptyContainer(65, 4)}
            </td>`;
  }
}
class ContainersRow22 extends BaseBlockExtension$1 {
  constructor() {
    super(CONTAINERS_ROW2, "Containers row 2", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers row with custom content in between</h3>
              ${this._getEmptyContainer(30)}
              <span class="es-left" style="font-weight: bold; color: red; border: 1px solid green; padding: 5px; margin-left: 4%;">Custom Content</span>
              ${this._getEmptyContainer(30, 4)}
            </td>`;
  }
}
class ContainersColumn2 extends BaseBlockExtension$1 {
  constructor() {
    super(CONTAINERS_COLUMN, "Containers column", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Containers column</h3>
              ${this._getEmptyContainer(100)}
              ${this._getEmptyContainer(100, 0, 20)}
            </td>`;
  }
}
const emptyContainerLayouts = new ExtensionBuilder$1().addBlock(SingleContainer2).addBlock(ContainersRow4).addBlock(ContainersRow22).addBlock(ContainersColumn2).build();
const BLOCK_ID$j = "e2e-esm-block";
class E2eEsmBlock extends Block$1 {
  getId() {
    return BLOCK_ID$j;
  }
  getIcon() {
    return "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
  }
  getName() {
    return this.api.translate("E2E ESM Block");
  }
  getDescription() {
    return this.api.translate("E2E ESM Library Build Block");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td class="esd-${BLOCK_ID$j}"><h1>E2E ESM</h1></td>`;
  }
}
const esmLib = new ExtensionBuilder$1().addBlock(E2eEsmBlock).build();
const BLOCK_ID$i = "structure-wth-ondocumentChange-hook";
const CONTROL_ID$e = "structure-wth-ondocumentChange-hook-control";
class StructureExtensionControl2 extends StructureMarginsBuiltInControl {
  getId() {
    return CONTROL_ID$e;
  }
  getLabels() {
    return {
      title: "Structure Extension Control"
    };
  }
}
class StructureExtensionBlock2 extends Block$1 {
  getId() {
    return BLOCK_ID$i;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Structure Extension");
  }
  getSettingsPanelTitleHtml() {
    return `<div style="display:flex;">
                <p style="margin: 0; margin-right: 10px">${this.api.translate("CUSTOM STRUCTURE")}</p>
                <${UIElementType$1.ICON} class="icon-button" src="new-window" hint="Some hint"></${UIElementType$1.ICON}>
            </div>`;
  }
  getDescription() {
    return this.api.translate("Structure Extension Description");
  }
  isEnabled() {
    return true;
  }
  allowInnerBlocksSelection() {
    return true;
  }
  getTemplate() {
    return `<td>
              <h3>CUSTOM STRUCTURE</h3>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tbody>
                  <tr>
                    <td width="560" align="left" class="esd-container-frame">
                      <table cellpadding="0" cellspacing="0" role="presentation" width="100%">
                        <tbody>
                          <tr>
                            <td align="center" class="esd-block-button">
                              <span class="es-button-border">
                                <a href="" target="_blank" class="es-button">
                                  Button
                                </a>
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
  onDocumentChanged(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
}
let PanelRegistry$M = class PanelRegistry6 extends SettingsPanelRegistry$1 {
  registerBlockControls(_blockControlsMap) {
    _blockControlsMap[BLOCK_ID$i] = [
      new SettingsPanelTab$1("Settings", [
        CONTROL_ID$e
      ]).withLabel("Settings")
    ];
  }
};
const blockWithHtmlSettingsPanelName = new ExtensionBuilder$1().addBlock(StructureExtensionBlock2).addControl(StructureExtensionControl2).withSettingsPanelRegistry(PanelRegistry$M).withLocalization({
  "en": {
    "CUSTOM STRUCTURE": "EN CUSTOM STRUCTURE"
  },
  "de": {
    "CUSTOM STRUCTURE": "DE CUSTOM STRUCTURE"
  }
}).build();
const BLOCK_ID$h = "get-editor-config-block";
const EXTERNAL_CONFIG_KEY = "getEditorConfigExternalOnly";
const INTERNAL_OVERRIDE_KEY = "name";
const VARIABLE_KEY = "--getEditorConfigVariable";
const MASTER_COLOR_KEY = "--stripes__contentFontColor";
const EMAIL_CONTENT_WIDTH = "--common__emailContentWidth";
const ICON_URL = "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
class GetEditorConfigBlock extends Block$1 {
  getId() {
    return BLOCK_ID$h;
  }
  getIcon() {
    return ICON_URL;
  }
  getName() {
    return "getEditorConfig block";
  }
  getDescription() {
    return "Renders data from getEditorConfig to verify config merging";
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    const config = this.api.getEditorConfig();
    const externalOnly = config[EXTERNAL_CONFIG_KEY];
    const overridden = config[INTERNAL_OVERRIDE_KEY];
    const variables = config.variables || {};
    const variableValue = variables?.[VARIABLE_KEY];
    const masterColorValue = variables?.[MASTER_COLOR_KEY];
    const emailContentWidth = variables?.[EMAIL_CONTENT_WIDTH];
    const variablesCount = Object.keys(variables).length;
    const toString = (value) => value === void 0 || value === null ? "" : String(value);
    return `
      <td class="esd-get-editor-config"
          data-external-only="${toString(externalOnly)}"
          data-overridden-name="${toString(overridden)}"
          data-variable-value="${toString(variableValue)}"
          data-master-color="${toString(masterColorValue)}"
          data-email-width="${toString(emailContentWidth)}"
          data-variables-count="${toString(variablesCount)}">
        <div class="esd-get-editor-config__value">${toString(overridden)}</div>
        <div class="esd-get-editor-config__external">${toString(externalOnly)}</div>
        <div class="esd-get-editor-config__variable">${toString(variableValue)}</div>
      </td>
    `;
  }
}
const getEditorConfigBlock = new ExtensionBuilder$1().addBlock(GetEditorConfigBlock).build();
const IMAGE_ID = "image-id";
class BlockExtensionImage extends Block$1 {
  getId() {
    return IMAGE_ID;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getTemplate() {
    const { BLOCK_IMAGE } = BlockType;
    const { src, alt, href, height, width } = BlockAttr.BLOCK_IMAGE;
    return `
            <${BLOCK_IMAGE}
                ${src}="https://my.stripo.email/content/guids/CABINET_68e9de9122dfe101e465207065722d54/images/9091542014595406.png"
                ${alt}="text alt"
                ${href}="stripo.email"
                ${height}="155"
                ${width}="255">
            </${BLOCK_IMAGE}>
        `;
  }
  getName() {
    return this.api.translate("Image");
  }
  getDescription() {
    return this.api.translate("Image");
  }
  allowInnerBlocksSelection() {
    return false;
  }
}
const baseImageBlockExtension = new ExtensionBuilder$1().addBlock(BlockExtensionImage).build();
const BLOCK_ID$g = "init-actions-block";
class InitActionsBlock extends Block$1 {
  getId() {
    return BLOCK_ID$g;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Init Actions Block Extension");
  }
  getDescription() {
    return this.api.translate("Init Actions Block Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return "<td><h1>Init Actions block extension</h1></td>";
  }
  onDocumentInit() {
    return this.api.getDocumentModifier().modifyHtml(this.api.getDocumentRoot().querySelector(".esd-stripe")).setClass("modified-on-init");
  }
  onSelect(node) {
    return this.api.getDocumentModifier().modifyHtml(node).setClass("modified-on-select");
  }
}
const initActionsBlock = new ExtensionBuilder$1().addBlock(InitActionsBlock).build();
const RESTRICTED_DND = "restricted_dnd";
const RESTRICTED_SELECTION = "restricted_selection";
class BaseBlockExtension4 extends Block$1 {
  constructor(id, name, icon2) {
    super();
    this.id = id;
    this.name = name;
    this.icon = icon2;
  }
  getId() {
    return this.id;
  }
  getIcon() {
    return this.icon;
  }
  getName() {
    return this.api.translate(this.name);
  }
  getDescription() {
    return this.api.translate(`${this.name} description`);
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return false;
  }
  getTemplate() {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  _getTextBlock(content) {
    const tag = BlockType.BLOCK_TEXT;
    return `<${tag}>${content}</${tag}>`;
  }
  _getButtonBlock(content) {
    const tag = BlockType.BLOCK_BUTTON;
    const attrs = BlockAttr.BLOCK_BUTTON;
    return `<${tag} ${attrs.href}="https://google.com">${content}</${tag}>`;
  }
  _getContainer(content, width = void 0, marginLeft = 0, marginTop = 0) {
    const tag = BlockType.CONTAINER;
    const attrs = BlockAttr.CONTAINER;
    return `<${tag} ${`${attrs.widthPercent}="${width}"`}
                    ${marginLeft || marginTop ? `style="margin-left: ${marginLeft}%; margin-top: ${marginTop}px;"` : ""}>
                    ${content}    
            </${tag}>`;
  }
}
class RestrictedDND extends BaseBlockExtension4 {
  constructor() {
    super(RESTRICTED_DND, "Restricted drag and drop", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Structure with restructed drag and drop</h3>
              ${this._getContainer(this._getButtonBlock("Non draggable button"), 100)}
              ${this._getContainer(this._getTextBlock("<p><b>Non draggable text.</b></p>"), 100, 0, 20)}
            </td>`;
  }
  allowInnerBlocksDND() {
    return false;
  }
}
class RestrictedSelection extends BaseBlockExtension4 {
  constructor() {
    super(RESTRICTED_SELECTION, "Restricted selection", "new-window");
  }
  getTemplate() {
    return `<td>
              <h3>Structure with restricted inner block selection</h3>
              ${this._getContainer(this._getButtonBlock("Non selectable button"), 100)}
              ${this._getContainer(this._getTextBlock("<p><b>Non selectable text.</b></p>"), 100, 0, 20)}
            </td>`;
  }
  allowInnerBlocksSelection() {
    return false;
  }
}
const interactionConstraints = new ExtensionBuilder$1().addBlock(RestrictedDND).addBlock(RestrictedSelection).build();
const MERGE_TAGS_CUSTOM_RENDERER_BLOCK_ID = "merge-tags-custom-renderer";
class MergeTagsCustomRenderer extends BlockRenderer {
  getPreviewInnerHtml(node) {
    return node.getInnerHTML();
  }
}
class MergeTagsCustomRendererBlock extends Block$1 {
  getId() {
    return MERGE_TAGS_CUSTOM_RENDERER_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Merge tags custom renderer");
  }
  getDescription() {
    return this.api.translate("Restricted extension block with merge tags rendered by a custom renderer");
  }
  getCustomRenderer() {
    return MergeTagsCustomRenderer;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `<td class="esd-extension-block esd-block-text">
      <p>Product: {{product.name}}</p>
      <p>URL: {{product.url}}</p>
      <p>Image: {{product.image_url}}</p>
    </td>`;
  }
}
const mergeTagsCustomRenderer = new ExtensionBuilder$1().addBlock(MergeTagsCustomRendererBlock).build();
const IMAGE_ALT = "image_alt";
const IMAGE_HREF = "image_href";
const PRODUCT_BLOCK_ID = "product-block";
const CONTROL_PRODUCT_BLOCK_SELECT_PRODUCT_ITEMS_ID = "product-block-select-product-items-control";
function getProductCardTemplate() {
  return `
            <${BlockType.BLOCK_IMAGE}
                ${BlockAttr.BLOCK_IMAGE.src}="https://rf.stripocdn.email/content/guids/CABINET_a72abd995606a03654e2f4a6dac6aa4199889bd9c4261c4b3200c3d1b63c8700/images/g9fa3a8f2503b5df8ba9eb4f115ad6503e44d19921df74d38db793e722379a0b4fb3a097c9e80ededb83d0406223a755f_640.jpeg"
                ${BlockAttr.BLOCK_IMAGE.alt}="%%${IMAGE_ALT}%%"
                ${BlockAttr.BLOCK_IMAGE.href}="%%${IMAGE_HREF}%%">
            </${BlockType.BLOCK_IMAGE}>
    
            <${BlockType.BLOCK_TEXT} class="product-card-name">
                <p style="color: #555555; line-height: 200%">
                    <strong>IPhone</strong>
                </p>
            </${BlockType.BLOCK_TEXT}>
    
            <${BlockType.BLOCK_TEXT} class="product-card-price" align="center">
                <p style="color: #555555;">
                    999$
                </p>
            </${BlockType.BLOCK_TEXT}>
    
            <${BlockType.BLOCK_BUTTON}>
                BUY
            </${BlockType.BLOCK_BUTTON}>`;
}
class ProductBlock extends Block$1 {
  getId() {
    return PRODUCT_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getName() {
    return this.api.translate("Product block");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  getDescription() {
    return this.api.translate("Product block description");
  }
  getTemplate() {
    const productCardTemplate = getProductCardTemplate();
    return `<${BlockType.STRUCTURE}>
            <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                ${productCardTemplate}
            </${BlockType.CONTAINER}>
            <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                ${productCardTemplate}
            </${BlockType.CONTAINER}>
        </${BlockType.STRUCTURE}>`;
  }
}
class SelectProductItemsControl extends Control$1 {
  getId() {
    return CONTROL_PRODUCT_BLOCK_SELECT_PRODUCT_ITEMS_ID;
  }
  getTemplate() {
    return `
            <div class="container">
                <${UIElementType$1.LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Number of Product Cards")}:"></${UIElementType$1.LABEL}>
                <${UIElementType$1.SELECTPICKER} ${UEAttr$1.SELECTPICKER.name}="productItemsCount"
                    ${UEAttr$1.SELECTPICKER.placeholder}="${this.api.translate("Select the number of product cards")}">
                    ${[1, 2].map((key) => `<${UIElementType$1.SELECT_ITEM} ${UEAttr$1.SELECT_ITEM.text}="${key}" ${UEAttr$1.SELECT_ITEM.value}="${key}"></${UIElementType$1.SELECT_ITEM}>`).join("")}
                </${UIElementType$1.SELECTPICKER}>
            </div>`;
  }
  onRender() {
    this.api.onValueChanged("productItemsCount", (newValue, _) => {
      const nodeConfig = {
        ...this.node.getNodeConfig(),
        productItems: newValue
      };
      this.api.getDocumentModifier().modifyHtml(this.node).setNodeConfig(nodeConfig).modifyHtml(this.node).multiRowStructureModifier().updateLayoutWithContent(
        [
          "60%",
          "40%"
        ],
        [
          getProductCardTemplate(),
          getProductCardTemplate()
        ]
      ).apply(new ModificationDescription$1("Changed product cards count"));
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
  }
}
let PanelRegistry$L = class PanelRegistry7 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[PRODUCT_BLOCK_ID] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          CONTROL_PRODUCT_BLOCK_SELECT_PRODUCT_ITEMS_ID
        ]
      )
    ];
  }
};
const extensionMultirowModifierBlock = new ExtensionBuilder$1().addBlock(ProductBlock).addControl(SelectProductItemsControl).withSettingsPanelRegistry(PanelRegistry$L).build();
const BLOCK_ID$f = "multi-row-root-attributes";
const CONTROL_ID$d = "multi-row-root-attributes-layout";
const ORIENTATION_FIELD = "multiRowRootAttributesOrientation";
const productCard = (index) => `
  <${BlockType.BLOCK_TEXT}
    class="multi-row-product-card${index === 1 ? " entity-&amp;euro;" : ""}"
    data-product-index="${index}"
    ${index === 1 ? 'data-entity-literal="literal &amp;euro;" style="--entity-literal: &amp;euro;"' : ""}>
    <p>Product ${index}${index === 1 ? " Text &amp;euro;" : ""}</p>
  </${BlockType.BLOCK_TEXT}>
`;
class MultiRowRootAttributesBlock extends Block$1 {
  getId() {
    return BLOCK_ID$f;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return "Multi-row root attributes";
  }
  getDescription() {
    return "Multi-row structure with renderer attributes on the extension root.";
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
      <${BlockType.STRUCTURE}>
        ${[1, 2, 3].map((index) => `
          <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="33.33">
            ${productCard(index)}
          </${BlockType.CONTAINER}>
        `).join("")}
      </${BlockType.STRUCTURE}>
    `;
  }
  onCreated(node) {
    this.api.getDocumentModifier().modifyHtml(node).setAttribute("id", "multi-row-products-root").setAttribute("data-products-renderer", "product-cards").apply(new ModificationDescription$1("Set extension root renderer attributes"));
  }
}
class MultiRowRootAttributesControl extends Control$1 {
  #orientation = "horizontal";
  getId() {
    return CONTROL_ID$d;
  }
  getTemplate() {
    return `
      <div class="container two-columns">
        <${UIElementType$1.LABEL} ${UEAttr$1.LABEL.text}="Orientation:"></${UIElementType$1.LABEL}>
        <${UIElementType$1.RADIO_BUTTONS} ${UEAttr$1.RADIO_BUTTONS.name}="${ORIENTATION_FIELD}">
          <${UIElementType$1.RADIO_ITEM}
            ${UEAttr$1.RADIO_ITEM.text}="Horizontal"
            ${UEAttr$1.RADIO_ITEM.value}="horizontal">
          </${UIElementType$1.RADIO_ITEM}>
          <${UIElementType$1.RADIO_ITEM}
            ${UEAttr$1.RADIO_ITEM.text}="Vertical"
            ${UEAttr$1.RADIO_ITEM.value}="vertical">
          </${UIElementType$1.RADIO_ITEM}>
        </${UIElementType$1.RADIO_BUTTONS}>
      </div>
    `;
  }
  onRender() {
    this.api.onValueChanged(ORIENTATION_FIELD, (value) => {
      this.#orientation = value;
      const layout = value === "vertical" ? ["100%"] : ["33.33%", "33.33%", "33.34%"];
      this.api.getDocumentModifier().modifyHtml(this.node).multiRowStructureModifier().updateLayout(layout).apply(new ModificationDescription$1(`Switch products to ${value}`));
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this.api.updateValues({
      [ORIENTATION_FIELD]: this.#orientation
    });
  }
}
class MultiRowRootAttributesPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$f] = [
      new SettingsPanelTab$1("Multi-row layout", [CONTROL_ID$d])
    ];
  }
}
const multiRowRootAttributes = new ExtensionBuilder$1().addBlock(MultiRowRootAttributesBlock).addControl(MultiRowRootAttributesControl).withSettingsPanelRegistry(MultiRowRootAttributesPanelRegistry).build();
const BLOCK_ID$e = "block-extension";
const CONTAINER_ID$2 = "container-extension";
const STRUCTURE_ID$2 = "structure-extension";
let BlockExtension$1 = class BlockExtension extends Block$1 {
  getId() {
    return BLOCK_ID$e;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("XBlock");
  }
  getDescription() {
    return this.api.translate("Block Extension Description");
  }
  getTemplate() {
    return "<td>Block extension</td>";
  }
};
let ContainerExtension$2 = class ContainerExtension2 extends Block$1 {
  getId() {
    return CONTAINER_ID$2;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("XCont");
  }
  getDescription() {
    return this.api.translate("Container Extension Description");
  }
  getTemplate() {
    return `<${BlockType.EMPTY_CONTAINER}></${BlockType.EMPTY_CONTAINER}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
};
let StructureExtension$2 = class StructureExtension extends Block$1 {
  getId() {
    return STRUCTURE_ID$2;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("XStruct");
  }
  getDescription() {
    return this.api.translate("Structure Extension Description");
  }
  getTemplate() {
    return `<td class="esd-structure es-p20t es-p20r es-p20l">
              <table cellpadding="0" cellspacing="0" align="left" class="es-left">
                <tbody>
                  <tr>
                    <td align="left" width="560" esd-extension-block-id="container-extension" class="esd-container-frame esd-container-extension esd-extension-block">
                      <table cellpadding="0" cellspacing="0" role="presentation" width="100%">
                        <tbody><tr><td esd-extension-block-id="block-extension" class="esd-block-extension esd-extension-block">Block extension</td></tr></tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
};
const extensionNames = new ExtensionBuilder$1().addBlock(StructureExtension$2).addBlock(ContainerExtension$2).addBlock(BlockExtension$1).build();
const ID$W = "custom-blocks";
class BlockExtensionCustomBlocks extends Block$1 {
  getId() {
    return ID$W;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getTemplate() {
    const { BLOCK_TEXT, BLOCK_BUTTON } = BlockType;
    return `
            <td>
                <table width="100%" cellspacing="0" cellpadding="0">       
                    <${BLOCK_TEXT}>
                        <p>Lorem ipsum dolor sit amet</p>
                    </${BLOCK_TEXT}>
                    
                    <${BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://stripo.email">
                        Click me
                    </${BLOCK_BUTTON}>
               </table> 
            </td>
        `;
  }
  getName() {
    return this.api.translate("Only blocks");
  }
  getDescription() {
    return this.api.translate("Only blocks");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
}
const onlyBlocksExtensionBlock = new ExtensionBuilder$1().addBlock(BlockExtensionCustomBlocks).build();
const PRODUCT_BLOCK_FROM_CONTAINER_ID = "product-block-from-container";
let productBlockSequence = 1;
function getProductTemplate(name, price, color) {
  return `<td width="33.33%" valign="top" style="padding: 0 5px;">
            <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation">
              <tbody>
                <tr>
                  <td height="120" align="center" bgcolor="${color}" style="background-color: ${color}; font-size: 42px;">🛍️</td>
                </tr>
                <tr>
                  <td align="center" class="esd-block-text es-p10t es-p5b"><strong>${name}</strong></td>
                </tr>
                <tr>
                  <td align="center" class="esd-block-text"><strong>${price}</strong></td>
                </tr>
              </tbody>
            </table>
          </td>`;
}
function getProductBlockTemplate(blockNumber) {
  return `<td align="left" width="520" esd-extension-block-id="${PRODUCT_BLOCK_FROM_CONTAINER_ID}" data-product-block-from-container="${blockNumber}" class="product-block-from-container es-p20 esd-extension-block esd-container-frame">
            <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation">
              <tbody>
                <tr>
                  <td align="center" class="esd-block-text es-p10b">
                    <h2>Product recommendations #${blockNumber}</h2>
                    <p>Product block implemented using BlockCompositionType.CONTAINER.</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <table width="100%" cellspacing="0" cellpadding="0" border="0" role="presentation" style="table-layout: fixed;">
                      <tbody>
                        <tr>
                          ${getProductTemplate("Beanie", "18.00 TRY", "#f3e8ff")}
                          ${getProductTemplate("T-Shirt", "22.00 TRY", "#e0f2fe")}
                          ${getProductTemplate("Long Sleeve", "25.00 TRY", "#dcfce7")}
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>`;
}
class ProductBlockFromContainerExtension extends Block$1 {
  getId() {
    return PRODUCT_BLOCK_FROM_CONTAINER_ID;
  }
  getIcon() {
    return "shopping-cart";
  }
  getName() {
    return this.api.translate("Product block from container");
  }
  getDescription() {
    return this.api.translate("Product cards implemented as a container extension");
  }
  isEnabled() {
    return true;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    return getProductBlockTemplate(productBlockSequence++);
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
}
const productBlockFromContainerExtension = new ExtensionBuilder$1().addBlock(ProductBlockFromContainerExtension).build();
const RECOMMENDATION_CONTAINER_ID = "recommendation-block";
let nextRecommendationId = 0;
function getRecommendationProductCardTemplate(recommendationId, productIndex) {
  return `<tr class="recommendation-product-row">
            <td>
              <table height="100%" cellpadding="0" cellspacing="0" border="0" width="100%" class="product-card-wrapper" style="table-layout: fixed">
                <tbody>
                  <tr data-visibility="1" data-attribute="product-card-${recommendationId}-${productIndex}">
                    <td align="center" class="product-card">
                      <table cellpadding="0" cellspacing="0" width="100%" role="presentation">
                        <tbody>
                          <tr>
                            <td align="left" esd-extension-block-id="recommendation-block-name" class="esd-block-text esd-extension-block">
                              <p>Recommendation ${recommendationId}.${productIndex}</p>
                            </td>
                          </tr>
                          <tr>
                            <td align="left" esd-extension-block-id="recommendation-block-old-price" class="esd-block-text esd-extension-block">
                              <p>SGD ${productIndex}9.00</p>
                            </td>
                          </tr>
                          <tr>
                            <td align="left" esd-extension-block-id="recommendation-block-price" class="esd-block-text esd-extension-block">
                              <p>SGD ${productIndex}.00</p>
                            </td>
                          </tr>
                          <tr>
                            <td align="center" esd-extension-block-id="recommendation-block-button" class="esd-block-button esd-extension-block">
                              <span class="es-button-border"><a href="" target="_blank" class="es-button">Shop now</a></span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>`;
}
function getRecommendationProductCardsTemplate(recommendationId) {
  return [1, 2, 3, 4, 5, 6].map((productIndex) => getRecommendationProductCardTemplate(recommendationId, productIndex)).join("");
}
function getRecommendationContainerTemplate(recommendationId = "1", width = "520") {
  return `<td align="left" esd-extension-block-id="${RECOMMENDATION_CONTAINER_ID}" width="${width}" recommendation-id="${recommendationId}" currency="SGD" currency-symbol="SGD" currency-alignment="1" currency-thousand-separator="," currency-decimal-separator="." currency-decimal-count="2" class="recommendation-block-v2 esd-block-recommendation-v3-block es-p20 ins-recommendation-v3-block-${recommendationId} esd-recommendation-block esd-extension-block esd-container-frame ins-recommendation-no-mobile-layout">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tbody>
                <tr>
                  <td align="center">
                    <table cellpadding="0" cellspacing="0" border="0" width="100%" class="container">
                      <tbody>
                        <tr>
                          <td>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                              <tbody>
                                <tr>
                                  <td align="center" class="esd-block-text es-p10t es-p10b es-p20l es-p20r">
                                    <p style="color: #333333; font-size: 28px"><strong>You May Also Like!</strong></p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                        <tr>
                          <td class="spacer" style="height: 10px"></td>
                        </tr>
                        <tr>
                          <td>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" class="ins-recommendation-product-container ins-recommendation-desktop-container">
                              <tbody>${getRecommendationProductCardsTemplate(recommendationId)}</tbody>
                            </table>
                          </td>
                        </tr>
                        <tr class="ins-recommendation-mobile-row"></tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>`;
}
class RecommendationContainerExtension extends Block$1 {
  getId() {
    return RECOMMENDATION_CONTAINER_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Recommendation Container");
  }
  getDescription() {
    return this.api.translate("Recommendation Container Description");
  }
  isEnabled() {
    return true;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    const template = getRecommendationContainerTemplate(String(nextRecommendationId), "520");
    nextRecommendationId++;
    return template;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
}
const recommendationContainerExtension = new ExtensionBuilder$1().addBlock(RecommendationContainerExtension).build();
const BLOCK_ID$d = "responsive-width-widget-extension";
const WIDGET_CLASS = "w-pref-d68dc93b62c84c7d";
const COOKIE_IMAGE_RESPONSIVE_WIDTH = "calc(33% - 30px)";
class ResponsiveWidthWidgetExtension extends Block$1 {
  getId() {
    return BLOCK_ID$d;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Responsive Width Widget");
  }
  getDescription() {
    return this.api.translate("Widget with esd-responsive-width images");
  }
  isEnabled() {
    return true;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    return `
      <td align="center">
        <table width="100%" cellspacing="0" cellpadding="0" class="${WIDGET_CLASS}">
          <tbody>
            <!--Fallback Version Start-->
            <tr class="es-visible-simple-html-only">
              <td>
                <style>
                  .${WIDGET_CLASS} .fortune-cookie-card { text-align: center; padding: 0; }
                  .${WIDGET_CLASS} .fortune-cookie-card img { display: block; margin: 0 auto; height: auto; }
                  .${WIDGET_CLASS} .fortune-cookie-text { font-size: 12px; line-height: 130%; padding: 8px 0 0; margin: 0; overflow-wrap: anywhere; word-break: break-word; }
                </style>
                <!--Text Version Start-->
                <span id="${WIDGET_CLASS}-fallback" class="fallback">
                  <table cellpadding="0" cellspacing="0" width="100%" role="presentation" style="table-layout: fixed;">
                    <tbody>
                      <tr>
                        <td align="center" valign="top" class="fortune-cookie-card">
                          <img alt="" height="145" src="https://zlnfb.stripocdn.email/content/guids/CABINET_b85bd9088f5d940aba0226abb5f78b0194b9e9ed0fc2e1c47cd8f6dd6f56284c/images/_cookie02.png" width="150" esd-responsive-width="${COOKIE_IMAGE_RESPONSIVE_WIDTH}">
                          <p esd-text="true" class="fortune-cookie-text esd-text">Higher open rates await.</p>
                        </td>
                        <td align="center" valign="top" class="fortune-cookie-card">
                          <img alt="" height="145" src="https://zlnfb.stripocdn.email/content/guids/CABINET_b85bd9088f5d940aba0226abb5f78b0194b9e9ed0fc2e1c47cd8f6dd6f56284c/images/_cookie01.png" width="150" esd-responsive-width="${COOKIE_IMAGE_RESPONSIVE_WIDTH}">
                          <p esd-text="true" class="fortune-cookie-text esd-text">Engage with interactive content.</p>
                        </td>
                        <td align="center" valign="top" class="fortune-cookie-card">
                          <img alt="" height="145" src="https://zlnfb.stripocdn.email/content/guids/CABINET_b85bd9088f5d940aba0226abb5f78b0194b9e9ed0fc2e1c47cd8f6dd6f56284c/images/cookie03.png" width="150" esd-responsive-width="${COOKIE_IMAGE_RESPONSIVE_WIDTH}">
                          <p esd-text="true" class="fortune-cookie-text esd-text">Inspire through innovative designs.</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </span>
                <!--Text Version End-->
              </td>
            </tr>
            <!--Fallback Version End-->
          </tbody>
        </table>
      </td>
    `;
  }
}
const responsiveWidthWidget = new ExtensionBuilder$1().addBlock(ResponsiveWidthWidgetExtension).build();
const ALWAYS_VISIBLE_BLOCK_ID = "runtime-permissions-visible";
const RUNTIME_VISIBLE_BLOCK_ID = "runtime-permissions-runtime-visible";
class RuntimePermissionsVisibleBlock extends Block$1 {
  getId() {
    return ALWAYS_VISIBLE_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return "Runtime permissions visible block";
  }
  getDescription() {
    return "Always visible custom block used to verify disabled state in read-only mode";
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return '<td class="esd-runtime-permissions-visible">Runtime permissions visible block</td>';
  }
}
class RuntimePermissionsRuntimeVisibleBlock extends Block$1 {
  getId() {
    return RUNTIME_VISIBLE_BLOCK_ID;
  }
  getIcon() {
    return "magic";
  }
  getName() {
    return "Runtime permissions block";
  }
  getDescription() {
    return "Always visible custom block used to verify runtime permission updates";
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return '<td class="esd-runtime-permissions-runtime-visible">Runtime permissions block</td>';
  }
}
const runtimePermissionsBlocks = new ExtensionBuilder$1().addBlock(RuntimePermissionsVisibleBlock).addBlock(RuntimePermissionsRuntimeVisibleBlock).build();
const [DemoButtonBlock] = buttonExtensionBlock.getBlocks();
function createSelfRemovingButtonExtension({ delay = 0, replace = false } = {}) {
  class SelfRemovingButton extends DemoButtonBlock {
    getName() {
      return this.api.translate("BUY NOW (self-removing)");
    }
    onCreated(node) {
      if (delay > 0) {
        globalThis.setTimeout(() => {
          if (node.asElement().getOuterHTML()) {
            this.removeBlock(node);
          }
        }, delay);
        return;
      }
      this.removeBlock(node);
    }
    removeBlock(node) {
      const modifier = this.api.getDocumentModifier().modifyHtml(node);
      const removal = replace ? modifier.replaceWith(`<${BlockType.EMPTY_CONTAINER}/>`) : modifier.delete();
      removal.apply(new ModificationDescription$1("Remove the inserted demo button"));
    }
  }
  return new ExtensionBuilder$1().addBlock(SelfRemovingButton).build();
}
const selfRemovingButton = createSelfRemovingButtonExtension({ delay: 1e3 });
const STRIPE_ID = "stripe-extension";
class StripeExtension extends Block$1 {
  getId() {
    return STRIPE_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Stripe Extension");
  }
  getDescription() {
    return this.api.translate("Stripe Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    const { STRIPE, STRUCTURE, CONTAINER: CONTAINER2, BLOCK_TEXT, BLOCK_BUTTON } = BlockType;
    const { widthPercent } = BlockAttr.CONTAINER;
    return `<${STRIPE}>
              <${STRUCTURE}>
                <${CONTAINER2} ${widthPercent}="50"><${BLOCK_TEXT}><p>Hello world!</p></${BLOCK_TEXT}></${CONTAINER2}>
                <${CONTAINER2} ${widthPercent}="50"><${BLOCK_BUTTON}></${BLOCK_BUTTON}></${CONTAINER2}>
              </${STRUCTURE}>
              <${STRUCTURE}>
                <${CONTAINER2}><${BLOCK_TEXT}><p>Second structure</p></${BLOCK_TEXT}></${CONTAINER2}>
              </${STRUCTURE}>
            </${STRIPE}>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRIPE;
  }
  allowInnerBlocksSelection() {
    return true;
  }
}
const customStripe = new ExtensionBuilder$1().addBlock(StripeExtension).build();
const BLOCK_ID$c = "structure-extension";
let StructureExtension$1 = class StructureExtension2 extends Block$1 {
  getId() {
    return BLOCK_ID$c;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Structure Extension");
  }
  getDescription() {
    return this.api.translate("Structure Extension Description");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    return `<td>
              <h3>CUSTOM STRUCTURE</h3>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tbody>
                  <tr>
                    <td width="560" align="left" class="esd-container-frame">
                      <table cellpadding="0" cellspacing="0" width="100%" role="presentation">
                        <tbody>
                          <tr>
                            <td align="center" class="esd-empty-container" style="display: none"></td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
};
const customStructure = new ExtensionBuilder$1().addBlock(StructureExtension$1).build();
const BLOCK_ID$b = "sync-module-widget-extension";
class SyncModuleWidgetExtension extends Block$1 {
  getId() {
    return BLOCK_ID$b;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Sync Module Widget");
  }
  getDescription() {
    return this.api.translate("Widget with markup the parsers read differently");
  }
  isEnabled() {
    return true;
  }
  canBeSavedAsModule() {
    return true;
  }
  getTemplate() {
    return `
      <td align="left" class="e2e-sync-module-widget">
        <table width="100%" cellspacing="0" cellpadding="0" class="w-pref-4f1c2d9e8b7a">
          <tbody>
            <tr class="es-visible-amp-html-only">
              <td class="esd-block-html">
                <table width="100%" cellspacing="0" cellpadding="0">
                  <tbody>
                    <tr>
                      <td class="esd-block-button" align="center">
                        <span class="es-button-border"><a class="es-button" href="https://stripo.email" target="_blank">Calculate</a></span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr class="es-visible-simple-html-only">
              <td align="left" style="padding-bottom:20px"><p>Which city is known as the City of Love?</p></td>
            </tr>
          </tbody>
        </table>
      </td>
    `;
  }
}
const syncModuleWidget = new ExtensionBuilder$1().addBlock(SyncModuleWidgetExtension).build();
const BLOCK_ID$a = "block-name";
const CONTAINER_ID$1 = "container-id";
class ExtendedBlock extends Block$1 {
  getId() {
    return BLOCK_ID$a;
  }
  isEnabled() {
    return true;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Block Name");
  }
  getDescription() {
    return this.api.translate("Block Name Description");
  }
  getTemplate() {
    return `<td align="center" class="esd-block-button">
              <span class="es-button-border">
                <a href="" target="_blank" class="es-button">
                  Button 1
                </a>
              </span>
          </td>`;
  }
}
class ExtensionContainer extends Block$1 {
  getId() {
    return CONTAINER_ID$1;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Container Extension");
  }
  getDescription() {
    return this.api.translate("Container Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    const { CONTAINER: CONTAINER2, BLOCK_TEXT } = BlockType;
    return `<${CONTAINER2}><${BLOCK_TEXT}><p>Hello world!</p></${BLOCK_TEXT}></${CONTAINER2}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
}
class ExtensionControl extends Control$1 {
  #node;
  getId() {
    return "control-id";
  }
  getTemplate() {
    const { LABEL, TEXT } = UIElementType$1;
    return `
      <div class="container">
        <${LABEL} ${UEAttr$1.LABEL.text}="Button link:">Control Label</${LABEL}>
        <${TEXT} ${UEAttr$1.TEXT.placeholder}="Button link value:" ${UEAttr$1.TEXT.name}="valueControl"></${TEXT}>
      </div>
    `;
  }
  onRender() {
    this.api.onValueChanged("valueControl", (newValue) => {
      this.api.getDocumentModifier().modifyHtml(this.#node.querySelector("a")).setAttribute("href", String(newValue)).apply(new ModificationDescription$1("Block Name Changed"));
    });
  }
  onTemplateNodeUpdated(_node) {
    this.#node = _node;
    this.api.updateValues({
      valueControl: _node.querySelector("a").getAttribute("href")
    });
  }
}
let PanelRegistry$K = class PanelRegistry8 extends SettingsPanelRegistry$1 {
  registerBlockControls(_blockControlsMap) {
    _blockControlsMap[BLOCK_ID$a] = [
      new SettingsPanelTab$1("Settings", [
        "control-id"
      ]).withLabel("Settings")
    ];
  }
};
const blockNamesExtension = new ExtensionBuilder$1().addBlock(ExtendedBlock).addBlock(ExtensionContainer).addControl(ExtensionControl).withSettingsPanelRegistry(PanelRegistry$K).build();
const CUSTOM_BLOCK_ID = "custom-markup-block";
const BUTTON_ALIGN_CONTROL_ID$1 = "buttonAlignBuiltInControl";
let ButtonAlignControl$1 = class ButtonAlignControl extends ButtonAlignBuiltInControl {
  getId() {
    return BUTTON_ALIGN_CONTROL_ID$1;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button align desktop") : this.api.translate("Extended button align mobile")
    };
  }
};
class BlockExtensionCustomMarkup extends Block$1 {
  getId() {
    return CUSTOM_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test block");
  }
  getDescription() {
    return this.api.translate("Test block description");
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getTemplate() {
    return `<td>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tbody>
                  <tr>
                    <td align="center" class="esd-block-button">
                      <span class="es-button-border">
                        <a href="" target="_blank" class="es-button">
                          Test Button
                        </a>
                      </span>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
}
class SettingsPanel extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[CUSTOM_BLOCK_ID] = [
      new SettingsPanelTab$1("Settings", [
        BUTTON_ALIGN_CONTROL_ID$1
      ]).withLabel(this.api.translate("Settings"))
    ];
  }
}
const structureWithCustomMarkupExtension = new ExtensionBuilder$1().addBlock(BlockExtensionCustomMarkup).addControl(ButtonAlignControl$1).withSettingsPanelRegistry(SettingsPanel).build();
const CUSTOM_PRODUCT_BUTTONS_BLOCK_ID = "custom-product-buttons";
class CustomProductButtonsBlock extends Block$1 {
  getId() {
    return CUSTOM_PRODUCT_BUTTONS_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return "Custom product buttons";
  }
  getDescription() {
    return "Product cards with custom full-width buttons";
  }
  isEnabled() {
    return true;
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    const productCards = ["One", "Two", "Three"].map((productName) => `
        <td width="33.33%" height="130" valign="top" class="custom-product-cell" style="height: 130px;">
          <table width="100%" height="100%" role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tbody>
              <tr>
                <td align="center" valign="top">
                  <p style="margin: 0;">Product ${productName}</p>
                </td>
              </tr>
              <tr>
                <td align="center" valign="bottom" height="100%" class="esd-block-button custom-product-button-cell">
                  <span class="es-button-border" style="display: block; width: auto;">
                    <a href="https://example.com" target="_blank" class="es-button custom-product-button" style="display: block; width: auto; line-height: 120%;">
                      Buy
                    </a>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </td>`).join("");
    return `
      <td width="520" class="custom-product-buttons esd-extension-block esd-container-frame">
        <table width="520" role="presentation" cellpadding="0" cellspacing="0" border="0">
          <tbody>
            <tr>${productCards}</tr>
          </tbody>
        </table>
      </td>`;
  }
}
const customProductButtons = new ExtensionBuilder$1().addBlock(CustomProductButtonsBlock).build();
const byteToHex = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}
function unsafeStringify(arr, offset = 0) {
  return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
}
const rnds8 = new Uint8Array(16);
function rng() {
  return crypto.getRandomValues(rnds8);
}
function v4(options, buf, offset) {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return _v4(options);
}
function _v4(options, buf, offset) {
  options = options || {};
  const rnds = options.random ?? options.rng?.() ?? rng();
  if (rnds.length < 16) {
    throw new Error("Random bytes length must be >= 16");
  }
  rnds[6] = rnds[6] & 15 | 64;
  rnds[8] = rnds[8] & 63 | 128;
  return unsafeStringify(rnds);
}
const COLUMNS_BLOCK_ID = "es-columns-block";
const COLUMNS_ICON_NAME = "columns-icon";
const COLUMNS_BLOCK_CONFIG_ATTRIBUTE = "esd-dev-columns-config";
const COLUMNS_ICON = `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5.25" y="19.5" width="15" height="5.65" rx="1.33333" transform="rotate(-90 5.25 19.5)" stroke="#5E6B91" fill="none" stroke-width="1.65"/>
    <rect x="18.75" y="4.5" width="15" height="5.65" rx="1.33333" transform="rotate(90 18.75 4.5)" stroke="#5E6B91" fill="none" stroke-width="1.65"/>
    <path d="M3 5.25V18.75" stroke="#5E6B91" stroke-width="1.65" stroke-linecap="round"/>
    <path d="M21 5.25V18.75" stroke="#5E6B91" stroke-width="1.65" stroke-linecap="round"/>
  </svg>`;
const DEFAULT_COLUMNS_CONFIG = {
  theme: {},
  columnsStyles: { background: "transparent" },
  columnsBorderRadius: { "border-radius": "0px" },
  externalPadding: {
    desktop: { left: 0, top: 0, right: 0, bottom: 0 },
    mobile: { left: 0, top: 0, right: 0, bottom: 0 }
  }
};
class ColumnsBlockIconsRegistry extends IconsRegistry {
  registerIconsSvg(iconsMap) {
    iconsMap[COLUMNS_ICON_NAME] = COLUMNS_ICON;
  }
}
class EsColumnsBlock extends Block$1 {
  getId() {
    return COLUMNS_BLOCK_ID;
  }
  getUniqueBlockClassname() {
    return "es-columns-block";
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  getIcon() {
    return COLUMNS_ICON_NAME;
  }
  getName() {
    return "Columns";
  }
  getDescription() {
    return "Two-column block";
  }
  isEnabled() {
    return this.api.getEditorConfig().esColumnsBlock?.enabled === true;
  }
  canBeSavedAsModule() {
    return true;
  }
  allowInnerBlocksSelection() {
    return true;
  }
  allowInnerBlocksDND() {
    return true;
  }
  getContextActionsIds() {
    return [
      ContextActionType.MOVE,
      ContextActionType.COPY,
      ContextActionType.REMOVE
    ];
  }
  getTemplate() {
    const emptyContainer = BlockType.EMPTY_CONTAINER;
    const config = JSON.stringify(DEFAULT_COLUMNS_CONFIG).replaceAll('"', "&quot;");
    return `
      <td align="left"
          style="width: 100%; background: transparent; border-radius: 0px;"
          data-uuid="${v4()}"
          ${COLUMNS_BLOCK_CONFIG_ATTRIBUTE}="${config}">
        <table class="es-columns-content" width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation">
          <tbody>
            <tr>
              <td width="50%" valign="top" class="es-columns-container">
                <${emptyContainer} ue-selectable="false"></${emptyContainer}>
              </td>
              <td width="50%" valign="top" class="es-columns-container">
                <${emptyContainer} ue-selectable="false"></${emptyContainer}>
              </td>
            </tr>
          </tbody>
        </table>
      </td>`;
  }
}
const esColumnsBlock = new ExtensionBuilder$1().addBlock(EsColumnsBlock).withIconsRegistry(ColumnsBlockIconsRegistry).build();
const ID$V = "interactive-radio-repro";
class InteractiveRadioReproBlock extends Block$1 {
  getId() {
    return ID$V;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Interactive radio repro");
  }
  getDescription() {
    return this.api.translate("Reproduces interactive controls inside a restricted AMP extension block");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  allowInteractWithAMPWhenSelected() {
    return true;
  }
  getTemplate() {
    return `
      <td type="interactive-radio-repro" class="esd-interactive-radio-repro">
        <input id="interactive-radio-repro-option" name="interactive-radio-repro" type="radio">
        <label for="interactive-radio-repro-option">Choose answer</label>
      </td>
    `;
  }
}
const interactiveRadioRepro = new ExtensionBuilder$1().addBlock(InteractiveRadioReproBlock).build();
const BLOCK_ID$9 = "modifications-custom-css";
class BlockExtensionModificationsCustomCss extends Block$1 {
  getId() {
    return BLOCK_ID$9;
  }
  getIcon() {
    return "new-window";
  }
  getDescription() {
    return this.api.translate("Review Block Description");
  }
  getName() {
    return this.api.translate("Review Block");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `
      <td align="left" class="esd-block-review">
        <p class="es-review-star">
          <a href="https://dev-account.stripo.email/" target="_blank">★★★★★</a>
        </p>
        <span class="es-button-border">
          <a href="https://dev-account.stripo.email/" target="_blank" class="es-button">
            Write your review
          </a>
        </span>
    </td>`;
  }
  getTemplateStyles() {
    return `
      .es-review-star {
        margin-bottom: 10px !important;
        font-size: 36px;
        line-height: 100% !important;
      }
      .es-review-star a {
        color: #e69138;
        font-size: 36px !important;
        letter-spacing: 10px;
        text-decoration: none;
        line-height: 100% !important;
      }
    `;
  }
}
const extensionBlockModificationsCustomCss = new ExtensionBuilder$1().addBlock(BlockExtensionModificationsCustomCss).build();
const IMAGE_URL$1 = "https://my.stripo.email/content/guids/CABINET_68e9de9122dfe101e465207065722d54/images/9091542014595406.png";
class NestedImageResizeDisabledBlock extends Block$1 {
  getId() {
    return "nested-image-resize-disabled";
  }
  getIcon() {
    return "image";
  }
  getName() {
    return this.api.translate("Nested images without resize");
  }
  getDescription() {
    return this.api.translate("Extension block with disabled resize for nested images");
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  isNestedImageResizeEnabled() {
    return false;
  }
  getTemplate() {
    return `<${BlockType.STRUCTURE}>
      <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="100">
        <${BlockType.BLOCK_IMAGE}
          ${BlockAttr.BLOCK_IMAGE.src}="${IMAGE_URL$1}"
          ${BlockAttr.BLOCK_IMAGE.alt}="First nested image">
        </${BlockType.BLOCK_IMAGE}>
        <${BlockType.BLOCK_IMAGE}
          ${BlockAttr.BLOCK_IMAGE.src}="${IMAGE_URL$1}"
          ${BlockAttr.BLOCK_IMAGE.alt}="Second nested image">
        </${BlockType.BLOCK_IMAGE}>
      </${BlockType.CONTAINER}>
    </${BlockType.STRUCTURE}>`;
  }
}
const nestedImageResizeDisabled = new ExtensionBuilder$1().addBlock(NestedImageResizeDisabledBlock).build();
const TEXT_COLOR_ATTR = "textColorAttr";
const TEXT_COLOR_COMPUTED = "textColorComputed";
const FONT_FAMILY_ATTR = "fontFamilyAttr";
const CONTAINER = "container-extension";
const CONTAINER_WITH_CUSTOM_RENDERER = "container-with-custom-renderer-extension";
let PanelRegistry$J = class PanelRegistry9 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[CONTAINER] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [TEXT_COLOR_ATTR, TEXT_COLOR_COMPUTED, FONT_FAMILY_ATTR])
    ];
    controls2[CONTAINER_WITH_CUSTOM_RENDERER] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [TEXT_COLOR_ATTR, TEXT_COLOR_COMPUTED, FONT_FAMILY_ATTR])
    ];
  }
};
let ContainerExtension$1 = class ContainerExtension3 extends Block$1 {
  getId() {
    return CONTAINER;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Container Extension");
  }
  getDescription() {
    return this.api.translate("Container Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    const { CONTAINER: CONTAINER2 } = BlockType;
    return `<${CONTAINER2}>
                <td class="text-with-color"><p style="color:#00ff00;">Text with color</p></td>                
                <td class="text-in-label"><label><p>Text in label</p></label></td>
                <td class="text-with-font-family"><p style="font-family: arvo,courier,georgia,serif">Text with font family</p></td>
            </${CONTAINER2}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
};
class ContainerWithCustomRendererExtension extends ContainerExtension$1 {
  getId() {
    return CONTAINER_WITH_CUSTOM_RENDERER;
  }
  getName() {
    return this.api.translate("Container With Custom Renderer Extension");
  }
  getDescription() {
    return this.api.translate("Container With Custom Renderer Extension Description");
  }
  getCustomRenderer() {
    return CustomRenderer$1;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
}
class TextColorAttrControl extends TextColorBuiltInControl {
  getId() {
    return TEXT_COLOR_ATTR;
  }
  getLabels() {
    return {
      title: "Checks style attr color value"
    };
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".text-with-color");
  }
}
class TextColorComputedControl extends TextColorBuiltInControl {
  getId() {
    return TEXT_COLOR_COMPUTED;
  }
  getLabels() {
    return {
      title: "Checks computed style color value"
    };
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".text-in-label");
  }
}
class FontFamilyControl extends TextFontFamilyBuiltInControl {
  getId() {
    return FONT_FAMILY_ATTR;
  }
  getLabels() {
    return {
      title: "Checks style attr font-family value"
    };
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".text-with-font-family");
  }
}
let CustomRenderer$1 = class CustomRenderer4 extends BlockRenderer {
  getPreviewInnerHtml(_node) {
    return "<h1>Custom renderer content</h1>";
  }
};
const controlStyleReading = new ExtensionBuilder$1().addBlock(ContainerExtension$1).addBlock(ContainerWithCustomRendererExtension).addControl(TextColorAttrControl).addControl(TextColorComputedControl).addControl(FontFamilyControl).withSettingsPanelRegistry(PanelRegistry$J).build();
const ID$U = "unresolved-button-link-repro";
class UnresolvedButtonLinkReproBlock extends Block$1 {
  getId() {
    return ID$U;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Unresolved button link repro");
  }
  getDescription() {
    return this.api.translate("Reproduces submit button navigation inside restricted extension block");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
      <td type="unresolved-button-link-repro" class="esd-unresolved-button-link-repro">
        <form action="{{event.submit_url}}" target="_blank">
          <table width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
            <tbody>
              <tr>
                <td align="center" class="submit-button-container">
                  <button
                    type="submit"
                    style="background: none; color: inherit; border: none; padding: 0; font: inherit; cursor: pointer; outline: inherit; width: 100%">
                    <span align="center" class="esd-button-block es-p15t" style="display: block;">
                      <span class="es-button-border es-fw es-m-fw" style="background: #6a6f7f;">
                        <a
                          class="es-button"
                          style="display: block; border: none; text-decoration: none; background: #6a6f7f; mso-border-alt: 10px solid #6a6f7f;">
                          Submit Your Review
                        </a>
                      </span>
                    </span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </td>
    `;
  }
}
const unresolvedButtonLinkRepro = new ExtensionBuilder$1().addBlock(UnresolvedButtonLinkReproBlock).build();
const ID$T = "unresolved-link-repro";
const IMAGE_URL = "https://rf.stripocdn.email/content/guids/CABINET_a72abd995606a03654e2f4a6dac6aa4199889bd9c4261c4b3200c3d1b63c8700/images/g9fa3a8f2503b5df8ba9eb4f115ad6503e44d19921df74d38db793e722379a0b4fb3a097c9e80ededb83d0406223a755f_640.jpeg";
class UnresolvedLinkReproBlock extends Block$1 {
  getId() {
    return ID$T;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Unresolved link repro");
  }
  getDescription() {
    return this.api.translate("Reproduces unresolved href navigation inside restricted extension block");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
      <td type="unresolved-link-repro" class="esd-unresolved-link-repro">
        <table width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
          <tbody>
            <tr>
              <td align="center" class="internal-block">
                <a href="{{product.url}}" target="_blank" class="product-image-link">
                  <img
                    alt="{{product.name}}"
                    width="220"
                    src="${IMAGE_URL}"
                    style="display: block; max-width: 100%">
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </td>
    `;
  }
}
const unresolvedLinkRepro = new ExtensionBuilder$1().addBlock(UnresolvedLinkReproBlock).build();
var BlocksPanel2 = class {
  /**
   * Generates HTML representation for a block item
   * @param block - The block item to generate HTML for
   * @returns HTML string representation of the block or undefined if default representation should be used
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getBlockItemHtml(block) {
    return void 0;
  }
  /**
   * Determines whether a hint should be displayed for the block
   * @param block - The block item to check hint visibility for
   * @returns True if the hint should be visible, false otherwise
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isBlockHintVisible(block) {
    return true;
  }
  /**
   * Determines whether a draggable handle should be displayed in modules panel
   * @returns True if the block panel should be reorderable
   */
  isPanelPlacementChangeEnabled() {
    return true;
  }
  /**
   * Gets the hint text for a block
   * @param block - The block item to get hint for
   * @returns The hint text for the block or undefined if default hint should be used
   */
  getBlockHint(block) {
    return {
      title: block.title,
      description: block.description
    };
  }
  /**
   * Generates HTML representation for the blocks panel header
   * @returns HTML string representation of the blocks panel header or undefined if header should not be shown
   */
  getBlocksPanelHeaderHtml() {
    return void 0;
  }
  /**
   * Generates HTML representation for the modules panel in collapsed state
   * @returns HTML string representation of the collapsed modules panel or undefined if default representation should be used
   */
  getModulesPanelCollapsedHtml() {
    return void 0;
  }
  /**
   * Determines whether a hint should be displayed for the collapsed modules panel
   * @returns True if the hint should be visible, false otherwise
   */
  isModulesPanelCollapsedHintVisible() {
    return true;
  }
  /**
   * Gets the custom delay for showing hints
   * @returns The delay in milliseconds or undefined to use the default delay
   */
  getHintDelay() {
    return void 0;
  }
  /**
   * Gets the hint text for a modules panel block
   * @returns The hint text for the modules panel or undefined if default hint should be used
   */
  getModulesPanelHint() {
    return void 0;
  }
  /**
   * Gets the icon name for the modules tab
   * @returns The icon name for the modules tab or undefined if default icon or text should be used
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getModulesTabIconName(modulesTab) {
    return void 0;
  }
};
var ESD_BLOCK_BUTTON$1 = "esd-block-button";
var ESD_BLOCK_TEXT$1 = "esd-block-text";
var ESD_BLOCK_IMAGE$1 = "esd-block-image";
var ESD_BLOCK_STRUCTURE$1 = "esd-structure";
var ESD_BLOCK_VIDEO$1 = "esd-block-video";
var ESD_BLOCK_SOCIAL$1 = "esd-block-social";
var ESD_BLOCK_BANNER$1 = "esd-block-banner";
var ESD_BLOCK_TIMER$1 = "esd-block-timer";
var ESD_BLOCK_MENU$1 = "esd-block-menu";
var ESD_BLOCK_HTML$1 = "esd-block-html";
var ESD_BLOCK_SPACER$1 = "esd-block-spacer";
var ESD_BLOCK_CONTAINER$1 = "esd-container-frame";
var ESD_BLOCK_STRIPE$1 = "esd-stripe";
var ESD_BLOCK_FORM$1 = "esd-amp-form";
var BlockSelector$1 = ((BlockSelector2) => {
  BlockSelector2["BUTTON"] = `.${ESD_BLOCK_BUTTON$1}`;
  BlockSelector2["TEXT"] = `.${ESD_BLOCK_TEXT$1}`;
  BlockSelector2["IMAGE"] = `.${ESD_BLOCK_IMAGE$1}`;
  BlockSelector2["STRUCTURE"] = `.${ESD_BLOCK_STRUCTURE$1}`;
  BlockSelector2["VIDEO"] = `.${ESD_BLOCK_VIDEO$1}`;
  BlockSelector2["SOCIAL"] = `.${ESD_BLOCK_SOCIAL$1}`;
  BlockSelector2["BANNER"] = `.${ESD_BLOCK_BANNER$1}`;
  BlockSelector2["TIMER"] = `.${ESD_BLOCK_TIMER$1}`;
  BlockSelector2["MENU"] = `.${ESD_BLOCK_MENU$1}`;
  BlockSelector2["HTML"] = `.${ESD_BLOCK_HTML$1}`;
  BlockSelector2["SPACER"] = `.${ESD_BLOCK_SPACER$1}`;
  BlockSelector2["CONTAINER"] = `.${ESD_BLOCK_CONTAINER$1}`;
  BlockSelector2["STRIPE"] = `.${ESD_BLOCK_STRIPE$1}`;
  BlockSelector2["FORM"] = `.${ESD_BLOCK_FORM$1}`;
  return BlockSelector2;
})(BlockSelector$1 || {});
var Extension2 = class {
  constructor(options) {
    this.uiElements = [];
    this.controls = [];
    this.contextActions = [];
    this.blocks = [];
    this.generalPanelTabs = [];
    this.modulesPanelTabs = [];
    this.i18n = options?.i18n;
    this.styles = options?.styles;
    this.previewStyles = options?.previewStyles;
    this.uiElements = options?.uiElements ?? [];
    this.uiElementTagRegistry = options?.uiElementTagRegistry;
    this.controls = options?.controls ?? [];
    this.settingsPanelRegistry = options?.settingsPanelRegistry;
    this.contextActions = options?.contextActions ?? [];
    this.blocks = options?.blocks ?? [];
    this.generalPanelTabs = options?.generalPanelTabs ?? [];
    this.modulesPanelTabs = options?.modulesPanelTabs ?? [];
    this.externalSmartElementsLibrary = options?.externalSmartElementsLibrary;
    this.externalImageLibrary = options?.externalImageLibrary;
    this.externalImageLibraryTab = options?.externalImageLibraryTab;
    this.externalMergeTagsLibrary = options?.externalMergeTagsLibrary;
    this.externalAiAssistant = options?.externalAiAssistant;
    this.externalDisplayConditionsLibrary = options?.externalDisplayConditionsLibrary;
    this.externalVideoLibrary = options?.externalVideoLibrary;
    this.blocksPanel = options?.blocksPanel;
    this.iconsRegistry = options?.iconsRegistry;
    this.id = Math.random().toString(36).substring(2);
  }
  getI18n() {
    return this.i18n;
  }
  getStyles() {
    return this.styles;
  }
  getPreviewStyles() {
    return this.previewStyles;
  }
  getUiElements() {
    return this.uiElements;
  }
  getUiElementTagRegistry() {
    return this.uiElementTagRegistry;
  }
  getControls() {
    return this.controls;
  }
  getSettingsPanelRegistry() {
    return this.settingsPanelRegistry;
  }
  getContextActions() {
    return this.contextActions;
  }
  getBlocks() {
    return this.blocks;
  }
  getId() {
    return this.id;
  }
  getExternalSmartElementsLibrary() {
    return this.externalSmartElementsLibrary;
  }
  getExternalImageLibrary() {
    return this.externalImageLibrary;
  }
  getExternalImageLibraryTab() {
    return this.externalImageLibraryTab;
  }
  getExternalMergeTagsLibrary() {
    return this.externalMergeTagsLibrary;
  }
  getExternalAiAssistant() {
    return this.externalAiAssistant;
  }
  getExternalDisplayConditionsLibrary() {
    return this.externalDisplayConditionsLibrary;
  }
  getExternalVideoLibrary() {
    return this.externalVideoLibrary;
  }
  getBlocksPanel() {
    return this.blocksPanel;
  }
  getIconsRegistry() {
    return this.iconsRegistry;
  }
  getGeneralPanelTabs() {
    return this.generalPanelTabs;
  }
  getModulesPanelTabs() {
    return this.modulesPanelTabs;
  }
};
var ExtensionBuilder2 = class {
  constructor() {
    this.styles = [];
    this.uiElements = [];
    this.controls = [];
    this.contextActions = [];
    this.blocks = [];
    this.generalPanelTabs = [];
    this.modulesPanelTabs = [];
  }
  withLocalization(i18n) {
    this.i18n = i18n;
    return this;
  }
  /**
   * @deprecated Use addStyles() instead. This method will be removed in a future version.
   */
  withStyles(styles) {
    this.styles = [styles];
    return this;
  }
  addStyles(styles) {
    this.styles.push(styles);
    return this;
  }
  /**
   * @description defines custom developer styles to use inside the editor document preview
   */
  withPreviewStyles(styles) {
    this.previewStyles = styles;
    return this;
  }
  addContextAction(contextAction) {
    this.contextActions.push(contextAction);
    return this;
  }
  addUiElement(uiElement) {
    this.uiElements.push(uiElement);
    return this;
  }
  withUiElementTagRegistry(uiElementTagRegistry) {
    this.uiElementTagRegistry = uiElementTagRegistry;
    return this;
  }
  addControl(control) {
    this.controls.push(control);
    return this;
  }
  withSettingsPanelRegistry(settingsPanelRegistry) {
    this.settingsPanelRegistry = settingsPanelRegistry;
    return this;
  }
  withExternalSmartElementsLibrary(externalSmartElementsLibrary2) {
    this.externalSmartElementsLibrary = externalSmartElementsLibrary2;
    return this;
  }
  withExternalImageLibrary(externalImageLibrary) {
    this.externalImageLibrary = externalImageLibrary;
    return this;
  }
  withExternalImageLibraryTab(externalImageLibraryTab) {
    this.externalImageLibraryTab = externalImageLibraryTab;
    return this;
  }
  withExternalMergeTagsLibrary(externalMergeTagsLibrary) {
    this.externalMergeTagsLibrary = externalMergeTagsLibrary;
    return this;
  }
  withExternalAiAssistant(externalAiAssistant2) {
    this.externalAiAssistant = externalAiAssistant2;
    return this;
  }
  withExternalDisplayCondition(externalDisplayCondition) {
    this.externalDisplayConditionsLibrary = externalDisplayCondition;
    return this;
  }
  withExternalVideosLibrary(externalVideoLibrary) {
    this.externalVideoLibrary = externalVideoLibrary;
    return this;
  }
  withBlocksPanel(blocksPanel) {
    this.blocksPanel = blocksPanel;
    return this;
  }
  addBlock(block) {
    this.blocks.push(block);
    return this;
  }
  withIconsRegistry(iconsRegistry) {
    this.iconsRegistry = iconsRegistry;
    return this;
  }
  addGeneralPanelTab(tab) {
    this.generalPanelTabs.push(tab);
    return this;
  }
  addModulesPanelTab(tab) {
    this.modulesPanelTabs.push(tab);
    return this;
  }
  build() {
    return new Extension2({
      i18n: this.i18n,
      styles: this.styles.map((style) => style.trim()).join("\n"),
      uiElements: this.uiElements,
      uiElementTagRegistry: this.uiElementTagRegistry,
      controls: this.controls,
      settingsPanelRegistry: this.settingsPanelRegistry,
      contextActions: this.contextActions,
      blocks: this.blocks,
      externalSmartElementsLibrary: this.externalSmartElementsLibrary,
      externalImageLibrary: this.externalImageLibrary,
      previewStyles: this.previewStyles,
      externalAiAssistant: this.externalAiAssistant,
      externalDisplayConditionsLibrary: this.externalDisplayConditionsLibrary,
      externalVideoLibrary: this.externalVideoLibrary,
      blocksPanel: this.blocksPanel,
      iconsRegistry: this.iconsRegistry,
      externalImageLibraryTab: this.externalImageLibraryTab,
      externalMergeTagsLibrary: this.externalMergeTagsLibrary,
      generalPanelTabs: this.generalPanelTabs,
      modulesPanelTabs: this.modulesPanelTabs
    });
  }
};
const panelStyles$1 = "ue-narrow-panel-area {\n    width: max-content;\n    max-width: 160px;\n    min-width: 140px;\n}\n";
const translations = {
  "en": { "Modules": "Modules" },
  "bg": { "Modules": "Модули" },
  "cn": { "Modules": "模块" },
  "cs": { "Modules": "Moduly" },
  "de": { "Modules": "Module" },
  "es": { "Modules": "Módulos" },
  "fr": { "Modules": "Modules" },
  "it": { "Modules": "Moduli" },
  "ja": { "Modules": "モジュール" },
  "ko": { "Modules": "모듈" },
  "nl": { "Modules": "Modules" },
  "pl": { "Modules": "Moduły" },
  "pt": { "Modules": "Módulos" },
  "pt-br": { "Modules": "Módulos" },
  "ro": { "Modules": "Module" },
  "ru": { "Modules": "Модули" },
  "sl": { "Modules": "Moduli" },
  "sv": { "Modules": "Moduler" },
  "tr": { "Modules": "Modüller" },
  "uk": { "Modules": "Модулі" },
  "zh": { "Modules": "模組" },
  "zh-cn": { "Modules": "模块" }
};
class StripoBlocksPanel extends BlocksPanel2 {
  getModulesPanelCollapsedHtml() {
    return `
      <div class="flat-white">
        <div class="button named-thumb">
          <ue-icon src="modules" class="icon-button"></ue-icon>
          <span>${this.api.translate("Modules")}</span>
        </div>
      </div>
    `;
  }
  getBlockItemHtml(block) {
    return `
      <div class="block-thumb named-thumb" ${block.disabled ? "disabled" : ""}>
        <ue-icon src="${block.iconSrc}" class="icon-button"></ue-icon>
        <span>${this.api.translate(block.title)}</span>
      </div>
    `;
  }
  isBlockHintVisible() {
    return true;
  }
  getHintDelay() {
    return 1e3;
  }
  isModulesPanelCollapsedHintVisible() {
    return true;
  }
}
function createExtension() {
  return new ExtensionBuilder2().withBlocksPanel(StripoBlocksPanel).addStyles(panelStyles$1).withLocalization(translations).build();
}
const firstPartyBlocksPanel = createExtension();
const ID$S = "extendedButtonAlign";
let ButonPanelRegistry$3 = class ButonPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$S
        ]
      )
    ];
  }
};
class ExtendedButtonAlignControl extends ButtonAlignBuiltInControl {
  getId() {
    return ID$S;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button align desktop") : this.api.translate("Extended button align mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-align-applied");
  }
}
const buttonAlignControlExtension = new ExtensionBuilder$1().addControl(ExtendedButtonAlignControl).withSettingsPanelRegistry(ButonPanelRegistry$3).build();
const ID$R = "extendedButtonBackground";
let PanelRegistry$I = class PanelRegistry10 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$R, 0);
  }
};
class ExtendedButtonBackgroundControl extends ButtonBackgroundColorBuiltInControl {
  getId() {
    return ID$R;
  }
  getLabels() {
    return {
      title: "Extended button background control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-background-applied");
  }
}
const extensionButtonBackgroundControl = new ExtensionBuilder$1().addControl(ExtendedButtonBackgroundControl).withSettingsPanelRegistry(PanelRegistry$I).build();
const ID$Q = "extendedButtonBorder";
let PanelRegistry$H = class PanelRegistry11 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(SettingsTab.STYLES, [ID$Q])
    ];
  }
};
class ExtendedButtonBorderControl extends ButtonBorderBuiltInControl {
  getId() {
    return ID$Q;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended border"),
      titleHint: this.api.translate("Extended border hint"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleHint: this.api.translate("Custom style hint"),
      borderStyleTitle: this.api.translate("Custom style label")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-border-applied");
  }
}
const buttonBorderControlExtension = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$H).addControl(ExtendedButtonBorderControl).build();
const ID$P = "extendedButtonBorderRadius";
let ButonPanelRegistry$2 = class ButonPanelRegistry2 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          ID$P
        ]
      )
    ];
  }
};
class ExtendedButtonBorderRadiusControl extends ButtonBorderRadiusBuiltInControl {
  getId() {
    return ID$P;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended button border radius"),
      titleHint: this.api.translate("Extended hint border radius")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-radius-applied");
  }
}
const buttonBorderRadiusExtension = new ExtensionBuilder$1().addControl(ExtendedButtonBorderRadiusControl).withSettingsPanelRegistry(ButonPanelRegistry$2).build();
const ID$O = "extendedButtonColor";
let PanelRegistry$G = class PanelRegistry12 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$O, 0);
  }
};
class ExtendedButtonColorControl extends ButtonColorBuiltInControl {
  getId() {
    return ID$O;
  }
  getLabels() {
    return {
      title: "Extended button color control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-color-applied");
  }
}
const buttonColorControlExtension = new ExtensionBuilder$1().addControl(ExtendedButtonColorControl).withSettingsPanelRegistry(PanelRegistry$G).build();
const ID$N = "builtInButtonFitToContainer";
let ButtonPanelRegistry$f = class ButtonPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$N
        ]
      )
    ];
  }
};
class ExtendedButtonFitToContainerControl extends ButtonFitToContainerBuiltInControl {
  getId() {
    return ID$N;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button fit to container desktop") : this.api.translate("Extended button fit to container mobile")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-fit-to-container-applied");
  }
}
const extensionBuiltInButtonFitToContainer = new ExtensionBuilder$1().addControl(ExtendedButtonFitToContainerControl).withSettingsPanelRegistry(ButtonPanelRegistry$f).build();
const ID$M = "extendedButtonFixedHeight";
let ButonPanelRegistry$1 = class ButonPanelRegistry3 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$M
        ]
      )
    ];
  }
};
class ExtendedButtonFixedHeightControl extends ButtonFixedHeightBuiltInControl {
  getId() {
    return ID$M;
  }
  getLabels() {
    return {
      title: "Extended Btn switcher title",
      counterTitle: "Extended Btn counter",
      alignTitle: "Extended Btn align"
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-fixed-height-applied");
  }
}
const extensionButtonFixedHeightControl = new ExtensionBuilder$1().addControl(ExtendedButtonFixedHeightControl).withSettingsPanelRegistry(ButonPanelRegistry$1).build();
let ButtonPanelRegistry$e = class ButtonPanelRegistry2 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          BUILT_IN_BUTTON_HOVER_COLOR
        ]
      )
    ];
  }
};
const BUILT_IN_BUTTON_HOVER_COLOR = "builtInButtonHoverColor";
class ExtensionBuiltInButtonHoverColor extends ButtonHoverColorBuiltInControl {
  getId() {
    return BUILT_IN_BUTTON_HOVER_COLOR;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover color")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-hover-color-applied");
  }
}
const extensionBuiltInButtonHoverColor = new ExtensionBuilder$1().addControl(ExtensionBuiltInButtonHoverColor).withSettingsPanelRegistry(ButtonPanelRegistry$e).build();
let ButtonPanelRegistry$d = class ButtonPanelRegistry3 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          BUTTON_HOVER_TEXT_COLOR_ID$1
        ]
      )
    ];
  }
};
const BUTTON_HOVER_TEXT_COLOR_ID$1 = "builtInButtonHoverTextColor";
class ExtensionBuiltInButtonHoverTextColor extends ButtonHoverTextColorBuiltInControl {
  getId() {
    return BUTTON_HOVER_TEXT_COLOR_ID$1;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover text color")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-hover-text-color-applied");
  }
}
const extensionBuiltInButtonHoverTextColor = new ExtensionBuilder$1().addControl(ExtensionBuiltInButtonHoverTextColor).withSettingsPanelRegistry(ButtonPanelRegistry$d).build();
const ID$L = "builtInButtonBorderHover";
const BUTTON_BORDER_ID$1 = "extendedButtonBorder";
let ButtonPanelRegistry$c = class ButtonPanelRegistry4 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          ID$L,
          BUTTON_HOVER_TEXT_COLOR_ID$1,
          BUTTON_BORDER_ID$1,
          BUILT_IN_BUTTON_HOVER_COLOR
        ]
      )
    ];
  }
};
class ExtensionBuiltInButtonBorderHover extends ButtonHoverBorderColorBuiltInControl {
  getId() {
    return ID$L;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover border color")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-border-hover-applied");
  }
}
let ButtonBorderControl$1 = class ButtonBorderControl extends ButtonBorderBuiltInControl {
  getId() {
    return BUTTON_BORDER_ID$1;
  }
  getLabels() {
    return {
      title: this.api.translate("Border built in"),
      titleHint: this.api.translate("Border built in hint"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleHint: this.api.translate("Custom style hint"),
      borderStyleTitle: this.api.translate("Custom style label")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    modifier.modifyHtml(root).setClass("custom-button-border-applied");
    return modifier;
  }
};
const extensionBuiltInButtonBorderHover = new ExtensionBuilder$1().addControl(ExtensionBuiltInButtonBorderHover).addControl(ExtensionBuiltInButtonHoverTextColor).addControl(ButtonBorderControl$1).addControl(ExtensionBuiltInButtonHoverColor).withSettingsPanelRegistry(ButtonPanelRegistry$c).build();
const ID$K = "extendedButtonMargins";
class ButonPanelRegistry4 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRIPE][0].addControl(ID$K, 0);
  }
}
class ExtendedButtonMarginsControl extends ButtonMarginsBuiltInControl {
  getId() {
    return ID$K;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button margins desktop") : this.api.translate("Extended button margins mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-margin-applied");
  }
}
const extensionButtonMarginsControl = new ExtensionBuilder$1().addControl(ExtendedButtonMarginsControl).withSettingsPanelRegistry(ButonPanelRegistry4).build();
const ID$J = "extendedButtonPaddingsControl";
let PanelRegistry$F = class PanelRegistry13 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRIPE][0].addControl(ID$J, 0);
  }
};
class ExtendedButtonInternalIndents extends ButtonPaddingsBuiltInControl {
  getId() {
    return ID$J;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended buttons paddings desktop") : this.api.translate("Extended buttons paddings mobile")
    };
  }
  getAdditionalModifications(block) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(block).map((node) => modifier.modifyHtml(node).setClass("custom-internal-indents-applied"));
    return modifier;
  }
}
const extendedButtonPaddingsControl = new ExtensionBuilder$1().addControl(ExtendedButtonInternalIndents).withLocalization({ "en": {
  "Extended buttons paddings desktop": "EN Extended buttons paddings desktop",
  "Extended buttons paddings mobile": "EN Extended buttons paddings mobile"
} }).withSettingsPanelRegistry(PanelRegistry$F).build();
const ID$I = "extendedButtonText";
let ButtonPanelRegistry$b = class ButtonPanelRegistry5 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$I
        ]
      )
    ];
  }
};
class ExtendedButtonTextControl extends ButtonTextBuiltInControl {
  getId() {
    return ID$I;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended button text control")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-text-applied");
  }
}
const buttonTextControlExtension = new ExtensionBuilder$1().addControl(ExtendedButtonTextControl).withSettingsPanelRegistry(ButtonPanelRegistry$b).build();
const ID$H = "extendedButtonTextSize";
let ButtonPanelRegistry$a = class ButtonPanelRegistry6 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          ID$H
        ]
      )
    ];
  }
};
class ExtendedButtonTextSizeControl extends ButtonTextSizeBuiltInControl {
  getId() {
    return ID$H;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button text size desktop") : this.api.translate("Extended button text size mobile")
    };
  }
  getAdditionalModifications(_root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(_root).forEach((node) => {
      modifier.modifyHtml(node).setClass("custom-font-size-applied");
    });
    return modifier;
  }
}
const extensionButtonTextSizeControl = new ExtensionBuilder$1().addControl(ExtendedButtonTextSizeControl).withSettingsPanelRegistry(ButtonPanelRegistry$a).build();
const ID$G = "extendedButtonVisibility";
let ButtonPanelRegistry$9 = class ButtonPanelRegistry7 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$G
        ]
      )
    ];
  }
};
class ExtendedButtonVisibilityControl extends ButtonVisibilityBuiltInControl {
  getId() {
    return ID$G;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button visibility desktop") : this.api.translate("Extended button visibility mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-button-visibility-applied");
  }
}
const extensionButtonVisibilityControl = new ExtensionBuilder$1().addControl(ExtendedButtonVisibilityControl).withSettingsPanelRegistry(ButtonPanelRegistry$9).build();
const ID$F = "builtInTextStyleAndColor";
let ButtonPanelRegistry$8 = class ButtonPanelRegistry8 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          ID$F
        ]
      )
    ];
  }
};
class ExtensionBuiltInButtonTextStyleAndColor extends ButtonTextStyleAndFontColorBuiltInControl {
  getId() {
    return ID$F;
  }
  getLabels() {
    return {
      colorTitle: this.api.translate("Button built in text color"),
      styleTitle: this.api.translate("Button built in text style")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-text-color-applied");
  }
}
const extensionButtonTextStyleAndColorControl = new ExtensionBuilder$1().addControl(ExtensionBuiltInButtonTextStyleAndColor).withSettingsPanelRegistry(ButtonPanelRegistry$8).build();
const ID$E = "extendedContainerBackgroundColor";
let PanelRegistry$E = class PanelRegistry14 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.CONTAINER][0].addControl(ID$E, 0);
  }
};
class ExtendedContainerBackgroundColorControl extends ContainerBackgroundColorBuiltInControl {
  getId() {
    return ID$E;
  }
  getLabels() {
    return {
      title: "Extended container background control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-container-bg-color-applied");
  }
}
const extensionContainerBackgroundControl = new ExtensionBuilder$1().addControl(ExtendedContainerBackgroundColorControl).withSettingsPanelRegistry(PanelRegistry$E).build();
const ID$D = "extendedContainerBackgroundImage";
let PanelRegistry$D = class PanelRegistry15 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.CONTAINER][0].addControl(ID$D, 0);
  }
};
class ExtendedContainerBackgroundImageControl extends ContainerBackgroundImageBuiltInControl {
  getId() {
    return ID$D;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended container background image control"),
      titleHint: this.api.translate("Extended container title hint"),
      repeat: this.api.translate("Extended container repeat"),
      repeatHint: this.api.translate("Extended container repeat hint"),
      horizontalPosition: this.api.translate("Extended container horizontal position"),
      verticalPosition: this.api.translate("Extended container vertical position"),
      backgroundWidth: this.api.translate("Extended container background width"),
      backgroundHeight: this.api.translate("Extended container background height")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-container-bg-image-applied");
  }
}
const extensionContainerBackgroundImageControl = new ExtensionBuilder$1().addControl(ExtendedContainerBackgroundImageControl).withSettingsPanelRegistry(PanelRegistry$D).build();
const ID$C = "extendedContainerBorder";
let PanelRegistry$C = class PanelRegistry16 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.CONTAINER] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [ID$C])
    ];
    controls2[BlockType.STRUCTURE] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [ID$C])
    ];
  }
};
class ExtendedContainerBorderControl extends ContainerBorderBuiltInControl {
  getId() {
    return ID$C;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended container border"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleTitle: this.api.translate("Custom style label"),
      borderStyleHint: this.api.translate("Custom style hint")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(root).forEach((node) => {
      modifier.modifyHtml(node).setClass("custom-container-border-applied");
    });
    return modifier;
  }
}
const extensionContainerBorderControl = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$C).addControl(ExtendedContainerBorderControl).build();
const ID$B = "extendedContainerBorderRadius";
let PanelRegistry$B = class PanelRegistry17 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE] = [
      new SettingsPanelTab$1(SettingsTab.STYLES, [ID$B])
    ];
  }
};
class ExtendedContainerBorderRadiusControl extends ContainerBorderRadiusBuiltInControl {
  getId() {
    return ID$B;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended container border radius")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(root).forEach((node) => {
      modifier.modifyHtml(node).setClass("custom-container-border-radius-applied");
    });
    return modifier;
  }
}
const extensionContainerBorderRadiusControl = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$B).addControl(ExtendedContainerBorderRadiusControl).build();
const ID$A = "extendedContainerVisibility";
let ButtonPanelRegistry$7 = class ButtonPanelRegistry9 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.CONTAINER] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$A
        ]
      )
    ];
  }
};
class ExtendedContainerVisibilityControl extends ContainerVisibilityBuiltInControl {
  getId() {
    return ID$A;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended container visibility desktop") : this.api.translate("Extended container visibility mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-container-visibility-applied");
  }
}
const extensionContainerVisibilityControl = new ExtensionBuilder$1().addControl(ExtendedContainerVisibilityControl).withSettingsPanelRegistry(ButtonPanelRegistry$7).build();
const ID$z = "extendedBlockPaddings_text";
let PanelRegistry$A = class PanelRegistry18 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0] = new SettingsPanelTab$1(SettingsTab.SETTINGS, [
      ID$z
    ]);
  }
};
class ExtendedBlockPaddingsControl extends TextPaddingsBuiltInControl {
  getId() {
    return ID$z;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended block paddings") : void 0
    };
  }
  getAdditionalModifications(block) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(block).map(
      (node) => modifier.modifyHtml(node).setClass("custom-paddings-applied")
    );
    return modifier;
  }
}
const extendedBlockPaddingsControl = new ExtensionBuilder$1().addControl(ExtendedBlockPaddingsControl).withLocalization({
  "en": {
    "Extended block paddings": "EN Extended text block paddings"
  },
  "uk": {
    "Extended block paddings": "Зовнішні відступи блоку текст"
  }
}).withSettingsPanelRegistry(PanelRegistry$A).build();
const TEXT_ID = "extendedBlockPaddingsMultipleText";
const BUTTON_ID$1 = "extendedBlockPaddingsMultipleButton";
let PanelRegistry$z = class PanelRegistry19 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRIPE][0].addControl(TEXT_ID, 0);
    controls2[BlockType.STRIPE][0].addControl(BUTTON_ID$1, 1);
  }
};
let ExtendedBlockTextPaddingsControl$1 = class ExtendedBlockTextPaddingsControl extends TextPaddingsBuiltInControl {
  getId() {
    return TEXT_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text block paddings desktop") : this.api.translate("Extended text block paddings mobile")
    };
  }
};
let ExtendedBlockButtonMarginsControl$1 = class ExtendedBlockButtonMarginsControl extends ButtonMarginsBuiltInControl {
  getId() {
    return BUTTON_ID$1;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button block paddings desktop") : this.api.translate("Extended button block paddings mobile")
    };
  }
};
const extensionMultiplePaddings = new ExtensionBuilder$1().addControl(ExtendedBlockTextPaddingsControl$1).addControl(ExtendedBlockButtonMarginsControl$1).withSettingsPanelRegistry(PanelRegistry$z).build();
const CUSTOM_TITLE_CONTROL_ID = "extensionCustomTitle";
let PanelRegistry$y = class PanelRegistry20 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    const controlIds = controls2["MESSAGE_SETTINGS"][0].getControlsIds();
    controls2["MESSAGE_SETTINGS"][0].deleteControl(controlIds[0]);
    controls2["MESSAGE_SETTINGS"][0].addControl(CUSTOM_TITLE_CONTROL_ID, 0);
  }
};
class CustomTitleControl extends Control$1 {
  getId() {
    return CUSTOM_TITLE_CONTROL_ID;
  }
  getTemplate() {
    const { LABEL, TEXTAREA } = UIElementType$1;
    const {
      LABEL: { text: labelTextAttr },
      TEXTAREA: { name: textareaNameAttr, placeholder: textareaPlaceholderAttr }
    } = UEAttr$1;
    return `
      <div class="container e2e-custom-title-extension">
        <${LABEL} ${labelTextAttr}="${this.api.translate("Custom subject|title control")}:"></${LABEL}>
        
        <${TEXTAREA} ${textareaNameAttr}="customNameTextArea" ${textareaPlaceholderAttr}="customPlaceholderTextArea"></${TEXTAREA}>
      </div>
    `;
  }
  onRender() {
    const modifier = this.api.getDocumentModifier();
    const root = this.api.getDocumentRootHtmlNode();
    this.api.onValueChanged("customNameTextArea", (newValue, _) => {
      const head = root.querySelector("head");
      const title = head.querySelector("title");
      modifier.modifyHtml(title).replaceWith(`<title>${newValue}</title>`).apply(new ModificationDescription$1("Modify title"));
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this.#patchControl();
  }
  #patchControl() {
    const root = this.api.getDocumentRootHtmlNode();
    const head = root.querySelector("head");
    const title = head.querySelector("title");
    this.api.updateValues({
      "customNameTextArea": title.getInnerText()
    });
  }
}
const extensionCustomTitle = new ExtensionBuilder$1().addControl(CustomTitleControl).withSettingsPanelRegistry(PanelRegistry$y).build();
const ID$y = "custom-title";
class CustomTitleWithPopoverPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2["MESSAGE_SETTINGS"][0].addControl(ID$y, 0);
  }
}
const customTitleElementId = "custom-title-element";
class CustomTitleElement extends UIElement$1 {
  getId() {
    return customTitleElementId;
  }
  getTemplate() {
    return `
      <div>
        <ue-button name="openEmojiPopover">
          Emoji
        </ue-button>
        <ue-button name="openAiHiddenPreheaderPopover">
          AI Hidden Preheader
        </ue-button>
        <ue-button name="openSubjectTitlePopover">
          Subject Title
        </ue-button>
        <ue-button name="openTextAiPopover">
          AI Text
        </ue-button>
      </div>
    `;
  }
  onRender(container) {
    const emojiButton = container.querySelector('ue-button[name="openEmojiPopover"]');
    emojiButton.addEventListener("change", () => {
      this.api.openEmojiPopover({
        targetElement: emojiButton,
        preferredSides: [],
        onResult: (_response) => {
        }
      });
    });
    const aiHiddenPreheaderButton = container.querySelector('ue-button[name="openAiHiddenPreheaderPopover"]');
    aiHiddenPreheaderButton.addEventListener("change", () => {
      this.api.openAIPopover({
        targetElement: aiHiddenPreheaderButton,
        preferredSides: ["bottom", "right"],
        type: "aiHiddenPreheader",
        value: "",
        onResult: (_response) => {
        }
      });
    });
    const subjectTitleButton = container.querySelector('ue-button[name="openSubjectTitlePopover"]');
    subjectTitleButton.addEventListener("change", () => {
      this.api.openAIPopover({
        targetElement: subjectTitleButton,
        preferredSides: ["bottom", "right"],
        type: "aiSubject",
        value: "",
        onResult: (_response) => {
        }
      });
    });
    const textAiButton = container.querySelector('ue-button[name="openTextAiPopover"]');
    textAiButton.addEventListener("change", () => {
      this.api.openAIPopover({
        targetElement: textAiButton,
        value: "Hello world",
        preferredSides: ["left"],
        type: "aiText",
        onResult: (_response) => {
        }
      });
    });
  }
}
class CustomTitle extends Control$1 {
  getId() {
    return ID$y;
  }
  getTemplate() {
    return `
      <custom-title-element>

      </custom-title-element>
    `;
  }
}
const customTitleWithPopover = new ExtensionBuilder$1().addControl(CustomTitle).addUiElement(CustomTitleElement).withSettingsPanelRegistry(CustomTitleWithPopoverPanelRegistry).build();
const TRANSITION_CONTROL = "ed5949-transition-control";
const ROOT_A = "ed5949-root-a";
const ROOT_B = "ed5949-root-b";
let PanelRegistry$x = class PanelRegistry21 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[ROOT_A] = [new SettingsPanelTab$1(SettingsTab.STYLES, [TRANSITION_CONTROL])];
    controls2[ROOT_B] = [new SettingsPanelTab$1(SettingsTab.DATA, [TRANSITION_CONTROL])];
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(SettingsTab.STYLES, [BuiltInControlTypes.BLOCK_BUTTON.BORDER]),
      new SettingsPanelTab$1(SettingsTab.DATA, [BuiltInControlTypes.BLOCK_BUTTON.BORDER])
    ];
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [BuiltInControlTypes.BLOCK_TEXT.PARAGRAPH_STYLE]),
      new SettingsPanelTab$1(SettingsTab.STYLES, ["displayConditionsV2"])
    ];
  }
};
class TransitionControl extends Control$1 {
  getId() {
    return TRANSITION_CONTROL;
  }
  getTemplate() {
    const tag = UIElementType$1.BUTTON;
    return `<${tag} ${UEAttr$1.BUTTON.name}="switchRoot" ${UEAttr$1.BUTTON.caption}="Switch extension root"></${tag}>`;
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
  }
  onRender() {
    this.api.onValueChanged("switchRoot", () => {
      this.api.getDocumentModifier().modifyHtml(this.node).setAttribute("esd-extension-block-id", ROOT_B).apply(new ModificationDescription$1("Switch ED5949 extension root"));
    });
  }
}
class TransitionBlockA extends Block$1 {
  getId() {
    return ROOT_A;
  }
  getName() {
    return "Transition A";
  }
  getDescription() {
    return "ED5949 selected root marker transition";
  }
  getIcon() {
    return "new-window";
  }
  getTemplate() {
    return '<td style="padding:20px"><img src="https://example.com/transition.png" width="120" height="80"></td>';
  }
}
class TransitionBlockB extends TransitionBlockA {
  getId() {
    return ROOT_B;
  }
  getName() {
    return "Transition B";
  }
}
const displayConditionsRegression = new ExtensionBuilder$1().addBlock(TransitionBlockA).addBlock(TransitionBlockB).addControl(TransitionControl).withSettingsPanelRegistry(PanelRegistry$x).build();
const BLOCK_ID$8 = "element-lock-category-block";
const STYLE_CONTROL_ID = "elLockStyleControl";
const CONTENT_CONTROL_ID = "elLockContentControl";
const STYLE_SWITCHER_NAME = "styleSwitch";
const CONTENT_SWITCHER_NAME = "contentSwitch";
let PanelRegistry$w = class PanelRegistry22 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$8] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [STYLE_CONTROL_ID, CONTENT_CONTROL_ID])];
  }
};
class StyleControl extends Control$1 {
  getId() {
    return STYLE_CONTROL_ID;
  }
  // Explicitly a style control -> governed by the style sublock.
  getElementLockCategory() {
    return ElementLockCategory.STYLE;
  }
  getTemplate() {
    const { SWITCHER } = UIElementType$1;
    return `<div class="container e2e-el-lock-style-control">
              <${SWITCHER} ${UEAttr$1.SWITCHER.name}="${STYLE_SWITCHER_NAME}"></${SWITCHER}>
            </div>`;
  }
  onRender() {
    const modifier = this.api.getDocumentModifier();
    this.api.onValueChanged(STYLE_SWITCHER_NAME, (newValue) => {
      const block = this.api.getDocumentRootHtmlNode().querySelector(`.esd-${BLOCK_ID$8}`);
      if (!block) {
        return;
      }
      modifier.modifyHtml(block).setStyle("background-color", newValue ? "#eeeeee" : "#ffffff").apply(new ModificationDescription$1("Set demo block background"));
    });
  }
}
class ContentControl extends Control$1 {
  getId() {
    return CONTENT_CONTROL_ID;
  }
  // No getElementLockCategory() override -> defaults to CONTENT.
  getTemplate() {
    const { SWITCHER } = UIElementType$1;
    return `<div class="container e2e-el-lock-content-control">
              <${SWITCHER} ${UEAttr$1.SWITCHER.name}="${CONTENT_SWITCHER_NAME}"></${SWITCHER}>
            </div>`;
  }
  onRender() {
    const modifier = this.api.getDocumentModifier();
    this.api.onValueChanged(CONTENT_SWITCHER_NAME, (newValue) => {
      const block = this.api.getDocumentRootHtmlNode().querySelector(`.esd-${BLOCK_ID$8}`);
      if (!block) {
        return;
      }
      modifier.modifyHtml(block).setAttribute("data-demo-on", newValue ? "true" : "false").apply(new ModificationDescription$1("Set demo block flag"));
    });
  }
}
class ElementLockCategoryBlock extends Block$1 {
  getId() {
    return BLOCK_ID$8;
  }
  getIcon() {
    return "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
  }
  getName() {
    return this.api.translate("Element Lock Category Demo");
  }
  getDescription() {
    return this.api.translate("Demo block with a style-locked and a content-locked control");
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
  }
  getTemplate() {
    return '<td><div class="element-lock-demo-content">Element lock category demo</div></td>';
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
  // Emits a content mutation on selection. Under a content Element Lock this must not run (ED-8756),
  // otherwise selecting a content-locked block emits — and, against the backend, gets rejected — a
  // content patch, which breaks selection.
  onSelect(node) {
    this.api.getDocumentModifier().modifyHtml(node).setAttribute("data-on-select-ran", "true");
  }
}
const elementLockCategoryControl = new ExtensionBuilder$1().addControl(StyleControl).addControl(ContentControl).withSettingsPanelRegistry(PanelRegistry$w).addBlock(ElementLockCategoryBlock).build();
const BACKGROUND_CONTROL$2 = "backgroundControl";
const ID$x = "expandableControlExtension";
let PanelRegistry$v = class PanelRegistry23 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$x, 0);
  }
};
class expandableControlExtension extends Control$1 {
  disabled = false;
  getId() {
    return ID$x;
  }
  getTemplate() {
    const { NESTED_CONTROL } = UIElementType$1;
    return `
            <${UIElementType$1.EXPANDABLE} ${UEAttr$1.EXPANDABLE.expanded}="false" ${UEAttr$1.EXPANDABLE.disabled}="${this.disabled}" name="exp1">
            
                <${UIElementType$1.EXPANDABLE_HEADER}>
                
                  Product name
                       
                </${UIElementType$1.EXPANDABLE_HEADER}>
                
                <${UIElementType$1.EXPANDABLE_CONTENT}>
                
                   <${NESTED_CONTROL} 
                        ${UEAttr$1.NESTED_CONTROL.name}="${BACKGROUND_CONTROL$2}" 
                        ${UEAttr$1.NESTED_CONTROL.controlId}="${BuiltInControlTypes.GENERAL.BACKGROUND_COLOR}">                               
                   </{NESTED_CONTROL}>
              
                   
                </${UIElementType$1.EXPANDABLE_CONTENT}> 
                
            </${UIElementType$1.EXPANDABLE}>
    `;
  }
  onDocumentChanged(_node) {
    super.onDocumentChanged(_node);
    this.disabled = !this.disabled;
    this.api.setUIEAttribute("exp1", UEAttr$1.EXPANDABLE.disabled, this.disabled);
  }
}
const expandableControlExtension$1 = new ExtensionBuilder$1().addControl(expandableControlExtension).withSettingsPanelRegistry(PanelRegistry$v).build();
const PRODUCT_STRUCTURE_ID$3 = "product-block-id";
const TEXT_FIXED_HEIGHT_ID = "text-fixed-height-id";
let ProductStructureBlock$3 = class ProductStructureBlock extends Block$1 {
  getId() {
    return PRODUCT_STRUCTURE_ID$3;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Product");
  }
  getDescription() {
    return this.api.translate("Product description");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
            <td>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
            </td>`;
  }
};
let TextFixedHeightControl$1 = class TextFixedHeightControl2 extends TextFixedHeightBuiltInControl {
  getId() {
    return TEXT_FIXED_HEIGHT_ID;
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".esd-block-text");
  }
  getAdditionalModifications(root) {
    return this.api.getDocumentModifier().modifyHtml(root).setClass("fixed-height-root-updated");
  }
  getLabels() {
    return {
      title: "Text switcher title",
      counterTitle: "Text counter",
      alignTitle: "Text align"
    };
  }
};
let PanelRegistry$u = class PanelRegistry24 extends SettingsPanelRegistry$1 {
  registerBlockControls(_blockControlsMap) {
    _blockControlsMap[PRODUCT_STRUCTURE_ID$3] = [
      new SettingsPanelTab$1("Settings", [
        TEXT_FIXED_HEIGHT_ID
      ]).withLabel("Settings")
    ];
  }
};
const extensionFixedHeightControl = new ExtensionBuilder$1().addBlock(ProductStructureBlock$3).addControl(TextFixedHeightControl$1).withSettingsPanelRegistry(PanelRegistry$u).build();
const BLOCK_ID$7 = "hidden-element-state-block-id";
const BLOCK_CLASS = "esd-hidden-element-state-block-extension";
const CONTROL_ID$c = "hidden-element-state-control-id";
const TAB_ID = "hidden-element-state-tab-id";
const UI_NAME = "hiddenElementState";
class HiddenElementStateControl extends Control$1 {
  node = void 0;
  getId() {
    return CONTROL_ID$c;
  }
  getTemplate() {
    return `
      <div class="container e2e-hidden-element-state-select">
        <${UIElementType$1.LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Hidden element state")}"></${UIElementType$1.LABEL}>
        <${UIElementType$1.SELECTPICKER}
          ${UEAttr$1.SELECTPICKER.name}="${UI_NAME}"
          ${UEAttr$1.SELECTPICKER.placeholder}="${this.api.translate("Select hidden element state")}">
        </${UIElementType$1.SELECTPICKER}>
      </div>`;
  }
  onRender() {
    this.api.setUIEAttribute(UI_NAME, UEAttr$1.SELECTPICKER.items, [
      {
        [UEAttr$1.SELECT_ITEM.text]: this.api.translate("Visible"),
        [UEAttr$1.SELECT_ITEM.value]: "none"
      },
      {
        [UEAttr$1.SELECT_ITEM.text]: this.api.translate("Hide on Mobile"),
        [UEAttr$1.SELECT_ITEM.value]: "mobile"
      },
      {
        [UEAttr$1.SELECT_ITEM.text]: this.api.translate("Hide on Desktop"),
        [UEAttr$1.SELECT_ITEM.value]: "desktop"
      }
    ]);
    this.api.onValueChanged(UI_NAME, (newValue) => {
      this.api.getDocumentModifier().modifyHtml(this.node).setHiddenElementState(newValue === "none" ? void 0 : newValue).apply(new ModificationDescription$1(`Set hidden element state to ${newValue}`));
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this.api.updateValues({
      [UI_NAME]: this.api.getValues()[UI_NAME] ?? "none"
    });
  }
}
class HiddenElementStateBlock extends Block$1 {
  getId() {
    return BLOCK_ID$7;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Hidden Element State Block");
  }
  getCustomRenderer() {
  }
  getDescription() {
    return this.api.translate("Test block extension for hidden element state");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td class="${BLOCK_CLASS}"><h1>Hidden element state block</h1></td>`;
  }
}
class HiddenElementStatePanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$7] = [
      new SettingsPanelTab$1(
        TAB_ID,
        [CONTROL_ID$c]
      ).withLabel(this.api.translate("Hidden state"))
    ];
  }
}
const hiddenElementStateBlock = new ExtensionBuilder$1().withSettingsPanelRegistry(HiddenElementStatePanelRegistry).addBlock(HiddenElementStateBlock).addControl(HiddenElementStateControl).build();
const CONTROL_ID$b = "custom-control-id";
const BLOCK_ID$6 = "custom-block-id";
let CustomControl$1 = class CustomControl extends Control$1 {
  #node;
  getId() {
    return CONTROL_ID$b;
  }
  getTemplate() {
    return `
            <div class="container">
                <${UIElementType$1.LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Test empty placeholder")}:"></${UIElementType$1.LABEL}>

                <${UIElementType$1.SELECTPICKER} ${UEAttr$1.SELECTPICKER.name}="customPropValue"
                    ${UEAttr$1.SELECTPICKER.placeholder}="${this.api.translate("Test empty placeholder")}">
                </${UIElementType$1.SELECTPICKER}>
            </div>`;
  }
  onRender() {
    const selectItems = [];
    for (let i = 1; i <= 5; i++) {
      selectItems.push({
        [UEAttr$1.SELECT_ITEM.text]: i,
        [UEAttr$1.SELECT_ITEM.value]: i
      });
    }
    this.api.setUIEAttribute(
      "customPropValue",
      UEAttr$1.SELECTPICKER.items,
      selectItems
    );
    this.api.onValueChanged("customPropValue", (newValue, _) => {
      const modifier = this.api.getDocumentModifier();
      const rootNodeConfig = this.#node.getNodeConfig() ?? {};
      const newConfig = { ...rootNodeConfig, customProp: newValue };
      modifier.modifyHtml(this.#node).setNodeConfig(newConfig).apply(new ModificationDescription$1("Improve changes"));
    });
  }
  onTemplateNodeUpdated(node) {
    this.#node = node;
    const customPropValue = this.#node.getNodeConfig()?.customProp;
    this.api.updateValues({ customPropValue });
  }
};
class CustomBlock2 extends Block$1 {
  getId() {
    return BLOCK_ID$6;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test Block Extension");
  }
  getCustomRenderer() {
  }
  getDescription() {
    return this.api.translate("Test Block Extension Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return "<td><h1>Test block extension</h1></td>";
  }
}
let PanelRegistry$t = class PanelRegistry25 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$6] = [
      new SettingsPanelTab$1(
        "Test tab",
        [CONTROL_ID$b]
      ).withLabel(this.api.translate("Test tab"))
    ];
  }
};
const multipleCustomControlWithEmptyState = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$t).addBlock(CustomBlock2).addControl(CustomControl$1).build();
const PRODUCT_CARD_NAME_ALIGN_CONTROL_ID = "card-name-align-control";
const PRODUCT_CARD_PRICE_ALIGN_CONTROL_ID = "card-price-align-control";
const PRODUCT_STRUCTURE_ID$2 = "product-structure";
class CardNameAlignControl extends TextAlignBuiltInControl {
  getId() {
    return PRODUCT_CARD_NAME_ALIGN_CONTROL_ID;
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".esd-block-text.name");
  }
  getLabels() {
    return {
      title: this.api.translate("Product Name Align")
    };
  }
}
class CardPriceAlignControl extends TextAlignBuiltInControl {
  getId() {
    return PRODUCT_CARD_PRICE_ALIGN_CONTROL_ID;
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".esd-block-text.price");
  }
  getLabels() {
    return {
      title: this.api.translate("Product Price Align")
    };
  }
}
let SampleSettingsPanelRegistry$2 = class SampleSettingsPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0] = new SettingsPanelTab$1(
      "settings",
      [
        PRODUCT_CARD_NAME_ALIGN_CONTROL_ID,
        PRODUCT_CARD_PRICE_ALIGN_CONTROL_ID
      ]
    );
    controls2[PRODUCT_STRUCTURE_ID$2] = [
      new SettingsPanelTab$1(
        "settings",
        [
          PRODUCT_CARD_NAME_ALIGN_CONTROL_ID,
          PRODUCT_CARD_PRICE_ALIGN_CONTROL_ID
        ]
      )
    ];
  }
};
let ProductStructureBlock$2 = class ProductStructureBlock2 extends Block$1 {
  getId() {
    return PRODUCT_STRUCTURE_ID$2;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Product");
  }
  getDescription() {
    return this.api.translate("Product description");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
            <td>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
            </td>`;
  }
};
const multipleTextAlignExtension = new ExtensionBuilder$1().withSettingsPanelRegistry(SampleSettingsPanelRegistry$2).addBlock(ProductStructureBlock$2).addControl(CardNameAlignControl).addControl(CardPriceAlignControl).build();
const TEXT_STYLE_NAME_CONTROL_ID = "card-name-align-control";
const TEXT_STYLE_PRICE_CONTROL_ID = "card-price-align-control";
const PRODUCT_STRUCTURE_ID$1 = "product-structure-check";
class CardNameTextStyleControl extends TextStyleBuiltInControl {
  getId() {
    return TEXT_STYLE_NAME_CONTROL_ID;
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".esd-block-text.name");
  }
  getLabels() {
    return {
      title: this.api.translate("Text style name")
    };
  }
}
class CardPriceTextStyleControl extends TextStyleBuiltInControl {
  getId() {
    return TEXT_STYLE_PRICE_CONTROL_ID;
  }
  getTargetNodes(root) {
    return root.querySelectorAll(".esd-block-text.price");
  }
  getLabels() {
    return {
      title: this.api.translate("Text style price")
    };
  }
}
let SampleSettingsPanelRegistry$1 = class SampleSettingsPanelRegistry2 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[PRODUCT_STRUCTURE_ID$1] = [
      new SettingsPanelTab$1(
        "settings",
        [
          TEXT_STYLE_NAME_CONTROL_ID,
          TEXT_STYLE_PRICE_CONTROL_ID
        ]
      )
    ];
  }
};
let ProductStructureBlock$1 = class ProductStructureBlock3 extends Block$1 {
  getId() {
    return PRODUCT_STRUCTURE_ID$1;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Product");
  }
  getDescription() {
    return this.api.translate("Product description");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
            <td>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_TEXT} class="name">
                        <p style="color: #555555; line-height: 200%;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT} class="price">
                        <p style="color: #555555; line-height: 200%;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_TEXT} class="name">
                        <p style="color: #555555; line-height: 200%;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT} class="price">
                        <p style="color: #555555; line-height: 200%;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
            </td>`;
  }
};
const multipleTextStyleExtension = new ExtensionBuilder$1().withSettingsPanelRegistry(SampleSettingsPanelRegistry$1).addBlock(ProductStructureBlock$1).addControl(CardNameTextStyleControl).addControl(CardPriceTextStyleControl).build();
const ID$w = "nestedControlExtension";
const DISABLED_ID = "disabledNestedControlExtension";
const BACKGROUND_CONTROL$1 = "backgroundControl";
const DISABLED_BACKGROUND_CONTROL = "disabledBackgroundControl";
const BACKGROUND_SWITCHER = "backgroundSwitcher";
let PanelRegistry$s = class PanelRegistry26 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$w, 0);
    controls2[BlockType.BLOCK_TEXT][0].addControl(DISABLED_ID, 0);
  }
};
let NestedControlExtension$1 = class NestedControlExtension extends Control$1 {
  #switcher;
  getId() {
    return ID$w;
  }
  getTemplate() {
    const { LABEL, SWITCHER, NESTED_CONTROL } = UIElementType$1;
    return `
            <div>
                <${LABEL} ${UEAttr$1.LABEL.text}="Enable background control:"></${LABEL}>
                <${SWITCHER} ${UEAttr$1.SWITCHER.name}="${BACKGROUND_SWITCHER}" class="e2e-background-switcher"></${SWITCHER}>
            </div>
            <${NESTED_CONTROL} ${UEAttr$1.NESTED_CONTROL.name}="${BACKGROUND_CONTROL$1}" 
                               ${UEAttr$1.NESTED_CONTROL.controlId}="${BuiltInControlTypes.GENERAL.BACKGROUND_COLOR}">                               
            </{NESTED_CONTROL}>`;
  }
  onRender() {
    this.api.onValueChanged(BACKGROUND_SWITCHER, this._enableBackgroundControl.bind(this));
  }
  onTemplateNodeUpdated(node) {
    const backgroundApplied = !!node.getAttribute("bgcolor");
    this.api.updateValues({ [BACKGROUND_SWITCHER]: this.#switcher || backgroundApplied });
    this.api.setVisibility(BACKGROUND_CONTROL$1, this.#switcher || backgroundApplied);
  }
  _enableBackgroundControl(enable) {
    this.#switcher = enable;
    this.api.setVisibility(BACKGROUND_CONTROL$1, enable);
  }
};
class DisabledNestedControlExtension extends Control$1 {
  getId() {
    return DISABLED_ID;
  }
  getTemplate() {
    const { NESTED_CONTROL, LABEL } = UIElementType$1;
    return `<${LABEL} ${UEAttr$1.LABEL.text}="Disabled nested control:"></${LABEL}>
            <${NESTED_CONTROL} ${UEAttr$1.NESTED_CONTROL.name}="${DISABLED_BACKGROUND_CONTROL}" 
                               ${UEAttr$1.NESTED_CONTROL.controlId}="${BuiltInControlTypes.GENERAL.BACKGROUND_COLOR}"                               
                               ${UEAttr$1.NESTED_CONTROL.disabled}="true">                               
            </{NESTED_CONTROL}>`;
  }
  onRender() {
  }
  onTemplateNodeUpdated(_node) {
  }
}
const nestedBackgroundControl = new ExtensionBuilder$1().addControl(NestedControlExtension$1).addControl(DisabledNestedControlExtension).withSettingsPanelRegistry(PanelRegistry$s).build();
const NESTED_ID = "nestedControlID";
class NestedControlExtension2 extends Control$1 {
  getId() {
    return NESTED_ID;
  }
  getTemplate() {
    const { NESTED_CONTROL } = UIElementType$1;
    const { NESTED_CONTROL: { name, controlId } } = UEAttr$1;
    return `<${NESTED_CONTROL} ${name}="${BuiltInControlTypes.GENERAL.TEXT_LINE_SPACING}" 
                               ${controlId}="${BuiltInControlTypes.GENERAL.TEXT_LINE_SPACING}">                               
            </{NESTED_CONTROL}>`;
  }
}
let PanelRegistry$r = class PanelRegistry27 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0].addControl(NESTED_ID, 0);
  }
};
const nestedControlVisibility = new ExtensionBuilder$1().addControl(NestedControlExtension2).withSettingsPanelRegistry(PanelRegistry$r).build();
const CONTROL_ID$a = "reinitializedControlExtension";
const ELEMENT_ID = "reinitializedElementExtension";
const SWITCHER_NAME$4 = "switcher";
let PanelRegistry$q = class PanelRegistry28 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(CONTROL_ID$a, 0);
  }
};
class ReinitializedControlExtension extends Control$1 {
  getId() {
    return CONTROL_ID$a;
  }
  getTemplate() {
    return `<div class="e2e-reinitialized-control"><${ELEMENT_ID} ${UEAttr$1.DEFAULT.name}="${SWITCHER_NAME$4}"></${ELEMENT_ID}></div>`;
  }
  onRender() {
    this.api.onValueChanged(SWITCHER_NAME$4, this._toggleClass.bind(this));
  }
  onTemplateNodeUpdated(node) {
    this.link = node.querySelector("a");
    this.api.updateValues({ [SWITCHER_NAME$4]: this.link.hasClass(this._getClass()) });
  }
  _getClass() {
    return "test-class";
  }
  _toggleClass(add) {
    if (add) {
      this.api.getDocumentModifier().modifyHtml(this.link).setClass(this._getClass()).apply(new ModificationDescription$1("Class added"));
    } else {
      this.api.getDocumentModifier().modifyHtml(this.link).removeClass(this._getClass()).apply(new ModificationDescription$1("Class removed"));
    }
  }
}
class ReinitializedElement extends UIElement$1 {
  getId() {
    return ELEMENT_ID;
  }
  onRender(container) {
    this._checkbox = container.querySelector("input");
    this._listener = this._onChange.bind(this);
    this._checkbox.addEventListener("change", this._listener);
  }
  onDestroy() {
    this._checkbox.removeEventListener("change", this._listener);
  }
  _onChange(event) {
    this.api.triggerValueChange(event.target.checked);
  }
  getValue() {
    return this._checkbox.checked;
  }
  setValue(value) {
    this._checkbox.checked = value;
  }
  getTemplate() {
    return '<div class="event-id-switcher"><input type="checkbox" title="Add class"></div>';
  }
}
const reinitializedExtension = new ExtensionBuilder$1().addControl(ReinitializedControlExtension).addUiElement(ReinitializedElement).withSettingsPanelRegistry(PanelRegistry$q).build();
const BLOCK_ID$5 = "test-block-id";
const SELECT_CHANGE_FIRST_TAB_ID = "select-change-first-tab-id";
const SELECT_CHANGE_SECOND_TAB_ID = "select-change-second-tab-id";
const FIRST_TAB_ID = "first-tab-id";
const SECOND_TAB_ID = "second-tab-id";
class ExtensionBlock extends Block$1 {
  getId() {
    return BLOCK_ID$5;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  isEnabled() {
    return true;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Test block");
  }
  getDescription() {
    return this.api.translate("Test block description");
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getTemplate() {
    return `<td>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tbody>
                  <tr>
                    <td align="center" class="esd-block-button">
                      <span class="es-button-border">
                        <a href="" target="_blank" class="es-button">
                          Test Button
                        </a>
                      </span>
                  </tr>
                </tbody>
              </table>
            </td>`;
  }
}
class SelectChangeFirstPanel extends Control$1 {
  getId() {
    return SELECT_CHANGE_FIRST_TAB_ID;
  }
  getTemplate() {
    const { LABEL, SELECTPICKER } = UIElementType$1;
    return `
            <div class="container first-select">
                <${LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Action to change tab 1")}:"></${LABEL}>

                <${SELECTPICKER} ${UEAttr$1.SELECTPICKER.name}="actionToChangeTab1"
                    ${UEAttr$1.SELECTPICKER.placeholder}="${this.api.translate("Action to change tab 1")}">
                </${SELECTPICKER}>
            </div>`;
  }
  onRender() {
    const selectItems = [];
    for (let i = 1; i <= 10; i++) {
      selectItems.push({
        [UEAttr$1.SELECT_ITEM.text]: `Action ${i}`,
        [UEAttr$1.SELECT_ITEM.value]: i
      });
    }
    this.api.setUIEAttribute(
      "actionToChangeTab1",
      UEAttr$1.SELECTPICKER.items,
      selectItems
    );
    this.api.onValueChanged("actionToChangeTab1", (newValue, _) => {
      this.api.setSettingsPanelTabTitleHtml(FIRST_TAB_ID, `
        <div>First changed by action ${newValue}</div>
      `);
    });
  }
}
class SelectChangeSecondPanel extends Control$1 {
  getId() {
    return SELECT_CHANGE_SECOND_TAB_ID;
  }
  getTemplate() {
    const { LABEL, SELECTPICKER } = UIElementType$1;
    return `
            <div class="container second-select">
                <${LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Action to change tab 2")}:"></${LABEL}>

                <${SELECTPICKER} ${UEAttr$1.SELECTPICKER.name}="actionToChangeTab2"
                    ${UEAttr$1.SELECTPICKER.placeholder}="${this.api.translate("Action to change tab 2")}">
                </${SELECTPICKER}>
            </div>`;
  }
  onRender() {
    const selectItems = [];
    for (let i = 1; i <= 10; i++) {
      selectItems.push({
        [UEAttr$1.SELECT_ITEM.text]: `Action ${i}`,
        [UEAttr$1.SELECT_ITEM.value]: i
      });
    }
    this.api.setUIEAttribute(
      "actionToChangeTab2",
      UEAttr$1.SELECTPICKER.items,
      selectItems
    );
    this.api.onValueChanged("actionToChangeTab2", (newValue, _) => {
      this.api.setSettingsPanelTabTitleHtml(SECOND_TAB_ID, `
        <div>Second changed by action ${newValue}</div>
      `);
    });
  }
}
let PanelRegistry$p = class PanelRegistry29 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$5] = [
      new SettingsPanelTab$1(FIRST_TAB_ID, [SELECT_CHANGE_FIRST_TAB_ID, SELECT_CHANGE_SECOND_TAB_ID]).withLabel(this.api.translate("First tab")),
      new SettingsPanelTab$1(SECOND_TAB_ID, [SELECT_CHANGE_FIRST_TAB_ID, SELECT_CHANGE_SECOND_TAB_ID]).withLabel(this.api.translate("Second tab"))
    ];
  }
};
const extensionSettingsPanelTitleHtml = new ExtensionBuilder$1().addBlock(ExtensionBlock).addControl(SelectChangeFirstPanel).addControl(SelectChangeSecondPanel).withSettingsPanelRegistry(PanelRegistry$p).build();
const ID$v = "stateChangeSubscriberExtension";
const LABEL_NAME = "label";
const LABEL_THEME_NAME = "labelTheme";
const SWITCHER_NAME$3 = "switcher";
let PanelRegistry$o = class PanelRegistry30 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$v, 0);
  }
};
class StateChangeSubscriberExtension extends Control$1 {
  getId() {
    return ID$v;
  }
  getTemplate() {
    const { LABEL, SWITCHER } = UIElementType$1;
    return `<div class="e2e-mode-class-control">
                <${LABEL} class="e2e-label-view-mode" ${UEAttr$1.LABEL.name}="${LABEL_NAME}"></${LABEL}>
                <${LABEL} class="e2e-label-theme-mode" ${UEAttr$1.LABEL.name}="${LABEL_THEME_NAME}"></${LABEL}>
                <${SWITCHER} ${UEAttr$1.SWITCHER.name}="${SWITCHER_NAME$3}"></${SWITCHER}>
            </div>`;
  }
  onRender() {
    this.api.onValueChanged(SWITCHER_NAME$3, this._toggleClass.bind(this));
    this.api.onEditorStatePropUpdated(EditorStatePropertyType.previewDeviceMode, () => this._updateForm());
    this.api.onEditorStatePropUpdated(EditorStatePropertyType.themeMode, () => this._updateFormByTheme());
  }
  onTemplateNodeUpdated(node) {
    this.link = node.querySelector("a");
    this._updateForm();
  }
  _updateFormByTheme() {
    this.api.updateValues({
      [LABEL_THEME_NAME]: this._getThemeMode() === ThemeMode.DARK ? "Dark theme" : "Light theme"
    });
  }
  _updateForm() {
    this.api.updateValues({
      [LABEL_THEME_NAME]: this._getThemeMode() === ThemeMode.DARK ? "Dark theme" : "Light theme",
      [LABEL_NAME]: this._getViewMode() === PreviewDeviceMode.DESKTOP ? "Set desktop class" : "Set mobile class",
      [SWITCHER_NAME$3]: this.link.hasClass(this._getClass())
    });
  }
  _getViewMode() {
    return this.api.getEditorState()[EditorStatePropertyType.previewDeviceMode];
  }
  _getThemeMode() {
    return this.api.getEditorState()[EditorStatePropertyType.themeMode];
  }
  _getClass() {
    return this._getViewMode() === PreviewDeviceMode.DESKTOP ? "extension-desktop-class" : "extension-mobile-class";
  }
  _toggleClass(add) {
    if (add) {
      this.api.getDocumentModifier().modifyHtml(this.link).setClass(this._getClass()).apply(new ModificationDescription$1(`Class for ${this._getViewMode()} added`));
    } else {
      this.api.getDocumentModifier().modifyHtml(this.link).removeClass(this._getClass()).apply(new ModificationDescription$1(`Class for ${this._getViewMode()} removed`));
    }
  }
}
const stateChangeSubscriber = new ExtensionBuilder$1().addControl(StateChangeSubscriberExtension).withSettingsPanelRegistry(PanelRegistry$o).build();
const ID$u = "variableModeExtendedControl";
let PanelRegistry$n = class PanelRegistry31 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][0].addControl(ID$u, 0);
  }
};
class VariableModeExtendedControl extends ButtonBlockBackgroundColorBuiltInControl {
  getId() {
    return ID$u;
  }
  getLabels() {
    return {
      title: this._getViewMode() === PreviewDeviceMode.DESKTOP ? "Set desktop background" : "Set mobile background"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass(`${this._getViewMode()}-background-applied`);
  }
  _getViewMode() {
    return this.api.getEditorState()[EditorStatePropertyType.previewDeviceMode];
  }
}
const variableModeExtendedControl = new ExtensionBuilder$1().addControl(VariableModeExtendedControl).withSettingsPanelRegistry(PanelRegistry$n).build();
const CONTROL_ID$9 = "variableVisibilityControl";
const SWITCHER_NAME$2 = "switcher";
let PanelRegistry$m = class PanelRegistry32 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON][1] = new SettingsPanelTab$1(SettingsTab.STYLES, [CONTROL_ID$9]);
    controls2[BlockType.BLOCK_IMAGE][0].addControl(CONTROL_ID$9, 0);
  }
};
class VariableVisibilityControl extends Control$1 {
  getId() {
    return CONTROL_ID$9;
  }
  getTemplate() {
    const { SWITCHER, LABEL } = UIElementType$1;
    return `<div class="e2e-variable-visibility-control">
                <${LABEL}  ${UEAttr$1.LABEL.text}="Only visible if link href is undefined"></${LABEL}>
                <${SWITCHER} ${UEAttr$1.DEFAULT.name}="${SWITCHER_NAME$2}"></${SWITCHER}>
            </div>`;
  }
  isVisible(node) {
    return !node.querySelector("a").getAttribute("href");
  }
  onRender() {
    this.api.onValueChanged(SWITCHER_NAME$2, this._toggleClass.bind(this));
  }
  onTemplateNodeUpdated(node) {
    this.link = node.querySelector("a");
    this.api.updateValues({ [SWITCHER_NAME$2]: this.link.hasClass(this._getClass()) });
  }
  _getClass() {
    return "test-class";
  }
  _toggleClass(add) {
    if (add) {
      this.api.getDocumentModifier().modifyHtml(this.link).setClass(this._getClass()).apply(new ModificationDescription$1("Class added"));
    } else {
      this.api.getDocumentModifier().modifyHtml(this.link).removeClass(this._getClass()).apply(new ModificationDescription$1("Class removed"));
    }
  }
}
const variableVisibilityControl = new ExtensionBuilder$1().addControl(VariableVisibilityControl).withSettingsPanelRegistry(PanelRegistry$m).build();
const BUTTON_ID = "extendedBlockPaddingsMultipleButton";
let PanelRegistry$l = class PanelRegistry33 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [BUTTON_ID])
    ];
  }
};
class ExtendedBlockButtonMarginsControl2 extends ButtonMarginsBuiltInControl {
  getId() {
    return BUTTON_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button block paddings desktop") : this.api.translate("Extended button block paddings mobile")
    };
  }
  isVisible(_node) {
    const attrToCheckVisible = _node.getAttribute("data-attr-visible");
    if (attrToCheckVisible !== null && attrToCheckVisible !== void 0) {
      return attrToCheckVisible === "true";
    }
    return true;
  }
}
const extensionVisibleBuiltControl = new ExtensionBuilder$1().addControl(ExtendedBlockButtonMarginsControl2).withSettingsPanelRegistry(PanelRegistry$l).build();
const ID$t = "extendedImageAlignment";
let ButtonPanelRegistry$6 = class ButtonPanelRegistry10 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0].addControl(ID$t, 0);
  }
};
class ExtendedImageAlignmentControl extends ImageAlignmentBuiltInControl {
  getId() {
    return ID$t;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image alignment desktop") : this.api.translate("Extended image alignment mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-image-alignment-applied");
  }
}
const imageAlignmentControlExtension = new ExtensionBuilder$1().addControl(ExtendedImageAlignmentControl).withSettingsPanelRegistry(ButtonPanelRegistry$6).build();
const ID$s = "extendedImageMargins";
let ButtonPanelRegistry$5 = class ButtonPanelRegistry11 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_IMAGE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$s
        ]
      )
    ];
  }
};
class ExtendedImageMarginsControl extends ImageMarginsBuiltInControl {
  getId() {
    return ID$s;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image margins desktop") : this.api.translate("Extended image margins mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-image-margins-applied");
  }
}
const imageMarginsControlExtension = new ExtensionBuilder$1().addControl(ExtendedImageMarginsControl).withSettingsPanelRegistry(ButtonPanelRegistry$5).build();
const ID$r = "extendedImageSize";
let PanelRegistry$k = class PanelRegistry34 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_IMAGE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$r
        ]
      )
    ];
  }
};
class ExtendedImageSizeControl2 extends ImageSizeBuiltInControl {
  getId() {
    return ID$r;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image size control") : this.api.translate("Extended image size control on mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-image-size-applied");
  }
}
const imageSizeControlExtension = new ExtensionBuilder$1().addControl(ExtendedImageSizeControl2).withSettingsPanelRegistry(PanelRegistry$k).build();
const CSS_MOBILE_MEDIA_SELECTOR = "@media only screen and (max-width: 600px)";
const UNIQUE_CLASS_MIN = 1e3;
const UNIQUE_CLASS_RANGE = 9e3;
const generatedUniqueClasses = /* @__PURE__ */ new Set();
function generateUniqClass(prefix, reservedClasses = /* @__PURE__ */ new Set()) {
  const normalizedPrefix = prefix.endsWith("-") ? prefix : `${prefix}-`;
  const start = Math.floor(Math.random() * UNIQUE_CLASS_RANGE);
  for (let offset = 0; offset < UNIQUE_CLASS_RANGE; offset++) {
    const className = `${normalizedPrefix}${UNIQUE_CLASS_MIN + (start + offset) % UNIQUE_CLASS_RANGE}`;
    if (!generatedUniqueClasses.has(className) && !reservedClasses.has(className)) {
      generatedUniqueClasses.add(className);
      return className;
    }
  }
  throw new Error(`No unique CSS class available for ${normalizedPrefix}`);
}
const BLOCK_ID$4 = "multi-target-image-size";
const SIZE_CONTROL_ID = "multiTargetImageSize";
const structureClass = `esd-${BLOCK_ID$4}`;
const initialMobileWidths = [140, 150, 160];
class ThreeImagesStructure extends Block$1 {
  getId() {
    return BLOCK_ID$4;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return "Multi-target image size";
  }
  getDescription() {
    return "Three containers with one image each and a shared size control";
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getTemplate() {
    const { CONTAINER: CONTAINER2, BLOCK_IMAGE } = BlockType;
    const { src, alt, width } = BlockAttr.BLOCK_IMAGE;
    const containers = [33.33, 33.33, 33.34].map((widthPercent, index) => `
      <${CONTAINER2} ${BlockAttr.CONTAINER.widthPercent}="${widthPercent}">
        <${BLOCK_IMAGE}
          ${src}="${window.location.origin}/assets/imageAi/image-ai-prompt-${index + 1}.jpg"
          ${alt}="Multi-target image ${index + 1}"
          ${width}="160">
        </${BLOCK_IMAGE}>
      </${CONTAINER2}>`);
    return `<td>${containers.join("")}</td>`;
  }
  onCreated(structure) {
    const images = structure.querySelectorAll(`${BlockSelector$2.IMAGE} img`);
    if (images.length !== initialMobileWidths.length) {
      return;
    }
    const cssRoot = this.api.getDocumentRootCssNode();
    const mobileMedia = cssRoot.children().find(
      (node) => node.getType() === "media" && node.asRule().getSelector() === CSS_MOBILE_MEDIA_SELECTOR
    );
    const reservedClasses = new Set(this.api.getDocumentRootHtmlNode().querySelectorAll("img").flatMap((image) => image.asElement().getClassList()));
    const modifier = this.api.getDocumentModifier();
    const rules = images.map((image, index) => {
      const className = generateUniqClass("img", reservedClasses);
      modifier.modifyHtml(image).removeClass("adapt-img").setClass(className);
      return `.${className} { width: ${initialMobileWidths[index]}px !important; }`;
    });
    if (mobileMedia) {
      const mediaModifier = modifier.modifyCss(mobileMedia);
      rules.forEach((rule) => mediaModifier.appendRule(rule));
    } else {
      modifier.modifyCss(cssRoot).appendRule(`${CSS_MOBILE_MEDIA_SELECTOR} { ${rules.join(" ")} }`);
    }
    modifier.apply(new ModificationDescription$1("Set initial mobile image widths"));
  }
}
class SharedImageSize extends ImageSizeBuiltInControl {
  getId() {
    return SIZE_CONTROL_ID;
  }
  getLabels() {
    const mobile = this.api.getEditorState().previewDeviceMode === PreviewDeviceMode.MOBILE;
    return { title: mobile ? "Shared Size on Mobile" : "Shared Size on Desktop" };
  }
  isVisible(root) {
    return this.getTargetNodes(root).length > 0;
  }
  getTargetNodes(root) {
    const structure = root.asElement().hasClass(structureClass) ? root : root.closest(`.${structureClass}`);
    return structure?.querySelectorAll(BlockSelector$2.IMAGE) ?? [];
  }
}
class ImageSettings extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$4] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [SIZE_CONTROL_ID])];
    const settings = controls2[BlockType.BLOCK_IMAGE]?.find((tab) => tab.getTabId() === SettingsTab.SETTINGS);
    settings?.addControl(SIZE_CONTROL_ID, 0);
  }
}
const multiTargetImageSizeExtension = new ExtensionBuilder$1().addBlock(ThreeImagesStructure).addControl(SharedImageSize).withSettingsPanelRegistry(ImageSettings).build();
const ID$q = "extendedImageVisibility";
let ButtonPanelRegistry$4 = class ButtonPanelRegistry12 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_IMAGE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$q
        ]
      )
    ];
  }
};
class ExtendedImageVisibilityControl extends ImageVisibilityBuiltInControl {
  getId() {
    return ID$q;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image visibility desktop") : this.api.translate("Extended image visibility mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-image-visibility-applied");
  }
}
const extensionImageVisibilityControl = new ExtensionBuilder$1().addControl(ExtendedImageVisibilityControl).withSettingsPanelRegistry(ButtonPanelRegistry$4).build();
const ID$p = "extendedSpacerBackgroundColor";
let PanelRegistry$j = class PanelRegistry35 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_SPACER] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$p
        ]
      )
    ];
  }
};
class ExtendedSpacerBackgroundColorControl extends SpacerBackgroundColorBuiltInControl {
  getId() {
    return ID$p;
  }
  getLabels() {
    return {
      title: "Extended spacer background control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-spacer-bg-color-applied");
  }
}
const extensionSpacerBackgroundColorControl = new ExtensionBuilder$1().addControl(ExtendedSpacerBackgroundColorControl).withSettingsPanelRegistry(PanelRegistry$j).build();
const ID$o = "extendedSpacerMargins";
let PanelRegistry$i = class PanelRegistry36 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_SPACER] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$o
        ]
      )
    ];
  }
};
class ExtendedSpacerMarginsControl extends SpacerMarginsBuiltInControl {
  getId() {
    return ID$o;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended spacer margins desktop") : this.api.translate("Extended spacer margins mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-spacer-margin-applied");
  }
}
const extensionSpacerMarginsControl = new ExtensionBuilder$1().addControl(ExtendedSpacerMarginsControl).withSettingsPanelRegistry(PanelRegistry$i).build();
const ID$n = "extendedStructureAdapt";
let PanelRegistry$h = class PanelRegistry37 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$n
        ]
      )
    ];
    controls2[BlockType.STRIPE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$n
        ]
      )
    ];
  }
};
class ExtendedStructureAdaptControl extends StructureAdaptBuiltInControl {
  getId() {
    return ID$n;
  }
  getLabels() {
    return {
      title: this.api.translate("Custom structure adapt"),
      description: this.api.translate("Custom structure description")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(root).forEach((n) => {
      modifier.modifyHtml(n).setClass("custom-structure-adapt-applied");
    });
    return modifier;
  }
}
const extensionStructureAdaptControl = new ExtensionBuilder$1().addControl(ExtendedStructureAdaptControl).withSettingsPanelRegistry(PanelRegistry$h).build();
const ID$m = "extendedStructureBackgroundColor";
let PanelRegistry$g = class PanelRegistry38 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0].addControl(ID$m, 0);
  }
};
class ExtendedStructureBackgroundColorControl extends StructureBackgroundColorBuiltInControl {
  getId() {
    return ID$m;
  }
  getLabels() {
    return {
      title: "Extended structure background control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-structure-bg-color-applied");
  }
}
const extensionStructureBackgroundControl = new ExtensionBuilder$1().addControl(ExtendedStructureBackgroundColorControl).withSettingsPanelRegistry(PanelRegistry$g).build();
const STRUCTURE_ID$1 = "ed9089-custom-renderer-structure";
const CONTROL_ID$8 = "ed9089-custom-renderer-structure-background-color";
const CONTENT_CLASSNAME = "ed9089-custom-renderer-structure-content";
const ROW_CLASSNAME = "ed9089-custom-renderer-structure-row";
class CustomRenderer5 extends BlockRenderer {
  getPreviewInnerHtml(_node) {
    return `<table width="100%" cellspacing="0" cellpadding="0">
      <tbody class="${CONTENT_CLASSNAME}">
        <tr class="${ROW_CLASSNAME}">
          <td align="left" class="esd-structure esd-frame esd-hover esdev-disable-select esd-extension-internal-block">
            <table width="100%" cellspacing="0" cellpadding="0">
              <tbody>
                <tr>
                  <td align="center" style="padding: 30px; font-family: arial, sans-serif; font-size: 14px; color: #333333;">
                    Custom renderer structure background, rendered at ${(/* @__PURE__ */ new Date()).toISOString().slice(11, 23)}
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>`;
  }
}
class CustomRendererStructureExtension3 extends Block$1 {
  getId() {
    return STRUCTURE_ID$1;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return "Custom renderer structure";
  }
  getDescription() {
    return "Structure with custom renderer and extended background color control";
  }
  isEnabled() {
    return true;
  }
  getCustomRenderer() {
    return CustomRenderer5;
  }
  canBeSavedAsModule() {
    return true;
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    const { CONTAINER: CONTAINER2, BLOCK_TEXT, STRUCTURE } = BlockType;
    return `<${STRUCTURE}>
      <table width="100%" cellspacing="0" cellpadding="0">
        <tbody>
          <tr>
            <${CONTAINER2}>
              <${BLOCK_TEXT}>
                <p>Custom renderer structure background</p>
              </${BLOCK_TEXT}>
            </${CONTAINER2}>
          </tr>
        </tbody>
      </table>
    </${STRUCTURE}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  onDrop(_node) {
  }
  onDelete(_node) {
  }
}
class CustomRendererStructureBackgroundColorControl extends StructureBackgroundColorBuiltInControl {
  getId() {
    return CONTROL_ID$8;
  }
  getLabels() {
    return {
      title: "Custom renderer structure background color"
    };
  }
  getTargetNodes(root) {
    return [root];
  }
}
let PanelRegistry$f = class PanelRegistry39 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[STRUCTURE_ID$1] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$8])
    ];
  }
};
const structureBackgroundColorCustomRenderer = new ExtensionBuilder$1().addBlock(CustomRendererStructureExtension3).addControl(CustomRendererStructureBackgroundColorControl).withSettingsPanelRegistry(PanelRegistry$f).build();
const ID$l = "extendedStructureBackgroundImage";
let PanelRegistry$e = class PanelRegistry40 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0].addControl(ID$l, 0);
  }
};
class ExtendedStructureBackgroundImageControl extends StructureBackgroundImageBuiltInControl {
  getId() {
    return ID$l;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended structure background image control"),
      titleHint: this.api.translate("Extended structure title hint"),
      repeat: this.api.translate("Extended structure repeat"),
      repeatHint: this.api.translate("Extended structure repeat hint"),
      horizontalPosition: this.api.translate("Extended structure horizontal position"),
      verticalPosition: this.api.translate("Extended structure vertical position"),
      backgroundWidth: this.api.translate("Extended structure background width"),
      backgroundHeight: this.api.translate("Extended structure background height")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-structure-bg-image-applied");
  }
}
const extensionStructureBackgroundImageControl = new ExtensionBuilder$1().addControl(ExtendedStructureBackgroundImageControl).withSettingsPanelRegistry(PanelRegistry$e).build();
const ID$k = "extendedStructureBorder";
let PanelRegistry$d = class PanelRegistry41 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0].addControl(ID$k, 0);
  }
};
class ExtendedStructureBorderControl extends StructureBorderBuiltInControl {
  getId() {
    return ID$k;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended border"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleTitle: this.api.translate("Custom style label"),
      borderStyleHint: this.api.translate("Custom style hint")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    const closestTable = root.closest("table");
    return modifier.modifyHtml(closestTable).setClass("custom-structure-border-applied");
  }
}
const structureBorderControlExtension = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$d).addControl(ExtendedStructureBorderControl).build();
const ID$j = "extendedStructureMargins";
let PanelRegistry$c = class PanelRegistry42 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0].addControl(ID$j, 0);
  }
};
class ExtendedStructureMarginsControl extends StructureMarginsBuiltInControl {
  getId() {
    return ID$j;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure margins desktop") : this.api.translate("Extended structure margins mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-structure-margins-applied");
  }
}
const extensionStructureMarginsControl = new ExtensionBuilder$1().addControl(ExtendedStructureMarginsControl).withLocalization({ "en": {
  "Extended structure margins desktop": "EN Extended structure margins desktop",
  "Extended structure margins mobile": "EN Extended structure margins mobile"
} }).withSettingsPanelRegistry(PanelRegistry$c).build();
const ID$i = "extendedStructurePaddings";
let PanelRegistry$b = class PanelRegistry43 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRIPE][0].addControl(ID$i, 0);
  }
};
class ExtendedStructurePaddingsControl extends StructurePaddingsBuiltInControl {
  getId() {
    return ID$i;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure paddings desktop") : this.api.translate("Extended structure paddings mobile")
    };
  }
  getAdditionalModifications(block) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(block).map((node) => modifier.modifyHtml(node).setClass("custom-structure-paddings-applied"));
    return modifier;
  }
}
const extendedStructurePaddingsControl = new ExtensionBuilder$1().addControl(ExtendedStructurePaddingsControl).withLocalization({ "en": {
  "Extended structure paddings desktop": "EN Extended structure paddings desktop",
  "Extended structure paddings mobile": "EN Extended structure paddings mobile"
} }).withSettingsPanelRegistry(PanelRegistry$b).build();
const ID$h = "extendedStructureVisibility";
let ButtonPanelRegistry$3 = class ButtonPanelRegistry13 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$h
        ]
      )
    ];
  }
};
class ExtendedStructureVisibilityControl extends StructureVisibilityBuiltInControl {
  getId() {
    return ID$h;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure visibility desktop") : this.api.translate("Extended structure visibility mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-structure-visibility-applied");
  }
}
const extensionStructureVisibilityControl = new ExtensionBuilder$1().addControl(ExtendedStructureVisibilityControl).withSettingsPanelRegistry(ButtonPanelRegistry$3).build();
const ID$g = "extendedTextAlign";
let PanelRegistry$a = class PanelRegistry44 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [ID$g])
    ];
  }
};
class ExtendedTextAlignControl extends TextAlignBuiltInControl {
  getId() {
    return ID$g;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text align desktop") : this.api.translate("Extended text align mobile")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(root).forEach((node) => {
      modifier.modifyHtml(node).setClass("custom-text-align-applied");
    });
    return modifier;
  }
}
const extensionTextAlignControl = new ExtensionBuilder$1().addControl(ExtendedTextAlignControl).withSettingsPanelRegistry(PanelRegistry$a).build();
const ID$f = "builtInTextBlockBackground";
let PanelRegistry$9 = class PanelRegistry45 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0].addControl(ID$f, 0);
  }
};
class ExtendedTextBlockBackgroundControl extends TextBlockBackgroundBuiltInControl {
  getId() {
    return ID$f;
  }
  getLabels() {
    return {
      title: "Extended text block background control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-background-applied");
  }
}
const extensionTextBlockBackgroundControl = new ExtensionBuilder$1().addControl(ExtendedTextBlockBackgroundControl).withSettingsPanelRegistry(PanelRegistry$9).build();
const ID$e = "extendedTextColor";
let PanelRegistry$8 = class PanelRegistry46 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0].addControl(ID$e, 0);
  }
};
class ExtendedTextColorControl2 extends TextColorBuiltInControl {
  getId() {
    return ID$e;
  }
  getLabels() {
    return {
      title: "Extended text color control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-color-applied");
  }
}
const textColorControlExtension = new ExtensionBuilder$1().addControl(ExtendedTextColorControl2).withSettingsPanelRegistry(PanelRegistry$8).build();
const ID$d = "extendedTextFixedHeight";
let ButtonPanelRegistry$2 = class ButtonPanelRegistry14 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$d
        ]
      )
    ];
  }
};
class ExtendedTextFixedHeightControl extends TextFixedHeightBuiltInControl {
  getId() {
    return ID$d;
  }
  getLabels() {
    return {
      title: "Extended Fixed text height",
      counterTitle: "Extended Height",
      alignTitle: "Extended Alignment"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-fixed-height-applied");
  }
}
const textFixedHeightControlExtension = new ExtensionBuilder$1().addControl(ExtendedTextFixedHeightControl).withSettingsPanelRegistry(ButtonPanelRegistry$2).build();
const ID$c = "extendedTextLineSpacing";
let PanelRegistry$7 = class PanelRegistry47 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [ID$c])
    ];
  }
};
class ExtendedTextLineSpacingControl extends TextLineSpacingBuiltInControl {
  getId() {
    return ID$c;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended line spacing")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-line-spacing-applied");
  }
}
const textLineSpacingControlExtension = new ExtensionBuilder$1().addControl(ExtendedTextLineSpacingControl).withSettingsPanelRegistry(PanelRegistry$7).build();
const ID$b = "extendedBlockPaddingsText";
let ButtonPanelRegistry$1 = class ButtonPanelRegistry15 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$b
        ]
      )
    ];
  }
};
class ExtendedBlockTextPaddingsControl2 extends TextPaddingsBuiltInControl {
  getId() {
    return ID$b;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text block paddings desktop") : this.api.translate("Extended text block paddings mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-paddings-applied");
  }
}
const textPaddingsControlExtension = new ExtensionBuilder$1().addControl(ExtendedBlockTextPaddingsControl2).withSettingsPanelRegistry(ButtonPanelRegistry$1).build();
const ID$a = "extendedTextSize";
let PanelRegistry$6 = class PanelRegistry48 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0].addControl(ID$a, 0);
  }
};
class ExtendedTextSizeControl extends TextSizeBuiltInControl {
  getId() {
    return ID$a;
  }
  getLabels() {
    return {
      title: "Extended text size control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-size-applied");
  }
}
const textSizeControlExtension = new ExtensionBuilder$1().addControl(ExtendedTextSizeControl).withSettingsPanelRegistry(PanelRegistry$6).build();
const ID$9 = "extendedTextStyle";
let PanelRegistry$5 = class PanelRegistry49 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT][0].addControl(ID$9, 0);
  }
};
class ExtendedTextStyleControl extends TextStyleBuiltInControl {
  getId() {
    return ID$9;
  }
  getLabels() {
    return {
      title: "Extended text style control"
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-style-applied");
  }
}
const textStyleControlExtension = new ExtensionBuilder$1().addControl(ExtendedTextStyleControl).withSettingsPanelRegistry(PanelRegistry$5).build();
const ID$8 = "extendedTextVisibility";
class ButtonPanelRegistry16 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_TEXT] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          ID$8
        ]
      )
    ];
  }
}
class ExtendedTextVisibilityControl extends TextVisibilityBuiltInControl {
  getId() {
    return ID$8;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text visibility desktop") : this.api.translate("Extended text visibility mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-text-visibility-applied");
  }
}
const extensionTextVisibilityControl = new ExtensionBuilder$1().addControl(ExtendedTextVisibilityControl).withSettingsPanelRegistry(ButtonPanelRegistry16).build();
const generalSettingsStyles = new ExtensionBuilder$1().withStyles(".e2e-general-settings button {color: red;}").build();
const previewStyles = new ExtensionBuilder$1().withPreviewStyles(`
    .ue-action-buttons-wrapper {
      background-color: red;
    }
    .ue-dots-icon {
      background-color: orange;
    }
  `).build();
const AVAILABLE_CONDITION_NAMES$3 = [
  { label: "Email Address", value: "$EMAIL" },
  { label: "Phone number", value: "$PHONE" }
];
const AVAILABLE_CONDITION_OPERATIONS$3 = [
  { label: "Equals (Is)", value: "equals" },
  { label: "Contains", value: "in_array" }
];
const AVAILABLE_CONDITION_CONCATENATIONS$3 = [
  { label: "all", value: "&&" },
  { label: "any", value: "||" }
];
const DEFAULT_CONDITION$3 = {
  name: AVAILABLE_CONDITION_NAMES$3[0].value,
  operation: AVAILABLE_CONDITION_OPERATIONS$3[0].value,
  value: ""
};
const DROPDOWN_CONDITION_NAME_CLASS$3 = "dropdownConditionField";
const DROPDOWN_CONDITION_OPERATION_CLASS$3 = "dropdownConditionOperation";
const DROPDOWN_CONDITION_CONCATENATION_CLASS$3 = "dropdownConcatenation";
class ExternalDisplayConditionsConditionCount extends ExternalDisplayConditionsLibrary {
  selectConditionsCallback = (..._args) => {
  };
  conditionsPopupElement = null;
  getDropdownProps(baseElement, identifierClass) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const el = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    if (!el.props) {
      el.props = {};
    }
    return el.props;
  }
  setDropdownOptions(baseElement, identifierClass, newValue) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const selectElement = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    newValue.forEach(function(option) {
      const optionElement = document.createElement("option");
      optionElement.value = option.value;
      optionElement.innerHTML = option.label;
      selectElement.appendChild(optionElement);
    });
  }
  closePopup() {
    this.conditionsPopupElement.style.visibility = "hidden";
  }
  cancelConditions() {
    this.onCancelCallback();
    this.closePopup();
  }
  applyConditions() {
    const conditions = [];
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    for (const element of rows) {
      const value = element.querySelector(".condition-value").value;
      if (value?.length) {
        conditions.push({
          name: this.getDropdownProps(element, DROPDOWN_CONDITION_NAME_CLASS$3).value,
          operation: this.getDropdownProps(element, DROPDOWN_CONDITION_OPERATION_CLASS$3).value,
          value
        });
      }
    }
    if (conditions.length) {
      const concatenation = this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$3).value;
      const finalCondition = conditions.map(function(condition) {
        return `${condition.operation}('${condition.value}', ${condition.name})`;
      }).join(` ${concatenation} `);
      this.selectConditionsCallback({
        name: "Conditions applied",
        description: "Only users that fit conditions will see this part of the email.",
        conditionsCount: conditions.length + 10,
        beforeScript: `%IF ${finalCondition}%`,
        afterScript: "%/IF%"
      });
    }
    this.closePopup();
  }
  addConditionRow(e, conditionValue) {
    const resolvedConditionValue = conditionValue || DEFAULT_CONDITION$3;
    const deleteActionClass = `condition-delete-action-${Math.random().toString().replace(".", "d")}`;
    const tr2 = document.createElement("tr");
    tr2.classList.add("condition-row");
    tr2.innerHTML = `<td style="width: 150px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_NAME_CLASS$3)}</td>                <td style="width: 110px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_OPERATION_CLASS$3)}</td>                <td style="padding: 0 5px 10px 0;"><input type="text" class="form-control condition-value"></td>                <td style="width: 18px; padding-bottom: 10px;"><span class="es-icon-delete ${deleteActionClass}"></span></td>`;
    this.conditionsPopupElement.querySelector(".conditionsTable").appendChild(tr2);
    const nameProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_NAME_CLASS$3);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_NAME_CLASS$3, AVAILABLE_CONDITION_NAMES$3);
    nameProps.value = resolvedConditionValue.name;
    const operationProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_OPERATION_CLASS$3);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_OPERATION_CLASS$3, AVAILABLE_CONDITION_OPERATIONS$3);
    operationProps.value = resolvedConditionValue.operation;
    tr2.querySelector(".condition-value").value = resolvedConditionValue.value;
    this.conditionsPopupElement.querySelector(`.${deleteActionClass}`).addEventListener("click", this.deleteConditionRow);
    this.updateDeleteActionVisibility();
  }
  setExtraOptionsValues(appliedCondition) {
    let extraDataObject;
    try {
      extraDataObject = JSON.parse(appliedCondition?.extraData || "{}");
    } catch (e) {
      console.error(e);
      return;
    }
    const inputs = this.conditionsPopupElement.querySelectorAll(".extraOptionsTable input");
    inputs.forEach(function(input) {
      const name = input.name;
      if (extraDataObject[name]) {
        input.value = extraDataObject[name];
      }
    });
  }
  getExtraOptionsValues() {
    const inputs = this.conditionsPopupElement.querySelectorAll(".extraOptionsTable input");
    const extraDataObject = {};
    inputs.forEach(function(input) {
      const name = input.name;
      extraDataObject[name] = input.value;
    });
    return extraDataObject;
  }
  removeConditions() {
    this.selectConditionsCallback(null);
    this.closePopup();
  }
  updateDeleteActionVisibility() {
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    rows[0].querySelector(".es-icon-delete").style.display = rows.length > 1 ? "block" : "none";
  }
  getDropdownMarkup(className) {
    return `<select style="padding: 0" class="${className}"></select>`;
  }
  deleteConditionRow(e) {
    e.target.closest(".condition-row").remove();
    this.updateDeleteActionVisibility();
  }
  openExternalDisplayConditionsDialog(currentCondition, onSelectCallback, onCancelCallback) {
    this.selectConditionsCallback = onSelectCallback;
    this.onCancelCallback = onCancelCallback;
    this.activateConditionsPopup(currentCondition);
  }
  getCategoryName() {
    return "External display conditions";
  }
  getIsContextActionEnabled() {
    return false;
  }
  getContextActionIndex() {
    return 1;
  }
  activateConditionsPopup(appliedCondition) {
    if (!this.conditionsPopupElement) {
      this.createConditionsPopup();
    }
    this.initConditions(appliedCondition);
    this.setExtraOptionsValues(appliedCondition);
    this.conditionsPopupElement.style.visibility = "visible";
  }
  createConditionsPopup() {
    const div = document.createElement("div");
    div.innerHTML = `<div id="externalDisplayConditionsPopup" style="background-color: rgba(0,0,0,.5); overflow: hidden; 
                    position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif; visibility: hidden;" 
                    class="esdev-app">
                <div style="margin: 10px;">
                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 800px; margin: 0 auto;">
                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">
                        <div>
                           <button id="closePopupButton" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">
                                <span>×</span>
                            </button>
                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">Display conditions</h4>
                        </div>
                    </div>
                    <div style="padding: 15px;">
                        <table class="conditionsTable" style="border-collapse: collapse" width="100%"></table>
                        <table class="extraOptionsTable" style="border-collapse: collapse" width="100%">
                            <tr>
                                <th> Extra option 1 </th>
                                <td> <input type="text" name="extraOption1" value=""> </td> 
                            </tr>
                            <tr>
                                <th> Extra option 2 </th>
                                <td><input type="text" name="extraOption2" value=""></td>
                             </tr>
                        </table>
</table>
                        <button id="addNewCondition" class="btn btn-primary btn-sm">Add Condition</button>
                        <div style="margin-top: 20px;">
                            Show this content if
                            <span style="width: 65px;display: inline-block;">
                                ${this.getDropdownMarkup(DROPDOWN_CONDITION_CONCATENATION_CLASS$3)}
                            </span>
                            conditions are met.
                        </div>
                        <div>
                            <table style="width: 100%; margin-top: 20px;">
                                <tr>
                                    <td>
                                        <a id="removeConditionsPopup" target="_blank">Remove all conditions and close modal</a>
                                    </td>
                                    <td width="80px">
                                        <button id="closeConditionsPopup" class="btn btn-secondary">Cancel</button>
                                    </td>
                                    <td width="45px">
                                        <button id="applyConditionsAction" class="btn btn-success">Ok</button>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>`;
    document.body.appendChild(div);
    this.conditionsPopupElement = document.getElementById("externalDisplayConditionsPopup");
    this.conditionsPopupElement.querySelector("#closePopupButton").addEventListener("click", this.closePopup.bind(this));
    this.conditionsPopupElement.querySelector("#closeConditionsPopup").addEventListener("click", this.cancelConditions.bind(this));
    this.conditionsPopupElement.querySelector("#applyConditionsAction").addEventListener("click", this.applyConditions.bind(this));
    this.conditionsPopupElement.querySelector("#addNewCondition").addEventListener("click", this.addConditionRow.bind(this));
    this.conditionsPopupElement.querySelector("#removeConditionsPopup").addEventListener("click", this.removeConditions.bind(this));
    this.setDropdownOptions(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$3, AVAILABLE_CONDITION_CONCATENATIONS$3);
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$3).values = AVAILABLE_CONDITION_CONCATENATIONS$3;
  }
  initConditions(appliedCondition) {
    this.conditionsPopupElement.querySelector(".conditionsTable").innerHTML = "";
    const initialConditions = this.parseAppliedCondition(appliedCondition.beforeScript);
    for (const element of initialConditions.conditions) {
      this.addConditionRow(null, element);
    }
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$3).value = initialConditions.concatenation;
  }
  parseAppliedCondition(appliedCondition) {
    const str = appliedCondition.trim().replace("%IF ", "").replace("%/IF%", "");
    const concatenation = this.findConditionOptionValue(str, AVAILABLE_CONDITION_CONCATENATIONS$3);
    const conditions = str.split(concatenation).map((str2) => {
      return {
        name: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_NAMES$3),
        operation: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_OPERATIONS$3),
        value: str2.substring(str2.indexOf("'") + 1, str2.lastIndexOf("'"))
      };
    });
    return {
      conditions,
      concatenation
    };
  }
  findConditionOptionValue(str, options) {
    const option = options.find((i) => str.includes(i.value)) ?? options[0];
    return option.value;
  }
}
const externalDisplayConditionsConditionsCount = new ExtensionBuilder$1().withExternalDisplayCondition(ExternalDisplayConditionsConditionCount).build();
const AVAILABLE_CONDITION_NAMES$2 = [
  { label: "Email Address", value: "$EMAIL" },
  { label: "Phone number", value: "$PHONE" }
];
const AVAILABLE_CONDITION_OPERATIONS$2 = [
  { label: "Equals (Is)", value: "equals" },
  { label: "Contains", value: "in_array" }
];
const AVAILABLE_CONDITION_CONCATENATIONS$2 = [
  { label: "all", value: "&&" },
  { label: "any", value: "||" }
];
const DEFAULT_CONDITION$2 = {
  name: AVAILABLE_CONDITION_NAMES$2[0].value,
  operation: AVAILABLE_CONDITION_OPERATIONS$2[0].value,
  value: ""
};
const DROPDOWN_CONDITION_NAME_CLASS$2 = "dropdownConditionField";
const DROPDOWN_CONDITION_OPERATION_CLASS$2 = "dropdownConditionOperation";
const DROPDOWN_CONDITION_CONCATENATION_CLASS$2 = "dropdownConcatenation";
const EXTERNAL_CONDITION_ID = 9422;
class ExtendedExternalDisplayConditions extends ExternalDisplayConditionsLibrary {
  selectConditionsCallback = (..._args) => {
  };
  conditionsPopupElement = null;
  getDropdownProps(identifierClass, baseElement = this.conditionsPopupElement) {
    const el = baseElement.querySelector(`select.${identifierClass}`);
    if (!el.props) {
      el.props = {};
    }
    return el.props;
  }
  setDropdownOptions(identifierClass, newValue, baseElement = this.conditionsPopupElement) {
    const selectElement = baseElement.querySelector(`select.${identifierClass}`);
    newValue.forEach(function(option) {
      const optionElement = document.createElement("option");
      optionElement.value = option.value;
      optionElement.innerHTML = option.label;
      selectElement.appendChild(optionElement);
    });
  }
  closePopup() {
    this.conditionsPopupElement.style.visibility = "hidden";
  }
  cancelConditions() {
    this.onCancelCallback();
    this.closePopup();
  }
  applyConditions() {
    const conditions = [];
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    for (const element of rows) {
      const value = element.querySelector(".condition-value")?.value;
      if (value?.length) {
        conditions.push({
          name: this.getDropdownProps(DROPDOWN_CONDITION_NAME_CLASS$2, element).value,
          operation: this.getDropdownProps(DROPDOWN_CONDITION_OPERATION_CLASS$2, element).value,
          value
        });
      }
    }
    if (conditions.length) {
      const concatenation = this.getDropdownProps(DROPDOWN_CONDITION_CONCATENATION_CLASS$2).value;
      const finalCondition = conditions.map(function(condition) {
        return `${condition.operation}('${condition.value}', ${condition.name})`;
      }).join(` ${concatenation} `);
      this.selectConditionsCallback({
        id: EXTERNAL_CONDITION_ID,
        name: "Conditions applied",
        description: "Only users that fit conditions will see this part of the email.",
        conditionsCount: conditions.length,
        beforeScript: `%IF ${finalCondition}%`,
        afterScript: "%/IF%"
      });
    } else {
      this.selectConditionsCallback(null);
    }
    this.closePopup();
  }
  addConditionRow(e, conditionValue = DEFAULT_CONDITION$2) {
    const deleteActionClass = `condition-delete-action-${Math.random().toString().replace(".", "d")}`;
    const tr2 = document.createElement("tr");
    tr2.classList.add("condition-row");
    tr2.innerHTML = `<td style="width: 150px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_NAME_CLASS$2)}</td>                <td style="width: 110px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_OPERATION_CLASS$2)}</td>                <td style="padding: 0 5px 10px 0;"><input type="text" class="form-control condition-value"></td>                <td style="width: 18px; padding-bottom: 10px;"><span class="es-icon-delete ${deleteActionClass}"></span></td>`;
    this.conditionsPopupElement.querySelector(".conditionsTable").appendChild(tr2);
    const nameProps = this.getDropdownProps(DROPDOWN_CONDITION_NAME_CLASS$2, tr2);
    this.setDropdownOptions(DROPDOWN_CONDITION_NAME_CLASS$2, AVAILABLE_CONDITION_NAMES$2, tr2);
    nameProps.value = conditionValue.name;
    const operationProps = this.getDropdownProps(DROPDOWN_CONDITION_OPERATION_CLASS$2, tr2);
    this.setDropdownOptions(DROPDOWN_CONDITION_OPERATION_CLASS$2, AVAILABLE_CONDITION_OPERATIONS$2, tr2);
    operationProps.value = conditionValue.operation;
    tr2.querySelector(".condition-value").value = conditionValue.value;
    this.conditionsPopupElement.querySelector(`.${deleteActionClass}`).addEventListener("click", this.deleteConditionRow);
    this.updateDeleteActionVisibility();
  }
  removeConditions() {
    this.selectConditionsCallback(null);
    this.closePopup();
  }
  updateDeleteActionVisibility() {
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    rows[0].querySelector(".es-icon-delete").style.display = rows.length > 1 ? "block" : "none";
  }
  getDropdownMarkup(className) {
    return `<select style="padding: 0" class="${className}"></select>`;
  }
  deleteConditionRow(e) {
    e.target.closest(".condition-row").remove();
    this.updateDeleteActionVisibility();
  }
  openExternalDisplayConditionsDialog(currentCondition, onSelectCallback, onCancelCallback) {
    this.selectConditionsCallback = onSelectCallback;
    this.onCancelCallback = onCancelCallback;
    this.activateConditionsPopup(currentCondition);
  }
  getCategoryName() {
    return "External display conditions";
  }
  getIsContextActionEnabled() {
    return false;
  }
  getContextActionIndex() {
    return 1;
  }
  activateConditionsPopup(appliedCondition) {
    if (!this.conditionsPopupElement) {
      this.createConditionsPopup();
    }
    this.initConditions(appliedCondition);
    this.conditionsPopupElement.style.visibility = "visible";
  }
  createConditionsPopup() {
    const div = document.createElement("div");
    div.innerHTML = `<div id="externalDisplayConditionsPopup" style="background-color: rgba(0,0,0,.5); overflow: hidden; 
                    position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif; visibility: hidden;" 
                    class="esdev-app">
                <div style="margin: 10px;">
                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 800px; margin: 0 auto;">
                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">
                        <div>
                           <button id="closePopupButton" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">
                                <span>×</span>
                            </button>
                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">Display conditions</h4>
                        </div>
                    </div>
                    <div style="padding: 15px;">
                        <table class="conditionsTable" style="border-collapse: collapse" width="100%"></table>
                        <button id="addNewCondition" class="btn btn-primary btn-sm">Add Condition</button>
                        <div style="margin-top: 20px;">
                            Show this content if
                            <span style="width: 65px;display: inline-block;">
                                ${this.getDropdownMarkup(DROPDOWN_CONDITION_CONCATENATION_CLASS$2)}
                            </span>
                            conditions are met.
                        </div>
                        <div>
                            <table style="width: 100%; margin-top: 20px;">
                                <tr>
                                    <td>
                                        <a id="removeConditionsPopup" target="_blank">Remove all conditions and close modal</a>
                                    </td>
                                    <td width="80px">
                                        <button id="closeConditionsPopup" class="btn btn-secondary">Cancel</button>
                                    </td>
                                    <td width="45px">
                                        <button id="applyConditionsAction" class="btn btn-success">Ok</button>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>`;
    document.body.appendChild(div);
    this.conditionsPopupElement = document.getElementById("externalDisplayConditionsPopup");
    this.conditionsPopupElement.querySelector("#closePopupButton").addEventListener("click", this.closePopup.bind(this));
    this.conditionsPopupElement.querySelector("#closeConditionsPopup").addEventListener("click", this.cancelConditions.bind(this));
    this.conditionsPopupElement.querySelector("#applyConditionsAction").addEventListener("click", this.applyConditions.bind(this));
    this.conditionsPopupElement.querySelector("#addNewCondition").addEventListener("click", this.addConditionRow.bind(this));
    this.conditionsPopupElement.querySelector("#removeConditionsPopup").addEventListener("click", this.removeConditions.bind(this));
    this.setDropdownOptions(DROPDOWN_CONDITION_CONCATENATION_CLASS$2, AVAILABLE_CONDITION_CONCATENATIONS$2, this.conditionsPopupElement);
    this.getDropdownProps(DROPDOWN_CONDITION_CONCATENATION_CLASS$2).values = AVAILABLE_CONDITION_CONCATENATIONS$2;
  }
  initConditions(appliedCondition) {
    this.conditionsPopupElement.querySelector(".conditionsTable").innerHTML = "";
    const initialConditions = this.parseAppliedCondition(appliedCondition.beforeScript);
    for (const element of initialConditions.conditions) {
      this.addConditionRow(null, element);
    }
    this.getDropdownProps(DROPDOWN_CONDITION_CONCATENATION_CLASS$2).value = initialConditions.concatenation;
  }
  parseAppliedCondition(appliedCondition) {
    const str = appliedCondition.trim().replace("%IF ", "").replace("%/IF%", "");
    const concatenation = this.findConditionOptionValue(str, AVAILABLE_CONDITION_CONCATENATIONS$2);
    const conditions = str.split(concatenation).map((str2) => {
      return {
        name: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_NAMES$2),
        operation: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_OPERATIONS$2),
        value: str2.substring(str2.indexOf("'") + 1, str2.lastIndexOf("'"))
      };
    });
    return {
      conditions,
      concatenation
    };
  }
  findConditionOptionValue(str, options) {
    const option = options.find((i) => str.includes(i.value)) ?? options[0];
    return option.value;
  }
}
const externalDisplayConditions = new ExtensionBuilder$1().withExternalDisplayCondition(ExtendedExternalDisplayConditions).build();
const AVAILABLE_CONDITION_NAMES$1 = [
  { label: "Email Address", value: "$EMAIL" },
  { label: "Phone number", value: "$PHONE" }
];
const AVAILABLE_CONDITION_OPERATIONS$1 = [
  { label: "Equals (Is)", value: "equals" },
  { label: "Contains", value: "in_array" }
];
const AVAILABLE_CONDITION_CONCATENATIONS$1 = [
  { label: "all", value: "&&" },
  { label: "any", value: "||" }
];
const DEFAULT_CONDITION$1 = {
  name: AVAILABLE_CONDITION_NAMES$1[0].value,
  operation: AVAILABLE_CONDITION_OPERATIONS$1[0].value,
  value: ""
};
const DROPDOWN_CONDITION_NAME_CLASS$1 = "dropdownConditionField";
const DROPDOWN_CONDITION_OPERATION_CLASS$1 = "dropdownConditionOperation";
const DROPDOWN_CONDITION_CONCATENATION_CLASS$1 = "dropdownConcatenation";
let ExternalDisplayConditions$1 = class ExternalDisplayConditions extends ExternalDisplayConditionsLibrary {
  selectConditionsCallback = (..._args) => {
  };
  conditionsPopupElement = null;
  getDropdownProps(baseElement, identifierClass) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const el = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    if (!el.props) {
      el.props = {};
    }
    return el.props;
  }
  setDropdownOptions(baseElement, identifierClass, newValue) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const selectElement = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    newValue.forEach(function(option) {
      const optionElement = document.createElement("option");
      optionElement.value = option.value;
      optionElement.innerHTML = option.label;
      selectElement.appendChild(optionElement);
    });
  }
  closePopup() {
    this.conditionsPopupElement.style.visibility = "hidden";
  }
  cancelConditions() {
    this.onCancelCallback();
    this.closePopup();
  }
  applyConditions() {
    const conditions = [];
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    for (const element of rows) {
      const value = element.querySelector(".condition-value").value;
      if (value?.length) {
        conditions.push({
          name: this.getDropdownProps(element, DROPDOWN_CONDITION_NAME_CLASS$1).value,
          operation: this.getDropdownProps(element, DROPDOWN_CONDITION_OPERATION_CLASS$1).value,
          value
        });
      }
    }
    if (conditions.length) {
      const concatenation = this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$1).value;
      const finalCondition = conditions.map(function(condition) {
        return `${condition.operation}('${condition.value}', ${condition.name})`;
      }).join(` ${concatenation} `);
      this.selectConditionsCallback({
        name: "Conditions applied",
        description: "Only users that fit conditions will see this part of the email.",
        conditionsCount: conditions.length,
        beforeScript: `%IF ${finalCondition}%`,
        afterScript: "%/IF%"
      });
    }
    this.closePopup();
  }
  addConditionRow(e, conditionValue) {
    const resolvedConditionValue = conditionValue || DEFAULT_CONDITION$1;
    const deleteActionClass = `condition-delete-action-${Math.random().toString().replace(".", "d")}`;
    const tr2 = document.createElement("tr");
    tr2.classList.add("condition-row");
    tr2.innerHTML = `<td style="width: 150px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_NAME_CLASS$1)}</td>                <td style="width: 110px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_OPERATION_CLASS$1)}</td>                <td style="padding: 0 5px 10px 0;"><input type="text" class="form-control condition-value"></td>                <td style="width: 18px; padding-bottom: 10px;"><span class="es-icon-delete ${deleteActionClass}"></span></td>`;
    this.conditionsPopupElement.querySelector(".conditionsTable").appendChild(tr2);
    const nameProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_NAME_CLASS$1);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_NAME_CLASS$1, AVAILABLE_CONDITION_NAMES$1);
    nameProps.value = resolvedConditionValue.name;
    const operationProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_OPERATION_CLASS$1);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_OPERATION_CLASS$1, AVAILABLE_CONDITION_OPERATIONS$1);
    operationProps.value = resolvedConditionValue.operation;
    tr2.querySelector(".condition-value").value = resolvedConditionValue.value;
    this.conditionsPopupElement.querySelector(`.${deleteActionClass}`).addEventListener("click", this.deleteConditionRow);
    this.updateDeleteActionVisibility();
  }
  removeConditions() {
    this.selectConditionsCallback(null);
    this.closePopup();
  }
  updateDeleteActionVisibility() {
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    rows[0].querySelector(".es-icon-delete").style.display = rows.length > 1 ? "block" : "none";
  }
  getDropdownMarkup(className) {
    return `<select style="padding: 0" class="${className}"></select>`;
  }
  deleteConditionRow(e) {
    e.target.closest(".condition-row").remove();
    this.updateDeleteActionVisibility();
  }
  openExternalDisplayConditionsDialog(currentCondition, onSelectCallback, onCancelCallback) {
    this.selectConditionsCallback = onSelectCallback;
    this.onCancelCallback = onCancelCallback;
    this.activateConditionsPopup(currentCondition);
  }
  getCategoryName() {
    return "External display conditions";
  }
  getIsContextActionEnabled() {
    return true;
  }
  getContextActionIndex() {
    return 1;
  }
  activateConditionsPopup(appliedCondition) {
    if (!this.conditionsPopupElement) {
      this.createConditionsPopup();
    }
    this.initConditions(appliedCondition);
    this.conditionsPopupElement.style.visibility = "visible";
  }
  createConditionsPopup() {
    const div = document.createElement("div");
    div.innerHTML = `<div id="externalDisplayConditionsPopup" style="background-color: rgba(0,0,0,.5); overflow: hidden; 
                    position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif; visibility: hidden;" 
                    class="esdev-app">
                <div style="margin: 10px;">
                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 800px; margin: 0 auto;">
                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">
                        <div>
                           <button id="closePopupButton" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">
                                <span>×</span>
                            </button>
                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">Display conditions</h4>
                        </div>
                    </div>
                    <div style="padding: 15px;">
                        <table class="conditionsTable" style="border-collapse: collapse" width="100%"></table>
                        <button id="addNewCondition" class="btn btn-primary btn-sm">Add Condition</button>
                        <div style="margin-top: 20px;">
                            Show this content if
                            <span style="width: 65px;display: inline-block;">
                                ${this.getDropdownMarkup(DROPDOWN_CONDITION_CONCATENATION_CLASS$1)}
                            </span>
                            conditions are met.
                        </div>
                        <div>
                            <table style="width: 100%; margin-top: 20px;">
                                <tr>
                                    <td>
                                        <a id="removeConditionsPopup" target="_blank">Remove all conditions and close modal</a>
                                    </td>
                                    <td width="80px">
                                        <button id="closeConditionsPopup" class="btn btn-secondary">Cancel</button>
                                    </td>
                                    <td width="45px">
                                        <button id="applyConditionsAction" class="btn btn-success">Ok</button>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>`;
    document.body.appendChild(div);
    this.conditionsPopupElement = document.getElementById("externalDisplayConditionsPopup");
    this.conditionsPopupElement.querySelector("#closePopupButton").addEventListener("click", this.closePopup.bind(this));
    this.conditionsPopupElement.querySelector("#closeConditionsPopup").addEventListener("click", this.cancelConditions.bind(this));
    this.conditionsPopupElement.querySelector("#applyConditionsAction").addEventListener("click", this.applyConditions.bind(this));
    this.conditionsPopupElement.querySelector("#addNewCondition").addEventListener("click", this.addConditionRow.bind(this));
    this.conditionsPopupElement.querySelector("#removeConditionsPopup").addEventListener("click", this.removeConditions.bind(this));
    this.setDropdownOptions(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$1, AVAILABLE_CONDITION_CONCATENATIONS$1);
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$1).values = AVAILABLE_CONDITION_CONCATENATIONS$1;
  }
  initConditions(appliedCondition) {
    this.conditionsPopupElement.querySelector(".conditionsTable").innerHTML = "";
    const initialConditions = this.parseAppliedCondition(appliedCondition.beforeScript);
    for (const element of initialConditions.conditions) {
      this.addConditionRow(null, element);
    }
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS$1).value = initialConditions.concatenation;
  }
  parseAppliedCondition(appliedCondition) {
    const str = appliedCondition.trim().replace("%IF ", "").replace("%/IF%", "");
    const concatenation = this.findConditionOptionValue(str, AVAILABLE_CONDITION_CONCATENATIONS$1);
    const conditions = str.split(concatenation).map((str2) => {
      return {
        name: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_NAMES$1),
        operation: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_OPERATIONS$1),
        value: str2.substring(str2.indexOf("'") + 1, str2.lastIndexOf("'"))
      };
    });
    return {
      conditions,
      concatenation
    };
  }
  findConditionOptionValue(str, options) {
    const option = options.find((i) => str.includes(i.value)) ?? options[0];
    return option.value;
  }
};
const externalDisplayConditionsContextMenu = new ExtensionBuilder$1().withExternalDisplayCondition(ExternalDisplayConditions$1).build();
const AVAILABLE_CONDITION_NAMES = [
  { label: "Email Address", value: "$EMAIL" },
  { label: "Phone number", value: "$PHONE" }
];
const AVAILABLE_CONDITION_OPERATIONS = [
  { label: "Equals (Is)", value: "equals" },
  { label: "Contains", value: "in_array" }
];
const AVAILABLE_CONDITION_CONCATENATIONS = [
  { label: "all", value: "&&" },
  { label: "any", value: "||" }
];
const DEFAULT_CONDITION = {
  name: AVAILABLE_CONDITION_NAMES[0].value,
  operation: AVAILABLE_CONDITION_OPERATIONS[0].value,
  value: ""
};
const DROPDOWN_CONDITION_NAME_CLASS = "dropdownConditionField";
const DROPDOWN_CONDITION_OPERATION_CLASS = "dropdownConditionOperation";
const DROPDOWN_CONDITION_CONCATENATION_CLASS = "dropdownConcatenation";
class ExternalDisplayConditions2 extends ExternalDisplayConditionsLibrary {
  selectConditionsCallback = (..._args) => {
  };
  conditionsPopupElement = null;
  getDropdownProps(baseElement, identifierClass) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const el = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    if (!el.props) {
      el.props = {};
    }
    return el.props;
  }
  setDropdownOptions(baseElement, identifierClass, newValue) {
    const resolvedBaseElement = baseElement || this.conditionsPopupElement;
    const selectElement = resolvedBaseElement.querySelector(`select.${identifierClass}`);
    newValue.forEach(function(option) {
      const optionElement = document.createElement("option");
      optionElement.value = option.value;
      optionElement.innerHTML = option.label;
      selectElement.appendChild(optionElement);
    });
  }
  closePopup() {
    this.conditionsPopupElement.style.visibility = "hidden";
  }
  cancelConditions() {
    this.onCancelCallback();
    this.closePopup();
  }
  applyConditions() {
    const conditions = [];
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    for (const element of rows) {
      const value = element.querySelector(".condition-value").value;
      if (value?.length) {
        conditions.push({
          name: this.getDropdownProps(element, DROPDOWN_CONDITION_NAME_CLASS).value,
          operation: this.getDropdownProps(element, DROPDOWN_CONDITION_OPERATION_CLASS).value,
          value
        });
      }
    }
    if (conditions.length) {
      const extraData = this.getExtraOptionsValues();
      let extraDataString = "";
      try {
        extraDataString = JSON.stringify(extraData);
      } catch (e) {
        console.error("Error stringify extraData", e);
      }
      const concatenation = this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS).value;
      const finalCondition = conditions.map(function(condition) {
        return `${condition.operation}('${condition.value}', ${condition.name})`;
      }).join(` ${concatenation} `);
      this.selectConditionsCallback({
        name: "Conditions applied",
        description: "Only users that fit conditions will see this part of the email.",
        conditionsCount: conditions.length,
        beforeScript: `%IF ${finalCondition}%`,
        afterScript: "%/IF%",
        extraData: extraDataString
      });
    }
    this.closePopup();
  }
  addConditionRow(e, conditionValue) {
    const resolvedConditionValue = conditionValue || DEFAULT_CONDITION;
    const deleteActionClass = `condition-delete-action-${Math.random().toString().replace(".", "d")}`;
    const tr2 = document.createElement("tr");
    tr2.classList.add("condition-row");
    tr2.innerHTML = `<td style="width: 150px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_NAME_CLASS)}</td>                <td style="width: 110px; padding: 0 5px 10px 0;">${this.getDropdownMarkup(DROPDOWN_CONDITION_OPERATION_CLASS)}</td>                <td style="padding: 0 5px 10px 0;"><input type="text" class="form-control condition-value"></td>                <td style="width: 18px; padding-bottom: 10px;"><span class="es-icon-delete ${deleteActionClass}"></span></td>`;
    this.conditionsPopupElement.querySelector(".conditionsTable").appendChild(tr2);
    const nameProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_NAME_CLASS);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_NAME_CLASS, AVAILABLE_CONDITION_NAMES);
    nameProps.value = resolvedConditionValue.name;
    const operationProps = this.getDropdownProps(tr2, DROPDOWN_CONDITION_OPERATION_CLASS);
    this.setDropdownOptions(tr2, DROPDOWN_CONDITION_OPERATION_CLASS, AVAILABLE_CONDITION_OPERATIONS);
    operationProps.value = resolvedConditionValue.operation;
    tr2.querySelector(".condition-value").value = resolvedConditionValue.value;
    this.conditionsPopupElement.querySelector(`.${deleteActionClass}`).addEventListener("click", this.deleteConditionRow);
    this.updateDeleteActionVisibility();
  }
  setExtraOptionsValues(appliedCondition) {
    let extraDataObject;
    try {
      extraDataObject = JSON.parse(appliedCondition?.extraData || "{}");
    } catch (e) {
      console.error(e);
      return;
    }
    const inputs = this.conditionsPopupElement.querySelectorAll(".extraOptionsTable input");
    inputs.forEach(function(input) {
      const name = input.name;
      if (extraDataObject[name]) {
        input.value = extraDataObject[name];
      }
    });
  }
  getExtraOptionsValues() {
    const inputs = this.conditionsPopupElement.querySelectorAll(".extraOptionsTable input");
    const extraDataObject = {};
    inputs.forEach(function(input) {
      const name = input.name;
      extraDataObject[name] = input.value;
    });
    return extraDataObject;
  }
  removeConditions() {
    this.selectConditionsCallback(null);
    this.closePopup();
  }
  updateDeleteActionVisibility() {
    const rows = this.conditionsPopupElement.querySelectorAll(".conditionsTable .condition-row");
    rows[0].querySelector(".es-icon-delete").style.display = rows.length > 1 ? "block" : "none";
  }
  getDropdownMarkup(className) {
    return `<select style="padding: 0" class="${className}"></select>`;
  }
  deleteConditionRow(e) {
    e.target.closest(".condition-row").remove();
    this.updateDeleteActionVisibility();
  }
  openExternalDisplayConditionsDialog(currentCondition, onSelectCallback, onCancelCallback) {
    this.selectConditionsCallback = onSelectCallback;
    this.onCancelCallback = onCancelCallback;
    this.activateConditionsPopup(currentCondition);
  }
  getCategoryName() {
    return "External display conditions";
  }
  getIsContextActionEnabled() {
    return false;
  }
  getContextActionIndex() {
    return 1;
  }
  activateConditionsPopup(appliedCondition) {
    if (!this.conditionsPopupElement) {
      this.createConditionsPopup();
    }
    this.initConditions(appliedCondition);
    this.setExtraOptionsValues(appliedCondition);
    this.conditionsPopupElement.style.visibility = "visible";
  }
  createConditionsPopup() {
    const div = document.createElement("div");
    div.innerHTML = `<div id="externalDisplayConditionsPopup" style="background-color: rgba(0,0,0,.5); overflow: hidden; 
                    position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif; visibility: hidden;" 
                    class="esdev-app">
                <div style="margin: 10px;">
                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 800px; margin: 0 auto;">
                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">
                        <div>
                           <button id="closePopupButton" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">
                                <span>×</span>
                            </button>
                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">Display conditions</h4>
                        </div>
                    </div>
                    <div style="padding: 15px;">
                        <table class="conditionsTable" style="border-collapse: collapse" width="100%"></table>
                        <table class="extraOptionsTable" style="border-collapse: collapse" width="100%">
                            <tr>
                                <th> Extra option 1 </th>
                                <td> <input type="text" name="extraOption1" value=""> </td> 
                            </tr>
                            <tr>
                                <th> Extra option 2 </th>
                                <td><input type="text" name="extraOption2" value=""></td>
                             </tr>
                        </table>
</table>
                        <button id="addNewCondition" class="btn btn-primary btn-sm">Add Condition</button>
                        <div style="margin-top: 20px;">
                            Show this content if
                            <span style="width: 65px;display: inline-block;">
                                ${this.getDropdownMarkup(DROPDOWN_CONDITION_CONCATENATION_CLASS)}
                            </span>
                            conditions are met.
                        </div>
                        <div>
                            <table style="width: 100%; margin-top: 20px;">
                                <tr>
                                    <td>
                                        <a id="removeConditionsPopup" target="_blank">Remove all conditions and close modal</a>
                                    </td>
                                    <td width="80px">
                                        <button id="closeConditionsPopup" class="btn btn-secondary">Cancel</button>
                                    </td>
                                    <td width="45px">
                                        <button id="applyConditionsAction" class="btn btn-success">Ok</button>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>`;
    document.body.appendChild(div);
    this.conditionsPopupElement = document.getElementById("externalDisplayConditionsPopup");
    this.conditionsPopupElement.querySelector("#closePopupButton").addEventListener("click", this.closePopup.bind(this));
    this.conditionsPopupElement.querySelector("#closeConditionsPopup").addEventListener("click", this.cancelConditions.bind(this));
    this.conditionsPopupElement.querySelector("#applyConditionsAction").addEventListener("click", this.applyConditions.bind(this));
    this.conditionsPopupElement.querySelector("#addNewCondition").addEventListener("click", this.addConditionRow.bind(this));
    this.conditionsPopupElement.querySelector("#removeConditionsPopup").addEventListener("click", this.removeConditions.bind(this));
    this.setDropdownOptions(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS, AVAILABLE_CONDITION_CONCATENATIONS);
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS).values = AVAILABLE_CONDITION_CONCATENATIONS;
  }
  initConditions(appliedCondition) {
    this.conditionsPopupElement.querySelector(".conditionsTable").innerHTML = "";
    const initialConditions = this.parseAppliedCondition(appliedCondition.beforeScript);
    for (const element of initialConditions.conditions) {
      this.addConditionRow(null, element);
    }
    this.getDropdownProps(this.conditionsPopupElement, DROPDOWN_CONDITION_CONCATENATION_CLASS).value = initialConditions.concatenation;
  }
  parseAppliedCondition(appliedCondition) {
    const str = appliedCondition.trim().replace("%IF ", "").replace("%/IF%", "");
    const concatenation = this.findConditionOptionValue(str, AVAILABLE_CONDITION_CONCATENATIONS);
    const conditions = str.split(concatenation).map((str2) => {
      return {
        name: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_NAMES),
        operation: this.findConditionOptionValue(str2, AVAILABLE_CONDITION_OPERATIONS),
        value: str2.substring(str2.indexOf("'") + 1, str2.lastIndexOf("'"))
      };
    });
    return {
      conditions,
      concatenation
    };
  }
  findConditionOptionValue(str, options) {
    const option = options.find((i) => str.includes(i.value)) ?? options[0];
    return option.value;
  }
}
const externalDisplayConditionsExtraData = new ExtensionBuilder$1().withExternalDisplayCondition(ExternalDisplayConditions2).build();
const TAB_FIRST_ID = "general-panel-extension-1";
const TAB_SECOND_ID = "general-panel-extension-2";
class GeneralPanelFirstTabExtension extends GeneralPanelTab {
  getId() {
    return TAB_FIRST_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("General Panel Extension 1");
  }
  getTemplate() {
    const { LABEL } = UIElementType$1;
    const { LABEL: { text: labelTextAttr } } = UEAttr$1;
    return `
      <div class="container two-columns">
        <${LABEL} ${labelTextAttr}="${this.api.translate("Enable controls tab 1")}"></${LABEL}>
      </div>
    `;
  }
  getTabIndex() {
    return 1;
  }
}
class GeneralPanelSecondTabExtension extends GeneralPanelTab {
  getId() {
    return TAB_SECOND_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("General Panel Extension 2");
  }
  getTemplate() {
    const { LABEL } = UIElementType$1;
    const { LABEL: { text: labelTextAttr } } = UEAttr$1;
    return `
      <div class="container two-columns">
        <${LABEL} ${labelTextAttr}="${this.api.translate("Enable controls tab 2")}"></${LABEL}>
      </div>
    `;
  }
  getTabIndex() {
    return 1;
  }
}
const generalMultipleTabsExtension = new ExtensionBuilder$1().addGeneralPanelTab(GeneralPanelFirstTabExtension).addGeneralPanelTab(GeneralPanelSecondTabExtension).build();
const ID$7 = "general-panel-extension";
const SWITCHER_NAME$1 = "activate-copilot";
const TEXT_AREA_MESSAGE = "copilot-message";
const TEXT_AREA_ADDITIONAL_SETTINGS = "copilot-additional-settings";
const CONTAINER_SETTINGS = "container-settings";
class GeneralPanelTabExtension extends GeneralPanelTab {
  getId() {
    return ID$7;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("General Panel Extension");
  }
  getTemplate() {
    const { LABEL, SWITCHER, TEXT, TEXTAREA } = UIElementType$1;
    const {
      LABEL: { text: labelTextAttr },
      TEXTAREA: { name: textareaNameAttr, placeholder: textareaPlaceholderAttr },
      SWITCHER: { name: switcherNameAttr },
      TEXT: { name: textNameAttr, placeholder: textPlaceholderAttr },
      DEFAULT: { name: defaultNameAttr }
    } = UEAttr$1;
    return `
      <div class="container two-columns">
        <${LABEL} ${labelTextAttr}="${this.api.translate("Enable controls")}"></${LABEL}>
        <${SWITCHER} ${switcherNameAttr}="${SWITCHER_NAME$1}" class="e2e-general-ui-switcher"></${SWITCHER}>
      </div>
      
      <div ${defaultNameAttr}="${CONTAINER_SETTINGS}" class="ui-container">
        <div class="container">
          <${LABEL} ${labelTextAttr}="${this.api.translate("UI textarea")}"></${LABEL}>
          <${TEXTAREA} 
            class="e2e-general-ui-textarea" 
            ${textareaNameAttr}="${TEXT_AREA_MESSAGE}" 
            ${textareaPlaceholderAttr}="${this.api.translate("Enter textarea here:")}"
          ></${TEXTAREA}>
        </div>
        
        <div class="container">
          <${LABEL} ${labelTextAttr}="${this.api.translate("UI text")}"></${LABEL}>
          <${TEXT} 
            class="e2e-general-ui-text"
            ${textNameAttr}="${TEXT_AREA_ADDITIONAL_SETTINGS}" 
            ${textPlaceholderAttr}="${this.api.translate("Enter text here:")}"
            ${UEAttr$1.TEXT.disabled}="true"
          ></${TEXT}>
        </div>
      </div>
    `;
  }
  getTabIndex() {
    return 1;
  }
  onDocumentChanged() {
    this.#updateUIVisibility();
  }
  onRender() {
    this.#updateUIVisibility();
    this.#registerListeners();
  }
  #registerListeners() {
    this.api.onValueChanged(SWITCHER_NAME$1, (value) => {
      this.#modifyConfigAndSave(SWITCHER_NAME$1, value);
    });
    this.api.onValueChanged(TEXT_AREA_MESSAGE, (value) => {
      this.#modifyConfigAndSave(TEXT_AREA_MESSAGE, value);
      this.api.setUIEAttribute(TEXT_AREA_ADDITIONAL_SETTINGS, UEAttr$1.TEXT.disabled, value.length === 0);
    });
    this.api.onValueChanged(TEXT_AREA_ADDITIONAL_SETTINGS, (value) => {
      this.#modifyConfigAndSave(TEXT_AREA_ADDITIONAL_SETTINGS, value);
    });
  }
  #updateUIVisibility() {
    const rootNode = this.api.getDocumentRootHtmlNode();
    const rootConfig = rootNode.getNodeConfig() ?? {};
    this.api.updateValues({
      [SWITCHER_NAME$1]: rootConfig?.[SWITCHER_NAME$1] ?? false,
      [TEXT_AREA_MESSAGE]: rootConfig?.[TEXT_AREA_MESSAGE] ?? "",
      [TEXT_AREA_ADDITIONAL_SETTINGS]: rootConfig?.[TEXT_AREA_ADDITIONAL_SETTINGS] ?? ""
    });
    this.api.setVisibility(CONTAINER_SETTINGS, rootConfig?.[SWITCHER_NAME$1] ?? false);
  }
  #modifyConfigAndSave(key, value) {
    const modifier = this.api.getDocumentModifier();
    const rootNode = this.api.getDocumentRootHtmlNode();
    const rootConfig = rootNode.getNodeConfig() ?? {};
    const newConfig = { ...rootConfig, [key]: value };
    modifier.modifyHtml(rootNode).setNodeConfig(newConfig).apply(new ModificationDescription$1("Modify config"));
  }
}
const generalPanelTabExtension = new ExtensionBuilder$1().addGeneralPanelTab(GeneralPanelTabExtension).build();
const ID$6 = "hidden-modification-extension";
const PREHEADER_INPUT = "preheaderText";
const HIDDEN_BUTTON_NAME = "applyHiddenModification";
const VISIBLE_BUTTON_NAME = "applyVisibleModification";
const HIDDEN_MODIFICATION_KEY = "Background guard modification";
const VISIBLE_MODIFICATION_KEY = "Visible extension modification";
const PREHEADER_SELECTOR = ".esd-block-text";
class HiddenModificationTabExtension extends GeneralPanelTab {
  getId() {
    return ID$6;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Hidden Modification Extension");
  }
  getTemplate() {
    const { BUTTON, LABEL, TEXT } = UIElementType$1;
    return `
      <div class="container">
        <${LABEL} ${UEAttr$1.LABEL.text}="${this.api.translate("Preheader text")}"></${LABEL}>
      </div>

      <div class="container">
        <${TEXT}
          class="e2e-preheader-input"
          ${UEAttr$1.TEXT.name}="${PREHEADER_INPUT}"
          ${UEAttr$1.TEXT.placeholder}="${this.api.translate("Type the new preheader")}"
        ></${TEXT}>
      </div>

      <div class="container two-columns">
        <${BUTTON}
          class="e2e-apply-hidden-modification"
          ${UEAttr$1.BUTTON.name}="${HIDDEN_BUTTON_NAME}"
          ${UEAttr$1.BUTTON.caption}="${this.api.translate("Apply as hidden")}"
        ></${BUTTON}>
        <${BUTTON}
          class="e2e-apply-visible-modification"
          ${UEAttr$1.BUTTON.name}="${VISIBLE_BUTTON_NAME}"
          ${UEAttr$1.BUTTON.caption}="${this.api.translate("Apply as visible")}"
        ></${BUTTON}>
      </div>
    `;
  }
  getTabIndex() {
    return 1;
  }
  onRender() {
    this.api.updateValues({ [PREHEADER_INPUT]: this.#getPreheaderText() });
    this.api.onValueChanged(HIDDEN_BUTTON_NAME, () => {
      this.#applyPreheaderText(new ModificationDescription$1(HIDDEN_MODIFICATION_KEY).asHidden());
    });
    this.api.onValueChanged(VISIBLE_BUTTON_NAME, () => {
      this.#applyPreheaderText(new ModificationDescription$1(VISIBLE_MODIFICATION_KEY));
    });
  }
  #getPreheaderNode() {
    return this.api.getDocumentRootHtmlNode().querySelector(PREHEADER_SELECTOR);
  }
  #getPreheaderText() {
    const block = this.#getPreheaderNode();
    const textNode = block ? this.#findTextNode(block) : void 0;
    return textNode ? (textNode.getTextContent() || "").trim() : "";
  }
  /**
   * The block keeps its own markup (paragraph, styles, paddings) — only the text inside it is
   * rewritten, which is what a background guard in a real extension does.
   *
   * Indentation between tags is stored as text nodes too, and those come first in the block, so
   * whitespace-only nodes are skipped — otherwise the guard would rewrite the formatting instead
   * of the preheader.
   */
  #findTextNode(node) {
    for (const child of node.childNodes()) {
      if (child.getType() === "text") {
        if ((child.getTextContent() || "").trim()) {
          return child.asText();
        }
        continue;
      }
      const nested = this.#findTextNode(child);
      if (nested) {
        return nested;
      }
    }
    return void 0;
  }
  #applyPreheaderText(description) {
    const block = this.#getPreheaderNode();
    const value = String(this.api.getValues()[PREHEADER_INPUT] || "").trim();
    if (!block || !value) {
      return;
    }
    const textNode = this.#findTextNode(block);
    const modifier = this.api.getDocumentModifier();
    if (textNode) {
      modifier.modifyHtml(textNode).setText(value).apply(description);
    } else {
      modifier.modifyHtml(block).setInnerHtml(`<p>${value}</p>`).apply(description);
    }
  }
}
const hiddenModificationTabExtension = new ExtensionBuilder$1().addGeneralPanelTab(HiddenModificationTabExtension).build();
const ID$5 = "modules-panel-extension";
const SWITCHER_NAME = "activate-widgets";
const CONTAINER_WIDGETS = "container-widgets";
const widgets = [
  {
    id: "widget-1",
    name: "Widget 1",
    description: "Widget 1 description"
  },
  {
    id: "widget-2",
    name: "Widget 2",
    description: "Widget 2 description"
  },
  {
    id: "widget-3",
    name: "Widget 3",
    description: "Widget 3 description"
  },
  {
    id: "widget-4",
    name: "Widget 4",
    description: "Widget 4 description"
  }
];
class ModulesPanelTabExtension extends ModulesPanelTab$1 {
  getId() {
    return ID$5;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Modules Panel Extension");
  }
  getTabIndex() {
    return 2;
  }
  getTemplate() {
    const { LABEL, SWITCHER, TEXT } = UIElementType$1;
    const {
      LABEL: { text: labelTextAttr },
      SWITCHER: { name: switcherNameAttr },
      DEFAULT: { name: defaultNameAttr }
    } = UEAttr$1;
    return `
      <div class="container two-columns enable-widgets">
        <${LABEL} ${labelTextAttr}="${this.api.translate("Enable controls")}"></${LABEL}>
        <${SWITCHER} ${switcherNameAttr}="${SWITCHER_NAME}" class="e2e-module-tab-ui-switcher"></${SWITCHER}>
      </div>
      
      <div ${defaultNameAttr}="${CONTAINER_WIDGETS}" class="ui-container-widgets">
        <div class="widgets-panel-filter-container">
            <${TEXT} name="searchFilter"></${TEXT}>
        </div>
      
        ${widgets.map((widget) => `
          <div class="widget" id="${widget.id}" style="margin-bottom: 10px; border: 1px solid grey;">
            <h3>${widget.name}</h3>
            <p>${widget.description}</p>
          </div>
        `).join("")}
      </div>
    `;
  }
  onRender() {
    this.#registerListeners();
    this.#updateUIVisibility();
  }
  onDocumentChanged() {
    this.#updateUIVisibility();
  }
  #registerListeners() {
    this.api.onValueChanged(SWITCHER_NAME, (value) => {
      this.#modifyConfigAndSave(SWITCHER_NAME, value);
    });
  }
  #updateUIVisibility() {
    const rootNode = this.api.getDocumentRootHtmlNode();
    const rootConfig = rootNode.getNodeConfig() ?? {};
    this.api.updateValues({
      [SWITCHER_NAME]: rootConfig?.[SWITCHER_NAME] ?? false
    });
    this.api.setVisibility(CONTAINER_WIDGETS, rootConfig?.[SWITCHER_NAME] ?? false);
  }
  #modifyConfigAndSave(key, value) {
    const modifier = this.api.getDocumentModifier();
    const rootNode = this.api.getDocumentRootHtmlNode();
    const rootConfig = rootNode.getNodeConfig() ?? {};
    const newConfig = { ...rootConfig, [key]: value };
    modifier.modifyHtml(rootNode).setNodeConfig(newConfig).apply(new ModificationDescription$1("Modify config"));
  }
}
const modulesPanelTabExtension = new ExtensionBuilder$1().addModulesPanelTab(ModulesPanelTabExtension).build();
const icon$1 = '<?xml version="1.0" encoding="UTF-8"?>\n<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 353.94 273.09">\n  <defs>\n  </defs>\n  <path class="cls-1" d="m351.53,138.89c4.05-41.3,4.73-112.53-12.81-106.27-7.33,2.6-16.74,22.73-23.95,40.93-16.88-27.82-46.55-40.48-88.55-45.21C221.82,8.87,209.79,0,177.03,0h0c-32.76,0-44.79,8.87-49.19,28.31-.4.05-.8.09-1.19.14-.82.09-1.62.19-2.41.28-40.34,4.99-68.77,17.65-85.11,44.7-7.21-18.17-16.62-38.21-23.93-40.83C-2.34,26.34-1.68,97.56,2.39,138.87.84,143.71,0,148.84,0,154.13,0,173.89,11.5,191.26,28.68,200.98c9.08,31.75,28.21,50.32,56.99,60.64h.02c3.23,1.15,6.58,2.2,10.04,3.16.19.05.37.09.56.16,3.32.89,6.74,1.71,10.3,2.46.19.05.35.07.54.12h-.05c19.88,4.05,43.17,5.57,69.89,5.57,81.62,0,131.65-14.02,148.28-72.09,17.19-9.69,28.68-27.09,28.68-46.85,0-5.29-.84-10.42-2.39-15.27h-.02Zm-73.78,54.97c-3.39,8.5-8.08,14.61-14.73,19.29-15.01,10.54-42.33,15.43-86.02,15.43s-71.01-4.92-86.02-15.43c-6.65-4.66-11.33-10.79-14.73-19.29-4.35-10.91-6.56-25.83-6.56-44.32s2.06-32.17,6.06-42.94c.16-.47.33-.96.49-1.38,3.25-8.15,7.7-14.09,13.93-18.68.26-.19.52-.42.8-.61,10.86-7.61,28.21-12.29,53.5-14.28,9.67-.77,20.44-1.15,32.52-1.15s22.78.4,32.4,1.15c25.33,1.99,42.73,6.65,53.59,14.28.14.09.26.21.4.3,6.44,4.64,11,10.68,14.33,18.99.26.63.47,1.33.73,2.01,3.86,10.7,5.85,24.91,5.85,42.33,0,18.52-2.2,33.43-6.56,44.32v-.02Z"/>\n  <circle class="cls-1" cx="125.28" cy="149.54" r="25.99" transform="translate(-69.05 132.39) rotate(-45)"/>\n  <path class="cls-1" d="m238.84,133.62h-26.69c-8.78,0-15.92,7.12-15.92,15.92s7.12,15.92,15.92,15.92h26.69c8.78,0,15.92-7.12,15.92-15.92s-7.12-15.92-15.92-15.92Z"/>\n</svg>';
const CONTEXT_ACTION_ID = "test-block-context-action";
const CLASSIC_BLOCK_ID = "classic-block";
let ClassicBlockIcons$1 = class ClassicBlockIcons extends IconsRegistry {
  registerIconsSvg(iconsMap) {
    iconsMap["robot"] = icon$1;
  }
};
class TestBlockContextAction2 extends ContextAction {
  getId() {
    return CONTEXT_ACTION_ID;
  }
  getLabel() {
    return this.api.translate("Test context action");
  }
  onClick(_node) {
  }
  getIcon() {
    return "robot";
  }
}
class ClassicBlock extends Block$1 {
  getId() {
    return CLASSIC_BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Classic block");
  }
  getDescription() {
    return this.api.translate("Classic block description");
  }
  getTemplate() {
    return `
            <td align="left">
                <p>
                    Hello, User!
                </p>
            </td>
        `;
  }
  getContextActionsIds() {
    return [ContextActionType.REMOVE, CONTEXT_ACTION_ID];
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
}
const CLASSIC_STRUCTURE_ID = "classic-structure";
class ClassicStructureBlock extends Block$1 {
  getId() {
    return CLASSIC_STRUCTURE_ID;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Classic Structure");
  }
  getDescription() {
    return this.api.translate("Classic Structure description");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
  getTemplate() {
    return `
            <td>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="30">
                    <${BlockType.BLOCK_TEXT}>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Search
                    </${BlockType.BLOCK_BUTTON}>
                </${BlockType.CONTAINER}>
                
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="65">
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://stripo.email">
                        Visit Stripo
                    </${BlockType.BLOCK_BUTTON}>
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://ext.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}> 
                </${BlockType.CONTAINER}>
            </td>`;
  }
}
const PRODUCT_STRUCTURE_ID = "product-structure";
class ProductStructureBlock4 extends Block$1 {
  getId() {
    return PRODUCT_STRUCTURE_ID;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Product");
  }
  getDescription() {
    return this.api.translate("Product description");
  }
  allowInnerBlocksSelection() {
    return false;
  }
  allowInteractWithAMPWhenSelected() {
    return false;
  }
  allowInnerBlocksDND() {
    return false;
  }
  getTemplate() {
    return `
            <td>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
                <${BlockType.CONTAINER} ${BlockAttr.CONTAINER.widthPercent}="50">
                    <${BlockType.BLOCK_IMAGE} 
                        ${BlockAttr.BLOCK_IMAGE.src}="https://zwkxy.stripocdn.email/content/guids/CABINET_afa9e4cdc44a36489ab8a25bf18acd36/images/madibadeafricaninspirationaxe4ufe3iv4unsplash_1_sJE.png" 
                        ${BlockAttr.BLOCK_IMAGE.alt}="Stripo" 
                        ${BlockAttr.BLOCK_IMAGE.href}="https://stripo.email">
                    </${BlockType.BLOCK_IMAGE}>
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 16px; font-weight: bold;">
                            IPhone X
                        </p>
                    </${BlockType.BLOCK_TEXT}>    
                    <${BlockType.BLOCK_TEXT}>
                        <p style="color: #555555; line-height: 200%; font-size: 14px;">
                            999.95
                        </p>
                    </${BlockType.BLOCK_TEXT}>
                    <${BlockType.BLOCK_BUTTON} ${BlockAttr.BLOCK_BUTTON.href}="https://google.com">
                        Buy
                    </${BlockType.BLOCK_TEXT}>
                </${BlockType.CONTAINER}>
            </td>`;
  }
}
const BUTTON_ALIGN_CONTROL_ID = "buttonAlignBuiltInControl";
class ButtonAlignControl2 extends ButtonAlignBuiltInControl {
  getId() {
    return BUTTON_ALIGN_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button align desktop") : this.api.translate("Extended button align mobile")
    };
  }
}
const BUTTON_BACKGROUND_COLOR_ID = "extendedButtonColor";
class ButtonBackgroundColorControl extends ButtonColorBuiltInControl {
  getId() {
    return BUTTON_BACKGROUND_COLOR_ID;
  }
  getLabels() {
    return {
      title: "Button built in background color"
    };
  }
}
const BUTTON_BLOCK_BACKGROUND_ID = "extendedButtonBlockBackground";
class ButtonBlockBackground extends ButtonBlockBackgroundColorBuiltInControl {
  getId() {
    return BUTTON_BLOCK_BACKGROUND_ID;
  }
  getLabels() {
    return {
      title: "Extended button block background control"
    };
  }
}
const BUTTON_BORDER_ID = "extendedButtonBorder";
class ButtonBorderControl2 extends ButtonBorderBuiltInControl {
  getId() {
    return BUTTON_BORDER_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Border built in"),
      titleHint: this.api.translate("Border built in hint"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleHint: this.api.translate("Custom style hint"),
      borderStyleTitle: this.api.translate("Custom style label")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    modifier.modifyHtml(root).setClass("custom-button-border-applied");
    return modifier;
  }
}
const BUTTON_BORDER_RADIUS_CONTROL_ID = "extendedButtonBorderRadius";
class ButtonBorderRadiusControl extends ButtonBorderRadiusBuiltInControl {
  getId() {
    return BUTTON_BORDER_RADIUS_CONTROL_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended button border radius"),
      titleHint: this.api.translate("Extended hint border radius")
    };
  }
}
const BUTTON_FIT_TO_CONTAINER_ID = "extendedFitToContainer";
class ButtonFitToContainerControl extends ButtonFitToContainerBuiltInControl {
  getId() {
    return BUTTON_FIT_TO_CONTAINER_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button fit to container desktop") : this.api.translate("Extended button fit to container mobile")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-fit-to-container-applied");
  }
}
const BUTTON_FIXED_HEIGHT_ID = "extendedButtonFixedHeight";
class ButtonFixedHeightControl extends ButtonFixedHeightBuiltInControl {
  getId() {
    return BUTTON_FIXED_HEIGHT_ID;
  }
  getLabels() {
    return {
      title: "Btn switcher title",
      counterTitle: "Btn counter",
      alignTitle: "Btn align"
    };
  }
}
const BUTTON_FONT_FAMILY_ID = "extendedButtonFontFamilyId";
class ButtonFontFamilyControl extends ButtonFontFamilyBuiltInControl {
  getId() {
    return BUTTON_FONT_FAMILY_ID;
  }
  getLabels() {
    return {
      title: "Button built in font family"
    };
  }
}
const BUTTON_HOVER_BORDER_COLOR_ID = "extendedButtonHoverBorderColor";
class ButtonHoverBorderColorControl extends ButtonHoverBorderColorBuiltInControl {
  getId() {
    return BUTTON_HOVER_BORDER_COLOR_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover border color")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-hover-border-color-applied");
  }
}
const BUTTON_HOVER_COLOR_ID = "extendedButtonHoverColor";
class ButtonHoverColorControl extends ButtonHoverColorBuiltInControl {
  getId() {
    return BUTTON_HOVER_COLOR_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover color")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-hover-color-applied");
  }
}
const BUTTON_HOVER_TEXT_COLOR_ID = "extendedButtonHoverTextColor";
class ButtonHoverTextColorControl extends ButtonHoverTextColorBuiltInControl {
  getId() {
    return BUTTON_HOVER_TEXT_COLOR_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Button built in hover text color")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-hover-text-color-applied");
  }
}
const BUTTON_MARGINS_ID = "extendedButtonMargins";
class ButtonMarginsControl extends ButtonMarginsBuiltInControl {
  getId() {
    return BUTTON_MARGINS_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button margins desktop") : this.api.translate("Extended button margins mobile")
    };
  }
}
const BUTTON_PADDINGS_ID = "extendedButtonPaddings";
class ButtonPaddingsControl extends ButtonPaddingsBuiltInControl {
  getId() {
    return BUTTON_PADDINGS_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button paddings desktop") : this.api.translate("Extended button paddings mobile")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-paddings-applied");
  }
}
const BUTTON_TEXT_CONTROL_ID = "buttonTextBuiltInControl";
class ButtonTextControl extends ButtonTextBuiltInControl {
  /**
   * Gets the unique identifier for this control
   * @returns {string} The control ID
   */
  getId() {
    return BUTTON_TEXT_CONTROL_ID;
  }
  /**
   * Gets the display labels for this control
   * @returns {Object} Object containing title label
   */
  getLabels() {
    return {
      title: this.api.translate("Button text built in control")
    };
  }
}
const BUTTON_TEXT_SIZE_CONTROL_ID = "extendedButtonTextSize";
class ButtonTextSizeControl extends ButtonTextSizeBuiltInControl {
  getId() {
    return BUTTON_TEXT_SIZE_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button text size desktop") : this.api.translate("Extended button text size mobile")
    };
  }
}
const BUTTON_TEST_STYLE_AND_COLOR_ID = "extendedButtonTextStyleAndColor";
class ButtonTextStyleAndColor extends ButtonTextStyleAndFontColorBuiltInControl {
  getId() {
    return BUTTON_TEST_STYLE_AND_COLOR_ID;
  }
  getLabels() {
    return {
      colorTitle: this.api.translate("Button built in text color"),
      styleTitle: this.api.translate("Button built in text style")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    return modifier.modifyHtml(root).setClass("custom-button-text-color-applied");
  }
}
const BUTTON_VISIBILITY_CONTROL_ID = "extendedButtonVisibility";
class ButtonVisibilityControl extends ButtonVisibilityBuiltInControl {
  getId() {
    return BUTTON_VISIBILITY_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended button visibility desktop") : this.api.translate("Extended button visibility mobile")
    };
  }
}
const CONTAINER_BACKGROUND_COLOR_ID = "extendedContainerBackgroundColor";
class ContainerBackgroundColor extends ContainerBackgroundColorBuiltInControl {
  getId() {
    return CONTAINER_BACKGROUND_COLOR_ID;
  }
  getLabels() {
    return {
      title: "Extended container background color control"
    };
  }
}
const CONTAINER_BACKGROUND_IMAGE_ID = "extendedContainerBackgroundImage";
class ContainerBackgroundImage extends ContainerBackgroundImageBuiltInControl {
  getId() {
    return CONTAINER_BACKGROUND_IMAGE_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended container background image control"),
      titleHint: this.api.translate("Extended title hint"),
      repeat: this.api.translate("Extended repeat"),
      repeatHint: this.api.translate("Extended repeat hint"),
      horizontalPosition: this.api.translate("Extended horizontal position"),
      verticalPosition: this.api.translate("Extended vertical position"),
      backgroundWidth: this.api.translate("Extended background width"),
      backgroundHeight: this.api.translate("Extended background height")
    };
  }
}
const CONTAINER_VISIBILITY_CONTROL_ID = "extendedContainerVisibility";
class ContainerVisibilityControl extends ContainerVisibilityBuiltInControl {
  getId() {
    return CONTAINER_VISIBILITY_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended container visibility desktop") : this.api.translate("Extended container visibility mobile")
    };
  }
}
const BACKGROUND_CONTROL = "backgroundControl";
const EXPANDABLE_ID = "expandableControl";
class ExpandableControl extends Control$1 {
  getId() {
    return EXPANDABLE_ID;
  }
  getTemplate() {
    const { NESTED_CONTROL } = UIElementType$1;
    return `
            <${UIElementType$1.EXPANDABLE} ${UEAttr$1.EXPANDABLE.expanded}="false" name="exp1">
            
                <${UIElementType$1.EXPANDABLE_HEADER}>
                
                  Product name
                       
                </${UIElementType$1.EXPANDABLE_HEADER}>
                
                <${UIElementType$1.EXPANDABLE_CONTENT}>
                
                   <${NESTED_CONTROL} 
                        ${UEAttr$1.NESTED_CONTROL.name}="${BACKGROUND_CONTROL}" 
                        ${UEAttr$1.NESTED_CONTROL.controlId}="${BuiltInControlTypes.GENERAL.BACKGROUND_COLOR}">                               
                   </{NESTED_CONTROL}>
                   
                </${UIElementType$1.EXPANDABLE_CONTENT}> 
                
            </${UIElementType$1.EXPANDABLE}>
    `;
  }
}
const IMAGE_SIZE_CONTROL_ID = "imageSizeBuiltInControl";
class ImageSizeControl extends ImageSizeBuiltInControl {
  getId() {
    return IMAGE_SIZE_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Built-in Image Size on desktop") : this.api.translate("Built-in Image Size on mobile")
    };
  }
  getTargetNodes(root) {
    const images = root.querySelectorAll(".esd-block-image");
    return images.length ? images : [];
  }
}
const IMAGE_VISIBILITY_CONTROL_ID = "extendedImageVisibility";
class ImageVisibilityControl extends ImageVisibilityBuiltInControl {
  getId() {
    return IMAGE_VISIBILITY_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended image visibility desktop") : this.api.translate("Extended image visibility mobile")
    };
  }
}
const SPACER_BACKGROUND_COLOR_ID = "extendedSpacerBlockBackground";
class SpacerBackgroundColor extends SpacerBackgroundColorBuiltInControl {
  getId() {
    return SPACER_BACKGROUND_COLOR_ID;
  }
  getLabels() {
    return {
      title: "Extended spacer background color control"
    };
  }
}
const STRUCTURE_ADAPT_ID = "extendedStructureAdapt";
class StructureAdaptControl extends StructureAdaptBuiltInControl {
  getId() {
    return STRUCTURE_ADAPT_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Custom structure adapt"),
      description: this.api.translate("Custom structure description")
    };
  }
}
const STRUCTURE_BACKGROUND_COLOR_ID = "extendedStructureBackgroundColor";
class StructureBackgroundColor extends StructureBackgroundColorBuiltInControl {
  getId() {
    return STRUCTURE_BACKGROUND_COLOR_ID;
  }
  getLabels() {
    return {
      title: "Extended structure background color control"
    };
  }
}
const STRUCTURE_BACKGROUND_IMAGE_ID = "extendedStructureBackgroundImage";
class StructureBackgroundImage extends StructureBackgroundImageBuiltInControl {
  getId() {
    return STRUCTURE_BACKGROUND_IMAGE_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended structure background image control"),
      titleHint: this.api.translate("Extended structure title hint"),
      repeat: this.api.translate("Extended structure repeat"),
      repeatHint: this.api.translate("Extended structure repeat hint"),
      horizontalPosition: this.api.translate("Extended structure horizontal position"),
      verticalPosition: this.api.translate("Extended structure vertical position"),
      backgroundWidth: this.api.translate("Extended structure background width"),
      backgroundHeight: this.api.translate("Extended structure background height")
    };
  }
}
const STRUCTURE_BORDER_ID = "extendedStructureBorder";
class StructureBorderControl extends StructureBorderBuiltInControl {
  getId() {
    return STRUCTURE_BORDER_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Border built in"),
      borderColorTitle: this.api.translate("Custom color label"),
      borderStyleHint: this.api.translate("Custom style hint"),
      borderStyleTitle: this.api.translate("Custom style label")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    const closestTable = root.closest("table");
    return modifier.modifyHtml(closestTable).setClass("custom-structure-border-applied");
  }
}
const STRUCTURE_MARGINS_ID = "extendedStructureMargins";
class StructureMarginsControl extends StructureMarginsBuiltInControl {
  getId() {
    return STRUCTURE_MARGINS_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure margins desktop") : this.api.translate("Extended structure margins mobile")
    };
  }
  getAdditionalModifications(block) {
    return this.api.getDocumentModifier().modifyHtml(block).setClass("custom-structure-margins-applied");
  }
}
const STRUCTURE_PADDINGS_ID = "extendedStructurePaddings";
class StructurePaddingsControl extends StructurePaddingsBuiltInControl {
  getId() {
    return STRUCTURE_PADDINGS_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure paddings desktop") : this.api.translate("Extended structure paddings mobile")
    };
  }
}
const STRUCTURE_VISIBILITY_CONTROL_ID = "extendedStructureVisibility";
class StructureVisibilityControl extends StructureVisibilityBuiltInControl {
  getId() {
    return STRUCTURE_VISIBILITY_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended structure visibility desktop") : this.api.translate("Extended structure visibility mobile")
    };
  }
}
const TEXT_ALIGN_CONTROL_ID = "extendedTextAlign";
class TextAlignControl extends TextAlignBuiltInControl {
  getId() {
    return TEXT_ALIGN_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text align desktop") : this.api.translate("Extended text align mobile")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    this.getTargetNodes(root).forEach((node) => {
      modifier.modifyHtml(node).setClass("custom-text-align-applied");
    });
    return modifier;
  }
}
const TEXT_BLOCK_BACKGROUND_ID = "extendedTextBlockBackground";
class TextBlockBackground extends TextBlockBackgroundBuiltInControl {
  getId() {
    return TEXT_BLOCK_BACKGROUND_ID;
  }
  getLabels() {
    return {
      title: "Extended text block background control"
    };
  }
}
const TEXT_COLOR_CONTROL_ID = "extendedTextColor";
class TextColorControl extends TextColorBuiltInControl {
  getId() {
    return TEXT_COLOR_CONTROL_ID;
  }
  getLabels() {
    return {
      title: "Extended text color control"
    };
  }
}
const TEXT_FIXED_HEIGHT_CONTROL_ID = "extendedTextFixedHeight";
class TextFixedHeightControl3 extends TextFixedHeightBuiltInControl {
  getId() {
    return TEXT_FIXED_HEIGHT_CONTROL_ID;
  }
  getLabels() {
    return {
      title: "Text switcher title",
      counterTitle: "Text counter",
      alignTitle: "Text align"
    };
  }
}
const TEXT_FONT_FAMILY_ID = "extendedTextFontFamily";
class TextFontFamily extends TextFontFamilyBuiltInControl {
  getId() {
    return TEXT_FONT_FAMILY_ID;
  }
  getLabels() {
    return {
      title: "Extended font family control"
    };
  }
}
const TEXT_LINE_SPACING_ID = "extendedTextLineSpacing";
class TextLineSpacingControl extends TextLineSpacingBuiltInControl {
  getId() {
    return TEXT_LINE_SPACING_ID;
  }
  getLabels() {
    return {
      title: this.api.translate("Extended line spacing")
    };
  }
  getAdditionalModifications(root) {
    const modifier = this.api.getDocumentModifier();
    const h2 = root.querySelector("h2");
    const allPSelectors = root.querySelectorAll("p");
    if (allPSelectors.length > 0) {
      allPSelectors.find((p) => {
        modifier.modifyHtml(p).setStyle("color", "#bf0bdd");
      });
    }
    if (h2) {
      modifier.modifyHtml(h2).setClass("custom-line-spacing-applied-h2");
    }
    return modifier.modifyHtml(root).setClass("custom-line-spacing-applied");
  }
}
const TEXT_PADDINGS_ID = "extendedTextPaddings";
class TextPaddingsControl extends TextPaddingsBuiltInControl {
  getId() {
    return TEXT_PADDINGS_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text paddings desktop") : this.api.translate("Extended text paddings mobile")
    };
  }
}
const TEXT_SIZE_CONTROL_ID = "extendedTextSize";
class TextSizeControl extends TextSizeBuiltInControl {
  getId() {
    return TEXT_SIZE_CONTROL_ID;
  }
  getLabels() {
    return {
      title: "Extended text size control"
    };
  }
}
const TEXT_STYLE_CONTROL_ID = "extendedTextStyle";
class TextStyleControl extends TextStyleBuiltInControl {
  getId() {
    return TEXT_STYLE_CONTROL_ID;
  }
  getLabels() {
    return {
      title: "Text style control"
    };
  }
}
const TEXT_VISIBILITY_CONTROL_ID = "extendedTextVisibility";
class TextVisibilityControl extends TextVisibilityBuiltInControl {
  getId() {
    return TEXT_VISIBILITY_CONTROL_ID;
  }
  getLabels() {
    const viewMode = this.api.getEditorState().previewDeviceMode;
    return {
      title: viewMode === "DESKTOP" ? this.api.translate("Extended text visibility desktop") : this.api.translate("Extended text visibility mobile")
    };
  }
}
class SampleSettingsPanelRegistry3 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[CLASSIC_BLOCK_ID] = [
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          // TEXT_SIZE_CONTROL_ID,
          // TEXT_STYLE_CONTROL_ID,
          // TEXT_LINE_SPACING_ID,
        ]
      )
    ];
    controls2[CLASSIC_STRUCTURE_ID] = [
      new SettingsPanelTab$1(
        "Structure",
        [
          STRUCTURE_BORDER_ID,
          TEXT_SIZE_CONTROL_ID,
          TEXT_STYLE_CONTROL_ID,
          TEXT_LINE_SPACING_ID
        ]
      ).withLabel(this.api.translate("Structure")),
      new SettingsPanelTab$1(
        "Button",
        [
          BUTTON_TEXT_CONTROL_ID,
          BUTTON_BORDER_ID
        ]
      ).withLabel(this.api.translate("Button"))
    ];
    controls2[PRODUCT_STRUCTURE_ID] = [
      new SettingsPanelTab$1(
        "Product",
        [
          TEXT_FIXED_HEIGHT_CONTROL_ID,
          BUTTON_FIXED_HEIGHT_ID,
          IMAGE_SIZE_CONTROL_ID,
          STRUCTURE_MARGINS_ID,
          STRUCTURE_PADDINGS_ID,
          STRUCTURE_BORDER_ID,
          BUTTON_ALIGN_CONTROL_ID,
          BUTTON_PADDINGS_ID,
          BUTTON_MARGINS_ID,
          TEXT_SIZE_CONTROL_ID,
          TEXT_STYLE_CONTROL_ID,
          TEXT_LINE_SPACING_ID,
          TEXT_COLOR_CONTROL_ID,
          TEXT_FONT_FAMILY_ID,
          TEXT_ALIGN_CONTROL_ID,
          BUTTON_VISIBILITY_CONTROL_ID,
          CONTAINER_VISIBILITY_CONTROL_ID,
          IMAGE_VISIBILITY_CONTROL_ID,
          STRUCTURE_VISIBILITY_CONTROL_ID,
          TEXT_VISIBILITY_CONTROL_ID
        ]
      ).withLabel(this.api.translate("Product")),
      new SettingsPanelTab$1(
        "Card",
        [
          BUTTON_TEXT_CONTROL_ID,
          BUTTON_BACKGROUND_COLOR_ID,
          BUTTON_BORDER_ID,
          BUTTON_BORDER_RADIUS_CONTROL_ID,
          BUTTON_HOVER_TEXT_COLOR_ID,
          BUTTON_HOVER_BORDER_COLOR_ID,
          BUTTON_HOVER_COLOR_ID,
          BUTTON_FIT_TO_CONTAINER_ID,
          BUTTON_BLOCK_BACKGROUND_ID,
          BUTTON_TEXT_SIZE_CONTROL_ID,
          TEXT_BLOCK_BACKGROUND_ID,
          STRUCTURE_BACKGROUND_COLOR_ID,
          BUTTON_TEST_STYLE_AND_COLOR_ID
        ]
      ).withLabel(this.api.translate("Card"))
    ];
    controls2[BlockType.BLOCK_BUTTON] = [
      new SettingsPanelTab$1(
        SettingsTab.SETTINGS,
        [
          BUTTON_BACKGROUND_COLOR_ID,
          BUTTON_TEXT_CONTROL_ID,
          BUTTON_ALIGN_CONTROL_ID
        ]
      ),
      new SettingsPanelTab$1(
        SettingsTab.STYLES,
        [
          BUTTON_BORDER_ID,
          BUTTON_HOVER_TEXT_COLOR_ID,
          BUTTON_HOVER_BORDER_COLOR_ID,
          BUTTON_HOVER_COLOR_ID
        ]
      )
    ];
    controls2[BlockType.STRIPE][0].addControl(STRUCTURE_PADDINGS_ID, 0);
    controls2[BlockType.STRIPE][0].addControl(STRUCTURE_MARGINS_ID, 1);
    controls2[BlockType.STRIPE][0].addControl(BUTTON_MARGINS_ID, 2);
    controls2[BlockType.STRIPE][0].addControl(STRUCTURE_ADAPT_ID, 3);
    controls2[BlockType.STRIPE][0].addControl(STRUCTURE_BACKGROUND_IMAGE_ID, 4);
    controls2[BlockType.STRUCTURE][0].addControl(CONTAINER_BACKGROUND_IMAGE_ID, 0);
    controls2[BlockType.STRUCTURE][0].addControl(STRUCTURE_BORDER_ID, 0);
    controls2[BlockType.STRUCTURE][0].addControl(STRUCTURE_BACKGROUND_COLOR_ID, 1);
    controls2[BlockType.STRUCTURE][0].addControl(CONTAINER_BACKGROUND_COLOR_ID, 2);
    controls2[BlockType.STRUCTURE][0].addControl(SPACER_BACKGROUND_COLOR_ID, 3);
  }
}
const controls = [
  ButtonBackgroundColorControl,
  ButtonTextControl,
  StructureBorderControl,
  TextSizeControl,
  TextColorControl,
  TextStyleControl,
  TextFontFamily,
  ButtonBorderControl2,
  ButtonHoverTextColorControl,
  ButtonHoverBorderColorControl,
  ButtonHoverColorControl,
  TextLineSpacingControl,
  ButtonAlignControl2,
  ButtonTextSizeControl,
  ButtonBorderRadiusControl,
  ButtonPaddingsControl,
  TextPaddingsControl,
  ButtonMarginsControl,
  StructurePaddingsControl,
  StructureMarginsControl,
  StructureAdaptControl,
  ButtonFitToContainerControl,
  ButtonBlockBackground,
  TextBlockBackground,
  StructureBackgroundColor,
  ContainerBackgroundColor,
  SpacerBackgroundColor,
  ContainerBackgroundImage,
  StructureBackgroundImage,
  TextAlignControl,
  ImageSizeControl,
  ButtonTextStyleAndColor,
  ButtonVisibilityControl,
  ContainerVisibilityControl,
  ImageVisibilityControl,
  StructureVisibilityControl,
  TextVisibilityControl,
  ExpandableControl,
  ButtonFontFamilyControl,
  ButtonFixedHeightControl,
  TextFixedHeightControl3
];
const builder = new ExtensionBuilder$1().addBlock(ClassicBlock).addBlock(ClassicStructureBlock).addBlock(ProductStructureBlock4).addContextAction(TestBlockContextAction2).withSettingsPanelRegistry(SampleSettingsPanelRegistry3).withIconsRegistry(ClassicBlockIcons$1);
for (const control of controls) {
  builder.addControl(control);
}
const gitSample_10_built_in_controls = builder.build();
class ImageLibraryTabUI {
  // UI Style configurations
  static STYLES = {
    // Container styles
    container: {
      padding: "20px",
      boxSizing: "border-box",
      backgroundColor: "#ffffff",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    },
    // Header styles
    header: {
      marginBottom: "24px",
      paddingBottom: "16px",
      borderBottom: "2px solid #e5e7eb"
    },
    // Filter buttons container
    filterContainer: {
      display: "flex",
      gap: "8px",
      marginBottom: "20px",
      flexWrap: "wrap"
    },
    // Grid styles
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
      gap: "16px",
      gridAutoRows: "120px"
    },
    // Button styles
    buttonActive: {
      padding: "8px 16px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#3b82f6",
      color: "white",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "background-color 0.2s"
    },
    buttonInactive: {
      padding: "8px 16px",
      borderRadius: "6px",
      border: "1px solid #d1d5db",
      backgroundColor: "white",
      color: "#6b7280",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "all 0.2s"
    },
    // Notice banner styles
    notice: {
      padding: "12px 16px",
      marginBottom: "20px",
      backgroundColor: "#fef3c7",
      borderRadius: "8px",
      border: "1px solid #fbbf24"
    },
    // Module label styles
    moduleLabel: {
      display: "inline",
      backgroundColor: "#ff6b00",
      color: "white",
      padding: "4px 12px",
      borderRadius: "4px",
      fontSize: "14px",
      fontWeight: "bold",
      marginLeft: "10px"
    }
  };
  // Sample images data
  static IMAGES = [
    {
      category: "nature",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g05fb9c707080df68b2b7a48884ecfb678ea72bfba6c4b30a3622d77b4e1fc4d686c2fa0ca69ecb08cb93ebe999a2cffd_640.jpeg",
      title: "Nature Scene",
      thumbnailUrl: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g05fb9c707080df68b2b7a48884ecfb678ea72bfba6c4b30a3622d77b4e1fc4d686c2fa0ca69ecb08cb93ebe999a2cffd_100.jpeg",
      customParams: { imageId: "ext-001", hashcode: "a1b2c3" }
    },
    {
      category: "abstract",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g039e37b4b08aab63892fa5bcb069ef5a4c3903ffdfe6a266b65d59c96669e69786dd8db7d6d686af5a93c55b5f59cc21_640.jpeg",
      title: "Abstract Art"
    },
    {
      category: "digital",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g865b29f858626ae67bf436c38ea27d23ce34ce2c083b7829929c1ce0f1c7a6f72f2f7654bfe16d837d53df0713b157da_640.jpeg",
      title: "Digital Design",
      // Deliberately overlaps 'Nature Scene' on imageId only: replacing one with the other must not
      // keep the hashcode of the previous image.
      customParams: { imageId: "ext-003" }
    },
    {
      category: "photography",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/gf0fe89ba1310967859765c4634e5fdb5abc15576715a0e8793c2bccdd12fabb435f1f62ebf39c017d6c520c6a0cd0e83_640.jpeg",
      title: "Mountain Vista"
    },
    {
      category: "nature",
      src: "https://rf.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/ge472fe8d47d49d6b4f022364cf352302eff394855af35507d5b92fe30d08e0c8a992246d3d813ff21769fd771fab7c90_640.jpeg",
      title: "Ocean"
    },
    {
      category: "nature",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g82fa2ffeb30d400bfa57c908a9716e883b41baf34f6ca09cb0650124ef4f0d10322137d9cfab9ae35aedb1a3d8adfb4e_640.jpeg",
      title: "Waterfall"
    },
    {
      category: "digital",
      src: "https://rf.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/g37c2a939530fa27db0025bc0031514973909782c635b82080f91f5c7c15d473e0b3b7c6d41ef5a20d6370c6f58ae8ff0_640.jpeg",
      title: "Lunar Rover"
    },
    {
      category: "photography",
      src: "https://demo.stripocdn.email/content/guids/CABINET_ec6ac1de70c49219cc55754951562cc72c549fc9e7a7ec9636d3be7a33c392e2/images/gfd3e800e20a1305512a60feb3cdf5fbc07ac64b8397398a9c12e3eb73ae28805d1ed5cbc941f302ab7186feedd38e4ff_640.jpeg",
      title: "Ocean Sunset"
    }
  ];
  container;
  imageSelectCallback = () => {
  };
  activeCategory = "all";
  isModuleNode = false;
  /**
   * Initializes the UI and renders content in the provided container
   * @param container - DOM container where content should be rendered
   * @param onImageSelect - Callback to invoke when an image is selected
   * @param isModuleNode - Whether the image is inside a module
   */
  initialize(container, onImageSelect, isModuleNode = false) {
    this.container = container;
    this.imageSelectCallback = onImageSelect;
    this.isModuleNode = isModuleNode;
    this.renderUI();
    this.initializeFilters();
    this.filterImages("all");
  }
  /**
   * Renders the complete UI structure inside the container
   */
  renderUI() {
    const html = this.generateHTML();
    this.container.innerHTML = html;
    this.attachEventListeners();
  }
  /**
   * Generates the complete HTML structure
   */
  generateHTML() {
    return `
        <div style="${this.styleObjToString(ImageLibraryTabUI.STYLES.container)}">
            ${this.generateNoticeHTML()}
            ${this.generateHeaderHTML()}
            ${this.generateFilterButtonsHTML()}
            ${this.generateImageGridHTML()}
        </div>
    `;
  }
  /**
   * Generates notice banner HTML
   */
  generateNoticeHTML() {
    return `
        <div style="${this.styleObjToString(ImageLibraryTabUI.STYLES.notice)}">
            <p style="margin: 0; font-size: 13px; color: #92400e; font-weight: 500;">
                <span style="font-weight: 700; color: #d97706;">⚠️ Demo Tab:</span> This is a custom tab integrated into the Stripo image gallery. It demonstrates how to add your own image sources.
            </p>
        </div>
    `;
  }
  /**
   * Generates the header section HTML
   */
  generateHeaderHTML() {
    const moduleLabelStyle = this.isModuleNode ? this.styleObjToString(ImageLibraryTabUI.STYLES.moduleLabel) : "display: none";
    return `
        <div style="${this.styleObjToString(ImageLibraryTabUI.STYLES.header)}">
            <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #111827;">
                External Image Library
                <span id="moduleLabel" style="${moduleLabelStyle}">MODULE</span>
            </h3>
            <p style="margin: 0; font-size: 14px; color: #6b7280;">
                Select an image from our custom collection
            </p>
        </div>
    `;
  }
  /**
   * Generates category filter buttons HTML
   */
  generateFilterButtonsHTML() {
    const categories = [
      { id: "all", label: "All", active: true },
      { id: "nature", label: "Nature", active: false },
      { id: "abstract", label: "Abstract", active: false },
      { id: "digital", label: "Digital", active: false },
      { id: "photography", label: "Photography", active: false }
    ];
    const buttons = categories.map((cat) => `
        <button
            data-category="${cat.id}"
            style="${this.styleObjToString(cat.active ? ImageLibraryTabUI.STYLES.buttonActive : ImageLibraryTabUI.STYLES.buttonInactive)}">
            ${cat.label}
        </button>
    `).join("");
    return `
        <div class="filter-buttons" style="${this.styleObjToString(ImageLibraryTabUI.STYLES.filterContainer)}">
            ${buttons}
        </div>
    `;
  }
  /**
   * Generates image grid HTML with thumbnails
   */
  generateImageGridHTML() {
    const thumbnails = ImageLibraryTabUI.IMAGES.map((image) => `
        <div class="thumbnail"
             data-category="${image.category}"
             style="cursor: pointer; border-radius: 8px; overflow: hidden;
                    background-color: #f9fafb; transition: all 0.3s;
                    position: relative; height: 100%; border: 2px solid transparent;"
             onmouseover="this.style.transform='translateY(-2px)';
                         this.style.borderColor='#3b82f6';
                         this.style.boxShadow='0 10px 15px -3px rgba(0, 0, 0, 0.1)';"
             onmouseout="this.style.transform='translateY(0)';
                        this.style.borderColor='transparent';
                        this.style.boxShadow='none';">
            <img style="width: 100%; height: 100%; object-fit: cover; display: block;"
                 src="${image.src}"
                 alt="${image.title}"
                 data-title="${image.title}"
                 data-category="${image.category}"
                 ${image.thumbnailUrl ? `data-thumbnail="${image.thumbnailUrl}"` : ""}
                 ${image.customParams ? `data-custom-params='${JSON.stringify(image.customParams)}'` : ""}>
            <div style="position: absolute; bottom: 0; left: 0; right: 0;
                       background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
                       padding: 8px; color: white; font-size: 12px; font-weight: 500;">
                ${image.title}
            </div>
        </div>
    `).join("");
    return `
        <div class="image-grid" style="${this.styleObjToString(ImageLibraryTabUI.STYLES.grid)}">
            ${thumbnails}
        </div>
    `;
  }
  /**
   * Converts a style object to an inline style string
   */
  styleObjToString(styleObj) {
    return Object.entries(styleObj).map(([key, value]) => {
      const kebabKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `${kebabKey}: ${value}`;
    }).join("; ");
  }
  /**
   * Attaches event listeners to interactive elements
   */
  attachEventListeners() {
    this.container.addEventListener("click", this.onImageClick.bind(this));
  }
  /**
   * Handles click events on image thumbnail cards
   */
  onImageClick(e) {
    const thumbnail = e.target.closest(".thumbnail");
    if (!thumbnail) {
      return;
    }
    const img = thumbnail.querySelector("img");
    if (!img) {
      return;
    }
    const title = img.getAttribute("data-title") || img.getAttribute("alt") || "";
    const category = img.getAttribute("data-category") || "";
    const labels = {
      category,
      source: "External Library Tab",
      title
    };
    const imageData = {
      originalName: img.src.split("/").pop() || "",
      width: 600,
      height: 410,
      sizeBytes: 169e3,
      url: img.getAttribute("src") || "",
      altText: title,
      labels
    };
    const thumbnailUrl = img.getAttribute("data-thumbnail");
    if (thumbnailUrl) {
      imageData.thumbnailUrl = thumbnailUrl;
    }
    const customParams = img.getAttribute("data-custom-params");
    if (customParams) {
      imageData.customParams = JSON.parse(customParams);
    }
    this.imageSelectCallback(imageData);
  }
  /**
   * Initializes category filter button functionality
   */
  initializeFilters() {
    const filterButtons = this.container.querySelectorAll(".filter-buttons button");
    filterButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.stopPropagation();
        const category = e.target.getAttribute("data-category");
        if (category) {
          this.filterImages(category);
          this.updateActiveButton(e.target);
        }
      });
    });
  }
  /**
   * Filters displayed images based on the selected category
   */
  filterImages(category) {
    this.activeCategory = category;
    const thumbnails = this.container.querySelectorAll(".thumbnail");
    thumbnails.forEach((thumbnail) => {
      const shouldShow = category === "all" || thumbnail.getAttribute("data-category") === category;
      thumbnail.style.display = shouldShow ? "block" : "none";
    });
  }
  /**
   * Updates the visual state of category filter buttons
   */
  updateActiveButton(activeButton) {
    const buttons = this.container.querySelectorAll(".filter-buttons button");
    buttons.forEach((button) => {
      const isActive = button === activeButton;
      const styles = isActive ? ImageLibraryTabUI.STYLES.buttonActive : ImageLibraryTabUI.STYLES.buttonInactive;
      Object.assign(button.style, styles);
    });
  }
}
class MyExternalImageLibraryTab extends ExternalImageLibraryTab {
  ui;
  constructor() {
    super();
    this.ui = new ImageLibraryTabUI();
  }
  /**
   * Required method: Returns the localized name of the tab
   * This name will be displayed as the tab title in the gallery
   * @param translate - Translation function provided by Stripo
   * @returns Localized tab name
   */
  getName() {
    return this.api.translate("Custom Images");
  }
  /**
   * Required method: Called when the tab is opened
   * Delegates rendering to the UI class
   * @param container - DOM container where content should be rendered
   * @param onImageSelect - Callback to invoke when an image is selected
   * @param selectedNode - (Optional) Selected node for which the gallery is being opened
   */
  openImageLibraryTab(container, onImageSelect, selectedNode) {
    const isModuleNode = selectedNode ? !!selectedNode.getClosestModuleId() : false;
    this.ui.initialize(container, onImageSelect, isModuleNode);
  }
}
const extension$4 = new ExtensionBuilder$1().withExternalImageLibraryTab(MyExternalImageLibraryTab).withLocalization({
  "en": {
    "Custom Images": "Custom Images"
  },
  "uk": {
    "Custom Images": "Власні зображення"
  }
}).build();
class CssModelModificationPanel extends SettingsPanelRegistry$1 {
  registerBlockControls(blockControlsMap) {
    blockControlsMap["BLOCK_BUTTON"] = [
      new SettingsPanelTab$1("cssSample", ["_CSS_MODEL_MODIFICATION"]).withLabel("CSS sample")
    ];
  }
}
const cssModelModification = new ExtensionBuilder$1().withSettingsPanelRegistry(CssModelModificationPanel).build();
class TextCustomControls extends SettingsPanelRegistry$1 {
  registerBlockControls(blockControlsMap) {
    blockControlsMap["BLOCK_TEXT"] = [
      new SettingsPanelTab$1("customStyles", [{ "id": "backgroundColor", "withFullHeight": true }]).withLabel(this.api.translate("Custom styles")),
      new SettingsPanelTab$1("settings", ["paragraphStyleForm"]),
      new SettingsPanelTab$1("customSettings", ["backgroundColor"]).withLabel(this.api.translate("Custom settings"))
    ];
  }
}
const textBlockWithCustomControls = new ExtensionBuilder$1().withLocalization({
  "en": {
    "Custom styles": "EN Custom styles"
  },
  "uk": {
    "Custom styles": "UK Custom styles",
    "Custom settings": "UK Custom settings"
  }
}).withSettingsPanelRegistry(TextCustomControls).build();
class TextExtendedControls extends SettingsPanelRegistry$1 {
  registerBlockControls(blockControlsMap) {
    blockControlsMap["BLOCK_TEXT"][1].addControl("textFixedHeightForm", 0);
  }
}
const textBlockWithExtendedControls = new ExtensionBuilder$1().withSettingsPanelRegistry(TextExtendedControls).build();
class TextRemovedControls extends SettingsPanelRegistry$1 {
  registerBlockControls(blockControlsMap) {
    blockControlsMap["BLOCK_TEXT"][0].deleteControl("paragraphStyleForm");
  }
}
const textBlockWithRemovedControl = new ExtensionBuilder$1().withSettingsPanelRegistry(TextRemovedControls).build();
const ID$4 = "custom-font-family-select";
const ORIGINAL_ID$1 = "original-font-family-select";
class TagRegistry extends UIElementTagRegistry {
  registerUiElements(uiElementsTagsMap) {
    uiElementsTagsMap[ORIGINAL_ID$1] = uiElementsTagsMap[UIElementType$1.FONT_FAMILY_SELECT];
    uiElementsTagsMap[UIElementType$1.FONT_FAMILY_SELECT] = ID$4;
  }
}
class CustomFontFamilySelect extends UIElement$1 {
  getId() {
    return ID$4;
  }
  onRender(container) {
    this.listener = this._onChange.bind(this);
    this.originalSelect = container.querySelector("#originalSelect");
    this.originalSelect.addEventListener("change", this.listener);
  }
  onAttributeUpdated(name, value) {
    this.originalSelect.setUIEAttribute(name, value);
    super.onAttributeUpdated(name, value);
  }
  onDestroy() {
    this.originalSelect.removeEventListener("change", this.listener);
  }
  _getDialogTemplate() {
    return `<div style="display: flex;
    flex-direction: column;
    width: 320px;
    border: 1px solid gray;
    padding: 10px;
    gap: 10px;
    background: lightgray;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    box-shadow: 10px 10px 5px 0px rgba(0, 0, 0, 0.75);">
      Name:
      <input id="name">
      CSS declaration:
      <input id="fontFamily">
      URL:
      <input id="url">
      Import method:
      <select id="importMethod">
        <option value="">(auto)</option>
        <option value="link">link</option>
        <option value="import">import</option>
        <option value="fontFace">fontFace</option>
        <option value="local">local</option>
      </select>
      <button id="confirm">OK</button>
    </div>`;
  }
  _showDialog() {
    this.dialog = document.createElement("div");
    this.dialog.innerHTML = this._getDialogTemplate();
    this.api.ignoreClickOutside(true);
    document.body.appendChild(this.dialog);
    this.dialog.querySelector("#confirm").addEventListener("click", () => this._submitDialog());
  }
  _submitDialog() {
    const importMethod = this.dialog.querySelector("#importMethod").value;
    const newFont = {
      name: this.dialog.querySelector("#name").value,
      fontFamily: this.dialog.querySelector("#fontFamily").value,
      url: this.dialog.querySelector("#url").value,
      // Optional ED-8052 connection method; omitted => editor falls back (link when url set, else local).
      ...importMethod ? { importMethod } : {}
    };
    this.api.addCustomFont(newFont);
    this.dialog.remove();
    this.dialog = void 0;
    this.api.ignoreClickOutside(false);
  }
  _onChange(event) {
    if (event.target.value !== ADD_CUSTOM_FONT_OPTION) {
      this.api.triggerValueChange(event.target.value);
    } else if (!this.dialog) {
      this._showDialog();
    }
  }
  getValue() {
    return this.originalSelect.value;
  }
  setValue(value) {
    this.originalSelect.value = value;
  }
  getTemplate() {
    const attrs = UEAttr$1.FONT_FAMILY_SELECT;
    return `<${ORIGINAL_ID$1} id="originalSelect" style="width: 100%;" ${attrs.addCustomFontOption}="+ Insert custom font"></${ORIGINAL_ID$1}>`;
  }
}
const fontFamilyExtension = new ExtensionBuilder$1().addUiElement(CustomFontFamilySelect).withUiElementTagRegistry(TagRegistry).build();
const MessageStyle = {
  DANGER: "error",
  SUCCESS: "success",
  WARNING: "warn",
  INFO: "info"
};
const IMG_URL$1 = "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
const MessageIcon = {
  DANGER: "cross-circle",
  SUCCESS: "check-circle",
  WARNING: "warning",
  INFO: IMG_URL$1
};
const CONTROL_ID$7 = "ui-elements-demo";
const MESSAGE_ELEMENT = "message";
const TOGGLABLE_CONTAINER = "togglable";
const RADIO_BUTTONS_ELEMENT = "radioButtons";
const SELECT_ELEMENT = "select";
const CHECK_BUTTONS_ELEMENT = "checkButtons";
const CHECKBOX_ELEMENT = "checkbox";
const SWITCHER_ELEMENT = "switcher";
const BUTTON_ELEMENT = "button";
const COLOR_ELEMENT = "color";
const DATEPICKER_ELEMENT = "datepicker";
const COUNTER_ELEMENT = "counter";
const TEXT_ELEMENT = "text";
const TEXT_AREA_ELEMENT = "textArea";
class TestUIElementsDemoPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$7])];
  }
}
class TestUIElementsDemoControl extends Control$1 {
  getId() {
    return CONTROL_ID$7;
  }
  _getLabel(text, name = `${Math.random()}`) {
    const tag = UIElementType$1.LABEL;
    const attr = UEAttr$1.LABEL;
    return `<${tag} ${attr.text}="${text}" ${attr.name}="${name}"></${tag}>`;
  }
  _getMessage() {
    const tag = UIElementType$1.MESSAGE;
    const attr = UEAttr$1.MESSAGE;
    return `       
        <b>Message element allows you to provide user with required information.</b>
        ${this._getLabel("User action:")}           
        <${tag} ${attr.name}="${MESSAGE_ELEMENT}" ${attr.type}="${MessageStyle.INFO}"></${tag}>
    `;
  }
  _getRadioButton(text, value, icon2) {
    const tag = UIElementType$1.RADIO_ITEM;
    const attr = UEAttr$1.RADIO_ITEM;
    return `<${tag} ${attr.hint}="${text}" ${attr.icon}="${icon2}" ${attr.value}="${value}"></${tag}>`;
  }
  _getRadioButtons() {
    const tag = UIElementType$1.RADIO_BUTTONS;
    const attr = UEAttr$1.RADIO_BUTTONS;
    return `
      <b>Radio buttons allow you to choose one item from the list of options.</b>
      ${this._getLabel("Select message style:")}
      <${tag} ${attr.name}="${RADIO_BUTTONS_ELEMENT}">
          ${Object.keys(MessageStyle).map((key) => this._getRadioButton(key, MessageStyle[key], MessageIcon[key])).join("")}
      </${tag}>
    `;
  }
  _getSelectItem(text, value) {
    const tag = UIElementType$1.SELECT_ITEM;
    const attr = UEAttr$1.SELECT_ITEM;
    return `<${tag} ${attr.text}="${text}" ${attr.value}="${value}"></${tag}>`;
  }
  _getSelect() {
    const tag = UIElementType$1.SELECTPICKER;
    const attr = UEAttr$1.SELECTPICKER;
    return `
      <b>Select element allows you to choose one or several items from the list of options.</b>
        ${this._getLabel("Select message style:")}
        <${tag} ${attr.name}="${SELECT_ELEMENT}" ${attr.multiSelect}="true">
            ${Object.keys(MessageStyle).map((key) => this._getSelectItem(key, MessageStyle[key])).join("")}
        </${tag}>
    `;
  }
  getCheckItem(name, value, icon2 = "") {
    const tag = UIElementType$1.CHECK_ITEM;
    const attr = UEAttr$1.CHECK_ITEM;
    return `<${tag} ${attr.hint}="${name}" ${attr.text}="${name}" ${attr.value}="${value}" ${icon2 ? `${attr.icon}="${icon2}"` : ""}></${tag}>`;
  }
  _getCheckButtons() {
    const tag = UIElementType$1.CHECK_BUTTONS;
    const attr = UEAttr$1.CHECK_BUTTONS;
    const img = { "three": IMG_URL$1 };
    return `
      <b>CheckButtons are similar to RadioButtons but also allow to select several items.</b>
        ${this._getLabel("Select some items:")}
        <${tag} ${attr.name}="${CHECK_BUTTONS_ELEMENT}">
            ${["one", "two", "three"].map((key) => this.getCheckItem(key, key, img[key])).join("")}
        </${tag}>
    `;
  }
  _getCheckbox() {
    const tag = UIElementType$1.CHECKBOX;
    const attr = UEAttr$1.CHECKBOX;
    return `
      <b>Checkbox allows you to switch boolean state.</b>
      <${tag} ${attr.caption}="Disable inputs above:" ${attr.name}="${CHECKBOX_ELEMENT}"></${tag}>
    `;
  }
  _getSwitcher() {
    const tag = UIElementType$1.SWITCHER;
    const attr = UEAttr$1.SWITCHER;
    return `
      <b>Switcher allows you to switch boolean state too.</b>
      ${this._getLabel("Display inputs above:")}
      <${tag} ${attr.name}="${SWITCHER_ELEMENT}"></${tag}>
    `;
  }
  _getButton() {
    const tag = UIElementType$1.BUTTON;
    const attr = UEAttr$1.BUTTON;
    return `
      <b>Button allows you to perform single action.</b>
      ${this._getLabel("Clear message area:")}
      <${tag} ${attr.name}="${BUTTON_ELEMENT}" ${attr.icon}="${IMG_URL$1}" ${attr.caption}="DO IT"></${tag}>
    `;
  }
  _getColor() {
    const tag = UIElementType$1.COLOR;
    const attr = UEAttr$1.COLOR;
    return `
      <b>Colorpicker allows you to select color from the default and custom palettes.</b>
      ${this._getLabel("Select color:")}
      <${tag} ${attr.name}="${COLOR_ELEMENT}"></${tag}>
    `;
  }
  _getDatepicker() {
    const tag = UIElementType$1.DATEPICKER;
    const attr = UEAttr$1.DATEPICKER;
    return `
      <b>Datepicker allows to select date.</b>
      ${this._getLabel("Select date:")}
      <${tag} ${attr.name}="${DATEPICKER_ELEMENT}"></${tag}>
    `;
  }
  _getCounter() {
    const tag = UIElementType$1.COUNTER;
    const attr = UEAttr$1.COUNTER;
    return `
      <b>Counter allows to input numeric value.</b>
      ${this._getLabel("Pick a number between 1 and 10:")}
      <${tag} ${attr.name}="${COUNTER_ELEMENT}" ${attr.minValue}="1" ${attr.maxValue}="10" ${attr.step}="1"></${tag}>
    `;
  }
  _getText() {
    const tag = UIElementType$1.TEXT;
    const attr = UEAttr$1.TEXT;
    return `
      <b>Text allows you to input string value.</b>
      ${this._getLabel("What is your name?")}
      <${tag} ${attr.name}="${TEXT_ELEMENT}" ${attr.placeholder}="Enter your name here."></${tag}>
    `;
  }
  _getTextArea() {
    const tag = UIElementType$1.TEXTAREA;
    const attr = UEAttr$1.TEXTAREA;
    return `
      <b>Text area allows you to input multi-line text.</b>
      ${this._getLabel("List top 1 of your favourite dinosaurs.", "dinoLabel")}
      <${tag} ${attr.name}="${TEXT_AREA_ELEMENT}" ${attr.placeholder}="Dinosaurs go here."></${tag}>
    `;
  }
  getTemplate() {
    return `
    <div class="e2e-elements-container">
        ${this._getMessage()}    
        <hr>
        <div ${UEAttr$1.DEFAULT.name}="${TOGGLABLE_CONTAINER}">
          ${this._getRadioButtons()}    
          <hr>
          ${this._getSelect()}        
          <hr>
          ${this._getCheckButtons()}
          <hr>    
          ${this._getButton()}        
          <hr>
          ${this._getCheckbox()}
          <hr>               
        </div>
        ${this._getSwitcher()}      
        <hr>    
        ${this._getColor()}      
        <hr>    
        ${this._getDatepicker()}      
        <hr>    
        ${this._getCounter()}      
        <hr>    
        ${this._getText()}      
        <hr>    
        ${this._getTextArea()}
    </div>
    `;
  }
  onRender() {
    this._setFormValues();
    this._listenToFormUpdates();
  }
  _setFormValues() {
    this.api.updateValues({
      [MESSAGE_ELEMENT]: "Interact with inputs to perform an action.",
      [RADIO_BUTTONS_ELEMENT]: MessageStyle.INFO,
      [SELECT_ELEMENT]: Object.values(MessageStyle),
      [CHECK_BUTTONS_ELEMENT]: { one: true },
      [CHECKBOX_ELEMENT]: false,
      [SWITCHER_ELEMENT]: true,
      [COLOR_ELEMENT]: "#008000",
      [DATEPICKER_ELEMENT]: /* @__PURE__ */ new Date(),
      [COUNTER_ELEMENT]: 1
    });
  }
  _listenToFormUpdates() {
    this.api.onValueChanged(RADIO_BUTTONS_ELEMENT, (value) => this._onRadioButtonsChange(value));
    this.api.onValueChanged(SELECT_ELEMENT, (value) => this._onSelectChange(value));
    this.api.onValueChanged(CHECK_BUTTONS_ELEMENT, (value) => this._onCheckButtonsChange(value));
    this.api.onValueChanged(CHECKBOX_ELEMENT, (value) => this._onCheckboxChange(value));
    this.api.onValueChanged(SWITCHER_ELEMENT, (value) => this._onSwitcherChange(value));
    this.api.onValueChanged(COLOR_ELEMENT, (value) => this._onColorChange(value));
    this.api.onValueChanged(DATEPICKER_ELEMENT, (value) => this._onDateChange(value));
    this.api.onValueChanged(COUNTER_ELEMENT, (value) => this._onCounterChange(value));
    this.api.onValueChanged(TEXT_ELEMENT, (value) => this._onTextChange(value));
    this.api.onValueChanged(TEXT_AREA_ELEMENT, (value) => this._onTextAreaChange(value));
    this.api.onValueChanged(BUTTON_ELEMENT, (value) => this._onButtonClick(value));
  }
  _updateMessage(message, overwrite) {
    const previousMessages = overwrite ? "" : this.api.getValues()[MESSAGE_ELEMENT];
    this.api.updateValues({
      [MESSAGE_ELEMENT]: `${previousMessages ? `${previousMessages}<br>` : ""}${message}`
    });
  }
  _onRadioButtonsChange(value) {
    this.api.setUIEAttribute(MESSAGE_ELEMENT, UEAttr$1.MESSAGE.type, value);
    this._updateMessage(`<b>Radio item selected</b>: '${value}'`);
  }
  _onSelectChange(value) {
    this.api.setUIEAttribute(
      RADIO_BUTTONS_ELEMENT,
      UEAttr$1.RADIO_BUTTONS.buttons,
      Object.keys(MessageStyle).filter((key) => value.includes(MessageStyle[key])).map((key) => ({
        [UEAttr$1.RADIO_ITEM.hint]: key,
        [UEAttr$1.RADIO_ITEM.text]: key,
        [UEAttr$1.RADIO_ITEM.value]: MessageStyle[key]
      }))
    );
    this._updateMessage(`<b>Select items selected</b>: '${value.join(", ")}'`);
  }
  _onCheckButtonsChange(value) {
    this._updateMessage(`<b>Check buttons selected</b>: '${JSON.stringify(value).replace(/"/g, "")}'`);
  }
  _onCheckboxChange(value) {
    this._updateMessage(`<b>Checkbox changed</b>: '${value}'`);
    this.api.setUIEAttribute(RADIO_BUTTONS_ELEMENT, UEAttr$1.RADIO_BUTTONS.disabled, value);
    this.api.setUIEAttribute(SELECT_ELEMENT, UEAttr$1.SELECTPICKER.disabled, value);
    this.api.setUIEAttribute(CHECK_BUTTONS_ELEMENT, UEAttr$1.CHECK_BUTTONS.disabled, value);
    this.api.setUIEAttribute(BUTTON_ELEMENT, UEAttr$1.BUTTON.disabled, value);
  }
  _onSwitcherChange(value) {
    this._updateMessage(`<b>Switcher changed</b>: '${value}'`);
    this.api.setVisibility(TOGGLABLE_CONTAINER, value);
  }
  _onButtonClick() {
    this._updateMessage("All gone!", true);
  }
  _onColorChange(value) {
    this._updateMessage(`<b>Color selected</b>: '<span style="color: ${value}; background: #FFFFFF; font-weight: bold;">${value}</span>'`);
  }
  _onDateChange(value) {
    this._updateMessage(`<b>Date selected</b>: '${value.toLocaleDateString()}'`);
  }
  _onCounterChange(value) {
    let choice = value;
    if (value === 6) {
      choice = "😱";
    }
    if (value === 9) {
      choice = "";
    }
    this._updateMessage(`<b>You've chosen</b>: '${choice}'`);
    this.api.setUIEAttribute("dinoLabel", UEAttr$1.LABEL.text, `List top ${value} of your favourite dinosaurs.`);
  }
  _onTextChange(value) {
    this._updateMessage(`${value}'s come to see us!`);
  }
  _onTextAreaChange(value = "") {
    const trimmedValue = value.trim();
    const requiredNumber = this.api.getValues()[COUNTER_ELEMENT];
    const enteredNumber = trimmedValue.split("\n").length;
    if (requiredNumber > enteredNumber) {
      this._updateMessage(`<b>Enter ${requiredNumber - enteredNumber} more dinosaurs!</b>`);
    } else if (requiredNumber < enteredNumber) {
      this._updateMessage("<b>Hold your dinosaurs!</b>");
    } else {
      this._updateMessage(`<b>Top ${requiredNumber} of dinosaurs:</b><hr>${trimmedValue.replace(/\n/g, "<br>")}`);
    }
  }
  onTemplateNodeUpdated(_node) {
  }
}
const demoUiElement = new ExtensionBuilder$1().addControl(TestUIElementsDemoControl).withSettingsPanelRegistry(TestUIElementsDemoPanelRegistry).build();
const STRUCTURE_ID = "structure-id";
const CONTAINER_ID = "container-id";
const BLOCK_ID$3 = "block-id";
const CONTROL_ID$6 = "draggable-control";
const DEFAULT_PREVIEW = "default-preview";
const CUSTOM_PREVIEW = "custom-preview";
const BLOCK_TO_DROP = "block-to-drop";
const DISABLE_DRAGGABLE = "disable-draggable";
const DISABLE_INSERTION = "disable-insertion";
const defaultSelectedType = BlockType.BLOCK_BUTTON;
const AVAILABLE_BLOCKS = [BlockType.BLOCK_TEXT, BlockType.BLOCK_IMAGE, BlockType.BLOCK_BUTTON, STRUCTURE_ID, CONTAINER_ID, BLOCK_ID$3];
let blockInstance;
let PanelRegistry$4 = class PanelRegistry50 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[STRUCTURE_ID] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$6])];
    controls2[CONTAINER_ID] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$6])];
    controls2[BLOCK_ID$3] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$6])];
  }
};
class DraggableBlockControl extends Control$1 {
  _draggableDisabled = false;
  _extensionBlockInsertionDisabled = false;
  getId() {
    return CONTROL_ID$6;
  }
  _getLabel(text, name = `${Math.random()}`) {
    const tag = UIElementType$1.LABEL;
    const attr = UEAttr$1.LABEL;
    return `<${tag} ${attr.text}="${text}" ${attr.name}="${name}" style="margin-top: 5px;"></${tag}>`;
  }
  _getSelectItem(item) {
    const tag = UIElementType$1.SELECT_ITEM;
    const attr = UEAttr$1.SELECT_ITEM;
    return `<${tag} ${attr.text}="${item}" ${attr.value}="${item}"></${tag}>`;
  }
  _getAvailableBlocksSelect() {
    const tag = UIElementType$1.SELECTPICKER;
    const attr = UEAttr$1.SELECTPICKER;
    return `
        ${this._getLabel("Dragged block type:")}
        <${tag} ${attr.name}="${BLOCK_TO_DROP}">
            ${Object.values(AVAILABLE_BLOCKS).map((item) => this._getSelectItem(item)).join("")}
        </${tag}>
    `;
  }
  _getButton(name, text) {
    const tag = UIElementType$1.BUTTON;
    const attr = UEAttr$1.BUTTON;
    return `<${tag} ${attr.name}="${name}" ${attr.caption}="${text}" style="margin-top: 5px;" class="e2e-${name}"></${tag}>`;
  }
  _getDraggableBlock() {
    const { DRAGGABLE_BLOCK, ICON } = UIElementType$1;
    const attrs = UEAttr$1.DRAGGABLE_BLOCK;
    return `
      <h4>Draggable Block UI element provides a customizable block preview element that can be dragged and dropped into any position within the document to insert the referenced block.</h4>
      ${this._getLabel("Default draggable block preview:")}
      <${DRAGGABLE_BLOCK} ${attrs.name}="${DEFAULT_PREVIEW}" ${attrs.blockId}="${defaultSelectedType}"></${DRAGGABLE_BLOCK}>
      <br>
      ${this._getLabel("Custom draggable block preview:")}
      <${DRAGGABLE_BLOCK} ${attrs.name}="${CUSTOM_PREVIEW}" ${attrs.blockId}="${defaultSelectedType}">
        <${ICON} class="icon-button" src="star"></${ICON}>
        <h2 style="margin: 0;">Custom preview</h2>
      </${DRAGGABLE_BLOCK}>
      <br>    
      ${this._getAvailableBlocksSelect()}
      ${this._getButton(DISABLE_DRAGGABLE, "Disable draggable")}
      ${this._getButton(DISABLE_INSERTION, `Disable ${BLOCK_ID$3} insertion`)}
    `;
  }
  getTemplate() {
    return `<div class="container e2e-elements-container">
                ${this._getDraggableBlock()}
            </div>`;
  }
  onRender() {
    this._listenToFormUpdates();
    this.api.updateValues({
      [BLOCK_TO_DROP]: defaultSelectedType
    });
  }
  _listenToFormUpdates() {
    this.api.onValueChanged(BLOCK_TO_DROP, (newValue) => this._onBlockTypeChange(newValue));
    this.api.onValueChanged(DISABLE_DRAGGABLE, () => this._onDisableDraggable());
    this.api.onValueChanged(DISABLE_INSERTION, () => this._onDisableExtensionBlockInsertion());
  }
  _onDisableDraggable() {
    this._draggableDisabled = !this._draggableDisabled;
    this.api.setUIEAttribute(DEFAULT_PREVIEW, UEAttr$1.DRAGGABLE_BLOCK.disabled, this._draggableDisabled);
    this.api.setUIEAttribute(CUSTOM_PREVIEW, UEAttr$1.DRAGGABLE_BLOCK.disabled, this._draggableDisabled);
  }
  _onDisableExtensionBlockInsertion() {
    this._extensionBlockInsertionDisabled = !this._extensionBlockInsertionDisabled;
    blockInstance.api.setViewOnly(this._extensionBlockInsertionDisabled);
  }
  _onBlockTypeChange(type) {
    const attr = UEAttr$1.DRAGGABLE_BLOCK.blockId;
    this.api.setUIEAttribute(DEFAULT_PREVIEW, attr, type);
    this.api.setUIEAttribute(CUSTOM_PREVIEW, attr, type);
  }
}
class StructureExtension3 extends Block$1 {
  getId() {
    return STRUCTURE_ID;
  }
  getIcon() {
    return "plus";
  }
  getName() {
    return this.api.translate("Structure extension");
  }
  getDescription() {
    return this.api.translate("Structure extension description");
  }
  getTemplate() {
    const { STRUCTURE, EMPTY_CONTAINER } = BlockType;
    return `<${STRUCTURE}><${EMPTY_CONTAINER}></${EMPTY_CONTAINER}></${STRUCTURE}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.STRUCTURE;
  }
}
class ContainerExtension4 extends Block$1 {
  getId() {
    return CONTAINER_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Container extension");
  }
  getDescription() {
    return this.api.translate("Container extension description");
  }
  getTemplate() {
    const { EMPTY_CONTAINER } = BlockType;
    return `<${EMPTY_CONTAINER}></${EMPTY_CONTAINER}>`;
  }
  getBlockCompositionType() {
    return BlockCompositionType.CONTAINER;
  }
}
class BlockExtension2 extends Block$1 {
  getId() {
    blockInstance = this;
    return BLOCK_ID$3;
  }
  getIcon() {
    return "plane";
  }
  getName() {
    return this.api.translate("Block extension");
  }
  getDescription() {
    return this.api.translate("Block extension description");
  }
  getTemplate() {
    return "<td>Block extension</td>";
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
}
const draggableBlock = new ExtensionBuilder$1().addControl(DraggableBlockControl).withSettingsPanelRegistry(PanelRegistry$4).addBlock(StructureExtension3).addBlock(ContainerExtension4).addBlock(BlockExtension2).build();
const BLOCK_ID$2 = "dropdownProblemBlock";
const CONTROL_ID$5 = "dropdownProblemControl";
const ICON_ID = "dropdownProblemIcon";
const UE_ASYNC_SELECT = "asyncOptionsSelect";
const UE_ASYNC_STATUS_LABEL = "asyncStatusLabel";
const UE_CAPTION_SELECT = "captionSelect";
const UE_CAPTION_DEBUG_LABEL = "captionDebugLabel";
const UE_REPAINT_BUTTON = "repaintButton";
const MAX_ASYNC_SLOTS = 5;
function asyncSlotName(index) {
  return `asyncSlot${index}`;
}
const DEMO_ASYNC_OPTIONS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" }
];
const DEMO_CAPTION_OPTIONS = [
  { value: "a", label: "Option A" },
  { value: "banana", label: "Banana" },
  { value: "c", label: "Option C" }
];
const DEMO_CAPTION_INITIAL_VALUE = "banana";
const ASYNC_POPULATE_DELAY_MS = 1e3;
class DropdownProblemControl extends Control$1 {
  constructor() {
    super(...arguments);
    this.bananaVisible = true;
  }
  getId() {
    return CONTROL_ID$5;
  }
  getTemplate() {
    const asyncSlots = Array.from(
      { length: MAX_ASYNC_SLOTS },
      (_unused, index) => `<${UIElementType$1.SELECT_ITEM} name="${asyncSlotName(
        index
      )}" value="" text=""></${UIElementType$1.SELECT_ITEM}>`
    ).join("");
    const captionItems = DEMO_CAPTION_OPTIONS.map(
      ({ value, label }) => `<${UIElementType$1.SELECT_ITEM} value="${value}" text="${label}"></${UIElementType$1.SELECT_ITEM}>`
    ).join("");
    return `
      <div class="dropdown-async-section">
        <${UIElementType$1.LABEL} text="Async options — expected: Apple, Banana, Cherry"></${UIElementType$1.LABEL}>
        <${UIElementType$1.SELECTPICKER} name="${UE_ASYNC_SELECT}" searchable="true" placeholder="Waiting for options...">${asyncSlots}</${UIElementType$1.SELECTPICKER}>
        <${UIElementType$1.BUTTON} name="toggleBanana" caption="Toggle Banana visibility"></${UIElementType$1.BUTTON}>
        <${UIElementType$1.BUTTON} name="renameBanana" caption="Rename Banana and change value"></${UIElementType$1.BUTTON}>
        <${UIElementType$1.LABEL} name="${UE_ASYNC_STATUS_LABEL}" text="Loading options..."></${UIElementType$1.LABEL}>
      </div>
      <div class="dropdown-caption-section">
        <${UIElementType$1.LABEL} text="Repeated value — expected: caption stays visible"></${UIElementType$1.LABEL}>
        <${UIElementType$1.SELECTPICKER} name="${UE_CAPTION_SELECT}">${captionItems}</${UIElementType$1.SELECTPICKER}>
        <${UIElementType$1.BUTTON} name="${UE_REPAINT_BUTTON}"></${UIElementType$1.BUTTON}>
        <${UIElementType$1.LABEL} name="${UE_CAPTION_DEBUG_LABEL}" text=""></${UIElementType$1.LABEL}>
      </div>
    `;
  }
  onTemplateNodeUpdated(_node) {
    this.api.updateUIElementValue(
      UE_CAPTION_SELECT,
      DEMO_CAPTION_INITIAL_VALUE
    );
    this.updateDebugLabel("onTemplateNodeUpdated");
  }
  onRender() {
    this.api.setUIEAttribute(
      UE_REPAINT_BUTTON,
      "caption",
      "Re-apply same value"
    );
    this.bananaVisible = true;
    this.api.onValueChanged("toggleBanana", () => {
      this.bananaVisible = !this.bananaVisible;
      this.api.setVisibility(asyncSlotName(1), this.bananaVisible);
    });
    this.api.onValueChanged("renameBanana", () => {
      this.api.setUIEAttribute(asyncSlotName(1), "text", "Yellow banana");
      this.api.setUIEAttribute(asyncSlotName(1), "value", "banana-2");
      this.api.updateUIElementValue(UE_ASYNC_SELECT, "banana-2");
    });
    clearTimeout(this.populateTimer);
    this.populateTimer = setTimeout(() => this.populateAsyncOptions(), ASYNC_POPULATE_DELAY_MS);
    this.api.onValueChanged(UE_REPAINT_BUTTON, () => {
      this.api.updateUIElementValue(
        UE_CAPTION_SELECT,
        DEMO_CAPTION_INITIAL_VALUE
      );
      this.updateDebugLabel("after manual re-apply");
    });
  }
  onDestroy() {
    clearTimeout(this.populateTimer);
  }
  populateAsyncOptions() {
    DEMO_ASYNC_OPTIONS.forEach(({ value, label }, index) => {
      const name = asyncSlotName(index);
      this.api.setUIEAttribute(name, "text", label);
      this.api.setUIEAttribute(name, "value", value);
      this.api.setVisibility(name, true);
    });
    for (let index = DEMO_ASYNC_OPTIONS.length; index < MAX_ASYNC_SLOTS; index += 1) {
      this.api.setVisibility(asyncSlotName(index), false);
    }
    this.api.setUIEAttribute(
      UE_ASYNC_STATUS_LABEL,
      "text",
      `Loaded ${DEMO_ASYNC_OPTIONS.length} options (Apple/Banana/Cherry) via setUIEAttribute(). Does the dropdown above actually show them?`
    );
  }
  updateDebugLabel(context) {
    const underlyingValue = this.api.getValues()[UE_CAPTION_SELECT];
    this.api.setUIEAttribute(
      UE_CAPTION_DEBUG_LABEL,
      "text",
      `ControlApi.getValues() [${context}]: "${underlyingValue}". Does the dropdown above still show "Banana"?`
    );
  }
}
class DropdownProblemBlock extends Block$1 {
  getId() {
    return BLOCK_ID$2;
  }
  getName() {
    return "Dropdown problem (repro)";
  }
  getDescription() {
    return "Async select options and repeated-value caption demo — see settings panel";
  }
  getIcon() {
    return ICON_ID;
  }
  getBlockCompositionType() {
    return BlockCompositionType.BLOCK;
  }
  canBeSavedAsModule() {
    return false;
  }
  getUniqueBlockClassname() {
    return "dropdown-problem-block";
  }
  getTemplate() {
    return '<td class="dropdown-problem-block" align="left" style="padding:20px;border:1px dashed #999;text-align:center;font-family:sans-serif;">Dropdown problem repro — select this block, then open its settings panel.</td>';
  }
}
const ICON_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 12.5l3 3 5-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
class DropdownProblemIconsRegistry extends IconsRegistry {
  registerIconsSvg(iconsMap) {
    iconsMap[ICON_ID] = ICON_SVG;
  }
}
class DropdownProblemSettingsPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$2] = [
      new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$5])
    ];
  }
}
const extension$3 = new ExtensionBuilder$1().withIconsRegistry(DropdownProblemIconsRegistry).withSettingsPanelRegistry(DropdownProblemSettingsPanelRegistry).addControl(DropdownProblemControl).addBlock(DropdownProblemBlock).build();
class ExternalAiAssistant {
  externalAiAssistant;
  dataSelectCallback = () => {
  };
  cancelCallback = () => {
  };
  constructor() {
    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.innerHTML = '            <div id="externalAiAssistant" style="background-color: rgba(0,0,0,.5); overflow: hidden; position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif;">                <div style="margin: 10px;">                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 900px; margin: 0 auto;">                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">                        <div>                           <button class="close" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">                                <span aria-hidden="true">×</span>                            </button>                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">Update Text</h4>                        </div>                    </div>                    <div style="padding: 15px;">                        <div style="padding: 10px">                            <label style="display: inline-block; width: 100px" for="text">Text</label>                            <textarea style="width: 500px; height: 500px" id="text"></textarea>                        </div>                    </div>                    <div style="padding: 20px">                        <button class="okButton">OK</button>                    </div>                </div>            </div>';
    document.body.appendChild(div);
    this.externalAiAssistant = document.getElementById("externalAiAssistant");
    this.externalAiAssistant.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    document.querySelector(".okButton").addEventListener("click", () => this.onOkClick());
  }
  cancelAndClose() {
    this.close();
    this.cancelCallback();
  }
  onOkClick() {
    const text = this.externalAiAssistant.querySelector("#text").value;
    this.close();
    this.dataSelectCallback(text);
  }
  close() {
    this.externalAiAssistant.style.visibility = "hidden";
  }
  openAiAssistant({ value, onDataSelectCallback, onCancelCallback }) {
    this.externalAiAssistant.style.visibility = "visible";
    this.dataSelectCallback = onDataSelectCallback;
    this.cancelCallback = onCancelCallback;
    this.externalAiAssistant.querySelector("#text").value = value;
  }
}
const externalAiAssistant = new ExtensionBuilder$1().withExternalAiAssistant(ExternalAiAssistant).build();
class ExternalImagesLibraryExample {
  externalLibrary;
  imageSelectCallback = () => {
  };
  cancelCallback = () => {
  };
  constructor() {
    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.innerHTML = '            <div id="externalImagesLibrary" style="background-color: rgba(0,0,0,.5); overflow: hidden; position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif;">                <div style="margin: 10px;">                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 900px; margin: 0 auto;">                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">                        <div>                           <button class="close" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">                                <span>×</span>                            </button>                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">External Images Library</h4>                        </div>                    </div>                    <div style="padding: 15px;">                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://my.stripo.email/content/guids/CABINET_68e9de9122dfe101e465207065722d54/images/9091542014595406.png">                        </div>                          <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://my.stripo.email/content/guids/CABINET_68e9de9122dfe101e465207065722d54/images/95981542014634835.png">                        </div>                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://my.stripo.email/content/guids/CABINET_0397152026e82dd10a59009fd4c00284/images/53971542021195762.png">                        </div>                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://eippgcj.stripocdn.email/content/guids/CABINET_eaa40aeeff1425c8228013daffc3c5dd74204a1928b7c624a51034065f28be14/images/8b98c0debce34caaa1249d4b35d248c4.png">                        </div>                    </div>                </div>            </div>';
    document.body.appendChild(div);
    this.externalLibrary = document.getElementById("externalImagesLibrary");
    this.externalLibrary.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    this.externalLibrary.addEventListener("click", this.onImageClick.bind(this));
  }
  cancelAndClose() {
    this.close();
    this.cancelCallback();
  }
  onImageClick(e) {
    if (!e.target.matches("img")) {
      return;
    }
    const url = e.target.getAttribute("src");
    const exampleOfCallbackImageObject = {
      originalName: "9091542014595406.png",
      width: 600,
      height: 410,
      size: 169e3,
      url,
      altText: "text image alt",
      ...url.endsWith("/95981542014634835.png") ? {
        originalName: "Second library image.png",
        altText: "second image alt",
        labels: { License: "CC0" }
      } : {}
    };
    this.imageSelectCallback(exampleOfCallbackImageObject);
    this.close();
  }
  close() {
    this.externalLibrary.style.visibility = "hidden";
  }
  openImageLibrary(currentImageUrl, onImageSelectCallback, onCancelCallback) {
    this.externalLibrary.style.visibility = "visible";
    this.imageSelectCallback = onImageSelectCallback;
    this.cancelCallback = onCancelCallback;
  }
}
const externalImagesLibrary = new ExtensionBuilder$1().withExternalImageLibrary(ExternalImagesLibraryExample).build();
const ID$3 = "external-merge-tags-ui-element";
class MergeTagsTagRegistry extends UIElementTagRegistry {
  registerUiElements(uiElementsTagsMap) {
    uiElementsTagsMap[UIElementType$1.MERGETAGS] = ID$3;
  }
}
let ExternalMergeTagsLibrary$1 = class ExternalMergeTagsLibrary {
  externalLibrary;
  selectedMergetag = null;
  dataSelectCallback = () => {
  };
  constructor() {
    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.innerHTML = '             <div id="externalMergeTags" style="background-color: rgba(0,0,0,.5); overflow: hidden; position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif;">                <div style="margin: 10px;">                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 900px; margin: 0 auto;">                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">                        <div>                           <button class="close" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">                                <span aria-hidden="true">×</span>                            </button>                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">                              Your merge tags                               <span id="moduleLabel" style="display: none; background-color: #ff6b00; color: white; padding: 4px 12px; border-radius: 4px; font-size: 14px; font-weight: bold; margin-left: 10px;">MODULE</span>                            </h4>                        </div>                    </div>                    <div style="padding: 15px;">                        <div class="thumbnail" tag-value="*|FNAME|*" tag-label="John Doe" style="display: inline-block; width: 154px; height: 120px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            Merge Tag Name                        </div>                        <div class="thumbnail" tag-value="%%Phone%%" tag-label="User phone number" style="display: inline-block; width: 154px; height: 120px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            Merge Tag Phone                        </div>                        <div class="thumbnail" tag-value="Merge Tag 3" style="display: inline-block; width: 154px; height: 120px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            Merge Tag 3                        </div>                    </div>                </div>            </div>';
    document.body.appendChild(div);
    const style = document.createElement("style");
    style.innerHTML = "#externalMergeTags .thumbnail.selected {color: blue; box-shadow: 0 0 0 2px blue; }";
    document.head.appendChild(style);
    this.externalLibrary = document.getElementById("externalMergeTags");
    this.externalLibrary.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    this.externalLibrary.querySelectorAll(".thumbnail").forEach((thumbnail) => thumbnail.addEventListener("click", () => this.onElementClick(thumbnail)));
  }
  cancelAndClose() {
    this.close();
  }
  onElementClick(thumbnail) {
    const exampleOfMergeTagValue = thumbnail.getAttribute("tag-value");
    const exampleOfMergeTagLabel = thumbnail.getAttribute("tag-label");
    this.close();
    this.dataSelectCallback({
      value: exampleOfMergeTagValue,
      label: exampleOfMergeTagLabel
    });
  }
  close() {
    this.externalLibrary.style.visibility = "hidden";
  }
  renderMergeTags() {
    const selectedElement = this.externalLibrary.querySelector(".selected");
    selectedElement && selectedElement.classList.remove("selected");
    if (this.selectedMergetag) {
      this.externalLibrary.querySelector(`[tag-value="${this.selectedMergetag}"]`)?.classList.add("selected");
    }
    const moduleLabel = this.externalLibrary.querySelector("#moduleLabel");
    if (moduleLabel) {
      moduleLabel.style.display = this.isModuleNode ? "inline" : "none";
    }
    this.externalLibrary.style.visibility = "visible";
  }
  openMergeTagsLibrary(mergeTag, isModuleNode, onDataSelectCallback) {
    this.isModuleNode = isModuleNode;
    this.selectedMergetag = mergeTag;
    this.renderMergeTags();
    this.dataSelectCallback = onDataSelectCallback;
  }
};
class DemoMergeTagsUiElementExtension extends UIElement$1 {
  getId() {
    return ID$3;
  }
  onRender(container) {
    this.listener = this._onClick.bind(this);
    this.mergeTagsButton = container.querySelector("#mergeTagsButton");
    this.mergeTagsButton.addEventListener("click", this.listener);
  }
  onDestroy() {
    this.mergeTagsButton.removeEventListener("click", this.listener);
  }
  _onClick(_event) {
    this.openMergeTagLibrary();
  }
  openMergeTagLibrary() {
    if (!this.mergeTagsLibrary) {
      this.mergeTagsLibrary = new ExternalMergeTagsLibrary$1();
    }
    this.mergeTagsLibrary.openMergeTagsLibrary(this.selectedMergeTag?.value, this.isModuleNode, (data) => {
      this.api.triggerValueChange(data);
    });
  }
  onAttributeUpdated(name, value) {
    if (name === "blockNode") {
      this.isModuleNode = !!value.getClosestModuleId();
    }
    if (name === "mergeTag") {
      this.selectedMergeTag = value;
      this.selectedMergeTag && this.openMergeTagLibrary();
    }
  }
  getTemplate() {
    return `
            <div>
              <UE-BUTTON id="mergeTagsButton" class="btn btn-primary">${this.api.translate("Open merge tags")}</UE-BUTTON>
            </div>`;
  }
}
const externalMergetags = new ExtensionBuilder$1().addUiElement(DemoMergeTagsUiElementExtension).withLocalization({
  "en": {
    "Open merge tags": "Open merge tags"
  },
  "uk": {
    "Open merge tags": "Відкрити мерж теги"
  }
}).withUiElementTagRegistry(MergeTagsTagRegistry).build();
class ExternalMergeTagsLibrary2 {
  // Instance properties
  externalLibrary;
  modalContainer;
  styleElement;
  selectedMergetag = null;
  dataSelectCallback = () => {
  };
  activeCategory = "all";
  isModule = false;
  // UI Style configurations
  static STYLES = {
    // Modal overlay styles
    overlay: {
      backgroundColor: "rgba(0,0,0,.7)",
      position: "fixed",
      top: "0",
      right: "0",
      bottom: "0",
      left: "0",
      zIndex: "1050",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backdropFilter: "blur(4px)",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    },
    // Modal container styles
    modal: {
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      maxWidth: "900px",
      width: "90%",
      display: "flex",
      flexDirection: "column",
      position: "relative"
    },
    // Header styles
    header: {
      padding: "24px 32px",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#f9fafb",
      borderRadius: "12px 12px 0 0"
    },
    // Content container styles
    content: {
      padding: "32px",
      height: "315px",
      overflowY: "auto",
      overflowX: "hidden",
      boxSizing: "border-box"
    },
    // Grid styles
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: "16px"
    },
    // Button styles
    buttonActive: {
      padding: "6px 14px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#34c759",
      color: "white",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "background-color 0.2s"
    },
    buttonInactive: {
      padding: "6px 14px",
      borderRadius: "6px",
      border: "1px solid #e5e7eb",
      backgroundColor: "white",
      color: "#6b7280",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "all 0.2s"
    },
    // Footer styles
    footer: {
      padding: "16px 32px",
      borderTop: "1px solid #e5e7eb",
      backgroundColor: "#fef3c7",
      borderRadius: "0 0 12px 12px",
      textAlign: "center"
    }
  };
  // Sample merge tags data
  static MERGE_TAGS = [
    {
      category: "personal",
      value: "*|FNAME|*",
      label: "First Name",
      preview: "John",
      description: "Recipient's first name"
    },
    {
      category: "personal",
      value: "*|LNAME|*",
      label: "Last Name",
      preview: "Doe",
      description: "Recipient's last name"
    },
    {
      category: "personal",
      value: "*|EMAIL|*",
      label: "Email Address",
      preview: "john.doe@example.com",
      description: "Recipient's email address"
    },
    {
      category: "contact",
      value: "%%Phone%%",
      label: "Phone Number",
      preview: "+1 (555) 123-4567",
      description: "Recipient's phone number"
    },
    {
      category: "company",
      value: "{{company}}",
      label: "Company Name",
      preview: "Acme Corp",
      description: "Recipient's company"
    },
    {
      category: "date",
      value: "*|DATE|*",
      label: "Current Date",
      preview: (/* @__PURE__ */ new Date()).toLocaleDateString(),
      description: "Today's date"
    },
    {
      category: "custom",
      value: "*|CUSTOM_FIELD|*",
      label: "Custom Field",
      preview: "Custom Value",
      description: "Custom merge field"
    }
  ];
  constructor() {
    this.createModal();
    this.attachEventListeners();
    this.initializeFilters();
    this.addStyles();
  }
  /**
   * Creates the modal HTML structure and appends it to the document
   */
  createModal() {
    const modalHtml = this.generateModalHTML();
    this.modalContainer = document.createElement("div");
    this.modalContainer.innerHTML = modalHtml;
    document.body.appendChild(this.modalContainer);
    this.externalLibrary = document.getElementById("externalMergeTags");
    this.externalLibrary.style.display = "none";
  }
  /**
   * Adds custom styles for selected state
   */
  addStyles() {
    this.styleElement = document.createElement("style");
    this.styleElement.innerHTML = `
      #externalMergeTags .tag-card.selected {
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
    `;
    document.head.appendChild(this.styleElement);
  }
  /**
   * Generates the complete modal HTML structure
   * @returns {string} HTML string for the modal
   */
  generateModalHTML() {
    return `
      <div id="externalMergeTags" style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.overlay)}">
        <div style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.modal)}">
          ${this.generateHeaderHTML()}
          ${this.generateContentHTML()}
          ${this.generateFooterHTML()}
        </div>
      </div>
    `;
  }
  /**
   * Generates the header section HTML
   * @returns {string} HTML string for the header
   */
  generateHeaderHTML() {
    return `
      <div style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.header)}">
        <div style="display: flex; align-items: center; gap: 12px;">
          <h2 style="margin: 0; font-size: 24px; font-weight: 600; color: #111827; letter-spacing: -0.025em;">
            Merge Tags
          </h2>
          <span class="module-badge" style="display: none; background-color: #3b82f6; color: white; padding: 4px 12px; border-radius: 6px; font-size: 14px; font-weight: 600; letter-spacing: 0.025em;">
            Module
          </span>
          <div class="filter-buttons" style="display: flex; gap: 8px; margin-left: 24px;">
            ${this.generateFilterButtons()}
          </div>
        </div>
        ${this.generateCloseButton()}
      </div>
    `;
  }
  /**
   * Generates filter button HTML
   * @returns {string} HTML string for filter buttons
   */
  generateFilterButtons() {
    const categories = [
      { id: "all", label: "All", active: true },
      { id: "personal", label: "Personal", active: false },
      { id: "contact", label: "Contact", active: false },
      { id: "company", label: "Company", active: false },
      { id: "date", label: "Date/Time", active: false },
      { id: "custom", label: "Custom", active: false }
    ];
    return categories.map((cat) => `
      <button 
        data-category="${cat.id}" 
        style="${this.styleObjToString(cat.active ? ExternalMergeTagsLibrary2.STYLES.buttonActive : ExternalMergeTagsLibrary2.STYLES.buttonInactive)}">
        ${cat.label}
      </button>
    `).join("");
  }
  /**
   * Generates close button HTML
   * @returns {string} HTML string for close button
   */
  generateCloseButton() {
    return `
      <button class="close" type="button" 
        style="cursor: pointer; background: transparent; border: none; font-size: 24px; 
               color: #6b7280; width: 40px; height: 40px; display: flex; align-items: center; 
               justify-content: center; border-radius: 8px; transition: all 0.2s;"
        onmouseover="this.style.backgroundColor='#f3f4f6'; this.style.color='#111827';"
        onmouseout="this.style.backgroundColor='transparent'; this.style.color='#6b7280';">
        <span style="line-height: 1;">×</span>
      </button>
    `;
  }
  /**
   * Generates the content section HTML with merge tags grid
   * @returns {string} HTML string for content section
   */
  generateContentHTML() {
    return `
      <div style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.content)}">
        <div class="tags-grid" style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.grid)}">
          ${this.generateMergeTagCards()}
        </div>
      </div>
    `;
  }
  /**
   * Generates the footer section HTML with disclaimer
   * @returns {string} HTML string for the footer
   */
  generateFooterHTML() {
    return `
      <div style="${this.styleObjToString(ExternalMergeTagsLibrary2.STYLES.footer)}">
        <p style="margin: 0; font-size: 13px; color: #92400e; font-weight: 500;">
          <span style="font-weight: 700; color: #d97706;">⚠️ Notice:</span> This popup window is not part of the plugin. It is intended solely for demonstration purposes and can be implemented independently in any desired way.
        </p>
      </div>
    `;
  }
  /**
   * Generates merge tag card HTML
   * @returns {string} HTML string for all merge tag cards
   */
  generateMergeTagCards() {
    return ExternalMergeTagsLibrary2.MERGE_TAGS.map((tag) => `
      <div class="tag-card" 
           data-category="${tag.category}"
           data-value="${tag.value}"
           data-label="${tag.label}"
           style="cursor: pointer; border: 2px solid #e5e7eb; border-radius: 8px; 
                  padding: 16px; background-color: #ffffff; transition: all 0.2s;
                  display: flex; flex-direction: column; gap: 8px;"
           onmouseover="if(!this.classList.contains('selected')) { 
                         this.style.borderColor='#d1d5db'; 
                         this.style.transform='translateY(-2px)'; 
                         this.style.boxShadow='0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'; 
                       }"
           onmouseout="if(!this.classList.contains('selected')) { 
                        this.style.borderColor='#e5e7eb'; 
                        this.style.transform='translateY(0)'; 
                        this.style.boxShadow='none'; 
                      }">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #111827;">
            ${tag.label}
          </h3>
          <span style="font-family: 'Monaco', 'Consolas', monospace; font-size: 12px; 
                       background-color: #f3f4f6; padding: 2px 6px; border-radius: 4px; 
                       color: #6b7280;">
            ${tag.value}
          </span>
        </div>
        <p style="margin: 0; font-size: 14px; color: #6b7280;">
          ${tag.description}
        </p>
        <div style="background-color: #f9fafb; padding: 8px; border-radius: 4px; 
                    margin-top: 4px;">
          <span style="font-size: 12px; color: #9ca3af;">Preview: </span>
          <span style="font-size: 12px; color: #4b5563; font-weight: 500;">
            ${tag.preview}
          </span>
        </div>
      </div>
    `).join("");
  }
  /**
   * Converts style object to inline style string
   * @param {Object} styleObj - Style object
   * @returns {string} Inline style string
   */
  styleObjToString(styleObj) {
    return Object.entries(styleObj).map(([key, value]) => {
      const kebabKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `${kebabKey}: ${value}`;
    }).join("; ");
  }
  /**
   * Attaches event listeners to modal elements
   */
  attachEventListeners() {
    this.externalLibrary.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    this.externalLibrary.addEventListener("click", this.onTagClick.bind(this));
  }
  /**
   * Initializes filter button functionality
   */
  initializeFilters() {
    const filterButtons = this.externalLibrary.querySelectorAll(".filter-buttons button");
    filterButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const category = e.target.getAttribute("data-category");
        this.filterTags(category);
        this.updateActiveButton(e.target);
      });
    });
  }
  /**
   * Filters tags based on selected category
   * @param {string} category - Category to filter by
   */
  filterTags(category) {
    this.activeCategory = category;
    const tagCards = this.externalLibrary.querySelectorAll(".tag-card");
    tagCards.forEach((card) => {
      const shouldShow = category === "all" || card.getAttribute("data-category") === category;
      card.style.display = shouldShow ? "flex" : "none";
    });
  }
  /**
   * Updates the visual state of filter buttons
   * @param {HTMLElement} activeButton - The button that was clicked
   */
  updateActiveButton(activeButton) {
    const buttons = this.externalLibrary.querySelectorAll(".filter-buttons button");
    buttons.forEach((button) => {
      const isActive = button === activeButton;
      const styles = isActive ? ExternalMergeTagsLibrary2.STYLES.buttonActive : ExternalMergeTagsLibrary2.STYLES.buttonInactive;
      Object.assign(button.style, styles);
    });
  }
  /**
   * Handles click events on tag cards
   * @param {Event} e - Click event
   */
  onTagClick(e) {
    const tagCard = e.target.closest(".tag-card");
    if (!tagCard) {
      return;
    }
    const tagData = {
      value: tagCard.getAttribute("data-value"),
      label: tagCard.getAttribute("data-label")
    };
    this.close();
    this.dataSelectCallback(tagData);
  }
  /**
   * Updates selected state of tag cards
   */
  updateSelectedTag() {
    const selectedElement = this.externalLibrary.querySelector(".tag-card.selected");
    if (selectedElement) {
      selectedElement.classList.remove("selected");
      selectedElement.style.borderColor = "#e5e7eb";
      selectedElement.style.transform = "translateY(0)";
      selectedElement.style.boxShadow = "none";
    }
    if (this.selectedMergetag) {
      const currentTag = this.externalLibrary.querySelector(`[data-value="${this.selectedMergetag}"]`);
      if (currentTag) {
        currentTag.classList.add("selected");
      }
    }
  }
  /**
   * Closes the modal and executes cancel callback
   */
  cancelAndClose() {
    this.close();
  }
  /**
   * Closes the modal by hiding it
   */
  close() {
    this.externalLibrary.style.display = "none";
  }
  /**
   * Opens the merge tags library modal
   * @param {string} mergeTag - Currently selected merge tag value (if any)
   * @param {boolean} isModule - Whether the tag is in a module context
   * @param {Function} onDataSelectCallback - Callback when tag is selected
   */
  openMergeTagsLibrary(mergeTag, isModule, onDataSelectCallback) {
    this.selectedMergetag = mergeTag;
    this.isModule = isModule;
    this.dataSelectCallback = onDataSelectCallback;
    const moduleBadge = this.externalLibrary.querySelector(".module-badge");
    if (moduleBadge) {
      moduleBadge.style.display = this.isModule ? "inline-block" : "none";
    }
    this.updateSelectedTag();
    this.externalLibrary.style.display = "flex";
    this.filterTags("all");
    const allButton = this.externalLibrary.querySelector('[data-category="all"]');
    if (allButton) {
      this.updateActiveButton(allButton);
    }
  }
  /**
   * Destroys the merge tags library by removing all DOM elements and cleaning up references
   */
  destroy() {
    if (this.modalContainer && this.modalContainer.parentNode) {
      this.modalContainer.parentNode.removeChild(this.modalContainer);
    }
    if (this.styleElement && this.styleElement.parentNode) {
      this.styleElement.parentNode.removeChild(this.styleElement);
    }
    this.externalLibrary = null;
    this.modalContainer = null;
    this.styleElement = null;
    this.selectedMergetag = null;
    this.dataSelectCallback = () => {
    };
    this.activeCategory = "all";
    this.isModule = false;
  }
}
const ID$2 = "external-merge-tags-popup-ui-element";
const CUSTOM_MERGE_TAG_ICON = `
  <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7.2 3.5H6.1c-1 0-1.6.7-1.6 1.7v2.1c0 1-.5 1.7-1.5 1.7 1 0 1.5.7 1.5 1.7v2.1c0 1 .6 1.7 1.6 1.7h1.1M12.8 3.5h1.1c1 0 1.6.7 1.6 1.7v2.1c0 1 .5 1.7 1.5 1.7-1 0-1.5.7-1.5 1.7v2.1c0 1-.6 1.7-1.6 1.7h-1.1"/>
    <path fill="currentColor" d="m10 5.3.7 2 2.1.1-1.7 1.3.6 2-1.7-1.2-1.7 1.2.6-2-1.7-1.3 2.1-.1.7-2Z"/>
  </svg>`;
class CustomMergeTagIconsRegistry extends IconsRegistry {
  registerIconsSvg(iconsMap) {
    iconsMap["merge-tag"] = CUSTOM_MERGE_TAG_ICON;
  }
}
let mergeTagsPopup;
class ExternalMergeTagsPopupLibrary extends ExternalMergeTagsLibrary2 {
  onClose = () => {
  };
  selectionInProgress = false;
  openMergeTagsLibrary(mergeTag, isModuleNode, onDataSelectCallback, onCloseCallback) {
    this.onClose = onCloseCallback;
    super.openMergeTagsLibrary(mergeTag, isModuleNode, onDataSelectCallback);
  }
  close() {
    super.close();
    if (!this.selectionInProgress) {
      this.onClose();
    }
  }
  onTagClick(event) {
    if (!event.target.closest(".tag-card")) {
      return;
    }
    this.selectionInProgress = true;
    super.onTagClick(event);
    this.selectionInProgress = false;
  }
}
function getMergeTagsPopup() {
  mergeTagsPopup ??= new ExternalMergeTagsPopupLibrary();
  return mergeTagsPopup;
}
class DemoExternalMergeTagsLibrary extends ExternalMergeTagsLibrary$2 {
  openMergeTagsLibrary(currentValue, onSelectCallback, onCancelCallback, _context) {
    getMergeTagsPopup().openMergeTagsLibrary(currentValue, false, (data) => {
      onSelectCallback(data.value);
    }, onCancelCallback);
  }
  destroy() {
    mergeTagsPopup?.destroy();
    mergeTagsPopup = void 0;
  }
}
class ExternalMergeTagsPopupRegistry extends UIElementTagRegistry {
  registerUiElements(uiElementsTagsMap) {
    uiElementsTagsMap[UIElementType$1.MERGETAGS] = ID$2;
  }
}
class ExternalMergeTagsPopupUiElement extends UIElement$1 {
  isModuleNode = false;
  getId() {
    return ID$2;
  }
  onRender(container) {
    this.listener = () => this.openMergeTagsPopup();
    this.mergeTagsButton = container.querySelector("#externalMergeTagsPopupButton");
    this.mergeTagsButton.addEventListener("click", this.listener);
  }
  onDestroy() {
    this.mergeTagsButton?.removeEventListener("click", this.listener);
    this.api.ignoreClickOutside(false);
    mergeTagsPopup?.cancelAndClose();
  }
  onAttributeUpdated(name, value) {
    if (name === "blockNode") {
      this.isModuleNode = Boolean(value.getClosestModuleId());
    }
    if (name === "mergeTag") {
      this.selectedMergeTag = value;
      if (value) {
        this.openMergeTagsPopup();
      }
    }
  }
  getTemplate() {
    return `
      <div>
        <UE-BUTTON id="externalMergeTagsPopupButton" class="btn btn-primary">
          ${this.api.translate("Open external merge tags")}
        </UE-BUTTON>
      </div>`;
  }
  openMergeTagsPopup() {
    this.api.ignoreClickOutside(true);
    getMergeTagsPopup().openMergeTagsLibrary(this.selectedMergeTag?.value, this.isModuleNode, (data) => {
      this.api.triggerValueChange(data);
      this.api.ignoreClickOutside(false);
    }, () => {
      this.api.ignoreClickOutside(false);
    });
  }
}
function createExternalMergeTagsPopupExtension(externalMergeTagsLibrary = DemoExternalMergeTagsLibrary) {
  const extensionBuilder2 = new ExtensionBuilder$1().addUiElement(ExternalMergeTagsPopupUiElement).withExternalMergeTagsLibrary(externalMergeTagsLibrary).withLocalization({
    en: {
      "Open external merge tags": "Open external merge tags"
    },
    uk: {
      "Open external merge tags": "Відкрити зовнішні мержтеги"
    }
  }).withUiElementTagRegistry(ExternalMergeTagsPopupRegistry);
  extensionBuilder2.withIconsRegistry(CustomMergeTagIconsRegistry);
  return extensionBuilder2.build();
}
const externalMergeTagsPopup = createExternalMergeTagsPopupExtension();
class InsertAtCursorExternalMergeTagsLibrary extends DemoExternalMergeTagsLibrary {
  openMergeTagsLibrary(currentValue, onSelectCallback, onCancelCallback, context) {
    super.openMergeTagsLibrary(currentValue, (value) => {
      onSelectCallback(value, true);
    }, onCancelCallback, context);
  }
}
const externalMergeTagsPopupInsertAtCursor = createExternalMergeTagsPopupExtension(InsertAtCursorExternalMergeTagsLibrary);
class ExternalSmartElementsLibrary {
  externalLibrary;
  dataSelectCallback = () => {
  };
  cancelCallback = () => {
  };
  constructor() {
    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.innerHTML = '            <div id="externalSmartElementsLibrary" style="background-color: rgba(0,0,0,.5); overflow: hidden; position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif;">                <div style="margin: 10px;">                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 900px; margin: 0 auto;">                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">                        <div>                           <button class="close" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">                                <span>×</span>                            </button>                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">External Smart-elements Library</h4>                        </div>                    </div>                    <div style="padding: 15px;">                        <div style="display:inline-block; width: 154px; height: 190px; cursor: pointer; margin-right: 10px" class="thumbnail">                            <img style="height: 100px;" src="https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/89211627300127242.png">                            <h4>Product 1</h4>                            <p>Price: <span>1$</span></p>                        </div>                          <div style="display:inline-block; width: 154px; height: 190px; cursor: pointer; margin-right: 10px" class="thumbnail">                            <img style="height: 100px;" alt="Product 2" src="https://localfiles.stripocdn.email/content/guids/CABINET_aaba655ea1750215d7f8634c98324dd3/images/476a8650-10d7-11ed-84c9-c741af01c2be.png">                            <h4>Product 2</h4>                            <p>Price: <span>2$</span></p>                        </div>                        <div style="display:inline-block; width: 154px; height: 190px; cursor: pointer; margin-right: 10px" class="thumbnail">                            <img style="height: 100px;" alt="Product 3" src="https://localfiles.stripocdn.email/content/guids/CABINET_4cadb6ae00602dd6c9de933a7b396358e344a1541c288f2785cd19a41ebe0d35/images/nature.png">                            <h4>Product 3</h4>                            <p>Price: <span>3$</span></p>                        </div>                </div>            </div>';
    document.body.appendChild(div);
    this.externalLibrary = document.getElementById("externalSmartElementsLibrary");
    this.externalLibrary.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    document.querySelectorAll(".thumbnail").forEach((thumbnail) => thumbnail.addEventListener("click", () => this.onElementClick(thumbnail)));
  }
  cancelAndClose() {
    this.close();
    this.cancelCallback();
  }
  onElementClick(e) {
    const exampleOfSmartElementObject = {
      p_title: e.querySelector("h4").innerText,
      p_name: e.querySelector("h4").innerText,
      p_price: e.querySelector("span").innerText,
      p_image: e.querySelector("img").getAttribute("src")
    };
    this.close();
    this.dataSelectCallback(exampleOfSmartElementObject);
  }
  close() {
    this.externalLibrary.style.visibility = "hidden";
  }
  openSmartElementsLibrary(onDataSelectCallback, onCancelCallback) {
    this.externalLibrary.style.visibility = "visible";
    this.dataSelectCallback = onDataSelectCallback;
    this.cancelCallback = onCancelCallback;
  }
}
const externalSmartElementsLibrary = new ExtensionBuilder$1().withExternalSmartElementsLibrary(ExternalSmartElementsLibrary).build();
class ExternalVideoLibrary {
  externalLibrary;
  videoSelectCallback = () => {
  };
  cancelCallback = () => {
  };
  constructor() {
    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.innerHTML = '            <div id="externalVideoLibrary" style="background-color: rgba(0,0,0,.5); overflow: hidden; position: fixed; top: 0; right: 0;  bottom: 0; left: 0; z-index: 1050; font-family: sans-serif; ">                <div style="margin: 10px;">                <div style="background-color: #f6f6f6; border-radius: 17px 17px 30px 30px; max-width: 900px; margin: 0 auto;">                    <div style="padding: 15px; border-bottom: 1px solid #e5e5e5;">                        <div>                           <button class="close" type="button" style="cursor: pointer; background: transparent; border: 0; float: right; font-size: 21px; font-weight: bold; opacity: .2;">                                <span>×</span>                            </button>                            <h4 style="margin: 0; font-size: 18px; color: rgb(85, 85, 85);">External Videos Library</h4>                        </div>                    </div>                    <div style="padding: 15px;">                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://psyrh.stripocdn.email/content/guids/videoImgGuid/images/23121555584914821.png"                                 title="Create Easy & Quick Event Reminder Using Template for Food Industry"                                 urlVideo="https://www.youtube.com/watch?v=rNmAdmOMp0Y"                                 hasButton="true"                            />                        </div>                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://psyrh.stripocdn.email/content/guids/videoImgGuid/images/1641555585106902.png"                                 title="How to Get Email Mobile & Browser Preview with Stripo"                                 urlVideo="https://www.youtube.com/watch?v=R4NXtC3h598"                                 hasButton="true"                            />                        </div>                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://psyrh.stripocdn.email/content/guids/videoImgGuid/images/1881555585513981"                                 title="Stripo.email editor"                                 urlVideo="https://www.youtube.com/watch?v=ryqOEPk51Lg"                            />                        </div>                        <div class="thumbnail" style="display: inline-block; width: 154px; cursor: pointer; padding: 4px; background-color: #ffffff; border: 1px solid #b80000; border-radius: 10px; margin-right: 10px">                            <img style="height: 100px; margin-left: auto; margin-right: auto; max-width: 100%; display: block; vertical-align: middle;"                                 src="https://psyrh.stripocdn.email/content/guids/videoImgGuid/images/24481555585355917"                                 title="How to Add Menu in Email with Stripo"                                 urlVideo="https://www.youtube.com/watch?v=XPFWthaa35Q"                            />                        </div>                    </div>                </div>            </div>';
    document.body.appendChild(div);
    this.externalLibrary = document.getElementById("externalVideoLibrary");
    this.externalLibrary.querySelector(".close").addEventListener("click", this.cancelAndClose.bind(this));
    this.externalLibrary.addEventListener("click", this.onSelectImage.bind(this));
  }
  onSelectImage(e) {
    if (!e.target.matches("img")) {
      return;
    }
    const image = e.target;
    const urlImage = image.getAttribute("src");
    const urlVideo = image.getAttribute("urlVideo");
    const hasCustomButton = image.getAttribute("hasButton");
    const originalName = image.getAttribute("title");
    const exampleOfCallbackVideoObject = {
      originalVideoName: originalName,
      originalImageName: originalName,
      urlImage,
      urlVideo,
      hasCustomButton,
      altText: originalName ? "text video alt" : ""
    };
    this.videoSelectCallback(exampleOfCallbackVideoObject);
    this.close();
  }
  close() {
    this.externalLibrary.style.visibility = "hidden";
  }
  cancelAndClose() {
    this.close();
    this.cancelCallback();
  }
  openExternalVideosLibraryDialog(currentImageUrl, onVideoSelectCallback, onCancelCallback) {
    this.externalLibrary.style.visibility = "visible";
    this.videoSelectCallback = onVideoSelectCallback;
    this.cancelCallback = onCancelCallback;
  }
}
const externalVideosLibrary = new ExtensionBuilder$1().withExternalVideosLibrary(ExternalVideoLibrary).build();
const icon = '<?xml version="1.0" encoding="UTF-8"?>\n<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 353.94 273.09">\n  <defs>\n  </defs>\n  <path class="cls-1" d="m351.53,138.89c4.05-41.3,4.73-112.53-12.81-106.27-7.33,2.6-16.74,22.73-23.95,40.93-16.88-27.82-46.55-40.48-88.55-45.21C221.82,8.87,209.79,0,177.03,0h0c-32.76,0-44.79,8.87-49.19,28.31-.4.05-.8.09-1.19.14-.82.09-1.62.19-2.41.28-40.34,4.99-68.77,17.65-85.11,44.7-7.21-18.17-16.62-38.21-23.93-40.83C-2.34,26.34-1.68,97.56,2.39,138.87.84,143.71,0,148.84,0,154.13,0,173.89,11.5,191.26,28.68,200.98c9.08,31.75,28.21,50.32,56.99,60.64h.02c3.23,1.15,6.58,2.2,10.04,3.16.19.05.37.09.56.16,3.32.89,6.74,1.71,10.3,2.46.19.05.35.07.54.12h-.05c19.88,4.05,43.17,5.57,69.89,5.57,81.62,0,131.65-14.02,148.28-72.09,17.19-9.69,28.68-27.09,28.68-46.85,0-5.29-.84-10.42-2.39-15.27h-.02Zm-73.78,54.97c-3.39,8.5-8.08,14.61-14.73,19.29-15.01,10.54-42.33,15.43-86.02,15.43s-71.01-4.92-86.02-15.43c-6.65-4.66-11.33-10.79-14.73-19.29-4.35-10.91-6.56-25.83-6.56-44.32s2.06-32.17,6.06-42.94c.16-.47.33-.96.49-1.38,3.25-8.15,7.7-14.09,13.93-18.68.26-.19.52-.42.8-.61,10.86-7.61,28.21-12.29,53.5-14.28,9.67-.77,20.44-1.15,32.52-1.15s22.78.4,32.4,1.15c25.33,1.99,42.73,6.65,53.59,14.28.14.09.26.21.4.3,6.44,4.64,11,10.68,14.33,18.99.26.63.47,1.33.73,2.01,3.86,10.7,5.85,24.91,5.85,42.33,0,18.52-2.2,33.43-6.56,44.32v-.02Z"/>\n  <circle class="cls-1" cx="125.28" cy="149.54" r="25.99" transform="translate(-69.05 132.39) rotate(-45)"/>\n  <path class="cls-1" d="m238.84,133.62h-26.69c-8.78,0-15.92,7.12-15.92,15.92s7.12,15.92,15.92,15.92h26.69c8.78,0,15.92-7.12,15.92-15.92s-7.12-15.92-15.92-15.92Z"/>\n</svg>';
const MESSAGE_NAME = "ui-message";
const RADIO_BUTTON_NAME = "ui-radio-buttons";
const CONTROL_ID$4 = "ui-message-control";
const IMG_URL = "https://localfiles.stripocdn.email/content/assets/img/social-icons/logo-colored/instagram-logo-colored.png";
const RadioIcon = {
  DANGER: "cross-circle",
  SUCCESS: "check-circle",
  WARNING: "warning",
  INFO: "info",
  CUSTOM_WITH_URL: IMG_URL,
  CUSTOM_WITH_ICON_REGISTRY: "robot"
};
const MessageValue = {
  DANGER: "error",
  SUCCESS: "success",
  WARNING: "warn",
  INFO: "info",
  CUSTOM_WITH_URL: "custom with provide url",
  CUSTOM_WITH_ICON_REGISTRY: "custom with registry icon"
};
const MESSAGE_ICON = {
  [MessageValue.DANGER]: "cross-circle",
  [MessageValue.SUCCESS]: "check-circle",
  [MessageValue.WARNING]: "warning",
  [MessageValue.INFO]: "info",
  [MessageValue.CUSTOM_WITH_URL]: IMG_URL,
  [MessageValue.CUSTOM_WITH_ICON_REGISTRY]: "robot"
};
class ClassicBlockIcons2 extends IconsRegistry {
  registerIconsSvg(iconsMap) {
    iconsMap["robot"] = icon;
  }
}
let PanelRegistry$3 = class PanelRegistry51 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$4])];
  }
};
class UiMessageControl extends Control$1 {
  getId() {
    return CONTROL_ID$4;
  }
  getTemplate() {
    return `
            <div class="container">
              ${this.#getMessage()}
              ${this.#getRadioButtons()}
            </div>
    `;
  }
  #getMessage() {
    const { MESSAGE } = UIElementType$1;
    const { MESSAGE: MESSAGE_ATTR } = UEAttr$1;
    return `
            ${this.#getLabel("Message example:")}
            <${MESSAGE} class="e2e-message-element" ${MESSAGE_ATTR.name}="${MESSAGE_NAME}"></${MESSAGE}>
    `;
  }
  #getLabel(text, name = `${Math.random()}`) {
    const tag = UIElementType$1.LABEL;
    const attr = UEAttr$1.LABEL;
    return `<${tag} ${attr.text}="${text}" ${attr.name}="${name}"></${tag}>`;
  }
  #getRadioButtons() {
    const { RADIO_BUTTONS } = UIElementType$1;
    const { RADIO_ITEM: RADIO_ITEM_ATTR } = UEAttr$1;
    return `
            ${this.#getLabel("Select Message type:")}
            <${RADIO_BUTTONS} class="e2e-change-message-type" ${RADIO_ITEM_ATTR.name}="${RADIO_BUTTON_NAME}">
                ${Object.keys(MessageValue).map((key) => this.#getRadioButton(MessageValue[key], RadioIcon[key])).join("")}
            </${RADIO_BUTTONS}>
    `;
  }
  #getRadioButton(value, icon2) {
    const tag = UIElementType$1.RADIO_ITEM;
    const attr = UEAttr$1.RADIO_ITEM;
    return `<${tag} ${attr.hint}="${value.substr(0, 1).toUpperCase()}${value.substr(1)}" ${attr.icon}="${icon2}" ${attr.value}="${value}"></${tag}>`;
  }
  #setFormAndUIValues() {
    this.api.setUIEAttribute(MESSAGE_NAME, UEAttr$1.MESSAGE.type, MessageValue.INFO);
    this.api.setUIEAttribute(MESSAGE_NAME, UEAttr$1.MESSAGE.icon, MESSAGE_ICON[MessageValue.INFO]);
    this.api.updateValues({
      [MESSAGE_NAME]: `Message type: ${MessageValue.INFO}`,
      [RADIO_BUTTON_NAME]: MessageValue.INFO
    });
  }
  #watchers() {
    this.api.onValueChanged(RADIO_BUTTON_NAME, (newValue) => {
      if (newValue.startsWith("custom")) {
        this.api.setUIEAttribute(MESSAGE_NAME, UEAttr$1.MESSAGE.type, MessageValue.INFO);
      } else {
        this.api.setUIEAttribute(MESSAGE_NAME, UEAttr$1.MESSAGE.type, newValue);
      }
      this.api.setUIEAttribute(MESSAGE_NAME, UEAttr$1.MESSAGE.icon, MESSAGE_ICON[newValue]);
      this.api.updateValues({
        [MESSAGE_NAME]: `Message type: ${newValue}`
      });
    });
  }
  onRender() {
    this.#setFormAndUIValues();
    this.#watchers();
  }
}
const extensionUIMessageElement = new ExtensionBuilder$1().addControl(UiMessageControl).withSettingsPanelRegistry(PanelRegistry$3).withIconsRegistry(ClassicBlockIcons2).build();
const UI_SELECT_TAG_ID = "ui-select-tag";
let PanelRegistry$2 = class PanelRegistry52 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.STRUCTURE][0] = new SettingsPanelTab$1(
      SettingsTab.SETTINGS,
      [
        UI_SELECT_TAG_ID
      ]
    );
  }
};
class UiMultipleSelectControl extends Control$1 {
  #node;
  getId() {
    return UI_SELECT_TAG_ID;
  }
  getTemplate() {
    const { MULTIPLE_SELECT } = UIElementType$1;
    return `<div class="container e2e-select-multiple-tags">
              <${MULTIPLE_SELECT} 
                  ${UEAttr$1.MULTIPLE_SELECT.name}="selectTags" 
                  ${UEAttr$1.MULTIPLE_SELECT.placeholder}="${this.api.translate("Enter tags: ")}"
              ></${MULTIPLE_SELECT}>
            </div>`;
  }
  onRender() {
    const modifier = this.api.getDocumentModifier();
    this.api.onValueChanged("selectTags", (newValue) => {
      modifier.modifyHtml(this.#node).setNodeConfig({
        tags: newValue
      }).apply(new ModificationDescription$1("Apply"));
    });
  }
  onTemplateNodeUpdated(_node) {
    this.#node = _node;
    this.api.updateValues({
      selectTags: this.#node.getNodeConfig()?.tags ?? []
    });
  }
}
const extensionMultipleSelect = new ExtensionBuilder$1().withSettingsPanelRegistry(PanelRegistry$2).addControl(UiMultipleSelectControl).build();
const BLOCK_ID$1 = "orderable-block";
const CONTROL_ID$3 = "orderable-control-demo";
const BLOCKS_ORDER = "blocks-order";
const BUTON_TEXT = "button-text";
const HEADER_TEXT = "header-text";
const SPACER_HEIGHT = "spacer-height";
const DISABLE_BUTTON = "disable-button";
let PanelRegistry$1 = class PanelRegistry53 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID$1] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$3])];
  }
};
class OrderableControl extends Control$1 {
  disabled = false;
  /**
   *
   * @type {ImmutableHtmlNode}
   */
  node = void 0;
  getId() {
    return CONTROL_ID$3;
  }
  _getLabel(text, name = `${Math.random()}`) {
    const tag = UIElementType$1.LABEL;
    const attr = UEAttr$1.LABEL;
    return `<${tag} ${attr.text}="${text}" ${attr.name}="${name}"></${tag}>`;
  }
  _getText(name, label) {
    const tag = UIElementType$1.TEXT;
    const attr = UEAttr$1.TEXT;
    return `
      ${this._getLabel(label)}
      <${tag} ${attr.name}="${name}" class="e2e-${name}"></${tag}>
    `;
  }
  _getCounter(name, label) {
    const tag = UIElementType$1.COUNTER;
    const attr = UEAttr$1.COUNTER;
    return `
      ${this._getLabel(label)}
      <${tag} ${attr.name}="${name}" ${attr.minValue}="1" ${attr.maxValue}="100" ${attr.step}="5"></${tag}>
    `;
  }
  _getDisableButton() {
    const tag = UIElementType$1.BUTTON;
    const attr = UEAttr$1.BUTTON;
    return `<${tag} ${attr.name}="${DISABLE_BUTTON}" ${attr.caption}="Disable" class="e2e-disable-button"></${tag}>`;
  }
  _getOrderable() {
    const { ORDERABLE, ORDERABLE_ITEM, ORDERABLE_ICON } = UIElementType$1;
    const attrs = UEAttr$1.ORDERABLE;
    return `
      <div class="container">
        <div class="small text-muted">Orderable input allows you to order other inputs.</div>
         ${this._getLabel("Block elements:")}
      </div>  
      <${ORDERABLE} ${attrs.name}="${BLOCKS_ORDER}" ${attrs.icon}="reorder" ${attrs.position}="${OrderableItemIconPosition.LEFT}">
            <${ORDERABLE_ITEM} ${UEAttr$1.DEFAULT.name}="button">
              <div class="container two-columns">
                ${this._getText(BUTON_TEXT, "Button text")}
              </div>
            </${ORDERABLE_ITEM}>
            <${ORDERABLE_ITEM} ${UEAttr$1.DEFAULT.name}="header">
                <div class="container">
                  ${this._getText(HEADER_TEXT, "Header text")}
                </div>
            </${ORDERABLE_ITEM}>
            <${ORDERABLE_ITEM} ${UEAttr$1.DEFAULT.name}="spacer">
              <div class="container two-columns">
                ${this._getCounter(SPACER_HEIGHT, "Spacer height")}
                <${ORDERABLE_ICON} ${UEAttr$1.ORDERABLE_ICON.icon}="reorder" 
                                   class="icon-button droppable-icon"
                                   style="color: red; position: absolute; top: -10px; margin: auto">                
                </${ORDERABLE_ICON}>
              </div>  
            </${ORDERABLE_ITEM}>
      </${ORDERABLE}>
      <div class="container ">
        ${this._getDisableButton()}
      </div>
    `;
  }
  getTemplate() {
    return `<div class="e2e-elements-container">${this._getOrderable()}</div>`;
  }
  onRender() {
    this._listenToFormUpdates();
  }
  _listenToFormUpdates() {
    this.api.onValueChanged(BLOCKS_ORDER, (newValue) => this._onOrderChange(newValue));
    this.api.onValueChanged(BUTON_TEXT, (newValue) => this._onButtonTextChange(newValue));
    this.api.onValueChanged(HEADER_TEXT, (newValue) => this._onHeaderTextChange(newValue));
    this.api.onValueChanged(SPACER_HEIGHT, (newValue) => this._onSpacerChange(newValue));
    this.api.onValueChanged(DISABLE_BUTTON, () => this._onDisableButtonClick());
  }
  _onOrderChange(newValue) {
    let newHtml = "";
    newValue.forEach((item) => {
      newHtml += `${this.node.querySelector(`#${item}`).getOuterHTML()}
`;
    });
    this.api.getDocumentModifier().modifyHtml(this.node).setInnerHtml(newHtml).apply(new ModificationDescription$1("Order change."));
  }
  _changeInnerText(node, text) {
    this.api.getDocumentModifier().modifyHtml(node).setInnerHtml(text).apply(new ModificationDescription$1("Inner text change."));
  }
  _onHeaderTextChange(newValue) {
    this._changeInnerText(this.node.querySelector("#header"), newValue);
  }
  _onButtonTextChange(newValue) {
    this._changeInnerText(this.node.querySelector("#button>span"), newValue);
  }
  _onSpacerChange(newValue) {
    this.api.getDocumentModifier().modifyHtml(this.node.querySelector("#spacer")).setStyle("height", `${newValue}px`).apply(new ModificationDescription$1("Height change."));
  }
  _onDisableButtonClick() {
    this.disabled = !this.disabled;
    this.api.setUIEAttribute(BLOCKS_ORDER, UEAttr$1.ORDERABLE.disabled, this.disabled);
  }
  _setFormValues() {
    const items = this.node.querySelectorAll(".orderable-item").map((item) => item.getAttribute("id"));
    const buttonText = this.node.querySelector("#button").getInnerText().trim();
    const headerText = this.node.querySelector("#header").getInnerText().trim();
    const spacerHeight = +this.node.querySelector("#spacer").getStyle("height").replace("px", "");
    this.api.updateValues({
      [BLOCKS_ORDER]: items,
      [BUTON_TEXT]: buttonText,
      [HEADER_TEXT]: headerText,
      [SPACER_HEIGHT]: spacerHeight
    });
  }
  onTemplateNodeUpdated(node) {
    this.node = node;
    this._setFormValues();
  }
}
class OrderableBlock extends Block$1 {
  getId() {
    return BLOCK_ID$1;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Orderable Block");
  }
  getDescription() {
    return this.api.translate("Orderable Block Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td style="display: flex; flex-direction: column; align-items: center;">
                <h1 class="orderable-item" id="header">Header</h1>
                <div class="orderable-item" id="spacer" style="width: 100%; height: 42px; background: lightgrey;"></div>
                <div class="orderable-item" id="button" style="padding: 20px;">
                    <span style="background: green; display: inline-block; padding: 20px; color:white;">Button</span>
                </div>
            </td>`;
  }
}
const orderable = new ExtensionBuilder$1().addControl(OrderableControl).withSettingsPanelRegistry(PanelRegistry$1).addBlock(OrderableBlock).build();
const POPUP_INPUT = UIElementType$1.POPUP_PANEL;
const ID$1 = "custom-popup-input";
const ORIGINAL_ID = "original-popup-input";
const CONTROL_ID$2 = "control-id";
class UITagRegistry extends UIElementTagRegistry {
  registerUiElements(uiElementsTagsMap) {
    uiElementsTagsMap[ORIGINAL_ID] = uiElementsTagsMap[POPUP_INPUT];
    uiElementsTagsMap[POPUP_INPUT] = ID$1;
  }
}
class CustomControl2 extends Control$1 {
  getId() {
    return CONTROL_ID$2;
  }
  getTemplate() {
    return '<div class="container e2e-custom-control">Custom control</div>';
  }
}
class CustomUIPopupInput extends UIElement$1 {
  getId() {
    return ID$1;
  }
  onRender(_container) {
  }
  getTemplate() {
    const { NESTED_CONTROL } = UIElementType$1;
    return `<${ORIGINAL_ID} id="originalInput">
              <${NESTED_CONTROL} ${UEAttr$1.NESTED_CONTROL.name}="nestedControlId"
                    ${UEAttr$1.NESTED_CONTROL.controlId}="${CONTROL_ID$2}"
                    container-index="3">
              </${NESTED_CONTROL}>
            </${ORIGINAL_ID}>`;
  }
}
const extensionUIPopupWithCustomControl = new ExtensionBuilder$1().addUiElement(CustomUIPopupInput).addControl(CustomControl2).withUiElementTagRegistry(UITagRegistry).build();
const BLOCK_ID = "repeatable-block";
const CONTROL_ID$1 = "repeatable-control-demo";
const ELEMENTS = "elements";
const ELEMENT_TEXT = "element-text";
const ELEMENT_HEIGHT = "element-height";
const ELEMENT_COLOUR = "element-colour";
const DELETE_ELEMENT = "delete-element";
const INSERT_ELEMENT = "insert-element";
const DISABLE_DELETE_BUTTONS = "disable-delete-buttons";
const REMOVE_DELETE_BUTTONS = "remove-delete-buttons";
function getElement(name, height, colour) {
  return `<div id="${name}" 
               class="element" 
               style="width: 100%; height: ${height}px; background: ${colour}; font-weight: bold;">
                   ${name}
          </div>`;
}
class PanelRegistry54 extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BLOCK_ID] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID$1])];
  }
}
class RepeatableControl extends Control$1 {
  /**
   *
   * @type {ImmutableHtmlNode}
   */
  _node = void 0;
  _deleteButtonsDisabled = false;
  _deleteButtonsRemoved = false;
  getId() {
    return CONTROL_ID$1;
  }
  _getLabel(text, name = `${Math.random()}`) {
    const tag = UIElementType$1.LABEL;
    const attr = UEAttr$1.LABEL;
    return `<${tag} ${attr.text}="${text}" ${attr.name}="${name}" style="margin-top: 5px;"></${tag}>`;
  }
  _getText(name, label) {
    const tag = UIElementType$1.TEXT;
    const attr = UEAttr$1.TEXT;
    return `
      ${this._getLabel(label)}
      <${tag} ${attr.name}="${name}" class="e2e-${name}"></${tag}>
    `;
  }
  _getCounter(name, label) {
    const tag = UIElementType$1.COUNTER;
    const attr = UEAttr$1.COUNTER;
    return `
      ${this._getLabel(label)}
      <${tag} ${attr.name}="${name}" ${attr.minValue}="1" ${attr.maxValue}="100" ${attr.step}="5" style="width: fit-content;" class="e2e-${name}"></${tag}>
    `;
  }
  _getColourPicker(name, label) {
    const tag = UIElementType$1.COLOR;
    const attr = UEAttr$1.COLOR;
    return `
      ${this._getLabel(label)}
      <${tag} ${attr.name}="${ELEMENT_COLOUR}" class="e2e-${name}"></${tag}>
    `;
  }
  _getButton(name, text) {
    const tag = UIElementType$1.BUTTON;
    const attr = UEAttr$1.BUTTON;
    return `<${tag} ${attr.name}="${name}" ${attr.caption}="${text}" style="margin-top: 5px;" class="e2e-${name}"></${tag}>`;
  }
  _getRepeatable() {
    const { REPEATABLE } = UIElementType$1;
    const attrs = UEAttr$1.REPEATABLE;
    return `
      <h4>Repeatable ui element allows you repeat other elements or their groups.</h4>
      <hr>
      ${this._getLabel("Block elements:")}
      <br>
      <${REPEATABLE} ${attrs.name}="${ELEMENTS}">
        ${this._getText(ELEMENT_TEXT, "Element text:")}
        ${this._getCounter(ELEMENT_HEIGHT, "Element height:")}
        ${this._getColourPicker(ELEMENT_COLOUR, "Element colour:")}
        ${this._getButton(DELETE_ELEMENT, "🗑")}
        <hr>
      </${REPEATABLE}>
    `;
  }
  getTemplate() {
    return `<div class="e2e-elements-container">
                ${this._getRepeatable()}
                ${this._getButton(INSERT_ELEMENT, "Insert new element")}<br>
                ${this._getButton(DISABLE_DELETE_BUTTONS, "Disable delete buttons")}
                ${this._getButton(REMOVE_DELETE_BUTTONS, "Remove delete buttons")}
            </div>`;
  }
  onRender() {
    this._listenToFormUpdates();
  }
  _listenToFormUpdates() {
    this.api.onValueChanged(`${ELEMENTS}.${ELEMENT_TEXT}`, this._onTextChange.bind(this));
    this.api.onValueChanged(`${ELEMENTS}.${ELEMENT_HEIGHT}`, this._onHeightChange.bind(this));
    this.api.onValueChanged(`${ELEMENTS}.${ELEMENT_COLOUR}`, this._onColourChange.bind(this));
    this.api.onValueChanged(`${ELEMENTS}.${DELETE_ELEMENT}`, this._onDeleteElement.bind(this));
    this.api.onValueChanged(INSERT_ELEMENT, this._insertElement.bind(this));
    this.api.onValueChanged(DISABLE_DELETE_BUTTONS, this._disableDeleteButtons.bind(this));
    this.api.onValueChanged(REMOVE_DELETE_BUTTONS, this._removeDeleteButtons.bind(this));
  }
  _getElements() {
    return this._node.querySelectorAll(".element");
  }
  _getElement(index) {
    return this._getElements()?.[index];
  }
  _getElementModifier(index) {
    return this.api.getDocumentModifier().modifyHtml(this._getElement(index));
  }
  _onTextChange(newValue, oldValue, index) {
    this._getElementModifier(index).setInnerHtml(newValue).apply(new ModificationDescription$1("Text change."));
  }
  _onHeightChange(newValue, oldValue, index) {
    this._getElementModifier(index).setStyle("height", `${newValue}px`).apply(new ModificationDescription$1("Height change."));
  }
  _onColourChange(newValue, oldValue, index) {
    this._getElementModifier(index).setStyle("background", `${newValue}`).apply(new ModificationDescription$1("Colour change."));
  }
  _getElementsLength() {
    return this._getElements()?.length || 0;
  }
  _onDeleteElement(newValue, oldValue, index) {
    this._getElementModifier(index).delete().apply(new ModificationDescription$1("Delete element."));
  }
  _insertElement() {
    const length = this._getElementsLength();
    const html = this._node.getInnerHTML();
    const newHtml = `${html}
${getElement(`Element ${length + 1}`, 20, "yellow")}
`;
    this.api.getDocumentModifier().modifyHtml(this._node).setInnerHtml(newHtml).apply(new ModificationDescription$1("Insert new element."));
  }
  _disableDeleteButtons() {
    this._deleteButtonsDisabled = !this._deleteButtonsDisabled;
    this.api.setUIEAttribute(`${ELEMENTS}.${DELETE_ELEMENT}`, UEAttr$1.BUTTON.disabled, this._deleteButtonsDisabled);
  }
  _removeDeleteButtons() {
    this._deleteButtonsRemoved = !this._deleteButtonsRemoved;
    this.api.setVisibility(`${ELEMENTS}.${DELETE_ELEMENT}`, !this._deleteButtonsRemoved);
  }
  _setFormValues() {
    const elements = this._node.querySelectorAll(".element").map((element) => {
      return {
        [ELEMENT_TEXT]: element.getInnerText().trim(),
        [ELEMENT_HEIGHT]: element.getStyle("height").replace("px", ""),
        [ELEMENT_COLOUR]: element.getStyle("background")
      };
    });
    this.api.updateValues({ [ELEMENTS]: elements });
  }
  onTemplateNodeUpdated(node) {
    this._node = node;
    this._setFormValues();
    this.api.setVisibility(`${ELEMENTS}[0].${DELETE_ELEMENT}`, this._getElementsLength() > 1);
  }
}
class RepeatableBlock extends Block$1 {
  getId() {
    return BLOCK_ID;
  }
  getIcon() {
    return "new-window";
  }
  getName() {
    return this.api.translate("Repeatable Block");
  }
  getDescription() {
    return this.api.translate("Repeatable Block Description");
  }
  isEnabled() {
    return true;
  }
  getTemplate() {
    return `<td style="display: flex; flex-direction: column; align-items: center;">
                ${getElement("Red", 42, "red")}
                ${getElement("Green", 42, "green")}
                ${getElement("Blue", 42, "blue")}
            </td>`;
  }
}
const repeatable = new ExtensionBuilder$1().addControl(RepeatableControl).withSettingsPanelRegistry(PanelRegistry54).addBlock(RepeatableBlock).build();
const CONTROL_ID = "rich-text-attrs";
const MARKUP_ELEMENT = "markupRichText";
const RUNTIME_ELEMENT = "runtimeRichText";
const APPLY_BUTTON = "applyAttributesButton";
const WITH_ICON = "withIcon";
const WITHOUT_ICON = "withoutIcon";
const HIDE_ICON_BUTTON = "hideIconButton";
const SHOW_ICON_BUTTON = "showIconButton";
class TestRichTextPanelRegistry extends SettingsPanelRegistry$1 {
  registerBlockControls(controls2) {
    controls2[BlockType.BLOCK_BUTTON] = [new SettingsPanelTab$1(SettingsTab.SETTINGS, [CONTROL_ID])];
  }
}
class TestRichTextControl extends Control$1 {
  getId() {
    return CONTROL_ID;
  }
  _getLabel(text, name) {
    const attr = UEAttr$1.LABEL;
    return `<${UIElementType$1.LABEL} ${attr.text}="${text}" ${attr.name}="${name}"></${UIElementType$1.LABEL}>`;
  }
  getTemplate() {
    const tag = UIElementType$1.RICH_TEXT;
    const attr = UEAttr$1.RICH_TEXT;
    const button = UIElementType$1.BUTTON;
    const buttonAttr = UEAttr$1.BUTTON;
    return `
      <div class="e2e-markup-rich-text container">

        <div class="e2e-icon-on">
          ${this._getLabel("Markup: has-merge-tag-icon is true", "withIconLabel")}
          <${tag} ${attr.name}="${WITH_ICON}" ${attr.placeholder}="Merge tags enabled" ${attr.hasMergeTagIcon}="true"></${tag}>
        </div>

        <div class="e2e-icon-off">
          ${this._getLabel("Markup: has-merge-tag-icon is false", "withoutIconLabel")}
          <${tag} ${attr.name}="${WITHOUT_ICON}" ${attr.placeholder}="Merge tags disabled" ${attr.hasMergeTagIcon}="false"></${tag}>
        </div>

        <div class="e2e-icon-hide">
          <${button} ${buttonAttr.name}="${HIDE_ICON_BUTTON}" ${buttonAttr.caption}="Hide icon in first field"></${button}>
        </div>
        <div class="e2e-icon-show">
          <${button} ${buttonAttr.name}="${SHOW_ICON_BUTTON}" ${buttonAttr.caption}="Show icon in second field"></${button}>
        </div>

        <div class="e2e-markup-attrs">
          <${tag} ${attr.name}="${MARKUP_ELEMENT}"
                  ${attr.placeholder}="Enter text..."
                  ${attr.hasMergeTagIcon}="false"
                  ${attr.maxLength}="10"
                  ${attr.singleLine}="false"></${tag}>
        </div>
      </div>
      <div class="e2e-runtime-rich-text container">
        <${tag} ${attr.name}="${RUNTIME_ELEMENT}"></${tag}>
      </div>
      <div class="e2e-rich-text-apply container">
        <${button} ${buttonAttr.name}="${APPLY_BUTTON}" ${buttonAttr.caption}="Apply attributes"></${button}>
      </div>
    `;
  }
  onRender() {
    this.api.onValueChanged(APPLY_BUTTON, () => this._applyRuntimeAttributes());
    this.api.onValueChanged(HIDE_ICON_BUTTON, () => {
      this.api.setUIEAttribute(WITH_ICON, UEAttr$1.RICH_TEXT.hasMergeTagIcon, "false");
    });
    this.api.onValueChanged(SHOW_ICON_BUTTON, () => {
      this.api.setUIEAttribute(WITHOUT_ICON, UEAttr$1.RICH_TEXT.hasMergeTagIcon, "true");
    });
  }
  _applyRuntimeAttributes() {
    const attr = UEAttr$1.RICH_TEXT;
    this.api.setUIEAttribute(RUNTIME_ELEMENT, attr.placeholder, "Runtime text...");
    this.api.setUIEAttribute(RUNTIME_ELEMENT, attr.hasMergeTagIcon, true);
    this.api.setUIEAttribute(RUNTIME_ELEMENT, attr.maxLength, 10);
    this.api.setUIEAttribute(RUNTIME_ELEMENT, attr.singleLine, false);
  }
}
const richTextAttrs = new ExtensionBuilder$1().addControl(TestRichTextControl).withSettingsPanelRegistry(TestRichTextPanelRegistry).build();
const ID = "text-override-ui-element";
class TestTagRegistry extends UIElementTagRegistry {
  registerUiElements(uiElementsTagsMap) {
    uiElementsTagsMap["original-text"] = uiElementsTagsMap[UIElementType$1.RICH_TEXT];
    uiElementsTagsMap[UIElementType$1.RICH_TEXT] = ID;
  }
}
class UiElementExtensionTextUiElementOverridden extends UIElement$1 {
  getId() {
    return ID;
  }
  onRender(container) {
    this.listener = this._onChange.bind(this);
    this.customTextInput = container.querySelector("#customText");
    this.customTextInput.addEventListener("change", this.listener);
    this.originalTextInput = container.querySelector("#originalText");
    this.originalTextInput.addEventListener("change", this.listener);
  }
  onDestroy() {
    this.customTextInput.removeEventListener("change", this.listener);
    this.originalTextInput.removeEventListener("change", this.listener);
  }
  _onChange(event) {
    this.api.triggerValueChange(`${event.target.id}_${event.target.value}`);
  }
  getValue() {
    return this.customTextInput.value;
  }
  setValue(value) {
    this.customTextInput.value = value;
    this.originalTextInput.value = value;
  }
  getTemplate() {
    return `
            <div>
                <original-text id="originalText"></original-text>
                <input id="customText"/>
            </div>`;
  }
}
const textUiElementOverridden = new ExtensionBuilder$1().addUiElement(UiElementExtensionTextUiElementOverridden).withUiElementTagRegistry(TestTagRegistry).build();
const STYLES = `
  ue-narrow-panel-area {
    width: max-content;
    max-width: 160px;
    min-width: 140px;
  }
`;
class UiElementExtensionWidePanel extends BlocksPanel$1 {
  getModulesPanelCollapsedHtml() {
    return `
      <div class="flat-white">
        <div class="button named-thumb">
          <ue-icon src="modules" class="icon-button"></ue-icon>
          <span>${this.api.translate("Modules")}</span>
        </div>
      </div>
    `;
  }
  getBlockItemHtml(block) {
    return `
      <div class="block-thumb named-thumb" ${block.disabled ? "disabled" : ""}>
        <ue-icon src="${block.iconSrc}" class="icon-button"></ue-icon>
        <span>${this.api.translate(block.title)}</span>
      </div>
    `;
  }
  isBlockHintVisible() {
    return true;
  }
  getHintDelay() {
    return 1e3;
  }
  isModulesPanelCollapsedHintVisible() {
    return true;
  }
}
const accountWidePanel = new ExtensionBuilder$1().withBlocksPanel(UiElementExtensionWidePanel).addStyles(STYLES).build();
var _BaseValidatedClass2 = class _BaseValidatedClass3 {
  /**
   * Validates that all required methods are properly implemented in the subclass.
   * @param requiredMethods - Array of method names that must be implemented
   * @param classRef - Reference to the class constructor for validation caching
   */
  constructor(requiredMethods, classRef) {
    if (classRef !== _BaseValidatedClass3) {
      if (!_BaseValidatedClass3.validatedClasses.has(classRef)) {
        this.validateImplementation(requiredMethods, classRef);
      }
      const errors = _BaseValidatedClass3.validationErrors.get(classRef);
      if (errors && errors.length > 0) {
        throw new Error(
          `${classRef.name} has validation errors:
${errors.map((e) => `  - ${e}`).join("\n")}`
        );
      }
    }
  }
  /**
   * Validates that all required methods are properly implemented in the subclass.
   * This validation runs only once per class type and results are cached.
   */
  validateImplementation(requiredMethods, classRef) {
    const errors = [];
    const className = classRef.name;
    const proto = Object.getPrototypeOf(this);
    requiredMethods.forEach((methodName) => {
      const method = this[methodName];
      if (typeof method !== "function") {
        errors.push(`Method ${methodName}() is not defined`);
        return;
      }
      if (proto[methodName] === classRef.prototype[methodName]) {
        errors.push(`Method ${methodName}() must be implemented (currently using base class error-throwing implementation)`);
      }
    });
    _BaseValidatedClass3.validatedClasses.add(classRef);
    if (errors.length > 0) {
      _BaseValidatedClass3.validationErrors.set(classRef, errors);
      console.error(`[${className} Validation] ${className} validation failed:`, errors);
    } else {
      if (typeof process !== "undefined" && process.env?.NODE_ENV === "development") {
        console.log(`[${className} Validation] ✅ ${className} validated successfully`);
      }
    }
  }
  /**
   * Lifecycle method for cleaning up resources (e.g., removing DOM artifacts from document.body).
   * Override this method in subclasses to implement custom cleanup logic.
   * Called when the editor is reinitialized or the extension is uninstalled.
   */
  destroy() {
  }
};
_BaseValidatedClass2.validatedClasses = /* @__PURE__ */ new Set();
_BaseValidatedClass2.validationErrors = /* @__PURE__ */ new Map();
var BaseValidatedClass = _BaseValidatedClass2;
var _Block2 = class _Block3 extends BaseValidatedClass {
  constructor() {
    super(_Block3.REQUIRED_METHODS, _Block3);
  }
  /**
   * Determines if the block should be available for use in the editor.
   * Override to provide custom logic based on editor state or configuration.
   * @returns True if the block is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Determines if the block can be saved as a reusable module by the user.
   * @returns True if the block can be saved as a module, false otherwise. Defaults to false.
   */
  canBeSavedAsModule() {
    return false;
  }
  /**
   * Specifies the context actions available for this block.
   * If not overridden, the editor might use a default set of actions.
   * Use IDs from {@link ContextActionType} or custom action IDs.
   * @returns An array of context action IDs, or undefined to use defaults (if any).
   */
  getContextActionsIds() {
    return void 0;
  }
  /**
   * Provides a custom renderer class for this block, allowing for specialized rendering logic.
   * @returns A constructor for a class extending {@link BlockRenderer}, or undefined to use the default renderer.
   */
  getCustomRenderer() {
    return void 0;
  }
  /**
   * Gets a unique CSS class name specifically for this block type.
   * Used for targeting styles.
   * @returns A unique CSS class name. Defaults to `esd-{blockId}`.
   */
  getUniqueBlockClassname() {
    return `esd-${this.getId()}`;
  }
  /**
   * Lifecycle hook called when the editor document is initialized.
   * Useful for performing initial setup or modifications on existing block instances in the template.
   */
  onDocumentInit() {
  }
  /**
   * Lifecycle hook called when an instance of this block is selected in the editor.
   * @param node - The immutable HTML node representing the selected block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onSelect(node) {
  }
  /**
   * Lifecycle hook called when an instance of this block is copied.
   * @param modifier - The HTML node modifier to apply changes to the copied block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onCopy(modifier) {
  }
  /**
   * Lifecycle hook called when an instance of this block is deleted.
   * @param node - The immutable HTML node representing the block instance being deleted.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDelete(node) {
  }
  /**
   * Lifecycle hook called after a new instance of this block is created and added to the document (e.g., via drag-and-drop).
   * @param node - The immutable HTML node representing the newly created block instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onCreated(node) {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   * @param node - The immutable HTML node representing current node instance
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onDocumentChanged(node) {
  }
  /**
   * @description Determines if block is atomic or composite.
   * {@link BlockCompositionType.BLOCK} - atomic block which can be inserted inside other container and cannot hold other objects
   * {@link BlockCompositionType.STRUCTURE} - composite block which can serve as a container for another atomic block
   * @returns The type of the block. Defaults to {@link BlockCompositionType.BLOCK}.
   */
  getBlockCompositionType() {
    return "BLOCK";
  }
  /**
   * @description Determines if block should be included in empty container quick insert actions list.
   * @returns True to show a quick-add icon for this block in empty containers, false otherwise. Defaults to false.
   */
  shouldDisplayQuickAddIcon() {
    return false;
  }
  /**
   * Determines if the block should be shown in the blocks panel.
   * Override to hide the block from the blocks panel while keeping it available elsewhere.
   * @returns True if the block should appear in the blocks panel. Defaults to true.
   */
  shouldDisplayInBlocksPanel() {
    return true;
  }
  /**
   * @description Determines if nested blocks selection allowed in extension of type {@link BlockCompositionType.STRUCTURE}
   */
  allowInnerBlocksSelection() {
    return true;
  }
  /**
   * @description Determines if nested blocks drag and drop allowed in extension of type {@link BlockCompositionType.STRUCTURE}
   */
  allowInnerBlocksDND() {
    return true;
  }
  /**
   * Determines whether standard image blocks nested anywhere inside this extension block
   * expose the on-canvas resize control.
   * @returns True to allow nested image resize. Defaults to true.
   */
  isNestedImageResizeEnabled() {
    return true;
  }
  allowInteractWithAMPWhenSelected() {
    return true;
  }
  /**
   * Gets the unique identifier for this block type.
   * This ID is used for registration and referencing the block.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the initial structure of this block.
   * This template will be used when the block is dragged into the editor.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Gets a CSS template string that contains the custom styles that apply to the block.
   * This CSS will be used when a block is dragged into the editor and removed when the last block is deleted.
   * @returns An CSS string.
   */
  getTemplateStyles() {
    return "";
  }
  /**
   * Gets the URL or path to the icon representing this block in the editor's block panel.
   * @returns A string representing the icon source (e.g., URL, data URI).
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the block shown to the user in the block panel.
   * Use `this.api.translate()` for localization.
   * @returns The localized block name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Retrieves the name of block in the block panel.
   * Can contain html markup
   * If not implemented by the subclass, getName() function will be used to display name in the block panel
   *
   * @return {string} The name of the block panel.
   */
  getSettingsPanelTitleHtml() {
    return "";
  }
  /**
   * Gets a short description of the block shown to the user, often as a tooltip in the block panel.
   * Use `this.api.translate()` for localization.
   * @returns The localized description string.
   */
  getDescription() {
    throw new Error("Method getDescription() must be implemented by the subclass");
  }
};
_Block2.REQUIRED_METHODS = ["getId", "getTemplate", "getIcon", "getName", "getDescription"];
var Block = _Block2;
var _BlockRenderer2 = class _BlockRenderer3 extends BaseValidatedClass {
  constructor() {
    super(_BlockRenderer3.REQUIRED_METHODS, _BlockRenderer3);
  }
  /**
   * @deprecated - use {@link getPreviewInnerHtml} instead
   */
  getPreviewHtml(_node) {
    return void 0;
  }
  /**
   * @description returns custom content to be displayed inside the {@link Block} root TD element
   */
  getPreviewInnerHtml(_node) {
    throw new Error("Method getPreviewInnerHtml() must be implemented by the subclass");
  }
};
_BlockRenderer2.REQUIRED_METHODS = ["getPreviewInnerHtml"];
var _ContextAction2 = class _ContextAction3 extends BaseValidatedClass {
  constructor() {
    super(_ContextAction3.REQUIRED_METHODS, _ContextAction3);
  }
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  getLabel() {
    throw new Error("Method getLabel() must be implemented by the subclass");
  }
  onClick(_node) {
    throw new Error("Method onClick() must be implemented by the subclass");
  }
};
_ContextAction2.REQUIRED_METHODS = ["getId", "getIcon", "getLabel", "onClick"];
var ESD_BLOCK_BUTTON = "esd-block-button";
var ESD_BLOCK_TEXT = "esd-block-text";
var ESD_BLOCK_IMAGE = "esd-block-image";
var ESD_BLOCK_STRUCTURE = "esd-structure";
var ESD_BLOCK_VIDEO = "esd-block-video";
var ESD_BLOCK_SOCIAL = "esd-block-social";
var ESD_BLOCK_BANNER = "esd-block-banner";
var ESD_BLOCK_TIMER = "esd-block-timer";
var ESD_BLOCK_MENU = "esd-block-menu";
var ESD_BLOCK_HTML = "esd-block-html";
var ESD_BLOCK_SPACER = "esd-block-spacer";
var ESD_BLOCK_CONTAINER = "esd-container-frame";
var ESD_BLOCK_STRIPE = "esd-stripe";
var ESD_BLOCK_FORM = "esd-amp-form";
var BlockSelector = ((BlockSelector2) => {
  BlockSelector2["BUTTON"] = `.${ESD_BLOCK_BUTTON}`;
  BlockSelector2["TEXT"] = `.${ESD_BLOCK_TEXT}`;
  BlockSelector2["IMAGE"] = `.${ESD_BLOCK_IMAGE}`;
  BlockSelector2["STRUCTURE"] = `.${ESD_BLOCK_STRUCTURE}`;
  BlockSelector2["VIDEO"] = `.${ESD_BLOCK_VIDEO}`;
  BlockSelector2["SOCIAL"] = `.${ESD_BLOCK_SOCIAL}`;
  BlockSelector2["BANNER"] = `.${ESD_BLOCK_BANNER}`;
  BlockSelector2["TIMER"] = `.${ESD_BLOCK_TIMER}`;
  BlockSelector2["MENU"] = `.${ESD_BLOCK_MENU}`;
  BlockSelector2["HTML"] = `.${ESD_BLOCK_HTML}`;
  BlockSelector2["SPACER"] = `.${ESD_BLOCK_SPACER}`;
  BlockSelector2["CONTAINER"] = `.${ESD_BLOCK_CONTAINER}`;
  BlockSelector2["STRIPE"] = `.${ESD_BLOCK_STRIPE}`;
  BlockSelector2["FORM"] = `.${ESD_BLOCK_FORM}`;
  return BlockSelector2;
})(BlockSelector || {});
var UIElementAttributes = {
  name: "name",
  disabled: "disabled"
};
var buttonAttributes2 = {
  ...UIElementAttributes,
  caption: "caption"
};
var labelAttributes = {
  text: "text"
};
var draggableBlockAttributes = {
  blockId: "block-id"
};
var ampFormServicePickerAttributes = {
  ...UIElementAttributes
};
var UEAttr = {
  DEFAULT: UIElementAttributes,
  BUTTON: buttonAttributes2,
  COLOR: UIElementAttributes,
  LABEL: labelAttributes,
  DRAGGABLE_BLOCK: draggableBlockAttributes,
  AMP_FORM_SERVICE_PICKER: ampFormServicePickerAttributes
};
var UIElementType = /* @__PURE__ */ ((UIElementType2) => {
  UIElementType2["BUTTON"] = "UE-BUTTON";
  UIElementType2["CHECKBOX"] = "UE-CHECKBOX";
  UIElementType2["CHECK_BUTTONS"] = "UE-CHECK-BUTTONS";
  UIElementType2["COLOR"] = "UE-COLOR";
  UIElementType2["COUNTER"] = "UE-COUNTER";
  UIElementType2["DATEPICKER"] = "UE-DATEPICKER";
  UIElementType2["LABEL"] = "UE-LABEL";
  UIElementType2["MESSAGE"] = "UE-MESSAGE";
  UIElementType2["RADIO_BUTTONS"] = "UE-RADIO-BUTTONS";
  UIElementType2["SELECTPICKER"] = "UE-SELECT";
  UIElementType2["SWITCHER"] = "UE-SWITCHER";
  UIElementType2["TEXT"] = "UE-TEXT";
  UIElementType2["RICH_TEXT"] = "UE-RICH-TEXT";
  UIElementType2["TEXTAREA"] = "UE-TEXTAREA";
  UIElementType2["CHECK_ITEM"] = "UE-CHECK-ITEM";
  UIElementType2["RADIO_ITEM"] = "UE-RADIO-ITEM";
  UIElementType2["SELECT_ITEM"] = "UE-SELECT-ITEM";
  UIElementType2["ICON"] = "UE-ICON";
  UIElementType2["MERGETAGS"] = "UE-MERGETAGS";
  UIElementType2["FONT_FAMILY_SELECT"] = "UE-FONT-FAMILY-SELECT";
  UIElementType2["NESTED_CONTROL"] = "UE-NESTED-CONTROL";
  UIElementType2["EXPANDABLE"] = "UE-EXPANDABLE";
  UIElementType2["EXPANDABLE_HEADER"] = "UE-EXPANDABLE_HEADER";
  UIElementType2["EXPANDABLE_CONTENT"] = "UE-EXPANDABLE_CONTENT";
  UIElementType2["ORDERABLE"] = "UE-ORDERABLE";
  UIElementType2["ORDERABLE_ITEM"] = "UE-ORDERABLE-ITEM";
  UIElementType2["ORDERABLE_ICON"] = "UE-ORDERABLE-ICON";
  UIElementType2["REPEATABLE"] = "UE-REPEATABLE";
  UIElementType2["DRAGGABLE_BLOCK"] = "UE-DRAGGABLE-BLOCK";
  UIElementType2["AMP_FORM_SERVICE_PICKER"] = "UE-AMP-FORM-SERVICE-PICKER";
  UIElementType2["MULTIPLE_SELECT"] = "UE-MULTIPLE_SELECT";
  UIElementType2["SCROLLABLE"] = "UE-SCROLLABLE-CONTAINER";
  UIElementType2["POPUP_PANEL"] = "UE-POPUP-PANEL";
  return UIElementType2;
})(UIElementType || {});
var _Control2 = class _Control3 extends BaseValidatedClass {
  constructor() {
    super(_Control3.REQUIRED_METHODS, _Control3);
  }
  /**
   * @description Allows to determine if control should be visible or hidden in control panel.
   * Called on every node modification.
   */
  isVisible(_node) {
    return true;
  }
  /**
   * Optional hook called when the control is initially rendered.
   * Use this for setup tasks like attaching event listeners to the control's template elements.
   */
  onRender() {
  }
  /**
   * Optional cleanup hook called when the control is being destroyed.
   * Use this to remove event listeners or perform other cleanup tasks.
   */
  onDestroy() {
  }
  /**
   * Gets the unique identifier for this UI control type.
   * This ID is used for registration and referencing.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the structure of this UI control,
   * typically containing one or more UI elements (e.g., `<UE-TEXT>`, `<UE-BUTTON>`).
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Hook called whenever the underlying template node associated with this control's context
   * (e.g., the selected block's  HTMLnode) is updated.
   * Implement this to react to changes in the block/structure and update the control's UI elements accordingly.
   * @param node - The updated immutable HTML node representing the control's context.
   */
  onTemplateNodeUpdated(_node) {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   * @param _node - The immutable HTML node representing current node instance
   */
  onDocumentChanged(_node) {
  }
  /**
   * Element Lock category of this control. Under `preventContentEdit` the editor disables (and rejects
   * patches from) controls categorised as `content`; under `preventStyleEdit` — the `style` ones.
   * Defaults to {@link ElementLockCategory.CONTENT}; override and return {@link ElementLockCategory.STYLE}
   * for controls that edit visual styling so they are governed by the style-lock instead.
   * @returns The Element Lock category governing this control.
   */
  getElementLockCategory() {
    return "content";
  }
};
_Control2.REQUIRED_METHODS = ["getId", "getTemplate"];
var Control = _Control2;
var _GeneralPanelTab2 = class _GeneralPanelTab3 extends BaseValidatedClass {
  constructor() {
    super(_GeneralPanelTab3.REQUIRED_METHODS, _GeneralPanelTab3);
  }
  /**
   * Gets the unique identifier for this tab.
   * This ID is used for registration.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the icon key representing this tab in the header.
   * @returns A string representing the icon key from the IconsRegistry
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the tab associated with the panel.
   * The index represents the position/order of the tab in the UI.
   *
   * @returns {number} The index of the tab.
   */
  getTabIndex() {
    throw new Error("Method getTabIndex() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the tab shown to the user in the header hint.
   * Use `this.api.translate()` for localization.
   * @returns The localized tab name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Determines if the tab should be available for use in the editor.
   * Override to provide custom logic based on the editor state or configuration.
   * @returns True if the tab is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Gets the HTML template string that defines the initial template of general tab.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   */
  onDocumentChanged() {
  }
  /**
   * Optional hook called when the general panel tab is initially rendered.
   * Use this for setup tasks like attaching event listeners to the panel's template elements.
   */
  onRender() {
  }
  /**
   * Optional cleanup hook called when the general panel tab is being destroyed.
   */
  onDestroy() {
  }
};
_GeneralPanelTab2.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
var _ModulesPanelTab2 = class _ModulesPanelTab3 extends BaseValidatedClass {
  constructor() {
    super(_ModulesPanelTab3.REQUIRED_METHODS, _ModulesPanelTab3);
  }
  /**
   * Gets the unique identifier for this tab.
   * This ID is used for registration.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the icon key representing this tab in the header.
   * @returns A string representing the icon key from the IconsRegistry
   */
  getIcon() {
    throw new Error("Method getIcon() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the tab associated with the panel.
   * The index represents the position/order of the tab in the UI.
   *
   * @returns {number} The index of the tab.
   */
  getTabIndex() {
    throw new Error("Method getTabIndex() must be implemented by the subclass");
  }
  /**
   * Gets the display name of the tab shown to the user in the header hint.
   * Use `this.api.translate()` for localization.
   * @returns The localized tab name string.
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * Determines if the tab should be available for use in the editor.
   * Override to provide custom logic based on the editor state or configuration.
   * @returns True if the tab is enabled, false otherwise. Defaults to true.
   */
  isEnabled() {
    return true;
  }
  /**
   * Gets the HTML template string that defines the initial structure of this tab.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
  /**
   * Optional hook called when the modules panel tab is initially rendered.
   * Use this for setup tasks like attaching event listeners to the panel's template elements.
   */
  onRender() {
  }
  /**
   * Lifecycle hook called when any part of the document template has changed.
   * This can be frequent; use cautiously for performance-sensitive operations.
   */
  onDocumentChanged() {
  }
};
_ModulesPanelTab2.REQUIRED_METHODS = ["getId", "getIcon", "getName", "getTemplate", "getTabIndex"];
var ModulesPanelTab = _ModulesPanelTab2;
var _SettingsPanelRegistry2 = class _SettingsPanelRegistry3 extends BaseValidatedClass {
  constructor() {
    super(_SettingsPanelRegistry3.REQUIRED_METHODS, _SettingsPanelRegistry3);
  }
  registerBlockControls(_blockControlsMap) {
    throw new Error("Method registerBlockControls() must be implemented by the subclass");
  }
  /**
   * Optional hook to place controls in the settings panel header of a block, next to the "level up" button.
   * Add the IDs of registered controls under the block ID; a control receives the selected node via
   * {@link Control.onTemplateNodeUpdated} and is shown only when its {@link Control.isVisible} returns true.
   * @param _blockHeaderControlsMap - Map of block ID to the IDs of controls shown in its settings panel header.
   * Empty by default.
   */
  registerBlockHeaderControls(_blockHeaderControlsMap) {
  }
};
_SettingsPanelRegistry2.REQUIRED_METHODS = ["registerBlockControls"];
var SettingsPanelRegistry = _SettingsPanelRegistry2;
var SettingsPanelTab = class _SettingsPanelTab2 {
  constructor(tabId, controls2) {
    this.tabId = tabId;
    this.controls = controls2.map(_SettingsPanelTab2.normalizeControl);
  }
  getTabId() {
    return this.tabId;
  }
  getLabel() {
    return this.label;
  }
  getControlsIds() {
    return this.controls.map((c) => c.id);
  }
  getControls() {
    return this.controls;
  }
  withLabel(label) {
    this.label = label;
    return this;
  }
  addControl(control, position) {
    const normalized = _SettingsPanelTab2.normalizeControl(control);
    if (position < 0) {
      this.controls.unshift(normalized);
    } else if (position > this.controls.length) {
      this.controls.push(normalized);
    } else {
      this.controls.splice(position, 0, normalized);
    }
    return this;
  }
  deleteControl(controlId) {
    const index = this.controls.findIndex((c) => c.id === controlId);
    if (index !== -1) {
      this.controls.splice(index, 1);
    }
  }
  static normalizeControl(control) {
    if (typeof control === "string") {
      return { id: control };
    }
    if (!control.id) {
      throw new Error("SettingsPanelTabControlConfig.id is required");
    }
    return {
      ...control,
      id: control.id
    };
  }
};
var _ExternalAiAssistant2 = class _ExternalAiAssistant3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalAiAssistant3.REQUIRED_METHODS, _ExternalAiAssistant3);
  }
  openAiAssistant(_options) {
    throw new Error("Method openAiAssistant() must be implemented by the subclass");
  }
};
_ExternalAiAssistant2.REQUIRED_METHODS = ["openAiAssistant"];
var _ExternalDisplayConditionsLibrary2 = class _ExternalDisplayConditionsLibrary3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalDisplayConditionsLibrary3.REQUIRED_METHODS, _ExternalDisplayConditionsLibrary3);
  }
  /**
   * Retrieves the name of the category.
   *
   * @return {string} The name of the category.
   */
  getCategoryName() {
    throw new Error("Method getCategoryName() must be implemented by the subclass");
  }
  /**
   * Opens a popup dialog for creating or updating a display condition.
   *
   * @param {DisplayCondition} _currentCondition - The currently selected display condition to edit.
   * @param {ExternalDisplayConditionSelectedCB} _successCallback - Callback executed with the updated or newly created condition upon success.
   * @param {() => void} _cancelCallback - Callback executed when the dialog is closed without making changes.
   */
  openExternalDisplayConditionsDialog(_currentCondition, _successCallback, _cancelCallback) {
    throw new Error("Method openExternalDisplayConditionsDialog() must be implemented by the subclass");
  }
  /**
   * Determines if the context action associated with this library is enabled.
   *
   * @returns {boolean} `true` if the context action is enabled, otherwise `false`.
   */
  getIsContextActionEnabled() {
    throw new Error("Method getIsContextActionEnabled() must be implemented by the subclass");
  }
  /**
   * Retrieves the index of the context action associated with this library.
   * The index represents the position/order of the action in the UI.
   *
   * @returns {number} The index of the context action.
   */
  getContextActionIndex() {
    throw new Error("Method getContextActionIndex() must be implemented by the subclass");
  }
};
_ExternalDisplayConditionsLibrary2.REQUIRED_METHODS = ["getCategoryName", "openExternalDisplayConditionsDialog"];
var _ExternalImageLibrary2 = class _ExternalImageLibrary3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalImageLibrary3.REQUIRED_METHODS, _ExternalImageLibrary3);
  }
  openImageLibrary(_currentImageUrl, _onImageSelectCallback, _onCancelCallback) {
    throw new Error("Method openImageLibrary() must be implemented by the subclass");
  }
};
_ExternalImageLibrary2.REQUIRED_METHODS = ["openImageLibrary"];
var _ExternalImageLibraryTab2 = class _ExternalImageLibraryTab3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalImageLibraryTab3.REQUIRED_METHODS, _ExternalImageLibraryTab3);
  }
  /**
   * @description Returns the translated name/label for the tab
   * @returns Translation key or text to display as tab label
   */
  getName() {
    throw new Error("Method getName() must be implemented by the subclass");
  }
  /**
   * @description Opens the external image library tab and provides a container for rendering
   * @param _container - DOM element container where the external library UI should be rendered
   * @param _onImageSelectCallback - Callback to invoke when an image is selected
   * @param _selectedNode - (Optional) Selected node for which the gallery is being opened
   */
  openImageLibraryTab(_container, _onImageSelectCallback, _selectedNode) {
    throw new Error("Method openImageLibraryTab() must be implemented by the subclass");
  }
};
_ExternalImageLibraryTab2.REQUIRED_METHODS = ["getName", "openImageLibraryTab"];
var _ExternalMergeTagsLibrary2 = class _ExternalMergeTagsLibrary3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalMergeTagsLibrary3.REQUIRED_METHODS, _ExternalMergeTagsLibrary3);
  }
  openMergeTagsLibrary(_currentValue, _onSelectCallback, _onCancelCallback, _context) {
    throw new Error("Method openMergeTagsLibrary() must be implemented by the subclass");
  }
};
_ExternalMergeTagsLibrary2.REQUIRED_METHODS = ["openMergeTagsLibrary"];
var _ExternalSmartElementsLibrary2 = class _ExternalSmartElementsLibrary3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalSmartElementsLibrary3.REQUIRED_METHODS, _ExternalSmartElementsLibrary3);
  }
  openSmartElementsLibrary(_onDataSelectCallback, _onCancelCallback) {
    throw new Error("Method openSmartElementsLibrary() must be implemented by the subclass");
  }
};
_ExternalSmartElementsLibrary2.REQUIRED_METHODS = ["openSmartElementsLibrary"];
var _ExternalVideosLibrary2 = class _ExternalVideosLibrary3 extends BaseValidatedClass {
  constructor() {
    super(_ExternalVideosLibrary3.REQUIRED_METHODS, _ExternalVideosLibrary3);
  }
  openExternalVideosLibraryDialog(_currentValue, _successCallback, _cancelCallback) {
    throw new Error("Method openExternalVideosLibraryDialog() must be implemented by the subclass");
  }
};
_ExternalVideosLibrary2.REQUIRED_METHODS = ["openExternalVideosLibraryDialog"];
var _IconsRegistry2 = class _IconsRegistry3 extends BaseValidatedClass {
  constructor() {
    super(_IconsRegistry3.REQUIRED_METHODS, _IconsRegistry3);
  }
  registerIconsSvg(_iconsMap) {
    throw new Error("Method registerIconsSvg() must be implemented by the subclass");
  }
};
_IconsRegistry2.REQUIRED_METHODS = ["registerIconsSvg"];
var ModificationDescription2 = class {
  constructor(key) {
    this.hidden = false;
    this.key = key;
  }
  withParams(params) {
    this.params = params;
    return this;
  }
  /**
   * Marks the modification as a background change.
   *
   * @description
   * The modification is applied to the template as usual, but the patch it produces is kept out of
   * the version history UI and out of undo/redo, so the user never sees (nor can accidentally undo)
   * a change they did not make. The change still belongs to the document, so restoring an older
   * version keeps it consistent with the rest of the template.
   *
   * The patch is saved like any other, but the host application is not notified about it: the
   * `onDataChanged` callback stays silent for background modifications. Do not rely on it to track
   * changes an extension makes this way.
   *
   * @summary Hides the modification from version history and undo/redo.
   *
   * @param hidden - Pass false to keep the modification visible. Defaults to true.
   * @returns The current ModificationDescription instance for method chaining.
   */
  asHidden(hidden = true) {
    this.hidden = hidden;
    return this;
  }
  /**
   * Tells whether the modification was marked as a background change via {@link asHidden}.
   *
   * @returns True when the produced patch must stay out of version history and undo/redo.
   */
  isHidden() {
    return this.hidden;
  }
  getValue() {
    return {
      key: this.key,
      params: this.params
    };
  }
};
var _UIElement2 = class _UIElement3 extends BaseValidatedClass {
  constructor() {
    super(_UIElement3.REQUIRED_METHODS, _UIElement3);
  }
  /**
   * Called when the UI element should render its content into the provided container.
   * @param container - The HTMLElement where the UI element should be rendered.
   */
  onRender(_container) {
    throw new Error("Method onRender() must be implemented by the subclass");
  }
  /**
   * Optional cleanup hook called when the UI element is being destroyed.
   * Use this to remove event listeners or perform other cleanup tasks.
   */
  onDestroy() {
  }
  /**
   * Optional method to get the current value of the UI element.
   * Implement this if the element manages a state or value (e.g., input fields).
   * @returns The current value of the element.
   */
  getValue() {
  }
  /**
   * Optional method to set the value of the UI element.
   * Implement this if the element manages a state or value and needs to be updated externally.
   * @param value - The new value to set.
   */
  setValue(_value) {
  }
  /**
   * @description Optional hook called when one of the element's supported attributes ({@link UEAttr}) gets updated externally.
   * Implement this to react to attribute changes (e.g., visibility, disabled state).
   * @param name - The name of the attribute that was updated.
   * @param value - The new value of the attribute.
   */
  onAttributeUpdated(_name, _value) {
  }
  /**
   * Gets the unique identifier for this UI element type.
   * This ID is used for registration and referencing within controls.
   * @returns A unique string ID.
   */
  getId() {
    throw new Error("Method getId() must be implemented by the subclass");
  }
  /**
   * Gets the HTML template string that defines the structure of this UI element.
   * @returns An HTML string.
   */
  getTemplate() {
    throw new Error("Method getTemplate() must be implemented by the subclass");
  }
};
_UIElement2.REQUIRED_METHODS = ["onRender", "getId", "getTemplate"];
var UIElement = _UIElement2;
var _UIElementTagRegistry2 = class _UIElementTagRegistry3 extends BaseValidatedClass {
  constructor() {
    super(_UIElementTagRegistry3.REQUIRED_METHODS, _UIElementTagRegistry3);
  }
  registerUiElements(_uiElementsTagsMap) {
    throw new Error("Method registerUiElements() must be implemented by the subclass");
  }
};
_UIElementTagRegistry2.REQUIRED_METHODS = ["registerUiElements"];
class WidgetsBlockConfigUtils {
  static buildConfig({ widgetId, initialJsonConfig, currentConfig = {} }) {
    const jsonConfig = currentConfig.jsonConfig ? { ...currentConfig.jsonConfig } : { ...initialJsonConfig };
    return {
      widgetId,
      jsonConfig,
      blockUUID: crypto.randomUUID()
    };
  }
  static updateConfigJsonConfig({ jsonConfig, currentConfig = {} }) {
    return {
      ...currentConfig,
      jsonConfig: { ...jsonConfig }
    };
  }
  static updateConfigAmpServiceUrl({ ampServiceUrl, currentConfig = {} }) {
    return {
      ...currentConfig,
      jsonConfig: {
        ...currentConfig.jsonConfig,
        amp_service_url: ampServiceUrl
      }
    };
  }
  static getHiddenWidgetState(currentConfig) {
    return WidgetsBlockConfigUtils.getJsonConfig(currentConfig)["hide_widget"];
  }
  static getJsonConfig(currentConfig) {
    return currentConfig?.jsonConfig || {};
  }
  static getWidgetId(currentConfig) {
    return currentConfig?.widgetId;
  }
  static getBlockUUID(currentConfig) {
    return currentConfig?.blockUUID;
  }
  static getAmpServiceUrl(currentConfig) {
    return currentConfig?.jsonConfig?.amp_service_url;
  }
  static isSameWidget({ currentConfig, newConfig }) {
    if (!currentConfig) {
      return false;
    }
    return currentConfig.blockUUID === newConfig?.blockUUID;
  }
}
class WidgetsMarkupUtils {
  static prepareExternalWidgetMarkup({ widgetMarkupString, showAmpOnlyForBothMimeTypeView, innerHtml = false, updateUniqueSeed = false }) {
    const replaceSeed = updateUniqueSeed ? WidgetsMarkupUtils.#createSeedReplacer(widgetMarkupString) : void 0;
    const decodedHtmlStr = replaceSeed ? replaceSeed(widgetMarkupString) : widgetMarkupString;
    const wrapper = document.createElement("tr");
    wrapper.innerHTML = decodedHtmlStr;
    if (showAmpOnlyForBothMimeTypeView) {
      const ampVersionNode = wrapper.querySelector(".es-visible-amp-html-only");
      if (ampVersionNode) {
        wrapper.querySelector(".es-visible-simple-html-only")?.classList?.add("ue-widget-html-version");
        ampVersionNode?.classList?.add("ue-widget-amp-html-version");
      }
    }
    return innerHtml ? wrapper.querySelector("td").innerHTML : wrapper.innerHTML;
  }
  static updateCopiedWidgetSeed(node, documentModifier) {
    const markup = node.getOuterHTML();
    const replaceSeed = WidgetsMarkupUtils.#createSeedReplacer(markup);
    if (!replaceSeed) {
      return;
    }
    const wrapper = document.createElement("tr");
    wrapper.innerHTML = markup;
    const attributeNames = /* @__PURE__ */ new Set();
    const collectAttributes = (root) => {
      root.querySelectorAll("*").forEach((element) => {
        Array.from(element.attributes).forEach((attribute) => attributeNames.add(attribute.name));
        if (element.tagName === "TEMPLATE") {
          collectAttributes(element.content);
        }
      });
    };
    collectAttributes(wrapper);
    const updateNode = (current) => {
      if (current.getType() === "element") {
        for (const name of attributeNames) {
          const value = current.getAttribute(name);
          if (value !== null) {
            const updated = replaceSeed(value);
            if (updated !== value) {
              if (name === "class") {
                for (const className of current.getClassList()) {
                  const updatedClass = replaceSeed(className);
                  if (updatedClass !== className) {
                    documentModifier.modifyHtml(current).removeClass(className).setClass(updatedClass);
                  }
                }
              } else if (name === "style") {
                const element = document.createElement("div");
                element.setAttribute("style", updated);
                for (const property of element.style) {
                  const priority = element.style.getPropertyPriority(property);
                  documentModifier.modifyHtml(current).setStyle(
                    property,
                    element.style.getPropertyValue(property) + (priority ? " !important" : "")
                  );
                }
              } else {
                documentModifier.modifyHtml(current).setAttribute(name, updated);
              }
            }
          }
        }
      } else if (current.getType() === "text") {
        const value = current.getTextContent();
        if (typeof value === "string") {
          const updated = replaceSeed(value);
          if (updated !== value) {
            documentModifier.modifyHtml(current).setText(updated);
          }
        }
      }
      current.childNodes().forEach(updateNode);
    };
    updateNode(node);
  }
  static #createSeedReplacer(template) {
    try {
      const currentSeed = WidgetsMarkupUtils.#findUniqueSeed(template, "w-pref-");
      if (currentSeed) {
        const newSeed = crypto.randomUUID().replace(/-/g, "");
        return (value) => value.replaceAll(currentSeed, newSeed);
      }
    } catch (e) {
      console.error("Error replacing unique widget seed:", e);
    }
    return void 0;
  }
  static #findUniqueSeed(htmlString, uniqueClassPrefix) {
    const uniqueClass = htmlString.match(
      new RegExp(`${uniqueClassPrefix}[A-Za-z0-9-]+(?=[\\s"'<>]|$)`, "g")
    );
    return uniqueClass ? uniqueClass[0].substring(uniqueClassPrefix.length) : null;
  }
}
const WIDGETS_PANEL_CONFIG_URL = "/widgets/registry/api/v1/widgets/ui-config";
const WIDGETS_MARKUP_URL = "/widgets/registry/api/v1/widgets/markup";
const CONVO_AUTH_URL = "/convo/auth/api/v1/auth/token";
const CHATKIT_URL = "/convo/core/api/v1/chatkit";
const CHATKIT_ATTACHMENTS_REGISTER_URL = "/convo/core/api/v1/attachments/register";
const DEMO_CHATKIT_URL = "/convo/demo/api/v1/chatkit";
const DEMO_CHATKIT_ATTACHMENTS_REGISTER_URL = "/convo/demo/api/v1/attachments/register";
const cachedPlatformApisByExtensionId = {};
function setFirstPartyBootstrapPlatformApi(extensionId, platformApi) {
  if (platformApi) {
    cachedPlatformApisByExtensionId[extensionId] = platformApi;
    return platformApi;
  }
  delete cachedPlatformApisByExtensionId[extensionId];
  return void 0;
}
function asFirstPartyBaseApi(api) {
  if (!api?.platformApi) {
    throw new Error("platformApi is not available for this first-party extension");
  }
  return (
    /** @type {FirstPartyBaseApi} */
    api
  );
}
function captureFirstPartyPlatformApiFromWindow(extensionId) {
  const platformApi = window.UiEditorFirstPartyExtensionsContext?.[extensionId]?.platformApi;
  return setFirstPartyBootstrapPlatformApi(extensionId, platformApi);
}
function getFirstPartyBootstrapPlatformApi(extensionId) {
  const platformApi = cachedPlatformApisByExtensionId[extensionId] || captureFirstPartyPlatformApiFromWindow(extensionId);
  if (!platformApi) {
    throw new Error(`[${extensionId}] platformApi is not available for ${extensionId}`);
  }
  return platformApi;
}
function getFirstPartyPlatformApi(extensionId, api) {
  if (api?.platformApi) {
    return asFirstPartyBaseApi(api).platformApi;
  }
  return getFirstPartyBootstrapPlatformApi(extensionId);
}
const WIDGETS_EXTENSION_ID = "widgets-panel";
class WidgetsApi {
  static async loadPanelConfig() {
    const response = await WidgetsApi.fetch(`${WIDGETS_PANEL_CONFIG_URL}?useDrafts=${WidgetsApi.isDraftMode()}`, {
      method: "GET"
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Failed to get widgets config: ${response.status} ${errorText}`);
      throw new Error(`Failed to get widgets config: ${response.status}`);
    }
    return response.json();
  }
  static async loadWidgetTemplate({ widgetId, jsonConfig, api }) {
    const response = await WidgetsApi.fetch(WIDGETS_MARKUP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        widgetId,
        jsonConfig,
        useDraft: WidgetsApi.isDraftMode()
      })
    }, api);
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Failed to get widgets ${widgetId} config: ${response.status} ${errorText}`);
      throw new Error(`Failed to get widgets ${widgetId} config: ${response.status}`);
    }
    return response.json();
  }
  static async loadEditorLocation(locationUrl, iconUrl) {
    const endpoint = new URL(locationUrl);
    if (endpoint.protocol !== "https:" || endpoint.origin !== new URL(iconUrl).origin || endpoint.pathname !== "/editor/location" || endpoint.username || endpoint.password || endpoint.search || endpoint.hash) {
      return "";
    }
    const response = await fetch(endpoint, {
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(3e3)
    });
    if (!response.ok) {
      return "";
    }
    const { center } = await response.json();
    return typeof center === "string" && center.length <= 300 && !center.includes("|") ? center.trim() : "";
  }
  static async getConvoAuthToken(api) {
    return await WidgetsApi.fetch(CONVO_AUTH_URL, {
      method: "GET"
    }, api).then((response) => response.json()).then((data) => data.token);
  }
  static getPlatformApi(api) {
    return getFirstPartyPlatformApi(WIDGETS_EXTENSION_ID, api);
  }
  static async fetch(url, init, api) {
    return WidgetsApi.getPlatformApi(api).fetch(url, init);
  }
  static isDraftMode() {
    return localStorage.getItem("stripoEditorWidgetsDraftMode") === "true";
  }
}
function createBlockSessionState(defaultState) {
  const statesByBlock = /* @__PURE__ */ new Map();
  const listenersByBlock2 = /* @__PURE__ */ new Map();
  const frozenDefaultState = Object.freeze({ ...defaultState });
  const get = (blockUUID) => statesByBlock.get(blockUUID) || frozenDefaultState;
  return {
    get,
    update(blockUUID, patch) {
      if (!blockUUID) {
        return;
      }
      const current = get(blockUUID);
      if (Object.keys(patch).every((key) => current[key] === patch[key])) {
        return;
      }
      statesByBlock.set(blockUUID, { ...current, ...patch });
      (listenersByBlock2.get(blockUUID) || []).forEach((listener) => listener());
    },
    /**
     * @returns {function(): void} unsubscribe
     */
    subscribe(blockUUID, listener) {
      if (!listenersByBlock2.has(blockUUID)) {
        listenersByBlock2.set(blockUUID, /* @__PURE__ */ new Set());
      }
      const listeners = listenersByBlock2.get(blockUUID);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (!listeners.size) {
          listenersByBlock2.delete(blockUUID);
        }
      };
    }
  };
}
const blockStates$1 = createBlockSessionState({ collapsed: false, aiResponding: false, layoutChange: void 0, layoutQuestion: false });
const layoutSettingsByBlock = /* @__PURE__ */ new Map();
const pendingLayoutSettings = /* @__PURE__ */ new Map();
const latestPendingChanges = /* @__PURE__ */ new Map();
const latestWidgetChanges = /* @__PURE__ */ new Map();
const getState = blockStates$1.get;
const updateState = blockStates$1.update;
function getPendingKey(blockUUID, change) {
  return `${blockUUID}
${change}`;
}
const LayoutsStripState = {
  isCollapsed(blockUUID) {
    return getState(blockUUID).collapsed;
  },
  toggleCollapsed(blockUUID) {
    updateState(blockUUID, { collapsed: !getState(blockUUID).collapsed });
  },
  /**
   * Layout tiles are disabled while the AI answers (its answer could bring back the old layout),
   * while the user is asked whether to carry design changes to the chosen layout
   * and while the HTML of a chosen layout is being loaded.
   */
  isBusy(blockUUID) {
    const state = getState(blockUUID);
    return state.aiResponding || state.layoutQuestion || state.layoutChange !== void 0;
  },
  setLayoutQuestion(blockUUID, layoutQuestion) {
    updateState(blockUUID, { layoutQuestion });
  },
  isAiResponding(blockUUID) {
    return getState(blockUUID).aiResponding;
  },
  setAiResponding(blockUUID, aiResponding) {
    updateState(blockUUID, { aiResponding });
  },
  /**
   * Marks the widget value change that applies a chosen layout, so it can be told apart from an AI change.
   */
  startLayoutChange(blockUUID, change, layoutSettings) {
    LayoutsStripState.setPendingLayoutSettings(blockUUID, change, layoutSettings);
    updateState(blockUUID, { layoutChange: change });
  },
  isLayoutChange(blockUUID, change) {
    return change !== void 0 && getState(blockUUID).layoutChange === change;
  },
  finishLayoutChange(blockUUID, change) {
    if (LayoutsStripState.isLayoutChange(blockUUID, change)) {
      updateState(blockUUID, { layoutChange: void 0 });
    }
  },
  /**
   * The HTML of widget value changes is loaded concurrently and can arrive out of order
   * (an AI change and a layout chosen right after it), so only the last change is applied.
   */
  startWidgetChange(blockUUID, change) {
    blockUUID && latestWidgetChanges.set(blockUUID, change);
  },
  isLatestWidgetChange(blockUUID, change) {
    return !blockUUID || latestWidgetChanges.get(blockUUID) === change;
  },
  finishWidgetChange(blockUUID, change) {
    blockUUID && latestWidgetChanges.get(blockUUID) === change && latestWidgetChanges.delete(blockUUID);
  },
  /**
   * The layout settings memory a widget value change brings is kept only once its HTML is applied.
   */
  setPendingLayoutSettings(blockUUID, change, layoutSettings) {
    if (blockUUID && layoutSettings) {
      pendingLayoutSettings.set(getPendingKey(blockUUID, change), layoutSettings);
      latestPendingChanges.set(blockUUID, change);
    }
  },
  settleLayoutSettings(blockUUID, change, applied) {
    const key = getPendingKey(blockUUID, change);
    const layoutSettings = pendingLayoutSettings.get(key);
    pendingLayoutSettings.delete(key);
    latestPendingChanges.get(blockUUID) === change && latestPendingChanges.delete(blockUUID);
    applied && layoutSettings && LayoutsStripState.setLayoutSettings(blockUUID, layoutSettings);
  },
  getLayoutSettings(blockUUID) {
    return layoutSettingsByBlock.get(blockUUID) || {};
  },
  /**
   * The layout settings memory a new widget value change is planned from: it is planned from the widget value
   * of the last change, whose HTML may still be loading, so it builds on the memory that change brings too.
   * Otherwise, when that change is not applied because the new one is newer, its memory would be lost.
   */
  getLatestLayoutSettings(blockUUID) {
    const latestChange = latestPendingChanges.get(blockUUID);
    return latestChange !== void 0 && pendingLayoutSettings.get(getPendingKey(blockUUID, latestChange)) || LayoutsStripState.getLayoutSettings(blockUUID);
  },
  setLayoutSettings(blockUUID, layoutSettings) {
    blockUUID && layoutSettingsByBlock.set(blockUUID, layoutSettings);
  },
  /**
   * A copy of a widget block gets a new `blockUUID` and inherits the layout settings of its source.
   */
  copyLayoutSettings(sourceBlockUUID, blockUUID) {
    layoutSettingsByBlock.has(sourceBlockUUID) && LayoutsStripState.setLayoutSettings(blockUUID, layoutSettingsByBlock.get(sourceBlockUUID));
  },
  subscribe: blockStates$1.subscribe
};
class WidgetService {
  static async initializeWidgetLocation({ editorLocationUrl, config, widgetConfig: widgetConfig2, api }) {
    const { blockUUID, widgetId, jsonConfig } = config;
    const change = /* @__PURE__ */ Symbol();
    const initialConfig = JSON.stringify(jsonConfig);
    const findUnchangedBlock = () => {
      if (!LayoutsStripState.isLatestWidgetChange(blockUUID, change) || LayoutsStripState.isBusy(blockUUID)) {
        return void 0;
      }
      return api.getDocumentRootHtmlNode().querySelectorAll("[esd-extension-block-id]").find((node) => {
        const currentConfig = node.getNodeConfig();
        return currentConfig?.widgetId === widgetId && currentConfig.blockUUID === blockUUID && JSON.stringify(currentConfig.jsonConfig) === initialConfig;
      });
    };
    LayoutsStripState.startWidgetChange(blockUUID, change);
    try {
      const center = await WidgetsApi.loadEditorLocation(editorLocationUrl, widgetConfig2.iconUrl);
      const node = center && findUnchangedBlock();
      if (!node) {
        return;
      }
      const updatedNodeConfig = WidgetsBlockConfigUtils.updateConfigJsonConfig({
        currentConfig: config,
        jsonConfig: { ...jsonConfig, options: { ...jsonConfig.options, center } }
      });
      await WidgetService.applyWidgetModification({
        updatedNodeConfig,
        widgetConfig: widgetConfig2,
        documentModifier: api.getDocumentModifier(),
        node,
        api,
        versionHistoryMessage: `"${api.translate(widgetConfig2.name)}" ${api.translate("widget has been updated")}`,
        isBackgroundChange: true,
        isActual: () => !!findUnchangedBlock()
      });
    } catch (error) {
      console.warn("Could not initialize widget location:", error);
    } finally {
      LayoutsStripState.finishWidgetChange(blockUUID, change);
    }
  }
  /**
   * @returns {Promise<boolean>} false when the loaded HTML is not applied because the modification is no longer actual
   */
  static async applyWidgetModification({
    updatedNodeConfig,
    widgetConfig: widgetConfig2,
    documentModifier,
    node,
    versionHistoryMessage,
    api,
    isBackgroundChange = false,
    isActual = () => true
  }) {
    const loaded = await WidgetService.loadWidgetModification({
      widgetId: WidgetsBlockConfigUtils.getWidgetId(updatedNodeConfig),
      jsonConfig: WidgetsBlockConfigUtils.getJsonConfig(updatedNodeConfig),
      widgetConfig: widgetConfig2,
      api
    });
    if (!isActual()) {
      return false;
    }
    WidgetService.writeWidgetModification({ documentModifier, node, loaded }).apply(new ModificationDescription2(versionHistoryMessage).asHidden(isBackgroundChange));
    return true;
  }
  /**
   * Asks the widget service to render the JSON config. The single request both the widgets panel and
   * the data filling of a smart element regenerate a widget with.
   *
   * @returns {Promise<{innerHtml: string, jsonConfig: object}>} the widget HTML ready for the block and
   * the config as the widget service has normalized it
   */
  static async loadWidgetModification({ widgetId, jsonConfig, widgetConfig: widgetConfig2, api }) {
    const payload = await WidgetsApi.loadWidgetTemplate({ widgetId, jsonConfig, api });
    return {
      innerHtml: WidgetsMarkupUtils.prepareExternalWidgetMarkup({
        widgetMarkupString: payload.module,
        showAmpOnlyForBothMimeTypeView: widgetConfig2.showAmpOnlyForBothMimeTypeView,
        innerHtml: true
      }),
      jsonConfig: payload.config
    };
  }
  /**
   * Writes a loaded widget into its block without applying the modification, so the caller decides
   * which patch the change belongs to.
   *
   * @returns the node modifier, ready for `apply`
   */
  static writeWidgetModification({ documentModifier, node, loaded }) {
    const widgetNodeConfig = WidgetsBlockConfigUtils.updateConfigJsonConfig({
      jsonConfig: loaded.jsonConfig,
      currentConfig: node.getNodeConfig()
    });
    return documentModifier.modifyHtml(node).setHiddenElementState(WidgetsBlockConfigUtils.getHiddenWidgetState(widgetNodeConfig)).setNodeConfig(widgetNodeConfig).setInnerHtml(loaded.innerHtml);
  }
  static async applyWidgetAmpServiceUrlModification({ ampServiceUrl, widgetConfig: widgetConfig2, documentModifier, node, versionHistoryMessage, api }) {
    const updatedNodeConfig = WidgetsBlockConfigUtils.updateConfigAmpServiceUrl({
      ampServiceUrl,
      currentConfig: node.getNodeConfig()
    });
    return await WidgetService.applyWidgetModification({
      updatedNodeConfig,
      widgetConfig: widgetConfig2,
      documentModifier,
      node,
      versionHistoryMessage,
      api
    });
  }
}
const FORBIDDEN_SEGMENTS = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
const LIST_INDEX_RE = /^(?:0|[1-9][0-9]*)$/;
const DATA_PATH_PART_RE = /^([A-Za-z_][A-Za-z0-9_]*)((?:\[(?:0|[1-9][0-9]*)\])*)$/;
const LIST_ITEMS_MARKER = "[]";
function resolveJsonConfigField(jsonConfig, segments) {
  let parent = void 0;
  let key = void 0;
  let value = jsonConfig;
  for (const segment of segments) {
    if (FORBIDDEN_SEGMENTS.has(segment)) {
      return void 0;
    }
    if (Array.isArray(value)) {
      if (!LIST_INDEX_RE.test(segment) || Number(segment) >= value.length) {
        return void 0;
      }
    } else if (!isPlainObject$3(value) || !Object.hasOwn(value, segment)) {
      return void 0;
    }
    parent = value;
    key = Array.isArray(value) ? Number(segment) : segment;
    value = value[key];
  }
  return parent ? { parent, key, value } : void 0;
}
function parseDataFieldPath(path) {
  if (typeof path !== "string") {
    return void 0;
  }
  if (!path) {
    return [];
  }
  const segments = [];
  for (const part of path.split(".")) {
    const match = DATA_PATH_PART_RE.exec(part);
    if (!match || FORBIDDEN_SEGMENTS.has(match[1])) {
      return void 0;
    }
    segments.push(match[1], ...[...match[2].matchAll(/\[(\d+)\]/g)].map((index) => index[1]));
  }
  return segments;
}
function splitListItemPath(path) {
  const markerIndex = typeof path === "string" ? path.indexOf(LIST_ITEMS_MARKER) : -1;
  if (markerIndex <= 0) {
    return void 0;
  }
  const rest = path.slice(markerIndex + LIST_ITEMS_MARKER.length);
  if (rest && !rest.startsWith(".")) {
    return void 0;
  }
  return { listPath: path.slice(0, markerIndex), itemPath: rest.slice(1) };
}
function readDataFieldValue(jsonConfig, path) {
  const listItem = splitListItemPath(path);
  if (!listItem) {
    return readAtSegments(jsonConfig, parseDataFieldPath(path));
  }
  const list = readAtSegments(jsonConfig, parseDataFieldPath(listItem.listPath));
  const itemSegments = parseDataFieldPath(listItem.itemPath);
  if (!Array.isArray(list) || !itemSegments) {
    return void 0;
  }
  return list.map((item) => readAtSegments(item, itemSegments));
}
function writeDataFieldValue(jsonConfig, path, value) {
  const segments = parseDataFieldPath(path);
  if (!segments?.length || !isPlainObject$3(jsonConfig)) {
    return false;
  }
  let container = jsonConfig;
  for (let index = 0; index < segments.length - 1; index++) {
    const key2 = toContainerKey(container, segments[index]);
    if (key2 === void 0) {
      return false;
    }
    if (!isPlainObject$3(container[key2]) && !Array.isArray(container[key2])) {
      if (Object.hasOwn(container, key2) && container[key2] !== null && container[key2] !== void 0) {
        return false;
      }
      container[key2] = LIST_INDEX_RE.test(segments[index + 1]) ? [] : {};
    }
    container = container[key2];
  }
  const key = toContainerKey(container, segments[segments.length - 1]);
  if (key === void 0) {
    return false;
  }
  container[key] = value;
  return true;
}
function readAtSegments(value, segments) {
  if (!segments) {
    return void 0;
  }
  if (!segments.length) {
    return value;
  }
  return resolveJsonConfigField(value, segments)?.value;
}
function toContainerKey(container, segment) {
  if (Array.isArray(container)) {
    return LIST_INDEX_RE.test(segment) && Number(segment) <= container.length ? Number(segment) : void 0;
  }
  return isPlainObject$3(container) && !LIST_INDEX_RE.test(segment) ? segment : void 0;
}
function isPlainObject$3(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
const MIN_LAYOUTS_FOR_STRIP = 2;
function getWidgetLayouts(widgetConfig2) {
  return Array.isArray(widgetConfig2?.layouts) ? widgetConfig2.layouts.filter((layout) => layout?.id) : [];
}
function hasLayoutsStrip(layouts) {
  return layouts.length >= MIN_LAYOUTS_FOR_STRIP;
}
function resolveSelectedLayoutId(layouts, jsonConfig) {
  const currentLayout = jsonConfig?.layout;
  const selected = layouts.find((layout) => layout.id === currentLayout) || layouts.find((layout) => Array.isArray(layout.aliases) && layout.aliases.includes(currentLayout)) || layouts[0];
  return selected?.id;
}
function planLayoutSwitch({ layouts, jsonConfig, targetLayoutId, memory = {} }) {
  const currentLayoutId = resolveSelectedLayoutId(layouts, jsonConfig);
  const currentFields = getPresetFields(layouts, currentLayoutId);
  const targetFields = getPresetFields(layouts, targetLayoutId);
  const transferJsonConfig = { ...structuredClone(jsonConfig || {}), layout: targetLayoutId };
  const resetJsonConfig = structuredClone(transferJsonConfig);
  if (!currentFields || !targetFields || currentLayoutId === targetLayoutId) {
    return { hasUserChanges: false, transferJsonConfig, resetJsonConfig, memory };
  }
  const targetMemory = new Map((memory[targetLayoutId] || []).map((field) => [getFieldKey(field.path), field.value]));
  let hasUserChanges = false;
  (/* @__PURE__ */ new Set([...currentFields.keys(), ...targetFields.keys()])).forEach((key) => {
    const currentPreset = currentFields.get(key);
    const targetPreset = targetFields.get(key);
    if (!targetPreset) {
      return;
    }
    const path = targetPreset.path;
    const value = getValueAt(jsonConfig, path);
    const targetValue = targetMemory.has(key) ? targetMemory.get(key) : targetPreset.value;
    if (!currentPreset) {
      value === void 0 && setValueAt(transferJsonConfig, resetJsonConfig, path, targetValue);
      return;
    }
    if (isSameValue(currentPreset.value, targetPreset.value)) {
      return;
    }
    const userChanged = value !== void 0 && !isSameValue(value, currentPreset.value) && !isSameValue(value, targetPreset.value);
    if (userChanged) {
      hasUserChanges = true;
      setValueAt(resetJsonConfig, void 0, path, targetValue);
    } else {
      setValueAt(transferJsonConfig, resetJsonConfig, path, targetValue);
    }
  });
  const updatedMemory = rememberLayoutValues(memory, currentLayoutId, currentFields, jsonConfig);
  delete updatedMemory[targetLayoutId];
  return { hasUserChanges, transferJsonConfig, resetJsonConfig, memory: updatedMemory };
}
function rememberLayoutSettings({ layouts, previousJsonConfig, jsonConfig, memory = {} }) {
  const previousLayoutId = resolveSelectedLayoutId(layouts, previousJsonConfig);
  const previousFields = getPresetFields(layouts, previousLayoutId);
  if (!previousFields || previousLayoutId === resolveSelectedLayoutId(layouts, jsonConfig)) {
    return memory;
  }
  return rememberLayoutValues(memory, previousLayoutId, previousFields, previousJsonConfig);
}
function rememberLayoutValues(memory, layoutId, presetFields, jsonConfig) {
  const changedFields = [...presetFields.values()].map(({ path, value }) => ({ path, value: getValueAt(jsonConfig, path), presetValue: value })).filter(({ value, presetValue }) => value !== void 0 && !isSameValue(value, presetValue)).map(({ path, value }) => ({ path, value: structuredClone(value) }));
  const updatedMemory = { ...memory };
  if (changedFields.length) {
    updatedMemory[layoutId] = changedFields;
  } else {
    delete updatedMemory[layoutId];
  }
  return updatedMemory;
}
function getPresetFields(layouts, layoutId) {
  const preset = layouts.find((layout) => layout.id === layoutId)?.preset;
  if (!isPlainObject$2(preset)) {
    return void 0;
  }
  const fields = /* @__PURE__ */ new Map();
  const collect = (value, path) => {
    if (isPlainObject$2(value)) {
      Object.keys(value).forEach((key) => collect(value[key], [...path, key]));
    } else {
      fields.set(getFieldKey(path), { path, value });
    }
  };
  collect(preset, []);
  return fields;
}
function getFieldKey(path) {
  return JSON.stringify(path);
}
function getValueAt(jsonConfig, path) {
  return path.reduce((value, key) => isPlainObject$2(value) ? value[key] : void 0, jsonConfig);
}
function setValueAt(jsonConfig, otherJsonConfig, path, value) {
  [jsonConfig, otherJsonConfig].filter(Boolean).forEach((config) => {
    const parent = path.slice(0, -1).reduce((object, key) => {
      if (!isPlainObject$2(object[key])) {
        object[key] = {};
      }
      return object[key];
    }, config);
    parent[path[path.length - 1]] = structuredClone(value);
  });
}
function isSameValue(value, otherValue) {
  return JSON.stringify(normalizeValue(value)) === JSON.stringify(normalizeValue(otherValue));
}
function normalizeValue(value) {
  if (typeof value === "string" && /^#[0-9a-f]{3,8}$/i.test(value)) {
    return value.toLowerCase();
  }
  return Array.isArray(value) ? value.map(normalizeValue) : value;
}
function isPlainObject$2(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
const PORT_VERSION = 1;
const FIELD_KEY_RE = /^[a-z][a-z0-9_]*$/;
const SCALAR_TYPES = /* @__PURE__ */ new Set(["text", "html", "number", "integer", "image", "url"]);
const LIST_TYPE = "list";
const FALLBACK_WIDGET_KEY = "widget";
function buildWidgetDataBinding(widgetConfig2, getApi) {
  const translate = (text) => getApi()?.translate?.(text) ?? text;
  const fields = toDataFields(widgetConfig2?.dataFields, translate);
  if (!fields.length) {
    return void 0;
  }
  const layouts = getWidgetLayouts(widgetConfig2);
  return {
    version: PORT_VERSION,
    widgetKey: toWidgetKey(widgetConfig2.name),
    widgetName: translate(widgetConfig2.name),
    fields,
    // A widget without layouts renders every field, so it has no layout to filter by
    resolveLayoutId: (jsonConfig) => resolveSelectedLayoutId(layouts, jsonConfig),
    read: (jsonConfig, path) => readDataFieldValue(jsonConfig, path),
    write: (jsonConfig, writes) => writeDataValues(jsonConfig, writes, widgetConfig2.initialJsonConfig, fields),
    loadMarkup: (jsonConfig) => WidgetService.loadWidgetModification({
      widgetId: widgetConfig2.widgetId,
      jsonConfig,
      widgetConfig: widgetConfig2,
      api: getApi()
    }),
    writeMarkup: (node, markup, documentModifier) => {
      WidgetService.writeWidgetModification({ documentModifier, node, loaded: markup });
    }
  };
}
function writeDataValues(jsonConfig, writes, starterJsonConfig, fields = []) {
  const updatedJsonConfig = structuredClone(jsonConfig ?? {});
  (writes?.values ?? []).forEach(({ path, value }) => writeDataFieldValue(updatedJsonConfig, path, value));
  (writes?.lists ?? []).forEach(({ path, max, items }) => {
    const templates = [updatedJsonConfig, starterJsonConfig].map((config) => readDataFieldValue(config, path)).find((list) => Array.isArray(list) && list.length) ?? [];
    const contentPaths = (fields.find((field) => field.type === LIST_TYPE && field.path === path)?.itemFields ?? []).map((itemField) => itemField.path).filter(Boolean);
    writeDataFieldValue(updatedJsonConfig, path, items.slice(0, max).map((item, index) => toListItem(templates[index] ?? templates[0], item, contentPaths)));
  });
  return updatedJsonConfig;
}
function toListItem(template, item, emptiedPaths) {
  if (Object.hasOwn(item, "")) {
    return item[""];
  }
  const listItem = isPlainObject$1(template) ? structuredClone(template) : {};
  emptiedPaths.forEach((path) => writeDataFieldValue(listItem, path, ""));
  Object.keys(item).forEach((path) => writeDataFieldValue(listItem, path, item[path]));
  return listItem;
}
function toDataFields(dataFields, translate) {
  if (!Array.isArray(dataFields)) {
    return [];
  }
  const keys = /* @__PURE__ */ new Set();
  return dataFields.map((field) => field?.type === LIST_TYPE ? toListField(field, translate) : toScalarField(field, translate, true)).filter((field) => {
    if (!field || keys.has(field.key)) {
      return false;
    }
    keys.add(field.key);
    return true;
  });
}
function toScalarField(field, translate, requirePath) {
  const segments = parseDataFieldPath(field?.path);
  if (!isPlainObject$1(field) || !FIELD_KEY_RE.test(field.key) || !SCALAR_TYPES.has(field.type) || typeof field.label !== "string" || !segments || requirePath && !segments.length) {
    return void 0;
  }
  return {
    key: field.key,
    path: field.path,
    label: translate(field.label),
    type: field.type,
    ...toLayouts(field.layouts)
  };
}
function toListField(field, translate) {
  if (!FIELD_KEY_RE.test(field.key) || typeof field.label !== "string" || !parseDataFieldPath(field.path)?.length || !Number.isInteger(field.max) || field.max < 1 || !Array.isArray(field.itemFields)) {
    return void 0;
  }
  const itemKeys = /* @__PURE__ */ new Set();
  const itemFields = field.itemFields.map((itemField) => toScalarField(itemField, translate, false)).filter((itemField) => itemField && !itemKeys.has(itemField.key) && itemKeys.add(itemField.key)).map(({ key, path, label, type }) => ({ key, path, label, type }));
  if (!itemFields.length) {
    return void 0;
  }
  return {
    key: field.key,
    path: field.path,
    label: translate(field.label),
    type: LIST_TYPE,
    ...Number.isInteger(field.min) && field.min > 0 ? { min: field.min } : {},
    max: field.max,
    ...toLayouts(field.layouts),
    itemFields
  };
}
function toLayouts(layouts) {
  const ids = Array.isArray(layouts) ? layouts.filter((id) => typeof id === "string" && id) : [];
  return ids.length ? { layouts: ids } : {};
}
function toWidgetKey(name) {
  const key = String(name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return /^[a-z]/.test(key) ? key : FALLBACK_WIDGET_KEY;
}
function isPlainObject$1(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
class WidgetsBlockBuilder {
  static buildBlock(widgetConfig2, analyticsContext2 = { getFromDeeplink: () => false }) {
    return class extends Block {
      getId() {
        return widgetConfig2.widgetId;
      }
      getIcon() {
        return "widgetsPanelIcon";
      }
      getName() {
        return this.api.translate(widgetConfig2.name);
      }
      getDescription() {
        return widgetConfig2.description ? this.api.translate(widgetConfig2.description) : "";
      }
      getTemplate() {
        return WidgetsMarkupUtils.prepareExternalWidgetMarkup({
          widgetMarkupString: widgetConfig2.initialTemplate,
          showAmpOnlyForBothMimeTypeView: widgetConfig2.showAmpOnlyForBothMimeTypeView,
          updateUniqueSeed: true
        });
      }
      getBlockCompositionType() {
        return widgetConfig2.type;
      }
      onCreated(node) {
        const currentConfig = node.getNodeConfig();
        const { editor_location_url: editorLocationUrl, ...initialJsonConfig } = widgetConfig2.initialJsonConfig ?? {};
        const config = WidgetsBlockConfigUtils.buildConfig({
          widgetId: widgetConfig2.widgetId,
          initialJsonConfig,
          currentConfig
        });
        LayoutsStripState.copyLayoutSettings(WidgetsBlockConfigUtils.getBlockUUID(currentConfig), config.blockUUID);
        const documentModifier = this.api.getDocumentModifier();
        documentModifier.modifyHtml(node).setNodeConfig(config);
        if (currentConfig?.blockUUID) {
          WidgetsMarkupUtils.updateCopiedWidgetSeed(node, documentModifier);
        }
        if (editorLocationUrl && !currentConfig?.jsonConfig && !config.jsonConfig.options?.center && !config.jsonConfig.options?.locations?.length) {
          void WidgetService.initializeWidgetLocation({ editorLocationUrl, config, widgetConfig: widgetConfig2, api: this.api });
        }
        this.api.sendEvent && this.api.sendEvent("widget_created", {
          name: widgetConfig2.name,
          fromDeeplink: analyticsContext2.getFromDeeplink()
        });
      }
      allowInnerBlocksSelection() {
        return widgetConfig2.allowInnerBlocksSelection;
      }
      allowInnerBlocksDND() {
        return false;
      }
      shouldDisplayInBlocksPanel() {
        return false;
      }
      canBeSavedAsModule() {
        return true;
      }
      /**
       * Not part of the public Block: the editor core asks a widget block for the config parameters
       * a smart element can fill from its data source.
       */
      getDataBinding() {
        if (this.dataBinding === void 0) {
          this.dataBinding = buildWidgetDataBinding(widgetConfig2, () => this.api) ?? null;
        }
        return this.dataBinding ?? void 0;
      }
    };
  }
}
const HOVERED_ICON_UI_ELEMENT_ID = "widgets-hovered-icon";
const HINT_REVEAL_ATTR = "hint-reveal";
const DEFAULT_SRC_ATTR = "default-src";
const HOVER_SRC_ATTR = "hover-src";
const HOVER_READY_CLASS = "widgets-hovered-icon--hover-ready";
const HINT_CLASS = "widgets-hovered-icon--hint";
const HINT_REVEAL_MARGIN = 12;
function revealInContainer(container, target, horizontal) {
  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const layoutSize = horizontal ? container.offsetWidth : container.offsetHeight;
  const visualSize = horizontal ? containerRect.width : containerRect.height;
  if (!layoutSize || !visualSize) {
    return;
  }
  const scale = visualSize / layoutSize;
  const scrollPosition = horizontal ? container.scrollLeft : container.scrollTop;
  const clientSize = horizontal ? container.clientWidth : container.clientHeight;
  const offset = horizontal ? (targetRect.left - containerRect.left) / scale - container.clientLeft : (targetRect.top - containerRect.top) / scale - container.clientTop;
  const start = scrollPosition + offset - HINT_REVEAL_MARGIN;
  const end = scrollPosition + offset + (horizontal ? targetRect.width : targetRect.height) / scale + HINT_REVEAL_MARGIN;
  let nextScrollPosition = scrollPosition;
  if (start < scrollPosition) {
    nextScrollPosition = start;
  } else if (end > scrollPosition + clientSize) {
    nextScrollPosition = Math.min(start, end - clientSize);
  }
  if (horizontal) {
    container.scrollLeft = nextScrollPosition;
  } else {
    container.scrollTop = nextScrollPosition;
  }
}
class HoveredIconUiElement extends UIElement {
  static #boundRoots = /* @__PURE__ */ new WeakSet();
  getId() {
    return HOVERED_ICON_UI_ELEMENT_ID;
  }
  getTemplate() {
    return `
            <div class="widgets-hovered-icon">
                <img
                    class="widgets-hovered-icon__image widgets-hovered-icon__image--default"
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                />
                <img
                    class="widgets-hovered-icon__image widgets-hovered-icon__image--hover"
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    loading="lazy"
                />
            </div>
        `;
  }
  onRender(container) {
    this.container = container.querySelector(".widgets-hovered-icon");
    this.defaultImage = container.querySelector(".widgets-hovered-icon__image--default");
    this.hoverImage = container.querySelector(".widgets-hovered-icon__image--hover");
    HoveredIconUiElement.#bindRoot(container.getRootNode());
    this.renderState();
  }
  getValue() {
    return {
      defaultSrc: this.defaultSrc,
      hoverSrc: this.hoverSrc
    };
  }
  setValue(_value) {
    this.renderState();
  }
  onAttributeUpdated(name, value) {
    if (name === DEFAULT_SRC_ATTR) {
      const previousDefaultSrc = this.defaultSrc;
      this.defaultSrc = typeof value === "string" ? value : "";
      if (!this.hoverSrc || this.hoverSrc === previousDefaultSrc) {
        this.hoverSrc = this.defaultSrc;
      }
      this.renderState();
    }
    if (name === HINT_REVEAL_ATTR) {
      const previousHintToken = this.hintToken;
      this.hintToken = value || 0;
      this.renderState();
      if (this.hintToken && this.hintToken !== previousHintToken) {
        requestAnimationFrame(() => this.#revealHint());
      }
    }
    if (name === HOVER_SRC_ATTR) {
      const previousHoverSrc = this.hoverSrc;
      this.hoverSrc = typeof value === "string" && value ? value : this.defaultSrc;
      if (this.hoverSrc !== previousHoverSrc) {
        this.#setImageSrc(this.hoverImage, "");
        this.container?.classList.remove(HOVER_READY_CLASS);
      }
      this.renderState();
    }
  }
  renderState() {
    if (!this.defaultImage || !this.hoverImage) {
      return;
    }
    this.container.classList.toggle(HINT_CLASS, !!this.hintToken);
    const defaultSrc = this.defaultSrc || "";
    const hoverSrc = this.hoverSrc || defaultSrc;
    this.#setImageSrc(this.defaultImage, defaultSrc);
    if (hoverSrc) {
      this.container.dataset.hoverSrc = hoverSrc;
    } else {
      delete this.container.dataset.hoverSrc;
    }
    if (this.hoverImage.getAttribute("src") && this.hoverImage.getAttribute("src") !== hoverSrc) {
      this.#setImageSrc(this.hoverImage, "");
      this.container.classList.remove(HOVER_READY_CLASS);
    }
  }
  #revealHint() {
    const item = this.container?.closest(".widgets-panel-item");
    if (!this.hintToken || !item?.isConnected) {
      return;
    }
    const row = item.closest(".widgets-category-row");
    const scrollable = item.closest(".ue-scrollable");
    if (row) {
      revealInContainer(row, item, true);
    }
    if (scrollable) {
      revealInContainer(scrollable, item, false);
    }
    if (item.getBoundingClientRect().width && this.reportedHintToken !== this.hintToken) {
      this.reportedHintToken = this.hintToken;
      this.api.sendEvent("widgets_hint_shown", { target: "widget_card" });
    }
  }
  static #bindRoot(root) {
    if (!root || HoveredIconUiElement.#boundRoots.has(root)) {
      return;
    }
    HoveredIconUiElement.#boundRoots.add(root);
    root.addEventListener("pointerover", (event) => HoveredIconUiElement.#requestHoverImage(event.target));
    root.addEventListener("focusin", (event) => HoveredIconUiElement.#requestHoverImage(event.target));
  }
  static #requestHoverImage(target) {
    const icon2 = target?.closest?.(".widgets-hovered-icon");
    const hoverSrc = icon2?.dataset.hoverSrc;
    const hoverImage = icon2?.querySelector?.(".widgets-hovered-icon__image--hover");
    if (!icon2 || !hoverImage || !hoverSrc) {
      return;
    }
    if (hoverImage.getAttribute("src") !== hoverSrc) {
      icon2.classList.remove(HOVER_READY_CLASS);
      hoverImage.addEventListener("load", () => icon2.classList.add(HOVER_READY_CLASS), { once: true });
      hoverImage.setAttribute("src", hoverSrc);
    }
    if (hoverImage.complete && hoverImage.getAttribute("src")) {
      icon2.classList.add(HOVER_READY_CLASS);
    }
  }
  #setImageSrc(image, src) {
    if (!src) {
      if (image.hasAttribute("src")) {
        image.removeAttribute("src");
      }
      return;
    }
    if (image.getAttribute("src") !== src) {
      image.setAttribute("src", src);
    }
  }
}
const NAV_HEADER_UI_ELEMENT_ID = "widgets-nav-header";
const NAV_HEADER_BACK_DIRECTION = "back";
const NAV_HEADER_BACK_NAME = "categoryBackHeader";
const NAV_HEADER_SCROLL_RESET_ATTR = "scroll-reset";
const LABEL_ATTR = "label";
const DIRECTION_ATTR = "direction";
class NavHeaderUiElement extends UIElement {
  getId() {
    return NAV_HEADER_UI_ELEMENT_ID;
  }
  getTemplate() {
    return `<div class="widgets-nav-header widgets-nav-header--empty"></div>`;
  }
  onRender(container) {
    this.root = container.querySelector(".widgets-nav-header");
    if (!container.closest(".widgets-category-section")) {
      this.direction = NAV_HEADER_BACK_DIRECTION;
    }
    this.root.addEventListener("click", () => this.#emitClick());
    this.renderState();
  }
  getValue() {
    return this.clickCount || 0;
  }
  setValue(value) {
    if (typeof value === "number") {
      this.clickCount = value;
    }
    this.renderState();
  }
  onAttributeUpdated(name, value) {
    if (name === LABEL_ATTR) {
      this.label = typeof value === "string" ? value : "";
      this.renderState();
    }
    if (name === DIRECTION_ATTR) {
      this.direction = value;
      this.renderState();
    }
    if (name === NAV_HEADER_SCROLL_RESET_ATTR) {
      this.#resetPanelScroll();
    }
  }
  renderState() {
    if (!this.root) {
      return;
    }
    const isBack = this.direction === NAV_HEADER_BACK_DIRECTION || !this.root.closest(".widgets-category-section");
    this.root.classList.toggle("widgets-nav-header--back", isBack);
    this.root.classList.toggle("widgets-nav-header--empty", !this.label);
    this.root.innerHTML = this.label ? this.#buildButtonMarkup(isBack) : "";
    if (this.label) {
      this.root.querySelector(".widgets-nav-header__label").textContent = this.label;
    }
  }
  #buildButtonMarkup(isBack) {
    const arrowMarkup = isBack ? `<svg class="widgets-nav-header__arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.3 5.3a1 1 0 01.07 1.31l-.08.1L6.98 9h8a1 1 0 01.12 2H7.04l2.25 2.22a1 1 0 01-1.31 1.5l-.1-.07L4.6 11.4a2 2 0 01-.13-2.7l.13-.14 3.29-3.28a1 1 0 011.41 0z"></path>
            </svg>` : `<svg class="widgets-nav-header__arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M8.94 13.36a1.5 1.5 0 002 .1l.12-.1 3.65-3.65a1 1 0 00-1.32-1.5l-.1.08L10 11.6l-3.3-3.3a1 1 0 00-1.31-.08l-.1.08a1 1 0 00-.08 1.32l.08.1 3.65 3.65z"></path>
            </svg>`;
    return `
            <button type="button" class="widgets-nav-header__button">
                ${arrowMarkup}
                <span class="widgets-nav-header__label"></span>
            </button>
        `;
  }
  #emitClick() {
    if (!this.label) {
      return;
    }
    this.clickCount = (this.clickCount || 0) + 1;
    this.api.triggerValueChange(this.clickCount);
  }
  #resetPanelScroll() {
    const panel = this.root?.closest(".widgets-panel");
    if (!panel) {
      return;
    }
    const scrollable = panel.querySelector(".ue-scrollable");
    if (scrollable) {
      scrollable.scrollTop = 0;
    }
    panel.querySelectorAll(".widgets-category-row").forEach((row) => row.scrollLeft = 0);
  }
}
const panelStyles = `/*Widgets Panel*/
.widgets-panel-item .widget-icon {
    display: block;
    width: 100%;
}

.widgets-panel-item .widgets-hovered-icon {
    position: relative;
    display: block;
    width: 100%;
    height: 95px;
    border-radius: 10px;
    overflow: hidden;
    vertical-align: top;
}

.widgets-panel-item .widgets-hovered-icon::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 10px;
    pointer-events: none;
}

.widgets-panel-item .widgets-hovered-icon__image {
    position: absolute;
    height: 100%;
    transform: translate(-50%, -50%);
    left: 50%;
    top: 50%;
}

.widgets-panel-item .widgets-hovered-icon__image--default {
    opacity: 1;
}

.widgets-panel-item .widgets-hovered-icon__image--hover {
    opacity: 0;
}

.widgets-panel-item .widgets-hovered-icon--hover-ready:hover .widgets-hovered-icon__image--default,
.widgets-panel-item .widgets-hovered-icon--hover-ready:focus-within .widgets-hovered-icon__image--default {
    opacity: 0;
}

.widgets-panel-item .widgets-hovered-icon--hover-ready:hover .widgets-hovered-icon__image--hover,
.widgets-panel-item .widgets-hovered-icon--hover-ready:focus-within .widgets-hovered-icon__image--hover {
    opacity: 1;
}

/*Deep-link hint (DS-557): ring + halo on the widget opened from the widgets landing*/
@keyframes widgets-hint-halo {

    0%,
    100% {
        box-shadow: 0 0 0 2px var(--widgets-hint-color), 0 0 0 6px var(--widgets-hint-halo-color), 0 15px 35px -5px rgba(0, 0, 0, 0.1);
    }

    50% {
        box-shadow: 0 0 0 2px var(--widgets-hint-color), 0 0 0 12px transparent, 0 15px 35px -5px rgba(0, 0, 0, 0.1);
    }
}

.widgets-panel-item .widgets-hovered-icon--hint {
    --widgets-hint-color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    --widgets-hint-halo-color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 0.22);
    box-shadow: 0 0 0 2px var(--widgets-hint-color), 0 15px 35px -5px rgba(0, 0, 0, 0.1);
    animation: widgets-hint-halo 1.8s ease-in-out infinite;
}

.widgets-panel-item:has(.widgets-hovered-icon--hint) .info-wrapper ue-label .label {
    color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), calc(var(--ue-primary-color_l, 50%) - 10%), 1);
    font-weight: 500;
}

/*The row scrolls horizontally, so it clips vertically: give the halo room above the highlighted widget*/
.widgets-category-row:not(.widgets-category-row--full):has(.widgets-hovered-icon--hint) {
    padding-top: 12px;
    margin-top: -12px;
}

@media (prefers-reduced-motion: reduce) {
    .widgets-panel-item .widgets-hovered-icon--hint {
        animation: none;
    }
}

.widgets-panel-item .block-thumb {
    padding: 0;
    overflow: hidden;
    border-radius: 10px;
}

.widgets-panel {
    height: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.widgets-panel-content {
    flex: 1;
    overflow: hidden;
}

.widgets-panel-content .ue-scrollable-content {
    padding: 0 20px;
}

.widgets-panel-content ue-ui-form {
    margin-top: 2px;
}

/*Zeplin: widget caption — 12px, #787878, centered under the tile*/
.widgets-panel-item .info-wrapper {
    display: flex;
    justify-content: center;
    margin: 12px 0 20px;
    padding: 0;
}

.widgets-panel-item .info-wrapper ue-label .label {
    font-size: 12px;
    line-height: 16px;
    color: hsla(var(--ue-font-color_h, 0),
            var(--ue-font-color_s, 0%),
            var(--ue-font-color_l, 33.33%),
            0.85);
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
}

.widgets-panel-item .widget-name {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    line-height: 20px;
}

.widgets-panel-filter-container {
    margin-top: 0;
    padding: 0 15px 15px;
}

.widgets-panel-separator {
    padding-top: 1px;
    margin: 0 -20px;
}

/*Widget categories*/
.widgets-nav-header--empty {
    display: none;
}

.widgets-category-section {
    padding: 0 20px;
    margin: 0 -20px;
    border-top: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
}

/*Zeplin: category header — a 36px row, 14px regular #555555, chevron in a 20px box after the text*/
.widgets-nav-header__button {
    display: flex;
    align-items: center;
    gap: 4px;
    width: 100%;
    min-height: 36px;
    padding: 0;
    border: 0;
    background: none;
    color: hsla(var(--ue-font-color_h, 0),
            var(--ue-font-color_s, 0%),
            var(--ue-font-color_l, 33.33%),
            var(--ue-font-color_t, 1));
    font: inherit;
    font-size: 14px;
    font-weight: normal;
    text-align: left;
    cursor: pointer;
}

.widgets-nav-header__arrow {
    flex: none;
    box-sizing: border-box;
    display: block;
    width: 20px;
    height: 20px;
}

.widgets-nav-header:not(.widgets-nav-header--back) .widgets-nav-header__arrow {
    order: 1;
    transform: rotate(-90deg);
}

.widgets-nav-header__label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.widgets-nav-header__button:hover {
    color: hsla(var(--ue-font-color_h, 0),
            var(--ue-font-color_s, 0%),
            var(--ue-font-color_l, 33.33%),
            var(--ue-font-color_t, 1));
}

/*Zeplin: the opened-category header sticks to the top with a hairline below.
  The sticky sits on the ue-extension-input wrapper: the header itself is as tall as the wrapper,
  so sticking the header inside it would give it no room to stick.*/
.widgets-panel-content ue-extension-input:has(> .widgets-nav-header--back:not(.widgets-nav-header--empty)) {
    /*custom elements default to inline, and position:sticky does not apply to inline boxes*/
    display: block;
    position: sticky;
    top: 0;
    /*above the widget tiles: .widgets-panel-item carries the editor's position:relative + z-index:1*/
    z-index: 2;
}

.widgets-nav-header--back {
    margin: 0 -20px;
    padding: 0 20px;
    background: hsla(var(--ue-option-panel-background-color_h, 0),
            var(--ue-option-panel-background-color_s, 0%),
            var(--ue-option-panel-background-color_l, 100%),
            var(--ue-option-panel-background-color_t, 1));
}

.widgets-nav-header--back .widgets-nav-header__button {
    gap: 12px;
}

/*Zeplin: main list row — 140x95 tiles, 15px gap, horizontal scroll*/
.widgets-category-row {
    display: flex;
    gap: 15px;
    overflow-x: auto;
    overflow-y: hidden;
    margin: 0 -20px;
    padding: 0 20px;
}

/*Horizontal scroll of widget and layout tiles: a thin scrollbar shown on hover*/
.widgets-category-row,
.widgets-layouts-strip {
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
}

.widgets-category-row::-webkit-scrollbar,
.widgets-layouts-strip::-webkit-scrollbar {
    height: 4px;
}

.widgets-category-row::-webkit-scrollbar-thumb,
.widgets-layouts-strip::-webkit-scrollbar-thumb {
    border-radius: 2px;
    background: transparent;
}

.widgets-category-row:hover,
.widgets-layouts-strip:hover {
    scrollbar-color: var(--ue-input-hover-color, rgba(0, 0, 0, 0.1)) transparent;
}

.widgets-category-row:hover::-webkit-scrollbar-thumb,
.widgets-layouts-strip:hover::-webkit-scrollbar-thumb {
    background: var(--ue-input-hover-color, rgba(0, 0, 0, 0.1));
}

.widgets-category-row>ue-ui-form {
    flex: 0 0 auto;
    width: 140px;
}

.widgets-category-row .widgets-panel-item .info-wrapper {
    margin: 12px 0 8px;
}

/*Full-width list: inside an opened category (the back header carries a label) or for an unlabeled group*/
.widgets-panel:has(.widgets-nav-header--back:not(.widgets-nav-header--empty)) .widgets-category-row,
.widgets-category-row--full {
    display: block;
    overflow: visible;
    margin: 0;
    padding: 12px 0 0;
}

.widgets-panel:has(.widgets-nav-header--back:not(.widgets-nav-header--empty)) .widgets-category-row>ue-ui-form,
.widgets-category-row--full>ue-ui-form {
    width: auto;
}

/*Zeplin: opened category and unlabeled group — full-width 21:10 tiles*/
.widgets-panel:has(.widgets-nav-header--back:not(.widgets-nav-header--empty)) .widgets-panel-item .widgets-hovered-icon,
.widgets-category-row--full .widgets-panel-item .widgets-hovered-icon {
    height: auto;
    aspect-ratio: 21 / 10;
}

.widgets-panel:has(.widgets-nav-header--back:not(.widgets-nav-header--empty)) .widgets-panel-item .info-wrapper,
.widgets-category-row--full .widgets-panel-item .info-wrapper {
    margin: 12px 0 24px;
}

.widgets-panel:has(.widgets-nav-header--back:not(.widgets-nav-header--empty)) .widgets-panel-item .info-wrapper ue-label .label {
    font-size: 14px;
}

.widgets-category-section:not(:has(.widgets-panel-item)) {
    display: none;
}

/*AI panel*/
#settings_widgetsAi_content .ue-scrollable-content {
    display: flex;
    width: 100%;
    flex-direction: column;
}

.ui-editor-widgets-ai-panel-control {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
}

/*Editor color picker of a settings card in the chat: over the bottom of the chat, where its newest messages are;
  the chat itself is a ChatKit iframe, so the picker cannot be placed next to the card control*/
.widgets-settings-color-layer {
    position: absolute;
    bottom: 9px;
    right: 9px;
    left: 9px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
    border-radius: 6px;
    background: hsla(var(--ue-option-panel-background-color_h, 0),
            var(--ue-option-panel-background-color_s, 0%),
            var(--ue-option-panel-background-color_l, 100%),
            var(--ue-option-panel-background-color_t, 1));
    box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.2);
}

/*The AI panel UI element is rendered in the ue-extension-input wrapper*/
.ui-editor-widgets-ai-panel-control > ue-extension-input {
    flex: 1 1 auto;
    min-height: 0;
}

/*Zeplin: the data storage block opens right under the header, in place of the layouts strip; the chat stays under it.
  The strip is only hidden, so it comes back as it was.*/
.widgets-storage-block {
    display: none;
}

.widgets-storage-block-open .widgets-layouts-strip-container,
.widgets-storage-block-open .widgets-layout-question {
    display: none;
}

.widgets-storage-block-open .widgets-storage-block {
    display: block;
    flex: 0 0 auto;
    order: -1;
}

/*Zeplin: the block has the waves and the bottom line of the layouts strip it replaces*/
.widgets-storage-block {
    position: relative;
    isolation: isolate;
    border-bottom: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
}

.widgets-storage-block::before {
    z-index: -1;
}

/*Focused only to take Escape after the menu that opened it is closed*/
.widgets-storage-block:focus {
    outline: none;
}

#ui-editor-widgets-ai-panel-container {
    height: calc(100% - 9px);
    padding: 0px 9px;
}

.widgets-ai-panel-layout {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.widgets-ai-panel-layout .widgets-ai-disclaimer {
    flex: 0 0 auto;
}

.widgets-ai-panel-layout .widgets-ai-disclaimer .ai-disclaimer-message {
    padding: 10px 20px;
}

.widgets-ai-panel-layout .ai-disclaimer-short .ai-disclaimer-message {
    /* Compact ChatKit already leaves 9px below its composer. */
    padding-top: 0;
    padding-bottom: 9px;
}

/*ChatKit supplies the space below the composer; the disclaimer supplies the panel's bottom inset.*/
.widgets-ai-panel-layout #ui-editor-widgets-ai-panel-container {
    flex: 1 0 220px;
    height: auto;
    min-height: 220px;
    padding: 0 12px;
}

/*Zeplin: layouts strip — 15px 20px padding, 110x75 tiles 15px apart, waves in the background.
  The waves sit on a wrapper: on the scrolling strip itself they would scroll away with the tiles.*/
.widgets-layouts-strip-container {
    position: relative;
    flex: 0 0 auto;
}

.widgets-layouts-strip-container::before,
.widgets-storage-block::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-color: hsla(var(--ue-font-color_h, 0), var(--ue-font-color_s, 0%), var(--ue-font-color_l, 33.33%), 0.05);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='14'%3E%3Cpath d='M0 7C23 2 47 2 70 7S117 12 140 7' fill='none' stroke='%23000'/%3E%3C/svg%3E") repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='14'%3E%3Cpath d='M0 7C23 2 47 2 70 7S117 12 140 7' fill='none' stroke='%23000'/%3E%3C/svg%3E") repeat;
}

.widgets-layouts-strip {
    position: relative;
    display: flex;
    gap: 15px;
    padding: 15px 20px;
    overflow-x: auto;
    overflow-y: hidden;
    border-bottom: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
}

.widgets-layouts-strip[hidden] {
    display: none;
}

.widgets-layout-tile {
    display: flex;
    flex: 0 0 110px;
    flex-direction: column;
    gap: 7px;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    text-align: center;
    cursor: pointer;
    color: hsla(var(--ue-font-color_h, 0), var(--ue-font-color_s, 0%), var(--ue-font-color_l, 33.33%), 0.85);
}

.widgets-layout-tile:disabled {
    cursor: default;
    opacity: 0.5;
}

.widgets-layout-tile__preview {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 75px;
    overflow: hidden;
    border-radius: 10px;
    background-color: hsla(var(--ue-option-panel-background-color_h, 0), var(--ue-option-panel-background-color_s, 0%), var(--ue-option-panel-background-color_l, 100%), var(--ue-option-panel-background-color_t, 1));
}

/*Zeplin: the tile border is a 2px inner shadow; an overlay keeps it above the thumbnail*/
.widgets-layout-tile__preview::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    box-shadow: inset 0 0 0 2px var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
}

.widgets-layout-tile__preview img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.widgets-layout-tile:not(:disabled):hover .widgets-layout-tile__preview::after {
    box-shadow: inset 0 0 0 2px var(--ue-input-hover-color, rgba(0, 0, 0, 0.1));
}

.widgets-layout-tile--selected .widgets-layout-tile__preview::after,
.widgets-layout-tile--selected:not(:disabled):hover .widgets-layout-tile__preview::after {
    box-shadow: inset 0 0 0 2px hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
}

.widgets-layout-tile:focus-visible {
    outline: none;
}

.widgets-layout-tile:focus-visible .widgets-layout-tile__preview {
    outline: 2px solid hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    outline-offset: 1px;
}

.widgets-layout-tile__name {
    display: -webkit-box;
    overflow: hidden;
    font-size: 12px;
    line-height: 14px;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

/*Question whether to carry design changes to the chosen layout; no Zeplin design yet*/
.widgets-layout-question {
    position: relative;
    flex: 0 0 auto;
    padding: 12px 36px 12px 12px;
    border-bottom: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
    color: hsla(var(--ue-font-color_h, 0), var(--ue-font-color_s, 0%), var(--ue-font-color_l, 33.33%), var(--ue-font-color_t, 1));
    font-size: 13px;
    line-height: 18px;
}

.widgets-layout-question[hidden] {
    display: none;
}

.widgets-layout-question__text {
    margin: 0 0 10px;
}

.widgets-layout-question__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.widgets-layout-question__button,
.widgets-layout-question__close {
    border: 1px solid var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
    border-radius: 4px;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
}

.widgets-layout-question__button {
    padding: 5px 12px;
}

.widgets-layout-question__button--primary {
    border-color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    background-color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    color: #ffffff;
}

.widgets-layout-question__close {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
    padding: 0;
    border: none;
    font-size: 18px;
    line-height: 24px;
}

.widgets-layout-question__button:hover,
.widgets-layout-question__close:hover {
    border-color: hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
}

.widgets-layout-question__button:focus-visible,
.widgets-layout-question__close:focus-visible {
    outline: 2px solid hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    outline-offset: 1px;
}

/*Zeplin: layouts toggle in the settings panel header — a flat 34px icon button like its neighbours, the margin
  stands for their 2px border wrapper; the pressed state is the editor's pressed button background*/
.widgets-layouts-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    margin: 2px;
    padding: 0;
    border: none;
    border-radius: 10px;
    background: none;
    cursor: pointer;
}

.widgets-layouts-toggle:hover {
    background-color: hsla(var(--ue-secondary-color_h, 0), var(--ue-secondary-color_s, 0%), calc(var(--ue-secondary-color_l, 100%) - 2%), var(--ue-secondary-color_t, 1));
}

.widgets-layouts-toggle[aria-pressed="true"] {
    background-color: hsla(var(--ue-secondary-color_h, 0), calc(var(--ue-secondary-color_s, 0%) + 3%), calc(var(--ue-secondary-color_l, 100%) - 7%), var(--ue-secondary-color_t, 1));
}

/*Zeplin: while the strip is shown, the header line has an ear under the pressed toggle that points at it;
  the same ear points at the panel menu toggle while the data storage block is open. The ear is the editor's
  popover pointer in its own size, centered under the toggle (its static position in the flex container),
  standing on the header line over the border and over the toggle, so its tip cuts into the toggle background.
  The header is not a stacking context, the panel menu dropdown has to stay over the panel*/
ue-header-control-panel:has(.widgets-layouts-toggle, .widgets-panel-menu) {
    position: relative;
}

.widgets-layouts-toggle-wrapper {
    display: flex;
    justify-content: center;
}

.widgets-header-ear {
    display: none;
    position: absolute;
    bottom: -1px;
    pointer-events: none;
}

.widgets-header-ear svg {
    display: block;
    width: 48px;
    height: 14px;
    fill: hsla(var(--ue-option-panel-background-color_h, 0),
            var(--ue-option-panel-background-color_s, 0%),
            var(--ue-option-panel-background-color_l, 100%),
            var(--ue-option-panel-background-color_t, 1));
    color: var(--ue-panels-border-color, rgba(0, 0, 0, 0.07));
}

.widgets-layouts-toggle[aria-pressed="true"] ~ .widgets-header-ear,
.widgets-panel-menu[data-storage-open="true"] .widgets-header-ear {
    display: block;
}

.widgets-layouts-toggle:focus-visible {
    outline: 2px solid hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    outline-offset: -2px;
}

/*Zeplin: panel menu in the settings panel header — a flat icon button like the layouts toggle,
  with a storage indicator dot: red while a needed storage is not chosen, green once it is.*/
/*Not positioned and centered: the ear under the toggle takes its static position, see the layouts toggle ear*/
.widgets-panel-menu {
    display: flex;
    justify-content: center;
}

.widgets-panel-menu__toggle {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    margin: 2px;
    padding: 0;
    border: none;
    border-radius: 10px;
    background: none;
    cursor: pointer;
}

.widgets-panel-menu__toggle:hover,
.widgets-panel-menu__toggle[aria-expanded="true"] {
    background-color: hsla(var(--ue-secondary-color_h, 0), var(--ue-secondary-color_s, 0%), calc(var(--ue-secondary-color_l, 100%) - 2%), var(--ue-secondary-color_t, 1));
}

.widgets-panel-menu__toggle:focus-visible {
    outline: 2px solid hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    outline-offset: -2px;
}

.widgets-panel-menu[data-storage-state="missing"] .widgets-panel-menu__toggle::after,
.widgets-panel-menu[data-storage-state="chosen"] .widgets-panel-menu__toggle::after {
    content: '';
    position: absolute;
    top: 4px;
    right: 4px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
}

.widgets-panel-menu[data-storage-state="missing"] .widgets-panel-menu__toggle::after {
    background-color: hsla(var(--ue-danger-color_h, 2), var(--ue-danger-color_s, 77%), var(--ue-danger-color_l, 64%), var(--ue-danger-color_t, 1));
}

.widgets-panel-menu[data-storage-state="chosen"] .widgets-panel-menu__toggle::after {
    background-color: hsla(var(--ue-success-color_h, 129), var(--ue-success-color_s, 60%), var(--ue-success-color_l, 50%), var(--ue-success-color_t, 1));
}

/*Fixed, so the settings panel header does not clip it; the items take the editor's .menu look*/
.widgets-panel-menu__dropdown {
    position: fixed;
    z-index: 1000;
    width: 220px;
    border-radius: 10px;
    background-color: hsla(var(--ue-option-panel-background-color_h, 0), var(--ue-option-panel-background-color_s, 0%), var(--ue-option-panel-background-color_l, 100%), var(--ue-option-panel-background-color_t, 1));
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
}

.widgets-panel-menu__dropdown[hidden] {
    display: none;
}

.widgets-panel-menu__dropdown .menu {
    grid-template-columns: minmax(0, 1fr);
}

.widgets-panel-menu__dropdown .menu-item {
    width: 100%;
    min-width: 0;
    border: none;
    background: none;
    color: inherit;
    text-align: left;
}

.widgets-panel-menu__dropdown .menu-item[hidden] {
    display: none;
}

.widgets-panel-menu__dropdown .menu-item:disabled {
    opacity: 0.5;
    cursor: default;
}

.widgets-panel-menu__dropdown .menu-item:focus-visible {
    outline: 2px solid hsla(var(--ue-primary-color_h, 129), var(--ue-primary-color_s, 60%), var(--ue-primary-color_l, 50%), 1);
    outline-offset: -2px;
}

.widgets-panel-menu__dropdown .menu-item-text {
    flex: 1 1 auto;
    min-width: 0;
}

.widgets-panel-menu__storage-name {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 12px;
    line-height: 16px;
    color: hsla(var(--ue-font-color_h, 0), var(--ue-font-color_s, 0%), var(--ue-font-color_l, 33.33%), 0.6);
}

.widgets-panel-menu[data-storage-state="missing"] .widgets-panel-menu__storage-icon {
    color: hsla(var(--ue-danger-color_h, 2), var(--ue-danger-color_s, 77%), var(--ue-danger-color_l, 64%), var(--ue-danger-color_t, 1));
}

.widgets-panel-menu[data-storage-state="chosen"] .widgets-panel-menu__storage-icon {
    color: hsla(var(--ue-success-color_h, 129), var(--ue-success-color_s, 60%), var(--ue-success-color_l, 50%), var(--ue-success-color_t, 1));
}
`;
const DEFAULT_CATEGORY_ID = "UTILITY_CONTENT";
const WIDGET_CATEGORIES = [
  { id: DEFAULT_CATEGORY_ID, label: "Utility / Content" },
  { id: "FORMS", label: "Forms" },
  { id: "GAMIFICATION", label: "Gamification" },
  { id: "ECOMMERCE", label: "eCommerce" },
  { id: "PERSONALIZED_IMAGES", label: "Personalized Images" }
];
const KNOWN_CATEGORY_IDS = new Set(WIDGET_CATEGORIES.map((category) => category.id));
function resolveCategoryId(widget) {
  return KNOWN_CATEGORY_IDS.has(widget.category) ? widget.category : DEFAULT_CATEGORY_ID;
}
function groupWidgetsByCategory(widgetsConfig2) {
  if (!widgetsConfig2.length) {
    return [];
  }
  if (widgetsConfig2.every((widget) => !widget.category)) {
    return [{ id: null, label: null, widgets: [...widgetsConfig2] }];
  }
  return WIDGET_CATEGORIES.map((category) => ({
    ...category,
    widgets: widgetsConfig2.filter((widget) => resolveCategoryId(widget) === category.id)
  })).filter((category) => category.widgets.length);
}
function normalizeWidgetName(name) {
  return typeof name === "string" ? name.trim().replace(/\s+/g, " ").toLocaleLowerCase() : "";
}
function getWidgetNames(widget, translate) {
  const localizedNames = Object.values(widget.translations || {}).map((translations2) => translations2?.[widget.name]);
  return [widget.name, translate?.(widget.name), ...localizedNames];
}
function findWidgetByName(widgetsConfig2, widgetName, translate) {
  const query = normalizeWidgetName(widgetName);
  if (!query) {
    return null;
  }
  return widgetsConfig2.find((widget) => getWidgetNames(widget, translate).some((name) => normalizeWidgetName(name) === query)) || null;
}
const INITIAL_WIDGETS_PER_CATEGORY = 3;
const HINT_HIGHLIGHTED_ATTR = "hintHighlighted";
function buildCategorySection(category) {
  const rowClass = category.id ? "widgets-category-row" : "widgets-category-row widgets-category-row--full";
  return `
        <div class="widgets-category-section">
            <${NAV_HEADER_UI_ELEMENT_ID} name="${category.headerName}"></${NAV_HEADER_UI_ELEMENT_ID}>

            <${UIElementType.REPEATABLE} name="${category.widgetsName}" class="${rowClass}">
                <div class="widgets-panel-item">
                    <${UIElementType.DRAGGABLE_BLOCK} name="widgetDraggableBlock">
                        <${HOVERED_ICON_UI_ELEMENT_ID} name="widgetIcon" class="widget-icon"></${HOVERED_ICON_UI_ELEMENT_ID}>
                    </${UIElementType.DRAGGABLE_BLOCK}>

                    <div class="info-wrapper">
                        <div class="hint-container">
                            <${UIElementType.LABEL} name="widgetName"></${UIElementType.LABEL}>
                        </div>
                    </div>
                </div>
            </${UIElementType.REPEATABLE}>
        </div>
    `;
}
class WidgetsPanelBuilder {
  static buildWidgetsPanel(widgetsConfig2, analyticsContext2 = { getFromDeeplink: () => false }) {
    const CATEGORIES = groupWidgetsByCategory(widgetsConfig2).map((category, index) => ({
      ...category,
      headerName: `category${index}Header`,
      widgetsName: `category${index}Widgets`
    }));
    return class extends ModulesPanelTab {
      #rendered = false;
      #scrollResetCounter = 0;
      #hintWidgetId = null;
      #hintRevealToken = 0;
      isEnabled() {
        return true;
      }
      getId() {
        return "widgets-panel";
      }
      getIcon() {
        return "widgetsPanelIcon";
      }
      getTabIndex() {
        return 1;
      }
      getName() {
        return this.api.translate("Widgets");
      }
      getTemplate() {
        return `
                    <div class="widgets-panel">
                        <div class="widgets-panel-filter-container">
                            <${UIElementType.TEXT} name="searchFilter"></${UIElementType.TEXT}>
                        </div>

                        <div class="widgets-panel-separator"></div>

                        <div class="widgets-panel-content">
                            <${UIElementType.SCROLLABLE}>
                                <${NAV_HEADER_UI_ELEMENT_ID} name="${NAV_HEADER_BACK_NAME}"></${NAV_HEADER_UI_ELEMENT_ID}>

                                <div class="module-list-empty" name="emptyWidgetsContainer">${this.api.translate("No widgets found")}</div>

                                ${CATEGORIES.map(buildCategorySection).join("")}
                            </${UIElementType.SCROLLABLE}>
                        </div>
                    </div>
                `;
      }
      onRender() {
        this.widgetsDragDisabled = !this.#canDropWidgets(this.api.getUserPermissions());
        this.api.onUserPermissionsUpdated((permissions) => {
          this.widgetsDragDisabled = !this.#canDropWidgets(permissions);
          this.#applyState();
        });
        this.api.onValueChanged("searchFilter", (val) => {
          this.searchFilter = val;
          if (val?.trim()) {
            this.#hintWidgetId = null;
          }
          this.#applyState();
        });
        this.api.setUIEAttribute("searchFilter", "placeholder", this.api.translate("Search by name"));
        this.api.setUIEAttribute(NAV_HEADER_BACK_NAME, "direction", NAV_HEADER_BACK_DIRECTION);
        this.api.onValueChanged(NAV_HEADER_BACK_NAME, () => this.#openCategory(null));
        CATEGORIES.filter((category) => category.id).forEach((category) => {
          this.api.onValueChanged(category.headerName, () => this.#openCategory(category.id));
        });
        if (this.#rendered) {
          this.#resetState();
          return;
        }
        this.#rendered = true;
        this.#resetState({ widgetsLimit: INITIAL_WIDGETS_PER_CATEGORY, resetInput: false });
        requestAnimationFrame(() => setTimeout(() => this.#applyState()));
      }
      /**
       * Highlights the widget matching `widgetName` in any locale (deep link from the widgets landing).
       * Called by the editor host; returns the id of the highlighted widget or null when none matches.
       */
      setHintWidget(widgetName) {
        const widget = findWidgetByName(widgetsConfig2, widgetName, (key) => this.api.translate(key));
        this.#hintWidgetId = widget?.widgetId || null;
        this.#revealHintWidget();
        return this.#hintWidgetId;
      }
      setAnalyticsContext(getFromDeeplink) {
        analyticsContext2.getFromDeeplink = getFromDeeplink || (() => false);
      }
      clearHintWidget() {
        this.#hintWidgetId = null;
        if (this.#rendered) {
          this.#applyState();
        }
      }
      #revealHintWidget() {
        if (this.#hintWidgetId) {
          this.#hintRevealToken++;
        }
        if (this.#rendered) {
          this.#applyState();
        }
      }
      #resetState({ widgetsLimit, resetInput = true } = {}) {
        const shouldResetInput = resetInput && !!this.searchFilter;
        this.activeCategoryId = null;
        this.searchFilter = "";
        if (shouldResetInput) {
          this.api.updateValues({ searchFilter: "" });
        }
        this.api.setUIEAttribute(NAV_HEADER_BACK_NAME, NAV_HEADER_SCROLL_RESET_ATTR, ++this.#scrollResetCounter);
        if (this.#hintWidgetId) {
          this.#hintRevealToken++;
        }
        this.#applyState({ widgetsLimit });
      }
      #openCategory(categoryId) {
        this.activeCategoryId = categoryId;
        this.#applyState();
      }
      #applyState({ widgetsLimit } = {}) {
        const activeCategory = this.activeCategoryId ? CATEGORIES.find((category) => category.id === this.activeCategoryId) : null;
        const visibleWidgets = CATEGORIES.map((category) => !activeCategory || category === activeCategory ? this.#getFilteredWidgetsConfig(category.widgets, this.searchFilter) : []);
        const renderedWidgets = widgetsLimit ? visibleWidgets.map((widgets2) => widgets2.slice(0, widgetsLimit)) : visibleWidgets;
        this.api.updateValues(CATEGORIES.reduce((values, category, index) => {
          values[category.widgetsName] = renderedWidgets[index].map((w) => {
            return {
              widgetName: this.api.translate(w.name)
            };
          });
          return values;
        }, {}));
        CATEGORIES.forEach((category, index) => {
          this.#applyWidgetAttributes(category.widgetsName, renderedWidgets[index]);
        });
        CATEGORIES.forEach((category, index) => {
          const showHeader = !!category.id && !activeCategory && !!visibleWidgets[index].length;
          this.api.setUIEAttribute(
            category.headerName,
            "label",
            showHeader ? this.api.translate(category.label) : ""
          );
        });
        this.api.setUIEAttribute(
          NAV_HEADER_BACK_NAME,
          "label",
          activeCategory ? this.api.translate(activeCategory.label) : ""
        );
        this.api.setVisibility("emptyWidgetsContainer", visibleWidgets.every((widgets2) => !widgets2.length));
      }
      #applyWidgetAttributes(widgetsName, widgets2) {
        for (let i = 0; i < widgets2.length; i++) {
          const isHintWidget = !!this.#hintWidgetId && widgets2[i].widgetId === this.#hintWidgetId;
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock`, UEAttr.DRAGGABLE_BLOCK.blockId, widgets2[i].widgetId);
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock`, UEAttr.DEFAULT.disabled, this.widgetsDragDisabled);
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock`, HINT_HIGHLIGHTED_ATTR, isHintWidget);
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock.widgetIcon`, "default-src", widgets2[i].iconUrl);
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock.widgetIcon`, "hover-src", widgets2[i].hoverIconUrl || widgets2[i].iconUrl);
          this.api.setUIEAttribute(`${widgetsName}[${i}].widgetDraggableBlock.widgetIcon`, HINT_REVEAL_ATTR, isHintWidget ? this.#hintRevealToken : 0);
        }
      }
      #canDropWidgets(permissions) {
        return permissions?.content?.write === true && permissions?.content?.textOnly !== true;
      }
      #getFilteredWidgetsConfig(widgets2, val) {
        return val ? widgets2.filter((w) => this.api.translate(w.name)?.toLowerCase().trim().includes(val.toLowerCase().trim())) : widgets2;
      }
    };
  }
}
const ICON_DATA_URI$4 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';
const buildWidgetConfig$2 = (id, name, category) => ({
  widgetId: id,
  type: "BLOCK",
  name,
  category,
  iconUrl: ICON_DATA_URI$4,
  hoverIconUrl: ICON_DATA_URI$4,
  allowInnerBlocksSelection: false,
  showAmpOnlyForBothMimeTypeView: false,
  hasDataService: false,
  initialJsonConfig: {},
  initialTemplate: `<div data-widget="${id}"></div>`
});
const widgetsConfig$3 = [
  buildWidgetConfig$2("22222222-2222-2222-2222-222222222222", "Wheel of Fortune", "GAMIFICATION"),
  buildWidgetConfig$2("11111111-1111-1111-1111-111111111111", "List", "UTILITY_CONTENT"),
  buildWidgetConfig$2("33333333-3333-3333-3333-333333333333", "Poll", "FORMS"),
  buildWidgetConfig$2("44444444-4444-4444-4444-444444444444", "Puzzle Quiz", "GAMIFICATION")
];
const extensionBuilder$3 = new ExtensionBuilder$1().addStyles(panelStyles).addModulesPanelTab(WidgetsPanelBuilder.buildWidgetsPanel(widgetsConfig$3)).addUiElement(HoveredIconUiElement).addUiElement(NavHeaderUiElement);
widgetsConfig$3.forEach((widgetConfig2) => extensionBuilder$3.addBlock(WidgetsBlockBuilder.buildBlock(widgetConfig2)));
const widgetsCategoriesPanel = extensionBuilder$3.build();
class ChatKitAttachmentsManager {
  composerAttachments = [];
  /**
   * Initializes attachment manager dependencies and endpoint URLs.
   */
  constructor({
    attachmentsRegisterUrl,
    makeRequest,
    getChatKitElement
  }) {
    this.attachmentsRegisterUrl = attachmentsRegisterUrl;
    this.makeRequest = makeRequest;
    this.getChatKitElement = getChatKitElement;
  }
  /**
   * Registers an image attachment and adds it to the ChatKit composer.
   */
  async attachImage(imageAttachment) {
    if (!imageAttachment) {
      return;
    }
    const chatKitElement = this.getChatKitElement();
    if (typeof chatKitElement?.setComposerValue !== "function") {
      return;
    }
    try {
      const attachment = await this.#registerImageAttachment(imageAttachment);
      this.#addComposerAttachment(attachment);
      await chatKitElement.setComposerValue({
        attachments: this.composerAttachments,
        selectedToolId: null
      });
      chatKitElement.focusComposer?.();
    } catch (e) {
      console.error("[chatkit.attachImage.error]", e);
    }
  }
  /**
   * Clears tracked composer attachments and selected composer tool.
   */
  reset() {
    this.composerAttachments = [];
    Promise.resolve(this.getChatKitElement()?.setComposerValue({
      attachments: [],
      selectedToolId: null
    })).catch((e) => console.error("[chatkit.cancelComposer.error]", e));
  }
  cancel() {
    Promise.resolve(this.getChatKitElement()?.setComposerValue({
      attachments: this.composerAttachments,
      selectedToolId: null
    })).catch((e) => console.error("[chatkit.cancelComposer.error]", e));
  }
  deleteAttachment(attachmentId) {
    this.composerAttachments = this.composerAttachments.filter(({ id }) => id !== attachmentId);
    Promise.resolve(this.getChatKitElement()?.setComposerValue({
      attachments: this.composerAttachments,
      selectedToolId: null
    }));
  }
  /**
   * Registers image metadata with the attachments endpoint and returns the created attachment.
   */
  async #registerImageAttachment(imageAttachment) {
    const response = await this.makeRequest({
      url: this.attachmentsRegisterUrl,
      options: {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(this.#createImageAttachmentRegistrationPayload(imageAttachment))
      }
    });
    if (!response.ok) {
      throw new Error(`Failed to register image attachment`);
    }
    const attachment = await response.json();
    if (!this.#isValidAttachment(attachment)) {
      throw new Error("Invalid image attachment registration response");
    }
    return attachment;
  }
  /**
   * Builds the payload used to register an image attachment.
   */
  #createImageAttachmentRegistrationPayload(imageAttachment) {
    return {
      type: "image",
      name: this.#getImageName(imageAttachment),
      mime_type: "image/*",
      preview_url: imageAttachment.url,
      metadata: this.#createImageAttachmentMetadata(imageAttachment)
    };
  }
  /**
   * Creates optional metadata describing the original image attachment.
   */
  #createImageAttachmentMetadata(imageAttachment) {
    return {
      original_url: imageAttachment.url,
      ...imageAttachment.originalName ? { original_name: imageAttachment.originalName } : {},
      ...imageAttachment.width ? { width: imageAttachment.width } : {},
      ...imageAttachment.height ? { height: imageAttachment.height } : {},
      ...imageAttachment.sizeBytes ? { size_bytes: imageAttachment.sizeBytes } : {}
    };
  }
  /**
   * Checks that an attachment registration response contains a usable attachment id.
   */
  #isValidAttachment(attachment) {
    return Boolean(attachment && typeof attachment === "object" && typeof attachment.id === "string" && attachment.id);
  }
  /**
   * Adds or replaces an attachment in the tracked composer attachment list.
   */
  #addComposerAttachment(attachment) {
    this.composerAttachments = [
      ...this.composerAttachments.filter(({ id }) => id !== attachment.id),
      attachment
    ];
  }
  /**
   * Resolves the display name for an image attachment.
   */
  #getImageName(imageAttachment) {
    return imageAttachment.originalName || this.#getImageNameFromUrl(imageAttachment.url);
  }
  /**
   * Extracts a readable image file name from a URL, falling back when parsing fails.
   */
  #getImageNameFromUrl(imageUrl) {
    const fallbackName = "attached-image";
    try {
      const fileName = new URL(imageUrl).pathname.split("/").filter(Boolean).pop();
      if (!fileName) {
        return fallbackName;
      }
      try {
        return decodeURIComponent(fileName);
      } catch (_e) {
        return fileName;
      }
    } catch (_e) {
      return fallbackName;
    }
  }
}
const PLUGIN_EDITOR_MODE = "plugin";
const DEMO_EDITOR_MODE = "demo";
function resolveChatKitTransport(editorMode) {
  const isDemo = editorMode === DEMO_EDITOR_MODE;
  const threadIdStoragePrefix = isDemo ? "widgets-demo-thread-id" : "widgets-thread-id";
  return {
    chatKitUrl: isDemo ? DEMO_CHATKIT_URL : CHATKIT_URL,
    attachmentsRegisterUrl: isDemo ? DEMO_CHATKIT_ATTACHMENTS_REGISTER_URL : CHATKIT_ATTACHMENTS_REGISTER_URL,
    // Plugin and demo have no convo-auth token to mint: the headers the platform transport adds authenticate them
    usesConvoAuthToken: editorMode !== PLUGIN_EDITOR_MODE && !isDemo,
    // After sign-up the account must not try to open a thread the demo gateway created
    getThreadIdStorageKey: (blockUUID) => `${threadIdStoragePrefix}-${blockUUID}`,
    // Metadata becomes request headers, which do not accept characters outside Latin-1
    getWidgetMetadata: (widgetName) => isDemo ? { widgetName: encodeURIComponent(widgetName) } : {}
  };
}
const ATTACH_IMAGE_TOOL_ID = "attach_image";
const DEFAULT_CHATKIT_DOMAIN_KEY = "domain_pk_698f401a72f4819487598b2d409e5276015e1bb610e23585";
class ChatKitSDK {
  failedAiRequestsCount = 0;
  constructor({
    domainName,
    chatKitPanelContainer,
    onClientTool,
    onWidgetAction,
    eventHandlers,
    headerTitle,
    startScreenGreeting,
    quickStartPrompts,
    composerPlaceholder,
    locale,
    theme,
    attachImageToolLabel,
    onAttachImage,
    authTokenGetter,
    domainModelRevisionGetter,
    fetchFn,
    editorMode,
    chatkitDomainPublicKey
  }) {
    this.domainName = domainName;
    this.transport = resolveChatKitTransport(editorMode);
    this.chatkitDomainPublicKey = chatkitDomainPublicKey || DEFAULT_CHATKIT_DOMAIN_KEY;
    this.chatKitPanelContainer = chatKitPanelContainer;
    this.onClientTool = onClientTool;
    this.onWidgetAction = onWidgetAction;
    this.eventHandlers = eventHandlers;
    this.headerTitle = headerTitle;
    this.startScreenGreeting = startScreenGreeting;
    this.quickStartPrompts = quickStartPrompts || [];
    this.composerPlaceholder = composerPlaceholder;
    this.locale = locale;
    this.theme = theme || this.#getDefaultTheme();
    this.attachImageToolLabel = attachImageToolLabel || "Attach Image";
    this.onAttachImage = onAttachImage;
    this.authTokenGetter = authTokenGetter;
    this.domainModelRevisionGetter = domainModelRevisionGetter;
    this.fetchFn = fetchFn || fetch;
    this.attachmentsManager = new ChatKitAttachmentsManager({
      attachmentsRegisterUrl: this.transport.attachmentsRegisterUrl,
      makeRequest: (params) => this.makeRequest({
        ...params,
        streaming: false,
        includeDomainModelRevision: false
      }),
      getChatKitElement: () => this.chatKitElement
    });
  }
  initPanel({ domainModelId, metadata, threadIdStorageKey }) {
    if (this.chatKitElement) {
      this.destroyPanel();
    }
    this.domainModelId = domainModelId;
    this.metadata = metadata;
    this.threadIdStorageKey = threadIdStorageKey;
    this.#loadAiPanelScript(this.#initWebComponent.bind(this));
  }
  destroyPanel() {
    if (this.chatKitElement) {
      this.chatKitElement.remove();
      this.chatKitElement = null;
    }
    this.attachmentsManager.reset();
  }
  #loadAiPanelScript(callback) {
    if (document.getElementById("ui-editor-chatkit-script")) {
      callback();
      return;
    }
    const script = this.#createChatKitScript();
    script.onload = () => {
      if (window.customElements) {
        customElements.whenDefined("openai-chatkit").then(callback);
      } else {
        document.addEventListener("DOMContentLoaded", function() {
          setTimeout(callback, 1e3);
        });
      }
    };
    document.head.appendChild(script);
  }
  #createChatKitScript() {
    const script = document.createElement("script");
    script.src = "https://cdn.platform.openai.com/deployments/chatkit/chatkit.js";
    script.id = "ui-editor-chatkit-script";
    script.async = true;
    return script;
  }
  #initWebComponent() {
    const savedThreadId = this.getThreadId();
    this.chatKitElement = document.createElement("openai-chatkit");
    this.chatKitElement.setOptions(this.#createChatKitOptions({ initialThread: savedThreadId }));
    this.chatKitElement.setAttribute("style", "height: 100%");
    this.chatKitElement.addEventListener("chatkit.thread.change", (e) => {
      this.attachmentsManager.reset();
      if (e?.detail?.threadId) {
        this.setThreadId(e.detail.threadId);
      }
    });
    this.chatKitElement.addEventListener("chatkit.thread.created", (e) => {
      this.attachmentsManager.reset();
      if (e?.detail?.threadId) {
        this.setThreadId(e.detail.threadId);
      }
    });
    this.chatKitElement.addEventListener("chatkit.user_message.sent", () => {
      this.attachmentsManager.reset();
    });
    this.chatKitElement.addEventListener("chatkit.tool.change", (e) => {
      if (e?.detail?.toolId === ATTACH_IMAGE_TOOL_ID) {
        this.#handleAttachImageTool();
      }
    });
    if (this.eventHandlers) {
      Object.keys(this.eventHandlers).forEach((type) => {
        this.chatKitElement.addEventListener(type, this.eventHandlers[type]);
      });
    }
    this.chatKitPanelContainer.appendChild(this.chatKitElement);
    this.#restoreThreadAfterMount(savedThreadId);
  }
  /**
   * Sends a message on behalf of the user to the current thread, as if typed in the composer.
   */
  sendUserMessage(text) {
    if (typeof this.chatKitElement?.sendUserMessage !== "function") {
      return;
    }
    Promise.resolve().then(() => this.chatKitElement.sendUserMessage({ text })).catch((e) => console.error("[chatkit.sendUserMessage.error]", e));
  }
  #restoreThreadAfterMount(threadId) {
    if (!threadId || typeof this.chatKitElement?.setThreadId !== "function") {
      return;
    }
    Promise.resolve().then(() => this.chatKitElement.setThreadId(threadId)).catch((e) => console.error("[chatkit.setThreadId.error]", e));
  }
  #createChatKitOptions({ initialThread = null } = {}) {
    const baseOptions = {
      api: {
        url: this.transport.chatKitUrl,
        domainKey: this.chatkitDomainPublicKey,
        fetch: (url, options) => this.makeRequest({ url, options })
      },
      theme: this.theme,
      onClientTool: this.onClientTool?.bind(this),
      // Widget actions with `handler: "client"`; the server does not run the model for them
      ...this.onWidgetAction ? { widgets: { onAction: this.onWidgetAction } } : {},
      ...this.locale ? { locale: this.locale } : {}
    };
    const composer = {
      ...this.composerPlaceholder ? {
        placeholder: this.composerPlaceholder
      } : {},
      ...this.onAttachImage ? {
        tools: [
          {
            id: ATTACH_IMAGE_TOOL_ID,
            icon: "images",
            label: this.attachImageToolLabel,
            shortLabel: this.attachImageToolLabel,
            pinned: false
          }
        ]
      } : {}
    };
    return {
      ...baseOptions,
      initialThread,
      ...this.headerTitle ? {
        header: {
          title: {
            text: this.headerTitle
          }
        }
      } : {},
      startScreen: {
        greeting: this.startScreenGreeting,
        prompts: this.quickStartPrompts.map((promptItem) => ({
          icon: "circle-question",
          label: promptItem.label,
          prompt: promptItem.prompt
        }))
      },
      ...Object.keys(composer).length ? { composer } : {}
    };
  }
  /**
   * Sends an action to the chat server, e.g. so it updates the widget a client-handled action came from.
   */
  sendCustomAction(action, itemId) {
    if (typeof this.chatKitElement?.sendCustomAction !== "function") {
      return Promise.resolve();
    }
    return Promise.resolve().then(() => this.chatKitElement.sendCustomAction(action, itemId)).catch((e) => console.error("[chatkit.sendCustomAction.error]", e));
  }
  #handleAttachImageTool() {
    if (!this.onAttachImage) {
      return;
    }
    Promise.resolve().then(() => this.onAttachImage({
      onSelect: (image) => this.#attachImageUrl(image),
      onCancel: () => this.attachmentsManager.cancel(),
      onError: (error) => {
        console.error("[chatkit.attachImage.error]", error);
      }
    })).catch((e) => console.error("[chatkit.attachImage.error]", e));
  }
  #attachImageUrl(imageAttachment) {
    return this.attachmentsManager.attachImage(imageAttachment);
  }
  #getDefaultTheme() {
    return {
      colorScheme: "light",
      radius: "round",
      density: "compact",
      color: {
        accent: {
          primary: "#32CB4A",
          level: 1
        },
        surface: {
          background: "#ffffff",
          foreground: "#EDEDED"
        }
      },
      typography: {
        baseSize: 14
      }
    };
  }
  async makeRequest({
    url,
    options,
    streaming = true,
    includeDomainModelRevision = true
  }) {
    if (includeDomainModelRevision && this.domainModelRevisionGetter) {
      try {
        const body = JSON.parse(options.body);
        body.domainModelRevision = this.domainModelRevisionGetter();
        if (body.type === "attachments.delete") {
          this.attachmentsManager.deleteAttachment(body.params?.attachment_id);
        }
        options.body = JSON.stringify(body);
      } catch (e) {
        console.error(e);
      }
    }
    const headers = new Headers(options.headers || void 0);
    Object.entries(this.metadata || {}).forEach(([key, value]) => {
      headers.set(key, String(value));
    });
    if (this.transport.usesConvoAuthToken) {
      headers.set("AUTH-TOKEN", await this.getAuthToken());
    }
    headers.set("DOMAIN-MODEL-ID", String(this.domainModelId));
    headers.set("DOMAIN-NAME", String(this.domainName));
    headers.set("THREAD-ID", String(this.getThreadId()));
    const response = await this.fetchFn(url, {
      ...options,
      streaming,
      headers
    });
    if (response.status === 401 && this.transport.usesConvoAuthToken) {
      this.failedAiRequestsCount++;
      if (this.failedAiRequestsCount > 2) {
        throw new Error("Too many failed requests from AI Panel");
      }
      await this.getAuthToken(true);
      return this.makeRequest({ url, options, streaming, includeDomainModelRevision });
    }
    this.failedAiRequestsCount = 0;
    return response;
  }
  async getAuthToken(refreshToken = false) {
    if (this.authToken && !refreshToken) {
      return this.authToken;
    }
    this.authToken = await this.authTokenGetter();
    return this.authToken;
  }
  getThreadId() {
    return this.threadIdStorageKey ? window.sessionStorage.getItem(this.threadIdStorageKey) : null;
  }
  setThreadId(threadId) {
    if (this.threadIdStorageKey) {
      window.sessionStorage.setItem(this.threadIdStorageKey, threadId);
    }
  }
}
const BACKGROUND_COLOR = { prefix: "--ue-option-panel-background-color", h: "0", s: "0%", l: "100%", t: "1" };
const PRIMARY_COLOR = { prefix: "--ue-primary-color", h: "129", s: "60%", l: "50%", t: "1" };
const FONT_COLOR = { prefix: "--ue-font-color", h: "0", s: "0%" };
const DEFAULT_FONT_FAMILY = '-apple-system, BlinkMacSystemFont, Aptos, "SF UI Text", Roboto, Arial, sans-serif';
const DEFAULT_BORDER_RADIUS_PX = 15;
const SOFT_RADIUS_MAX_PX = 12;
const MAX_GRAYSCALE_TINT = 9;
function createChatKitTheme(readVariable = () => void 0) {
  const backgroundColor = readHslaColor(readVariable, BACKGROUND_COLOR);
  const isDark = isDarkColor(backgroundColor);
  const grayscale = getGrayscale(readVariable);
  return {
    colorScheme: isDark ? "dark" : "light",
    radius: getRadius(readVariable("--ue-border-radius-base")),
    density: "compact",
    color: {
      accent: {
        primary: readHslaColor(readVariable, PRIMARY_COLOR),
        level: 1
      },
      ...grayscale ? { grayscale } : {},
      surface: {
        background: backgroundColor,
        foreground: isDark ? "#1B1B1B" : "#EDEDED"
      }
    },
    typography: {
      baseSize: 14,
      fontFamily: readVariable("--ue-font-family") || DEFAULT_FONT_FAMILY
    }
  };
}
function createEditorThemeVariableReader(editorThemeVariables, element) {
  const computedStyle = element ? getComputedStyle(element) : void 0;
  return (name) => {
    const value = editorThemeVariables?.[name] ?? computedStyle?.getPropertyValue(name);
    const text = value === void 0 || value === null ? "" : String(value).trim();
    return text || void 0;
  };
}
function readHslaColor(readVariable, { prefix, h, s, l, t }) {
  const part = (suffix, fallback) => readVariable(`${prefix}_${suffix}`) ?? fallback;
  return `hsla(${part("h", h)}, ${part("s", s)}, ${part("l", l)}, ${part("t", t)})`;
}
function getRadius(baseRadius) {
  const radius = parseFloat(baseRadius ?? `${DEFAULT_BORDER_RADIUS_PX}`);
  if (!Number.isFinite(radius)) {
    return "round";
  }
  if (radius <= 0) {
    return "sharp";
  }
  return radius < SOFT_RADIUS_MAX_PX ? "soft" : "round";
}
function getGrayscale(readVariable) {
  const hue = parseFloat(readVariable(`${FONT_COLOR.prefix}_h`) ?? FONT_COLOR.h);
  const saturation = parseFloat(readVariable(`${FONT_COLOR.prefix}_s`) ?? FONT_COLOR.s);
  if (!Number.isFinite(hue) || !Number.isFinite(saturation) || saturation <= 0) {
    return void 0;
  }
  return { hue, tint: Math.min(MAX_GRAYSCALE_TINT, Math.max(1, Math.round(saturation / 10))) };
}
function isDarkColor(color) {
  const rgb = parseColorToRgb(color);
  if (!rgb) {
    return false;
  }
  return getRelativeLuminance(rgb) < 0.5;
}
function parseColorToRgb(color) {
  if (typeof color !== "string") {
    return null;
  }
  const normalizedColor = color.trim().toLowerCase();
  return parseHexColor(normalizedColor) || parseRgbColor(normalizedColor) || parseHslColor(normalizedColor);
}
function parseHexColor(color) {
  const shortHexMatch = color.match(/^#([0-9a-f]{3})$/i);
  if (shortHexMatch) {
    return shortHexMatch[1].split("").map((value) => parseInt(`${value}${value}`, 16));
  }
  const longHexMatch = color.match(/^#([0-9a-f]{6})$/i);
  if (!longHexMatch) {
    return null;
  }
  return [
    parseInt(longHexMatch[1].slice(0, 2), 16),
    parseInt(longHexMatch[1].slice(2, 4), 16),
    parseInt(longHexMatch[1].slice(4, 6), 16)
  ];
}
function parseRgbColor(color) {
  const match = color.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
  if (!match) {
    return null;
  }
  return [
    clampRgb(Number(match[1])),
    clampRgb(Number(match[2])),
    clampRgb(Number(match[3]))
  ];
}
function parseHslColor(color) {
  const match = color.match(/^hsla?\(\s*([-\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%/);
  if (!match) {
    return null;
  }
  return hslToRgb(Number(match[1]), Number(match[2]), Number(match[3]));
}
function hslToRgb(hue, saturation, lightness) {
  const normalizedHue = (hue % 360 + 360) % 360 / 360;
  const normalizedSaturation = clampPercent(saturation) / 100;
  const normalizedLightness = clampPercent(lightness) / 100;
  if (normalizedSaturation === 0) {
    const grey = clampRgb(normalizedLightness * 255);
    return [grey, grey, grey];
  }
  const q = normalizedLightness < 0.5 ? normalizedLightness * (1 + normalizedSaturation) : normalizedLightness + normalizedSaturation - normalizedLightness * normalizedSaturation;
  const p = 2 * normalizedLightness - q;
  return [
    hueToRgb(p, q, normalizedHue + 1 / 3),
    hueToRgb(p, q, normalizedHue),
    hueToRgb(p, q, normalizedHue - 1 / 3)
  ].map((value) => clampRgb(value * 255));
}
function hueToRgb(p, q, t) {
  if (t < 0) {
    t += 1;
  }
  if (t > 1) {
    t -= 1;
  }
  if (t < 1 / 6) {
    return p + (q - p) * 6 * t;
  }
  if (t < 1 / 2) {
    return q;
  }
  if (t < 2 / 3) {
    return p + (q - p) * (2 / 3 - t) * 6;
  }
  return p;
}
function getRelativeLuminance(rgb) {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function clampRgb(value) {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.round(Math.min(255, Math.max(0, value)));
}
function clampPercent(value) {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(100, Math.max(0, value));
}
const blockStates = createBlockSessionState({ storageBlockOpen: false });
const promptSendersByBlock = /* @__PURE__ */ new Map();
const WidgetMenuState = {
  isStorageBlockOpen(blockUUID) {
    return blockStates.get(blockUUID).storageBlockOpen;
  },
  setStorageBlockOpen(blockUUID, storageBlockOpen) {
    blockStates.update(blockUUID, { storageBlockOpen });
  },
  subscribe: blockStates.subscribe,
  /**
   * @returns {function(): void} unsubscribe
   */
  setPromptSender(blockUUID, sendPrompt) {
    promptSendersByBlock.set(blockUUID, sendPrompt);
    return () => promptSendersByBlock.get(blockUUID) === sendPrompt && promptSendersByBlock.delete(blockUUID);
  },
  /**
   * The prompt is answered in the chat, so the storage block closes and the layouts strip comes back.
   */
  sendPrompt(blockUUID, text) {
    WidgetMenuState.setStorageBlockOpen(blockUUID, false);
    promptSendersByBlock.get(blockUUID)?.(text);
  }
};
const requestsByBlock = /* @__PURE__ */ new Map();
const listenersByBlock = /* @__PURE__ */ new Map();
function notify(blockUUID) {
  (listenersByBlock.get(blockUUID) || []).forEach((listener) => listener());
}
const SettingsColorPickerState = {
  /**
   * @param {string} blockUUID
   * @param {{path: string, value: string, onPick: function(string): void}} request
   */
  open(blockUUID, request) {
    if (!blockUUID) {
      return;
    }
    requestsByBlock.set(blockUUID, request);
    notify(blockUUID);
  },
  close(blockUUID) {
    if (requestsByBlock.delete(blockUUID)) {
      notify(blockUUID);
    }
  },
  getRequest(blockUUID) {
    return requestsByBlock.get(blockUUID);
  },
  /**
   * @returns {function(): void} unsubscribe
   */
  subscribe(blockUUID, listener) {
    if (!listenersByBlock.has(blockUUID)) {
      listenersByBlock.set(blockUUID, /* @__PURE__ */ new Set());
    }
    const listeners = listenersByBlock.get(blockUUID);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) {
        listenersByBlock.delete(blockUUID);
      }
    };
  }
};
const SETTINGS_CONTROLS_FEATURE = "widgetControls";
const SETTINGS_CONTROL_CHANGE_ACTION = "settings_control_change";
const SETTINGS_CONTROL_STEP_ACTION = "settings_control_step";
const SETTINGS_COLOR_PICK_ACTION = "settings_color_pick";
const SETTINGS_VALUE_UPDATED_ACTION = "settings_value_updated";
const SETTINGS_VALUE_TYPE = Object.freeze({
  BOOLEAN: "boolean",
  NUMBER: "number",
  LENGTH: "length",
  STRING: "string",
  COLOR: "color",
  // A four-side px shorthand, a string such as `20px 20px 10px 0` or an array such as `['12px', '24px']`:
  // four number controls, one per side
  SIDES: "sides"
});
const SETTINGS_CHANGES_DEBOUNCE_MS = 500;
const PATH_SEPARATOR = ".";
const STEP_PRECISION = 10;
const CSS_LENGTH_RE = /^-?[0-9]+(?:\.[0-9]+)?(px|%|em|rem)?$/;
const CSS_LENGTH_UNITS = /* @__PURE__ */ new Set(["", "px", "%", "em", "rem"]);
const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const SIDE_RE = /^(-?[0-9]+(?:\.[0-9]+)?)(px)?$/;
const SIDES_COUNT = 4;
function handleSettingsControlAction(action, itemId, { onChange, onStep, onColorPick }) {
  const handler = {
    [SETTINGS_CONTROL_CHANGE_ACTION]: onChange,
    [SETTINGS_CONTROL_STEP_ACTION]: onStep,
    [SETTINGS_COLOR_PICK_ACTION]: onColorPick
  }[action?.type];
  const change = handler && parseSettingsChange(action.payload, itemId);
  if (!change || !fitsAction(action.type, change)) {
    return false;
  }
  handler(change);
  return true;
}
function fitsAction(actionType, change) {
  if (actionType === SETTINGS_COLOR_PICK_ACTION) {
    return change.valueType === SETTINGS_VALUE_TYPE.COLOR;
  }
  if (actionType === SETTINGS_CONTROL_STEP_ACTION) {
    const isNumber = change.valueType === SETTINGS_VALUE_TYPE.NUMBER || change.valueType === SETTINGS_VALUE_TYPE.LENGTH;
    const isSide = change.valueType === SETTINGS_VALUE_TYPE.SIDES && change.side !== void 0;
    return (isNumber || isSide) && isFiniteNumber(change.delta) && change.delta !== 0;
  }
  return true;
}
function parseSettingsChange(payload, itemId) {
  if (!isPlainObject(payload) || typeof payload.path !== "string" || !payload.path.trim()) {
    return void 0;
  }
  if (!Object.values(SETTINGS_VALUE_TYPE).includes(payload.valueType)) {
    return void 0;
  }
  return {
    path: payload.path.trim(),
    valueType: payload.valueType,
    value: payload.value,
    unit: typeof payload.unit === "string" ? payload.unit : "",
    ...payload.delta !== void 0 ? { delta: payload.delta } : {},
    ...isFiniteNumber(payload.min) ? { min: payload.min } : {},
    ...isFiniteNumber(payload.max) ? { max: payload.max } : {},
    ...isSideIndex(payload.side) ? { side: payload.side } : {},
    ...itemId ? { itemId } : {}
  };
}
function applySettingsChanges(jsonConfig, changes) {
  let updatedJsonConfig = jsonConfig;
  const applied = [];
  changes.forEach((change) => {
    const target = resolveField(updatedJsonConfig, change.path);
    if (!target) {
      return;
    }
    const value = toFieldValue(change, target.value);
    if (value === void 0) {
      return;
    }
    applied.push({ ...change, value });
    if (isSameFieldValue(value, target.value)) {
      return;
    }
    if (updatedJsonConfig === jsonConfig) {
      updatedJsonConfig = structuredClone(jsonConfig);
    }
    const { parent, key } = resolveField(updatedJsonConfig, change.path);
    parent[key] = value;
  });
  return { jsonConfig: updatedJsonConfig, applied };
}
function isSameFieldValue(value, currentValue) {
  if (Array.isArray(value) && Array.isArray(currentValue)) {
    return value.length === currentValue.length && value.every((item, index) => item === currentValue[index]);
  }
  return value === currentValue;
}
function resolveField(jsonConfig, path) {
  return resolveJsonConfigField(jsonConfig, path.split(PATH_SEPARATOR));
}
function getCardValueUpdates(applied) {
  return applied.filter((change) => change.itemId).map(({ path, value, itemId }) => ({ action: { type: SETTINGS_VALUE_UPDATED_ACTION, payload: { path, value } }, itemId }));
}
function getSettingsFieldValue(jsonConfig, path) {
  return resolveField(jsonConfig, path)?.value;
}
function stepSettingsValue(value, delta, { min = 0, max = Infinity } = {}) {
  const number = typeof value === "string" && CSS_LENGTH_RE.test(value) ? parseFloat(value) : toNumber(value);
  if (number === void 0) {
    return void 0;
  }
  const stepped = Number((number + delta).toFixed(STEP_PRECISION));
  return Math.min(max, Math.max(min, stepped));
}
function stepSettingsControlValue(value, { valueType, delta, side, min, max }) {
  if (valueType !== SETTINGS_VALUE_TYPE.SIDES) {
    return stepSettingsValue(value, delta, { min, max });
  }
  const sides = parseFieldSides(value);
  if (!sides || !isSideIndex(side)) {
    return void 0;
  }
  sides[side] = stepSettingsValue(sides[side], delta, { min, max });
  return formatSettingsSides(sides, value);
}
function parseFieldSides(value) {
  const isOneSize = typeof value === "string" && toShorthandTokens(value).length < 2;
  return isOneSize ? void 0 : parseSettingsSides(value);
}
function parseSettingsSides(value) {
  const tokens = toShorthandTokens(value);
  if (!tokens?.length || tokens.length > SIDES_COUNT) {
    return void 0;
  }
  const numbers = tokens.map(toSideNumber);
  if (numbers.some((number) => number === void 0)) {
    return void 0;
  }
  const [top, right = top, bottom = top, left = right] = numbers;
  return [top, right, bottom, left];
}
function formatSettingsSides(sides, fieldValue) {
  const sizes = sides.map((number) => number === 0 ? "0" : `${number}px`);
  return Array.isArray(fieldValue) ? sizes : sizes.join(" ");
}
function toShorthandTokens(value) {
  if (typeof value === "string") {
    return value.trim().split(/\s+/);
  }
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value.map((item) => item.trim()) : void 0;
}
function toSideNumber(token) {
  const match = SIDE_RE.exec(token);
  const number = match ? Number(match[1]) : void 0;
  return number !== void 0 && (match[2] || number === 0) ? number : void 0;
}
function isSideIndex(value) {
  return Number.isInteger(value) && value >= 0 && value < SIDES_COUNT;
}
function toFieldValue({ valueType, value, unit }, currentValue) {
  switch (valueType) {
    case SETTINGS_VALUE_TYPE.BOOLEAN:
      return typeof currentValue === "boolean" ? toBoolean(value) : void 0;
    case SETTINGS_VALUE_TYPE.NUMBER:
      return isFiniteNumber(currentValue) ? toNumber(value) : void 0;
    case SETTINGS_VALUE_TYPE.LENGTH: {
      const number = toNumber(value);
      const currentLength = typeof currentValue === "string" ? CSS_LENGTH_RE.exec(currentValue) : null;
      const lengthUnit = unit || currentLength?.[1] || "";
      return currentLength && number !== void 0 && CSS_LENGTH_UNITS.has(lengthUnit) ? `${number}${lengthUnit}` : void 0;
    }
    case SETTINGS_VALUE_TYPE.STRING:
      return typeof currentValue === "string" && typeof value === "string" && value ? value : void 0;
    case SETTINGS_VALUE_TYPE.COLOR:
      return isHexColor(currentValue) && isHexColor(value) ? value : void 0;
    case SETTINGS_VALUE_TYPE.SIDES: {
      const sides = parseFieldSides(currentValue) && parseSettingsSides(value);
      return sides ? formatSettingsSides(sides, currentValue) : void 0;
    }
    default:
      return void 0;
  }
}
function toBoolean(value) {
  if (typeof value === "boolean") {
    return value;
  }
  return value === "true" ? true : value === "false" ? false : void 0;
}
function toNumber(value) {
  if (isFiniteNumber(value)) {
    return value;
  }
  if (typeof value !== "string" || !value.trim()) {
    return void 0;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : void 0;
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function isHexColor(value) {
  return typeof value === "string" && HEX_COLOR_RE.test(value);
}
function isPlainObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
class SettingsChangesQueue {
  #changes = /* @__PURE__ */ new Map();
  #timer = void 0;
  #held = false;
  /**
   * @param {object} params
   * @param {function(Array): void} params.onFlush - receives the collected changes in the order of their fields
   * @param {number} [params.delayMs]
   */
  constructor({ onFlush, delayMs = SETTINGS_CHANGES_DEBOUNCE_MS }) {
    this.onFlush = onFlush;
    this.delayMs = delayMs;
  }
  /**
   * The change of a field waiting to be handed over.
   */
  get(path) {
    return this.#changes.get(path);
  }
  push(change) {
    this.#changes.delete(change.path);
    this.#changes.set(change.path, change);
    this.#schedule();
  }
  hold() {
    this.#held = true;
    this.#cancelTimer();
  }
  release() {
    this.#held = false;
    this.flush();
  }
  flush() {
    this.#cancelTimer();
    if (this.#held || !this.#changes.size) {
      return;
    }
    const changes = [...this.#changes.values()];
    this.#changes.clear();
    this.onFlush(changes);
  }
  /**
   * Drops the waiting changes and the hold: the chat they come from is gone, so its answer end will not arrive.
   */
  clear() {
    this.#cancelTimer();
    this.#changes.clear();
    this.#held = false;
  }
  #schedule() {
    this.#cancelTimer();
    if (!this.#held) {
      this.#timer = setTimeout(() => this.flush(), this.delayMs);
    }
  }
  #cancelTimer() {
    clearTimeout(this.#timer);
    this.#timer = void 0;
  }
}
const AI_PANEL_UI_ELEMENT_ID = "widgets-ai-panel-ui-element";
class AiPanelUiElementBuilder {
  static buildUiElement(widgetConfig2) {
    return class extends UIElement {
      getId() {
        return `${AI_PANEL_UI_ELEMENT_ID}_${widgetConfig2.widgetId}`;
      }
      getTemplate() {
        return `
                    <div class="widgets-ai-panel-layout">
                        <div class="widgets-layouts-strip-container">
                            <div class="widgets-layouts-strip" role="radiogroup" hidden></div>
                        </div>
                        <div id="ui-editor-widgets-ai-panel-container"></div>
                        <ue-ai-disclaimer short="true" class="widgets-ai-disclaimer"></ue-ai-disclaimer>
                    </div>
                `;
      }
      onRender(_container) {
        this.layouts = getWidgetLayouts(widgetConfig2);
        this.layoutsStrip = _container.querySelector(".widgets-layouts-strip");
        this.aiDisclaimer = _container.querySelector("ue-ai-disclaimer");
        this.renderLayoutsStrip();
        this.renderLayoutQuestion();
        this.settingsChanges = new SettingsChangesQueue({ onFlush: (changes) => this.applySettingsChanges(changes) });
        this.panelControl = _container.closest(".ui-editor-widgets-ai-panel-control");
        this.panelControl?.addEventListener("keydown", this.onPanelKeydown);
        this.panelControl?.addEventListener("focusout", this.onPanelFocusOut);
        const editorConfig = this.api.getEditorConfig();
        this.chatKitSdk = new ChatKitSDK({
          domainName: "stripo_widget_assistant",
          editorMode: editorConfig?.editorMode,
          chatkitDomainPublicKey: editorConfig?.firstPartyExtensions?.chatkitDomainPublicKey,
          authTokenGetter: () => WidgetsApi.getConvoAuthToken(this.api),
          fetchFn: (url, init) => WidgetsApi.fetch(url, init, this.api),
          chatKitPanelContainer: _container.querySelector("#ui-editor-widgets-ai-panel-container"),
          eventHandlers: this.getChatKitEventHandlers(),
          onWidgetAction: (action, widgetItem) => this.onWidgetAction(action, widgetItem),
          headerTitle: this.api.translate("AI Assistant"),
          startScreenGreeting: widgetConfig2.aiGreetingsText ? this.api.translate(widgetConfig2.aiGreetingsText) : null,
          quickStartPrompts: (widgetConfig2.quickStartPrompts || []).map(
            (promptItem) => {
              return {
                prompt: this.api.translate(promptItem.prompt),
                label: this.api.translate(promptItem.label)
              };
            }
          ),
          composerPlaceholder: this.api.translate("Describe what you want to modify..."),
          locale: editorConfig?.locale,
          theme: this.getChatkitTheme(_container),
          attachImageToolLabel: this.api.translate("Attach Image"),
          onAttachImage: widgetConfig2.allowImageAttachments ? this.openAttachImageLibrary.bind(this) : null,
          domainModelRevisionGetter: this.getDomainModelRevision.bind(this)
        });
      }
      onDestroy() {
        super.onDestroy();
        this.chatKitSdk.destroyPanel();
        this.resetSettingsControls(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()));
        this.closeLayoutQuestion();
        this.unsubscribeLayoutsState?.();
        this.unsubscribeMenuState?.();
        WidgetMenuState.setStorageBlockOpen(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), false);
        this.panelControl?.removeEventListener("keydown", this.onPanelKeydown);
        this.panelControl?.removeEventListener("focusout", this.onPanelFocusOut);
        LayoutsStripState.setAiResponding(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), false);
      }
      getValue() {
        return this.nodeConfig;
      }
      setValue(widgetBlockNodeConfig) {
        widgetBlockNodeConfig = typeof widgetBlockNodeConfig === "string" ? JSON.parse(widgetBlockNodeConfig) : widgetBlockNodeConfig;
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(widgetBlockNodeConfig);
        if (!WidgetsBlockConfigUtils.isSameWidget({ currentConfig: this.getValue(), newConfig: widgetBlockNodeConfig })) {
          this.closeLayoutQuestion();
          this.resetSettingsControls(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()));
          this.subscribeToLayoutsState(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), blockUUID);
          this.subscribeToMenuState(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), blockUUID);
          this.chatKitSdk.initPanel({
            domainModelId: blockUUID,
            threadIdStorageKey: this.chatKitSdk.transport.getThreadIdStorageKey(blockUUID),
            metadata: {
              widgetId: WidgetsBlockConfigUtils.getWidgetId(widgetBlockNodeConfig),
              useDraft: WidgetsApi.isDraftMode(),
              [SETTINGS_CONTROLS_FEATURE]: true,
              ...this.chatKitSdk.transport.getWidgetMetadata(widgetConfig2.name)
            }
          });
        }
        this.nodeConfig = { ...widgetBlockNodeConfig };
        this.updateLayoutsStrip();
      }
      subscribeToLayoutsState(previousBlockUUID, blockUUID) {
        this.unsubscribeLayoutsState?.();
        LayoutsStripState.setAiResponding(previousBlockUUID, false);
        this.unsubscribeLayoutsState = this.hasLayoutsStrip() ? LayoutsStripState.subscribe(blockUUID, () => this.updateLayoutsStrip()) : void 0;
      }
      /**
       * The panel menu sends its prompts to this chat and opens the data storage block over it.
       */
      subscribeToMenuState(previousBlockUUID, blockUUID) {
        this.unsubscribeMenuState?.();
        WidgetMenuState.setStorageBlockOpen(previousBlockUUID, false);
        const unsubscribeState = WidgetMenuState.subscribe(blockUUID, () => this.updateStorageBlock());
        const removePromptSender = WidgetMenuState.setPromptSender(blockUUID, (text) => this.chatKitSdk.sendUserMessage(text));
        this.unsubscribeMenuState = () => {
          unsubscribeState();
          removePromptSender();
        };
        this.updateStorageBlock(blockUUID);
      }
      updateStorageBlock(blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue())) {
        const open = WidgetMenuState.isStorageBlockOpen(blockUUID);
        const opened = open && !this.panelControl?.classList.contains("widgets-storage-block-open");
        this.panelControl?.classList.toggle("widgets-storage-block-open", open);
        open && SettingsColorPickerState.close(blockUUID);
        opened && this.panelControl?.querySelector(".widgets-storage-block")?.focus();
      }
      onPanelKeydown = (event) => {
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        if (!WidgetMenuState.isStorageBlockOpen(blockUUID)) {
          return;
        }
        if (event.key === "Escape") {
          event.stopPropagation();
          WidgetMenuState.setStorageBlockOpen(blockUUID, false);
        } else if (event.key === "Enter" && this.isFilledExternalStorageField(event.target)) {
          WidgetMenuState.setStorageBlockOpen(blockUUID, false);
        }
      };
      /**
       * A storage of the list closes the block once chosen, see AiPanelControlBuilder; an external storage URL
       * is typed, so it is chosen when the user leaves its field.
       */
      onPanelFocusOut = (event) => {
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        const storageBlock = this.panelControl?.querySelector(".widgets-storage-block");
        if (WidgetMenuState.isStorageBlockOpen(blockUUID) && this.isFilledExternalStorageField(event.target) && !storageBlock?.contains(event.relatedTarget)) {
          WidgetMenuState.setStorageBlockOpen(blockUUID, false);
        }
      };
      isFilledExternalStorageField(target) {
        return target instanceof HTMLInputElement && !!target.value.trim() && !!target.closest(".widgets-storage-block") && !target.closest("ue-select");
      }
      hasLayoutsStrip() {
        return !!this.layouts && hasLayoutsStrip(this.layouts);
      }
      renderLayoutsStrip() {
        if (!this.hasLayoutsStrip()) {
          return;
        }
        this.layoutsStrip.setAttribute("aria-label", this.api.translate("Layouts"));
        this.layoutTiles = this.layouts.map((layout) => {
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = "widgets-layout-tile";
          tile.setAttribute("role", "radio");
          tile.dataset.layoutId = layout.id;
          const preview = document.createElement("span");
          preview.className = "widgets-layout-tile__preview";
          if (layout.thumbnailUrl) {
            const image = document.createElement("img");
            image.src = layout.thumbnailUrl;
            image.alt = "";
            image.loading = "lazy";
            preview.appendChild(image);
          }
          const name = document.createElement("span");
          name.className = "widgets-layout-tile__name";
          name.textContent = this.api.translate(layout.name);
          tile.append(preview, name);
          tile.addEventListener("click", () => this.onLayoutTileClick(layout.id));
          this.layoutsStrip.appendChild(tile);
          return tile;
        });
      }
      updateLayoutsStrip() {
        if (!this.hasLayoutsStrip() || !this.layoutTiles) {
          return;
        }
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        const selectedLayoutId = resolveSelectedLayoutId(this.layouts, WidgetsBlockConfigUtils.getJsonConfig(this.getValue()));
        const busy = LayoutsStripState.isBusy(blockUUID);
        this.layoutsStrip.hidden = !blockUUID || LayoutsStripState.isCollapsed(blockUUID);
        this.layoutsStrip.setAttribute("aria-busy", `${busy}`);
        this.layoutTiles.forEach((tile) => {
          const selected = tile.dataset.layoutId === selectedLayoutId;
          tile.setAttribute("aria-checked", `${selected}`);
          tile.classList.toggle("widgets-layout-tile--selected", selected);
          tile.disabled = busy;
        });
      }
      renderLayoutQuestion() {
        if (!this.hasLayoutsStrip()) {
          return;
        }
        const question = document.createElement("div");
        question.className = "widgets-layout-question";
        question.setAttribute("role", "alertdialog");
        question.hidden = true;
        const text = document.createElement("p");
        text.className = "widgets-layout-question__text";
        const closeButton = this.createLayoutQuestionButton("widgets-layout-question__close", "×", () => this.closeLayoutQuestion({ restoreFocus: true }));
        closeButton.setAttribute("aria-label", this.api.translate("Cancel"));
        const actions = document.createElement("div");
        actions.className = "widgets-layout-question__actions";
        const transferButton = this.createLayoutQuestionButton(
          "widgets-layout-question__button widgets-layout-question__button--primary",
          this.api.translate("Transfer"),
          () => this.answerLayoutQuestion(true)
        );
        actions.append(
          transferButton,
          this.createLayoutQuestionButton("widgets-layout-question__button", this.api.translate("Do not transfer"), () => this.answerLayoutQuestion(false))
        );
        question.append(closeButton, text, actions);
        question.addEventListener("keydown", (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            this.closeLayoutQuestion({ restoreFocus: true });
          }
        });
        this.layoutsStrip.parentElement.after(question);
        this.layoutQuestion = { element: question, text, transferButton };
      }
      createLayoutQuestionButton(className, label, onClick) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = className;
        button.textContent = label;
        button.addEventListener("click", onClick);
        return button;
      }
      openLayoutQuestion(blockUUID, layoutId) {
        const layout = this.layouts.find((item) => item.id === layoutId);
        const message = this.api.translate('You changed the design of this layout. Transfer the changes to "{layoutName}"?', {
          layoutName: this.api.translate(layout.name)
        });
        this.layoutQuestion.text.textContent = message;
        this.layoutQuestion.element.setAttribute("aria-label", message);
        this.layoutQuestion.element.hidden = false;
        this.pendingLayoutQuestion = { blockUUID, layoutId };
        LayoutsStripState.setLayoutQuestion(blockUUID, true);
        this.layoutQuestion.transferButton.focus();
      }
      /**
       * Closing the question without an answer keeps the current layout.
       */
      closeLayoutQuestion({ restoreFocus = false } = {}) {
        const pending = this.pendingLayoutQuestion;
        if (!pending) {
          return void 0;
        }
        this.pendingLayoutQuestion = void 0;
        this.layoutQuestion.element.hidden = true;
        LayoutsStripState.setLayoutQuestion(pending.blockUUID, false);
        restoreFocus && this.layoutTiles.find((tile) => tile.dataset.layoutId === pending.layoutId)?.focus();
        return pending;
      }
      answerLayoutQuestion(transferUserChanges) {
        const pending = this.closeLayoutQuestion();
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        if (!pending || pending.blockUUID !== blockUUID || LayoutsStripState.isBusy(blockUUID)) {
          return;
        }
        const plan = this.planLayoutSwitch(blockUUID, pending.layoutId);
        plan && this.applyLayoutSwitch(blockUUID, transferUserChanges ? plan.transferJsonConfig : plan.resetJsonConfig, plan.memory);
      }
      onLayoutTileClick(layoutId) {
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        if (!blockUUID || LayoutsStripState.isBusy(blockUUID)) {
          return;
        }
        const plan = this.planLayoutSwitch(blockUUID, layoutId);
        if (!plan) {
          return;
        }
        if (plan.hasUserChanges) {
          this.openLayoutQuestion(blockUUID, layoutId);
        } else {
          this.applyLayoutSwitch(blockUUID, plan.resetJsonConfig, plan.memory);
        }
      }
      planLayoutSwitch(blockUUID, layoutId) {
        const jsonConfig = WidgetsBlockConfigUtils.getJsonConfig(this.getValue());
        if (resolveSelectedLayoutId(this.layouts, jsonConfig) === layoutId) {
          return void 0;
        }
        return planLayoutSwitch({
          layouts: this.layouts,
          jsonConfig,
          targetLayoutId: layoutId,
          memory: LayoutsStripState.getLatestLayoutSettings(blockUUID)
        });
      }
      applyLayoutSwitch(blockUUID, jsonConfig, layoutSettings) {
        this.setValue(WidgetsBlockConfigUtils.updateConfigJsonConfig({
          jsonConfig,
          currentConfig: this.getValue()
        }));
        const layoutChange = JSON.stringify(this.getValue());
        LayoutsStripState.startLayoutChange(blockUUID, layoutChange, layoutSettings);
        this.api.triggerValueChange(layoutChange);
      }
      getChatKitEventHandlers() {
        return {
          "chatkit.response.start": () => {
            this.aiResponseInProgress = true;
            LayoutsStripState.setAiResponding(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), true);
            this.settingsChanges.hold();
          },
          "chatkit.response.end": () => {
            LayoutsStripState.setAiResponding(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), false);
            this.settingsChanges.release();
            if (this.aiResponseInProgress) {
              this.aiDisclaimer?.dispatchEvent(new CustomEvent("aiGenerationCompleted"));
            }
            this.aiResponseInProgress = false;
          },
          "chatkit.error": () => {
            this.aiResponseInProgress = false;
          },
          "chatkit.effect": (event) => {
            const { name, data } = event.detail;
            console.log("%conEffect", "background: yellow; color: black;", name, data);
            if (name === "apply_domain_model") {
              const domainModel = typeof data.domain_model === "string" ? JSON.parse(data.domain_model) : data.domain_model;
              this.applyJsonConfig(domainModel);
              this.api.sendEvent && this.api.sendEvent("widget_updated", {
                name: widgetConfig2.name
              });
            }
          }
        };
      }
      /**
       * Applies a widget JSON config of the AI or of the settings controls in the chat.
       */
      applyJsonConfig(jsonConfig) {
        const layoutSettings = this.rememberLayoutSettings(jsonConfig);
        this.setValue(WidgetsBlockConfigUtils.updateConfigJsonConfig({
          jsonConfig,
          currentConfig: this.getValue()
        }));
        const change = JSON.stringify(this.getValue());
        LayoutsStripState.setPendingLayoutSettings(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), change, layoutSettings);
        this.api.triggerValueChange(change);
      }
      /**
       * Actions of the settings cards the assistant shows in the chat; the model is not run for them.
       */
      onWidgetAction(action, widgetItem) {
        handleSettingsControlAction(action, widgetItem?.id, {
          onChange: (change) => this.settingsChanges.push(change),
          onStep: (change) => this.stepSettingsControl(change),
          onColorPick: (change) => this.openSettingsColorPicker(change)
        });
      }
      /**
       * A −/+ click counts from the value the previous clicks have left, even if it is not applied yet;
       * the clicks on different sides of a four-side control add up in its one shorthand.
       */
      stepSettingsControl({ delta, min, max, side, ...change }) {
        const pendingChange = this.settingsChanges.get(change.path);
        const value = pendingChange ? pendingChange.value : getSettingsFieldValue(WidgetsBlockConfigUtils.getJsonConfig(this.getValue()), change.path);
        const steppedValue = stepSettingsControlValue(value, { valueType: change.valueType, delta, side, min, max });
        steppedValue !== void 0 && this.settingsChanges.push({ ...change, value: steppedValue });
      }
      openSettingsColorPicker(change) {
        const currentColor = getSettingsFieldValue(WidgetsBlockConfigUtils.getJsonConfig(this.getValue()), change.path);
        SettingsColorPickerState.open(WidgetsBlockConfigUtils.getBlockUUID(this.getValue()), {
          path: change.path,
          value: isHexColor(currentColor) ? currentColor : change.value,
          onPick: (color) => this.settingsChanges.push({ ...change, value: color })
        });
      }
      applySettingsChanges(changes) {
        const currentJsonConfig = WidgetsBlockConfigUtils.getJsonConfig(this.getValue());
        const { jsonConfig, applied } = applySettingsChanges(currentJsonConfig, changes);
        if (jsonConfig !== currentJsonConfig) {
          this.applyJsonConfig(jsonConfig);
        }
        getCardValueUpdates(applied).forEach(({ action, itemId }) => this.chatKitSdk.sendCustomAction(action, itemId));
      }
      /**
       * Changes of the controls not applied yet belong to the chat of the block that is left.
       */
      resetSettingsControls(blockUUID) {
        this.settingsChanges.clear();
        SettingsColorPickerState.close(blockUUID);
      }
      /**
       * When the AI switches the layout, the panel remembers the design values the user left the previous one with.
       */
      rememberLayoutSettings(jsonConfig) {
        const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(this.getValue());
        if (!this.hasLayoutsStrip() || !blockUUID) {
          return void 0;
        }
        return rememberLayoutSettings({
          layouts: this.layouts,
          previousJsonConfig: WidgetsBlockConfigUtils.getJsonConfig(this.getValue()),
          jsonConfig,
          memory: LayoutsStripState.getLatestLayoutSettings(blockUUID)
        });
      }
      getDomainModelRevision() {
        return WidgetsBlockConfigUtils.getJsonConfig(this.getValue());
      }
      getChatkitTheme(container) {
        const vars = this.api.getEditorConfig()?.editorThemeVariables;
        return createChatKitTheme(createEditorThemeVariableReader(vars, container));
      }
      openAttachImageLibrary({ onSelect, onCancel, onError }) {
        try {
          window.StripoEditorApi.actionsApi.openImageLibrary(null, onSelect, onCancel);
        } catch (e) {
          onError(e);
        }
      }
    };
  }
}
const WidgetStorageState = Object.freeze({
  // The widget does not collect data, so it needs no storage
  NONE: "none",
  MISSING: "missing",
  CHOSEN: "chosen"
});
function resolveWidgetStorageStatus({ hasDataService, ampServiceUrl, ampFormServices }) {
  if (!hasDataService) {
    return { state: WidgetStorageState.NONE };
  }
  if (!ampServiceUrl) {
    return { state: WidgetStorageState.MISSING };
  }
  const service = (ampFormServices || []).find((item) => item?.value === ampServiceUrl);
  return { state: WidgetStorageState.CHOSEN, name: service?.label || ampServiceUrl };
}
function isListedStorage(ampServiceUrl, ampFormServices) {
  return !!ampServiceUrl && (ampFormServices || []).some((item) => item?.value === ampServiceUrl);
}
const SETTINGS_COLOR_LAYER = "settingsColorLayer";
const SETTINGS_COLOR = "settingsColor";
const SETTINGS_COLOR_CLOSE = "settingsColorClose";
const AI_PANEL_CONTROL_ID = "widgets-ai-panel-control";
class AiPanelControlBuilder {
  static buildControl(widgetConfig2) {
    return class extends Control {
      getId() {
        return `${AI_PANEL_CONTROL_ID}_${widgetConfig2.widgetId}`;
      }
      getTemplate() {
        const storageBlock = widgetConfig2.hasDataService ? `
                        <div class="container widgets-storage-block" tabindex="-1">
                            <${UIElementType.AMP_FORM_SERVICE_PICKER} ${UEAttr.AMP_FORM_SERVICE_PICKER.name}="dataService"></${UIElementType.AMP_FORM_SERVICE_PICKER}>
                        </div>` : "";
        return `
                    <div class="ui-editor-widgets-ai-panel-control">
                        <${AI_PANEL_UI_ELEMENT_ID}_${widgetConfig2.widgetId} name="widgetAiPanel"></${AI_PANEL_UI_ELEMENT_ID}_${widgetConfig2.widgetId}>${storageBlock}
                        <div class="widgets-settings-color-layer" ${UEAttr.DEFAULT.name}="${SETTINGS_COLOR_LAYER}">
                            <${UIElementType.LABEL} ${UEAttr.LABEL.text}="${this.api.translate("Color")}"></${UIElementType.LABEL}>
                            <${UIElementType.COLOR} ${UEAttr.COLOR.name}="${SETTINGS_COLOR}"></${UIElementType.COLOR}>
                            <${UIElementType.BUTTON} ${UEAttr.BUTTON.name}="${SETTINGS_COLOR_CLOSE}" ${UEAttr.BUTTON.caption}="${this.api.translate("Close")}"></${UIElementType.BUTTON}>
                        </div>
                    </div>
                `;
      }
      onRender() {
        this.node = void 0;
        this.unsubscribeSettingsColorPicker?.();
        this.unsubscribeSettingsColorPicker = void 0;
        this.renderSettingsColorPicker();
        this.api.onValueChanged(SETTINGS_COLOR, (color) => {
          SettingsColorPickerState.getRequest(this.getBlockUUID())?.onPick(color);
        });
        this.api.onValueChanged(SETTINGS_COLOR_CLOSE, () => SettingsColorPickerState.close(this.getBlockUUID()));
        this.api.onValueChanged("widgetAiPanel", async (updatedNodeConfigStr) => {
          const updatedNodeConfig = JSON.parse(updatedNodeConfigStr);
          const node = this.node;
          const blockUUID = WidgetsBlockConfigUtils.getBlockUUID(updatedNodeConfig);
          const isLayoutChange = LayoutsStripState.isLayoutChange(blockUUID, updatedNodeConfigStr);
          const change = isLayoutChange ? "layout has been changed" : "widget has been updated";
          let applied = false;
          LayoutsStripState.startWidgetChange(blockUUID, updatedNodeConfigStr);
          try {
            applied = await WidgetService.applyWidgetModification({
              updatedNodeConfig,
              widgetConfig: widgetConfig2,
              api: this.api,
              documentModifier: this.api.getDocumentModifier(),
              node,
              versionHistoryMessage: `"${this.api.translate(widgetConfig2.name)}" ${this.api.translate(change)}`,
              isActual: () => LayoutsStripState.isLatestWidgetChange(blockUUID, updatedNodeConfigStr)
            });
          } catch (e) {
            if (!isLayoutChange) {
              throw e;
            }
            console.error("Failed to apply widget layout:", e);
            node === this.node && this.api.updateValues({ "widgetAiPanel": node.getNodeConfig() });
          } finally {
            LayoutsStripState.finishWidgetChange(blockUUID, updatedNodeConfigStr);
            LayoutsStripState.settleLayoutSettings(blockUUID, updatedNodeConfigStr, applied);
            isLayoutChange && LayoutsStripState.finishLayoutChange(blockUUID, updatedNodeConfigStr);
          }
        });
        widgetConfig2.hasDataService && this.api.onValueChanged("dataService", async (ampServiceUrl, oldAmpServiceUrl) => {
          if (!ampServiceUrl && !!oldAmpServiceUrl) {
            return;
          }
          const node = this.node;
          isListedStorage(ampServiceUrl, this.api.getEditorConfig()?.ampFormServices) && WidgetMenuState.setStorageBlockOpen(WidgetsBlockConfigUtils.getBlockUUID(node.getNodeConfig()), false);
          await WidgetService.applyWidgetAmpServiceUrlModification({
            ampServiceUrl,
            widgetConfig: widgetConfig2,
            api: this.api,
            documentModifier: this.api.getDocumentModifier(),
            node,
            versionHistoryMessage: `"${this.api.translate(widgetConfig2.name)}" ${this.api.translate("widget has been updated")}`
          });
        });
      }
      onTemplateNodeUpdated(node) {
        const previousBlockUUID = this.getBlockUUID();
        this.node = node;
        if (previousBlockUUID !== this.getBlockUUID()) {
          this.unsubscribeSettingsColorPicker?.();
          this.unsubscribeSettingsColorPicker = SettingsColorPickerState.subscribe(this.getBlockUUID(), () => this.renderSettingsColorPicker());
          this.renderSettingsColorPicker();
        }
        const nodeConfig = node.getNodeConfig();
        this.api.updateValues({
          "widgetAiPanel": nodeConfig,
          ...widgetConfig2.hasDataService ? { "dataService": WidgetsBlockConfigUtils.getAmpServiceUrl(nodeConfig) } : {}
        });
      }
      onDestroy() {
        this.unsubscribeSettingsColorPicker?.();
      }
      getBlockUUID() {
        return WidgetsBlockConfigUtils.getBlockUUID(this.node?.getNodeConfig());
      }
      renderSettingsColorPicker() {
        const request = SettingsColorPickerState.getRequest(this.getBlockUUID());
        request && this.api.updateValues({ [SETTINGS_COLOR]: request.value });
        this.api.setVisibility(SETTINGS_COLOR_LAYER, !!request);
      }
    };
  }
}
const WIDGET_MENU_UI_ELEMENT_ID = "widgets-panel-menu-ui-element";
const MANAGE_OPTIONS_PROMPT = "Let me show or hide the content elements of this widget.";
const STYLES_PROMPT = "Let me change the styles of this widget.";
class WidgetMenuUiElement extends UIElement {
  getId() {
    return WIDGET_MENU_UI_ELEMENT_ID;
  }
  getTemplate() {
    return `
            <div class="widgets-panel-menu">
                <button type="button" class="widgets-panel-menu__toggle" aria-haspopup="menu" aria-expanded="false">
                    <ue-icon src="more" class="icon-button"></ue-icon>
                </button>
                <ue-icon src="popup-pointer-light-bottom" class="widgets-header-ear"></ue-icon>
                <div class="widgets-panel-menu__dropdown" hidden>
                    <div class="menu" role="menu">
                        <button type="button" class="menu-item" role="menuitem" data-action="options">
                            <ue-icon src="eye" class="icon-text"></ue-icon>
                            <span class="menu-item-text">${this.api.translate("Manage Options")}</span>
                        </button>
                        <button type="button" class="menu-item" role="menuitem" data-action="styles">
                            <ue-icon src="appearance" class="icon-text"></ue-icon>
                            <span class="menu-item-text">${this.api.translate("Styles")}</span>
                        </button>
                        <button type="button" class="menu-item widgets-panel-menu__storage" role="menuitem" data-action="storage">
                            <ue-icon src="data" class="icon-text widgets-panel-menu__storage-icon"></ue-icon>
                            <span class="menu-item-text">
                                <span>${this.api.translate("Data Storage")}</span>
                                <span class="widgets-panel-menu__storage-name"></span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        `;
  }
  onRender(container) {
    this.root = container.querySelector(".widgets-panel-menu");
    this.toggle = container.querySelector(".widgets-panel-menu__toggle");
    this.dropdown = container.querySelector(".widgets-panel-menu__dropdown");
    this.items = [...container.querySelectorAll('[role="menuitem"]')];
    this.storageItem = container.querySelector('[data-action="storage"]');
    this.storageName = container.querySelector(".widgets-panel-menu__storage-name");
    this.toggle.setAttribute("aria-label", this.api.translate("More actions"));
    this.toggle.title = this.api.translate("More actions");
    this.toggle.addEventListener("click", () => this.isOpen() ? this.close() : this.open());
    this.items.forEach((item) => item.addEventListener("click", () => this.onItemClick(item.dataset.action)));
    this.dropdown.addEventListener("keydown", (event) => this.onDropdownKeydown(event));
    this.onDocumentPointerDown = (event) => !event.composedPath().includes(this.root) && this.close();
    this.onWindowResize = () => this.close();
    this.renderState();
  }
  onDestroy() {
    super.onDestroy();
    this.close();
    this.unsubscribe?.();
  }
  getValue() {
    return this.value;
  }
  setValue(value) {
    const blockUUID = value?.blockUUID;
    if (blockUUID !== this.value?.blockUUID) {
      this.close();
      this.unsubscribe?.();
      const unsubscribers = blockUUID ? [LayoutsStripState, WidgetMenuState].map((state) => state.subscribe(blockUUID, () => this.renderState())) : [];
      this.unsubscribe = unsubscribers.length ? () => unsubscribers.forEach((unsubscribe) => unsubscribe()) : void 0;
    }
    this.value = value;
    this.renderState();
  }
  renderState() {
    if (!this.root) {
      return;
    }
    const { state, name } = this.getStorageStatus();
    this.root.dataset.storageState = state;
    this.root.dataset.storageOpen = `${WidgetMenuState.isStorageBlockOpen(this.value?.blockUUID)}`;
    this.storageItem.hidden = state === WidgetStorageState.NONE;
    this.storageName.textContent = state === WidgetStorageState.CHOSEN ? name : this.api.translate("Storage is not chosen");
    this.storageName.title = this.storageName.textContent;
    const aiResponding = LayoutsStripState.isAiResponding(this.value?.blockUUID);
    this.items.filter((item) => item.dataset.action !== "storage").forEach((item) => item.disabled = aiResponding);
  }
  getStorageStatus() {
    return resolveWidgetStorageStatus({
      hasDataService: this.value?.hasDataService,
      ampServiceUrl: this.value?.ampServiceUrl,
      ampFormServices: this.api.getEditorConfig()?.ampFormServices
    });
  }
  isOpen() {
    return !this.dropdown.hidden;
  }
  open() {
    if (!this.value?.blockUUID) {
      return;
    }
    this.renderState();
    const toggleRect = this.toggle.getBoundingClientRect();
    this.dropdown.style.top = `${toggleRect.bottom}px`;
    this.dropdown.style.right = `${document.documentElement.clientWidth - toggleRect.right}px`;
    this.dropdown.hidden = false;
    this.toggle.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", this.onDocumentPointerDown, true);
    window.addEventListener("resize", this.onWindowResize);
    this.items.find((item) => !item.hidden && !item.disabled)?.focus();
  }
  close({ restoreFocus = false } = {}) {
    if (!this.dropdown || !this.isOpen()) {
      return;
    }
    this.dropdown.hidden = true;
    this.toggle.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", this.onDocumentPointerDown, true);
    window.removeEventListener("resize", this.onWindowResize);
    restoreFocus && this.toggle.focus();
  }
  onItemClick(action) {
    const blockUUID = this.value?.blockUUID;
    this.close();
    if (!blockUUID) {
      return;
    }
    switch (action) {
      case "options":
        WidgetMenuState.sendPrompt(blockUUID, this.api.translate(MANAGE_OPTIONS_PROMPT));
        break;
      case "styles":
        WidgetMenuState.sendPrompt(blockUUID, this.api.translate(STYLES_PROMPT));
        break;
      case "storage":
        WidgetMenuState.setStorageBlockOpen(blockUUID, true);
        break;
    }
  }
  onDropdownKeydown(event) {
    if (event.key === "Escape") {
      event.stopPropagation();
      this.close({ restoreFocus: true });
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }
    event.preventDefault();
    const items = this.items.filter((item) => !item.hidden && !item.disabled);
    const index = items.indexOf(this.root.getRootNode().activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  }
}
const WIDGET_MENU_CONTROL_ID = "widgets-panel-menu";
class WidgetMenuControlBuilder {
  static buildControl(widgetConfig2) {
    return class extends Control {
      getId() {
        return `${WIDGET_MENU_CONTROL_ID}_${widgetConfig2.widgetId}`;
      }
      getTemplate() {
        return `<${WIDGET_MENU_UI_ELEMENT_ID} name="widgetMenu"></${WIDGET_MENU_UI_ELEMENT_ID}>`;
      }
      onTemplateNodeUpdated(node) {
        const nodeConfig = node.getNodeConfig();
        this.api.updateValues({
          "widgetMenu": {
            blockUUID: WidgetsBlockConfigUtils.getBlockUUID(nodeConfig),
            hasDataService: !!widgetConfig2.hasDataService,
            ampServiceUrl: WidgetsBlockConfigUtils.getAmpServiceUrl(nodeConfig)
          }
        });
      }
    };
  }
}
const cs = {
  "Widgets": "Widgety",
  "AI Assistant": "AI asistent",
  "Describe what you want to modify...": "Popište, co chcete upravit...",
  "Attach Image": "Připojit obrázek",
  "widget has been updated": "widget byl aktualizován",
  "Search by name": "Hledat podle názvu",
  "No widgets found": "Nebyly nalezeny žádné widgety",
  "Utility / Content": "Nástroje / Obsah",
  "Forms": "Formuláře",
  "Gamification": "Gamifikace",
  "eCommerce": "E-commerce",
  "Personalized Images": "Personalizované obrázky",
  "Layouts": "Rozvržení",
  "Show layouts": "Zobrazit rozvržení",
  "Hide layouts": "Skrýt rozvržení",
  "layout has been changed": "rozvržení bylo změněno",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Změnili jste vzhled tohoto rozvržení. Přenést změny do „{layoutName}“?",
  "Transfer": "Přenést",
  "Do not transfer": "Nepřenášet",
  "Cancel": "Zrušit",
  "Color": "Barva",
  "Close": "Zavřít",
  "More actions": "Další akce",
  "Manage Options": "Spravovat možnosti",
  "Styles": "Styly",
  "Data Storage": "Úložiště dat",
  "Storage is not chosen": "Úložiště není vybráno",
  "Let me show or hide the content elements of this widget.": "Umožni mi zobrazit nebo skrýt obsahové prvky tohoto widgetu.",
  "Let me change the styles of this widget.": "Umožni mi změnit styly tohoto widgetu."
};
const de = {
  "Widgets": "Widgets",
  "AI Assistant": "KI-Assistent",
  "Describe what you want to modify...": "Beschreiben Sie, was Sie ändern möchten...",
  "Attach Image": "Bild anhängen",
  "widget has been updated": "widget wurde aktualisiert",
  "Search by name": "Nach Namen suchen",
  "No widgets found": "Keine Widgets gefunden",
  "Utility / Content": "Utility / Inhalt",
  "Forms": "Formulare",
  "Gamification": "Gamification",
  "eCommerce": "E-Commerce",
  "Personalized Images": "Personalisierte Bilder",
  "Layouts": "Layouts",
  "Show layouts": "Layouts anzeigen",
  "Hide layouts": "Layouts ausblenden",
  "layout has been changed": "Layout wurde geändert",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Sie haben das Design dieses Layouts geändert. Änderungen auf „{layoutName}“ übertragen?",
  "Transfer": "Übertragen",
  "Do not transfer": "Nicht übertragen",
  "Cancel": "Abbrechen",
  "Color": "Farbe",
  "Close": "Schließen",
  "More actions": "Weitere Aktionen",
  "Manage Options": "Optionen verwalten",
  "Styles": "Stile",
  "Data Storage": "Datenspeicher",
  "Storage is not chosen": "Kein Speicher ausgewählt",
  "Let me show or hide the content elements of this widget.": "Lass mich die Inhaltselemente dieses Widgets ein- oder ausblenden.",
  "Let me change the styles of this widget.": "Lass mich die Stile dieses Widgets ändern."
};
const en = {
  "Widgets": "Widgets",
  "AI Assistant": "AI Assistant",
  "Describe what you want to modify...": "Describe what you want to modify...",
  "Attach Image": "Attach Image",
  "widget has been updated": "widget has been updated",
  "Search by name": "Search by name",
  "No widgets found": "No widgets found",
  "Utility / Content": "Utility / Content",
  "Forms": "Forms",
  "Gamification": "Gamification",
  "eCommerce": "eCommerce",
  "Personalized Images": "Personalized Images",
  "Layouts": "Layouts",
  "Show layouts": "Show layouts",
  "Hide layouts": "Hide layouts",
  "layout has been changed": "layout has been changed",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': 'You changed the design of this layout. Transfer the changes to "{layoutName}"?',
  "Transfer": "Transfer",
  "Do not transfer": "Do not transfer",
  "Cancel": "Cancel",
  "Color": "Color",
  "Close": "Close",
  "More actions": "More actions",
  "Manage Options": "Manage Options",
  "Styles": "Styles",
  "Data Storage": "Data Storage",
  "Storage is not chosen": "Storage is not chosen",
  "Let me show or hide the content elements of this widget.": "Let me show or hide the content elements of this widget.",
  "Let me change the styles of this widget.": "Let me change the styles of this widget."
};
const es = {
  "Widgets": "Widgets",
  "AI Assistant": "Asistente de IA",
  "Describe what you want to modify...": "Describe lo que quieres modificar...",
  "Attach Image": "Adjuntar imagen",
  "widget has been updated": "el widget ha sido actualizado",
  "Search by name": "Buscar por nombre",
  "No widgets found": "No se encontraron widgets",
  "Utility / Content": "Utilidad / Contenido",
  "Forms": "Formularios",
  "Gamification": "Gamificación",
  "eCommerce": "Comercio electrónico",
  "Personalized Images": "Imágenes personalizadas",
  "Layouts": "Diseños",
  "Show layouts": "Mostrar diseños",
  "Hide layouts": "Ocultar diseños",
  "layout has been changed": "se ha cambiado el diseño",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Has cambiado el estilo de este diseño. ¿Transferir los cambios a «{layoutName}»?",
  "Transfer": "Transferir",
  "Do not transfer": "No transferir",
  "Cancel": "Cancelar",
  "Color": "Color",
  "Close": "Cerrar",
  "More actions": "Más acciones",
  "Manage Options": "Gestionar opciones",
  "Styles": "Estilos",
  "Data Storage": "Almacenamiento de datos",
  "Storage is not chosen": "No se ha elegido ningún almacenamiento",
  "Let me show or hide the content elements of this widget.": "Permíteme mostrar u ocultar los elementos de contenido de este widget.",
  "Let me change the styles of this widget.": "Permíteme cambiar los estilos de este widget."
};
const fr = {
  "Widgets": "Widgets",
  "AI Assistant": "Assistant IA",
  "Describe what you want to modify...": "Décrivez ce que vous souhaitez modifier...",
  "Attach Image": "Joindre une image",
  "widget has been updated": "le widget a été mis à jour",
  "Search by name": "Rechercher par nom",
  "No widgets found": "Aucun widget trouvé",
  "Utility / Content": "Utilitaires / Contenu",
  "Forms": "Formulaires",
  "Gamification": "Gamification",
  "eCommerce": "E-commerce",
  "Personalized Images": "Images personnalisées",
  "Layouts": "Mises en page",
  "Show layouts": "Afficher les mises en page",
  "Hide layouts": "Masquer les mises en page",
  "layout has been changed": "la mise en page a été modifiée",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Vous avez modifié le style de cette mise en page. Transférer les modifications vers « {layoutName} » ?",
  "Transfer": "Transférer",
  "Do not transfer": "Ne pas transférer",
  "Cancel": "Annuler",
  "Color": "Couleur",
  "Close": "Fermer",
  "More actions": "Plus d'actions",
  "Manage Options": "Gérer les options",
  "Styles": "Styles",
  "Data Storage": "Stockage des données",
  "Storage is not chosen": "Aucun stockage choisi",
  "Let me show or hide the content elements of this widget.": "Permets-moi d'afficher ou de masquer les éléments de contenu de ce widget.",
  "Let me change the styles of this widget.": "Permets-moi de modifier les styles de ce widget."
};
const it = {
  "Widgets": "Widget",
  "AI Assistant": "Assistente IA",
  "Describe what you want to modify...": "Descrivi cosa vuoi modificare...",
  "Attach Image": "Allega immagine",
  "widget has been updated": "il widget è stato aggiornato",
  "Search by name": "Cerca per nome",
  "No widgets found": "Nessun widget trovato",
  "Utility / Content": "Utilità / Contenuto",
  "Forms": "Moduli",
  "Gamification": "Gamification",
  "eCommerce": "E-commerce",
  "Personalized Images": "Immagini personalizzate",
  "Layouts": "Layout",
  "Show layouts": "Mostra layout",
  "Hide layouts": "Nascondi layout",
  "layout has been changed": "il layout è stato modificato",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Hai modificato lo stile di questo layout. Trasferire le modifiche a «{layoutName}»?",
  "Transfer": "Trasferisci",
  "Do not transfer": "Non trasferire",
  "Cancel": "Annulla",
  "Color": "Colore",
  "Close": "Chiudi",
  "More actions": "Altre azioni",
  "Manage Options": "Gestisci opzioni",
  "Styles": "Stili",
  "Data Storage": "Archiviazione dati",
  "Storage is not chosen": "Nessuna archiviazione scelta",
  "Let me show or hide the content elements of this widget.": "Permettimi di mostrare o nascondere gli elementi di contenuto di questo widget.",
  "Let me change the styles of this widget.": "Permettimi di modificare gli stili di questo widget."
};
const ptBr = {
  "Widgets": "Widgets",
  "AI Assistant": "Assistente de IA",
  "Describe what you want to modify...": "Descreva o que você deseja modificar...",
  "Attach Image": "Anexar imagem",
  "widget has been updated": "o widget foi atualizado",
  "Search by name": "Pesquisar por nome",
  "No widgets found": "Nenhum widget encontrado",
  "Utility / Content": "Utilitários / Conteúdo",
  "Forms": "Formulários",
  "Gamification": "Gamificação",
  "eCommerce": "E-commerce",
  "Personalized Images": "Imagens personalizadas",
  "Layouts": "Layouts",
  "Show layouts": "Mostrar layouts",
  "Hide layouts": "Ocultar layouts",
  "layout has been changed": "o layout foi alterado",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': 'Você alterou o estilo deste layout. Transferir as alterações para "{layoutName}"?',
  "Transfer": "Transferir",
  "Do not transfer": "Não transferir",
  "Cancel": "Cancelar",
  "Color": "Cor",
  "Close": "Fechar",
  "More actions": "Mais ações",
  "Manage Options": "Gerenciar opções",
  "Styles": "Estilos",
  "Data Storage": "Armazenamento de dados",
  "Storage is not chosen": "Nenhum armazenamento escolhido",
  "Let me show or hide the content elements of this widget.": "Deixe-me mostrar ou ocultar os elementos de conteúdo deste widget.",
  "Let me change the styles of this widget.": "Deixe-me alterar os estilos deste widget."
};
const ru = {
  "Widgets": "Виджеты",
  "AI Assistant": "ИИ-помощник",
  "Describe what you want to modify...": "Опишите, что вы хотите изменить...",
  "Attach Image": "Прикрепить изображение",
  "widget has been updated": "виджет был обновлен",
  "Search by name": "Поиск по имени",
  "No widgets found": "Виджеты не найдены",
  "Utility / Content": "Утилиты / Контент",
  "Forms": "Формы",
  "Gamification": "Геймификация",
  "eCommerce": "Электронная коммерция",
  "Personalized Images": "Персонализированные изображения",
  "Layouts": "Макеты",
  "Show layouts": "Показать макеты",
  "Hide layouts": "Скрыть макеты",
  "layout has been changed": "макет был изменён",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Вы меняли оформление этого макета. Перенести изменения на «{layoutName}»?",
  "Transfer": "Перенести",
  "Do not transfer": "Не переносить",
  "Cancel": "Отмена",
  "Color": "Цвет",
  "Close": "Закрыть",
  "More actions": "Больше действий",
  "Manage Options": "Управлять опциями",
  "Styles": "Стили",
  "Data Storage": "Хранилище данных",
  "Storage is not chosen": "Хранилище не выбрано",
  "Let me show or hide the content elements of this widget.": "Дай мне возможность показать или скрыть элементы контента этого виджета.",
  "Let me change the styles of this widget.": "Дай мне возможность изменить стили этого виджета."
};
const tr = {
  "Widgets": "Widget'lar",
  "AI Assistant": "Yapay Zekâ Asistanı",
  "Describe what you want to modify...": "Neyi değiştirmek istediğinizi açıklayın...",
  "Attach Image": "Görsel ekle",
  "widget has been updated": "widget güncellendi",
  "Search by name": "Ada göre ara",
  "No widgets found": "Widget bulunamadı",
  "Utility / Content": "Yardımcı / İçerik",
  "Forms": "Formlar",
  "Gamification": "Oyunlaştırma",
  "eCommerce": "E-ticaret",
  "Personalized Images": "Kişiselleştirilmiş görseller",
  "Layouts": "Düzenler",
  "Show layouts": "Düzenleri göster",
  "Hide layouts": "Düzenleri gizle",
  "layout has been changed": "düzen değiştirildi",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': 'Bu düzenin tasarımını değiştirdiniz. Değişiklikler "{layoutName}" düzenine aktarılsın mı?',
  "Transfer": "Aktar",
  "Do not transfer": "Aktarma",
  "Cancel": "İptal",
  "Color": "Renk",
  "Close": "Kapat",
  "More actions": "Diğer işlemler",
  "Manage Options": "Seçenekleri yönet",
  "Styles": "Stiller",
  "Data Storage": "Veri depolama",
  "Storage is not chosen": "Depolama seçilmedi",
  "Let me show or hide the content elements of this widget.": "Bu widget'ın içerik öğelerini göstermeme veya gizlememe izin ver.",
  "Let me change the styles of this widget.": "Bu widget'ın stillerini değiştirmeme izin ver."
};
const uk = {
  "Widgets": "Віджети",
  "AI Assistant": "ШІ асистент",
  "Describe what you want to modify...": "Опишіть, що ви хочете змінити...",
  "Attach Image": "Прикріпити зображення",
  "widget has been updated": "віджет було оновлено",
  "Search by name": "Пошук за назвою",
  "No widgets found": "Віджетів не знайдено",
  "Utility / Content": "Утиліти / Контент",
  "Forms": "Форми",
  "Gamification": "Гейміфікація",
  "eCommerce": "Електронна комерція",
  "Personalized Images": "Персоналізовані зображення",
  "Layouts": "Макети",
  "Show layouts": "Показати макети",
  "Hide layouts": "Сховати макети",
  "layout has been changed": "макет було змінено",
  'You changed the design of this layout. Transfer the changes to "{layoutName}"?': "Ви змінювали оформлення цього макета. Перенести зміни на «{layoutName}»?",
  "Transfer": "Перенести",
  "Do not transfer": "Не переносити",
  "Cancel": "Скасувати",
  "Color": "Колір",
  "Close": "Закрити",
  "More actions": "Більше дій",
  "Manage Options": "Керувати опціями",
  "Styles": "Стилі",
  "Data Storage": "Сховище даних",
  "Storage is not chosen": "Сховище не обрано",
  "Let me show or hide the content elements of this widget.": "Дай мені змогу показати чи сховати елементи вмісту цього віджета.",
  "Let me change the styles of this widget.": "Дай мені змогу змінити стилі цього віджета."
};
class LocalizationBuilder {
  static buildLocalization(widgetsConfig2) {
    const localizations = {
      "cs": cs,
      "de": de,
      "en": en,
      "es": es,
      "fr": fr,
      "it": it,
      "pt-br": ptBr,
      "ru": ru,
      "tr": tr,
      "uk": uk
    };
    widgetsConfig2.forEach((widgetConfig2) => {
      if (widgetConfig2.translations) {
        for (const key in widgetConfig2.translations) {
          const langTranslations = widgetConfig2.translations[key];
          if (langTranslations && typeof langTranslations === "object") {
            localizations[key] = {
              ...localizations[key] || {},
              ...langTranslations
            };
          }
        }
      }
    });
    return localizations;
  }
}
const LAYOUTS_TOGGLE_UI_ELEMENT_ID = "widgets-layouts-toggle-ui-element";
class LayoutsToggleUiElement extends UIElement {
  getId() {
    return LAYOUTS_TOGGLE_UI_ELEMENT_ID;
  }
  getTemplate() {
    return `<div class="widgets-layouts-toggle-wrapper">
            <button type="button" class="widgets-layouts-toggle">
                <ue-icon src="stripe" class="icon-button"></ue-icon>
            </button>
            <ue-icon src="popup-pointer-light-bottom" class="widgets-header-ear"></ue-icon>
        </div>`;
  }
  onRender(container) {
    this.button = container.querySelector(".widgets-layouts-toggle");
    this.button.addEventListener("click", () => this.onClick());
    this.renderState();
  }
  onDestroy() {
    super.onDestroy();
    this.unsubscribe?.();
  }
  getValue() {
    return this.blockUUID;
  }
  setValue(blockUUID) {
    if (blockUUID === this.blockUUID) {
      return;
    }
    this.unsubscribe?.();
    this.blockUUID = blockUUID;
    const unsubscribers = blockUUID ? [LayoutsStripState, WidgetMenuState].map((state) => state.subscribe(blockUUID, () => this.renderState())) : [];
    this.unsubscribe = unsubscribers.length ? () => unsubscribers.forEach((unsubscribe) => unsubscribe()) : void 0;
    this.renderState();
  }
  onClick() {
    if (!this.blockUUID) {
      return;
    }
    if (!WidgetMenuState.isStorageBlockOpen(this.blockUUID)) {
      LayoutsStripState.toggleCollapsed(this.blockUUID);
      return;
    }
    WidgetMenuState.setStorageBlockOpen(this.blockUUID, false);
    LayoutsStripState.isCollapsed(this.blockUUID) && LayoutsStripState.toggleCollapsed(this.blockUUID);
  }
  renderState() {
    if (!this.button) {
      return;
    }
    const expanded = !LayoutsStripState.isCollapsed(this.blockUUID) && !WidgetMenuState.isStorageBlockOpen(this.blockUUID);
    this.button.setAttribute("aria-pressed", `${expanded}`);
    this.button.setAttribute("aria-label", this.api.translate("Layouts"));
    this.button.title = this.api.translate(expanded ? "Hide layouts" : "Show layouts");
  }
}
const LAYOUTS_TOGGLE_CONTROL_ID = "widgets-layouts-toggle";
class LayoutsToggleControlBuilder {
  static buildControl(widgetConfig2) {
    return class extends Control {
      getId() {
        return `${LAYOUTS_TOGGLE_CONTROL_ID}_${widgetConfig2.widgetId}`;
      }
      getTemplate() {
        return `<${LAYOUTS_TOGGLE_UI_ELEMENT_ID} name="layoutsToggle"></${LAYOUTS_TOGGLE_UI_ELEMENT_ID}>`;
      }
      onTemplateNodeUpdated(node) {
        this.api.updateValues({
          "layoutsToggle": WidgetsBlockConfigUtils.getBlockUUID(node.getNodeConfig())
        });
      }
    };
  }
}
class WidgetsPanelRegistryBuilder {
  static buildWidgetsSettingsPanel(widgetsConfig2) {
    return class extends SettingsPanelRegistry {
      registerBlockControls(controls2) {
        widgetsConfig2.forEach((widgetConfig2) => {
          const tabControls = [{ id: `${AI_PANEL_CONTROL_ID}_${widgetConfig2.widgetId}`, withFullHeight: true }];
          controls2[widgetConfig2.widgetId] = [
            new SettingsPanelTab(
              "widgetsAi",
              tabControls
            ).withLabel("Stripo AI")
          ];
        });
      }
      registerBlockHeaderControls(headerControls) {
        widgetsConfig2.forEach((widgetConfig2) => {
          headerControls[widgetConfig2.widgetId] = [
            ...hasLayoutsStrip(getWidgetLayouts(widgetConfig2)) ? [`${LAYOUTS_TOGGLE_CONTROL_ID}_${widgetConfig2.widgetId}`] : [],
            `${WIDGET_MENU_CONTROL_ID}_${widgetConfig2.widgetId}`
          ];
        });
      }
    };
  }
}
const ICON_DATA_URI$3 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';
const WIDGET_ID = "00000000-0000-0000-0000-00000000d001";
const widgetsConfig$2 = [{
  widgetId: WIDGET_ID,
  type: "BLOCK",
  name: "Rating",
  category: "UTILITY_CONTENT",
  iconUrl: ICON_DATA_URI$3,
  hoverIconUrl: ICON_DATA_URI$3,
  allowInnerBlocksSelection: false,
  showAmpOnlyForBothMimeTypeView: false,
  hasDataService: false,
  dataFields: [
    { key: "rating", path: "options.rating", label: "Rating value", type: "number" },
    { key: "caption", path: "options.caption", label: "Rating caption", type: "text" },
    { key: "colors", path: "options.colors", label: "Colors", type: "list", max: 2, itemFields: [
      { key: "name", path: "name", label: "Name", type: "text" }
    ] }
  ],
  initialJsonConfig: { options: { rating: 4.2, caption: "121 Ratings", colors: [{ name: "Template", hex: "#000000" }] } },
  initialTemplate: `<td align="left" data-widget="${WIDGET_ID}"><p class="e2e-widget-rating">4.2</p><p class="e2e-widget-caption">121 Ratings</p><p class="e2e-widget-colors">Template</p></td>`,
  translations: { uk: { Rating: "Рейтинг" } }
}];
const extensionBuilder$2 = new ExtensionBuilder$1().addStyles(panelStyles).withLocalization(LocalizationBuilder.buildLocalization(widgetsConfig$2)).withSettingsPanelRegistry(WidgetsPanelRegistryBuilder.buildWidgetsSettingsPanel(widgetsConfig$2)).addModulesPanelTab(WidgetsPanelBuilder.buildWidgetsPanel(widgetsConfig$2)).addUiElement(HoveredIconUiElement).addUiElement(NavHeaderUiElement).addUiElement(WidgetMenuUiElement);
widgetsConfig$2.forEach((widgetConfig2) => {
  extensionBuilder$2.addBlock(WidgetsBlockBuilder.buildBlock(widgetConfig2));
  extensionBuilder$2.addUiElement(AiPanelUiElementBuilder.buildUiElement(widgetConfig2));
  extensionBuilder$2.addControl(AiPanelControlBuilder.buildControl(widgetConfig2));
  extensionBuilder$2.addControl(WidgetMenuControlBuilder.buildControl(widgetConfig2));
});
const extension$2 = extensionBuilder$2.build();
Object.defineProperty(extension$2, "getId", { value: () => "widgets-panel" });
const ICON_DATA_URI$2 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';
let widgetIndex = 0;
const buildWidgetConfig$1 = (name, category, translations2) => {
  const id = `00000000-0000-0000-0000-${String(++widgetIndex).padStart(12, "0")}`;
  return {
    widgetId: id,
    type: "BLOCK",
    name,
    category,
    translations: translations2,
    iconUrl: ICON_DATA_URI$2,
    hoverIconUrl: ICON_DATA_URI$2,
    allowInnerBlocksSelection: false,
    showAmpOnlyForBothMimeTypeView: false,
    hasDataService: false,
    initialJsonConfig: {},
    initialTemplate: `<td align="left" data-widget="${id}"><p>${name}</p></td>`
  };
};
const widgetsConfig$1 = [
  ...["List", "Flip card", "Fortune cookie", "Countdown"].map((name) => buildWidgetConfig$1(name, "UTILITY_CONTENT")),
  buildWidgetConfig$1("Poll", "FORMS", { uk: { Poll: "Опитування" } }),
  ...["NPS survey", "Questionnaire"].map((name) => buildWidgetConfig$1(name, "FORMS")),
  ...["Scratcher", "Find differences", "Magic ball"].map((name) => buildWidgetConfig$1(name, "GAMIFICATION")),
  ...["Product carousel", "Cart reminder", "Price drop"].map((name) => buildWidgetConfig$1(name, "ECOMMERCE")),
  ...["Name banner", "Birthday card", "Weather banner", "Map pin", "Avatar badge", "Location card"].map((name) => buildWidgetConfig$1(name, "PERSONALIZED_IMAGES")),
  buildWidgetConfig$1("Personalized banner", "PERSONALIZED_IMAGES", { uk: { "Personalized banner": "Персоналізований банер" } })
];
const analyticsContext = { getFromDeeplink: () => false };
const extensionBuilder$1 = new ExtensionBuilder$1().addStyles(panelStyles).withLocalization(LocalizationBuilder.buildLocalization(widgetsConfig$1)).addModulesPanelTab(WidgetsPanelBuilder.buildWidgetsPanel(widgetsConfig$1, analyticsContext)).addUiElement(HoveredIconUiElement).addUiElement(NavHeaderUiElement);
widgetsConfig$1.forEach((widgetConfig2) => extensionBuilder$1.addBlock(WidgetsBlockBuilder.buildBlock(widgetConfig2, analyticsContext)));
const extension$1 = extensionBuilder$1.build();
Object.defineProperty(extension$1, "getId", { value: () => "widgets-panel" });
const ICON_DATA_URI$1 = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';
const buildWidgetConfig = (widgetId, name, layouts, hasDataService, jsonConfig = {}) => ({
  widgetId,
  type: "BLOCK",
  name,
  category: "UTILITY_CONTENT",
  iconUrl: ICON_DATA_URI$1,
  hoverIconUrl: ICON_DATA_URI$1,
  allowInnerBlocksSelection: false,
  showAmpOnlyForBothMimeTypeView: false,
  hasDataService,
  layouts,
  initialJsonConfig: { layout: layouts[0].id, ...jsonConfig },
  initialTemplate: `<td align="left" data-widget="${widgetId}"><p class="e2e-widget-layout">${layouts[0].id}</p></td>`,
  translations: { uk: { Simple: "Простий", Cards: "Картки", Matrix: "Матриця" } }
});
const buildPreset = (markerColor, borderWidth) => ({ styles: { marker_color: markerColor, item_border_width: borderWidth } });
const widgetsConfig = [
  buildWidgetConfig("00000000-0000-0000-0000-00000000a001", "List", [
    { id: "list-simple", name: "Simple", thumbnailUrl: ICON_DATA_URI$1, preset: buildPreset("#111111", "1px") },
    {
      id: "lists-card",
      name: "Cards",
      thumbnailUrl: ICON_DATA_URI$1,
      aliases: ["horizontal-marker-cards"],
      preset: buildPreset("#222222", "2px")
    },
    { id: "matrix", name: "Matrix", thumbnailUrl: ICON_DATA_URI$1, preset: buildPreset("#333333", "3px") }
  ], true),
  buildWidgetConfig("00000000-0000-0000-0000-00000000a002", "Scratcher", [
    { id: "scratcher", name: "Scratcher", thumbnailUrl: ICON_DATA_URI$1 }
  ], false, { show_title: true, styles: { title_color: "#333333", title_size: "20px", title_padding: "20px 20px 10px 0" } })
];
const swatchesId = "00000000-0000-0000-0000-00000000a003";
const seed = "8fed4a7ad4284dd0b5be77a3c16f2c70";
widgetsConfig.push({
  ...buildWidgetConfig(swatchesId, "Color Swatches", [{ id: "availability-list", name: "Availability list" }], false),
  showAmpOnlyForBothMimeTypeView: true,
  initialTemplate: `<td data-widget="${swatchesId}"><table class="w-pref-${seed}"><tbody>
    <tr class="es-visible-amp-html-only"><td class="esd-block-html">
      <amp-state id="palette_${seed}"><script type="application/json">{"selected":0}<\/script></amp-state>
      <p [text]="palette_${seed}.selected">AMP palette</p>
    </td></tr>
    <tr class="es-visible-simple-html-only"><td class="esd-block-html"><div>
    <style>
      .w-pref-${seed} input {position:absolute;opacity:0;width:1px;height:1px}
      .w-pref-${seed} label {display:inline-block;padding:8px}
      .w-pref-${seed} .status {display:none}
      .w-pref-${seed} #blue_${seed}:checked ~ .status-blue {display:block}
      .w-pref-${seed} #red_${seed}:checked ~ .status-red {display:block}
    </style>
    <input type="radio" name="color_${seed}" id="blue_${seed}" checked>
    <input type="radio" name="color_${seed}" id="red_${seed}">
    <label for="blue_${seed}">Blue</label><label for="red_${seed}">Red</label>
    <p class="status status-blue">Blue available</p><p class="status status-red">Red sold out</p>
  </div></td></tr></tbody></table></td>`
});
const extensionBuilder = new ExtensionBuilder$1().addStyles(panelStyles).withLocalization(LocalizationBuilder.buildLocalization(widgetsConfig)).withSettingsPanelRegistry(WidgetsPanelRegistryBuilder.buildWidgetsSettingsPanel(widgetsConfig)).addModulesPanelTab(WidgetsPanelBuilder.buildWidgetsPanel(widgetsConfig)).addUiElement(HoveredIconUiElement).addUiElement(NavHeaderUiElement).addUiElement(LayoutsToggleUiElement).addUiElement(WidgetMenuUiElement);
widgetsConfig.forEach((widgetConfig2) => {
  extensionBuilder.addBlock(WidgetsBlockBuilder.buildBlock(widgetConfig2));
  extensionBuilder.addUiElement(AiPanelUiElementBuilder.buildUiElement(widgetConfig2));
  extensionBuilder.addControl(AiPanelControlBuilder.buildControl(widgetConfig2));
  hasLayoutsStrip(getWidgetLayouts(widgetConfig2)) && extensionBuilder.addControl(LayoutsToggleControlBuilder.buildControl(widgetConfig2));
  extensionBuilder.addControl(WidgetMenuControlBuilder.buildControl(widgetConfig2));
});
const extension = extensionBuilder.build();
Object.defineProperty(extension, "getId", { value: () => "widgets-panel" });
const ICON_DATA_URI = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E';
const widgetConfig = {
  widgetId: "11111111-1111-1111-1111-111111111111",
  type: "BLOCK",
  name: "Test widget",
  iconUrl: ICON_DATA_URI,
  hoverIconUrl: ICON_DATA_URI,
  allowInnerBlocksSelection: false,
  showAmpOnlyForBothMimeTypeView: false,
  hasDataService: false,
  initialJsonConfig: {},
  initialTemplate: '<td><div data-widget="test"></div></td>'
};
const widgetsPermissionsPanel = new ExtensionBuilder$1().addStyles(panelStyles).addModulesPanelTab(WidgetsPanelBuilder.buildWidgetsPanel([widgetConfig])).addUiElement(HoveredIconUiElement).addUiElement(NavHeaderUiElement).addBlock(WidgetsBlockBuilder.buildBlock(widgetConfig)).build();
const extensionsMap = {
  cssModelModification,
  variableVisibilityControl,
  textBlockWithCustomControls,
  textBlockWithExtendedControls,
  textBlockWithRemovedControl,
  baseImageBlockExtension,
  callbackLifecycleBlock,
  displayConditionsRegression,
  containerExtension,
  productBlockFromContainerExtension,
  recommendationContainerExtension,
  extensionNames,
  customBlockBasic,
  responsiveWidthWidget,
  ampDataServiceWidget,
  syncModuleWidget,
  atomicBlockAlias,
  customBlockWithCustomRenderer,
  blocksPanelVisibility,
  customBlockWithDeprecatedCustomRenderer,
  customRendererRestrictions,
  customRendererControls,
  mergeTagsCustomRenderer,
  customBlockWithCustomContextAction,
  customStructure,
  customStripe,
  hiddenElementStateBlock,
  customNestedBlocks,
  customEmptyContainer,
  interactiveRadioRepro,
  nestedImageResizeDisabled,
  unresolvedButtonLinkRepro,
  unresolvedLinkRepro,
  textUiElementOverridden,
  demoUiElement,
  dropdownProblem: extension$3,
  orderable,
  accountWidePanel,
  repeatable,
  richTextAttrs,
  draggableBlock,
  generalSettingsStyles,
  previewStyles,
  emptyContainerLayouts,
  containerLayouts,
  initActionsBlock,
  interactionConstraints,
  externalSmartElementsLibrary,
  externalMergetags,
  externalImagesLibrary,
  fontFamilyExtension,
  extensionButtonBackgroundControl,
  textColorControlExtension,
  textStyleControlExtension,
  textSizeControlExtension,
  nestedBackgroundControl,
  nestedControlVisibility,
  stateChangeSubscriber,
  variableModeExtendedControl,
  reinitializedExtension,
  externalAiAssistant,
  externalMergeTagsPopup,
  externalMergeTagsPopupInsertAtCursor,
  externalDisplayConditions,
  externalDisplayConditionsContextMenu,
  externalDisplayConditionsExtraData,
  externalDisplayConditionsConditionsCount,
  externalVideosLibrary,
  extendedBlockPaddingsControl,
  extendedStructurePaddingsControl,
  extendedButtonPaddingsControl,
  buttonColorControlExtension,
  structureBorderControlExtension,
  buttonTextControlExtension,
  buttonBorderControlExtension,
  textLineSpacingControlExtension,
  buttonAlignControlExtension,
  extensionButtonTextSizeControl,
  buttonBorderRadiusExtension,
  extensionBuiltInButtonHoverColor,
  extensionBuiltInButtonBorderHover,
  extensionBuiltInButtonHoverTextColor,
  extensionBuiltInButtonFitToContainer,
  extensionStructureMarginsControl,
  extensionButtonMarginsControl,
  extensionButtonFixedHeightControl,
  extensionTextBlockBackgroundControl,
  extensionStructureBackgroundControl,
  structureBackgroundColorCustomRenderer,
  extensionContainerBackgroundControl,
  extensionSpacerBackgroundColorControl,
  extensionSpacerMarginsControl,
  extensionTextAlignControl,
  extensionStructureAdaptControl,
  imageSizeControlExtension,
  multiTargetImageSizeExtension,
  customTitleWithPopover,
  extensionMultiplePaddings,
  multipleTextAlignExtension,
  multipleTextStyleExtension,
  extensionStructureBackgroundImageControl,
  extensionContainerBackgroundImageControl,
  extensionButtonTextStyleAndColorControl,
  extensionButtonVisibilityControl,
  extensionContainerVisibilityControl,
  extensionImageVisibilityControl,
  extensionStructureVisibilityControl,
  extensionTextVisibilityControl,
  controlStyleReading,
  extensionContainerBorderRadiusControl,
  extensionContainerBorderControl,
  expandableControlExtension: expandableControlExtension$1,
  buttonExtensionBlock,
  selfRemovingButton,
  buttonDeletedOnCreation: createSelfRemovingButtonExtension(),
  buttonReplacedWithEmptyContainer: createSelfRemovingButtonExtension({ replace: true }),
  extensionVisibleBuiltControl,
  extensionCustomTitle,
  elementLockCategoryControl,
  onlyBlocksExtensionBlock,
  extensionMultirowModifierBlock,
  multiRowRootAttributes,
  extensionCustomBlockMultiRowModifier,
  extensionFixedHeightControl,
  blockWithDocumentChangedHook,
  blockWithHtmlSettingsPanelName,
  getEditorConfigBlock,
  runtimePermissionsBlocks,
  multipleCustomControlWithEmptyState,
  generalPanelTabExtension,
  generalMultipleTabsExtension,
  hiddenModificationTabExtension,
  modulesPanelTabExtension,
  structureWithCustomMarkupExtension,
  imageMarginsControlExtension,
  imageAlignmentControlExtension,
  textPaddingsControlExtension,
  textFixedHeightControlExtension,
  extensionSettingsPanelTitleHtml,
  extensionBlockModificationsCustomCss,
  blockNamesExtension,
  extensionMultipleSelect,
  extensionUIMessageElement,
  extensionUIPopupWithCustomControl,
  widgetsCategoriesPanel,
  widgetsDataFieldsPanel: extension$2,
  widgetsHintsPanel: extension$1,
  widgetsLayoutsPanel: extension,
  widgetsPermissionsPanel,
  firstPartyBlocksPanel,
  // new E2E lib type test extensions
  esmLib,
  cjsLib,
  // gitSample_01_Simple_Block,
  // gitSample_02_Structure_Block,
  // gitSample_03_External_Merge_Tags,
  // gitSample_04_External_Image_library,
  // gitSample_05_External_Smart_library,
  // gitSample_06_External_AI_Assistant,
  // gitSample_07_External_Custom_Font,
  // gitSample_08_External_Display_Conditions,
  // gitSample_09_External_Display_Conditions_With_Context_Menu,
  // gitSample_10_External_Videos_Library,
  // gitSample_11_Blocks_Panel,
  // gitSample_12_Logo_Block,
  gitSample_10_built_in_controls,
  customProductButtons,
  esColumnsBlock,
  getSample_externalImageGalleryTab: extension$4
};
export {
  extensionsMap as default
};
