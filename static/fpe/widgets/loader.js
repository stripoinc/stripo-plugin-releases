(function(){var e=class e{constructor(t,n){if(n!==e){e.validatedClasses.has(n)||this.validateImplementation(t,n);let r=e.validationErrors.get(n);if(r&&r.length>0)throw Error(`${n.name} has validation errors:
${r.map(e=>`  - ${e}`).join(`
`)}`)}}validateImplementation(t,n){let r=[],i=n.name,a=Object.getPrototypeOf(this);t.forEach(e=>{if(typeof this[e]!=`function`){r.push(`Method ${e}() is not defined`);return}a[e]===n.prototype[e]&&r.push(`Method ${e}() must be implemented (currently using base class error-throwing implementation)`)}),e.validatedClasses.add(n),r.length>0?(e.validationErrors.set(n,r),console.error(`[${i} Validation] ${i} validation failed:`,r)):typeof process<`u`&&process.env.NODE_ENV===`development`&&console.log(`[${i} Validation] \u2705 ${i} validated successfully`)}destroy(){}};e.validatedClasses=new Set,e.validationErrors=new Map;var t=e,n=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}isEnabled(){return!0}canBeSavedAsModule(){return!1}getContextActionsIds(){}getCustomRenderer(){}getUniqueBlockClassname(){return`esd-${this.getId()}`}onDocumentInit(){}onSelect(e){}onCopy(e){}onDelete(e){}onCreated(e){}onDocumentChanged(e){}getBlockCompositionType(){return`BLOCK`}shouldDisplayQuickAddIcon(){return!1}shouldDisplayInBlocksPanel(){return!0}allowInnerBlocksSelection(){return!0}allowInnerBlocksDND(){return!0}isNestedImageResizeEnabled(){return!0}allowInteractWithAMPWhenSelected(){return!0}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getTemplate(){throw Error(`Method getTemplate() must be implemented by the subclass`)}getTemplateStyles(){return``}getIcon(){throw Error(`Method getIcon() must be implemented by the subclass`)}getName(){throw Error(`Method getName() must be implemented by the subclass`)}getSettingsPanelTitleHtml(){return``}getDescription(){throw Error(`Method getDescription() must be implemented by the subclass`)}};n.REQUIRED_METHODS=[`getId`,`getTemplate`,`getIcon`,`getName`,`getDescription`];var r=n,i=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getPreviewHtml(e){}getPreviewInnerHtml(e){throw Error(`Method getPreviewInnerHtml() must be implemented by the subclass`)}};i.REQUIRED_METHODS=[`getPreviewInnerHtml`];var a=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getIcon(){throw Error(`Method getIcon() must be implemented by the subclass`)}getLabel(){throw Error(`Method getLabel() must be implemented by the subclass`)}onClick(e){throw Error(`Method onClick() must be implemented by the subclass`)}};a.REQUIRED_METHODS=[`getId`,`getIcon`,`getLabel`,`onClick`];var o=`esd-block-button`,s=`esd-block-text`,c=`esd-block-image`,l=`esd-structure`,u=`esd-block-video`,d=`esd-block-social`,f=`esd-block-banner`,p=`esd-block-timer`,ee=`esd-block-menu`,te=`esd-block-html`,ne=`esd-block-spacer`,re=`esd-container-frame`,ie=`esd-stripe`,ae=`esd-amp-form`,oe=(e=>(e.BUTTON=`.${o}`,e.TEXT=`.${s}`,e.IMAGE=`.${c}`,e.STRUCTURE=`.${l}`,e.VIDEO=`.${u}`,e.SOCIAL=`.${d}`,e.BANNER=`.${f}`,e.TIMER=`.${p}`,e.MENU=`.${ee}`,e.HTML=`.${te}`,e.SPACER=`.${ne}`,e.CONTAINER=`.${re}`,e.STRIPE=`.${ie}`,e.FORM=`.${ae}`,e))(oe||{}),m={name:`name`,disabled:`disabled`},se={...m,caption:`caption`,icon:`icon`},ce={...m,caption:`caption`},le={...m,minValue:`min-value`,maxValue:`max-value`,step:`step`,counterRangeEnabled:`counter-range-enabled`,counterRangeHeight:`counter-range-height`},ue={...m,placeholder:`placeholder`,minDate:`min-date`},de={...m,text:`text`,hint:`hint`},fe={...m,type:`type`,icon:`icon`},pe={...m,buttons:`buttons`},me={...m,searchable:`searchable`,multiSelect:`multi-select`,placeholder:`placeholder`,items:`items`},he={...me,addCustomFontOption:`add-custom-font-option`},ge={...m,text:`text`,value:`value`},_e={...m,text:`text`,hint:`hint`,icon:`icon`,value:`value`},ve={...m,buttons:`buttons`},ye={...m,text:`text`,hint:`hint`,icon:`icon`,value:`value`},be={...m,placeholder:`placeholder`},xe={...be,hasMergeTagIcon:`has-merge-tag-icon`,maxLength:`max-length`,singleLine:`single-line`},Se={...m,resizable:`resizable`,placeholder:`placeholder`},Ce={...m,img:`img`,src:`src`,title:`title`,imageClass:`image-class`,hint:`hint`,disabled:`disabled`,isActive:`is-active`,visibility:`visibility`,transform:`transform`},we={...m,controlId:`control-id`,containerIndex:`container-index`,index:`index`},Te={...m,expanded:`expanded`},Ee={...m,icon:`icon`,position:`position`},De={...m},Oe={...m,icon:`icon`},ke={...m},Ae={...m,blockId:`block-id`},je={...m},Me={...m,placeholder:`placeholder`},h={DEFAULT:m,BUTTON:se,CHECKBOX:ce,CHECK_BUTTONS:ve,COLOR:m,COUNTER:le,DATEPICKER:ue,LABEL:de,MESSAGE:fe,RADIO_BUTTONS:pe,SELECTPICKER:me,FONT_FAMILY_SELECT:he,SWITCHER:m,TEXT:be,RICH_TEXT:xe,TEXTAREA:Se,ICON:Ce,CHECK_ITEM:_e,SELECT_ITEM:ge,RADIO_ITEM:ye,NESTED_CONTROL:we,EXPANDABLE:Te,ORDERABLE:Ee,ORDERABLE_ITEM:{...De,wrapperClasses:`wrapper-classes`,containerSelector:`container-selector`,hasSeparator:`has-separator`},ORDERABLE_ICON:Oe,REPEATABLE:ke,DRAGGABLE_BLOCK:Ae,AMP_FORM_SERVICE_PICKER:je,MULTIPLE_SELECT:Me,MERGETAGS:me,EXPANDABLE_HEADER:m,EXPANDABLE_CONTENT:m,SCROLLABLE:{...m,scrollHorizontal:`scroll-horizontal`,observeContentResize:`observe-content-resize`,smallIndent:`small-indent`,noTopIndent:`no-top-indent`,useScrollEdges:`use-scroll-edges`,minScrollTopPx:`min-scroll-top-px`,minScrollBottomPx:`min-scroll-bottom-px`},POPUP_PANEL:{...m,title:`title`,titleId:`title-id`,closeText:`close-text`,showCloseButton:`show-close-button`,showSaveButton:`show-save-button`,saveText:`save-text`,saveDisabled:`save-disabled`,saveHint:`save-hint`,closeOnClickOutside:`close-on-click-outside`,fitContent:`fit-content`,clickOutsideExceptions:`click-outside-exceptions`}},g=(e=>(e.BUTTON=`UE-BUTTON`,e.CHECKBOX=`UE-CHECKBOX`,e.CHECK_BUTTONS=`UE-CHECK-BUTTONS`,e.COLOR=`UE-COLOR`,e.COUNTER=`UE-COUNTER`,e.DATEPICKER=`UE-DATEPICKER`,e.LABEL=`UE-LABEL`,e.MESSAGE=`UE-MESSAGE`,e.RADIO_BUTTONS=`UE-RADIO-BUTTONS`,e.SELECTPICKER=`UE-SELECT`,e.SWITCHER=`UE-SWITCHER`,e.TEXT=`UE-TEXT`,e.RICH_TEXT=`UE-RICH-TEXT`,e.TEXTAREA=`UE-TEXTAREA`,e.CHECK_ITEM=`UE-CHECK-ITEM`,e.RADIO_ITEM=`UE-RADIO-ITEM`,e.SELECT_ITEM=`UE-SELECT-ITEM`,e.ICON=`UE-ICON`,e.MERGETAGS=`UE-MERGETAGS`,e.FONT_FAMILY_SELECT=`UE-FONT-FAMILY-SELECT`,e.NESTED_CONTROL=`UE-NESTED-CONTROL`,e.EXPANDABLE=`UE-EXPANDABLE`,e.EXPANDABLE_HEADER=`UE-EXPANDABLE_HEADER`,e.EXPANDABLE_CONTENT=`UE-EXPANDABLE_CONTENT`,e.ORDERABLE=`UE-ORDERABLE`,e.ORDERABLE_ITEM=`UE-ORDERABLE-ITEM`,e.ORDERABLE_ICON=`UE-ORDERABLE-ICON`,e.REPEATABLE=`UE-REPEATABLE`,e.DRAGGABLE_BLOCK=`UE-DRAGGABLE-BLOCK`,e.AMP_FORM_SERVICE_PICKER=`UE-AMP-FORM-SERVICE-PICKER`,e.MULTIPLE_SELECT=`UE-MULTIPLE_SELECT`,e.SCROLLABLE=`UE-SCROLLABLE-CONTAINER`,e.POPUP_PANEL=`UE-POPUP-PANEL`,e))(g||{}),Ne=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}isVisible(e){return!0}onRender(){}onDestroy(){}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getTemplate(){throw Error(`Method getTemplate() must be implemented by the subclass`)}onTemplateNodeUpdated(e){}onDocumentChanged(e){}getElementLockCategory(){return`content`}};Ne.REQUIRED_METHODS=[`getId`,`getTemplate`];var Pe=Ne,Fe=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getIcon(){throw Error(`Method getIcon() must be implemented by the subclass`)}getTabIndex(){throw Error(`Method getTabIndex() must be implemented by the subclass`)}getName(){throw Error(`Method getName() must be implemented by the subclass`)}isEnabled(){return!0}getTemplate(){throw Error(`Method getTemplate() must be implemented by the subclass`)}onDocumentChanged(){}onRender(){}onDestroy(){}};Fe.REQUIRED_METHODS=[`getId`,`getIcon`,`getName`,`getTemplate`,`getTabIndex`];var Ie=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getIcon(){throw Error(`Method getIcon() must be implemented by the subclass`)}getTabIndex(){throw Error(`Method getTabIndex() must be implemented by the subclass`)}getName(){throw Error(`Method getName() must be implemented by the subclass`)}isEnabled(){return!0}getTemplate(){throw Error(`Method getTemplate() must be implemented by the subclass`)}onRender(){}onDocumentChanged(){}};Ie.REQUIRED_METHODS=[`getId`,`getIcon`,`getName`,`getTemplate`,`getTabIndex`];var Le=Ie,Re=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getPanelContributions(){return[]}registerBlockControls(e){throw Error(`Method registerBlockControls() must be implemented by the subclass`)}registerBlockHeaderControls(e){}};Re.REQUIRED_METHODS=[`registerBlockControls`];var ze=Re,Be=class e{constructor(t,n){this.tabId=t,this.controls=n.map(e.normalizeControl)}getTabId(){return this.tabId}getLabel(){return this.label}getControlsIds(){return this.controls.map(e=>e.id)}getControls(){return this.controls}withLabel(e){return this.label=e,this}addControl(t,n){let r=e.normalizeControl(t);return n<0?this.controls.unshift(r):n>this.controls.length?this.controls.push(r):this.controls.splice(n,0,r),this}deleteControl(e){let t=this.controls.findIndex(t=>t.id===e);t!==-1&&this.controls.splice(t,1)}static normalizeControl(e){if(typeof e==`string`)return{id:e};if(!e.id)throw Error(`SettingsPanelTabControlConfig.id is required`);return{...e,id:e.id}}},Ve=class{constructor(e){this.uiElements=[],this.controls=[],this.contextActions=[],this.blocks=[],this.generalPanelTabs=[],this.modulesPanelTabs=[],this.i18n=e?.i18n,this.styles=e?.styles,this.previewStyles=e?.previewStyles,this.uiElements=e?.uiElements??[],this.uiElementTagRegistry=e?.uiElementTagRegistry,this.controls=e?.controls??[],this.settingsPanelRegistry=e?.settingsPanelRegistry,this.contextActions=e?.contextActions??[],this.blocks=e?.blocks??[],this.generalPanelTabs=e?.generalPanelTabs??[],this.modulesPanelTabs=e?.modulesPanelTabs??[],this.externalSmartElementsLibrary=e?.externalSmartElementsLibrary,this.externalImageLibrary=e?.externalImageLibrary,this.externalImageLibraryTab=e?.externalImageLibraryTab,this.externalMergeTagsLibrary=e?.externalMergeTagsLibrary,this.externalAiAssistant=e?.externalAiAssistant,this.externalDisplayConditionsLibrary=e?.externalDisplayConditionsLibrary,this.externalVideoLibrary=e?.externalVideoLibrary,this.blocksPanel=e?.blocksPanel,this.iconsRegistry=e?.iconsRegistry,this.id=Math.random().toString(36).substring(2)}getI18n(){return this.i18n}getStyles(){return this.styles}getPreviewStyles(){return this.previewStyles}getUiElements(){return this.uiElements}getUiElementTagRegistry(){return this.uiElementTagRegistry}getControls(){return this.controls}getSettingsPanelRegistry(){return this.settingsPanelRegistry}getContextActions(){return this.contextActions}getBlocks(){return this.blocks}getId(){return this.id}getExternalSmartElementsLibrary(){return this.externalSmartElementsLibrary}getExternalImageLibrary(){return this.externalImageLibrary}getExternalImageLibraryTab(){return this.externalImageLibraryTab}getExternalMergeTagsLibrary(){return this.externalMergeTagsLibrary}getExternalAiAssistant(){return this.externalAiAssistant}getExternalDisplayConditionsLibrary(){return this.externalDisplayConditionsLibrary}getExternalVideoLibrary(){return this.externalVideoLibrary}getBlocksPanel(){return this.blocksPanel}getIconsRegistry(){return this.iconsRegistry}getGeneralPanelTabs(){return this.generalPanelTabs}getModulesPanelTabs(){return this.modulesPanelTabs}},He=class{constructor(){this.styles=[],this.uiElements=[],this.controls=[],this.contextActions=[],this.blocks=[],this.generalPanelTabs=[],this.modulesPanelTabs=[]}withLocalization(e){return this.i18n=e,this}withStyles(e){return this.styles=[e],this}addStyles(e){return this.styles.push(e),this}withPreviewStyles(e){return this.previewStyles=e,this}addContextAction(e){return this.contextActions.push(e),this}addUiElement(e){return this.uiElements.push(e),this}withUiElementTagRegistry(e){return this.uiElementTagRegistry=e,this}addControl(e){return this.controls.push(e),this}withSettingsPanelRegistry(e){return this.settingsPanelRegistry=e,this}withExternalSmartElementsLibrary(e){return this.externalSmartElementsLibrary=e,this}withExternalImageLibrary(e){return this.externalImageLibrary=e,this}withExternalImageLibraryTab(e){return this.externalImageLibraryTab=e,this}withExternalMergeTagsLibrary(e){return this.externalMergeTagsLibrary=e,this}withExternalAiAssistant(e){return this.externalAiAssistant=e,this}withExternalDisplayCondition(e){return this.externalDisplayConditionsLibrary=e,this}withExternalVideosLibrary(e){return this.externalVideoLibrary=e,this}withBlocksPanel(e){return this.blocksPanel=e,this}addBlock(e){return this.blocks.push(e),this}withIconsRegistry(e){return this.iconsRegistry=e,this}addGeneralPanelTab(e){return this.generalPanelTabs.push(e),this}addModulesPanelTab(e){return this.modulesPanelTabs.push(e),this}build(){return new Ve({i18n:this.i18n,styles:this.styles.map(e=>e.trim()).join(`
`),uiElements:this.uiElements,uiElementTagRegistry:this.uiElementTagRegistry,controls:this.controls,settingsPanelRegistry:this.settingsPanelRegistry,contextActions:this.contextActions,blocks:this.blocks,externalSmartElementsLibrary:this.externalSmartElementsLibrary,externalImageLibrary:this.externalImageLibrary,previewStyles:this.previewStyles,externalAiAssistant:this.externalAiAssistant,externalDisplayConditionsLibrary:this.externalDisplayConditionsLibrary,externalVideoLibrary:this.externalVideoLibrary,blocksPanel:this.blocksPanel,iconsRegistry:this.iconsRegistry,externalImageLibraryTab:this.externalImageLibraryTab,externalMergeTagsLibrary:this.externalMergeTagsLibrary,generalPanelTabs:this.generalPanelTabs,modulesPanelTabs:this.modulesPanelTabs})}},Ue=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}openAiAssistant(e){throw Error(`Method openAiAssistant() must be implemented by the subclass`)}};Ue.REQUIRED_METHODS=[`openAiAssistant`];var We=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getCategoryName(){throw Error(`Method getCategoryName() must be implemented by the subclass`)}openExternalDisplayConditionsDialog(e,t,n){throw Error(`Method openExternalDisplayConditionsDialog() must be implemented by the subclass`)}getIsContextActionEnabled(){throw Error(`Method getIsContextActionEnabled() must be implemented by the subclass`)}getContextActionIndex(){throw Error(`Method getContextActionIndex() must be implemented by the subclass`)}};We.REQUIRED_METHODS=[`getCategoryName`,`openExternalDisplayConditionsDialog`];var Ge=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}openImageLibrary(e,t,n){throw Error(`Method openImageLibrary() must be implemented by the subclass`)}};Ge.REQUIRED_METHODS=[`openImageLibrary`];var Ke=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}getName(){throw Error(`Method getName() must be implemented by the subclass`)}openImageLibraryTab(e,t,n){throw Error(`Method openImageLibraryTab() must be implemented by the subclass`)}};Ke.REQUIRED_METHODS=[`getName`,`openImageLibraryTab`];var qe=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}openMergeTagsLibrary(e,t,n,r){throw Error(`Method openMergeTagsLibrary() must be implemented by the subclass`)}};qe.REQUIRED_METHODS=[`openMergeTagsLibrary`];var Je=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}openSmartElementsLibrary(e,t){throw Error(`Method openSmartElementsLibrary() must be implemented by the subclass`)}};Je.REQUIRED_METHODS=[`openSmartElementsLibrary`];var Ye=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}openExternalVideosLibraryDialog(e,t,n){throw Error(`Method openExternalVideosLibraryDialog() must be implemented by the subclass`)}};Ye.REQUIRED_METHODS=[`openExternalVideosLibraryDialog`];var Xe=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}registerIconsSvg(e){throw Error(`Method registerIconsSvg() must be implemented by the subclass`)}};Xe.REQUIRED_METHODS=[`registerIconsSvg`];var Ze=Xe,Qe=class{constructor(e){this.hidden=!1,this.key=e}withParams(e){return this.params=e,this}asHidden(e=!0){return this.hidden=e,this}isHidden(){return this.hidden}getValue(){return{key:this.key,params:this.params}}},$e=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}onRender(e){throw Error(`Method onRender() must be implemented by the subclass`)}onDestroy(){}getValue(){}setValue(e){}onAttributeUpdated(e,t){}getId(){throw Error(`Method getId() must be implemented by the subclass`)}getTemplate(){throw Error(`Method getTemplate() must be implemented by the subclass`)}};$e.REQUIRED_METHODS=[`onRender`,`getId`,`getTemplate`];var _=$e,et=class e extends t{constructor(){super(e.REQUIRED_METHODS,e)}registerUiElements(e){throw Error(`Method registerUiElements() must be implemented by the subclass`)}};et.REQUIRED_METHODS=[`registerUiElements`];var tt=[`json`,`boolean`,`string`,`number`],nt=[()=>({type:`string`}),()=>({}),()=>({type:`boolean`}),()=>({type:`number`}),()=>({type:`array`,items:{type:`string`}}),()=>({type:`string`,enum:[`accent-dot-left`,`accent-dot-right`]}),()=>({type:`array`,items:{}}),()=>({type:`string`,enum:[`min-content`,`max-content`]}),()=>({type:`string`,enum:[`error`,`success`,`warn`,`info`,`loader`]}),()=>({type:`string`,enum:[`none`,`warning`,`error`]}),()=>({type:`array`,items:{type:`string`,enum:[`top`,`right`,`bottom`,`left`]}}),()=>({type:`string`,enum:[`top`,`bottom`,`left`,`right`]}),()=>({type:`array`,items:{type:`array`,items:{}}}),()=>({type:`string`,enum:`CLOSE_PANEL.CHANGE_AMP_FORM_SUCCESS_TAB.SEED.SET_DOCUMENT.SET_CUSTOM_CSS.SET_CONFIG.SET_CURRENT_HEADING_TAG.OPEN_MAIN_TABS_PANEL.UPDATE_CONFIG.SET_UI.TOGGLE_MODULE_DETAILS.SET_APP_STATE.CHANGE_GENERAL_STYLES_PANEL.UPDATE_STORE.UPDATE_FORM_BY_UI.FORM_ANALYTICS_INTERACTION_FINISHED.UPDATE_FORM_BY_CONTROLLER.UPDATE_INPUTS.UPDATE_VISIBILITY.MOUSE_OVER_NODE.CLICK_NODE.MOUSE_OUT_NODE.PREVIEW_POINTER_LEFT.CHANGE_CONTROL_PANEL_TAB.CONTROL_PANEL_TAB_CHANGED.SET_CONTROL_PANEL_TAB_HTML.USER_UPDATE.DO.PRODUCED_CRDT_MODEL_CHANGE.APPLY_CRDT_HTML_CHANGE.APPLY_CRDT_CSS_CHANGE.APPLY_CRDT_UPDATE_VARIABLE.APPLY_CRDT_OWN_PATCH.APPLY_CRDT_REMOTE_PATCH.CRDT_PATCH_FULLY_APPLIED.IMPORT_CRDT_MODEL.SELECT_DOCUMENT_NODE.SELECT_INNER_DOCUMENT_NODE.STORE_REDUCED.RUN_ACTIONS.OPEN_FLOATING_COMPONENT.ADORNMENT_CLICK.CLOSE_FLOATING_COMPONENT.CLOSE_ALL_FLOATING_COMPONENT.UPDATE_FLOATING_COMPONENT_RENDER_STATUS.UPDATE_FLOATING_POSITION.ADJUST_FLOATING_COMPONENTS.SET_CONTROLS.SET_LOCALE.ADD_LOCALE_PATCH.ADD_COLOR_TO_PALETTE.MESSAGES_TRANSLATED.OPEN_CODE_EDITOR.CLOSE_CODE_EDITOR.TOGGLE_CODE_EDITOR.TOGGLE_INSPECT_MODE.OPEN_CODE_EDITOR_DEFAULT_CSS.CLOSE_CODE_EDITOR_DEFAULT_CSS.OPEN_CODE_EDITOR_CUSTOM_CSS.APPLY_CODE_EDITOR_CHANGES.CLOSE_CODE_EDITOR_CUSTOM_CSS.SET_CODE_EDITOR_HEIGHT.SET_CODE_EDITOR_DEFAULT_CSS_WIDTH.SET_CODE_EDITOR_CUSTOM_CSS_WIDTH.SET_CODE_EDITOR_DECODE_SPECIAL_CHARACTERS.SELECT_TEXT_BY_NODE_ID_IN_CODE_EDITOR.TOGGLE_FOCUS_MODE.SET_FOCUSED_NODE_ID.OPEN_COMMENTS_TAB.SET_MOBILE_COMMENTS_PANEL_VISIBILITY.TOGGLE_COMMENT_MODE.TOGGLE_COMMENT_EDIT_MODE.TOGGLE_COMMENT_API_PLACEMENT_MODE.INLINE_COMMENT_CREATED.SET_PINS_COMMENT_MODE_STATE.OPEN_ACCESSIBILITY_TESTING_MODE.CLOSE_ACCESSIBILITY_TESTING_MODE.OPEN_URL_LINK_VALIDATION_MODE.CLOSE_URL_LINK_VALIDATION_MODE.SET_COLOR_VISION_DEFICIENCY.UPDATE_CONTROL_PANEL.BUTTON_HOVER_ICON_PREVIEW_LOADED.IMAGE_CHANGED.SIZE_MAXED_OUT.IMAGE_REPLACE.IMAGE_CROP.IMAGE_DELETE.BANNER_CHILD_CROP.IMAGE_EDIT.PIXIE_SAVE_IMAGE.OPEN_PIXIE.CLOSE_PIXIE.TEXT_SELECTION_CHANGE.SET_TEXT_SELECTION.ADD_SOCIAL_ICON.INSERT_EMPTY_NODE.ROLLOVER_SWITCHED.SET_GALLERY_CONFIG.BUTTON_ICON_SWITCHED.REORDERED.SET_TAB_IMAGES.CLEAR_TAB_IMAGES_CACHE.STOCK_IMG_SCROLL_UPDATED.FRAME_WIDTH_UPDATED.FRAME_HEIGHT_UPDATED.DRAG_START.DRAG_NODE.DRAG_OVER.DRAG_LEAVE.DROP.DROPPED_ON_SAME_PLACE.DRAG_END.SAVE_IMG_DATA.ADD_CONTAINER_EVENT.REMOVE_CONTAINER.PREVIEW_FRAME_INITIALIZED.ON_TEMPLATE_LOADED.INITIAL_PATCHES_APPLIED.CODE_EDITOR_FRAME_INITIALIZED.DETECT_RESTORE_NODE_ACTIONS_DISABLED.RESTORE_DEFAULT_BLOCK_STYLES.RESTORE_NODE_STATE.RESIZE_CONTAINERS.FINISH_RESIZE_CONTAINERS.SHOW_NOTIFICATION.HIDE_NOTIFICATION.SHOW_FOCUS_ELEMENT.HIDE_FOCUS_ELEMENT.SET_PANEL_SCROLL_TO_BOTTOM.SET_VISUAL_MODE.SET_PANEL_POSITION.MODULES_FILTERS_APPLIED.SET_MODULES_CATEGORIES.ADD_EMOJI.ADD_MERGE_TAG.OPEN_EXTERNAL_MERGE_TAG_SELECTOR.SELECT_BANNER_OBJECT.DESELECT_BANNER_OBJECT.CONVERT_LEGACY_BANNER_COPY.MODULE_DELETED.SHORTCUT_KEY_DOWN.SHORTCUT_KEY_UP.UPDATE_COMPUTED_NODE_CONFIG.RESELECT_DOCUMENT_NODE.UPDATE_MODULE_ENTITIES.SYNC_MODULE_SAVED.REMOVE_MODULE_ENTITIES.SET_MODULE_ENTITIES.SET_MODULE_PENDING.SET_SELECTED_MODULES.SET_MODULE_SELECTED.SELECT_TABLE_CELL_RANGE.SET_TABLE_SELECTION.SET_SELCTED_NODE_PARENT.UPDATE_AMP_ERRORS.UPDATE_CODE_EDITOR_ERRORS.UPDATE_CODE_EDITOR_SAVE_STATUS.HIGHLIGHT_DOCUMENT_NODE.UPDATE_SUB_PANEL_VISIBILITY.OPEN_GALLERY_REMOTELY.CLOSE_REMOTE_IMAGE_GALLERY.CLOSE_IMAGE_GALLERY.GALLERY_IMAGE_DROP_STARTING.GALLERY_IMAGE_DROP_APPLIED.IMAGE_GALLERY_PREVIEW_RESTORING.DISCARD_IMAGE_GALLERY_DRAFT.OPEN_AMP_FORM_SUBMIT_CONTROLLERS.OPEN_AMP_FORM_START_AGAIN_CONTROLLERS.CLOSE_AMP_FORM_SUBMIT_CONTROLLERS.CLOSE_AMP_FORM_START_AGAIN_CONTROLLERS.CLOSE_AMP_FORM_SETTINGS.VIDEO_UPLOADING.UPDATE_IMAGE_LIBRARY_CONFIG.FOCUS_INPUT.VERSION_HISTORY_TOGGLE_VISIBILITY.VERSION_HISTORY_TOGGLE_VERSION_CHANGES_VISIBILITY.VERSION_HISTORY_PATCH_ANNOTATIONS_CHANGED.PREVIEW_VERSION_BY_PATCH.LOAD_MORE_PATCHES_TO_SESSION.LOAD_MORE_SESSIONS.CUSTOM_EDITOR_EVENT.EXTERNAL_LOG.ON_USER_LIST_CHANGE.ON_CONNECTED_TO_COEDITING_SESSION.MODEL_RECEIVED.FORCE_RECEIVE_MODEL.RESPONSE_ERROR.TEMPLATE_THEME_CREATED.TEMPLATE_THEME_UPDATED.TEMPLATE_THEME_DELETED.PATCHES_RECEIVED.PATCH_GROUPS_RECEIVED.PATCH_ACKS_RECEIVED.ACKS_PATCHES_FOR_MODULE_MODE.USER_CONNECTED.USER_DISCONNECTED.USER_CURSOR_UPDATED.USER_INTRODUCTION_REQUESTED.USER_INTRODUCTION_RECEIVED.PERMISSIONS_RECEIVED.PATCH_ANNOTATIONS_UPDATED.NUMBER_OF_USERS_CHANGED.EVENT_STACK_SIZE_CHANGED.SET_TIMER_TOKEN.START_TIMER_UPDATE.END_TIMER_UPDATE.IMAGE_LOADED.AI_IMAGE_LOADING_STARTED.SAVE_STARTED.SAVE_FINISHED.EXTENSIONS_CONFIGURED.WASM_CATALOG_CHANGED.ON_DATA_CHANGED.REINIT_MODULE_TABS_FOR_TEST.COMMENTS_UPDATE.LOCK_SELECTED_NODE.DROPZONE_UPLOAD_START.DROPZONE_UPLOAD_CANCEL.DROPZONE_UPLOAD_COMPLETE.AMP_CAROUSEL_SLIDE_REMOVE.AMP_CAROUSEL_ADD_SLIDE.AMP_ACCORDION_ADD_SECTION.AMP_ACCORDION_SECTION_REMOVE.SET_BLOCKS_PANEL_VISIBILITY.SET_SETTINGS_PANEL_VISIBILITY.SET_GENERAL_PANEL_TAB.RESET_APPLICATION_AUTHORIZATION.SET_ACTIVE_SLIDE.SET_ACTIVE_SECTION.CHANGE_GAMIFICATION_PROMO_VISIBILITY.DISMISS_BANNER_TEXT_SPACING_OFFER.ON_MODEL_CHANGED_CALLBACK.ON_ACTIVATE_CUSTOM_VIEW_STYLE_ACTION.DISABLE_CLICK_OUTSIDE.UPDATE_MERGETAGS.ADD_CUSTOM_FONT_FAMILY.SET_VIEW_OPTIONS.RESET_VIEW_OPTIONS.UPDATE_THEME_CONFIG_VARIABLES.EDITOR_THEME_UPDATED.SET_TEMPLATE_THEME_MODE.DARKREADER_LOADED.TOGGLE_IMG_VISIBILITY.INITIAL_PARENT_CONTROLLER.SET_SELECTED_TAB_MODULE.MODULES_PANEL_INIT.MODULES_PANEL_SET_CATEGORIES.MODULES_PANEL_SET_FOLDER.MODULES_PANEL_CHANGE_FOLDER.MODULES_PANEL_SELECT_CATEGORY.MODULES_PANEL_UNSELECT_CATEGORY.MODULES_PANEL_SET_QUERY.MODULES_PANEL_SET_FILTER_TAGS.MODULES_PANEL_SET_FILTER_TYPES.MODULES_PANEL_SET_FILTER_PROPERTIES.MODULES_PANEL_SET_SORT.MODULES_PANEL_SET_FOLDER_MODULES.MODULES_PANEL_APPEND_CATEGORY_MODULES.MODULES_PANEL_SET_VIEW_MODE.MODULES_PANEL_SET_SCROLL_POSITION.MODULES_PANEL_SET_LOADING.MODULES_PANEL_SET_FOLDER_LOADING.MODULES_PANEL_SET_CATEGORY_LOADING_MORE.SET_USERS_INFO.ACCESSIBILITY_CHECK_OPENED.ACCESSIBILITY_CHECK_COMPLETED.ACCESSIBILITY_CHECK_RESTARTED.ACCESSIBILITY_ISSUE_FIX_APPLIED.ACCESSIBILITY_ISSUE_IGNORED.ACCESSIBILITY_ISSUE_UNIGNORED.ACCESSIBILITY_ISSUE_AUTOFILLED_WITH_AI.URL_VALIDATION_COMPLETED.URL_IGNORED`.split(`.`)}),()=>({type:`string`,enum:[`visible`,`hidden`]}),()=>({type:`string`,enum:[`all`,`open`,`resolved`,`unread`]}),()=>({type:`string`,enum:[`100`,`50_50`,`33_33_33`,`25_25_25_25`,`20_20_20_20_20`,`16_16_16_16_16_16`,`14_14_14_14_14_14_14`,`12_12_12_12_12_12_12_12`,`11_11_11_11_11_11_11_11_11`,`10_10_10_10_10_10_10_10_10_10`,`9_9_9_9_9_9_9_9_9_9_9`,`66_33`,`33_66`,`CUSTOM`,`EXTENSION`,`STRUCTURE_TYPE_DYNAMIC`,`STRUCTURE_TYPE_DYNAMIC_NON_RESPONSIVE`]}),()=>({type:`string`,enum:[`subject`,`preheader`]}),()=>({type:`string`,enum:[`carousel`,`preview`,`deal`]}),()=>({type:`array`,items:{type:`string`,enum:[`status-next`,`status-passed`,`status-ignored`]}}),()=>({type:`array`,items:{type:`string`,enum:[`IMAGE`,`ICON`,`GIF`]}}),()=>({type:`string`,enum:[`all`,`portrait`,`landscape`,`square`]})],rt=[[`title`,`title`,0,0],[`title-options`,`titleOptions`,0,1],[`is-hidden`,`isHidden`,1,2],[`disabled`,`disabled`,1,2],[`readonly`,`readonly`,1,2],[`control-id`,`controlId`,2,0],[`aria`,`aria`,0,1],[`label-id`,`labelId`,0,0],[`label`,`label`,0,0],[`described-by`,`describedBy`,2,0],[`ignore-parent-disable-u-i`,`ignoreParentDisableUI`,1,2],[`value`,`value`,0,1],[`translate-params`,`translateParams`,0,1],[`debounce-time`,`debounceTime`,0,3],[`set-full-hex-color-on-focus-out`,`setFullHexColorOnFocusOut`,1,2],[`is-transparent-disabled`,`isTransparentDisabled`,1,2],[`allow-empty-value`,`allowEmptyValue`,1,2],[`preview-opacity`,`previewOpacity`,0,3],[`debounce-time`,`debounceTime`,0,1],[`get-cursor-position`,`getCursorPosition`,1,2],[`is-hint-white-space-style`,`isHintWhiteSpaceStyle`,1,2],[`show-clear-controller`,`showClearController`,1,2],[`add-adornment`,`addAdornment`,1,2],[`type`,`type`,2,0],[`placeholder`,`placeholder`,2,0],[`value-as-placeholder`,`valueAsPlaceholder`,1,2],[`max-length`,`maxLength`,0,3],[`update-on-focus-out`,`updateOnFocusOut`,1,2],[`disabled-input-event`,`disabledInputEvent`,1,2],[`required`,`required`,1,2],[`default-value`,`defaultValue`,2,0],[`allow-empty`,`allowEmpty`,1,2],[`prevent-default-on-paste`,`preventDefaultOnPaste`,1,2],[`focus-on-show`,`focusOnShow`,1,2],[`text-overflow`,`textOverflow`,2,0],[`show-open-link`,`showOpenLink`,1,2],[`show-copy-link`,`showCopyLink`,1,2],[`open-link-label`,`openLinkLabel`,2,0],[`copy-link-label`,`copyLinkLabel`,2,0],[`adornment`,`adornment`,0,1],[`clear-on-blur-if-zero`,`clearOnBlurIfZero`,1,2],[`input-filter-regex`,`inputFilterRegex`,0,0],[`show-error`,`showError`,1,2],[`for-id`,`forId`,2,0],[`hint`,`hint`,0,0],[`hint-align`,`hintAlign`,0,0],[`src`,`src`,2,0],[`has-accent-dot`,`hasAccentDot`,1,2],[`has-space-between`,`hasSpaceBetween`,1,2],[`caption`,`caption`,0,1],[`do-not-translate`,`doNotTranslate`,0,2],[`editable`,`editable`,1,2],[`is-compact`,`isCompact`,1,2],[`image-alt`,`imageAlt`,0,1],[`show-dark-mode-switcher`,`showDarkModeSwitcher`,1,2],[`dark-mode-switcher-control-id`,`darkModeSwitcherControlId`,2,0],[`dark-mode-switcher-active`,`darkModeSwitcherActive`,1,2],[`dark-mode-switcher-expanded`,`darkModeSwitcherExpanded`,1,2],[`warning-hint`,`warningHint`,0,1],[`show-empty-image-control`,`showEmptyImageControl`,1,2],[`allow-visible-merge-tags`,`allowVisibleMergeTags`,1,2],[`allowed-ratio`,`allowedRatio`,2,0],[`aspect-ratios`,`aspectRatios`,0,4],[`image`,`image`,0,1],[`image-selected`,`imageSelected`,1,2],[`is-editable`,`isEditable`,1,2],[`is-croppable`,`isCroppable`,1,2],[`is-removable`,`isRemovable`,0,2],[`allow-text-only-delete`,`allowTextOnlyDelete`,1,2],[`has-path-control`,`hasPathControl`,1,2],[`path-control-active`,`pathControlActive`,1,2],[`not-transform-pixie-response`,`notTransformPixieResponse`,1,2],[`image-is-loading`,`imageIsLoading`,1,2],[`delete-title-hint`,`deleteTitleHint`,2,0],[`preview-image-path-merge-tags`,`previewImagePathMergeTags`,1,2],[`reject-image-path-merge-tags-on-blur`,`rejectImagePathMergeTagsOnBlur`,1,2],[`stop-propagation`,`stopPropagation`,0,2],[`is-loading`,`isLoading`,1,2],[`replace-caption-on-loading`,`replaceCaptionOnLoading`,1,2],[`focus-on-render`,`focusOnRender`,1,2],[`disabled-children`,`disabledChildren`,1,2],[`show-label-soon`,`showLabelSoon`,1,2],[`accent-dot-position`,`accentDotPosition`,0,5],[`enable-single-clear`,`enableSingleClear`,1,2],[`no-value-selected-title`,`noValueSelectedTitle`,2,0],[`enable-search`,`enableSearch`,1,2],[`search-enabled-tabs`,`searchEnabledTabs`,0,6],[`search-min-items`,`searchMinItems`,3,3],[`custom-dropdown-toggler`,`customDropdownToggler`,1,2],[`search-placeholder`,`searchPlaceholder`,2,0],[`search-not-found`,`searchNotFound`,2,0],[`collapse-single-category`,`collapseSingleCategory`,1,2],[`search-by-label-only`,`searchByLabelOnly`,1,2],[`enable-group-by`,`enableGroupBy`,1,2],[`group-by`,`groupBy`,2,0],[`dropdown-class`,`dropdownClass`,2,0],[`group-by-items`,`groupByItems`,0,6],[`max-width`,`maxWidth`,0,3],[`min-width`,`minWidth`,0,3],[`width`,`width`,0,3],[`fit-dropdown-to-toggle-width`,`fitDropdownToToggleWidth`,1,2],[`enable-multi-select`,`enableMultiSelect`,1,2],[`additional-select-controls`,`additionalSelectControls`,1,2],[`items`,`items`,0,6],[`tabs`,`tabs`,0,6],[`tabs-title`,`tabsTitle`,2,0],[`placeholder`,`placeholder`,0,1],[`min-caption-width`,`minCaptionWidth`,0,3],[`is-on`,`isOn`,1,2],[`width-by-content`,`widthByContent`,0,7],[`display-selected-value`,`displaySelectedValue`,1,2],[`allow-raw-value`,`allowRawValue`,1,2],[`mark-selected-value`,`markSelectedValue`,1,2],[`accent-dot`,`accentDot`,1,2],[`custom-selected-caption`,`customSelectedCaption`,0,1],[`custom-selected-caption-h-t-m-l`,`customSelectedCaptionHTML`,0,0],[`all-items-disabled`,`allItemsDisabled`,1,2],[`show-tabs`,`showTabs`,1,2],[`additional-radio-buttons-with-merge-tags-and-links`,`additionalRadioButtonsWithMergeTagsAndLinks`,0,6],[`additional-radio-buttons-active-id`,`additionalRadioButtonsActiveId`,0,0],[`active-id-tab-with-merge-tags-and-links`,`activeIdTabWithMergeTagsAndLinks`,0,0],[`is-dynamic`,`isDynamic`,1,2],[`placeholder-icon-src`,`placeholderIconSrc`,0,0],[`active-tab`,`activeTab`,0,0],[`menu-class`,`menuClass`,2,0],[`align-right`,`alignRight`,1,2],[`control-id`,`controlId`,0,0],[`is-expandable`,`isExpandable`,1,2],[`title`,`title`,2,0],[`c-id`,`cId`,0,0],[`caption-toggle`,`captionToggle`,0,1],[`is-checked`,`isChecked`,1,2],[`step`,`step`,3,3],[`min-value`,`minValue`,3,3],[`max-value`,`maxValue`,3,3],[`is-cyclic`,`isCyclic`,1,2],[`disable-key-board-enter-value`,`disableKeyBoardEnterValue`,1,2],[`max-length`,`maxLength`,3,3],[`number-format`,`numberFormat`,0,1],[`counter-range-enabled`,`counterRangeEnabled`,1,2],[`counter-range-height`,`counterRangeHeight`,3,3],[`decrement-label`,`decrementLabel`,0,0],[`increment-label`,`incrementLabel`,0,0],[`decrement-title`,`decrementTitle`,0,0],[`increment-title`,`incrementTitle`,0,0],[`mixed-values-aria-label`,`mixedValuesAriaLabel`,0,0],[`emit-focus-with-params`,`emitFocusWithParams`,0,1],[`should-restrict-value`,`shouldRestrictValue`,1,2],[`is-mixed`,`isMixed`,1,2],[`hide-more-than`,`hideMoreThan`,0,3],[`has-accent-dot-left`,`hasAccentDotLeft`,1,2],[`has-accent-dot-right`,`hasAccentDotRight`,1,2],[`command-mode`,`commandMode`,1,2],[`disabled-items`,`disabledItems`,0,1],[`indeterminate`,`indeterminate`,1,2],[`message-type`,`messageType`,0,8],[`text`,`text`,0,0],[`has-close-button`,`hasCloseButton`,1,2],[`is-action-float`,`isActionFloat`,1,2],[`close-on-action`,`closeOnAction`,1,2],[`is-live-region`,`isLiveRegion`,1,2],[`icon-src`,`iconSrc`,2,0],[`icon-hint`,`iconHint`,2,0],[`action`,`action`,0,1],[`text-color`,`textColor`,0,0],[`is-short-link-absolute`,`isShortLinkAbsolute`,1,2],[`show-protocol`,`showProtocol`,1,2],[`show-label`,`showLabel`,1,2],[`auto-focus-mail-to`,`autoFocusMailTo`,1,2],[`auto-focus-site`,`autoFocusSite`,1,2],[`hide-share-tab`,`hideShareTab`,1,2],[`hidden-share-items`,`hiddenShareItems`,0,6],[`enable-calendar-event-link`,`enableCalendarEventLink`,1,2],[`selected-link-node-id`,`selectedLinkNodeId`,0,0],[`is-tiny`,`isTiny`,1,2],[`show-aspect-ratio-error`,`showAspectRatioError`,1,2],[`image-type-for-max-width`,`imageTypeForMaxWidth`,0,1],[`external-link`,`externalLink`,0,0],[`add-image-with-out-gallery`,`addImageWithOutGallery`,1,2],[`upload-scope`,`uploadScope`,0,1],[`translate-config-key1`,`translateConfigKey1`,0,1],[`translate-back-dn-d-key1`,`translateBackDnDKey1`,0,1],[`translate-config-key2`,`translateConfigKey2`,0,1],[`custom-file-limit-message`,`customFileLimitMessage`,0,0],[`custom-file-limit-message-url-block`,`customFileLimitMessageUrlBlock`,0,0],[`multiple`,`multiple`,1,2],[`dropzone-id`,`dropzoneId`,0,1],[`allow-image-types`,`allowImageTypes`,0,4],[`max-image-size`,`maxImageSize`,3,3],[`max-image-dimension`,`maxImageDimension`,3,3],[`min-image-dimension`,`minImageDimension`,3,3],[`min-image-dimension-invalid-message`,`minImageDimensionInvalidMessage`,2,0],[`min-image-dimension-invalid-translate-params`,`minImageDimensionInvalidTranslateParams`,0,1],[`compact-mode`,`compactMode`,0,2],[`include-date-for-emit`,`includeDateForEmit`,0,2],[`gallery-open-on-user-click-only`,`galleryOpenOnUserClickOnly`,1,2],[`external-url-only`,`externalUrlOnly`,1,2],[`in-image-gallery`,`inImageGallery`,1,2],[`target-width`,`targetWidth`,0,3],[`block-id`,`blockId`,0,0],[`accept-types`,`acceptTypes`,0,1],[`max-file-size`,`maxFileSize`,0,1],[`file-limit-message`,`fileLimitMessage`,2,0],[`url-hint-message`,`urlHintMessage`,2,0],[`is-generating`,`isGenerating`,1,2],[`progress-percent`,`progressPercent`,3,3],[`size-level`,`sizeLevel`,0,9],[`resizable`,`resizable`,1,2],[`show-emoji`,`showEmoji`,1,2],[`has-add-content-icon`,`hasAddContentIcon`,1,2],[`ai-text-settings`,`aiTextSettings`,0,1],[`not-allowed-keys`,`notAllowedKeys`,0,4],[`-x-s-s-prevention`,`XSSPrevention`,1,2],[`show-count-letters`,`showCountLetters`,1,2],[`show-remaining-characters-counter`,`showRemainingCharactersCounter`,1,2],[`show-counter-after-text-wrap`,`showCounterAfterTextWrap`,1,2],[`render-remaining-characters-counter`,`renderRemainingCharactersCounter`,1,2],[`min-height`,`minHeight`,2,0],[`rows`,`rows`,0,3],[`ai-value-type`,`aiValueType`,0,1],[`show-merge-tag-option`,`showMergeTagOption`,1,2],[`store-path`,`storePath`,0,0],[`popover-type`,`popoverType`,0,0],[`tabs-labeled-by`,`tabsLabeledBy`,0,0],[`tabs-title`,`tabsTitle`,0,0],[`tabs-name`,`tabsName`,2,0],[`selection-mode`,`selectionMode`,2,0],[`do-not-translate`,`doNotTranslate`,1,2],[`inner-debounce-time`,`innerDebounceTime`,3,3],[`text-filter`,`textFilter`,0,1],[`label`,`label`,2,0],[`merge-tag-items`,`mergeTagItems`,0,6],[`directions`,`directions`,0,10],[`target-field-name`,`targetFieldName`,0,0],[`merge-tag-context`,`mergeTagContext`,0,0],[`external-current-value`,`externalCurrentValue`,2,0],[`use-link-picker`,`useLinkPicker`,1,2],[`special-link-items`,`specialLinkItems`,0,6],[`opt-out-of-base-pipeline`,`optOutOfBasePipeline`,1,2],[`has-merge-tag-icon`,`hasMergeTagIcon`,1,2],[`render-merge-tags-in-links`,`renderMergeTagsInLinks`,1,2],[`enable-focus-auto-height`,`enableFocusAutoHeight`,1,2],[`focus-auto-height-max-px`,`focusAutoHeightMaxPx`,3,3],[`single-line`,`singleLine`,1,2],[`autocomplete-storage-key`,`autocompleteStorageKey`,0,0],[`min-date`,`minDate`,0,0],[`open`,`open`,1,2],[`picker-config`,`pickerConfig`,0,1],[`placement`,`placement`,2,11],[`show-calendar-icon`,`showCalendarIcon`,1,2],[`emoji-tab-bar-data`,`emojiTabBarData`,0,6],[`emoji-list`,`emojiList`,0,6],[`local-storage-key`,`localStorageKey`,2,0],[`max-text-length`,`maxTextLength`,0,3],[`current-text-length`,`currentTextLength`,0,3],[`label`,`label`,0,1],[`show-emoji-option`,`showEmojiOption`,1,2],[`show-white-space-option`,`showWhiteSpaceOption`,1,2],[`is-white-space-active`,`isWhiteSpaceActive`,1,2],[`is-white-space-disabled`,`isWhiteSpaceDisabled`,1,2],[`current-text-length`,`currentTextLength`,0,1],[`variable-config-values`,`variableConfigValues`,0,6],[`root-id`,`rootId`,2,0],[`link-visibility-control`,`linkVisibilityControl`,0,1],[`show-visibility-hint`,`showVisibilityHint`,1,2],[`rules-hidden`,`rulesHidden`,1,2],[`smart-block-config`,`smartBlockConfig`,0,1],[`elements-tree`,`elementsTree`,0,6],[`variables`,`variables`,0,6],[`smart-block-root-id`,`smartBlockRootId`,0,0],[`visibility-enabled`,`visibilityEnabled`,1,2],[`can-configure-visibility`,`canConfigureVisibility`,1,2],[`reserved-variables`,`reservedVariables`,0,4],[`source-fields`,`sourceFields`,0,4],[`source-items`,`sourceItems`,0,6],[`source-list-fields`,`sourceListFields`,0,4],[`widget-variables`,`widgetVariables`,0,1],[`fields`,`fields`,0,6],[`visibility-by-item`,`visibilityByItem`,0,1],[`initial-index`,`initialIndex`,0,1],[`values`,`values`,0,6],[`current-value`,`currentValue`,0,0],[`pixie-id`,`pixieId`,0,0],[`mapping-visible`,`mappingVisible`,0,2],[`next-visible`,`nextVisible`,0,2],[`rules-hidden`,`rulesHidden`,0,2],[`value-hidden`,`valueHidden`,0,2],[`left`,`left`,3,3],[`limit`,`limit`,3,3],[`short-view`,`shortView`,1,2],[`items`,`items`,0,12],[`selected-tab`,`selectedTab`,0,1],[`search-placeholder`,`searchPlaceholder`,0,1],[`placeholder-icon-src`,`placeholderIconSrc`,2,0],[`max-items`,`maxItems`,0,3],[`case-insensitive-unique`,`caseInsensitiveUnique`,1,2],[`add-custom-font-option`,`addCustomFontOption`,0,0],[`colors`,`colors`,0,6],[`left-color`,`leftColor`,2,0],[`right-color`,`rightColor`,2,0],[`controls-map`,`controlsMap`,0,1],[`close-event-type`,`closeEventType`,0,13],[`image-class`,`imageClass`,2,0],[`hint`,`hint`,2,0],[`is-active`,`isActive`,1,2],[`visibility`,`visibility`,2,14],[`transform`,`transform`,2,0],[`expanded`,`expanded`,1,2],[`icon`,`icon`,2,0],[`has-separator`,`hasSeparator`,1,2],[`position`,`position`,0,1],[`editing`,`editing`,1,2],[`input-active`,`inputActive`,1,2],[`no-theme`,`noTheme`,1,2],[`initiate-mobile-controller-when-responsive-off`,`initiateMobileControllerWhenResponsiveOff`,1,2],[`title-id`,`titleId`,2,0],[`close-text`,`closeText`,2,0],[`show-close-button`,`showCloseButton`,1,2],[`close-disabled`,`closeDisabled`,1,2],[`show-save-button`,`showSaveButton`,1,2],[`save-text`,`saveText`,2,0],[`save-disabled`,`saveDisabled`,1,2],[`save-hint`,`saveHint`,2,0],[`close-on-click-outside`,`closeOnClickOutside`,1,2],[`fit-content`,`fitContent`,1,2],[`click-outside-exceptions`,`clickOutsideExceptions`,0,4],[`can-delete`,`canDelete`,1,2],[`can-apply`,`canApply`,1,2],[`pending`,`pending`,1,2],[`opened-with-applied-theme`,`openedWithAppliedTheme`,1,2],[`enabled`,`enabled`,1,2],[`scroll-horizontal`,`scrollHorizontal`,1,2],[`use-custom-scrollbars`,`useCustomScrollbars`,1,2],[`observe-content-resize`,`observeContentResize`,1,2],[`small-indent`,`smallIndent`,1,2],[`no-top-indent`,`noTopIndent`,1,2],[`use-scroll-edges`,`useScrollEdges`,1,2],[`min-scroll-top-px`,`minScrollTopPx`,0,1],[`min-scroll-bottom-px`,`minScrollBottomPx`,0,1],[`show-accordion-tabs`,`showAccordionTabs`,1,2],[`header-controls`,`headerControls`,0,6],[`is-scrollable`,`isScrollable`,1,2],[`module-form-panel`,`moduleFormPanel`,1,2],[`show-close-icon`,`showCloseIcon`,1,2],[`is-click-out-comment`,`isClickOutComment`,1,2],[`tread-id`,`treadId`,0,0],[`show-index-icon`,`showIndexIcon`,1,2],[`show-resolve`,`showResolve`,1,2],[`show-context-menu`,`showContextMenu`,1,2],[`show-replies`,`showReplies`,1,2],[`show-comment-status`,`showCommentStatus`,1,2],[`add-comment-action`,`addCommentAction`,1,2],[`close-on-create`,`closeOnCreate`,1,2],[`placement`,`placement`,0,1],[`selected-filter`,`selectedFilter`,0,15],[`is-pulse`,`isPulse`,1,2],[`can-search-users-info`,`canSearchUsersInfo`,1,2],[`future-comment-i-d`,`futureCommentID`,0,0],[`parent-animation-disabled`,`parentAnimationDisabled`,1,2],[`popover-id`,`popoverId`,2,0],[`lock`,`lock`,1,2],[`hint-highlighted`,`hintHighlighted`,1,2],[`structure-type`,`structureType`,0,16],[`draggable`,`draggable`,1,2],[`is-big`,`isBig`,1,2],[`scroll-top`,`scrollTop`,3,3],[`text-align`,`textAlign`,0,0],[`link-trigger-id`,`linkTriggerId`,2,0],[`name`,`name`,2,0],[`before-script`,`beforeScript`,2,0],[`after-script`,`afterScript`,2,0],[`element-name`,`elementName`,2,0],[`target-id`,`targetId`,0,0],[`available`,`available`,1,2],[`menu-items`,`menuItems`,0,6],[`max-height-px`,`maxHeightPx`,3,3],[`has-search`,`hasSearch`,1,2],[`search-filter`,`searchFilter`,2,0],[`content-class`,`contentClass`,2,0],[`content-disabled`,`contentDisabled`,1,2],[`show-code-editor-action`,`showCodeEditorAction`,1,2],[`popup-id`,`popupId`,0,0],[`success-buttons`,`successButtons`,0,6],[`node-id`,`nodeId`,2,0],[`text`,`text`,2,0],[`improved-text`,`improvedText`,2,0],[`request-origin`,`requestOrigin`,0,17],[`settings`,`settings`,0,1],[`prompt-id`,`promptId`,2,0],[`input-placeholder`,`inputPlaceholder`,2,0],[`input-placeholder-next`,`inputPlaceholderNext`,2,0],[`empty-menu-items`,`emptyMenuItems`,0,6],[`show-answer`,`showAnswer`,1,2],[`ai-prompt-wrapper`,`aiPromptWrapper`,0,0],[`compact`,`compact`,1,2],[`short`,`short`,1,2],[`color`,`color`,0,0],[`is-selected-color-transparent`,`isSelectedColorTransparent`,0,2],[`tooltip-id`,`tooltipId`,0,0],[`value`,`value`,0,0],[`color-merge-tags`,`colorMergeTags`,0,6],[`tooltip-id`,`tooltipId`,2,0],[`dynamic-containers`,`dynamicContainers`,0,6],[`wrapper-classes`,`wrapperClasses`,2,0],[`container-selector`,`containerSelector`,0,0],[`exclude-elems`,`excludeElems`,0,4],[`subject-title-promo`,`subjectTitlePromo`,2,0],[`promos`,`promos`,0,6],[`logo`,`logo`,0,1],[`type`,`type`,2,18],[`single-promo`,`singlePromo`,0,1],[`headline-form`,`headlineForm`,1,2],[`price-form`,`priceForm`,1,2],[`discount-offer-description`,`discountOfferDescription`,0,1],[`discount-offer-promo-code`,`discountOfferPromoCode`,0,1],[`sender-line`,`senderLine`,2,0],[`headline`,`headline`,2,0],[`availability-starts-date-time`,`availabilityStartsDateTime`,0,1],[`availability-ends-date-time`,`availabilityEndsDateTime`,0,1],[`promo-code`,`promoCode`,0,1],[`steps`,`steps`,0,19],[`steps-limit`,`stepsLimit`,3,3],[`current-step`,`currentStep`,3,3],[`hide-controls`,`hideControls`,1,2],[`aria-prev`,`ariaPrev`,0,1],[`aria-next`,`ariaNext`,0,1],[`connection-id`,`connectionId`,2,0],[`users`,`users`,0,6],[`floating-component-id`,`floatingComponentId`,2,0],[`max-text-length`,`maxTextLength`,3,3],[`current-text-length`,`currentTextLength`,3,3],[`comment-info`,`commentInfo`,0,1],[`comment-tread-id`,`commentTreadId`,0,0],[`comment-index`,`commentIndex`,0,3],[`apply-stock-image-immediately`,`applyStockImageImmediately`,1,2],[`close-ai-image-after-select`,`closeAiImageAfterSelect`,1,2],[`delegate-draft-image-finalization`,`delegateDraftImageFinalization`,1,2],[`gallery-id`,`galleryId`,0,1],[`disable-empty-animation`,`disableEmptyAnimation`,1,2],[`active-external-url`,`activeExternalUrl`,0,0],[`hide-stock-tabs`,`hideStockTabs`,0,20],[`entry-point`,`entryPoint`,0,1],[`initial-orientation`,`initialOrientation`,0,21],[`drag-to-document`,`dragToDocument`,1,2]];function v(e){return Object.fromEntries(e.map(e=>{let[t,n,r,i]=rt[e];return[t,{input:n,kind:tt[r],schema:nt[i]()}]}))}var it={"UE-COLOR":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]),callbacks:{}},"UE-TEXT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42]),callbacks:{}},"UE-LABEL":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,43,44,45,46,47,48]),callbacks:{}},"UE-CAPTION":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,50]),callbacks:{}},"UE-DISPLAY-CONDITION-CODE-PREVIEW":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,24,26,51,29,33]),callbacks:{}},"UE-IMAGE-FIELD":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-IMAGE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75]),callbacks:{}},"UE-BUTTON":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82]),callbacks:{}},"UE-SELECT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125]),callbacks:{}},"UE-LISTBOX":{value:`json`,attributes:v([0,1,2,3,4,126,6,7,8,9,10,11,12,13,101,102,103]),callbacks:{}},"UE-TOGGLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127]),callbacks:{}},"UE-SWITCHER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-CHECK-BUTTON":{value:`json`,attributes:v([128,1,2,3,4,5,6,7,8,9,10,11,12,13,129,49,130,131]),callbacks:{}},"UE-COUNTER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148]),callbacks:{onConfirmSuggestion:{type:`native callback`}}},"UE-RADIO-BUTTONS":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,103,149,47,150,151]),callbacks:{}},"UE-CHECK-BUTTONS":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,103,152,153,149]),callbacks:{hintLinkAction:{type:`native callback`}}},"UE-CHECKBOX":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,129,49,154]),callbacks:{}},"UE-MESSAGE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,155,156,157,158,159,160,161,162,163,164]),callbacks:{linkAction:{type:`native callback`}}},"UE-LINK":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,165,35,36,166,167,47,168,169,24,89,170,171,172,173,21,174]),callbacks:{}},"UE-DROPZONE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,61,62,197]),callbacks:{}},"UE-VIDEO-DROPZONE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,198,199,200,201,202,203,180,181,182]),callbacks:{}},"UE-GIF-PREVIEW":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,204,205,206]),callbacks:{}},"UE-TEXTAREA":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,207,208,209,210,211,212,213,214,215,216,217,218,219,220]),callbacks:{}},"UE-TOGGLE-ICON-PICKER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127,221,222]),callbacks:{}},"UE-TABS-HEADER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,223,224,225,226,227,104]),callbacks:{}},"UE-HIDDEN-PRE-HEADER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,228,211,229,212,210]),callbacks:{}},"UE-MERGE-TAG-TOGGLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,230,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127,231,232,221,233,234,235,236,237,238]),callbacks:{}},"UE-MESSAGE-SUBJECT-TITLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,24,26,218,217,213,209,220,207,212,211,19,27,21,219,210,228]),callbacks:{}},"UE-RICH-TEXT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,228,24,26,239,21,212,211,19,27,240,241,242,243,41,40,39,244]),callbacks:{}},"UE-PIXIE":{value:`json`,attributes:{},callbacks:{}},"UE-DATEPICKER":{value:`json`,attributes:v([0,1,2,3,4,126,6,7,8,9,10,11,12,13,245,246,24,247,248,249]),callbacks:{}},"UE-EMOJI-TOGGLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127,221,222,250,251,252,232,253,254]),callbacks:{}},"UE-ADD-CONTENT-TOGGLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,255,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127,256,257,220,231,258,259,250,251,252,232,253,260,221,235]),callbacks:{}},"UE-POPOVER-TOGGLER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,49,76,26,77,78,79,80,81,47,82,127,221,222]),callbacks:{}},"UE-SMART-BLOCK-VALUES":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,261,262,263,264,265]),callbacks:{}},"UE-SMART-CONFIG":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,266,267,268,269,270,271,272]),callbacks:{}},"UE-SMART-MAPPING":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,268,273,274,275,276]),callbacks:{}},"UE-SMART-DATA-PREVIEW":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,277,103,278,279]),callbacks:{}},"UE-CAROUSEL":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,280,281]),callbacks:{}},"UE-SMART-IMAGE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,282,283,284,285]),callbacks:{}},"UE-SMART-TEXT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,283,284,286,285]),callbacks:{}},"UE-QUOTAS-BADGE":{value:`json`,attributes:v([287,288,289]),callbacks:{}},"UE-PANEL-NAVIGATION":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,290,291,77]),callbacks:{}},"UE-BANNER-CROPPER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-EXTENSION-INPUT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-NESTED-CONTROL":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-MERGETAGS":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,255,9,10,11,12,13,83,84,85,86,87,88,292,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,293,123,124,125]),callbacks:{}},"UE-MULTIPLE_SELECT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,24,33,294,26,295]),callbacks:{}},"UE-FONT-FAMILY-SELECT":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,255,9,10,11,12,13,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,296]),callbacks:{}},"UE-GRADIENT-SLIDER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,230,9,10,11,12,13,133,134,132,297,298,299]),callbacks:{}},"UE-AMP-FORM-PANEL-SETTINGS":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,300,301]),callbacks:{}},"UE-ICON":{value:`json`,attributes:v([46,128,302,303,3,304,305,306]),callbacks:{}},"UE-EXPANDABLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,307]),callbacks:{}},"UE-ORDERABLE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,308,309,310]),callbacks:{}},"UE-AMP-FORM-SERVICE-PICKER":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}},"UE-POPUP-PANEL":{value:`json`,attributes:v([311,312,313,2,314,0,315,316,317,318,319,320,321,322,323,324,325]),callbacks:{onSaveClick:{type:`native callback`},onCloseClick:{type:`native callback`}}},"UE-TEMPLATE-THEME-SELECTOR":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,103,326,327,328,329]),callbacks:{onApplyClick:{type:`native callback`},onCloseClick:{type:`native callback`},onDeleteClick:{type:`native callback`}}},"UE-DISPLAY-CONDITION-FORM":{value:`json`,attributes:v([311,312,313,2,314,330]),callbacks:{}},"UE-CONTAINER":{value:`none`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-FORM":{value:`none`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-RESPONSIVE-CONTAINER":{value:`none`,attributes:v([311,312,313,2,314]),callbacks:{}},GENERIC:{value:`none`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-PREVIEW":{value:`json`,attributes:{},callbacks:{}},"UE-CODE-EDITOR":{value:`json`,attributes:{},callbacks:{}},"UE-CONTROLS-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-SCROLLABLE-CONTAINER":{value:`json`,attributes:v([3,331,332,333,334,335,336,337,338]),callbacks:{}},"UE-MAIN-TABS-PANEL":{value:`json`,attributes:v([339]),callbacks:{}},"UE-HEADER":{value:`json`,attributes:{},callbacks:{}},"UE-SIMPLE-PANEL":{value:`json`,attributes:v([311,312,313,2,314,0,340,341,317,342]),callbacks:{}},"UE-BLOCKS-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-BLOCKS-PANEL-HEADER":{value:`json`,attributes:{},callbacks:{}},"UE-MODULES-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-COMMENTS-PANEL":{value:`json`,attributes:v([343]),callbacks:{}},"UE-MOBILE-COMMENTS-PANEL":{value:`json`,attributes:v([343]),callbacks:{}},"UE-COMMENTS-TREAD":{value:`json`,attributes:v([344,345,346,347,348,349,350,351,352,353,343,354,355,356,357,358]),callbacks:{}},"UE-USER-TAG-LIST":{value:`json`,attributes:v([359]),callbacks:{}},"UE-BLOCK-THUMB":{value:`json`,attributes:v([360]),callbacks:{}},"UE-DRAGGABLE-BLOCK":{value:`json`,attributes:v([360,199,361]),callbacks:{}},"UE-STRIPE-THUMB":{value:`json`,attributes:v([362,363,364,3]),callbacks:{}},"UE-ELEMENT-HIGHLIGHT":{value:`json`,attributes:v([365]),callbacks:{}},"UE-DOCUMENT-PREVIEW-CONTAINER":{value:`json`,attributes:{},callbacks:{}},"UE-MAIN-EDITOR-CONTAINER":{value:`json`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-DESCRIPTION":{value:`none`,attributes:v([156,12,366,50,126,367]),callbacks:{linkAction:{type:`native callback`}}},"UE-DISPLAY-CONDITION-SUMMARY":{value:`json`,attributes:v([368,369,370,371,372,373]),callbacks:{}},"UE-MENU":{value:`json`,attributes:v([89,255,374,375,376,377]),callbacks:{}},"UE-SOON":{value:`json`,attributes:{},callbacks:{}},"UE-LOCK":{value:`json`,attributes:v([360,303,378,379]),callbacks:{}},"UE-LOCK-CONTAINER":{value:`none`,attributes:v([311,312,313,2,314,360,303,378,379]),callbacks:{}},"UE-VISUAL-MODE":{value:`json`,attributes:{},callbacks:{}},"UE-BLOCK-THUMB-HINT":{value:`json`,attributes:{},callbacks:{titleAction:{type:`native callback`},descriptionAction:{type:`native callback`}}},"UE-CONTEXT-MENU":{value:`json`,attributes:{},callbacks:{}},"UE-SOCIAL-ICONS-PICKER":{value:`json`,attributes:{},callbacks:{}},"UE-AMP-VALIDATION-VIEW":{value:`json`,attributes:v([380,381,382]),callbacks:{onCancel:{type:`native callback`},onSubmit:{type:`native callback`}}},"UE-INSERT-NEW-ELEMENT":{value:`json`,attributes:v([383]),callbacks:{}},"TEXT-AI-TOGGLE":{value:`json`,attributes:v([384,385,386,219,387,3]),callbacks:{}},"TEXT-AI-LIST":{value:`json`,attributes:v([103,388]),callbacks:{}},"TEXT-AI-IMPROVE":{value:`json`,attributes:v([389,390,374,391,392,393]),callbacks:{}},"UE-AI-DISCLAIMER":{value:`json`,attributes:v([394,395]),callbacks:{}},"UE-TEMPLATE-THEME-HISTORY-RECOVERY":{value:`json`,attributes:{},callbacks:{onKeepRestoredStyles:{type:`native callback`},onApplyLatestTheme:{type:`native callback`}}},"UE-COLOR-PICKER":{value:`json`,attributes:v([396,397,15,398]),callbacks:{}},"UE-COLOR-MERGE-TAGS":{value:`json`,attributes:v([103,399]),callbacks:{}},"UE-COLOR-PICKER-WRAPPER":{value:`json`,attributes:v([397,15,400,401]),callbacks:{}},"UE-DYNAMIC-CONTAINERS":{value:`json`,attributes:v([402]),callbacks:{}},"UE-EQUALIZATION_MODE":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,255,9,10,11,12,13,49,131]),callbacks:{}},"UE-ORDERABLE-ITEM":{value:`json`,attributes:v([311,312,313,2,314,403,404,309]),callbacks:{}},"UE-CLICKABLE-ITEM":{value:`json`,attributes:v([311,312,313,2,314,405]),callbacks:{clickedCallback:{type:`native callback`}}},"UE-WIDE-PANEL-AREA":{value:`json`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-FIXED-PANEL-AREA":{value:`json`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-NARROW-PANEL-AREA":{value:`json`,attributes:v([311,312,313,2,314]),callbacks:{}},"UE-GMAIL-PROMO_PREVIEW":{value:`json`,attributes:v([406,407,408,409,410,411,412,413,414]),callbacks:{}},"UE-DEAL-CARD-PREVIEW":{value:`json`,attributes:v([415,416,417,418,419]),callbacks:{}},"UE-TEXT-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-TABLE-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-BANNER-PANEL":{value:`json`,attributes:{},callbacks:{}},"UE-MODULE-FORM":{value:`json`,attributes:{},callbacks:{}},"UE-DOTTED-NAV":{value:`json`,attributes:v([420,421,422,423,6,424,425]),callbacks:{}},"UE-USER-CURSOR":{value:`json`,attributes:v([426]),callbacks:{}},"UE-ACTIVE-USERS":{value:`json`,attributes:v([427]),callbacks:{}},"UE-EMOJI-COMPONENT":{value:`json`,attributes:v([250,251,252,428,429,430]),callbacks:{}},"UE-MERGE-TAGS-COMPONENT":{value:`json`,attributes:v([103,85,292,428]),callbacks:{}},UE_LINK_MERGE_TAG_PICKER:{value:`json`,attributes:v([237,231,292,428]),callbacks:{}},"UE-COMMENTS-PIN":{value:`json`,attributes:v([431,432,433]),callbacks:{}},"UE-IMAGE-GALLERY":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13,189,190,191,192,176,434,435,436,437,438,439,440,441,442,443]),callbacks:{onGalleryReady:{type:`native callback`},successCallback:{type:`native callback`},cancelCallback:{type:`native callback`}}},"UE-IMAGE-GALLERY-AI":{value:`json`,attributes:v([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),callbacks:{}}},at={name:`string`,disabled:`boolean`,caption:`display`,icon:`string`,"min-value":`number`,"max-value":`number`,step:`number`,"counter-range-enabled":`boolean`,"counter-range-height":`number`,placeholder:`display`,"min-date":`string`,text:`display`,hint:`display`,type:`string`,buttons:`buttonItems`,searchable:`boolean`,"multi-select":`boolean`,items:`selectItems`,"add-custom-font-option":`display`,value:`json`,"has-merge-tag-icon":`boolean`,"max-length":`number`,"single-line":`boolean`,resizable:`boolean`,img:`boolean`,src:`string`,title:`display`,"image-class":`string`,"is-active":`boolean`,visibility:`string`,transform:`string`,"control-id":`string`,"container-index":`number`,index:`number`,expanded:`boolean`,position:`string`,"block-id":`string`,"wrapper-classes":`string`,"container-selector":`string`,"has-separator":`boolean`,"scroll-horizontal":`boolean`,"observe-content-resize":`boolean`,"small-indent":`boolean`,"no-top-indent":`boolean`,"use-scroll-edges":`boolean`,"min-scroll-top-px":`number`,"min-scroll-bottom-px":`number`,"title-id":`string`,"close-text":`display`,"show-close-button":`boolean`,"show-save-button":`boolean`,"save-text":`display`,"save-disabled":`boolean`,"save-hint":`display`,"close-on-click-outside":`boolean`,"fit-content":`boolean`,"click-outside-exceptions":`strings`},ot={BUTTON:`trigger`,CHECKBOX:`boolean`,CHECK_BUTTONS:`object`,COLOR:`string`,COUNTER:`number`,DATEPICKER:`date`,LABEL:`string`,MESSAGE:`string`,RADIO_BUTTONS:`json`,SELECTPICKER:`json`,SWITCHER:`boolean`,TEXT:`string`,RICH_TEXT:`string`,TEXTAREA:`string`,CHECK_ITEM:`none`,RADIO_ITEM:`none`,SELECT_ITEM:`none`,ICON:`none`,MERGETAGS:`string`,FONT_FAMILY_SELECT:`string`,NESTED_CONTROL:`none`,EXPANDABLE:`boolean`,EXPANDABLE_HEADER:`none`,EXPANDABLE_CONTENT:`none`,ORDERABLE:`strings`,ORDERABLE_ITEM:`none`,ORDERABLE_ICON:`none`,REPEATABLE:`array`,DRAGGABLE_BLOCK:`none`,AMP_FORM_SERVICE_PICKER:`string`,MULTIPLE_SELECT:`strings`,SCROLLABLE:`none`,POPUP_PANEL:`none`},st=Object.fromEntries(Object.entries(g).map(([e,t])=>{let n=e;return[t,{value:ot[n],attributes:Object.fromEntries(Object.entries(h[n]).map(([e,t])=>[t,{input:e,kind:at[t]}]))}]}));Object.fromEntries([...new Set([...Object.keys(st),...Object.keys(it)])].map(e=>{let t=it[e],n=st[e];return[e,{...t,...n,attributes:{...t?.attributes,...n?.attributes},callbacks:t?.callbacks??{}}]}));var ct=`/*Widgets Panel*/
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

.widgets-panel-item .block-thumb,
.widgets-panel-item .block-thumb:hover:not(.disabled) {
    padding: 0;
    overflow: hidden;
    border-radius: 10px;
    box-shadow: none;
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

/*The tile border is a 2px inner shadow; an overlay keeps it above the thumbnail*/
.widgets-panel-item .widgets-hovered-icon::after,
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

.widgets-panel-item .block-thumb:hover:not(.disabled) .widgets-hovered-icon::after,
.widgets-panel-item .ue-dragged-node-component > .block-thumb .widgets-hovered-icon::after,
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
`,lt=`.ue-mime-type-both .ue-widget-html-version,
.ue-mime-type-amp-html .ue-widget-html-version {
    display: none;
}
`,ut=class{composerAttachments=[];constructor({attachmentsRegisterUrl:e,makeRequest:t,getChatKitElement:n}){this.attachmentsRegisterUrl=e,this.makeRequest=t,this.getChatKitElement=n}async attachImage(e){if(!e)return;let t=this.getChatKitElement();if(typeof t?.setComposerValue==`function`)try{let n=await this.#e(e);this.#i(n),await t.setComposerValue({attachments:this.composerAttachments,selectedToolId:null}),t.focusComposer?.()}catch(e){console.error(`[chatkit.attachImage.error]`,e)}}reset(){this.composerAttachments=[],Promise.resolve(this.getChatKitElement()?.setComposerValue({attachments:[],selectedToolId:null})).catch(e=>console.error(`[chatkit.cancelComposer.error]`,e))}cancel(){Promise.resolve(this.getChatKitElement()?.setComposerValue({attachments:this.composerAttachments,selectedToolId:null})).catch(e=>console.error(`[chatkit.cancelComposer.error]`,e))}deleteAttachment(e){this.composerAttachments=this.composerAttachments.filter(({id:t})=>t!==e),Promise.resolve(this.getChatKitElement()?.setComposerValue({attachments:this.composerAttachments,selectedToolId:null}))}async#e(e){let t=await this.makeRequest({url:this.attachmentsRegisterUrl,options:{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(this.#t(e))}});if(!t.ok)throw Error(`Failed to register image attachment`);let n=await t.json();if(!this.#r(n))throw Error(`Invalid image attachment registration response`);return n}#t(e){return{type:`image`,name:this.#a(e),mime_type:`image/*`,preview_url:e.url,metadata:this.#n(e)}}#n(e){return{original_url:e.url,...e.originalName?{original_name:e.originalName}:{},...e.width?{width:e.width}:{},...e.height?{height:e.height}:{},...e.sizeBytes?{size_bytes:e.sizeBytes}:{}}}#r(e){return!!(e&&typeof e==`object`&&typeof e.id==`string`&&e.id)}#i(e){this.composerAttachments=[...this.composerAttachments.filter(({id:t})=>t!==e.id),e]}#a(e){return e.originalName||this.#o(e.url)}#o(e){let t=`attached-image`;try{let n=new URL(e).pathname.split(`/`).filter(Boolean).pop();if(!n)return t;try{return decodeURIComponent(n)}catch{return n}}catch{return t}}},dt=`/widgets/registry/api/v1/widgets/ui-config`,ft=`/widgets/registry/api/v1/widgets/markup`,pt=`/convo/auth/api/v1/auth/token`,mt=`/convo/core/api/v1/chatkit`,ht=`/convo/core/api/v1/attachments/register`,gt=`/convo/demo/api/v1/chatkit`,_t=`/convo/demo/api/v1/attachments/register`,vt=`plugin`,yt=`demo`;function bt(e){let t=e===yt,n=t?`widgets-demo-thread-id`:`widgets-thread-id`;return{chatKitUrl:t?gt:mt,attachmentsRegisterUrl:t?_t:ht,usesConvoAuthToken:e!==vt&&!t,getThreadIdStorageKey:e=>`${n}-${e}`,getWidgetMetadata:e=>t?{widgetName:encodeURIComponent(e)}:{}}}var xt=`attach_image`,St=`domain_pk_698f401a72f4819487598b2d409e5276015e1bb610e23585`,Ct=class{failedAiRequestsCount=0;constructor({domainName:e,chatKitPanelContainer:t,onClientTool:n,onWidgetAction:r,eventHandlers:i,headerTitle:a,startScreenGreeting:o,quickStartPrompts:s,composerPlaceholder:c,locale:l,theme:u,attachImageToolLabel:d,onAttachImage:f,authTokenGetter:p,domainModelRevisionGetter:ee,fetchFn:te,editorMode:ne,chatkitDomainPublicKey:re}){this.domainName=e,this.transport=bt(ne),this.chatkitDomainPublicKey=re||St,this.chatKitPanelContainer=t,this.onClientTool=n,this.onWidgetAction=r,this.eventHandlers=i,this.headerTitle=a,this.startScreenGreeting=o,this.quickStartPrompts=s||[],this.composerPlaceholder=c,this.locale=l,this.theme=u||this.#s(),this.attachImageToolLabel=d||`Attach Image`,this.onAttachImage=f,this.authTokenGetter=p,this.domainModelRevisionGetter=ee,this.fetchFn=te||fetch,this.attachmentsManager=new ut({attachmentsRegisterUrl:this.transport.attachmentsRegisterUrl,makeRequest:e=>this.makeRequest({...e,streaming:!1,includeDomainModelRevision:!1}),getChatKitElement:()=>this.chatKitElement})}initPanel({domainModelId:e,metadata:t,threadIdStorageKey:n}){this.chatKitElement&&this.destroyPanel(),this.domainModelId=e,this.metadata=t,this.threadIdStorageKey=n,this.#e(this.#n.bind(this))}destroyPanel(){this.chatKitElement&&=(this.chatKitElement.remove(),null),this.attachmentsManager.reset()}#e(e){if(document.getElementById(`ui-editor-chatkit-script`)){e();return}let t=this.#t();t.onload=()=>{window.customElements?customElements.whenDefined(`openai-chatkit`).then(e):document.addEventListener(`DOMContentLoaded`,function(){setTimeout(e,1e3)})},document.head.appendChild(t)}#t(){let e=document.createElement(`script`);return e.src=`https://cdn.platform.openai.com/deployments/chatkit/chatkit.js`,e.id=`ui-editor-chatkit-script`,e.async=!0,e}#n(){let e=this.getThreadId();this.chatKitElement=document.createElement(`openai-chatkit`),this.chatKitElement.setOptions(this.#i({initialThread:e})),this.chatKitElement.setAttribute(`style`,`height: 100%`),this.chatKitElement.addEventListener(`chatkit.thread.change`,e=>{this.attachmentsManager.reset(),e?.detail?.threadId&&this.setThreadId(e.detail.threadId)}),this.chatKitElement.addEventListener(`chatkit.thread.created`,e=>{this.attachmentsManager.reset(),e?.detail?.threadId&&this.setThreadId(e.detail.threadId)}),this.chatKitElement.addEventListener(`chatkit.user_message.sent`,()=>{this.attachmentsManager.reset()}),this.chatKitElement.addEventListener(`chatkit.tool.change`,e=>{e?.detail?.toolId===xt&&this.#a()}),this.eventHandlers&&Object.keys(this.eventHandlers).forEach(e=>{this.chatKitElement.addEventListener(e,this.eventHandlers[e])}),this.chatKitPanelContainer.appendChild(this.chatKitElement),this.#r(e)}sendUserMessage(e){typeof this.chatKitElement?.sendUserMessage==`function`&&Promise.resolve().then(()=>this.chatKitElement.sendUserMessage({text:e})).catch(e=>console.error(`[chatkit.sendUserMessage.error]`,e))}#r(e){!e||typeof this.chatKitElement?.setThreadId!=`function`||Promise.resolve().then(()=>this.chatKitElement.setThreadId(e)).catch(e=>console.error(`[chatkit.setThreadId.error]`,e))}#i({initialThread:e=null}={}){let t={api:{url:this.transport.chatKitUrl,domainKey:this.chatkitDomainPublicKey,fetch:(e,t)=>this.makeRequest({url:e,options:t})},theme:this.theme,onClientTool:this.onClientTool?.bind(this),...this.onWidgetAction?{widgets:{onAction:this.onWidgetAction}}:{},...this.locale?{locale:this.locale}:{}},n={...this.composerPlaceholder?{placeholder:this.composerPlaceholder}:{},...this.onAttachImage?{tools:[{id:xt,icon:`images`,label:this.attachImageToolLabel,shortLabel:this.attachImageToolLabel,pinned:!1}]}:{}};return{...t,initialThread:e,...this.headerTitle?{header:{title:{text:this.headerTitle}}}:{},startScreen:{greeting:this.startScreenGreeting,prompts:this.quickStartPrompts.map(e=>({icon:`circle-question`,label:e.label,prompt:e.prompt}))},...Object.keys(n).length?{composer:n}:{}}}sendCustomAction(e,t){return typeof this.chatKitElement?.sendCustomAction==`function`?Promise.resolve().then(()=>this.chatKitElement.sendCustomAction(e,t)).catch(e=>console.error(`[chatkit.sendCustomAction.error]`,e)):Promise.resolve()}#a(){this.onAttachImage&&Promise.resolve().then(()=>this.onAttachImage({onSelect:e=>this.#o(e),onCancel:()=>this.attachmentsManager.cancel(),onError:e=>{console.error(`[chatkit.attachImage.error]`,e)}})).catch(e=>console.error(`[chatkit.attachImage.error]`,e))}#o(e){return this.attachmentsManager.attachImage(e)}#s(){return{colorScheme:`light`,radius:`round`,density:`compact`,color:{accent:{primary:`#32CB4A`,level:1},surface:{background:`#ffffff`,foreground:`#EDEDED`}},typography:{baseSize:14}}}async makeRequest({url:e,options:t,streaming:n=!0,includeDomainModelRevision:r=!0}){if(r&&this.domainModelRevisionGetter)try{let e=JSON.parse(t.body);e.domainModelRevision=this.domainModelRevisionGetter(),e.type===`attachments.delete`&&this.attachmentsManager.deleteAttachment(e.params?.attachment_id),t.body=JSON.stringify(e)}catch(e){console.error(e)}let i=new Headers(t.headers||void 0);Object.entries(this.metadata||{}).forEach(([e,t])=>{i.set(e,String(t))}),this.transport.usesConvoAuthToken&&i.set(`AUTH-TOKEN`,await this.getAuthToken()),i.set(`DOMAIN-MODEL-ID`,String(this.domainModelId)),i.set(`DOMAIN-NAME`,String(this.domainName)),i.set(`THREAD-ID`,String(this.getThreadId()));let a=await this.fetchFn(e,{...t,streaming:n,headers:i});if(a.status===401&&this.transport.usesConvoAuthToken){if(this.failedAiRequestsCount++,this.failedAiRequestsCount>2)throw Error(`Too many failed requests from AI Panel`);return await this.getAuthToken(!0),this.makeRequest({url:e,options:t,streaming:n,includeDomainModelRevision:r})}return this.failedAiRequestsCount=0,a}async getAuthToken(e=!1){return this.authToken&&!e||(this.authToken=await this.authTokenGetter()),this.authToken}getThreadId(){return this.threadIdStorageKey?window.sessionStorage.getItem(this.threadIdStorageKey):null}setThreadId(e){this.threadIdStorageKey&&window.sessionStorage.setItem(this.threadIdStorageKey,e)}},wt={prefix:`--ue-option-panel-background-color`,h:`0`,s:`0%`,l:`100%`,t:`1`},Tt={prefix:`--ue-primary-color`,h:`129`,s:`60%`,l:`50%`,t:`1`},y={prefix:`--ue-font-color`,h:`0`,s:`0%`,l:`33.33%`,t:`1`},Et=`-apple-system, BlinkMacSystemFont, Aptos, "SF UI Text", Roboto, Arial, sans-serif`,Dt=15,Ot=12,kt=9;function At(e=()=>void 0){let t=Mt(e,wt),n=Ft(t),r=Pt(e);return{colorScheme:n?`dark`:`light`,radius:Nt(e(`--ue-border-radius-base`)),density:`compact`,color:{accent:{primary:Mt(e,Tt),level:1},...r?{grayscale:r}:{},surface:{background:t,foreground:n?`#1B1B1B`:`#EDEDED`}},typography:{baseSize:14,fontFamily:e(`--ue-font-family`)||Et}}}function jt(e,t){let n=t?getComputedStyle(t):void 0;return t=>{let r=e?.[t]??n?.getPropertyValue(t);return(r==null?``:String(r).trim())||void 0}}function Mt(e,{prefix:t,h:n,s:r,l:i,t:a}){let o=(n,r)=>e(`${t}_${n}`)??r;return`hsla(${o(`h`,n)}, ${o(`s`,r)}, ${o(`l`,i)}, ${o(`t`,a)})`}function Nt(e){let t=parseFloat(e??`${Dt}`);return Number.isFinite(t)?t<=0?`sharp`:t<Ot?`soft`:`round`:`round`}function Pt(e){let t=parseFloat(e(`${y.prefix}_h`)??y.h),n=parseFloat(e(`${y.prefix}_s`)??y.s);if(!(!Number.isFinite(t)||!Number.isFinite(n)||n<=0))return{hue:t,tint:Math.min(kt,Math.max(1,Math.round(n/10)))}}function Ft(e){let t=It(e);return t?Ht(t)<.5:!1}function It(e){if(typeof e!=`string`)return null;let t=e.trim().toLowerCase();return Lt(t)||Rt(t)||zt(t)}function Lt(e){let t=e.match(/^#([0-9a-f]{3})$/i);if(t)return t[1].split(``).map(e=>parseInt(`${e}${e}`,16));let n=e.match(/^#([0-9a-f]{6})$/i);return n?[parseInt(n[1].slice(0,2),16),parseInt(n[1].slice(2,4),16),parseInt(n[1].slice(4,6),16)]:null}function Rt(e){let t=e.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);return t?[b(Number(t[1])),b(Number(t[2])),b(Number(t[3]))]:null}function zt(e){let t=e.match(/^hsla?\(\s*([-\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%/);return t?Bt(Number(t[1]),Number(t[2]),Number(t[3])):null}function Bt(e,t,n){let r=(e%360+360)%360/360,i=Ut(t)/100,a=Ut(n)/100;if(i===0){let e=b(a*255);return[e,e,e]}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o;return[Vt(s,o,r+1/3),Vt(s,o,r),Vt(s,o,r-1/3)].map(e=>b(e*255))}function Vt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Ht(e){let[t,n,r]=e.map(e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*r}function b(e){return Number.isFinite(e)?Math.round(Math.min(255,Math.max(0,e))):0}function Ut(e){return Number.isFinite(e)?Math.min(100,Math.max(0,e)):0}var x=class e{static buildConfig({widgetId:e,initialJsonConfig:t,currentConfig:n={}}){return{widgetId:e,jsonConfig:n.jsonConfig?{...n.jsonConfig}:{...t},blockUUID:crypto.randomUUID()}}static updateConfigJsonConfig({jsonConfig:e,currentConfig:t={}}){return{...t,jsonConfig:{...e}}}static updateConfigAmpServiceUrl({ampServiceUrl:e,currentConfig:t={}}){return{...t,jsonConfig:{...t.jsonConfig,amp_service_url:e}}}static getHiddenWidgetState(t){return e.getJsonConfig(t).hide_widget}static getJsonConfig(e){return e?.jsonConfig||{}}static getWidgetId(e){return e?.widgetId}static getBlockUUID(e){return e?.blockUUID}static findWidgetBlock(t,n){return t.querySelectorAll(`[esd-extension-block-id]`).find(t=>e.getBlockUUID(t.getNodeConfig())===n)}static getAmpServiceUrl(e){return e?.jsonConfig?.amp_service_url}static isSameWidget({currentConfig:e,newConfig:t}){return e?e.blockUUID===t?.blockUUID:!1}},Wt={};function Gt(e,t){if(t)return Wt[e]=t,t;delete Wt[e]}function Kt(e){if(!e?.platformApi)throw Error(`platformApi is not available for this first-party extension`);return e}function qt(e){let t=window.UiEditorFirstPartyExtensionsContext?.[e]?.platformApi;return Gt(e,t)}function Jt(e){let t=Wt[e]||qt(e);if(!t)throw Error(`[${e}] platformApi is not available for ${e}`);return t}function Yt(e,t){return t?.platformApi?Kt(t).platformApi:Jt(e)}var Xt=`widgets-panel`,S=class e{static async loadPanelConfig(){let t=await e.fetch(`${dt}?useDrafts=${e.isDraftMode()}`,{method:`GET`});if(!t.ok){let e=await t.text();throw console.error(`Failed to get widgets config: ${t.status} ${e}`),Error(`Failed to get widgets config: ${t.status}`)}return t.json()}static async loadWidgetTemplate({widgetId:t,jsonConfig:n,api:r}){let i=await e.fetch(ft,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({widgetId:t,jsonConfig:n,useDraft:e.isDraftMode()})},r);if(!i.ok){let e=await i.text();throw console.error(`Failed to get widgets ${t} config: ${i.status} ${e}`),Error(`Failed to get widgets ${t} config: ${i.status}`)}return i.json()}static async loadEditorLocation(e,t){let n=new URL(e);if(n.protocol!==`https:`||n.origin!==new URL(t).origin||n.pathname!==`/editor/location`||n.username||n.password||n.search||n.hash)return``;let r=await fetch(n,{credentials:`omit`,redirect:`error`,referrerPolicy:`no-referrer`,signal:AbortSignal.timeout(3e3)});if(!r.ok)return``;let{center:i}=await r.json();return typeof i==`string`&&i.length<=300&&!i.includes(`|`)?i.trim():``}static async getConvoAuthToken(t){return await e.fetch(pt,{method:`GET`},t).then(e=>e.json()).then(e=>e.token)}static getPlatformApi(e){return Yt(Xt,e)}static async fetch(t,n,r){return e.getPlatformApi(r).fetch(t,n)}static isDraftMode(){return localStorage.getItem(`stripoEditorWidgetsDraftMode`)===`true`}};function Zt(e){let t=new Map,n=new Map,r=Object.freeze({...e}),i=e=>t.get(e)||r;return{get:i,update(e,r){if(!e)return;let a=i(e);Object.keys(r).every(e=>a[e]===r[e])||(t.set(e,{...a,...r}),(n.get(e)||[]).forEach(e=>e()))},subscribe(e,t){n.has(e)||n.set(e,new Set);let r=n.get(e);return r.add(t),()=>{r.delete(t),r.size||n.delete(e)}}}}var Qt=Zt({collapsed:!1,aiResponding:!1,layoutChange:void 0,layoutQuestion:!1,appliedLayout:void 0}),C=new Map,w=new Map,T=new Map,E=new Map,D=Qt.get,O=Qt.update;function k(e,t){return`${e}\n${t}`}var A={getAppliedLayout(e){return D(e).appliedLayout},setAppliedLayout(e,t){O(e,{appliedLayout:t})},isCollapsed(e){return D(e).collapsed},toggleCollapsed(e){O(e,{collapsed:!D(e).collapsed})},isBusy(e){let t=D(e);return t.aiResponding||t.layoutQuestion||t.layoutChange!==void 0},setLayoutQuestion(e,t){O(e,{layoutQuestion:t})},isAiResponding(e){return D(e).aiResponding},setAiResponding(e,t){O(e,{aiResponding:t})},startLayoutChange(e,t,n){A.setPendingLayoutSettings(e,t,n),O(e,{layoutChange:t})},isLayoutChange(e,t){return t!==void 0&&D(e).layoutChange===t},finishLayoutChange(e,t){A.isLayoutChange(e,t)&&O(e,{layoutChange:void 0})},startWidgetChange(e,t,n){e&&E.set(e,{change:t,jsonConfig:n})},getPendingWidgetConfig(e){return E.get(e)?.jsonConfig},isLatestWidgetChange(e,t){return!e||E.get(e)?.change===t},finishWidgetChange(e,t){e&&E.get(e)?.change===t&&E.delete(e)},setPendingLayoutSettings(e,t,n){e&&n&&(w.set(k(e,t),n),T.set(e,t))},settleLayoutSettings(e,t,n){let r=k(e,t),i=w.get(r);w.delete(r),T.get(e)===t&&T.delete(e),n&&i&&A.setLayoutSettings(e,i)},getLayoutSettings(e){return C.get(e)||{}},getLatestLayoutSettings(e){let t=T.get(e);return t!==void 0&&w.get(k(e,t))||A.getLayoutSettings(e)},setLayoutSettings(e,t){e&&C.set(e,t)},copyLayoutSettings(e,t){C.has(e)&&A.setLayoutSettings(t,C.get(e))},subscribe:Qt.subscribe},$t=Zt({storageBlockOpen:!1}),j=new Map,M={isStorageBlockOpen(e){return $t.get(e).storageBlockOpen},setStorageBlockOpen(e,t){$t.update(e,{storageBlockOpen:t})},subscribe:$t.subscribe,setPromptSender(e,t){return j.set(e,t),()=>j.get(e)===t&&j.delete(e)},sendPrompt(e,t){M.setStorageBlockOpen(e,!1),j.get(e)?.(t)}},en=2;function N(e){return Array.isArray(e?.layouts)?e.layouts.filter(e=>e?.id):[]}function P(e){return e.length>=en}function tn(e,t){return!Number.isInteger(e?.maxPlans)||!Array.isArray(t?.plans)||t.plans.length<=e.maxPlans}function F(e,t){return e.find(e=>e.id===t)||e.find(e=>Array.isArray(e.aliases)&&e.aliases.includes(t))}function I(e,t){return(F(e,t?.layout)??e[0])?.id}function nn({layouts:e,jsonConfig:t,targetLayoutId:n,memory:r={}}){let i=I(e,t),a=on(e,i),o=on(e,n),s={...structuredClone(t||{}),layout:n},c=structuredClone(s);if(!a||!o||i===n)return{hasUserChanges:!1,transferJsonConfig:s,resetJsonConfig:c,memory:r};let l=new Map((r[n]||[]).map(e=>[sn(e.path),e.value])),u=!1;new Set([...a.keys(),...o.keys()]).forEach(e=>{let n=a.get(e),r=o.get(e);if(!r)return;let i=r.path,d=cn(t,i),f=l.has(e)?l.get(e):r.value;if(!n){d===void 0&&ln(s,c,i,f);return}L(n.value,r.value)||(d!==void 0&&!L(d,n.value)&&!L(d,r.value)?(u=!0,ln(c,void 0,i,f)):ln(s,c,i,f))});let d=an(r,i,a,t);return delete d[n],{hasUserChanges:u,transferJsonConfig:s,resetJsonConfig:c,memory:d}}function rn({layouts:e,previousJsonConfig:t,jsonConfig:n,memory:r={}}){let i=I(e,t),a=on(e,i);return!a||i===I(e,n)?r:an(r,i,a,t)}function an(e,t,n,r){let i=[...n.values()].map(({path:e,value:t})=>({path:e,value:cn(r,e),presetValue:t})).filter(({value:e,presetValue:t})=>e!==void 0&&!L(e,t)).map(({path:e,value:t})=>({path:e,value:structuredClone(t)})),a={...e};return i.length?a[t]=i:delete a[t],a}function on(e,t){let n=e.find(e=>e.id===t)?.preset;if(!z(n))return;let r=new Map,i=(e,t)=>{z(e)?Object.keys(e).forEach(n=>i(e[n],[...t,n])):r.set(sn(t),{path:t,value:e})};return i(n,[]),r}function sn(e){return JSON.stringify(e)}function cn(e,t){return t.reduce((e,t)=>z(e)?e[t]:void 0,e)}function ln(e,t,n,r){[e,t].filter(Boolean).forEach(e=>{let t=n.slice(0,-1).reduce((e,t)=>(z(e[t])||(e[t]={}),e[t]),e);t[n[n.length-1]]=structuredClone(r)})}function L(e,t){return JSON.stringify(R(e))===JSON.stringify(R(t))}function R(e){return typeof e==`string`&&/^#[0-9a-f]{3,8}$/i.test(e)?e.toLowerCase():Array.isArray(e)?e.map(R):e}function z(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}var un=new Map,B=new Map;function dn(e){(B.get(e)||[]).forEach(e=>e())}var V={open(e,t){e&&(un.set(e,t),dn(e))},close(e){un.delete(e)&&dn(e)},getRequest(e){return un.get(e)},subscribe(e,t){B.has(e)||B.set(e,new Set);let n=B.get(e);return n.add(t),()=>{n.delete(t),n.size||B.delete(e)}}},fn=new Set([`__proto__`,`prototype`,`constructor`]),H=/^(?:0|[1-9][0-9]*)$/,pn=/^([A-Za-z_][A-Za-z0-9_]*)((?:\[(?:0|[1-9][0-9]*)\])*)$/,mn=`[]`;function hn(e,t){let n,r,i=e;for(let e of t){if(fn.has(e))return;if(Array.isArray(i)){if(!H.test(e)||Number(e)>=i.length)return}else if(!G(i)||!Object.hasOwn(i,e))return;n=i,r=Array.isArray(i)?Number(e):e,i=i[r]}return n?{parent:n,key:r,value:i}:void 0}function U(e){if(typeof e!=`string`)return;if(!e)return[];let t=[];for(let n of e.split(`.`)){let e=pn.exec(n);if(!e||fn.has(e[1]))return;t.push(e[1],...[...e[2].matchAll(/\[(\d+)\]/g)].map(e=>e[1]))}return t}function gn(e){let t=typeof e==`string`?e.indexOf(mn):-1;if(t<=0)return;let n=e.slice(t+2);if(!(n&&!n.startsWith(`.`)))return{listPath:e.slice(0,t),itemPath:n.slice(1)}}function _n(e,t){let n=gn(t);if(!n)return vn(e,U(t));let r=vn(e,U(n.listPath)),i=U(n.itemPath);if(!(!Array.isArray(r)||!i))return r.map(e=>vn(e,i))}function W(e,t,n){let r=U(t);if(!r?.length||!G(e))return!1;let i=e;for(let e=0;e<r.length-1;e++){let t=yn(i,r[e]);if(t===void 0)return!1;if(!G(i[t])&&!Array.isArray(i[t])){if(Object.hasOwn(i,t)&&i[t]!==null&&i[t]!==void 0)return!1;i[t]=H.test(r[e+1])?[]:{}}i=i[t]}let a=yn(i,r[r.length-1]);return a===void 0?!1:(i[a]=n,!0)}function vn(e,t){if(t)return t.length?hn(e,t)?.value:e}function yn(e,t){return Array.isArray(e)?H.test(t)&&Number(t)<=e.length?Number(t):void 0:G(e)&&!H.test(t)?t:void 0}function G(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}var bn=`widgetControls`,xn=`settings_control_change`,Sn=`settings_control_step`,Cn=`settings_color_pick`,wn=`settings_value_updated`,Tn=`settings_layout_changed`,K=Object.freeze({BOOLEAN:`boolean`,NUMBER:`number`,LENGTH:`length`,STRING:`string`,COLOR:`color`,SIDES:`sides`}),En=`.`,Dn=10,On=/^-?[0-9]+(?:\.[0-9]+)?(px|%|em|rem)?$/,kn=new Set([``,`px`,`%`,`em`,`rem`]),An=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/,jn=/^(-?[0-9]+(?:\.[0-9]+)?)(px)?$/,Mn=4;function Nn(e,t,{onChange:n,onStep:r,onColorPick:i}){let a={[xn]:n,[Sn]:r,[Cn]:i}[e?.type],o=a&&Fn(e.payload,t);return!o||!Pn(e.type,o)?!1:(a(o),!0)}function Pn(e,t){if(e===`settings_color_pick`)return t.valueType===K.COLOR;if(e===`settings_control_step`){let e=t.valueType===K.NUMBER||t.valueType===K.LENGTH,n=t.valueType===K.SIDES&&t.side!==void 0;return(e||n)&&q(t.delta)&&t.delta!==0}return!0}function Fn(e,t){if(!(!$n(e)||typeof e.path!=`string`||!e.path.trim())&&Object.values(K).includes(e.valueType))return{path:e.path.trim(),valueType:e.valueType,value:e.value,unit:typeof e.unit==`string`?e.unit:``,...e.delta===void 0?{}:{delta:e.delta},...q(e.min)?{min:e.min}:{},...q(e.max)?{max:e.max}:{},...Jn(e.side)?{side:e.side}:{},...t?{itemId:t}:{}}}function In(e,t){let n=e,r=[];return t.forEach(t=>{let i=Rn(n,t.path);if(!i)return;let a=Yn(t,i.value);if(a===void 0||(r.push({...t,value:a}),Ln(a,i.value)))return;n===e&&(n=structuredClone(e));let{parent:o,key:s}=Rn(n,t.path);o[s]=a}),{jsonConfig:n,applied:r}}function Ln(e,t){return Array.isArray(e)&&Array.isArray(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e===t}function Rn(e,t){return hn(e,t.split(En))}function zn(e){return e.filter(e=>e.itemId).map(({path:e,value:t,itemId:n})=>({action:{type:wn,payload:{path:e,value:t}},itemId:n}))}function Bn(e,t){return Rn(e,t)?.value}function Vn(e,t,{min:n=0,max:r=1/0}={}){let i=typeof e==`string`&&On.test(e)?parseFloat(e):Zn(e);if(i===void 0)return;let a=Number((i+t).toFixed(Dn));return Math.min(r,Math.max(n,a))}function Hn(e,{valueType:t,delta:n,side:r,min:i,max:a}){if(t!==K.SIDES)return Vn(e,n,{min:i,max:a});let o=Un(e);if(!(!o||!Jn(r)))return o[r]=Vn(o[r],n,{min:i,max:a}),Gn(o,e)}function Un(e){return typeof e==`string`&&Kn(e).length<2?void 0:Wn(e)}function Wn(e){let t=Kn(e);if(!t?.length||t.length>Mn)return;let n=t.map(qn);if(n.some(e=>e===void 0))return;let[r,i=r,a=r,o=i]=n;return[r,i,a,o]}function Gn(e,t){let n=e.map(e=>e===0?`0`:`${e}px`);return Array.isArray(t)?n:n.join(` `)}function Kn(e){return typeof e==`string`?e.trim().split(/\s+/):Array.isArray(e)&&e.every(e=>typeof e==`string`)?e.map(e=>e.trim()):void 0}function qn(e){let t=jn.exec(e),n=t?Number(t[1]):void 0;return n!==void 0&&(t[2]||n===0)?n:void 0}function Jn(e){return Number.isInteger(e)&&e>=0&&e<Mn}function Yn({valueType:e,value:t,unit:n},r){switch(e){case K.BOOLEAN:return typeof r==`boolean`?Xn(t):void 0;case K.NUMBER:return q(r)?Zn(t):void 0;case K.LENGTH:{let e=Zn(t),i=typeof r==`string`?On.exec(r):null,a=n||i?.[1]||``;return i&&e!==void 0&&kn.has(a)?`${e}${a}`:void 0}case K.STRING:return typeof r==`string`&&typeof t==`string`&&t?t:void 0;case K.COLOR:return Qn(r)&&Qn(t)?t:void 0;case K.SIDES:{let e=Un(r)&&Wn(t);return e?Gn(e,r):void 0}default:return}}function Xn(e){return typeof e==`boolean`?e:e===`true`||e!==`false`&&void 0}function Zn(e){if(q(e))return e;if(typeof e!=`string`||!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function q(e){return typeof e==`number`&&Number.isFinite(e)}function Qn(e){return typeof e==`string`&&An.test(e)}function $n(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}var er=class{#e=new Map;#t=void 0;#n=!1;constructor({onFlush:e,delayMs:t=500}){this.onFlush=e,this.delayMs=t}get(e){return this.#e.get(e)}push(e){this.#e.delete(e.path),this.#e.set(e.path,e),this.#r()}hold(){this.#n=!0,this.#i()}release(){this.#n=!1,this.flush()}flush(){if(this.#i(),this.#n||!this.#e.size)return;let e=[...this.#e.values()];this.#e.clear(),this.onFlush(e)}clear(){this.#i(),this.#e.clear(),this.#n=!1}#r(){this.#i(),this.#n||(this.#t=setTimeout(()=>this.flush(),this.delayMs))}#i(){clearTimeout(this.#t),this.#t=void 0}},tr=`widgets-ai-panel-ui-element`,nr=class{static buildUiElement(e){return class extends _{getId(){return`${tr}_${e.widgetId}`}getTemplate(){return`
                    <div class="widgets-ai-panel-layout">
                        <div class="widgets-layouts-strip-container">
                            <div class="widgets-layouts-strip" role="radiogroup" hidden></div>
                        </div>
                        <div id="ui-editor-widgets-ai-panel-container"></div>
                        <ue-ai-disclaimer short="true" class="widgets-ai-disclaimer"></ue-ai-disclaimer>
                    </div>
                `}onRender(t){this.layouts=N(e),this.layoutsStrip=t.querySelector(`.widgets-layouts-strip`),this.aiDisclaimer=t.querySelector(`ue-ai-disclaimer`),this.renderLayoutsStrip(),this.renderLayoutQuestion(),this.settingsChanges=new er({onFlush:e=>this.applySettingsChanges(e)}),this.panelControl=t.closest(`.ui-editor-widgets-ai-panel-control`),this.panelControl?.addEventListener(`keydown`,this.onPanelKeydown),this.panelControl?.addEventListener(`focusout`,this.onPanelFocusOut);let n=this.api.getEditorConfig();this.chatKitSdk=new Ct({domainName:`stripo_widget_assistant`,editorMode:n?.editorMode,chatkitDomainPublicKey:n?.firstPartyExtensions?.chatkitDomainPublicKey,authTokenGetter:()=>S.getConvoAuthToken(this.api),fetchFn:(e,t)=>S.fetch(e,t,this.api),chatKitPanelContainer:t.querySelector(`#ui-editor-widgets-ai-panel-container`),eventHandlers:this.getChatKitEventHandlers(),onWidgetAction:(e,t)=>this.onWidgetAction(e,t),headerTitle:this.api.translate(`AI Assistant`),startScreenGreeting:e.aiGreetingsText?this.api.translate(e.aiGreetingsText):null,quickStartPrompts:(e.quickStartPrompts||[]).map(e=>({prompt:this.api.translate(e.prompt),label:this.api.translate(e.label)})),composerPlaceholder:this.api.translate(`Describe what you want to modify...`),locale:n?.locale,theme:this.getChatkitTheme(t),attachImageToolLabel:this.api.translate(`Attach Image`),onAttachImage:e.allowImageAttachments?this.openAttachImageLibrary.bind(this):null,domainModelRevisionGetter:this.getDomainModelRevision.bind(this)})}onDestroy(){super.onDestroy(),this.chatKitSdk.destroyPanel(),this.resetSettingsControls(x.getBlockUUID(this.getValue())),this.closeLayoutQuestion(),this.unsubscribeLayoutsState?.(),this.unsubscribeMenuState?.(),M.setStorageBlockOpen(x.getBlockUUID(this.getValue()),!1),this.panelControl?.removeEventListener(`keydown`,this.onPanelKeydown),this.panelControl?.removeEventListener(`focusout`,this.onPanelFocusOut),A.setAiResponding(x.getBlockUUID(this.getValue()),!1)}getValue(){return this.nodeConfig}setValue(t){t=typeof t==`string`?JSON.parse(t):t;let n=x.getBlockUUID(t),r=!x.isSameWidget({currentConfig:this.getValue(),newConfig:t});r&&(this.closeLayoutQuestion(),this.resetSettingsControls(x.getBlockUUID(this.getValue())),this.settingsLayout=void 0,this.settingsInvalidation=void 0,this.subscribeToLayoutsState(x.getBlockUUID(this.getValue()),n),this.subscribeToMenuState(x.getBlockUUID(this.getValue()),n),this.chatKitSdk.initPanel({domainModelId:n,threadIdStorageKey:this.chatKitSdk.transport.getThreadIdStorageKey(n),metadata:{widgetId:x.getWidgetId(t),useDraft:S.isDraftMode(),[bn]:!0,...this.chatKitSdk.transport.getWidgetMetadata(e.name)}}));let i=this.getSettingsLayout();this.nodeConfig={...t},i!==this.getSettingsLayout()&&(this.resetSettingsControls(n),this.aiResponseInProgress&&this.settingsChanges.hold()),r&&this.hasLayoutsStrip()&&this.syncSettingsLayout(A.getAppliedLayout(n)),this.updateLayoutsStrip()}getSettingsLayout(){return this.hasLayoutsStrip()?I(this.layouts,this.getDomainModelRevision()):void 0}syncSettingsLayout(e){let t=this.settingsLayout;if(this.settingsLayout=e,!t||!e||t===e||!this.chatKitSdk.getThreadId())return;let n=F(this.layouts,e)?.aliases??[],r=F(this.layouts,t)?.aliases??[],i=this.chatKitSdk.sendCustomAction({type:Tn,payload:{previousLayout:t,...n.length||r.length?{layout:e,layoutAliases:n}:{}}});this.settingsInvalidation=i,i.finally(()=>{this.settingsInvalidation===i&&(this.settingsInvalidation=void 0)})}subscribeToLayoutsState(e,t){this.unsubscribeLayoutsState?.(),A.setAiResponding(e,!1),this.unsubscribeLayoutsState=this.hasLayoutsStrip()?A.subscribe(t,()=>{this.syncSettingsLayout(A.getAppliedLayout(t)),this.updateLayoutsStrip()}):void 0}subscribeToMenuState(e,t){this.unsubscribeMenuState?.(),M.setStorageBlockOpen(e,!1);let n=M.subscribe(t,()=>this.updateStorageBlock()),r=M.setPromptSender(t,e=>this.chatKitSdk.sendUserMessage(e));this.unsubscribeMenuState=()=>{n(),r()},this.updateStorageBlock(t)}updateStorageBlock(e=x.getBlockUUID(this.getValue())){let t=M.isStorageBlockOpen(e),n=t&&!this.panelControl?.classList.contains(`widgets-storage-block-open`);this.panelControl?.classList.toggle(`widgets-storage-block-open`,t),t&&V.close(e),n&&this.panelControl?.querySelector(`.widgets-storage-block`)?.focus()}onPanelKeydown=e=>{let t=x.getBlockUUID(this.getValue());M.isStorageBlockOpen(t)&&(e.key===`Escape`?(e.stopPropagation(),M.setStorageBlockOpen(t,!1)):e.key===`Enter`&&this.isFilledExternalStorageField(e.target)&&M.setStorageBlockOpen(t,!1))};onPanelFocusOut=e=>{let t=x.getBlockUUID(this.getValue()),n=this.panelControl?.querySelector(`.widgets-storage-block`);M.isStorageBlockOpen(t)&&this.isFilledExternalStorageField(e.target)&&!n?.contains(e.relatedTarget)&&M.setStorageBlockOpen(t,!1)};isFilledExternalStorageField(e){return e instanceof HTMLInputElement&&!!e.value.trim()&&!!e.closest(`.widgets-storage-block`)&&!e.closest(`ue-select`)}hasLayoutsStrip(){return!!this.layouts&&P(this.layouts)}renderLayoutsStrip(){this.hasLayoutsStrip()&&(this.layoutsStrip.setAttribute(`aria-label`,this.api.translate(`Layouts`)),this.layoutTiles=this.layouts.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`widgets-layout-tile`,t.setAttribute(`role`,`radio`),t.dataset.layoutId=e.id;let n=document.createElement(`span`);if(n.className=`widgets-layout-tile__preview`,e.thumbnailUrl){let t=document.createElement(`img`);t.src=e.thumbnailUrl,t.alt=``,t.loading=`lazy`,n.appendChild(t)}let r=document.createElement(`span`);return r.className=`widgets-layout-tile__name`,r.textContent=this.api.translate(e.name),t.append(n,r),t.addEventListener(`click`,()=>this.onLayoutTileClick(e.id)),this.layoutsStrip.appendChild(t),t}))}updateLayoutsStrip(){if(!this.hasLayoutsStrip()||!this.layoutTiles)return;let e=x.getBlockUUID(this.getValue()),t=x.getJsonConfig(this.getValue()),n=I(this.layouts,t),r=A.isBusy(e);this.layoutsStrip.hidden=!e||A.isCollapsed(e),this.layoutsStrip.setAttribute(`aria-busy`,`${r}`),this.layoutTiles.forEach((e,i)=>{let a=e.dataset.layoutId===n;e.setAttribute(`aria-checked`,`${a}`),e.classList.toggle(`widgets-layout-tile--selected`,a),e.disabled=r||!tn(this.layouts[i],t)})}renderLayoutQuestion(){if(!this.hasLayoutsStrip())return;let e=document.createElement(`div`);e.className=`widgets-layout-question`,e.setAttribute(`role`,`alertdialog`),e.hidden=!0;let t=document.createElement(`p`);t.className=`widgets-layout-question__text`;let n=this.createLayoutQuestionButton(`widgets-layout-question__close`,`×`,()=>this.closeLayoutQuestion({restoreFocus:!0}));n.setAttribute(`aria-label`,this.api.translate(`Cancel`));let r=document.createElement(`div`);r.className=`widgets-layout-question__actions`;let i=this.createLayoutQuestionButton(`widgets-layout-question__button widgets-layout-question__button--primary`,this.api.translate(`Transfer`),()=>this.answerLayoutQuestion(!0));r.append(i,this.createLayoutQuestionButton(`widgets-layout-question__button`,this.api.translate(`Do not transfer`),()=>this.answerLayoutQuestion(!1))),e.append(n,t,r),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),this.closeLayoutQuestion({restoreFocus:!0}))}),this.layoutsStrip.parentElement.after(e),this.layoutQuestion={element:e,text:t,transferButton:i}}createLayoutQuestionButton(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=e,r.textContent=t,r.addEventListener(`click`,n),r}openLayoutQuestion(e,t){let n=this.layouts.find(e=>e.id===t),r=this.api.translate(`You changed the design of this layout. Transfer the changes to "{layoutName}"?`,{layoutName:this.api.translate(n.name)});this.layoutQuestion.text.textContent=r,this.layoutQuestion.element.setAttribute(`aria-label`,r),this.layoutQuestion.element.hidden=!1,this.pendingLayoutQuestion={blockUUID:e,layoutId:t},A.setLayoutQuestion(e,!0),this.layoutQuestion.transferButton.focus()}closeLayoutQuestion({restoreFocus:e=!1}={}){let t=this.pendingLayoutQuestion;if(t)return this.pendingLayoutQuestion=void 0,this.layoutQuestion.element.hidden=!0,A.setLayoutQuestion(t.blockUUID,!1),e&&this.layoutTiles.find(e=>e.dataset.layoutId===t.layoutId)?.focus(),t}answerLayoutQuestion(e){let t=this.closeLayoutQuestion(),n=x.getBlockUUID(this.getValue());if(!t||t.blockUUID!==n||A.isBusy(n))return;let r=this.planLayoutSwitch(n,t.layoutId);r&&this.applyLayoutSwitch(n,e?r.transferJsonConfig:r.resetJsonConfig,r.memory)}onLayoutTileClick(e){let t=x.getBlockUUID(this.getValue());if(!t||A.isBusy(t))return;let n=this.planLayoutSwitch(t,e);n&&(n.hasUserChanges?this.openLayoutQuestion(t,e):this.applyLayoutSwitch(t,n.resetJsonConfig,n.memory))}planLayoutSwitch(e,t){let n=x.getJsonConfig(this.getValue()),r=this.layouts.find(e=>e.id===t);if(!(!r||!tn(r,n)||I(this.layouts,n)===t))return nn({layouts:this.layouts,jsonConfig:n,targetLayoutId:t,memory:A.getLatestLayoutSettings(e)})}applyLayoutSwitch(e,t,n){this.setValue(x.updateConfigJsonConfig({jsonConfig:t,currentConfig:this.getValue()}));let r=JSON.stringify(this.getValue());A.startLayoutChange(e,r,n),this.api.triggerValueChange(r)}getChatKitEventHandlers(){return{"chatkit.response.start":()=>{this.aiResponseInProgress=!0,A.setAiResponding(x.getBlockUUID(this.getValue()),!0),this.settingsChanges.hold()},"chatkit.response.end":()=>{A.setAiResponding(x.getBlockUUID(this.getValue()),!1),this.settingsChanges.release(),this.aiResponseInProgress&&this.aiDisclaimer?.dispatchEvent(new CustomEvent(`aiGenerationCompleted`)),this.aiResponseInProgress=!1},"chatkit.error":()=>{this.aiResponseInProgress=!1},"chatkit.effect":t=>{let{name:n,data:r}=t.detail;if(console.log(`%conEffect`,`background: yellow; color: black;`,n,r),n===`apply_domain_model`){let t=typeof r.domain_model==`string`?JSON.parse(r.domain_model):r.domain_model;this.applyJsonConfig(t),this.api.sendEvent&&this.api.sendEvent(`widget_updated`,{name:e.name})}}}}applyJsonConfig(e){let t=this.rememberLayoutSettings(e);this.setValue(x.updateConfigJsonConfig({jsonConfig:e,currentConfig:this.getValue()}));let n=JSON.stringify(this.getValue());A.setPendingLayoutSettings(x.getBlockUUID(this.getValue()),n,t),this.api.triggerValueChange(n)}onWidgetAction(e,t){let n=this.getSettingsLayout(),r=e?.payload?.layout;this.settingsInvalidation||n!==this.settingsLayout||n&&r!==void 0&&F(this.layouts,r)?.id!==n||Nn(e,t?.id,{onChange:e=>this.settingsChanges.push(e),onStep:e=>this.stepSettingsControl(e),onColorPick:e=>this.openSettingsColorPicker(e)})}stepSettingsControl({delta:e,min:t,max:n,side:r,...i}){let a=this.settingsChanges.get(i.path),o=Hn(a?a.value:Bn(x.getJsonConfig(this.getValue()),i.path),{valueType:i.valueType,delta:e,side:r,min:t,max:n});o!==void 0&&this.settingsChanges.push({...i,value:o})}openSettingsColorPicker(e){let t=Bn(x.getJsonConfig(this.getValue()),e.path);V.open(x.getBlockUUID(this.getValue()),{path:e.path,value:Qn(t)?t:e.value,onPick:t=>this.settingsChanges.push({...e,value:t})})}applySettingsChanges(e){let t=x.getJsonConfig(this.getValue()),{jsonConfig:n,applied:r}=In(t,e);n!==t&&this.applyJsonConfig(n),zn(r).forEach(({action:e,itemId:t})=>this.chatKitSdk.sendCustomAction(e,t))}resetSettingsControls(e){this.settingsChanges.clear(),V.close(e)}rememberLayoutSettings(e){let t=x.getBlockUUID(this.getValue());if(!(!this.hasLayoutsStrip()||!t))return rn({layouts:this.layouts,previousJsonConfig:x.getJsonConfig(this.getValue()),jsonConfig:e,memory:A.getLatestLayoutSettings(t)})}getDomainModelRevision(){let e=x.getBlockUUID(this.getValue());if(!e)return;let t=x.findWidgetBlock(this.api.getDocumentRootHtmlNode(),e);if(t)return A.getPendingWidgetConfig(e)??x.getJsonConfig(t.getNodeConfig())}getChatkitTheme(e){let t=this.api.getEditorConfig()?.editorThemeVariables;return At(jt(t,e))}openAttachImageLibrary({onSelect:e,onCancel:t,onError:n}){try{window.StripoEditorApi.actionsApi.openImageLibrary(null,e,t)}catch(e){n(e)}}}}},rr=class e{static prepareExternalWidgetMarkup({widgetMarkupString:t,showAmpOnlyForBothMimeTypeView:n,innerHtml:r=!1,updateUniqueSeed:i=!1,parseInertly:a=!1}){let o=i?e.#e(t):void 0,s=o?o(t):t,c=(a?document.createElement(`template`).content.ownerDocument:document).createElement(`tr`);if(c.innerHTML=s,n){let e=c.querySelector(`.es-visible-amp-html-only`);e&&(c.querySelector(`.es-visible-simple-html-only`)?.classList?.add(`ue-widget-html-version`),e?.classList?.add(`ue-widget-amp-html-version`))}return r?c.querySelector(`td`).innerHTML:c.innerHTML}static updateCopiedWidgetSeed(t,n){let r=t.getOuterHTML(),i=e.#e(r);if(!i)return;let a=document.createElement(`tr`);a.innerHTML=r;let o=new Set,s=e=>{e.querySelectorAll(`*`).forEach(e=>{Array.from(e.attributes).forEach(e=>o.add(e.name)),e.tagName===`TEMPLATE`&&s(e.content)})};s(a);let c=e=>{if(e.getType()===`element`)for(let t of o){let r=e.getAttribute(t);if(r!==null){let a=i(r);if(a!==r)if(t===`class`)for(let t of e.getClassList()){let r=i(t);r!==t&&n.modifyHtml(e).removeClass(t).setClass(r)}else if(t===`style`){let t=document.createElement(`div`);t.setAttribute(`style`,a);for(let r of t.style){let i=t.style.getPropertyPriority(r);n.modifyHtml(e).setStyle(r,t.style.getPropertyValue(r)+(i?` !important`:``))}}else n.modifyHtml(e).setAttribute(t,a)}}else if(e.getType()===`text`){let t=e.getTextContent();if(typeof t==`string`){let r=i(t);r!==t&&n.modifyHtml(e).setText(r)}}e.childNodes().forEach(c)};c(t)}static#e(t){try{let n=e.#t(t,`w-pref-`);if(n){let e=crypto.randomUUID().replace(/-/g,``);return t=>t.replaceAll(n,e)}}catch(e){console.error(`Error replacing unique widget seed:`,e)}}static#t(e,t){let n=e.match(RegExp(`${t}[A-Za-z0-9-]+(?=[\\s"'<>]|$)`,`g`));return n?n[0].substring(t.length):null}},J=class e{static async initializeWidgetLocation({editorLocationUrl:t,config:n,widgetConfig:r,api:i}){let{blockUUID:a,widgetId:o,jsonConfig:s}=n,c=Symbol(),l=JSON.stringify(s),u=()=>{if(!A.isLatestWidgetChange(a,c)||A.isBusy(a))return;let e=x.findWidgetBlock(i.getDocumentRootHtmlNode(),a),t=e?.getNodeConfig();if(t?.widgetId===o&&JSON.stringify(t.jsonConfig)===l)return e};A.startWidgetChange(a,c);try{let a=await S.loadEditorLocation(t,r.iconUrl),o=a&&u();if(!o)return;let c=x.updateConfigJsonConfig({currentConfig:n,jsonConfig:{...s,options:{...s.options,center:a}}});await e.applyWidgetModification({updatedNodeConfig:c,widgetConfig:r,documentModifier:i.getDocumentModifier(),node:o,api:i,versionHistoryMessage:`"${i.translate(r.name)}" ${i.translate(`widget has been updated`)}`,isBackgroundChange:!0,isActual:()=>!!u()})}catch(e){console.warn(`Could not initialize widget location:`,e)}finally{A.finishWidgetChange(a,c)}}static async applyWidgetModification({updatedNodeConfig:t,widgetConfig:n,documentModifier:r,node:i,versionHistoryMessage:a,api:o,isBackgroundChange:s=!1,isActual:c=()=>!0}){let l=await e.loadWidgetModification({widgetId:x.getWidgetId(t),jsonConfig:x.getJsonConfig(t),widgetConfig:n,api:o});return c()?(e.writeWidgetModification({documentModifier:r,node:i,loaded:l}).apply(new Qe(a).asHidden(s)),!0):!1}static async loadWidgetModification({widgetId:e,jsonConfig:t,widgetConfig:n,api:r}){let i=await S.loadWidgetTemplate({widgetId:e,jsonConfig:t,api:r});return{innerHtml:rr.prepareExternalWidgetMarkup({widgetMarkupString:i.module,showAmpOnlyForBothMimeTypeView:n.showAmpOnlyForBothMimeTypeView,innerHtml:!0}),jsonConfig:i.config}}static writeWidgetModification({documentModifier:e,node:t,loaded:n}){let r=x.updateConfigJsonConfig({jsonConfig:n.jsonConfig,currentConfig:t.getNodeConfig()});return e.modifyHtml(t).setHiddenElementState(x.getHiddenWidgetState(r)).setNodeConfig(r).setInnerHtml(n.innerHtml)}static async applyWidgetAmpServiceUrlModification({ampServiceUrl:t,widgetConfig:n,documentModifier:r,node:i,versionHistoryMessage:a,api:o}){let s=x.updateConfigAmpServiceUrl({ampServiceUrl:t,currentConfig:i.getNodeConfig()});return await e.applyWidgetModification({updatedNodeConfig:s,widgetConfig:n,documentModifier:r,node:i,versionHistoryMessage:a,api:o})}},Y=Object.freeze({NONE:`none`,MISSING:`missing`,CHOSEN:`chosen`});function ir({hasDataService:e,ampServiceUrl:t,ampFormServices:n}){if(!e)return{state:Y.NONE};if(!t)return{state:Y.MISSING};let r=(n||[]).find(e=>e?.value===t);return{state:Y.CHOSEN,name:r?.label||t}}function ar(e,t){return!!e&&(t||[]).some(t=>t?.value===e)}var or=`settingsColorLayer`,sr=`settingsColor`,cr=`settingsColorClose`,lr=`widgets-ai-panel-control`,ur=class{static buildControl(e){let t=N(e);return class extends Pe{getId(){return`${lr}_${e.widgetId}`}getTemplate(){let t=e.hasDataService?`
                        <div class="container widgets-storage-block" tabindex="-1">
                            <${g.AMP_FORM_SERVICE_PICKER} ${h.AMP_FORM_SERVICE_PICKER.name}="dataService"></${g.AMP_FORM_SERVICE_PICKER}>
                        </div>`:``;return`
                    <div class="ui-editor-widgets-ai-panel-control">
                        <${tr}_${e.widgetId} name="widgetAiPanel"></${tr}_${e.widgetId}>${t}
                        <div class="widgets-settings-color-layer" ${h.DEFAULT.name}="${or}">
                            <${g.LABEL} ${h.LABEL.text}="${this.api.translate(`Color`)}"></${g.LABEL}>
                            <${g.COLOR} ${h.COLOR.name}="${sr}"></${g.COLOR}>
                            <${g.BUTTON} ${h.BUTTON.name}="${cr}" ${h.BUTTON.caption}="${this.api.translate(`Close`)}"></${g.BUTTON}>
                        </div>
                    </div>
                `}onRender(){this.node=void 0,this.unsubscribeSettingsColorPicker?.(),this.unsubscribeSettingsColorPicker=void 0,this.renderSettingsColorPicker(),this.api.onValueChanged(sr,e=>{V.getRequest(this.getBlockUUID())?.onPick(e)}),this.api.onValueChanged(cr,()=>V.close(this.getBlockUUID())),this.api.onValueChanged(`widgetAiPanel`,async t=>{let n=JSON.parse(t),r=this.node,i=x.getBlockUUID(n),a=A.isLayoutChange(i,t),o=a?`layout has been changed`:`widget has been updated`,s=!1,c=Symbol();A.startWidgetChange(i,c,x.getJsonConfig(n));try{s=await J.applyWidgetModification({updatedNodeConfig:n,widgetConfig:e,api:this.api,documentModifier:this.api.getDocumentModifier(),node:r,versionHistoryMessage:`"${this.api.translate(e.name)}" ${this.api.translate(o)}`,isActual:()=>A.isLatestWidgetChange(i,c)})}catch(e){if(!a)throw e;console.error(`Failed to apply widget layout:`,e),r===this.node&&this.api.updateValues({widgetAiPanel:r.getNodeConfig()})}finally{A.finishWidgetChange(i,c),A.settleLayoutSettings(i,t,s),a&&A.finishLayoutChange(i,t)}}),e.hasDataService&&this.api.onValueChanged(`dataService`,async(t,n)=>{if(!t&&n)return;let r=this.node;ar(t,this.api.getEditorConfig()?.ampFormServices)&&M.setStorageBlockOpen(x.getBlockUUID(r.getNodeConfig()),!1),await J.applyWidgetAmpServiceUrlModification({ampServiceUrl:t,widgetConfig:e,api:this.api,documentModifier:this.api.getDocumentModifier(),node:r,versionHistoryMessage:`"${this.api.translate(e.name)}" ${this.api.translate(`widget has been updated`)}`})})}onTemplateNodeUpdated(n){let r=this.getBlockUUID();this.node=n,r!==this.getBlockUUID()&&(this.unsubscribeSettingsColorPicker?.(),this.unsubscribeSettingsColorPicker=V.subscribe(this.getBlockUUID(),()=>this.renderSettingsColorPicker()),this.renderSettingsColorPicker());let i=n.getNodeConfig();if(this.api.updateValues({widgetAiPanel:i,...e.hasDataService?{dataService:x.getAmpServiceUrl(i)}:{}}),P(t)){let e=I(t,x.getJsonConfig(i));A.setAppliedLayout(this.getBlockUUID(),e)}}onDestroy(){this.unsubscribeSettingsColorPicker?.()}getBlockUUID(){return x.getBlockUUID(this.node?.getNodeConfig())}renderSettingsColorPicker(){let e=V.getRequest(this.getBlockUUID());e&&this.api.updateValues({[sr]:e.value}),this.api.setVisibility(or,!!e)}}}},dr=`widgets-layouts-toggle-ui-element`,fr=class extends _{getId(){return dr}getTemplate(){return`<div class="widgets-layouts-toggle-wrapper">
            <button type="button" class="widgets-layouts-toggle">
                <ue-icon src="stripe" class="icon-button"></ue-icon>
            </button>
            <ue-icon src="popup-pointer-light-bottom" class="widgets-header-ear"></ue-icon>
        </div>`}onRender(e){this.button=e.querySelector(`.widgets-layouts-toggle`),this.button.addEventListener(`click`,()=>this.onClick()),this.renderState()}onDestroy(){super.onDestroy(),this.unsubscribe?.()}getValue(){return this.blockUUID}setValue(e){if(e===this.blockUUID)return;this.unsubscribe?.(),this.blockUUID=e;let t=e?[A,M].map(t=>t.subscribe(e,()=>this.renderState())):[];this.unsubscribe=t.length?()=>t.forEach(e=>e()):void 0,this.renderState()}onClick(){if(this.blockUUID){if(!M.isStorageBlockOpen(this.blockUUID)){A.toggleCollapsed(this.blockUUID);return}M.setStorageBlockOpen(this.blockUUID,!1),A.isCollapsed(this.blockUUID)&&A.toggleCollapsed(this.blockUUID)}}renderState(){if(!this.button)return;let e=!A.isCollapsed(this.blockUUID)&&!M.isStorageBlockOpen(this.blockUUID);this.button.setAttribute(`aria-pressed`,`${e}`),this.button.setAttribute(`aria-label`,this.api.translate(`Layouts`)),this.button.title=this.api.translate(e?`Hide layouts`:`Show layouts`)}},pr=`widgets-layouts-toggle`,mr=class{static buildControl(e){return class extends Pe{getId(){return`${pr}_${e.widgetId}`}getTemplate(){return`<${dr} name="layoutsToggle"></${dr}>`}onTemplateNodeUpdated(e){this.api.updateValues({layoutsToggle:x.getBlockUUID(e.getNodeConfig())})}}}},hr=`widgets-panel-menu-ui-element`,gr=`Let me show or hide the content elements of this widget.`,_r=`Let me change the styles of this widget.`,vr=class extends _{getId(){return hr}getTemplate(){return`
            <div class="widgets-panel-menu">
                <button type="button" class="widgets-panel-menu__toggle" aria-haspopup="menu" aria-expanded="false">
                    <ue-icon src="more" class="icon-button"></ue-icon>
                </button>
                <ue-icon src="popup-pointer-light-bottom" class="widgets-header-ear"></ue-icon>
                <div class="widgets-panel-menu__dropdown" hidden>
                    <div class="menu" role="menu">
                        <button type="button" class="menu-item" role="menuitem" data-action="options">
                            <ue-icon src="eye" class="icon-text"></ue-icon>
                            <span class="menu-item-text">${this.api.translate(`Manage Options`)}</span>
                        </button>
                        <button type="button" class="menu-item" role="menuitem" data-action="styles">
                            <ue-icon src="appearance" class="icon-text"></ue-icon>
                            <span class="menu-item-text">${this.api.translate(`Styles`)}</span>
                        </button>
                        <button type="button" class="menu-item widgets-panel-menu__storage" role="menuitem" data-action="storage">
                            <ue-icon src="data" class="icon-text widgets-panel-menu__storage-icon"></ue-icon>
                            <span class="menu-item-text">
                                <span>${this.api.translate(`Data Storage`)}</span>
                                <span class="widgets-panel-menu__storage-name"></span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        `}onRender(e){this.root=e.querySelector(`.widgets-panel-menu`),this.toggle=e.querySelector(`.widgets-panel-menu__toggle`),this.dropdown=e.querySelector(`.widgets-panel-menu__dropdown`),this.items=[...e.querySelectorAll(`[role="menuitem"]`)],this.storageItem=e.querySelector(`[data-action="storage"]`),this.storageName=e.querySelector(`.widgets-panel-menu__storage-name`),this.toggle.setAttribute(`aria-label`,this.api.translate(`More actions`)),this.toggle.title=this.api.translate(`More actions`),this.toggle.addEventListener(`click`,()=>this.isOpen()?this.close():this.open()),this.items.forEach(e=>e.addEventListener(`click`,()=>this.onItemClick(e.dataset.action))),this.dropdown.addEventListener(`keydown`,e=>this.onDropdownKeydown(e)),this.onDocumentPointerDown=e=>!e.composedPath().includes(this.root)&&this.close(),this.onWindowResize=()=>this.close(),this.renderState()}onDestroy(){super.onDestroy(),this.close(),this.unsubscribe?.()}getValue(){return this.value}setValue(e){let t=e?.blockUUID;if(t!==this.value?.blockUUID){this.close(),this.unsubscribe?.();let e=t?[A,M].map(e=>e.subscribe(t,()=>this.renderState())):[];this.unsubscribe=e.length?()=>e.forEach(e=>e()):void 0}this.value=e,this.renderState()}renderState(){if(!this.root)return;let{state:e,name:t}=this.getStorageStatus();this.root.dataset.storageState=e,this.root.dataset.storageOpen=`${M.isStorageBlockOpen(this.value?.blockUUID)}`,this.storageItem.hidden=e===Y.NONE,this.storageName.textContent=e===Y.CHOSEN?t:this.api.translate(`Storage is not chosen`),this.storageName.title=this.storageName.textContent;let n=A.isAiResponding(this.value?.blockUUID);this.items.filter(e=>e.dataset.action!==`storage`).forEach(e=>e.disabled=n)}getStorageStatus(){return ir({hasDataService:this.value?.hasDataService,ampServiceUrl:this.value?.ampServiceUrl,ampFormServices:this.api.getEditorConfig()?.ampFormServices})}isOpen(){return!this.dropdown.hidden}open(){if(!this.value?.blockUUID)return;this.renderState();let e=this.toggle.getBoundingClientRect();this.dropdown.style.top=`${e.bottom}px`,this.dropdown.style.right=`${document.documentElement.clientWidth-e.right}px`,this.dropdown.hidden=!1,this.toggle.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,this.onDocumentPointerDown,!0),window.addEventListener(`resize`,this.onWindowResize),this.items.find(e=>!e.hidden&&!e.disabled)?.focus()}close({restoreFocus:e=!1}={}){!this.dropdown||!this.isOpen()||(this.dropdown.hidden=!0,this.toggle.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,this.onDocumentPointerDown,!0),window.removeEventListener(`resize`,this.onWindowResize),e&&this.toggle.focus())}onItemClick(e){let t=this.value?.blockUUID;if(this.close(),t)switch(e){case`options`:M.sendPrompt(t,this.api.translate(gr));break;case`styles`:M.sendPrompt(t,this.api.translate(_r));break;case`storage`:M.setStorageBlockOpen(t,!0);break}}onDropdownKeydown(e){if(e.key===`Escape`){e.stopPropagation(),this.close({restoreFocus:!0});return}if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;e.preventDefault();let t=this.items.filter(e=>!e.hidden&&!e.disabled);t[(t.indexOf(this.root.getRootNode().activeElement)+(e.key===`ArrowDown`?1:-1)+t.length)%t.length]?.focus()}},yr=`widgets-panel-menu`,br=class{static buildControl(e){return class extends Pe{getId(){return`${yr}_${e.widgetId}`}getTemplate(){return`<${hr} name="widgetMenu"></${hr}>`}onTemplateNodeUpdated(t){let n=t.getNodeConfig();this.api.updateValues({widgetMenu:{blockUUID:x.getBlockUUID(n),hasDataService:!!e.hasDataService,ampServiceUrl:x.getAmpServiceUrl(n)}})}}}},xr=class{static buildWidgetsSettingsPanel(e){return class extends ze{registerBlockControls(t){e.forEach(e=>{let n=[{id:`${lr}_${e.widgetId}`,withFullHeight:!0}];t[e.widgetId]=[new Be(`widgetsAi`,n).withLabel(`Stripo AI`)]})}registerBlockHeaderControls(t){e.forEach(e=>{t[e.widgetId]=[...P(N(e))?[`${pr}_${e.widgetId}`]:[],`${yr}_${e.widgetId}`]})}}}},Sr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
  <path d="M7,2 L4,2 C2.8954305,2 2,2.8954305 2,4 L2,7 C2,8.1045695 2.8954305,9 4,9 L7,9 C8.1045695,9 9,8.1045695 9,7 L9,4 C9,2.8954305 8.1045695,2 7,2 Z M4,4 L7,4 L7,7 L4,7 L4,4 Z M7,11 C8.1045695,11 9,11.8954305 9,13 L9,16 C9,17.1045695 8.1045695,18 7,18 L4,18 C2.8954305,18 2,17.1045695 2,16 L2,13 C2,11.8954305 2.8954305,11 4,11 Z M13,11 L16,11 C17.1045695,11 18,11.8954305 18,13 L18,16 C18,17.1045695 17.1045695,18 16,18 L13,18 C11.8954305,18 11,17.1045695 11,16 L11,13 C11,11.8954305 11.8954305,11 13,11 Z M4,13 L4,16 L7,16 L7,13 L4,13 Z M16,13 L13,13 L13,16 L16,16 L16,13 Z M13.0857864,1.96446609 C13.866835,1.18341751 15.133165,1.18341751 15.9142136,1.96446609 L18.0355339,4.08578644 C18.8165825,4.86683502 18.8165825,6.13316498 18.0355339,6.91421356 L15.9142136,9.03553391 C15.133165,9.81658249 13.866835,9.81658249 13.0857864,9.03553391 L10.9644661,6.91421356 C10.1834175,6.13316498 10.1834175,4.86683502 10.9644661,4.08578644 Z M14.5,3.37867966 L12.3786797,5.5 L14.5,7.62132034 L16.6213203,5.5 L14.5,3.37867966 Z"/>
</svg>
`,Cr=class extends Ze{registerIconsSvg(e){e.widgetsPanelIcon=Sr}},wr={Widgets:`Widgety`,"AI Assistant":`AI asistent`,"Describe what you want to modify...":`Popište, co chcete upravit...`,"Attach Image":`Připojit obrázek`,"widget has been updated":`widget byl aktualizován`,"Search by name":`Hledat podle názvu`,"No widgets found":`Nebyly nalezeny žádné widgety`,"Utility / Content":`Nástroje / Obsah`,Forms:`Formuláře`,Gamification:`Gamifikace`,eCommerce:`E-commerce`,"Personalized Images":`Personalizované obrázky`,Layouts:`Rozvržení`,"Show layouts":`Zobrazit rozvržení`,"Hide layouts":`Skrýt rozvržení`,"layout has been changed":`rozvržení bylo změněno`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Změnili jste vzhled tohoto rozvržení. Přenést změny do „{layoutName}“?`,Transfer:`Přenést`,"Do not transfer":`Nepřenášet`,Cancel:`Zrušit`,Color:`Barva`,Close:`Zavřít`,"More actions":`Další akce`,"Manage Options":`Spravovat možnosti`,Styles:`Styly`,"Data Storage":`Úložiště dat`,"Storage is not chosen":`Úložiště není vybráno`,"Let me show or hide the content elements of this widget.":`Umožni mi zobrazit nebo skrýt obsahové prvky tohoto widgetu.`,"Let me change the styles of this widget.":`Umožni mi změnit styly tohoto widgetu.`},Tr={Widgets:`Widgets`,"AI Assistant":`KI-Assistent`,"Describe what you want to modify...":`Beschreiben Sie, was Sie ändern möchten...`,"Attach Image":`Bild anhängen`,"widget has been updated":`widget wurde aktualisiert`,"Search by name":`Nach Namen suchen`,"No widgets found":`Keine Widgets gefunden`,"Utility / Content":`Utility / Inhalt`,Forms:`Formulare`,Gamification:`Gamification`,eCommerce:`E-Commerce`,"Personalized Images":`Personalisierte Bilder`,Layouts:`Layouts`,"Show layouts":`Layouts anzeigen`,"Hide layouts":`Layouts ausblenden`,"layout has been changed":`Layout wurde geändert`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Sie haben das Design dieses Layouts geändert. Änderungen auf „{layoutName}“ übertragen?`,Transfer:`Übertragen`,"Do not transfer":`Nicht übertragen`,Cancel:`Abbrechen`,Color:`Farbe`,Close:`Schließen`,"More actions":`Weitere Aktionen`,"Manage Options":`Optionen verwalten`,Styles:`Stile`,"Data Storage":`Datenspeicher`,"Storage is not chosen":`Kein Speicher ausgewählt`,"Let me show or hide the content elements of this widget.":`Lass mich die Inhaltselemente dieses Widgets ein- oder ausblenden.`,"Let me change the styles of this widget.":`Lass mich die Stile dieses Widgets ändern.`},Er={Widgets:`Widgets`,"AI Assistant":`AI Assistant`,"Describe what you want to modify...":`Describe what you want to modify...`,"Attach Image":`Attach Image`,"widget has been updated":`widget has been updated`,"Search by name":`Search by name`,"No widgets found":`No widgets found`,"Utility / Content":`Utility / Content`,Forms:`Forms`,Gamification:`Gamification`,eCommerce:`eCommerce`,"Personalized Images":`Personalized Images`,Layouts:`Layouts`,"Show layouts":`Show layouts`,"Hide layouts":`Hide layouts`,"layout has been changed":`layout has been changed`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`You changed the design of this layout. Transfer the changes to "{layoutName}"?`,Transfer:`Transfer`,"Do not transfer":`Do not transfer`,Cancel:`Cancel`,Color:`Color`,Close:`Close`,"More actions":`More actions`,"Manage Options":`Manage Options`,Styles:`Styles`,"Data Storage":`Data Storage`,"Storage is not chosen":`Storage is not chosen`,"Let me show or hide the content elements of this widget.":`Let me show or hide the content elements of this widget.`,"Let me change the styles of this widget.":`Let me change the styles of this widget.`},Dr={Widgets:`Widgets`,"AI Assistant":`Asistente de IA`,"Describe what you want to modify...":`Describe lo que quieres modificar...`,"Attach Image":`Adjuntar imagen`,"widget has been updated":`el widget ha sido actualizado`,"Search by name":`Buscar por nombre`,"No widgets found":`No se encontraron widgets`,"Utility / Content":`Utilidad / Contenido`,Forms:`Formularios`,Gamification:`Gamificación`,eCommerce:`Comercio electrónico`,"Personalized Images":`Imágenes personalizadas`,Layouts:`Diseños`,"Show layouts":`Mostrar diseños`,"Hide layouts":`Ocultar diseños`,"layout has been changed":`se ha cambiado el diseño`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Has cambiado el estilo de este diseño. ¿Transferir los cambios a «{layoutName}»?`,Transfer:`Transferir`,"Do not transfer":`No transferir`,Cancel:`Cancelar`,Color:`Color`,Close:`Cerrar`,"More actions":`Más acciones`,"Manage Options":`Gestionar opciones`,Styles:`Estilos`,"Data Storage":`Almacenamiento de datos`,"Storage is not chosen":`No se ha elegido ningún almacenamiento`,"Let me show or hide the content elements of this widget.":`Permíteme mostrar u ocultar los elementos de contenido de este widget.`,"Let me change the styles of this widget.":`Permíteme cambiar los estilos de este widget.`},Or={Widgets:`Widgets`,"AI Assistant":`Assistant IA`,"Describe what you want to modify...":`Décrivez ce que vous souhaitez modifier...`,"Attach Image":`Joindre une image`,"widget has been updated":`le widget a été mis à jour`,"Search by name":`Rechercher par nom`,"No widgets found":`Aucun widget trouvé`,"Utility / Content":`Utilitaires / Contenu`,Forms:`Formulaires`,Gamification:`Gamification`,eCommerce:`E-commerce`,"Personalized Images":`Images personnalisées`,Layouts:`Mises en page`,"Show layouts":`Afficher les mises en page`,"Hide layouts":`Masquer les mises en page`,"layout has been changed":`la mise en page a été modifiée`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Vous avez modifié le style de cette mise en page. Transférer les modifications vers « {layoutName} » ?`,Transfer:`Transférer`,"Do not transfer":`Ne pas transférer`,Cancel:`Annuler`,Color:`Couleur`,Close:`Fermer`,"More actions":`Plus d'actions`,"Manage Options":`Gérer les options`,Styles:`Styles`,"Data Storage":`Stockage des données`,"Storage is not chosen":`Aucun stockage choisi`,"Let me show or hide the content elements of this widget.":`Permets-moi d'afficher ou de masquer les éléments de contenu de ce widget.`,"Let me change the styles of this widget.":`Permets-moi de modifier les styles de ce widget.`},kr={Widgets:`Widget`,"AI Assistant":`Assistente IA`,"Describe what you want to modify...":`Descrivi cosa vuoi modificare...`,"Attach Image":`Allega immagine`,"widget has been updated":`il widget è stato aggiornato`,"Search by name":`Cerca per nome`,"No widgets found":`Nessun widget trovato`,"Utility / Content":`Utilità / Contenuto`,Forms:`Moduli`,Gamification:`Gamification`,eCommerce:`E-commerce`,"Personalized Images":`Immagini personalizzate`,Layouts:`Layout`,"Show layouts":`Mostra layout`,"Hide layouts":`Nascondi layout`,"layout has been changed":`il layout è stato modificato`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Hai modificato lo stile di questo layout. Trasferire le modifiche a «{layoutName}»?`,Transfer:`Trasferisci`,"Do not transfer":`Non trasferire`,Cancel:`Annulla`,Color:`Colore`,Close:`Chiudi`,"More actions":`Altre azioni`,"Manage Options":`Gestisci opzioni`,Styles:`Stili`,"Data Storage":`Archiviazione dati`,"Storage is not chosen":`Nessuna archiviazione scelta`,"Let me show or hide the content elements of this widget.":`Permettimi di mostrare o nascondere gli elementi di contenuto di questo widget.`,"Let me change the styles of this widget.":`Permettimi di modificare gli stili di questo widget.`},Ar={Widgets:`Widgets`,"AI Assistant":`Assistente de IA`,"Describe what you want to modify...":`Descreva o que você deseja modificar...`,"Attach Image":`Anexar imagem`,"widget has been updated":`o widget foi atualizado`,"Search by name":`Pesquisar por nome`,"No widgets found":`Nenhum widget encontrado`,"Utility / Content":`Utilitários / Conteúdo`,Forms:`Formulários`,Gamification:`Gamificação`,eCommerce:`E-commerce`,"Personalized Images":`Imagens personalizadas`,Layouts:`Layouts`,"Show layouts":`Mostrar layouts`,"Hide layouts":`Ocultar layouts`,"layout has been changed":`o layout foi alterado`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Você alterou o estilo deste layout. Transferir as alterações para "{layoutName}"?`,Transfer:`Transferir`,"Do not transfer":`Não transferir`,Cancel:`Cancelar`,Color:`Cor`,Close:`Fechar`,"More actions":`Mais ações`,"Manage Options":`Gerenciar opções`,Styles:`Estilos`,"Data Storage":`Armazenamento de dados`,"Storage is not chosen":`Nenhum armazenamento escolhido`,"Let me show or hide the content elements of this widget.":`Deixe-me mostrar ou ocultar os elementos de conteúdo deste widget.`,"Let me change the styles of this widget.":`Deixe-me alterar os estilos deste widget.`},jr={Widgets:`Виджеты`,"AI Assistant":`ИИ-помощник`,"Describe what you want to modify...":`Опишите, что вы хотите изменить...`,"Attach Image":`Прикрепить изображение`,"widget has been updated":`виджет был обновлен`,"Search by name":`Поиск по имени`,"No widgets found":`Виджеты не найдены`,"Utility / Content":`Утилиты / Контент`,Forms:`Формы`,Gamification:`Геймификация`,eCommerce:`Электронная коммерция`,"Personalized Images":`Персонализированные изображения`,Layouts:`Макеты`,"Show layouts":`Показать макеты`,"Hide layouts":`Скрыть макеты`,"layout has been changed":`макет был изменён`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Вы меняли оформление этого макета. Перенести изменения на «{layoutName}»?`,Transfer:`Перенести`,"Do not transfer":`Не переносить`,Cancel:`Отмена`,Color:`Цвет`,Close:`Закрыть`,"More actions":`Больше действий`,"Manage Options":`Управлять опциями`,Styles:`Стили`,"Data Storage":`Хранилище данных`,"Storage is not chosen":`Хранилище не выбрано`,"Let me show or hide the content elements of this widget.":`Дай мне возможность показать или скрыть элементы контента этого виджета.`,"Let me change the styles of this widget.":`Дай мне возможность изменить стили этого виджета.`},Mr={Widgets:`Widget'lar`,"AI Assistant":`Yapay Zekâ Asistanı`,"Describe what you want to modify...":`Neyi değiştirmek istediğinizi açıklayın...`,"Attach Image":`Görsel ekle`,"widget has been updated":`widget güncellendi`,"Search by name":`Ada göre ara`,"No widgets found":`Widget bulunamadı`,"Utility / Content":`Yardımcı / İçerik`,Forms:`Formlar`,Gamification:`Oyunlaştırma`,eCommerce:`E-ticaret`,"Personalized Images":`Kişiselleştirilmiş görseller`,Layouts:`Düzenler`,"Show layouts":`Düzenleri göster`,"Hide layouts":`Düzenleri gizle`,"layout has been changed":`düzen değiştirildi`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Bu düzenin tasarımını değiştirdiniz. Değişiklikler "{layoutName}" düzenine aktarılsın mı?`,Transfer:`Aktar`,"Do not transfer":`Aktarma`,Cancel:`İptal`,Color:`Renk`,Close:`Kapat`,"More actions":`Diğer işlemler`,"Manage Options":`Seçenekleri yönet`,Styles:`Stiller`,"Data Storage":`Veri depolama`,"Storage is not chosen":`Depolama seçilmedi`,"Let me show or hide the content elements of this widget.":`Bu widget'ın içerik öğelerini göstermeme veya gizlememe izin ver.`,"Let me change the styles of this widget.":`Bu widget'ın stillerini değiştirmeme izin ver.`},Nr={Widgets:`Віджети`,"AI Assistant":`ШІ асистент`,"Describe what you want to modify...":`Опишіть, що ви хочете змінити...`,"Attach Image":`Прикріпити зображення`,"widget has been updated":`віджет було оновлено`,"Search by name":`Пошук за назвою`,"No widgets found":`Віджетів не знайдено`,"Utility / Content":`Утиліти / Контент`,Forms:`Форми`,Gamification:`Гейміфікація`,eCommerce:`Електронна комерція`,"Personalized Images":`Персоналізовані зображення`,Layouts:`Макети`,"Show layouts":`Показати макети`,"Hide layouts":`Сховати макети`,"layout has been changed":`макет було змінено`,'You changed the design of this layout. Transfer the changes to "{layoutName}"?':`Ви змінювали оформлення цього макета. Перенести зміни на «{layoutName}»?`,Transfer:`Перенести`,"Do not transfer":`Не переносити`,Cancel:`Скасувати`,Color:`Колір`,Close:`Закрити`,"More actions":`Більше дій`,"Manage Options":`Керувати опціями`,Styles:`Стилі`,"Data Storage":`Сховище даних`,"Storage is not chosen":`Сховище не обрано`,"Let me show or hide the content elements of this widget.":`Дай мені змогу показати чи сховати елементи вмісту цього віджета.`,"Let me change the styles of this widget.":`Дай мені змогу змінити стилі цього віджета.`},Pr=class{static buildLocalization(e){let t=new Map([[`cs`,wr],[`de`,Tr],[`en`,Er],[`es`,Dr],[`fr`,Or],[`it`,kr],[`pt-br`,Ar],[`ru`,jr],[`tr`,Mr],[`uk`,Nr]]),n=new Map;for(let{translations:r}of e)for(let[e,i]of Object.entries(r||{})){if(!i||typeof i!=`object`)continue;n.has(e)||n.set(e,Object.entries(t.get(e)||{}));let r=n.get(e);for(let e of Object.entries(i))r.push(e)}for(let[e,r]of n)t.set(e,Object.fromEntries(r));return Object.fromEntries(t)}},X=`widgets-hovered-icon`,Fr=`hint-reveal`,Ir=`default-src`,Lr=`hover-src`,Z=`widgets-hovered-icon--hover-ready`,Rr=`widgets-hovered-icon--hint`,zr=12;function Br(e,t,n){let r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=n?e.offsetWidth:e.offsetHeight,o=n?r.width:r.height;if(!a||!o)return;let s=o/a,c=n?e.scrollLeft:e.scrollTop,l=n?e.clientWidth:e.clientHeight,u=n?(i.left-r.left)/s-e.clientLeft:(i.top-r.top)/s-e.clientTop,d=c+u-zr,f=c+u+(n?i.width:i.height)/s+zr,p=c;d<c?p=d:f>c+l&&(p=Math.min(d,f-l)),n?e.scrollLeft=p:e.scrollTop=p}var Vr=class e extends _{static#e=new WeakSet;getId(){return X}getTemplate(){return`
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
        `}onRender(t){this.container=t.querySelector(`.widgets-hovered-icon`),this.defaultImage=t.querySelector(`.widgets-hovered-icon__image--default`),this.hoverImage=t.querySelector(`.widgets-hovered-icon__image--hover`),e.#n(t.getRootNode()),this.renderState()}getValue(){return{defaultSrc:this.defaultSrc,hoverSrc:this.hoverSrc}}setValue(e){this.renderState()}onAttributeUpdated(e,t){if(e===Ir){let e=this.defaultSrc;this.defaultSrc=typeof t==`string`?t:``,(!this.hoverSrc||this.hoverSrc===e)&&(this.hoverSrc=this.defaultSrc),this.renderState()}if(e===`hint-reveal`){let e=this.hintToken;this.hintToken=t||0,this.renderState(),this.hintToken&&this.hintToken!==e&&requestAnimationFrame(()=>this.#t())}if(e===Lr){let e=this.hoverSrc;this.hoverSrc=typeof t==`string`&&t?t:this.defaultSrc,this.hoverSrc!==e&&(this.#i(this.hoverImage,``),this.container?.classList.remove(Z)),this.renderState()}}renderState(){if(!this.defaultImage||!this.hoverImage)return;this.container.classList.toggle(Rr,!!this.hintToken);let e=this.defaultSrc||``,t=this.hoverSrc||e;this.#i(this.defaultImage,e),t?this.container.dataset.hoverSrc=t:delete this.container.dataset.hoverSrc,this.hoverImage.getAttribute(`src`)&&this.hoverImage.getAttribute(`src`)!==t&&(this.#i(this.hoverImage,``),this.container.classList.remove(Z))}#t(){let e=this.container?.closest(`.widgets-panel-item`);if(!this.hintToken||!e?.isConnected)return;let t=e.closest(`.widgets-category-row`),n=e.closest(`.ue-scrollable`);t&&Br(t,e,!0),n&&Br(n,e,!1),e.getBoundingClientRect().width&&this.reportedHintToken!==this.hintToken&&(this.reportedHintToken=this.hintToken,this.api.sendEvent(`widgets_hint_shown`,{target:`widget_card`}))}static#n(t){!t||e.#e.has(t)||(e.#e.add(t),t.addEventListener(`pointerover`,t=>e.#r(t.target)),t.addEventListener(`focusin`,t=>e.#r(t.target)))}static#r(e){let t=e?.closest?.(`.widgets-hovered-icon`),n=t?.dataset.hoverSrc,r=t?.querySelector?.(`.widgets-hovered-icon__image--hover`);!t||!r||!n||(r.getAttribute(`src`)!==n&&(t.classList.remove(Z),r.addEventListener(`load`,()=>t.classList.add(Z),{once:!0}),r.setAttribute(`src`,n)),r.complete&&r.getAttribute(`src`)&&t.classList.add(Z))}#i(e,t){if(!t){e.hasAttribute(`src`)&&e.removeAttribute(`src`);return}e.getAttribute(`src`)!==t&&e.setAttribute(`src`,t)}},Q=`widgets-nav-header`,Hr=`back`,$=`categoryBackHeader`,Ur=`scroll-reset`,Wr=`label`,Gr=`direction`,Kr=class extends _{getId(){return Q}getTemplate(){return`<div class="widgets-nav-header widgets-nav-header--empty"></div>`}onRender(e){this.root=e.querySelector(`.widgets-nav-header`),e.closest(`.widgets-category-section`)||(this.direction=Hr),this.root.addEventListener(`click`,()=>this.#t()),this.renderState()}getValue(){return this.clickCount||0}setValue(e){typeof e==`number`&&(this.clickCount=e),this.renderState()}onAttributeUpdated(e,t){e===Wr&&(this.label=typeof t==`string`?t:``,this.renderState()),e===Gr&&(this.direction=t,this.renderState()),e===`scroll-reset`&&this.#n()}renderState(){if(!this.root)return;let e=this.direction===`back`||!this.root.closest(`.widgets-category-section`);this.root.classList.toggle(`widgets-nav-header--back`,e),this.root.classList.toggle(`widgets-nav-header--empty`,!this.label),this.root.innerHTML=this.label?this.#e(e):``,this.label&&(this.root.querySelector(`.widgets-nav-header__label`).textContent=this.label)}#e(e){return`
            <button type="button" class="widgets-nav-header__button">
                ${e?`<svg class="widgets-nav-header__arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.3 5.3a1 1 0 01.07 1.31l-.08.1L6.98 9h8a1 1 0 01.12 2H7.04l2.25 2.22a1 1 0 01-1.31 1.5l-.1-.07L4.6 11.4a2 2 0 01-.13-2.7l.13-.14 3.29-3.28a1 1 0 011.41 0z"></path>
            </svg>`:`<svg class="widgets-nav-header__arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M8.94 13.36a1.5 1.5 0 002 .1l.12-.1 3.65-3.65a1 1 0 00-1.32-1.5l-.1.08L10 11.6l-3.3-3.3a1 1 0 00-1.31-.08l-.1.08a1 1 0 00-.08 1.32l.08.1 3.65 3.65z"></path>
            </svg>`}
                <span class="widgets-nav-header__label"></span>
            </button>
        `}#t(){this.label&&(this.clickCount=(this.clickCount||0)+1,this.api.triggerValueChange(this.clickCount))}#n(){let e=this.root?.closest(`.widgets-panel`);if(!e)return;let t=e.querySelector(`.ue-scrollable`);t&&(t.scrollTop=0),e.querySelectorAll(`.widgets-category-row`).forEach(e=>e.scrollLeft=0)}},qr=`UTILITY_CONTENT`,Jr=[{id:qr,label:`Utility / Content`},{id:`FORMS`,label:`Forms`},{id:`GAMIFICATION`,label:`Gamification`},{id:`ECOMMERCE`,label:`eCommerce`},{id:`PERSONALIZED_IMAGES`,label:`Personalized Images`}],Yr=new Set(Jr.map(e=>e.id));function Xr(e){return Yr.has(e.category)?e.category:qr}function Zr(e){return e.length?e.every(e=>!e.category)?[{id:null,label:null,widgets:[...e]}]:Jr.map(t=>({...t,widgets:e.filter(e=>Xr(e)===t.id)})).filter(e=>e.widgets.length):[]}function Qr(e){return typeof e==`string`?e.trim().replace(/\s+/g,` `).toLocaleLowerCase():``}function $r(e,t){let n=Object.values(e.translations||{}).map(t=>t?.[e.name]);return[e.name,t?.(e.name),...n]}function ei(e,t,n){let r=Qr(t);return r&&e.find(e=>$r(e,n).some(e=>Qr(e)===r))||null}var ti=3,ni=`hintHighlighted`;function ri(e){let t=e.id?`widgets-category-row`:`widgets-category-row widgets-category-row--full`;return`
        <div class="widgets-category-section">
            <${Q} name="${e.headerName}"></${Q}>

            <${g.REPEATABLE} name="${e.widgetsName}" class="${t}">
                <div class="widgets-panel-item">
                    <${g.DRAGGABLE_BLOCK} name="widgetDraggableBlock">
                        <${X} name="widgetIcon" class="widget-icon"></${X}>
                    </${g.DRAGGABLE_BLOCK}>

                    <div class="info-wrapper">
                        <div class="hint-container">
                            <${g.LABEL} name="widgetName"></${g.LABEL}>
                        </div>
                    </div>
                </div>
            </${g.REPEATABLE}>
        </div>
    `}var ii=class{static buildWidgetsPanel(e,t={getFromDeeplink:()=>!1}){let n=e.filter(e=>!e.hiddenInPanel),r=Zr(n).map((e,t)=>({...e,headerName:`category${t}Header`,widgetsName:`category${t}Widgets`}));return class extends Le{#e=!1;#t=0;#n=null;#r=0;isEnabled(){return!0}getId(){return`widgets-panel`}getIcon(){return`widgetsPanelIcon`}getTabIndex(){return 1}getName(){return this.api.translate(`Widgets`)}getTemplate(){return`
                    <div class="widgets-panel">
                        <div class="widgets-panel-filter-container">
                            <${g.TEXT} name="searchFilter"></${g.TEXT}>
                        </div>

                        <div class="widgets-panel-separator"></div>

                        <div class="widgets-panel-content">
                            <${g.SCROLLABLE}>
                                <${Q} name="${$}"></${Q}>

                                <div class="module-list-empty" name="emptyWidgetsContainer">${this.api.translate(`No widgets found`)}</div>

                                ${r.map(ri).join(``)}
                            </${g.SCROLLABLE}>
                        </div>
                    </div>
                `}onRender(){if(this.widgetsDragDisabled=!this.#l(this.api.getUserPermissions()),this.api.onUserPermissionsUpdated(e=>{this.widgetsDragDisabled=!this.#l(e),this.#s()}),this.api.onValueChanged(`searchFilter`,e=>{this.searchFilter=e,e?.trim()&&(this.#n=null),this.#s()}),this.api.setUIEAttribute(`searchFilter`,`placeholder`,this.api.translate(`Search by name`)),this.api.setUIEAttribute($,`direction`,Hr),this.api.onValueChanged($,()=>this.#o(null)),r.filter(e=>e.id).forEach(e=>{this.api.onValueChanged(e.headerName,()=>this.#o(e.id))}),this.#e){this.#a();return}this.#e=!0,this.#a({widgetsLimit:ti,resetInput:!1}),requestAnimationFrame(()=>setTimeout(()=>this.#s()))}setHintWidget(e){let t=ei(n,e,e=>this.api.translate(e));return this.#n=t?.widgetId||null,this.#i(),this.#n}setAnalyticsContext(e){t.getFromDeeplink=e||(()=>!1)}clearHintWidget(){this.#n=null,this.#e&&this.#s()}#i(){this.#n&&this.#r++,this.#e&&this.#s()}#a({widgetsLimit:e,resetInput:t=!0}={}){let n=t&&!!this.searchFilter;this.activeCategoryId=null,this.searchFilter=``,n&&this.api.updateValues({searchFilter:``}),this.api.setUIEAttribute($,Ur,++this.#t),this.#n&&this.#r++,this.#s({widgetsLimit:e})}#o(e){this.activeCategoryId=e,this.#s()}#s({widgetsLimit:e}={}){let t=this.activeCategoryId?r.find(e=>e.id===this.activeCategoryId):null,n=r.map(e=>!t||e===t?this.#u(e.widgets,this.searchFilter):[]),i=e?n.map(t=>t.slice(0,e)):n;this.api.updateValues(r.reduce((e,t,n)=>(e[t.widgetsName]=i[n].map(e=>({widgetName:this.api.translate(e.name)})),e),{})),r.forEach((e,t)=>{this.#c(e.widgetsName,i[t])}),r.forEach((e,r)=>{let i=!!e.id&&!t&&!!n[r].length;this.api.setUIEAttribute(e.headerName,`label`,i?this.api.translate(e.label):``)}),this.api.setUIEAttribute($,`label`,t?this.api.translate(t.label):``),this.api.setVisibility(`emptyWidgetsContainer`,n.every(e=>!e.length))}#c(e,t){for(let n=0;n<t.length;n++){let r=!!this.#n&&t[n].widgetId===this.#n;this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock`,h.DRAGGABLE_BLOCK.blockId,t[n].widgetId),this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock`,h.DEFAULT.disabled,this.widgetsDragDisabled),this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock`,ni,r),this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock.widgetIcon`,`default-src`,t[n].iconUrl),this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock.widgetIcon`,`hover-src`,t[n].hoverIconUrl||t[n].iconUrl),this.api.setUIEAttribute(`${e}[${n}].widgetDraggableBlock.widgetIcon`,Fr,r?this.#r:0)}}#l(e){return e?.content?.write===!0&&e?.content?.textOnly!==!0}#u(e,t){return t?e.filter(e=>this.api.translate(e.name)?.toLowerCase().trim().includes(t.toLowerCase().trim())):e}}}},ai=1,oi=/^[a-z][a-z0-9_]*$/,si=new Set([`text`,`html`,`number`,`integer`,`image`,`url`]),ci=`list`,li=`widget`;function ui(e,t){let n=e=>t()?.translate?.(e)??e,r=pi(e?.dataFields,n);if(!r.length)return;let i=N(e);return{version:ai,widgetKey:_i(e.name),widgetName:n(e.name),fields:r,resolveLayoutId:e=>I(i,e),read:(e,t)=>_n(e,t),write:(t,n)=>di(t,n,e.initialJsonConfig,r),loadMarkup:n=>J.loadWidgetModification({widgetId:e.widgetId,jsonConfig:n,widgetConfig:e,api:t()}),writeMarkup:(e,t,n)=>{J.writeWidgetModification({documentModifier:n,node:e,loaded:t})}}}function di(e,t,n,r=[]){let i=structuredClone(e??{});return(t?.values??[]).forEach(({path:e,value:t})=>W(i,e,t)),(t?.lists??[]).forEach(({path:e,max:t,items:a})=>{let o=[i,n].map(t=>_n(t,e)).find(e=>Array.isArray(e)&&e.length)??[],s=(r.find(t=>t.type===ci&&t.path===e)?.itemFields??[]).map(e=>e.path).filter(Boolean);W(i,e,a.slice(0,t).map((e,t)=>fi(o[t]??o[0],e,s)))}),i}function fi(e,t,n){if(Object.hasOwn(t,``))return t[``];let r=vi(e)?structuredClone(e):{};return n.forEach(e=>W(r,e,``)),Object.keys(t).forEach(e=>W(r,e,t[e])),r}function pi(e,t){if(!Array.isArray(e))return[];let n=new Set;return e.map(e=>e?.type===ci?hi(e,t):mi(e,t,!0)).filter(e=>!e||n.has(e.key)?!1:(n.add(e.key),!0))}function mi(e,t,n){let r=U(e?.path);if(!(!vi(e)||!oi.test(e.key)||!si.has(e.type)||typeof e.label!=`string`||!r||n&&!r.length))return{key:e.key,path:e.path,label:t(e.label),type:e.type,...gi(e.layouts)}}function hi(e,t){if(!oi.test(e.key)||typeof e.label!=`string`||!U(e.path)?.length||!Number.isInteger(e.max)||e.max<1||!Array.isArray(e.itemFields))return;let n=new Set,r=e.itemFields.map(e=>mi(e,t,!1)).filter(e=>e&&!n.has(e.key)&&n.add(e.key)).map(({key:e,path:t,label:n,type:r})=>({key:e,path:t,label:n,type:r}));if(r.length)return{key:e.key,path:e.path,label:t(e.label),type:ci,...Number.isInteger(e.min)&&e.min>0?{min:e.min}:{},max:e.max,...gi(e.layouts),itemFields:r}}function gi(e){let t=Array.isArray(e)?e.filter(e=>typeof e==`string`&&e):[];return t.length?{layouts:t}:{}}function _i(e){let t=String(e??``).toLowerCase().replace(/[^a-z0-9]+/g,`_`).replace(/^_+|_+$/g,``);return/^[a-z]/.test(t)?t:li}function vi(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}var yi=class{static buildBlock(e,t={getFromDeeplink:()=>!1}){return class extends r{getId(){return e.widgetId}getIcon(){return`widgetsPanelIcon`}getName(){return this.api.translate(e.name)}getDescription(){return e.description?this.api.translate(e.description):``}getTemplate(){return rr.prepareExternalWidgetMarkup({widgetMarkupString:e.initialTemplate,showAmpOnlyForBothMimeTypeView:e.showAmpOnlyForBothMimeTypeView,parseInertly:!0,updateUniqueSeed:!0})}getBlockCompositionType(){return e.type}onCreated(n){let r=n.getNodeConfig(),{editor_location_url:i,...a}=e.initialJsonConfig??{},o=x.buildConfig({widgetId:e.widgetId,initialJsonConfig:a,currentConfig:r});A.copyLayoutSettings(x.getBlockUUID(r),o.blockUUID);let s=this.api.getDocumentModifier();s.modifyHtml(n).setNodeConfig(o),r?.blockUUID&&rr.updateCopiedWidgetSeed(n,s),i&&!r?.jsonConfig&&!o.jsonConfig.options?.center&&!o.jsonConfig.options?.locations?.length&&J.initializeWidgetLocation({editorLocationUrl:i,config:o,widgetConfig:e,api:this.api}),this.api.sendEvent&&this.api.sendEvent(`widget_created`,{name:e.name,fromDeeplink:t.getFromDeeplink()})}allowInnerBlocksSelection(){return e.allowInnerBlocksSelection}allowInnerBlocksDND(){return!1}shouldDisplayInBlocksPanel(){return!1}canBeSavedAsModule(){return!0}getDataBinding(){return this.dataBinding===void 0&&(this.dataBinding=ui(e,()=>this.api)??null),this.dataBinding??void 0}}}},bi=`widgets-panel`;async function xi(){let e=new He;qt(bi);try{let t=await S.loadPanelConfig(),n={getFromDeeplink:()=>!1};e=e.withIconsRegistry(Cr).addStyles(ct).withPreviewStyles(lt).withLocalization(Pr.buildLocalization(t)).withSettingsPanelRegistry(xr.buildWidgetsSettingsPanel(t)).addModulesPanelTab(ii.buildWidgetsPanel(t,n)).addUiElement(Vr).addUiElement(Kr).addUiElement(fr).addUiElement(vr),t.forEach(t=>{e.addBlock(yi.buildBlock(t,n)),e.addUiElement(nr.buildUiElement(t)),e.addControl(ur.buildControl(t)),e.addControl(br.buildControl(t)),P(N(t))&&e.addControl(mr.buildControl(t))})}catch(e){console.error(`Error loading widgets config:`,e)}return e.build()}window.StripoEditorWidgets={openRegistry(){window.open(window.location.origin+`/bapi/widgets/registry/ui/index.html`,`_blank`)},setDraftsMode(e){localStorage.setItem(`stripoEditorWidgetsDraftMode`,`${e}`)}},window.UiEditorFirstPartyExtensionsLoader||(window.UiEditorFirstPartyExtensionsLoader={}),window.UiEditorFirstPartyExtensionsLoader[`widgets-panel`]=xi()})();