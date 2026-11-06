(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/drawing'), require('@mindfusion/controls'), require('@mindfusion/common'), require('@mindfusion/common-collections')) :
	typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/drawing', '@mindfusion/controls', '@mindfusion/common', '@mindfusion/common-collections'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Common = global.MindFusion.Common || {}, global.MindFusion.Common.UI = {}), global.MindFusion.Drawing, global.MindFusion.Controls, global.MindFusion.Common, global.MindFusion.Common.Collections));
}(this, (function (exports, drawing, controls, common, commonCollections) { 'use strict';

	/** 
	* @namespace MindFusion.Common.UI
	*/

	/**
	 * Copyright (c) 2022, MindFusion LLC - Bulgaria.
	 *
	 * This source code is provided to you as part of the MindFusion software components
	 * package you have purchased. You may use the source code to trace and/or fix
	 * problems or customize the library as needed for your application. To get permission
	 * to use the source code in any other way, please contact us at support@mindfusion.eu.
	 */

	/**
	 * Specifies how a window is displayed.
	 * @enum {Number}
	 */
	var WindowState = {
	  /**
	   * Indicates normal state.
	   */
	  Normal: 0,

	  /**
	   * Indicates minimized state.
	   */
	  Minimized: 1,

	  /**
	   * Indicates maximized state.
	   */
	  Maximized: 2
	};
	/**
	* Specifies a type of interaction.
	* @enum {Number}
	*/

	var InteractionType = {
	  /**
	   * Indicates drag interaction.
	   */
	  Drag: 0,

	  /**
	   * Indicates resize interaction.
	   */
	  Resize: 1,

	  /**
	   * Indicates toggle interaction.
	   */
	  Toggle: 2
	};
	/**
	 * Represents the return value of a modal dialog.
	 * @enum {Number}
	 */

	var ModalResult = {
	  /**
	   * Default value.
	   */
	  None: 0,

	  /**
	   * The dialog was closed using the OK button.  
	   */
	  OK: 1,

	  /**
	   * The dialog was closed using the Cancel button.  
	   */
	  Cancel: 2
	};
	/**
	 * Specifies orientation.
	 * @enum {Number}
	 */

	var Orientation = {
	  /**
	   * Indicates a horizontal orientation.
	   */
	  Horizontal: 0,

	  /**
	   * Indicates a vertical orientation.
	   */
	  Vertical: 1
	};
	/**
	 * Specifies how a toolStrip item is displayed.
	 * @enum {Number}
	 */

	var ToolStripItemType = {
	  /**
	   * An empty item. 
	   */
	  Default: 0,

	  /**
	   * The item displays a separator bar.
	   */
	  Separator: 1,

	  /**
	   * The item displays a label.
	   */
	  Label: 2,

	  /**
	   * The item displays an image.
	   */
	  Icon: 3
	};
	/**
	 * Specifies the position of a tooltip relative to its target element.
	 * @enum {Number}
	 */

	var TooltipPosition = {
	  /**
	   * Indicates that the tooltip will be shown at the left side of the target element.
	   */
	  Left: 0,

	  /**
	   * Indicates that the tooltip will be shown at the right side of the target element.
	   */
	  Right: 1,

	  /**
	   * Indicates that the tooltip will be shown above the target element.
	   */
	  Top: 2,

	  /**
	   * Indicates that the tooltip will be shown below the target element.
	   */
	  Bottom: 3,

	  /**
	   * Indicates that the tooltip will be shown at the center of the target element.
	   */
	  Center: 4,

	  /**
	   * Indicates that the tooltip will be shown at the position of the mouse cursor.
	   */
	  Cursor: 5
	};
	/**
	 * Specifies the event, which shows the tooltip.
	 * @enum {Number}
	 */

	var TooltipTrigger = {
	  /**
	   * Indicates that the tooltip display will be triggered manually.
	   */
	  None: -1,

	  /**
	   * Indicates that the tooltip will be shown when the target element is hovered.
	   */
	  Hover: 0,

	  /**
	   * Indicates that the tooltip will be shown when the target element is focused.
	   */
	  Focus: 1,

	  /**
	   * Indicates that the tooltip will be shown when the target element is clicked.
	   */
	  Click: 2
	};
	/**
	 * Specifies how users can expand/collapse tree nodes interactively.
	 * @enum {Number}
	 */

	var ToggleMode = {
	  /**
	   * Indicates that expand/collapse is triggered by a click on the node header.
	   */
	  HeaderClick: 0,

	  /**
	   *  Indicates that expand/collapse is triggered by a click on the +/- icon in the node header.
	   */
	  IconClick: 1
	};
	/**
	 * Specifies a time resolution.
	 * @enum {Number}
	 */

	var TimeUnit = {
	  /**
	   * Specifies seconds.
	   */
	  Second: 0,

	  /**
	   * Specifies minutes.
	   */
	  Minute: 1,

	  /**
	   * Specifies hours.
	   */
	  Hour: 2,

	  /**
	   * Specifies days.
	   */
	  Day: 3,

	  /**
	   * Specifies weeks.
	   */
	  Week: 4,

	  /**
	   * Specifies months.
	   */
	  Month: 5,

	  /**
	   * Specifies years.
	   */
	  Year: 6,

	  /**
	   * Specifies decades.
	   */
	  Decade: 7
	};
	/**
	* Specifies the validation state of a control.
	* @enum {Number}
	*/

	var ValidationState = {
	  /**
	   * Indicates that the control is in invalid state.
	   */
	  Invalid: 0,

	  /**
	   *  Indicates that the control is in valid state.
	   */
	  Valid: 1
	};
	/**
	 * Specifies the display mode of a DateTimePicker control.
	 * @enum {Number}
	 */

	var DateTimePickerMode = {
	  /**
	   * Indicates that the picker allows selection of dates.
	   */
	  Date: 0,

	  /**
	   *  Indicates that the picker allows selection of time.
	   */
	  Time: 1,

	  /**
	   *  Indicates that the picker allows selection of dates and time.
	   */
	  DateTime: 2
	};
	/**
	 * Specifies the display mode of the button in a Picker control.
	 * @enum {Number}
	 */

	var PickerButtonStyle = {
	  /**
	   * Indicates that the button wil not be displayed.
	   */
	  None: 0,

	  /**
	   *  Indicates that the button will be displayed to the right of the input element.
	   */
	  Block: 1,

	  /**
	   *  Indicates that the button will be displayed inside the input element.
	   */
	  Inline: 2
	};
	/**
	 * Specifies the type of a CheckListBox control.
	 * @enum {Number}
	 */

	var CheckListBoxType = {
	  /**
	   *  Indicates that the control displays a list of items.
	   */
	  List: 0,

	  /**
	   *  Indicates that the control displays the values of a flag enumeration.
	   */
	  Flags: 1
	};
	/**
	 * Specifies how tabs scrolling is performed.
	 * @enum {Number}
	 */

	var TabsScrollMode = {
	  /**
	   *  No tabs scrolling.
	   */
	  None: 0,

	  /**
	   *  Indicates that the control displays scroll buttons.
	   */
	  ScrollButtons: 1,

	  /**
	   *  Indicates that the control displays navigation buttons.
	   */
	  NavButtons: 2
	};
	/**
	 * Specifies how many items can be expanded at a time in an Accordion control.
	 * @enum {Number}
	 */

	var ExpandMode = {
	  /**
	   *  Only one item can be expanded at a time.
	   */
	  Single: 0,

	  /**
	   *  Multiple items can be expanded at a time.
	   */
	  Multiple: 1
	};
	/**
	 * Specifies how the header icon is positoned in list items.
	 * @enum {Number}
	 */

	var IconPosition = {
	  /**
	   *  The icon is positioned on the left side of the title text.
	   */
	  Left: 0,

	  /**
	   *  The icon is positioned on the right side of the title text.
	   */
	  Right: 1
	};

	function _classCallCheck(instance, Constructor) {
	  if (!(instance instanceof Constructor)) {
	    throw new TypeError("Cannot call a class as a function");
	  }
	}

	var classCallCheck = _classCallCheck;

	function _defineProperties(target, props) {
	  for (var i = 0; i < props.length; i++) {
	    var descriptor = props[i];
	    descriptor.enumerable = descriptor.enumerable || false;
	    descriptor.configurable = true;
	    if ("value" in descriptor) descriptor.writable = true;
	    Object.defineProperty(target, descriptor.key, descriptor);
	  }
	}

	function _createClass(Constructor, protoProps, staticProps) {
	  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
	  if (staticProps) _defineProperties(Constructor, staticProps);
	  return Constructor;
	}

	var createClass = _createClass;

	/** 
	* @namespace MindFusion.Common.UI
	*/

	/**
	 * Copyright (c) 2022, MindFusion LLC - Bulgaria.
	 *
	 * This source code is provided to you as part of the MindFusion software components
	 * package you have purchased. You may use the source code to trace and/or fix
	 * problems or customize the library as needed for your application. To get permission
	 * to use the source code in any other way, please contact us at support@mindfusion.eu.
	 */

	/**
	* @class A base class for list renderers.
	*/
	var DomRenderer = /*#__PURE__*/function () {
	  function DomRenderer() {
	    classCallCheck(this, DomRenderer);
	  }

	  createClass(DomRenderer, [{
	    key: "list",
	    get:
	    /**
	    * Gets or sets the list control this renderer is attached to.
	    * @type {ListContainer} 
	    * @summary The list control.
	    */
	    function get() {
	      return this._list;
	    },
	    set: function set(value) {
	      this._list = value;
	    }
	    /**
	    * Implement this method in a derived class to handle the rendering of the list control.
	    */

	  }, {
	    key: "drawList",
	    value: function drawList() {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle the rendering of items.
	    * @param {ListItem} item The item to render.
	    * @param {Number} index The item index.
	    */

	  }, {
	    key: "drawItem",
	    value: function drawItem(item, index) {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle DOM cleanup when an item is removed.
	    * @param {ListItem} item The item to render.
	    */

	  }, {
	    key: "removeItem",
	    value: function removeItem(item) {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle re-rendering of items.
	    * @param {ListItem} item The item to re-render.
	    */

	  }, {
	    key: "redrawItem",
	    value: function redrawItem(item) {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle item selection.
	    * @param {ListItem} item The item.
	    * @param {Boolean} value True to select the item, otherwise false.
	    */

	  }, {
	    key: "toggleSelection",
	    value: function toggleSelection() {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle a hover action on an item.
	    * @param {ListItem} item The item.
	    */

	  }, {
	    key: "toggleActive",
	    value: function toggleActive() {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle rendering of child nodes of a tree node.
	    * @param {TreeNode} item The item.
	    */

	  }, {
	    key: "drawChildren",
	    value: function drawChildren() {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Implement this method in a derived class to handle expand/collapse actions on a tree node.
	    * @param {ListItem} item The item.
	    * @param {Boolean} value True to expand the item, otherwise false.
	    */

	  }, {
	    key: "toggleExpanded",
	    value: function toggleExpanded() {
	      throw new Error("Cannot invoke abstract method.");
	    }
	    /**
	    * Gets a value indicating whether to late-bind items' event handlers.
	    * @type {Boolean} 
	    * @summary Implement this property in a derived class to handle items attach/detach logic.
	    */

	  }, {
	    key: "attachItemsFromParent",
	    get: function get() {} // eslint-disable-line getter-return

	  }]);

	  return DomRenderer;
	}();

	function _setPrototypeOf(o, p) {
	  setPrototypeOf$1 = _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
	    o.__proto__ = p;
	    return o;
	  };

	  return _setPrototypeOf(o, p);
	}

	var setPrototypeOf$1 = _setPrototypeOf;

	var setPrototypeOf = setPrototypeOf$1;

	function _inherits(subClass, superClass) {
	  if (typeof superClass !== "function" && superClass !== null) {
	    throw new TypeError("Super expression must either be null or a function");
	  }

	  subClass.prototype = Object.create(superClass && superClass.prototype, {
	    constructor: {
	      value: subClass,
	      writable: true,
	      configurable: true
	    }
	  });
	  if (superClass) setPrototypeOf(subClass, superClass);
	}

	var inherits = _inherits;

	function _typeof2(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof2 = function _typeof2(obj) { return typeof obj; }; } else { _typeof2 = function _typeof2(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof2(obj); }

	function _typeof$1(obj) {
	  if (typeof Symbol === "function" && _typeof2(Symbol.iterator) === "symbol") {
	    _typeof_1 = _typeof$1 = function _typeof(obj) {
	      return _typeof2(obj);
	    };
	  } else {
	    _typeof_1 = _typeof$1 = function _typeof(obj) {
	      return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : _typeof2(obj);
	    };
	  }

	  return _typeof$1(obj);
	}

	var _typeof_1 = _typeof$1;

	function _assertThisInitialized(self) {
	  if (self === void 0) {
	    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	  }

	  return self;
	}

	var assertThisInitialized$1 = _assertThisInitialized;

	var _typeof = _typeof_1;

	var assertThisInitialized = assertThisInitialized$1;

	function _possibleConstructorReturn(self, call) {
	  if (call && (_typeof(call) === "object" || typeof call === "function")) {
	    return call;
	  }

	  return assertThisInitialized(self);
	}

	var possibleConstructorReturn = _possibleConstructorReturn;

	function _getPrototypeOf(o) {
	  getPrototypeOf$1 = _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
	    return o.__proto__ || Object.getPrototypeOf(o);
	  };
	  return _getPrototypeOf(o);
	}

	var getPrototypeOf$1 = _getPrototypeOf;

	var _getPrototypeOf$1 = getPrototypeOf$1;

	/**
	* @class Represents an item which can be templated.
	*/

	var TemplatedItem = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the TemplatedItem class.
	   * @constructor
	   */
	  function TemplatedItem() {
	    classCallCheck(this, TemplatedItem);

	    this._propertyChanged = new controls.EventDispatcher();
	  }
	  /**
	  * For internal use only.
	  * @private
	  */


	  createClass(TemplatedItem, [{
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-templateditem";
	      content.innerHTML = this.template;
	      result = content;
	      return result;
	    } // Properties

	    /**
	    * Gets or sets the item template.
	    * @type {String} 
	    * @summary An HTML string representing the item template.
	    */

	  }, {
	    key: "template",
	    get: function get() {
	      return this._template;
	    },
	    set: function set(value) {
	      var oldValue = this._template;
	      this._template = value;
	      this.onPropertyChanged('template', oldValue, value);
	    } // Event Handlers

	    /**
	       * Control.onPropertyChanged override.
	       * @protected
	       */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      this._propertyChanged.raiseEvent(this, new common.PropertyEventArgs(name, oldValue, newValue));
	    }
	  }]);

	  return TemplatedItem;
	}();

	function _createSuper$E(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$E(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$E() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in a list control.
	* @augments TemplatedItem
	*/

	var ListItem = /*#__PURE__*/function (_TemplatedItem) {
	  inherits(ListItem, _TemplatedItem);

	  var _super = _createSuper$E(ListItem);

	  /**
	   * Initializes a new instance of the ListItem class.
	   * @constructor
	   * @param {String} [title] The display text of this item.
	   */
	  function ListItem(title) {
	    var _this;

	    classCallCheck(this, ListItem);

	    _this = _super.call(this);
	    _this._size = common.Unit.empty();
	    _this._enabled = true;
	    _this._visible = true;
	    _this._interactive = true;
	    _this._title = title || "";
	    _this._controlState = common.ControlState.Unloaded;
	    _this._itemDraw = new controls.EventDispatcher();
	    _this._mouseEnter = new controls.EventDispatcher();
	    _this._mouseLeave = new controls.EventDispatcher();
	    _this._mouseDown = new controls.EventDispatcher();
	    _this._click = new controls.EventDispatcher();
	    _this._doubleClick = new controls.EventDispatcher();

	    _this.mouseLeaveHandler = function (e) {
	      return _this.onMouseLeave(e);
	    };

	    _this.mouseEnterHandler = function (e) {
	      return _this.onMouseEnter(e);
	    };

	    _this.mouseDownHandler = function (e) {
	      return _this.onMouseDown(e);
	    };

	    _this.clickHandler = function (e) {
	      return _this.onClick(e);
	    };

	    _this.doubleClickHandler = function (e) {
	      return _this.onDoubleClick(e);
	    };

	    _this.mouseOverHandler = function (e) {
	      return _this.onMouseOver(e);
	    };

	    return _this;
	  }
	  /**
	  * Attach event handlers.
	  * @private
	  */


	  createClass(ListItem, [{
	    key: "attach",
	    value: function attach() {
	      this._element.addEventListener('mouseenter', this.mouseEnterHandler);

	      this._element.addEventListener('mouseleave', this.mouseLeaveHandler);

	      this._element.addEventListener('mouseover', this.mouseOverHandler);

	      this._element.addEventListener('mousedown', this.mouseDownHandler);

	      this._element.addEventListener('click', this.clickHandler);

	      this._element.addEventListener('dblclick', this.doubleClickHandler);

	      this._controlState = common.ControlState.Loaded;
	    }
	    /**
	    * Detach event handlers.
	    * @private
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this._element) {
	        this._element.removeEventListener('mouseenter', this.mouseEnterHandler);

	        this._element.removeEventListener('mouseleave', this.mouseLeaveHandler);

	        this._element.removeEventListener('mouseover', this.mouseOverHandler);

	        this._element.removeEventListener('mousedown', this.mouseDownHandler);

	        this._element.removeEventListener('click', this.clickHandler);

	        this._element.removeEventListener('dblclick', this.doubleClickHandler);
	      }

	      this._controlState = common.ControlState.Unloaded;
	    }
	    /**
	    * Returns a reference to the item's DOM element.
	    * @type {HTMLElement}
	    * @summary A reference to the item's DOM element.
	    */

	  }, {
	    key: "element",
	    get: function get() {
	      return this._element;
	    }
	    /**
	    * Returns a reference to the item's content element.
	    * @type {HTMLElement}
	    * @summary A reference to the item's content element.
	    */

	  }, {
	    key: "contentElement",
	    get: function get() {
	      return this._element.childNodes[0];
	    }
	    /**
	    * Draws the item.
	    * @returns {HTMLElement} The item DOM element.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var b = document.createElement("li");
	      if (this.tooltip) b.title = this.tooltip;
	      if (this.dataIndex != undefined) b.setAttribute("data-index", this.dataIndex);
	      controls.DomUtils.addCssClass(b, "mfc-listview-item");
	      if (this.cssClass) controls.DomUtils.addCssClass(b, this.cssClass);
	      var w = document.createElement("div");
	      var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	      if (this.parent.orientation == Orientation.Vertical) w.style.height = s.toString();else w.style.width = s.toString();
	      b.appendChild(w);

	      if (this.template) {
	        var c = this.drawContent();
	        if (this.tooltip) c.title = this.tooltip;
	        w.appendChild(c);
	      } else {
	        if (this.imageSrc) {
	          var img = document.createElement("img");
	          img.src = this.imageSrc; // if (this.parent.orientation == Orientation.Vertical)

	          img.style.maxHeight = s.toString(); // else

	          img.style.maxWidth = s.toString();
	          w.appendChild(img);
	        }

	        if (this.title) {
	          var t = document.createElement("a");
	          t.innerText = this.title;
	          w.appendChild(t);
	        }
	      }

	      this._element = b;
	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      this.raiseDraw();
	      return b;
	    }
	    /**
	    * Serializes this item to an object.
	    * @returns {Object} The serialized item.
	    * @private
	    */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var json = {
	        title: this.title,
	        enabled: this.enabled,
	        visible: this.visible,
	        interactive: this.interactive,
	        dataIndex: this.dataIndex,
	        data: this.data,
	        tooltip: this.tooltip,
	        cssClass: this.cssClass,
	        imageSrc: this.imageSrc
	      };
	      if (!this.size.isEmpty) json.size = this.size;
	      return json;
	    }
	    /**
	    * Deserializes this item from an object.
	    * @param {Object} json The object containing item data.
	    * @private
	    */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      this.title = json.title;
	      if (json.enabled != undefined) this.enabled = json.enabled;
	      if (json.visible != undefined) this.visible = json.visible;
	      if (json.interactive != undefined) this.interactive = json.interactive;
	      if (json.dataIndex != undefined) this.dataIndex = json.dataIndex;
	      if (json.data != undefined) this.data = json.data;
	      this.tooltip = json.tooltip;
	      this.cssClass = json.cssClass;
	      this.imageSrc = json.imageSrc;

	      if (json.size != undefined) {
	        if (json.size.value != undefined) this.size = new common.Unit(json.size.value, json.size.type);else if (json.size instanceof String) this.size = common.Unit.parse(json.size);
	      }

	      if (json.template) this.template = json.template;
	    } // Properties

	    /**
	    * Gets a value indicating whether this item is loaded and ready for interaction.
	    * @type {Boolean} 
	    * @summary true if the item is loaded, otherwise false.
	    */

	  }, {
	    key: "loaded",
	    get: function get() {
	      return this._controlState == common.ControlState.Loaded;
	    }
	    /**
	    * Gets the parent control of this item.
	    * @type {ListContainer} 
	    * @summary The parent control of this item.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	      }
	    }
	    /**
	    * Gets the DOM element in the item's hierarchy which will serve as a target for the drag behavior.
	    * @type {HTMLElement} 
	    * @summary The element to use as a drag target.
	    */

	  }, {
	    key: "dragElement",
	    get: function get() {
	      return this.element;
	    }
	    /**
	    * Gets the DOM element in the item's hierarchy which will serve as a handle for the drag behavior.
	    * @type {HTMLElement} 
	    * @summary The element to use as a drag handle.
	    */

	  }, {
	    key: "dragHandle",
	    get: function get() {
	      return this.element;
	    }
	    /**
	    * Gets the HTML to show in the tooltip, displayed during a drag operation.
	    * @type {String} 
	    * @summary The HTML string.
	    */

	  }, {
	    key: "dragHTML",
	    get: function get() {
	      return this.element.innerHTML;
	    }
	  }, {
	    key: "titleElement",
	    get: function get() {
	      return this.element.querySelector("a");
	    }
	    /**
	    * Gets or sets the visibility of this item.
	    * @type {Boolean} 
	    * @summary true if the item is visible, otherwise false.
	    */

	  }, {
	    key: "visible",
	    get: function get() {
	      return this._visible;
	    },
	    set: function set(value) {
	      if (this._visible != value) {
	        var oldValue = this._visible;
	        this._visible = value;
	        controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this._visible);
	        this.onPropertyChanged('visible', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether user interactions are allowed for this item.
	    * @type {Boolean} 
	    * @summary true if user interactions are allowed, otherwise false.
	    */

	  }, {
	    key: "enabled",
	    get: function get() {
	      return this._enabled;
	    },
	    set: function set(value) {
	      if (this._enabled != value) {
	        this._enabled = value;
	        controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this._enabled);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the item is selected.
	    * @type {Boolean} 
	    * @summary true if the item is selected, otherwise false.
	    */

	  }, {
	    key: "selected",
	    get: function get() {
	      return this.parent.selection.indexOfItem(this) != -1;
	    },
	    set: function set(value) {
	      this.parent.renderer.toggleSelection(this, value); //            DomUtils.setCssClass(this._element, "mfc-selected", value);

	      this.onPropertyChanged('selected', !value, value);
	    }
	    /**
	    * Gets or sets a value indicating whether drag and drop operations are allowed for this item.
	    * @type {Boolean} 
	    * @summary true if drag and drop operations are allowed, otherwise false.
	    */

	  }, {
	    key: "interactive",
	    get: function get() {
	      return this._interactive;
	    },
	    set: function set(value) {
	      if (this._interactive != value) {
	        this._interactive = value;
	      }
	    }
	    /**
	    * Gets or sets the unique index of the item.
	    * @type {Number} 
	    * @summary The index.
	    */

	  }, {
	    key: "dataIndex",
	    get: function get() {
	      return this._dataIndex;
	    },
	    set: function set(value) {
	      if (this._dataIndex != value) {
	        var oldValue = this._dataIndex;
	        this._dataIndex = value;
	        this.onPropertyChanged('dataIndex', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets an object, holding custom user data.
	    * @type {Object} 
	    * @summary The custom user data.
	    */

	  }, {
	    key: "data",
	    get: function get() {
	      return this._data;
	    },
	    set: function set(value) {
	      if (this._data != value) {
	        this._data = value;
	      }
	    }
	    /**
	    * Gets or sets the title text of this item.
	    * @type {String} 
	    * @summary The title.
	    */

	  }, {
	    key: "title",
	    get: function get() {
	      return this._title;
	    },
	    set: function set(value) {
	      if (this._title != value) {
	        var oldValue = this._title;
	        this._title = value;
	        this.onPropertyChanged('title', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the URL of the image displayed by this item.
	    * @type {String} 
	    * @summary The image URL.
	    */

	  }, {
	    key: "imageSrc",
	    get: function get() {
	      return this._imageSrc;
	    },
	    set: function set(value) {
	      if (this._imageSrc != value) {
	        var oldValue = this._imageSrc;
	        this._imageSrc = value;
	        this.onPropertyChanged('imageSrc', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the positioning of the header icon.
	    * @type {IconPosition} 
	    * @summary A member of the IconPosition enumeration.
	    */

	  }, {
	    key: "iconPosition",
	    get: function get() {
	      return this._iconPosition;
	    },
	    set: function set(value) {
	      if (this._iconPosition != value) {
	        var oldValue = this._iconPosition;
	        this._iconPosition = value;
	        this.onPropertyChanged('iconPosition', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the tooltip of this item.
	    * @type {String} 
	    * @summary The tooltip.
	    */

	  }, {
	    key: "tooltip",
	    get: function get() {
	      return this._tooltip;
	    },
	    set: function set(value) {
	      if (this._tooltip != value) {
	        var oldValue = this._tooltip;
	        this._tooltip = value;
	        this.onPropertyChanged('tooltip', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the css class of this item.
	    * @type {String} 
	    * @summary The css class.
	    */

	  }, {
	    key: "cssClass",
	    get: function get() {
	      return this._cssClass;
	    },
	    set: function set(value) {
	      if (this._cssClass != value) {
	        controls.DomUtils.removeCssClass(this.element, this.cssClass);
	        this._cssClass = value;
	        controls.DomUtils.addCssClass(this.element, this.cssClass);
	      }
	    }
	    /**
	    * Gets or sets the size of this item.
	    * @type {Unit} 
	    * @summary The size.
	    */

	  }, {
	    key: "size",
	    get: function get() {
	      return this._size;
	    },
	    set: function set(value) {
	      if (this._size != value) {
	        var oldValue = this._size;
	        this._size = value;
	        this.onPropertyChanged('size', oldValue, value);
	      }
	    }
	    /**
	    * Gets the bounds of this item.
	    * @type {Rect} 
	    * @summary The bounds.
	    */

	  }, {
	    key: "bounds",
	    get: function get() {
	      if (this.parent && this.loaded) {
	        var b = controls.DomUtils.getBounds(this.element, this.parent.content);
	        return new drawing.Rect(b.x, b.y, b.width, b.height);
	      }

	      return new drawing.Rect(0, 0, 0, 0);
	    } // Event Handlers

	    /**
	    * Raises the propertyChanged event.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      this._propertyChanged.raiseEvent(this, new common.PropertyEventArgs(name, oldValue, newValue));
	    }
	    /**
	    * Handles the mousedown event.
	    * @private
	    */

	  }, {
	    key: "onMouseDown",
	    value: function onMouseDown(e) {
	      this._mouseDown.raiseEvent(this, e);
	    }
	    /**
	    * Handles the click event.
	    * @private
	    */

	  }, {
	    key: "onClick",
	    value: function onClick(e) {
	      this._click.raiseEvent(this, e);
	    }
	    /**
	    * Handles the dblclick event.
	    * @private
	    */

	  }, {
	    key: "onDoubleClick",
	    value: function onDoubleClick(e) {
	      this._doubleClick.raiseEvent(this, e);
	    }
	    /**
	    * Handles the mouseEnter event.
	    * @private
	    */

	  }, {
	    key: "onMouseEnter",
	    value: function onMouseEnter(e) {
	      this._mouseEnter.raiseEvent(this, e);
	    }
	    /**
	    * Handles the mouseLeave event.
	    * @private
	    */

	  }, {
	    key: "onMouseLeave",
	    value: function onMouseLeave(e) {
	      this._mouseLeave.raiseEvent(this, e);
	    }
	    /**
	    * Handles the mouseover event.
	    * @private
	    */

	  }, {
	    key: "onMouseOver",
	    value: function onMouseOver(e) {
	      if (this.parent) this.parent.activeItem = this;
	    }
	    /* Events */

	    /**
	    * Raises the draw event.
	    * @private
	    */

	  }, {
	    key: "raiseDraw",
	    value: function raiseDraw() {
	      this._itemDraw.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the item is being drawn.
	     * @private
	     */

	  }, {
	    key: "itemDraw",
	    get: function get() {
	      return this._itemDraw;
	    }
	  }]);

	  return ListItem;
	}(TemplatedItem);

	var getPrototypeOf = getPrototypeOf$1;

	function _superPropBase(object, property) {
	  while (!Object.prototype.hasOwnProperty.call(object, property)) {
	    object = getPrototypeOf(object);
	    if (object === null) break;
	  }

	  return object;
	}

	var superPropBase$2 = _superPropBase;

	var superPropBase$1 = superPropBase$2;

	function _get(target, property, receiver) {
	  if (typeof Reflect !== "undefined" && Reflect.get) {
	    get = _get = Reflect.get;
	  } else {
	    get = _get = function _get(target, property, receiver) {
	      var base = superPropBase$1(target, property);
	      if (!base) return;
	      var desc = Object.getOwnPropertyDescriptor(base, property);

	      if (desc.get) {
	        return desc.get.call(receiver);
	      }

	      return desc.value;
	    };
	  }

	  return _get(target, property, receiver || target);
	}

	var get = _get;

	var _get$1 = get;

	function styleInject(css, ref) {
	  if ( ref === void 0 ) ref = {};
	  var insertAt = ref.insertAt;

	  if (!css || typeof document === 'undefined') { return; }

	  var head = document.head || document.getElementsByTagName('head')[0];
	  var style = document.createElement('style');
	  style.type = 'text/css';

	  if (insertAt === 'top') {
	    if (head.firstChild) {
	      head.insertBefore(style, head.firstChild);
	    } else {
	      head.appendChild(style);
	    }
	  } else {
	    head.appendChild(style);
	  }

	  if (style.styleSheet) {
	    style.styleSheet.cssText = css;
	  } else {
	    style.appendChild(document.createTextNode(css));
	  }
	}

	var css_248z$c = ".mfc-container-horizontal\r\n{\r\n    position: relative;\r\n    height:100%;\r\n    display: flex;\r\n    flex-direction: row;\r\n    flex: 1 1 auto;\r\n}\r\n.mfc-container-vertical\r\n{\r\n    position: relative;\r\n    height:100%;\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 1 1 auto;\r\n}\r\n.mfc-hidden\r\n{\r\n    display: none !important;\r\n}\r\n.mfc-scrollable\r\n{\r\n    overflow:auto;\r\n}\r\n.mfc-inactive\r\n{\r\n    opacity: 0.5;\r\n}\r\n.mfc-transparent-text\r\n{\r\n    color: transparent !important;\r\n}\r\n.mfc-invalid\r\n{\r\n    color: red;\r\n}\r\n.mfc-window.mfc-dialog\r\n{\r\n    z-index: 1000;\r\n    text-align: center;\r\n}\r\n.mfc-dialog .mfc-dialog-message\r\n{\r\n    padding: 10px;\r\n    white-space: nowrap;\r\n}\r\n.mfc-dialog .mfc-dialog-message:nth-child(even)\r\n{\r\n    padding-top:0;\r\n}\r\n.mfc-dialog .mfc-dialog-button {\r\n    display: inline-block;\r\n    padding: 2px;\r\n    margin: 2px;\r\n    text-align: center;\r\n    width: 80px;\r\n    cursor: pointer;\r\n}\r\n.mfc-attr\r\n{\r\n    color: red;\r\n    background-color: #fff;\r\n    display: block;\r\n    position: fixed;\r\n    top:10px;\r\n    right:10px;\r\n}\r\n/*.mfc-flex-wrap\r\n{\r\n    flex-wrap:wrap;\r\n}\r\n.mfc-flex-wrap > div\r\n{\r\n    flex-grow: 0 !important;\r\n}*/";
	styleInject(css_248z$c);

	function _createSuper$D(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$D(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$D() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class A base class for UI controls.
	*/

	var UIControl = /*#__PURE__*/function (_Control) {
	  inherits(UIControl, _Control);

	  var _super = _createSuper$D(UIControl);

	  function UIControl() {
	    classCallCheck(this, UIControl);

	    return _super.apply(this, arguments);
	  }

	  createClass(UIControl, null, [{
	    key: "tm",
	    get: function get() {
	      return [32, 102, 111, 114, 32, 74, 97, 118, 97, 83, 99, 114, 105, 112, 116, 44, 32, 116, 114, 105, 97, 108, 32, 118, 101, 114, 115, 105, 111, 110];
	    }
	  }, {
	    key: "ns",
	    get: function get() {
	      return "MindFusion.UI";
	    }
	  }, {
	    key: "pk",
	    get: function get() {
	      return "(jsdiagram|jspack)";
	    }
	  }]);

	  return UIControl;
	}(common.UIControl);

	function _createSuper$C(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$C(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$C() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Contains render methods for a list control.
	*/

	var ListRenderer = /*#__PURE__*/function (_DomRenderer) {
	  inherits(ListRenderer, _DomRenderer);

	  var _super = _createSuper$C(ListRenderer);

	  function ListRenderer() {
	    classCallCheck(this, ListRenderer);

	    return _super.apply(this, arguments);
	  }

	  createClass(ListRenderer, [{
	    key: "drawList",
	    value: function drawList() {
	      return this.list.drawList();
	    }
	  }, {
	    key: "drawItem",
	    value: function drawItem(item, index) {
	      var element = item.draw(); // todo handle group items

	      this.list.content.insertBefore(element, this.list.content.childNodes[index]);
	    }
	  }, {
	    key: "removeItem",
	    value: function removeItem(item) {
	      controls.DomUtils.removeNode(item.element, item.element.parentNode);
	    }
	  }, {
	    key: "redrawItem",
	    value: function redrawItem(item) {
	      var oldElement = item.element;
	      if (item.element.parentNode) item.element.parentNode.replaceChild(item.draw(), oldElement);
	    }
	  }, {
	    key: "toggleSelection",
	    value: function toggleSelection(item, value) {
	      controls.DomUtils.setCssClass(item._element, "mfc-selected", value);
	    }
	  }, {
	    key: "toggleActive",
	    value: function toggleActive(item) {
	      for (var i = 0, l = this.list.loadedItems.count(); i < l; i++) {
	        controls.DomUtils.removeCssClass(this.list.loadedItems._items[i].element, "mfc-active");
	      }

	      controls.DomUtils.addCssClass(item.element, "mfc-active");
	    }
	  }, {
	    key: "drawChildren",
	    value: function drawChildren(item) {
	      var options = document.createElement("ul");
	      controls.DomUtils.addCssClass(options, "mfc-treenode-children");

	      item._element.appendChild(options);

	      for (var i = 0; i < item._items.count(); i++) {
	        options.appendChild(item._items._items[i].draw());

	        item._items._items[i].attach();

	        item.parent.attachItem(item._items._items[i]);
	      }
	    }
	  }, {
	    key: "toggleExpanded",
	    value: function toggleExpanded(item, value) {
	      controls.DomUtils.setCssClass(item._element, "mfc-treenode-expanded", value);
	    }
	  }, {
	    key: "attachItemsFromParent",
	    get: function get() {
	      return true;
	    }
	  }]);

	  return ListRenderer;
	}(DomRenderer);

	function _createSuper$B(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$B(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$B() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Specifies data for the item related events.
	* @augments EventArgs
	*/

	var ItemEventArgs = /*#__PURE__*/function (_EventArgs) {
	  inherits(ItemEventArgs, _EventArgs);

	  var _super = _createSuper$B(ItemEventArgs);

	  /**
	  * Initializes a new instance of the ItemEventArgs class.
	  * @constructor
	  * @param {ListItem} item The item, associated with the event.
	  * @param {Object} rawEventArgs The Javascript event data.
	  */
	  function ItemEventArgs(item, rawEventArgs) {
	    var _this;

	    classCallCheck(this, ItemEventArgs);

	    _this = _super.call(this);
	    _this._item = item;
	    _this._rawEventArgs = rawEventArgs;
	    return _this;
	  }
	  /**
	  * Gets the item, associated with the event.
	  * @type {ListItem} 
	  * @summary The item, associated with the event.
	  */


	  createClass(ItemEventArgs, [{
	    key: "item",
	    get: function get() {
	      return this._item;
	    }
	    /**
	    * Gets the Javascript event data.
	    * @type {Object} 
	    * @summary The Javascript event data.
	    */

	  }, {
	    key: "rawEventArgs",
	    get: function get() {
	      return this._rawEventArgs;
	    }
	  }]);

	  return ItemEventArgs;
	}(controls.EventArgs);
	/**
	* @class Contains the arguments passed to handlers of interaction-related events.
	* @augments CancelEventArgs
	*/

	var InteractionEventArgs = /*#__PURE__*/function (_CancelEventArgs) {
	  inherits(InteractionEventArgs, _CancelEventArgs);

	  var _super2 = _createSuper$B(InteractionEventArgs);

	  /**
	  * Initializes a new instance of the InteractionEventArgs class.
	  * @constructor
	  * @param {Object} rawEventArgs The Javascript event data.
	  * @param {InteractionType} action The action associated with the event.
	  */
	  function InteractionEventArgs(rawEventArgs, action) {
	    var _this2;

	    classCallCheck(this, InteractionEventArgs);

	    _this2 = _super2.call(this);
	    _this2._rawEventArgs = rawEventArgs;
	    _this2._action = action;
	    return _this2;
	  }
	  /**
	  * Gets the Javascript event data.
	  * @type {Object} 
	  * @summary The Javascript event data.
	  */


	  createClass(InteractionEventArgs, [{
	    key: "rawEventArgs",
	    get: function get() {
	      return this._rawEventArgs;
	    }
	    /**
	    * Gets the action associated with the event.
	    * @type {InteractionType} 
	    * @summary One of the InteractionType enumeration values.
	    */

	  }, {
	    key: "action",
	    get: function get() {
	      return this._action;
	    }
	  }]);

	  return InteractionEventArgs;
	}(controls.CancelEventArgs);
	/**
	* @class Specifies data for validation events, related to control changes.
	* @augments CancelEventArgs
	*/

	var ControlModifyingEventArgs = /*#__PURE__*/function (_CancelEventArgs2) {
	  inherits(ControlModifyingEventArgs, _CancelEventArgs2);

	  var _super3 = _createSuper$B(ControlModifyingEventArgs);

	  /**
	  * Initializes a new instance of the ControlModifyingEventArgs class.
	  * @constructor
	  * @param {Control} control The control that is being modified
	  * @param {Object} changes An object containing the changed properties.
	  */
	  function ControlModifyingEventArgs(control, changes) {
	    var _this3;

	    classCallCheck(this, ControlModifyingEventArgs);

	    _this3 = _super3.call(this);
	    _this3._control = control;
	    _this3._changes = changes;
	    return _this3;
	  }
	  /**
	  * Gets the control that is modified.
	  * @type {Control} 
	  * @summary The control that is modified.
	  */


	  createClass(ControlModifyingEventArgs, [{
	    key: "control",
	    get: function get() {
	      return this._control;
	    }
	    /**
	    * Gets the changed properties of the control, associated with the event.
	    * @type {Object} 
	    * @summary An object containing the changed properties.
	    */

	  }, {
	    key: "changes",
	    get: function get() {
	      return this._changes;
	    }
	  }]);

	  return ControlModifyingEventArgs;
	}(controls.CancelEventArgs);
	/**
	* @class Specifies data for notification events, related to control changes.
	* @augments EventArgs
	*/

	var ControlModifiedEventArgs = /*#__PURE__*/function (_EventArgs2) {
	  inherits(ControlModifiedEventArgs, _EventArgs2);

	  var _super4 = _createSuper$B(ControlModifiedEventArgs);

	  /**
	  * Initializes a new instance of the ControlModifiedEventArgs class.
	  * @constructor
	  * @param {Control} control The control that is being modified
	  * @param {Object} changes An object containing the changed properties.
	  */
	  function ControlModifiedEventArgs(control, changes) {
	    var _this4;

	    classCallCheck(this, ControlModifiedEventArgs);

	    _this4 = _super4.call(this);
	    _this4._control = control;
	    _this4._changes = changes;
	    return _this4;
	  }
	  /**
	  * Gets the control that is modified.
	  * @type {Control} 
	  * @summary The control that is modified.
	  */


	  createClass(ControlModifiedEventArgs, [{
	    key: "control",
	    get: function get() {
	      return this._control;
	    }
	    /**
	    * Gets the changed properties of the control, associated with the event.
	    * @type {Object} 
	    * @summary An object containing the changed properties.
	    */

	  }, {
	    key: "changes",
	    get: function get() {
	      return this._changes;
	    }
	  }]);

	  return ControlModifiedEventArgs;
	}(controls.EventArgs);
	/**
	* @class Specifies data for selectedItemChanging events.
	* @augments CancelEventArgs
	*/

	var SelectedItemChangingEventArgs = /*#__PURE__*/function (_CancelEventArgs3) {
	  inherits(SelectedItemChangingEventArgs, _CancelEventArgs3);

	  var _super5 = _createSuper$B(SelectedItemChangingEventArgs);

	  /**
	  * Initializes a new instance of the SelectedItemChangingEventArgs class.
	  * @constructor
	  * @param {ListItem} oldItem The selected item before the change.
	  * @param {ListItem} newItem The new selected item.
	  */
	  function SelectedItemChangingEventArgs(oldItem, newItem) {
	    var _this5;

	    classCallCheck(this, SelectedItemChangingEventArgs);

	    _this5 = _super5.call(this);
	    _this5._oldItem = oldItem;
	    _this5._newItem = newItem;
	    return _this5;
	  }
	  /**
	  * Gets the selected item before the change.
	  * @type {ListItem} 
	  * @summary The selected item before the change.
	  */


	  createClass(SelectedItemChangingEventArgs, [{
	    key: "oldItem",
	    get: function get() {
	      return this._oldItem;
	    }
	    /**
	    * Gets new selected item.
	    * @type {ListItem} 
	    * @summary The new selected item.
	    */

	  }, {
	    key: "newItem",
	    get: function get() {
	      return this._newItem;
	    }
	  }]);

	  return SelectedItemChangingEventArgs;
	}(controls.CancelEventArgs);
	/**
	* @class Specifies data for selectedItemChanged events.
	* @augments EventArgs
	*/

	var SelectedItemChangedEventArgs = /*#__PURE__*/function (_EventArgs3) {
	  inherits(SelectedItemChangedEventArgs, _EventArgs3);

	  var _super6 = _createSuper$B(SelectedItemChangedEventArgs);

	  /**
	  * Initializes a new instance of the SelectedItemChangedEventArgs class.
	  * @constructor
	  * @param {ListItem} oldItem Gets the selected item before the change.
	  * @param {ListItem} newItem Gets the new selected item.
	  */
	  function SelectedItemChangedEventArgs(oldItem, newItem) {
	    var _this6;

	    classCallCheck(this, SelectedItemChangedEventArgs);

	    _this6 = _super6.call(this);
	    _this6._oldItem = oldItem;
	    _this6._newItem = newItem;
	    return _this6;
	  }
	  /**
	  * Gets the selected item before the change.
	  * @type {ListItem} 
	  * @summary The selected item before the change.
	  */


	  createClass(SelectedItemChangedEventArgs, [{
	    key: "oldItem",
	    get: function get() {
	      return this._oldItem;
	    }
	    /**
	    * Gets new selected item.
	    * @type {ListItem} 
	    * @summary The new selected item.
	    */

	  }, {
	    key: "newItem",
	    get: function get() {
	      return this._newItem;
	    }
	  }]);

	  return SelectedItemChangedEventArgs;
	}(controls.EventArgs);
	/**
	* @class Specifies data for drag and drop related events.
	* @augments CancelEventArgs
	*/

	var DragDropEventArgs = /*#__PURE__*/function (_CancelEventArgs4) {
	  inherits(DragDropEventArgs, _CancelEventArgs4);

	  var _super7 = _createSuper$B(DragDropEventArgs);

	  /**
	  * Initializes a new instance of the DragDropEventArgs class.
	  * @constructor
	  * @param {ListItem} dragItem The item, associated with the event.
	  * @param {Object} dropTarget An object, containing data about the target of the operation.
	  */
	  function DragDropEventArgs(dragItem, dropTarget) {
	    var _this7;

	    classCallCheck(this, DragDropEventArgs);

	    _this7 = _super7.call(this);
	    _this7._dragItem = dragItem;
	    _this7._dropTarget = dropTarget;
	    return _this7;
	  }
	  /**
	  * Gets the item, associated with the event.
	  * @type {ListItem} 
	  * @summary The item, associated with the event.
	  */


	  createClass(DragDropEventArgs, [{
	    key: "dragItem",
	    get: function get() {
	      return this._dragItem;
	    }
	    /**
	    * Gets an object, containing data about the target of the operation.
	    * @type {Object} 
	    * @summary An object, containing data about the target of the operation.
	    */

	  }, {
	    key: "dropTarget",
	    get: function get() {
	      return this._dropTarget;
	    }
	  }]);

	  return DragDropEventArgs;
	}(controls.CancelEventArgs);
	/**
	* @class Specifies data for valueChanging events.
	* @augments CancelEventArgs
	*/

	var ValueChangingEventArgs = /*#__PURE__*/function (_CancelEventArgs5) {
	  inherits(ValueChangingEventArgs, _CancelEventArgs5);

	  var _super8 = _createSuper$B(ValueChangingEventArgs);

	  /**
	  * Initializes a new instance of the ValueChangingEventArgs class.
	  * @constructor
	  * @param {Object} oldValue The value before the change.
	  * @param {Object} newValue The new value.
	  */
	  function ValueChangingEventArgs(oldValue, newValue) {
	    var _this8;

	    classCallCheck(this, ValueChangingEventArgs);

	    _this8 = _super8.call(this);
	    _this8._oldValue = oldValue;
	    _this8._newValue = newValue;
	    return _this8;
	  }
	  /**
	  * Gets the value before the change.
	  * @type {Object} 
	  * @summary The value before the change.
	  */


	  createClass(ValueChangingEventArgs, [{
	    key: "oldValue",
	    get: function get() {
	      return this._oldValue;
	    }
	    /**
	    * Gets the new value.
	    * @type {Object} 
	    * @summary The new value.
	    */

	  }, {
	    key: "newValue",
	    get: function get() {
	      return this._newValue;
	    }
	  }]);

	  return ValueChangingEventArgs;
	}(controls.CancelEventArgs);
	/**
	* @class Specifies data for valueChanged events.
	* @augments EventArgs
	*/

	var ValueChangedEventArgs = /*#__PURE__*/function (_EventArgs4) {
	  inherits(ValueChangedEventArgs, _EventArgs4);

	  var _super9 = _createSuper$B(ValueChangedEventArgs);

	  /**
	  * Initializes a new instance of the ValueChangedEventArgs class.
	  * @constructor
	  * @param {Object} oldValue Gets the value before the change.
	  * @param {Object} newValue The new value.
	  */
	  function ValueChangedEventArgs(oldValue, newValue) {
	    var _this9;

	    classCallCheck(this, ValueChangedEventArgs);

	    _this9 = _super9.call(this);
	    _this9._oldValue = oldValue;
	    _this9._newValue = newValue;
	    return _this9;
	  }
	  /**
	  * Gets the value before the change.
	  * @type {Object} 
	  * @summary The value before the change.
	  */


	  createClass(ValueChangedEventArgs, [{
	    key: "oldValue",
	    get: function get() {
	      return this._oldValue;
	    }
	    /**
	    * Gets the new value.
	    * @type {Object} 
	    * @summary The new value.
	    */

	  }, {
	    key: "newValue",
	    get: function get() {
	      return this._newValue;
	    }
	  }]);

	  return ValueChangedEventArgs;
	}(controls.EventArgs);

	/**
	* @private
	*/

	var DragBehavior = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the DragBehavior class.
	   * @constructor
	   */
	  function DragBehavior(control, options) {
	    var _this = this;

	    classCallCheck(this, DragBehavior);

	    if (!options) {
	      options = {};
	    }

	    this._control = control;
	    /**
	    * The DOM Element object that the DragBehavior is associated with.
	    * @type {Object}
	    * @private
	    */

	    this._target = options.element || control.element;
	    /**
	    * The DOM Element object from which the drag operation can be initiated.
	    * @type {Object}
	    * @remarks If no value is assigned to this property, the target element is used.
	    * @private
	    */

	    this.handle = options.handle || control.element;
	    /**
	    * The parent DOM Element object that will define the constrains of a drag operation.
	    * @type {Object}
	    * @private
	    */

	    this.parent = options.parent || document.body;
	    /**
	    * Defines whether the dragging operation should be constrained by the bounds of the parent object.
	    * @type {Boolean}
	    * @remarks The default value is true.
	    * @private
	    */

	    this.stayInParent = options.stayInParent || (options.parent ? true : false);
	    this.dragCursor = options.dragCursor || controls.MouseCursors.Move;
	    this.threshold = options.threshold || 0;
	    /**
	    * Caches the body cursor style.
	    * @private
	    */

	    this.cacheBodyCursor = document.body.style.cursor;

	    if (this.parent) {
	      var parentRect = controls.DomUtils.getRect(this.parent);

	      if (parentRect.height == 0 || parentRect.width == 0) {
	        this.stayInParent = false;
	      }
	    }

	    this.mouseDownHandler = function (e) {
	      return _this.onMouseDown(e);
	    };

	    this.handle.addEventListener('mousedown', this.mouseDownHandler);

	    this.mouseMoveHandler = function (e) {
	      return _this.onMouseMove(e);
	    };

	    document.addEventListener('mousemove', this.mouseMoveHandler);

	    this.mouseUpHandler = function (e) {
	      return _this.onMouseUp(e);
	    };

	    document.addEventListener('mouseup', this.mouseUpHandler); // Events

	    this._dragStart = new controls.EventDispatcher();
	    this._drag = new controls.EventDispatcher();
	    this._dragEnd = new controls.EventDispatcher();
	  }

	  createClass(DragBehavior, [{
	    key: "control",
	    get: function get() {
	      return this._control;
	    }
	  }, {
	    key: "detach",
	    value: function detach() {
	      this.handle.removeEventListener("mousedown", this.mouseDownHandler);
	      document.removeEventListener("mousemove", this.mouseMoveHandler);
	      document.removeEventListener("mouseup", this.mouseUpHandler);
	    }
	    /* Events */

	    /**
	    * Raises the dragStart event.
	    */

	  }, {
	    key: "onDragStart",
	    value: function onDragStart(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._dragStart.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "dragStart",
	    get: function get() {
	      return this._dragStart;
	    }
	    /**
	    * Raises the drag event.
	    */

	  }, {
	    key: "onDrag",
	    value: function onDrag(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._drag.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "drag",
	    get: function get() {
	      return this._drag;
	    }
	    /**
	    * Raises the dragEnd event.
	    */

	  }, {
	    key: "onDragEnd",
	    value: function onDragEnd(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._dragEnd.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "dragEnd",
	    get: function get() {
	      return this._dragEnd;
	    }
	    /**
	    * Determines whether to start the drag operation.
	    * @param {Object} e The mouse event args data.
	    * @returns {Boolean} true if the drag operation should start, otherwise false.
	    * @private
	    */

	  }, {
	    key: "mouseMoved",
	    value: function mouseMoved(e) {
	      var curPos = this.getCursorPos(e, this.parent);
	      if (Math.abs(curPos.x - this.startPoint.x) > this.threshold) return true;
	      if (Math.abs(curPos.y - this.startPoint.y) > this.threshold) return true;
	      return false;
	    }
	    /**
	    * Starts a drag operation.
	    * @param {Object} e The mouse event args data.
	    * @private
	    */

	  }, {
	    key: "startDrag",
	    value: function startDrag(e) {
	      if (this.mouseMoved(e)) {
	        var r = this.onDragStart(e, InteractionType.Drag); //if (EventManager.raiseEvent(this, Events.dragStart, new DragEventArgs({ rawEventArgs: e, action: EnabledInteraction.Drag })))
	        //{
	        //if (!this.fakeObj) {

	        if (r) {
	          this.isDragging = true;
	          this.addOverlay();
	        } // }
	        // }
	        // else
	        // {
	        // 	this.startPos = null;
	        // 	this.setCursor(-1);
	        // }

	      }
	    }
	  }, {
	    key: "addOverlay",
	    value: function addOverlay() {
	      var handleHeight = controls.DomUtils.getBounds(this.handle).height;
	      var ht = this.initialRect.height;

	      if (handleHeight == this.initialRect.height) {
	        handleHeight = 0;
	      } else {
	        ht = this.initialRect.height - handleHeight;
	      }

	      var overlay = document.createElement("div");
	      overlay.className = 'mfc-overlay-resize';
	      overlay.style.position = 'absolute';
	      overlay.style.top = handleHeight + 'px';
	      overlay.style.left = '0px';
	      overlay.style.width = this.initialRect.width + 'px';
	      overlay.style.height = ht + 'px';
	      this.target.appendChild(overlay);
	      overlay.addEventListener('mousemove', this.mouseMoveHandler);
	      this.overlay = overlay;
	    }
	    /**
	    * Performs drag.
	    * @param {Object} e The mouse event args data.
	    * @private
	    */

	  }, {
	    key: "doDrag",
	    value: function doDrag(e) {
	      var curPoint = this.getCursorPos(e, this.parent);
	      var b = controls.DomUtils.getBounds(this.target, this.parent);
	      var x = this.startPos.x;
	      var y = this.startPos.y;
	      var dx = curPoint.x - this.startPoint.x;
	      var dy = curPoint.y - this.startPoint.y;
	      x += dx;
	      y += dy;

	      if (this.stayInParent) {
	        var targetRect = new drawing.Rect(x, y, b.width, b.height);
	        var parentRect = controls.DomUtils.getRect(this.parent);
	        x = targetRect.x <= parentRect.x ? parentRect.x
	        /* + 1*/
	        : x;
	        y = targetRect.y <= parentRect.y ? parentRect.y
	        /* + 1*/
	        : y;
	        x = targetRect.right() >= parentRect.right() ? parentRect.right() - b.width : x;
	        y = targetRect.bottom() >= parentRect.bottom() ? parentRect.bottom() - b.height : y;
	      } // if (dragging && EventManager.raiseEvent(this, Events.drag, new DragEventArgs({ rawEventArgs: e, action: MindFusion.UI.WebForms.EnabledInteraction.Drag })))
	      // {


	      var r = this.onDrag(e, InteractionType.Drag);

	      if (r) {
	        x = Math.round(x);
	        y = Math.round(y);
	        this.setCursor(this.dragCursor);
	        this.currentPos = new drawing.Point(x, y); //  DomUtils.setLocation(this.target, this.currentPos);

	        this.control.left = new common.Unit(this.currentPos.x);
	        this.control.top = new common.Unit(this.currentPos.y);
	      } else {
	        this.setCursor(-1);
	      }
	    }
	    /**
	    * Finalizes a drag operation.
	    * @param {Object} e The mouse event args data.
	    * @private
	    */

	  }, {
	    key: "endDrag",
	    value: function endDrag(e) {
	      if (this.overlay) {
	        this.overlay.removeEventListener('mousemove', this.mouseMoveHandler);
	        controls.DomUtils.removeNode(this.overlay, this.overlay.parentNode);
	      }

	      var r = this.onDragEnd(e, InteractionType.Drag);

	      if (!r) {
	        var rect = this.initialRect;
	        this.control.left = new common.Unit(rect.x);
	        this.control.top = new common.Unit(rect.y);
	        this.control.updateBounds();
	      } // if (!EventManager.raiseEvent(this, Events.dragEnd, new DragEventArgs({ rawEventArgs: e, action: MindFusion.UI.WebForms.EnabledInteraction.Drag })))
	      // {
	      // 	DomUtils.setBounds(this.target, this.initialRect);
	      // }


	      this.isDragging = false;
	    }
	    /**
	    * Changes the cursor depending on the current state of the drag operation.
	    * @param {Number} value -1 for not-allowed cursor.
	    * @private
	    */

	  }, {
	    key: "setCursor",
	    value: function setCursor(value) {
	      var cursor = this.cacheBodyCursor;
	      this.handle.style.cursor = value;

	      if (value === -1) {
	        cursor = 'not-allowed'; //TODO include in jslib

	        this.handle.style.cursor = cursor;
	      }

	      document.body.style.cursor = cursor;
	    }
	  }, {
	    key: "getCursorPos",
	    value: function getCursorPos(e, element) {
	      var pos = controls.DomUtils.getCursorPosition(e, element);
	      return pos;
	    } // Event handlers

	    /**
	    * Handles the mousedown event.
	    * @private
	    */

	  }, {
	    key: "onMouseDown",
	    value: function onMouseDown(e) {
	      if (this.control.enabled == false) return;
	      var initialBounds = controls.DomUtils.getBounds(this.target, this.parent);
	      this.initialRect = new drawing.Rect(initialBounds.x, initialBounds.y, initialBounds.width, initialBounds.height);
	      this.startPos = new drawing.Point(this.initialRect.x, this.initialRect.y);
	      this.currentPos = this.startPos;
	      this.startPoint = this.getCursorPos(e, this.parent); // To prevent text selection in browsers while dragging.

	      controls.DomUtils.eventHandled(e || window.event);
	    }
	    /**
	    * Handles the mousemove event.
	    * @private
	    */

	  }, {
	    key: "onMouseMove",
	    value: function onMouseMove(e) {
	      if (this.control.enabled == false) return;

	      if (!this.startPos) {
	        return;
	      }

	      if (!this.isDragging) {
	        this.startDrag(e);
	      }

	      if (this.isDragging) {
	        // To prevent text selection in browsers while dragging.
	        controls.DomUtils.eventHandled(e || window.event);
	        return this.doDrag(e);
	      }
	    }
	    /**
	    * Handles the mousemove event.
	    * @private
	    */

	  }, {
	    key: "onMouseUp",
	    value: function onMouseUp(e) {
	      if (this.control.enabled == false) return;
	      this.setCursor(controls.MouseCursors.Default);

	      if (this.isDragging) {
	        this.endDrag(e);
	      }

	      this.startPos = null;
	      this.startPoint = null;
	      this.currentPos = null;
	    } // Property getters and setters

	    /**
	    * Gets the DOM Element object that the DragBehavior is associated with.
	    * @returns {Object} The DOM Element object.
	    */

	  }, {
	    key: "target",
	    get: function get() {
	      return this._target;
	    }
	    /**
	    * Gets the DOM Element object from which the drag operation can be initiated.
	    * @returns {Object} The DOM Element object.
	    */

	  }, {
	    key: "handle",
	    get: function get() {
	      return this._handle;
	    }
	    /*
	    * Sets the DOM Element object from which the drag operation can be initiated.
	    * @param {Object} value The DOM Element object.
	    */
	    ,
	    set: function set(value) {
	      if (this._handle != value) {
	        this._handle = value;
	      }
	    }
	    /**
	    * Gets the parent DOM Element object that will define the constrains of a drag operation.
	    * @returns {Object} The DOM Element object.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * Sets the parent DOM Element object that will define the constrains of a drag operation.
	    * @param {Object} value The DOM Element object.
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	      }
	    }
	  }]);

	  return DragBehavior;
	}();

	/**
	* @private
	*/

	var InplaceEditBehavior = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the InplaceEditBehavior class.
	   * @constructor
	   */
	  function InplaceEditBehavior(control, options) {
	    var _this = this;

	    classCallCheck(this, InplaceEditBehavior);

	    if (!options) {
	      options = {};
	    }

	    this._control = control;
	    /**
	    * The DOM Element object that the InplaceEditBehavior is associated with.
	    * @type {Object}
	    * @private
	    */

	    this._target = options.element || control.element;

	    this.documentMouseDownHandler = function (e) {
	      return _this.onDocumentMouseDown(e);
	    };

	    this.mouseDownHandler = function (e) {
	      return _this.onMouseDown(e);
	    }; // Events


	    this._editStart = new controls.EventDispatcher();
	    this._editEnd = new controls.EventDispatcher();
	  }

	  createClass(InplaceEditBehavior, [{
	    key: "control",
	    get: function get() {
	      return this._control;
	    }
	  }, {
	    key: "detach",
	    value: function detach() {
	      document.removeEventListener("mousedown", this.documentMouseDownHandler);
	    }
	    /* Events */

	    /**
	    * Raises the editStart event.
	    */

	  }, {
	    key: "onEditStart",
	    value: function onEditStart() {
	      var args = {};

	      this._editStart.raiseEvent(this.control, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "editStart",
	    get: function get() {
	      return this._editStart;
	    }
	    /**
	    * Raises the editEnd event.
	    */

	  }, {
	    key: "onEditEnd",
	    value: function onEditEnd(args) {
	      this._editEnd.raiseEvent(this.control, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "editEnd",
	    get: function get() {
	      return this._editEnd;
	    }
	    /**
	    * Starts an edit operation.
	    * @private
	    */

	  }, {
	    key: "startEdit",
	    value: function startEdit() {
	      if (this.control.enabled == false || this.control.interactive == false) return;

	      if (!this.isEditing) {
	        var r = this.onEditStart();

	        if (r) {
	          this.initialRect = controls.DomUtils.getBounds(this.target, this.parent);
	          this.initialText = this.control.title;
	          this.isEditing = true;
	          this.addOverlay();
	          document.addEventListener('mousedown', this.documentMouseDownHandler);
	        }
	      }
	    }
	  }, {
	    key: "addOverlay",
	    value: function addOverlay() {
	      var _this2 = this;

	      var overlay = document.createElement("textarea");
	      overlay.value = this.initialText;
	      overlay.className = 'mfc-overlay-resize';
	      overlay.style.position = 'absolute';
	      overlay.style.top = '0px';
	      overlay.style.left = '0px';
	      overlay.style.width = this.initialRect.width + 'px';
	      overlay.style.height = this.initialRect.height + 'px';
	      overlay.style.zIndex = 2;
	      this.target.appendChild(overlay);

	      overlay.onkeydown = function (e) {
	        return _this2.inplaceKeyDown(e);
	      };

	      this.overlay = overlay;
	      var thisObj = this;
	      setTimeout(function () {
	        thisObj.overlay.focus();
	      }, 100);
	    }
	  }, {
	    key: "inplaceKeyDown",
	    value: function inplaceKeyDown(e) {
	      if (e.keyCode == 27) {
	        this.endEdit(false);
	      }

	      if (e.keyCode == 13) {
	        e.preventDefault();
	        this.endEdit(true);
	      }
	    }
	    /**
	    * Finalizes an edit operation.
	    * @param {Object} e The mouse event args data.
	    * @private
	    */

	  }, {
	    key: "endEdit",
	    value: function endEdit(accept) {
	      var newText = this.overlay.value;
	      controls.DomUtils.removeNode(this.overlay, this.overlay.parentNode);

	      if (accept) {
	        var r = this.onEditEnd({
	          text: newText,
	          oldText: this.initialText
	        });
	        if (r) this.control.title = newText;
	      }

	      this.isEditing = false;
	      document.removeEventListener('mousedown', this.documentMouseDownHandler);
	    } // Event handlers

	  }, {
	    key: "onDocumentMouseDown",
	    value: function onDocumentMouseDown(e) {
	      if (this.control.enabled == false || this.control.interactive == false) return;

	      if (!controls.DomUtils.isChildOf(e.target, this.target) && this.isEditing) {
	        this.endEdit(true);
	      }
	    } // Property getters and setters

	    /**
	    * Gets the DOM Element object that the behavior is associated with.
	    * @returns {Object} The DOM Element object.
	    */

	  }, {
	    key: "target",
	    get: function get() {
	      return this._target;
	    }
	    /**
	    * Gets the parent DOM Element object that will define the bounds of the inplace edit control.
	    * @returns {Object} The DOM Element object.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * Sets the parent DOM Element object that will define the bounds of the inplace edit control.
	    * @param {Object} value The DOM Element object.
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	      }
	    }
	  }]);

	  return InplaceEditBehavior;
	}();

	var css_248z$b = ".mfc-tooltip{\r\n    position: absolute !important;\r\n    color: #000000;\r\n    background-color: #fff;\r\n    text-align: center;\r\n    border-radius: 4px;\r\n    padding: 10px;\r\n    margin: 0px;\r\n    max-width: 300px;\r\n    word-wrap: break-word;\r\n    /*pointer-events: none;*/\r\n}\r\n.mfc-tooltip.mfc-hidden\r\n{\r\n    display: block !important;\r\n    visibility: hidden;\r\n    /*height: 0px !important;*/\r\n    opacity: 0;\r\n    transition:visibility 0s linear 0.2s,opacity 0.2s linear;\r\n}\r\n.mfc-tooltip:not(.mfc-hidden)\r\n{\r\n    display: block !important;\r\n    visibility: visible;\r\n    opacity: 1;\r\n    transition-delay:0s;\r\n    transition: opacity 0.2s linear;\r\n}\r\n.mfc-tooltip-right::after {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-top: -4px;\r\n    border-width: 4px;\r\n    border-style: solid;\r\n    border-color: transparent #fff transparent transparent;\r\n    top: 50%;\r\n    right: 100%;\r\n} \r\n\r\n.mfc-tooltip-right::before {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-top: -5px; /*one less than after, as the border of the tooltip is 1px*/\r\n    border-width: 5px;\r\n    border-style: solid;\r\n    border-color: transparent #fff transparent transparent;\r\n    top: 50%;\r\n    right: 100%;\r\n}\r\n\r\n.mfc-tooltip-left::after {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-top: -4px;\r\n    border-width: 4px;\r\n    border-style: solid;\r\n    border-color: transparent transparent transparent #fff;\r\n    top: 50%;\r\n    left: 100%;\r\n}\r\n\r\n.mfc-tooltip-left::before {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-top: -5px;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n    border-color: transparent transparent transparent #fff;\r\n    top: 50%;\r\n    left: 100%;\r\n}\r\n\r\n.mfc-tooltip-bottom::after {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-left: -4px;\r\n    border-width: 4px;\r\n    border-style: solid;\r\n    border-color: transparent transparent #fff transparent;\r\n    bottom: 100%;\r\n    left: 50%;\r\n}\r\n\r\n.mfc-tooltip-bottom::before {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-left: -5px;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n    border-color: transparent transparent #fff transparent;\r\n    bottom: 100%;\r\n    left: 50%;\r\n}\r\n\r\n.mfc-tooltip-top::after {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-left: -4px;\r\n    border-width: 4px;\r\n    border-style: solid;\r\n    border-color: #fff transparent transparent transparent;\r\n    top: 100%;\r\n    left: 50%;\r\n}\r\n\r\n.mfc-tooltip-top::before {\r\n    position: absolute;\r\n    content: \" \";\r\n    margin-left: -5px; \r\n    border-width: 5px;\r\n    border-style: solid;\r\n    border-color: #fff transparent transparent transparent;\r\n    top: 100%;\r\n    left: 50%;\r\n}";
	styleInject(css_248z$b);

	function _createSuper$A(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$A(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$A() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a popup window, containing a custom message.
	* @augments UIControl
	*/

	var Tooltip = /*#__PURE__*/function (_UIControl) {
	  inherits(Tooltip, _UIControl);

	  var _super = _createSuper$A(Tooltip);

	  /**
	   * Initializes a new instance of the Tooltip class.
	   * @constructor
	   * @param {HTMLElement} target The HTML element that will trigger the tooltip.
	   * @param {String} [text] The display text of the tooltip.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function Tooltip(target, text, componentType) {
	    var _this;

	    classCallCheck(this, Tooltip);

	    _this = _super.call(this, null, null, componentType || Tooltip);
	    _this._target = target;
	    _this._text = text;
	    _this._position = TooltipPosition.Cursor;
	    _this._trigger = TooltipTrigger.Hover;
	    _this._follow = false;
	    _this._offset = new drawing.Point(0, 0);
	    _this._left = common.Unit.empty();
	    _this._top = common.Unit.empty();
	    _this._width = common.Unit.empty();
	    _this._height = common.Unit.empty();
	    _this._visible = false;

	    _this.mouseOverHandler = function (e) {
	      return _this.onMouseOver(e);
	    };

	    _this.mouseOutHandler = function (e) {
	      return _this.onMouseOut(e);
	    };

	    _this.focusHandler = function (e) {
	      return _this.onFocus(e);
	    };

	    _this.clickHandler = function (e) {
	      return _this.onClick(e);
	    };

	    _this.mouseMoveHandler = function (e) {
	      return _this.onMouseMove(e);
	    };

	    _this.tooltipMouseMoveHandler = function (e) {
	      return _this.onTooltipMouseMove(e);
	    };

	    _this.tooltipMouseDownHandler = function (e) {
	      return _this.onTooltipMouseDown(e);
	    };

	    _this.tooltipClickHandler = function (e) {
	      return _this.onTooltipClick(e);
	    };

	    _this.content = new TemplatedItem();
	    _this._tooltipShowing = new controls.EventDispatcher();
	    _this._tooltipShow = new controls.EventDispatcher();
	    _this._tooltipHiding = new controls.EventDispatcher();
	    _this._tooltipHide = new controls.EventDispatcher();
	    return _this;
	  }
	  /**
	  * Control.detach override.
	  */


	  createClass(Tooltip, [{
	    key: "detach",
	    value: function detach() {
	      if (this.trigger == TooltipTrigger.Hover) {
	        this.target.removeEventListener('mouseover', this.mouseOverHandler);
	        this.target.removeEventListener('mouseout', this.mouseOutHandler);
	        this.element.removeEventListener('mouseout', this.mouseOutHandler);
	      } else if (this.trigger == TooltipTrigger.Click) {
	        this.target.removeEventListener('click', this.clickHandler);
	      } else if (this.trigger == TooltipTrigger.Focus) {
	        this.target.removeEventListener('focus', this.focusHandler);
	        this.target.removeEventListener('blur', this.mouseOutHandler);
	      }

	      if (this.position == TooltipPosition.Cursor && this._follow) this.target.removeEventListener('mousemove', this.mouseMoveHandler);
	      this.element.removeEventListener('mousemove', this.tooltipMouseMoveHandler);
	      this.element.removeEventListener('mousedown', this.tooltipMouseDownHandler);
	      this.element.removeEventListener('click', this.tooltipClickHandler);

	      _get$1(_getPrototypeOf$1(Tooltip.prototype), "detach", this).call(this);

	      document.body.removeChild(this.element);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (this.trigger == TooltipTrigger.Hover) {
	        this.target.addEventListener('mouseover', this.mouseOverHandler);
	        this.target.addEventListener('mouseout', this.mouseOutHandler);
	        this.element.addEventListener('mouseout', this.mouseOutHandler);
	      } else if (this.trigger == TooltipTrigger.Click) {
	        this.target.addEventListener('click', this.clickHandler);
	      } else if (this.trigger == TooltipTrigger.Focus) {
	        this.target.addEventListener('focus', this.focusHandler);
	        this.target.addEventListener('blur', this.mouseOutHandler);
	      }

	      if (this.position == TooltipPosition.Cursor && this._follow) this.target.addEventListener('mousemove', this.mouseMoveHandler);
	      this.element.addEventListener('mousemove', this.tooltipMouseMoveHandler);
	      this.element.addEventListener('mousedown', this.tooltipMouseDownHandler);
	      this.element.addEventListener('click', this.tooltipClickHandler);

	      _get$1(_getPrototypeOf$1(Tooltip.prototype), "attach", this).call(this);
	    }
	    /**
	    * Control.render override.
	    */

	  }, {
	    key: "render",
	    value: function render() {
	      if (this.loaded) this.detach();
	      document.body.appendChild(this.draw());
	      this.attach();
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Tooltip.prototype), "draw", this).call(this);

	      if (this.template) {
	        var c = this.content.drawContent();

	        this._element.appendChild(c);
	      } else if (this.text) {
	        this._element.innerText = this.text;
	      }

	      controls.DomUtils.addCssClass(this._element, "mfc-tooltip");
	      this._element.style.zIndex = controls.DomUtils.getMaxZIndex() + 1;
	      return this._element;
	    } // Properties

	    /**
	    * Gets or sets the text of this tooltip.
	    * @type {String} 
	    * @summary The text.
	    */

	  }, {
	    key: "text",
	    get: function get() {
	      return this._text;
	    },
	    set: function set(value) {
	      if (this._text != value) {
	        var oldValue = this._text;
	        this._text = value;
	        this.onPropertyChanged('text', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the tooltip content template.
	    * @type {String} 
	    * @summary An HTML string representing the content template.
	    */

	  }, {
	    key: "template",
	    get: function get() {
	      return this.content.template;
	    },
	    set: function set(value) {
	      this.content.template = value;
	    }
	    /**
	    * Gets the target element.
	    * @type {HTMLElement} 
	    * @summary The target element.
	    */

	  }, {
	    key: "target",
	    get: function get() {
	      return this._target;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._target != value) {
	        var oldValue = this._target;
	        this._target = value;
	        this.onPropertyChanged('target', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the position of the tooltip.
	    * @type {TooltipPosition} 
	    * @summary The position.
	    */

	  }, {
	    key: "position",
	    get: function get() {
	      return this._position;
	    },
	    set: function set(value) {
	      if (this._position != value) {
	        var oldValue = this._position;
	        this._position = value;
	        this.onPropertyChanged('position', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the event that shows the tooltip.
	    * @type {TooltipTrigger} 
	    * @summary One of the TooltipTrigger enumeration values.
	    */

	  }, {
	    key: "trigger",
	    get: function get() {
	      return this._trigger;
	    },
	    set: function set(value) {
	      if (this._trigger != value) {
	        var oldValue = this._trigger;
	        this._trigger = value;
	        this.onPropertyChanged('trigger', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the tooltip will follow the mouse cursor.
	    * @type {Boolean} 
	    * @summary true if the tooltip will follow the cursor, otherwise false.
	    */

	  }, {
	    key: "follow",
	    get: function get() {
	      return this._follow;
	    },
	    set: function set(value) {
	      this._follow = value;
	    }
	    /**
	    * Gets or sets the offset of the tooltip.
	    * @type {Point} 
	    * @summary A Point instance representing the horizontal and vertical offset.
	    */

	  }, {
	    key: "offset",
	    get: function get() {
	      return this._offset;
	    },
	    set: function set(value) {
	      this._offset = value;
	    }
	    /**
	    * Shows the tooltip.
	    * @param {Point} [position] The point at which to display the tooltip if its position is set to TooltipPosition.Cursor.
	    */

	  }, {
	    key: "show",
	    value: function show(position) {
	      var oldValue = this.visible;
	      var args = new ControlModifyingEventArgs(this, {
	        visible: {
	          oldValue: oldValue,
	          newValue: true
	        }
	      });
	      var r = this.raiseShowing(args);

	      if (r) {
	        this.doShow(position);
	        args = new ControlModifiedEventArgs(this, {
	          visible: {
	            oldValue: oldValue,
	            newValue: this.visible
	          }
	        });
	        this.raiseShow(args);
	      }
	    }
	  }, {
	    key: "doShow",
	    value: function doShow(point) {
	      var position = this._position;
	      if (this.tryShow(position, point)) return;
	      var prefs = [TooltipPosition.Right, TooltipPosition.Top, TooltipPosition.Bottom, TooltipPosition.Cursor];
	      if (this._position == TooltipPosition.Right) prefs = [TooltipPosition.Left, TooltipPosition.Top, TooltipPosition.Bottom, TooltipPosition.Cursor];
	      if (this._position == TooltipPosition.Top) prefs = [TooltipPosition.Bottom, TooltipPosition.Left, TooltipPosition.Right, TooltipPosition.Cursor];
	      if (this._position == TooltipPosition.Bottom) prefs = [TooltipPosition.Top, TooltipPosition.Left, TooltipPosition.Right, TooltipPosition.Cursor];

	      for (var i = 0; i < prefs.length; i++) {
	        if (this.tryShow(prefs[i], point)) return;
	      } // show in center of page


	      var vp = new drawing.Rect(controls.DomUtils.getScrollXY().scrollLeft, controls.DomUtils.getScrollXY().scrollTop, controls.DomUtils.getBodySize().width, controls.DomUtils.getBodySize().height);
	      var c = controls.DomUtils.getBounds(this.element);
	      controls.DomUtils.setLocation(this.element, new drawing.Point(vp.center().x - c.width / 2, vp.center().y - c.height / 2));
	    }
	  }, {
	    key: "tryShow",
	    value: function tryShow(position, point) {
	      var b = controls.DomUtils.getRelativeBounds(this.target, document.body);
	      this.visible = true;
	      var c = controls.DomUtils.getBounds(this.element); // use fixed dimensions in picker dropdowns

	      if (!this.width.isEmpty) c.width = this.width.value;
	      if (!this.height.isEmpty) c.height = this.height.value;
	      var l;

	      switch (position) {
	        case TooltipPosition.Top:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y - c.height - 10);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-top");
	          break;

	        case TooltipPosition.Left:
	          l = new drawing.Point(b.x - c.width - 10, b.y + b.height / 2 - c.height / 2);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-left");
	          break;

	        case TooltipPosition.Bottom:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y + b.height + 10);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-bottom");
	          break;

	        case TooltipPosition.Right:
	          l = new drawing.Point(b.x + b.width + 10, b.y + b.height / 2 - c.height / 2);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-right");
	          break;

	        case TooltipPosition.Cursor:
	          if (!point) point = new drawing.Point(0, 0);
	          l = new drawing.Point(b.x + point.x, b.y + point.y);
	          break;

	        case TooltipPosition.Center:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y + b.height / 2 - c.height / 2);
	          break;
	      }

	      var s = controls.DomUtils.getScrollXY();
	      var c1 = new drawing.Rect(l.x + this._offset.x, l.y + this._offset.y, c.width, c.height);
	      var vp = new drawing.Rect(s.scrollLeft, s.scrollTop, controls.DomUtils.getBodySize().width, controls.DomUtils.getBodySize().height);

	      if (vp.contains(c1)) {
	        var p = c1.topLeft();
	        controls.DomUtils.setLocation(this.element, p);
	        return true;
	      }

	      return false;
	    }
	    /**
	    * Shows the tooltip without raising events.
	    */

	  }, {
	    key: "doShow1",
	    value: function doShow1(position) {
	      var b = controls.DomUtils.getRelativeBounds(this.target, document.body);
	      this.visible = true;
	      var c = controls.DomUtils.getBounds(this.element);
	      var l;

	      switch (this._position) {
	        case TooltipPosition.Top:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y - c.height - 10);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-top");
	          break;

	        case TooltipPosition.Left:
	          l = new drawing.Point(b.x - c.width - 10, b.y + b.height / 2 - c.height / 2);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-left");
	          break;

	        case TooltipPosition.Bottom:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y + b.height + 10);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-bottom");
	          break;

	        case TooltipPosition.Right:
	          l = new drawing.Point(b.x + b.width + 10, b.y + b.height / 2 - c.height / 2);
	          controls.DomUtils.addCssClass(this._element, "mfc-tooltip-right");
	          break;

	        case TooltipPosition.Cursor:
	          if (!position) position = new drawing.Point(0, 0);
	          l = new drawing.Point(b.x + position.x, b.y + position.y);
	          break;

	        case TooltipPosition.Center:
	          l = new drawing.Point(b.x + b.width / 2 - c.width / 2, b.y + b.height / 2 - c.height / 2);
	          break;
	      }

	      var s = controls.DomUtils.getScrollXY();
	      var c1 = new drawing.Rect(l.x + this._offset.x, l.y + this._offset.y, c.width, c.height);
	      var vp = new drawing.Rect(s.scrollLeft, s.scrollTop, controls.DomUtils.getBodySize().width, controls.DomUtils.getBodySize().height);

	      if (vp.contains(c1)) {
	        var p = c1.topLeft();
	        controls.DomUtils.setLocation(this.element, p);
	      } else {
	        this.visible = false;
	        this._position = TooltipPosition.Top;
	        this.doShow(position);
	      }
	    }
	    /**
	    * Hides the tooltip.
	    */

	  }, {
	    key: "hide",
	    value: function hide() {
	      var oldValue = this.visible;
	      var args = new ControlModifyingEventArgs(this, {
	        visible: {
	          oldValue: oldValue,
	          newValue: false
	        }
	      });
	      var r = this.raiseHiding(args);

	      if (r) {
	        this.doHide();
	        args = new ControlModifiedEventArgs(this, {
	          visible: {
	            oldValue: oldValue,
	            newValue: this.visible
	          }
	        });
	        this.raiseHide(args);
	      }
	    }
	    /**
	    * Hides the tooltip without raising events.
	    */

	  }, {
	    key: "doHide",
	    value: function doHide() {
	      this.visible = false;
	    }
	    /**
	    * Toggles the tooltip's visibility.
	    */

	  }, {
	    key: "toggle",
	    value: function toggle() {
	      this.visible = !this.visible;
	    } // Events

	    /**
	    * Raises the showing event.
	    * @private
	    */

	  }, {
	    key: "raiseShowing",
	    value: function raiseShowing(args) {
	      this._tooltipShowing.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the tooltip is showing.
	    * @event tooltipShowing
	    * @type {EventDispatcher}
	    * @property {Tooltip} sender
	    * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "tooltipShowing",
	    get: function get() {
	      return this._tooltipShowing;
	    }
	    /**
	    * Raises the show event.
	    * @private
	    */

	  }, {
	    key: "raiseShow",
	    value: function raiseShow(args) {
	      this._tooltipShow.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the tooltip is shown.
	    * @event tooltipShow
	    * @type {EventDispatcher}
	    * @property {Tooltip} sender
	    * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "tooltipShow",
	    get: function get() {
	      return this._tooltipShow;
	    }
	    /**
	    * Raises the hiding event.
	    * @private
	    */

	  }, {
	    key: "raiseHiding",
	    value: function raiseHiding(args) {
	      this._tooltipHiding.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the tooltip is hiding.
	    * @event tooltipHiding
	    * @type {EventDispatcher}
	    * @property {Tooltip} sender
	    * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "tooltipHiding",
	    get: function get() {
	      return this._tooltipHiding;
	    }
	    /**
	    * Raises the hide event.
	    * @private
	    */

	  }, {
	    key: "raiseHide",
	    value: function raiseHide(args) {
	      this._tooltipHide.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the tooltip is hidden.
	    * @event tooltipHide
	    * @type {EventDispatcher}
	    * @property {Tooltip} sender
	    * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "tooltipHide",
	    get: function get() {
	      return this._tooltipHide;
	    } // Event Handlers

	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name == "text") {
	        if (this.loaded) this._element.innerText = newValue;
	      }

	      _get$1(_getPrototypeOf$1(Tooltip.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * Handles the mouseover event.
	    * @private
	    */

	  }, {
	    key: "onMouseOver",
	    value: function onMouseOver(e) {
	      if (this.enabled) {
	        if (e.relatedTarget != this.element) {
	          var cursor = controls.DomUtils.getCursorPosition(e, this.target);
	          this.show(cursor);
	        }
	      }
	    }
	    /**
	    * Handles the mouseout event.
	    * @private
	    */

	  }, {
	    key: "onMouseOut",
	    value: function onMouseOut(e) {
	      if (e.relatedTarget != this.element && e.relatedTarget != this.target) {
	        this.hide();
	      }
	    }
	    /**
	    * Handles the focus event.
	    * @private
	    */

	  }, {
	    key: "onFocus",
	    value: function onFocus(e) {
	      if (this.enabled) this.show();
	    }
	    /**
	    * Handles the click event.
	    * @private
	    */

	  }, {
	    key: "onClick",
	    value: function onClick(e) {
	      if (this.enabled && !this.visible) {
	        var cursor = controls.DomUtils.getCursorPosition(e, this.target);
	        this.show(cursor);
	      } else this.hide();
	    }
	  }, {
	    key: "onMouseMove",
	    value: function onMouseMove(e) {
	      if (this.enabled && this.visible) {
	        var cursor = controls.DomUtils.getCursorPosition(e, this.target);
	        this.doShow(cursor);
	      }
	    }
	  }, {
	    key: "onTooltipMouseMove",
	    value: function onTooltipMouseMove(e) {//DomUtils.eventHandled(e || window.event);
	    }
	  }, {
	    key: "onTooltipMouseDown",
	    value: function onTooltipMouseDown(e) {
	      e.preventDefault();
	    }
	  }, {
	    key: "onTooltipClick",
	    value: function onTooltipClick(e) {
	      if (this.enabled && this.visible) this.hide();
	    }
	  }]);

	  return Tooltip;
	}(UIControl);

	var css_248z$a = ".mfc-listview {\r\n    display: inline-block;\r\n    position: relative;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-listview>ul {\r\n    position: relative;\r\n    list-style-type: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    overflow: hidden;\r\n    display: flex;\r\n}\r\n\r\n.mfc-listview.mfc-listview-horizontal {\r\n    /* width:100%;*/\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-listview.mfc-listview-vertical {\r\n    /* height:100%;   */\r\n    overflow-y: auto;\r\n}\r\n\r\n.mfc-listview.mfc-listview-horizontal>ul {\r\n    height: 100%;\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-listview.mfc-listview-vertical>ul {\r\n    flex-direction: column;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item {\r\n    position: relative;\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item>div {\r\n    display: flex;\r\n    white-space: nowrap;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    flex: 1 1 100%;\r\n    align-items: center;\r\n    height: 100%;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item a {\r\n    cursor: pointer;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item img {\r\n    pointer-events: none;\r\n    vertical-align: middle;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item .mfc-templateditem {\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\n.mfc-listview.mfc-listview-collapsible ul {\r\n    height: 0;\r\n}\r\n\r\n.mfc-listview.mfc-listview-collapsible:hover ul {\r\n    height: 100%;\r\n}\r\n\r\n.mfc-listview.mfc-listview-collapsible::after {\r\n    content: \" \";\r\n    position: absolute;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n}\r\n\r\n.mfc-listview.mfc-listview-horizontal.mfc-listview-collapsible::after {\r\n    top: 0;\r\n    left: 50%;\r\n    border-color: #fff transparent transparent transparent;\r\n}\r\n\r\n.mfc-listview.mfc-listview-vertical.mfc-listview-collapsible::after {\r\n    top: 50%;\r\n    right: 0;\r\n    border-color: transparent #fff transparent transparent;\r\n}\r\n\r\n.mfc-listview .mfc-listview-item.mfc-selected {\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.mfc-listview .mfc-listview-item.mfc-disabled {\r\n    opacity: 0.65;\r\n    cursor: not-allowed;\r\n}\r\n\r\n.mfc-listview .mfc-dropHolder {\r\n    position: relative;\r\n}\r\n\r\n.mfc-listview .mfc-dropHolder::after {\r\n    content: \" \";\r\n    position: absolute;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n}\r\n\r\n.mfc-listview.mfc-listview-horizontal .mfc-dropHolder::after {\r\n    left: -5px;\r\n    top: 0;\r\n    border-color: #000 transparent transparent transparent;\r\n}\r\n\r\n.mfc-listview.mfc-listview-vertical .mfc-dropHolder::after {\r\n    left: 0;\r\n    top: -5px;\r\n    border-color: transparent transparent transparent #000;\r\n}\r\n\r\n.mfc-listview .mfc-indent {\r\n    display: inline-block;\r\n    width: 20px;\r\n    height: 20px;\r\n}";
	styleInject(css_248z$a);

	function _createSuper$z(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$z(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$z() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class A base class for UI controls, which serve as a container for a list of items.
	* @augments UIControl
	*/

	var ListContainer = /*#__PURE__*/function (_UIControl) {
	  inherits(ListContainer, _UIControl);

	  var _super = _createSuper$z(ListContainer);

	  /**
	   * Initializes a new instance of the ListContainer class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Object} [renderer] Optional.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function ListContainer(element, renderer, componentType) {
	    var _this;

	    classCallCheck(this, ListContainer);

	    _this = _super.call(this, element, null, componentType);
	    _this._items = new commonCollections.ObservableCollection();
	    _this._itemsChanging = new controls.EventDispatcher();
	    _this._itemsChanged = new controls.EventDispatcher();

	    _this._items.collectionChanging.addEventListener(function (sender, args) {
	      _this.onItemsChanging(sender, args);
	    });

	    _this._items.collectionChanged.addEventListener(function (sender, args) {
	      _this.onItemsChanged(sender, args);
	    });

	    _this._selection = new commonCollections.ObservableCollection();
	    _this._selectionChanging = new controls.EventDispatcher();
	    _this._selectionChanged = new controls.EventDispatcher();

	    _this._selection.collectionChanging.addEventListener(function (sender, args) {
	      _this.onSelectionChanging(sender, args);
	    });

	    _this._selection.collectionChanged.addEventListener(function (sender, args) {
	      _this.onSelectionChanged(sender, args);
	    });

	    _this._orientation = Orientation.Vertical;
	    _this._allowMultipleSelection = true;
	    _this._allowDrag = true;
	    _this._allowDrop = true;
	    _this._allowAutoSearch = false;
	    _this._allowInplaceEdit = false;
	    _this._itemSize = common.Unit.empty();
	    _this._searchString = "";
	    _this.renderer = renderer || new ListRenderer();
	    _this.renderer.list = assertThisInitialized$1(_this);

	    _this._itemPropertyChangedHandler = function (sender, args) {
	      _this.onItemPropertyChanged(sender, args);
	    };

	    _this._itemDraw = new controls.EventDispatcher();

	    _this._itemDrawHandler = function (sender, args) {
	      _this.onItemDraw(sender, args);
	    };

	    _this._itemMouseEnter = new controls.EventDispatcher();

	    _this._itemMouseEnterHandler = function (sender, args) {
	      _this.onItemMouseEnter(sender, args);
	    };

	    _this._itemMouseLeave = new controls.EventDispatcher();

	    _this._itemMouseLeaveHandler = function (sender, args) {
	      _this.onItemMouseLeave(sender, args);
	    };

	    _this._itemMouseDown = new controls.EventDispatcher();

	    _this._itemMouseDownHandler = function (sender, args) {
	      _this.onItemMouseDown(sender, args);
	    };

	    _this._itemClick = new controls.EventDispatcher();

	    _this._itemClickHandler = function (sender, args) {
	      _this.onItemClick(sender, args);
	    };

	    _this._itemDoubleClick = new controls.EventDispatcher();

	    _this._itemDoubleClickHandler = function (sender, args) {
	      _this.onItemDoubleClick(sender, args);
	    };

	    _this._itemDragStart = new controls.EventDispatcher();
	    _this._itemDrag = new controls.EventDispatcher();
	    _this._itemDragEnd = new controls.EventDispatcher();

	    _this._itemDragStartHandler = function (sender, args) {
	      _this.onItemDragStart(sender, args);
	    };

	    _this._itemDragHandler = function (sender, args) {
	      _this.onItemDrag(sender, args);
	    };

	    _this._itemDragEndHandler = function (sender, args) {
	      _this.onItemDragEnd(sender, args);
	    };

	    _this._itemDrop = new controls.EventDispatcher();
	    _this._dragOver = new controls.EventDispatcher();
	    _this._dragDrop = new controls.EventDispatcher();
	    _this._itemEditStart = new controls.EventDispatcher();
	    _this._itemEditEnd = new controls.EventDispatcher();

	    _this._itemEditStartHandler = function (sender, args) {
	      _this.onItemEditStart(sender, args);
	    };

	    _this._itemEditEndHandler = function (sender, args) {
	      _this.onItemEditEnd(sender, args);
	    };

	    _this._mouseOverHandler = function (e) {
	      return _this.onMouseOver(e);
	    };

	    _this._mouseUpHandler = function (e) {
	      return _this.onMouseUp(e);
	    };

	    return _this;
	  }
	  /**
	  * Returns a reference to the container's content element.
	  * @type {HTMLUListElement}
	  * @summary A reference to the container's content element.
	  */


	  createClass(ListContainer, [{
	    key: "content",
	    get: function get() {
	      return this.getContent();
	    }
	  }, {
	    key: "getContent",
	    value: function getContent() {
	      if (!this.Dom.content) {
	        this.Dom.content = this.getElement().querySelector("ul:first-child");
	      }

	      return this.Dom.content;
	    }
	    /**
	    * Control.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this.renderer.attachItemsFromParent) {
	        this.items.forEach(function (item) {
	          this.detachItem(item);
	          item.detach();
	        }.bind(this));
	      }

	      this._element.removeEventListener('mouseover', this._mouseOverHandler);

	      this._element.removeEventListener('mouseup', this._mouseUpHandler);

	      _get$1(_getPrototypeOf$1(ListContainer.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (this.renderer.attachItemsFromParent) {
	        this.items.forEach(function (item) {
	          item.attach();
	          this.attachItem(item);
	        }.bind(this));
	      }

	      if (this.allowDrag) {
	        this._dragPopup = new Tooltip(document.body);
	        this._dragPopup.cssClass = "mfc-drag-item";
	        this._dragPopup.trigger = TooltipTrigger.None;
	        this._dragPopup.follow = true;
	        this._dragPopup._offset = new drawing.Point(10, 10);
	      }

	      this._element.addEventListener('mouseover', this._mouseOverHandler);

	      this._element.addEventListener('mouseup', this._mouseUpHandler);

	      _get$1(_getPrototypeOf$1(ListContainer.prototype), "attach", this).call(this);
	    }
	    /**
	    * Detaches event handlers from a child item.
	    * @private
	    */

	  }, {
	    key: "detachItem",
	    value: function detachItem(item) {
	      item._propertyChanged.removeEventListener(this._itemPropertyChangedHandler);

	      item._mouseEnter.removeEventListener(this._itemMouseEnterHandler);

	      item._mouseLeave.removeEventListener(this._itemMouseLeaveHandler);

	      item._mouseDown.removeEventListener(this._itemMouseDownHandler);

	      item._click.removeEventListener(this._itemClickHandler);

	      item._doubleClick.removeEventListener(this._itemDoubleClickHandler);

	      if (item.dragBehavior) {
	        item.dragBehavior.dragStart.removeEventListener(this._itemDragStartHandler);
	        item.dragBehavior.drag.removeEventListener(this._itemDragHandler);
	        item.dragBehavior.dragEnd.removeEventListener(this._itemDragEndHandler);
	        item.dragBehavior.detach();
	        delete item.dragBehavior;
	      }

	      if (item.inplaceEditBehavior) {
	        item.inplaceEditBehavior.editStart.removeEventListener(this._itemEditStartHandler);
	        item.inplaceEditBehavior.editEnd.removeEventListener(this._itemEditEndHandler);
	        item.inplaceEditBehavior.detach();
	        delete item.inplaceEditBehavior;
	      }
	    }
	    /**
	    * Attaches event handlers to a child item.
	    * @private
	    */

	  }, {
	    key: "attachItem",
	    value: function attachItem(item) {
	      item._propertyChanged.addEventListener(this._itemPropertyChangedHandler);

	      item._mouseEnter.addEventListener(this._itemMouseEnterHandler);

	      item._mouseLeave.addEventListener(this._itemMouseLeaveHandler);

	      item._mouseDown.addEventListener(this._itemMouseDownHandler);

	      item._click.addEventListener(this._itemClickHandler);

	      item._doubleClick.addEventListener(this._itemDoubleClickHandler);

	      if (this.allowDrag) {
	        if (!item.dragBehavior) {
	          item.dragBehavior = new DragBehavior(item, {
	            element: item.dragElement,
	            parent: this.element,
	            handle: item.dragHandle,
	            threshold: 5
	          });
	          item.dragBehavior.dragStart.addEventListener(this._itemDragStartHandler);
	          item.dragBehavior.drag.addEventListener(this._itemDragHandler);
	          item.dragBehavior.dragEnd.addEventListener(this._itemDragEndHandler);
	        }
	      }

	      if (this.allowInplaceEdit && item.titleElement) {
	        if (!item.inplaceEditBehavior) {
	          item.inplaceEditBehavior = new InplaceEditBehavior(item, {
	            element: item.titleElement,
	            parent: this.element
	          });
	          item.inplaceEditBehavior.editStart.addEventListener(this._itemEditStartHandler);
	          item.inplaceEditBehavior.editEnd.addEventListener(this._itemEditEndHandler);
	        }
	      }
	    }
	    /**
	    * Draws and attaches an item.
	    * @private
	    */

	  }, {
	    key: "_addItem",
	    value: function _addItem(item, index) {
	      item.parent = this;
	      if (item.dataIndex == undefined) item.dataIndex = this.getItemIndex();

	      item._itemDraw.addEventListener(this._itemDrawHandler);

	      if (this.loaded) {
	        //  var element = item.draw();
	        //   this.content.insertBefore(element, this.content.childNodes[index]);
	        this.renderer.drawItem(item, index);

	        if (this.renderer.attachItemsFromParent) {
	          item.attach();
	          this.attachItem(item);
	        }
	      }
	    }
	    /**
	    * Detaches and removes an item.
	    * @private
	    */

	  }, {
	    key: "_removeItem",
	    value: function _removeItem(item, index) {
	      delete item.parent;

	      item._itemDraw.removeEventListener(this._itemDrawHandler);

	      if (item.loaded) {
	        if (this.renderer.attachItemsFromParent) {
	          this.detachItem(item);
	          item.detach();
	        }

	        this.renderer.removeItem(item); // DomUtils.removeNode(item.element, item.element.parentNode);
	      }
	    }
	    /**
	    * Redraws and reattaches an item. 
	    * @private
	    */

	  }, {
	    key: "reattachItem",
	    value: function reattachItem(item) {
	      if (item.loaded) {
	        this.detachItem(item);
	        item.detach();
	        this.renderer.redrawItem(item); //   var oldElement = item.element;
	        //   if (item.element.parentNode)
	        //        item.element.parentNode.replaceChild(item.draw(), oldElement);

	        item.attach();
	        this.attachItem(item);
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getItemIndex",
	    value: function getItemIndex() {
	      if (this.items.count() == 1) {
	        return this.items.first().dataIndex ? this.items.first().dataIndex + 1 : 0;
	      }

	      var max = this.items.max(function (i) {
	        return i.dataIndex || 0;
	      });
	      return max + 1;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getDataIndexItem",
	    value: function getDataIndexItem(dataIndex) {
	      return this.items.where(function (item) {
	        return item.dataIndex == dataIndex;
	      }).first();
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getDataItem",
	    value: function getDataItem(data) {
	      return this.items.where(function (item) {
	        return item.data == data;
	      }).first();
	    }
	    /**
	    * Gets the collection of items as a flat list.
	    * @type {List} 
	    * @summary The list of items.
	    */

	  }, {
	    key: "flatItems",
	    get: function get() {
	      return this.items;
	    }
	    /**
	    * Gets the collection of loaded items as a flat list.
	    * @type {List} 
	    * @summary The list of loaded items.
	    */

	  }, {
	    key: "loadedItems",
	    get: function get() {
	      return this.items;
	    } // Properties

	    /**
	    * Gets the collection of items, displayed in the view.
	    * @type {ObservableCollection} 
	    * @summary The collection of items.
	    */

	  }, {
	    key: "items",
	    get: function get() {
	      return this._items;
	    }
	    /**
	    * Gets the collection of currently selected items.
	    * @type {ObservableCollection} 
	    * @summary The collection of selected items.
	    */

	  }, {
	    key: "selection",
	    get: function get() {
	      return this._selection;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "activeIndex",
	    get: function get() {
	      if (this._activeItem) return this.loadedItems.indexOfItem(this._activeItem);
	      return -1;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (value > -1 && value < this.loadedItems.count()) this.activeItem = this.loadedItems.items()[value];
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "activeItem",
	    get: function get() {
	      return this._activeItem;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      this.renderer.toggleActive(value); // for (var i = 0, l = this.loadedItems.count(); i < l; i++) {
	      //     DomUtils.removeCssClass(this.loadedItems._items[i].element, "mfc-active");
	      // }
	      // DomUtils.addCssClass(value.element, "mfc-active");

	      this._activeItem = value;
	    }
	    /**
	    * Gets or sets a value indicating whether users are allowed to select more than one item at a time.
	    * @type {Boolean} 
	    * @summary true if multiple items can be selected, otherwise false.
	    */

	  }, {
	    key: "allowMultipleSelection",
	    get: function get() {
	      return this._allowMultipleSelection;
	    },
	    set: function set(value) {
	      if (this._allowMultipleSelection != value) {
	        this._allowMultipleSelection = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether drag and drop capabilities are enabled.
	    * @type {Boolean} 
	    * @summary true if drag and drop is enabled, otherwise false.
	    */

	  }, {
	    key: "allowDrag",
	    get: function get() {
	      return this._allowDrag;
	    },
	    set: function set(value) {
	      if (this._allowDrag != value) {
	        this._allowDrag = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the control can be used as a drop target.
	    * @type {Boolean} 
	    * @summary true if items can be dropped, otherwise false.
	    */

	  }, {
	    key: "allowDrop",
	    get: function get() {
	      return this._allowDrop;
	    },
	    set: function set(value) {
	      if (this._allowDrop != value) {
	        this._allowDrop = value;
	      }
	    }
	    /**
	    * Gets or sets the ListItem instance that can be dropped.
	    * @type {ListItem} 
	    * @summary A ListItem instance.
	    */

	  }, {
	    key: "acceptDrop",
	    get: function get() {
	      return this._acceptDrop;
	    },
	    set: function set(value) {
	      if (this._acceptDrop != value) {
	        this._acceptDrop = value;

	        if (value == null) {
	          if (this._dropTarget) controls.DomUtils.removeNode(this._dropTarget.holder, this._dropTarget.holder.parentNode);
	        }
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether users are allowed to perform search by typing.
	    * @type {Boolean} 
	    * @summary true if auto search is enabled, otherwise false.
	    */

	  }, {
	    key: "allowAutoSearch",
	    get: function get() {
	      return this._allowAutoSearch;
	    },
	    set: function set(value) {
	      if (this._allowAutoSearch != value) {
	        this._allowAutoSearch = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether users are allowed to inplace edit items' titles.
	    * @type {Boolean} 
	    * @summary true if inplace editing is enabled, otherwise false.
	    */

	  }, {
	    key: "allowInplaceEdit",
	    get: function get() {
	      return this._allowInplaceEdit;
	    },
	    set: function set(value) {
	      var _this2 = this;

	      if (this._allowInplaceEdit != value) {
	        this._allowInplaceEdit = value;
	        this.items.forEach(function (item) {
	          return _this2.reattachItem(item);
	        });
	      }
	    }
	    /**
	    * Gets or sets a value indicating how to arrange child items.
	    * @type {Orientation} 
	    * @summary the orientation of the control.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return this._orientation;
	    },
	    set: function set(value) {
	      if (this._orientation != value) {
	        var oldValue = this._orientation;
	        this._orientation = value;
	        this.onPropertyChanged('orientation', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the size of the items.
	    * @type {Unit} 
	    * @summary The size.
	    */

	  }, {
	    key: "itemSize",
	    get: function get() {
	      return this._itemSize;
	    },
	    set: function set(value) {
	      if (this._itemSize != value) {
	        var oldValue = this._itemSize;
	        this._itemSize = value;
	        this.onPropertyChanged('itemSize', oldValue, value);
	      }
	    }
	    /**
	     * Selects an item.
	     * @param {ListItem} [item] The item to select.
	     * @param {Number} [index] The index of the item to select.
	     * @param {Boolean} [single] True to clear existing selection, otherwise false to add the item to the existing selection.
	     */

	  }, {
	    key: "selectItem",
	    value: function selectItem(item, index, single) {
	      if (!item) {
	        if (index != undefined) item = this.items.items()[index];
	      }

	      if (item) {
	        if (!this._allowMultipleSelection || single) {
	          if (this._selection.count() != 1 || this._selection.count() == 1 && !this._selection.contains(item)) this._selection.clear();
	        }

	        if (!this._selection.contains(item)) this._selection.add(item);
	      }
	    }
	    /**
	     * Deselects an item.
	     * @param {ListItem} item The item to deselect.
	     */

	  }, {
	    key: "deselectItem",
	    value: function deselectItem(item) {
	      if (!item) return;

	      if (this._selection.contains(item)) {
	        this._selection.remove(item);
	      }
	    }
	    /**
	     * Gets the item at the specified point.
	     * @param {Point} point The point to check.
	     * @returns {ListItem} The item at the specified point.
	     */

	  }, {
	    key: "getItemAt",
	    value: function getItemAt(point) {
	      for (var i = 0; i < this.items.count(); i++) {
	        var b = controls.DomUtils.getBounds(this.items._items[i].element, this.content);
	        var r = new drawing.Rect(b.x, b.y, b.width, b.height);

	        if (r.containsPoint(point)) {
	          return this.items._items[i];
	        }
	      }

	      return null;
	    }
	    /**
	     * Gets the drop target at the specified point.
	     * @private
	     */

	  }, {
	    key: "getDropTargetAt",
	    value: function getDropTargetAt(point) {
	      for (var i = 0; i < this.items.count(); i++) {
	        if (this.items._items[i].interactive) {
	          var b = controls.DomUtils.getBounds(this.items._items[i].element, this.element);
	          var r = new drawing.Rect(b.x, b.y, b.width, b.height);

	          if (r.containsPoint(point)) {
	            var h = r.clone();
	            if (this.orientation == Orientation.Vertical) h.height = r.height / 2;else h.width = r.width / 2;
	            return {
	              element: this.items._items[i].element,
	              item: this.items._items[i],
	              position: h.containsPoint(point) ? -1 : 1
	            };
	          }
	        }
	      }

	      if (this.rect.containsPoint(point)) {
	        if (this.items.count() == 0) return {
	          element: this.element,
	          position: 0
	        };
	        if (this.items.last().interactive) return {
	          element: this.items.last().element,
	          item: this.items.last(),
	          position: 1
	        };
	      }

	      return null;
	    }
	  }, {
	    key: "autoSearch",
	    value: function autoSearch(searchString) {
	      var i = 0;
	      var row = Math.max(this.activeIndex, 0);

	      if (this.activeItem) {
	        var d = this.activeItem.title.toLowerCase();

	        if (d.startsWith(searchString)) {
	          row = this.activeIndex + 1;
	        }
	      }

	      var c = this.items.count();

	      while (i < c) {
	        if (row == c) {
	          row = 0;
	        }

	        var d = this.items.items()[row].title.toLowerCase();

	        if (d.startsWith(searchString)) {
	          var item = this.items.items()[row];
	          this.selectItem(item, true);
	          this.activeItem = item;
	          controls.DomUtils.keepInView(item.element, this.element);
	          return;
	        }

	        i += 1;
	        row += 1;
	      }
	    } // Serialization

	    /**
	     * Loads items from a data object.
	     * @param {Object} data The object containing the items data.
	     */

	  }, {
	    key: "fromObject",
	    value: function fromObject(data) {
	      this.items.clear();

	      for (var key in data) {
	        var obj = data[key];
	        var item = new ListItem();
	        item.fromJson(obj);
	        this.items.add(item);

	        if (obj.selected) {
	          if (!this._selection.contains(item)) this._selection.add(item);
	        }
	      }
	    }
	    /**
	     * Serializes items to a JSON string.
	     * @returns {String} The serialized JSON.
	     */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var items = [];

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        items.push(this.items.items()[i].toJson());
	      }

	      return JSON.stringify(items);
	    }
	    /**
	     * Deserializes items from a JSON string.
	     * @param {String} json A string created by the toJson method.
	     */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (json > '') {
	        var items = JSON.parse(json);
	        this.items.clear();

	        if (items) {
	          for (var i = 0, l = items.length; i < l; i++) {
	            var item = new ListItem();
	            item.fromJson(items[i], this);
	            this.items.add(item);
	          }
	        }
	      }
	    } // Handlers

	    /** 
	    * Raises the itemsChanging event.
	    * @private
	    */

	  }, {
	    key: "onItemsChanging",
	    value: function onItemsChanging(sender, args) {
	      this._itemsChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /** 
	    * Raises the itemsChanged event.
	    * @private
	    */

	  }, {
	    key: "onItemsChanged",
	    value: function onItemsChanged(sender, args) {
	      if (args.action == common.NotifyCollectionChangedAction.Add) {
	        for (var i = 0, l = args.newItems.length; i < l; i++) {
	          this._addItem(args.newItems[i], args.index);
	        }
	      } else {
	        for (var i = 0, l = args.oldItems.length; i < l; i++) {
	          this._removeItem(args.oldItems[i], args.index);
	        }
	      }

	      this._itemsChanged.raiseEvent(this, args);
	    }
	    /** 
	    * Raises the selectionChanging event.
	    * @private
	    */

	  }, {
	    key: "onSelectionChanging",
	    value: function onSelectionChanging(sender, args) {
	      this._selectionChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /** 
	    * Raises the selectionChanged event.
	    * @private
	    */

	  }, {
	    key: "onSelectionChanged",
	    value: function onSelectionChanged(sender, args) {
	      if (args.action == common.NotifyCollectionChangedAction.Add) {
	        for (var i = 0; i < args.m_newItems.length; i++) {
	          args.m_newItems[i].selected = true;
	        }
	      } else {
	        for (var i = 0; i < args.m_oldItems.length; i++) {
	          args.m_oldItems[i].selected = false;
	        }
	      }

	      this._selectionChanged.raiseEvent(this, args);
	    }
	    /**
	    * Handles the propertyChanged event.
	    * Triggers redraw of the whole control if a layout-depending property is changed.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (this.loaded && this.renderer.attachItemsFromParent) {
	        var lp = ["orientation", "itemSize", "allowDrag"];
	        if (lp.indexOf(name) > -1) this.render();
	      }

	      _get$1(_getPrototypeOf$1(ListContainer.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * Handles the propertyChanged event in a child item.
	    * Triggers redraw of the item if a layout-depending property is changed.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      if (this.loaded) {
	        var lp = ["dataIndex", "title", "imageSrc", "tooltip", "size", "template"];
	        if (lp.indexOf(args.propertyName) > -1) this.reattachItem(sender);
	      }
	    } // Events

	    /**
	     * Raised when the items collection is changing.
	     * @event itemsChanging
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {NotifyCollectionChangingEventArgs} args
	     */

	  }, {
	    key: "itemsChanging",
	    get: function get() {
	      return this._itemsChanging;
	    }
	    /**
	     * Raised when the items collection is changed.
	     * @event itemsChanged
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {NotifyCollectionChangedEventArgs} args
	     */

	  }, {
	    key: "itemsChanged",
	    get: function get() {
	      return this._itemsChanged;
	    }
	    /**
	     * Raised when the selection collection is changing.
	     * @event selectionChanging
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {NotifyCollectionChangingEventArgs} args
	     */

	  }, {
	    key: "selectionChanging",
	    get: function get() {
	      return this._selectionChanging;
	    }
	    /**
	     * Raised when the selection collection is changed.
	     * @event selectionChanged
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {NotifyCollectionChangedEventArgs} args
	     */

	  }, {
	    key: "selectionChanged",
	    get: function get() {
	      return this._selectionChanged;
	    }
	    /**
	     * Raised when an item is being drawn.
	     * @event itemDraw
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemDraw",
	    get: function get() {
	      return this._itemDraw;
	    }
	    /**
	    * Handles the draw event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemDraw",
	    value: function onItemDraw(sender, args) {
	      this._itemDraw.raiseEvent(this, new ItemEventArgs(sender, null));
	    }
	    /**
	     * Raised when a mouseenter event occurs in an item's element.
	     * @event itemMouseEnter
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemMouseEnter",
	    get: function get() {
	      return this._itemMouseEnter;
	    }
	    /**
	    * Handles the mouseenter event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemMouseEnter",
	    value: function onItemMouseEnter(sender, args) {
	      this._itemMouseEnter.raiseEvent(this, new ItemEventArgs(sender, args));
	    }
	    /**
	     * Raised when a mouseleave event occurs in an item's element.
	     * @event itemMouseLeave
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemMouseLeave",
	    get: function get() {
	      return this._itemMouseLeave;
	    }
	    /**
	    * Handles the mouseleave event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemMouseLeave",
	    value: function onItemMouseLeave(sender, args) {
	      this._itemMouseLeave.raiseEvent(this, new ItemEventArgs(sender, args));
	    }
	    /**
	     * Raised when a mousedown event occurs in an item's element.
	     * @event itemMouseDown
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemMouseDown",
	    get: function get() {
	      return this._itemMouseDown;
	    }
	    /**
	    * Handles the mousedown event in an item.
	    * @private
	    */

	  }, {
	    key: "onItemMouseDown",
	    value: function onItemMouseDown(sender, args) {
	      var a = new ItemEventArgs(sender, args);

	      this._itemMouseDown.raiseEvent(this, a); // if (a.cancel) return;


	      if (!sender.enabled
	      /*|| !sender.interactive*/
	      ) return;

	      if (!args.ctrlKey || !this._allowMultipleSelection) {
	        if (this._selection.count() != 1 || this._selection.count() == 1 && !this._selection.contains(sender)) this._selection.clear();
	      }

	      if (!this._selection.contains(sender)) this.selectItem(sender);else if (args.ctrlKey) this.deselectItem(sender);
	    }
	    /**
	     * Raised when an item is clicked.
	     * @event itemClick
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemClick",
	    get: function get() {
	      return this._itemClick;
	    }
	    /**
	    * Handles the click event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemClick",
	    value: function onItemClick(sender, args) {
	      this._itemClick.raiseEvent(this, new ItemEventArgs(sender, args));
	    }
	    /**
	     * Raised when an item is double-clicked.
	     * @event itemDoubleClick
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemDoubleClick",
	    get: function get() {
	      return this._itemDoubleClick;
	    }
	    /**
	    * Handles the double-clicked event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemDoubleClick",
	    value: function onItemDoubleClick(sender, args) {
	      this._itemDoubleClick.raiseEvent(this, new ItemEventArgs(sender, args));
	    }
	  }, {
	    key: "onItemEditStart",
	    value: function onItemEditStart(sender, args) {
	      args.cancel = !this.selection.contains(sender);

	      this._itemEditStart.raiseEvent(this, {
	        item: sender
	      });
	    }
	  }, {
	    key: "onItemEditEnd",
	    value: function onItemEditEnd(sender, args) {
	      this._itemEditEnd.raiseEvent(this, {
	        item: sender,
	        text: args.text,
	        oldText: args.oldText
	      });
	    }
	    /**
	    * Handles the items DragBehavior dragStart event.
	    * @private
	    */

	  }, {
	    key: "onItemDragStart",
	    value: function onItemDragStart(sender, args) {
	      var t = sender.control;
	      if (!t.interactive) return;
	      if (t.inplaceEditBehavior && t.inplaceEditBehavior.isEditing) t.inplaceEditBehavior.endEdit(false);

	      if (this.raiseItemDragStart(t, args)) {
	        if (this.allowDrag && t.enabled) {
	          this._dragTarget = t;

	          if (this.allowDrop) {
	            var h = document.createElement("div");
	            h.className = "mfc-dropHolder";
	            this._dropTarget = {
	              holder: h
	            };
	          }

	          this._dragPopup.template = sender.control.dragHTML;

	          this._dragPopup.render();

	          var cursor = controls.DomUtils.getCursorPosition(args.rawEventArgs, document.body);

	          this._dragPopup.show(cursor);
	        } else args.cancel = true;
	      } else args.cancel = true;
	    }
	    /**
	    * Handles the items DragBehavior drag event.
	    * @private
	    */

	  }, {
	    key: "onItemDrag",
	    value: function onItemDrag(sender, args) {
	      if (!sender.control.interactive) return;

	      if (this.raiseItemDrag(this._dragTarget, args)) {
	        if (this.allowDrop) {
	          var cursor = controls.DomUtils.getCursorPosition(args.rawEventArgs, this.element);
	          var d = this.getDropTargetAt(cursor);

	          if (d) {
	            if (d.item
	            /* && d.item.visible*/
	            ) {
	                this._dropTarget.item = d.item;
	                this._dropTarget.position = d.position;
	                if (this._dropTarget.position == -1) this._dropTarget.item.element.parentNode.insertBefore(this._dropTarget.holder, this._dropTarget.item.element);else this._dropTarget.item.element.parentNode.insertBefore(this._dropTarget.holder, this._dropTarget.item.element.nextSibling);
	              }
	          }
	        }
	      }
	    }
	    /**
	    * Handles the items DragBehavior dragEnd event.
	    * @private
	    */

	  }, {
	    key: "onItemDragEnd",
	    value: function onItemDragEnd(sender, args) {
	      if (!sender.control.interactive) return;
	      var r = this.raiseItemDragEnd(this._dragTarget, args);
	      args.cancel = false;

	      if (r) {
	        if (this.allowDrop) {
	          var cursor = controls.DomUtils.getCursorPosition(args.rawEventArgs, this.element);
	          var d = this.getDropTargetAt(cursor);

	          if (d) {
	            if (this._dragTarget) {
	              if (this.raiseDragDrop(this._dragTarget, d
	              /*.element*/
	              )) {
	                this.addDroppedItem(this._dragTarget);
	                this.raiseItemDrop(this._dragTarget, args.rawEventArgs);
	              }
	            }
	          }
	        }
	      }

	      controls.DomUtils.removeNode(this._dropTarget.holder, this._dropTarget.holder.parentNode);
	      this._dropTarget = null; // if (r) {
	      //     if (this._allowDrop) {
	      //         this.raiseItemDrop(this._dragTarget, args.rawEventArgs);
	      //     }
	      // }

	      this._dragPopup.detach();

	      this._dragTarget = null;
	    }
	  }, {
	    key: "dropAccepted",
	    value: function dropAccepted() {
	      return this.acceptDrop && this.acceptDrop instanceof ListItem;
	    }
	    /**
	    * Finalizes a drag-drop operation.
	    * @private
	    */

	  }, {
	    key: "addDroppedItem",
	    value: function addDroppedItem(item) {
	      var ni;
	      if (this._dropTarget.item == item) ni = this.items.indexOfItem(this._dropTarget.item); //if (item.parent == this)
	      //   this.items.remove(item);

	      if (item.parent) {
	        item.dataIndex = null;
	        item.parent.items.remove(item);
	      }

	      if (this._dropTarget.item != item) {
	        ni = this.items.indexOfItem(this._dropTarget.item);
	        if (this._dropTarget.position == 1) ni += 1;
	      }

	      this.items.insert(ni, item);
	    }
	    /**
	    * Handles drop operations started from outside the control.
	    * @private
	    */

	  }, {
	    key: "onMouseOver",
	    value: function onMouseOver(e) {
	      if (this.dropAccepted()) {
	        var cursor = controls.DomUtils.getCursorPosition(e, this.element);
	        var d = this.getDropTargetAt(cursor);

	        if (this.raiseDragOver(this.acceptDrop, d)) {
	          if (!this._dropTarget) {
	            var h = document.createElement("div");
	            h.className = "mfc-dropHolder";
	            this._dropTarget = {
	              holder: h
	            };
	          }

	          if (d) {
	            if (d.item) {
	              if (d.item.visible) {
	                this._dropTarget.item = d.item;
	                this._dropTarget.position = d.position;
	                this._dropTarget.element = d.element;
	                if (this._dropTarget.position == -1) this._dropTarget.item.element.parentNode.insertBefore(this._dropTarget.holder, this._dropTarget.item.element);else this._dropTarget.item.element.parentNode.insertBefore(this._dropTarget.holder, this._dropTarget.item.element.nextSibling);
	              }
	            } else {
	              this._dropTarget.item = null;
	              this._dropTarget.position = 0;
	              this._dropTarget.element = d.element;

	              this._dropTarget.element.appendChild(this._dropTarget.holder);
	            }
	          }
	        }
	      }
	    }
	    /**
	    * Handles drop operations started from outside the control.
	    * @private
	    */

	  }, {
	    key: "onMouseUp",
	    value: function onMouseUp(e) {
	      if (this.dropAccepted()) {
	        var item = this.acceptDrop; //this.prepareDropItem();
	        //new ListItem(this.acceptDrop.title);

	        if (this._dropTarget.element) {
	          if (this.raiseDragDrop(item, this._dropTarget
	          /*.element*/
	          )) {
	            if (item.parent) {
	              if (item.parent._dragPopup) item.parent._dragPopup.detach();
	              controls.DomUtils.removeNode(item.parent._dropTarget.holder, item.parent._dropTarget.holder.parentNode);
	              item.parent._dropTarget = null;
	            }

	            this.addDroppedItem(item);
	            this.raiseItemDrop(item, e);
	          }
	        } //DomUtils.removeNode(this._dropTarget.holder, this._dropTarget.holder.parentNode);
	        // if (this._dropTarget.element) {
	        //     this.raiseItemDrop(item, e);
	        // }


	        this.acceptDrop = null;
	        this._dropTarget = null;
	      }
	    }
	  }, {
	    key: "onKeyDown",
	    value: function onKeyDown(e) {
	      var code = e.which || e.keyCode;

	      if (code == 40) // arr down
	        {
	          this.activeIndex = this.activeIndex + 1;
	          if (this._activeItem) controls.DomUtils.keepInView(this._activeItem.element, this.element);
	          return controls.DomUtils.eventHandled(e, true);
	        }

	      if (code == 38) // arr up
	        {
	          this.activeIndex = this.activeIndex - 1;
	          if (this._activeItem) controls.DomUtils.keepInView(this._activeItem.element, this.element);
	          return controls.DomUtils.eventHandled(e, true);
	        }

	      if (this._allowAutoSearch) {
	        if (e.key.match(/^[\d\w]$/i)) {
	          this._searchString += e.key;
	          if (this._clearSearchTimeout) clearTimeout(this._clearSearchTimeout);
	          this._clearSearchTimeout = setTimeout(function () {
	            this._searchString = "";
	          }.bind(this), 200);
	          this.autoSearch(this._searchString);
	          return controls.DomUtils.eventHandled(e, true);
	        }
	      }
	    }
	    /**
	    * Raises the itemDragStart event.
	    * @private
	    */

	  }, {
	    key: "raiseItemDragStart",
	    value: function raiseItemDragStart(sender, args) {
	      this.itemDragStart.raiseEvent(sender, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when a drag operation on an item is started.
	    * @event itemDragStart
	    * @type {EventDispatcher}
	    * @property {ListItem} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "itemDragStart",
	    get: function get() {
	      return this._itemDragStart;
	    }
	    /**
	    * Raises the itemDrag event.
	    * @private
	    */

	  }, {
	    key: "raiseItemDrag",
	    value: function raiseItemDrag(sender, args) {
	      this.itemDrag.raiseEvent(sender, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when an item is dragged.
	    * @event itemDrag
	    * @type {EventDispatcher}
	    * @property {ListItem} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "itemDrag",
	    get: function get() {
	      return this._itemDrag;
	    }
	    /**
	    * Raises the itemDragEnd event.
	    */

	  }, {
	    key: "raiseItemDragEnd",
	    value: function raiseItemDragEnd(sender, args) {
	      this.itemDragEnd.raiseEvent(sender, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when a drag operation on an item is finished.
	    * @event itemDragEnd
	    * @type {EventDispatcher}
	    * @property {ListItem} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "itemDragEnd",
	    get: function get() {
	      return this._itemDragEnd;
	    }
	    /**
	    * Raises the dragOver event.
	    * @private
	    */

	  }, {
	    key: "raiseDragOver",
	    value: function raiseDragOver(dragItem, dropTarget) {
	      var args = new DragDropEventArgs(dragItem, dropTarget);
	      this.dragOver.raiseEvent(this, args);
	      return !args.cancel;
	    }
	    /**
	     * Raised when an item is dragged over the control.
	     * @event dragOver
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {DragDropEventArgs} args
	     */

	  }, {
	    key: "dragOver",
	    get: function get() {
	      return this._dragOver;
	    }
	    /**
	    * Raises the dragDrop event.
	    * @private
	    */

	  }, {
	    key: "raiseDragDrop",
	    value: function raiseDragDrop(dragItem, dropTarget) {
	      var args = new DragDropEventArgs(dragItem, dropTarget);
	      this.dragDrop.raiseEvent(this, args);
	      return !args.cancel;
	    }
	    /**
	     * Raised when an item is dropped onto the control.
	     * @event dragDrop
	     * @type {EventDispatcher}
	     * @property {ListContainer} sender
	     * @property {DragDropEventArgs} args
	     */

	  }, {
	    key: "dragDrop",
	    get: function get() {
	      return this._dragDrop;
	    }
	    /**
	    * Raises the itemDrop event.
	    * @private
	    */

	  }, {
	    key: "raiseItemDrop",
	    value: function raiseItemDrop(item, args) {
	      var args = new ItemEventArgs(item, args);
	      this.itemDrop.raiseEvent(this, args);
	    }
	    /**
	    * Raised when a drop operation is finished.
	    * @event itemDrop
	    * @type {EventDispatcher}
	    * @property {ListContainer} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "itemDrop",
	    get: function get() {
	      return this._itemDrop;
	    }
	  }]);

	  return ListContainer;
	}(UIControl);

	function _createSuper$y(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$y(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$y() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a list view control.
	* @augments ListContainer
	*/

	var ListView = /*#__PURE__*/function (_ListContainer) {
	  inherits(ListView, _ListContainer);

	  var _super = _createSuper$y(ListView);

	  /**
	   * Initializes a new instance of the ListView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Object} [renderer] Optional.
	   */
	  function ListView(element, renderer) {
	    var _this;

	    classCallCheck(this, ListView);

	    _this = _super.call(this, element, renderer, ListView);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(300);
	    return _this;
	  }
	  /**
	  * Control.draw override.
	  */


	  createClass(ListView, [{
	    key: "draw",
	    value: function draw() {
	      return this.renderer.drawList();
	    }
	  }, {
	    key: "drawList",
	    value: function drawList() {
	      _get$1(_getPrototypeOf$1(ListView.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-listview");
	      controls.DomUtils.setCssClass(this._element, "mfc-listview-vertical", this.orientation == Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-listview-horizontal", this.orientation != Orientation.Vertical);
	      var content = document.createElement("ul");

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	    /**
	    * ListContainer.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name == "orientation") {
	        if (newValue == Orientation.Vertical) {
	          this._defaultWidth = common.Unit.pixel(200);
	          this._defaultHeight = common.Unit.pixel(300);
	        } else {
	          this._defaultWidth = common.Unit.pixel(300);
	          this._defaultHeight = common.Unit.pixel(200);
	        }
	      }

	      _get$1(_getPrototypeOf$1(ListView.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$a);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new ListView(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return ListView;
	}(ListContainer);

	function _createSuper$x(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$x(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$x() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an expandable list item.
	* @augments ListItem
	*/

	var TreeNode = /*#__PURE__*/function (_ListItem) {
	  inherits(TreeNode, _ListItem);

	  var _super = _createSuper$x(TreeNode);

	  /**
	   * Initializes a new instance of the TreeNode class.
	   * @constructor
	   * @param {String} [title] The title of the new TreeNode.
	   */
	  function TreeNode(title) {
	    var _this;

	    classCallCheck(this, TreeNode);

	    _this = _super.call(this, title);
	    _this._expanded = false;
	    _this._level = 0;
	    _this._items = new commonCollections.ObservableCollection();

	    _this._items.collectionChanged.addEventListener(function (sender, args) {
	      _this.onItemsChanged(sender, args);
	    });

	    _this.root = assertThisInitialized$1(_this);
	    _this._itemToggling = new controls.EventDispatcher();
	    _this._itemToggle = new controls.EventDispatcher();
	    return _this;
	  }
	  /**
	  * ListItem.attach override.
	  * @private
	  */


	  createClass(TreeNode, [{
	    key: "attach",
	    value: function attach() {
	      var c = this.contentElement;
	      c.addEventListener('mouseenter', this.mouseEnterHandler);
	      c.addEventListener('mouseleave', this.mouseLeaveHandler);
	      c.addEventListener('mouseover', this.mouseOverHandler);
	      c.addEventListener('mousedown', this.mouseDownHandler);
	      c.addEventListener('click', this.clickHandler);
	      c.addEventListener('dblclick', this.doubleClickHandler);

	      if (this.parent.renderer.attachItemsFromParent && (!this.parent.loadOnDemand || this._expanded) && this.expandable) {
	        for (var i = 0; i < this.items.count(); i++) {
	          this._items._items[i].attach();

	          this.parent.attachItem(this._items._items[i]);
	        }
	      }

	      this._controlState = common.ControlState.Loaded;
	    }
	    /**
	    * ListItem.detach override.
	    * @private
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      var c = this.contentElement;
	      c.removeEventListener('mouseenter', this.mouseEnterHandler);
	      c.removeEventListener('mouseleave', this.mouseLeaveHandler);
	      c.removeEventListener('mouseover', this.mouseOverHandler);
	      c.removeEventListener('mousedown', this.mouseDownHandler);
	      c.removeEventListener('click', this.clickHandler);
	      c.removeEventListener('dblclick', this.doubleClickHandler); //if (!(this.parent.loadOnDemand || this._expanded) && this.expandable) {

	      for (var i = 0; i < this.items.count(); i++) {
	        if (this.items._items[i].loaded) {
	          this.items._items[i].detach();

	          this.parent.detachItem(this._items._items[i]);
	        }
	      } //}


	      this._controlState = common.ControlState.Unloaded;
	    }
	    /**
	    * ListItem.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var l = document.createElement("li");
	      controls.DomUtils.addCssClass(l, "mfc-treenode");
	      if (this.cssClass) controls.DomUtils.addCssClass(l, this.cssClass);
	      this._element = l;
	      var b = document.createElement("div");
	      if (this.tooltip) b.title = this.tooltip;
	      controls.DomUtils.addCssClass(b, "mfc-treenode-header");
	      var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	      b.style.height = s.toString();
	      var i = 0;
	      var max = this._level + (this.expandable ? 0 : 1);

	      while (i < max) {
	        var t = document.createElement("div");
	        controls.DomUtils.addCssClass(t, "mfc-indent");
	        b.appendChild(t);
	        i++;
	      }

	      if (this.expandable) {
	        var image = document.createElement("div");
	        controls.DomUtils.addCssClass(image, "mfc-treenode-image");
	        b.appendChild(image);
	      }

	      if (this.template) {
	        var c = this.drawContent();
	        b.appendChild(c);
	      } else {
	        if (this.imageSrc) {
	          var img = document.createElement("img");
	          img.src = this.imageSrc;
	          img.style.maxHeight = s.toString();
	          b.appendChild(img);
	        }

	        if (this.title) {
	          var t = document.createElement("a");
	          t.innerText = this.title;
	          b.appendChild(t);
	        }
	      }

	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      l.appendChild(b);

	      if ((!this.parent.loadOnDemand || this._expanded) && this.expandable) {
	        var options = document.createElement("ul");
	        controls.DomUtils.addCssClass(options, "mfc-treenode-children");

	        this._element.appendChild(options);

	        for (var i = 0; i < this._items.count(); i++) {
	          options.appendChild(this._items._items[i].draw());
	        }
	      }

	      this.raiseDraw();
	      controls.DomUtils.setCssClass(this._element, "mfc-treenode-expanded", this.enabled && this.expandable && this.expanded);
	      return l;
	    } // Properties

	    /**
	     * ListItem.dragElement override.
	     */

	  }, {
	    key: "dragElement",
	    get: function get() {
	      return this.contentElement;
	    }
	    /**
	    * ListItem.dragHandle override.
	    */

	  }, {
	    key: "dragHandle",
	    get: function get() {
	      return this.contentElement;
	    }
	    /**
	    * ListItem.dragHTML override.
	    */

	  }, {
	    key: "dragHTML",
	    get: function get() {
	      return this.contentElement.innerHTML;
	    }
	    /**
	    * Gets or sets a value indicating whether the tree node is expanded.
	    * @type {Boolean} 
	    * @summary true if the tree node is expanded, otherwise false.
	    */

	  }, {
	    key: "expanded",
	    get: function get() {
	      return this._expanded;
	    },
	    set: function set(value) {
	      if (this._expanded != value) {
	        var oldValue = this._expanded;
	        this._expanded = value;

	        if (this.loaded && this.parent.loaded && this.parent.loadOnDemand && this._expanded) {
	          if (this._element.getElementsByClassName("mfc-treenode-children").length == 0) {
	            this.parent.renderer.drawChildren(this); // var options = document.createElement("ul");
	            // DomUtils.addCssClass(options, "mfc-treenode-children");
	            // this._element.appendChild(options);
	            // for (var i = 0; i < this._items.count(); i++) {
	            // 	options.appendChild(this._items._items[i].draw());
	            // 	this._items._items[i].attach();
	            // 	this.parent.attachItem(this._items._items[i]);
	            // }
	          }
	        } //if (this.enabled) {
	        //	if (this.raiseToggling()) {


	        this.parent.renderer.toggleExpanded(this, value);
	        this.onPropertyChanged('expanded', oldValue, value); //	this.raiseToggle();
	        //	}
	        //	DomUtils.setCssClass(this._element, "mfc-treenode-expanded", value);
	        //	}
	      }
	    }
	    /**
	    * Gets a value indicating whether the tree node is expandable.
	    * @type {Boolean} 
	    * @summary true if the tree node has children, otherwise false.
	    */

	  }, {
	    key: "expandable",
	    get: function get() {
	      return this.items.count() > 0;
	    }
	    /**
	    * Gets the depth of this tree node in the tree view hierarchy.
	    * @type {Number} 
	    * @summary A zero-based index of the depth.
	    */

	  }, {
	    key: "level",
	    get: function get() {
	      return this._level;
	    }
	    /**
	    * Gets the children of this tree node.
	    * @type {ObservableCollection} 
	    * @summary The children.
	    */

	  }, {
	    key: "items",
	    get: function get() {
	      return this._items;
	    }
	    /**
	    * Gets the collection of items as a flat list.
	    * @type {List} 
	    * @summary The list of items.
	    */

	  }, {
	    key: "flatItems",
	    get: function get() {
	      var result = new commonCollections.List();
	      result.add(this);

	      if (this.expandable) {
	        for (var i = 0; i < this.items.count(); i++) {
	          result.addRange(this.items._items[i].flatItems._items);
	        }
	      }

	      return result;
	    }
	    /**
	    * Gets the bounds of this node.
	    * @type {Rect} 
	    * @summary The bounds.
	    */

	  }, {
	    key: "bounds",
	    get: function get() {
	      if (this.parent && this.loaded) {
	        var b = controls.DomUtils.getBounds(this.contentElement, this.parent.content);
	        return new drawing.Rect(b.x, b.y, b.width, b.height);
	      }

	      return new drawing.Rect(0, 0, 0, 0);
	    } // Serialization

	    /**
	    * Serializes this item to an object.
	    * @returns {Object} The serialized item.
	    * @private
	    */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var json = _get$1(_getPrototypeOf$1(TreeNode.prototype), "toJson", this).call(this);

	      var items = [];

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        items.push(this.items.items()[i].toJson());
	      }

	      json.items = items;
	      json.expanded = this.expanded;
	      return json;
	    }
	    /**
	    * Deserializes this item from an object.
	    * @param {Object} json The object containing item data.
	    * @private
	    */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      _get$1(_getPrototypeOf$1(TreeNode.prototype), "fromJson", this).call(this, json);

	      this.expanded = json.expanded;
	      this.items.clear();

	      if (json.items) {
	        for (var i = 0, l = json.items.length; i < l; i++) {
	          var item = this.loadItem(json.items[i]);
	          this.items.add(item);

	          if (json.items[i].selected) {
	            if (!this.parent._selection.contains(item)) this.parent._selection.add(item);
	          }
	        }
	      }
	    }
	  }, {
	    key: "loadItem",
	    value: function loadItem(json) {
	      var item = new TreeNode();
	      item._level = this._level + 1;
	      item.parent = this.parent;
	      item.fromJson(json);
	      return item;
	    } // Drag & drop

	  }, {
	    key: "addDroppedItem",
	    value: function addDroppedItem(item, dropTarget) {
	      // var ni = this.items.indexOfItem(dropTarget.item);
	      // if (!dropTarget.before) ni += 1;
	      // this.items._items.splice(this.items.indexOfItem(item), 1);
	      // this.items._items.splice(ni, 0, item);
	      // this.parent.reattachItem(this);
	      var ni;
	      if (dropTarget.item == item) ni = this.items.indexOfItem(dropTarget.item); //this.items._items.splice(this.items.indexOfItem(item), 1);

	      item.dataIndex = null;
	      this.items.remove(item);

	      if (dropTarget.item != item) {
	        ni = this.items.indexOfItem(dropTarget.item);
	        if (dropTarget.position == 1) ni += 1;
	      }

	      this.items.insert(ni, item); //this.items._items.splice(ni, 0, item);

	      this.parent.reattachItem(this);
	    } // Events Handlers

	    /**
	    * Handles the itemsChanged event.
	    * @private
	    */

	  }, {
	    key: "onItemsChanged",
	    value: function onItemsChanged(sender, args) {
	      if (args.action == common.NotifyCollectionChangedAction.Add) {
	        for (var i = 0, l = args.newItems.length; i < l; i++) {
	          args.newItems[i]._level = this._level + 1;
	          args.newItems[i].parent = this.parent;
	          args.newItems[i].parentNode = this;
	          args.newItems[i].root = this.root;
	        }
	      }

	      if (this.loaded) {
	        var x = this.expanded;
	        this.onPropertyChanged("items");
	        this.expanded = x;
	      }
	    }
	    /**
	    * Handles the click event.
	    * @private
	    */

	  }, {
	    key: "onClick",
	    value: function onClick(e) {
	      _get$1(_getPrototypeOf$1(TreeNode.prototype), "onClick", this).call(this, e);

	      if (this.enabled && this.expandable) {
	        if (this.raiseToggling(e)) {
	          var target = e.target;

	          if (this.parent.toggleMode == ToggleMode.HeaderClick || target.classList.contains("mfc-treenode-image") && this.parent.toggleMode == ToggleMode.IconClick) {
	            this.expanded = !this.expanded;
	          }

	          this.raiseToggle();
	        }
	      }
	    }
	    /* Events */

	    /**
	    * Raises the toggle event.
	    * @private
	    */

	  }, {
	    key: "raiseToggling",
	    value: function raiseToggling(e) {
	      var args = new InteractionEventArgs(e, InteractionType.Toggle);

	      this._itemToggling.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	     * Raised when the item is being expanded or collapsed.
	     * @private
	     */

	  }, {
	    key: "itemToggling",
	    get: function get() {
	      return this._itemToggling;
	    }
	    /**
	    * Raises the toggle event.
	    * @private
	    */

	  }, {
	    key: "raiseToggle",
	    value: function raiseToggle() {
	      this._itemToggle.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the item is expanded or collapsed.
	     * @private
	     */

	  }, {
	    key: "itemToggle",
	    get: function get() {
	      return this._itemToggle;
	    }
	  }]);

	  return TreeNode;
	}(ListItem);

	function _createSuper$w(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$w(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$w() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in a menu.
	* @augments TreeNode
	*/

	var MenuItem = /*#__PURE__*/function (_TreeNode) {
	  inherits(MenuItem, _TreeNode);

	  var _super = _createSuper$w(MenuItem);

	  /**
	   * Initializes a new instance of the MenuItem class.
	   * @constructor
	   * @param {String} [title] The display text of this item.
	   * @param {String} [href] The URL this item is pointing to.
	   */
	  function MenuItem(title, href) {
	    var _this;

	    classCallCheck(this, MenuItem);

	    _this = _super.call(this, title);
	    _this._href = href;
	    return _this;
	  }
	  /**
	   * TreeNode.draw override.
	   */


	  createClass(MenuItem, [{
	    key: "draw",
	    value: function draw() {
	      var l = document.createElement("li");
	      controls.DomUtils.addCssClass(l, "mfc-menuitem");
	      if (this.cssClass) controls.DomUtils.addCssClass(l, this.cssClass);
	      this._element = l;
	      var b = document.createElement("div");
	      controls.DomUtils.addCssClass(b, "mfc-menuitem-header");
	      var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	      b.style.height = s.toString();

	      if (this.template) {
	        var c = this.drawContent();
	        if (this.tooltip) c.title = this.tooltip;
	        b.appendChild(c);
	      } else {
	        if (this.imageSrc) {
	          var img = document.createElement("img");
	          img.src = this.imageSrc;
	          img.style.maxHeight = s.toString();
	          b.appendChild(img);
	        }

	        if (this.title) {
	          var t = document.createElement("a");
	          t.innerText = this.title;
	          if (this.tooltip) t.title = this.tooltip;
	          if (this.href) t.href = this.href;
	          if (this.target) t.target = this.target;
	          b.appendChild(t);
	        }
	      }

	      if (this.expandable) {
	        var image = document.createElement("div");
	        controls.DomUtils.addCssClass(image, "mfc-menuitem-image");
	        b.appendChild(image);
	      }

	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      l.appendChild(b);

	      if (!this.parent.loadOnDemand && this.expandable) {
	        var options = document.createElement("ul");
	        controls.DomUtils.addCssClass(options, "mfc-menu-content");
	        controls.DomUtils.addCssClass(options, "mfc-menuitem-children");
	        controls.DomUtils.addCssClass(options, this.parent.theme);
	        this.absoluteParent.appendChild(options);
	        this.childrenContainer = options;

	        for (var i = 0; i < this._items.count(); i++) {
	          options.appendChild(this._items._items[i].draw());
	        }
	      }

	      this.raiseDraw();
	      return l;
	    } // Properties

	    /**
	    * Gets a reference to the DOM element to which menu items will be attached.
	    * @private
	    */

	  }, {
	    key: "absoluteParent",
	    get: function get() {
	      var p = this.parent.element.parentNode;
	      return p instanceof ShadowRoot ? p.host.parentNode : p;
	    }
	    /**
	    * Gets or sets the URL this item is pointing to.
	    * @type {String} 
	    * @summary The URL.
	    */

	  }, {
	    key: "href",
	    get: function get() {
	      return this._href;
	    },
	    set: function set(value) {
	      if (this._href != value) {
	        var oldValue = this._href;
	        this._href = value;
	        this.onPropertyChanged("href", oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating where the linked document is loaded.
	    * @type {String} 
	    * @summary One of the allowed HTML link target attribute values.
	    */

	  }, {
	    key: "target",
	    get: function get() {
	      return this._target;
	    },
	    set: function set(value) {
	      if (this._target != value) {
	        var oldValue = this._target;
	        this._target = value;
	        this.onPropertyChanged("target", oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the menu item is expanded.
	    * @type {Boolean} 
	    * @summary true if the menu item is expanded, otherwise false.
	    */

	  }, {
	    key: "expanded",
	    get: function get() {
	      return this._expanded;
	    },
	    set: function set(value) {
	      if (this._expanded != value) {
	        this._expanded = value;
	        controls.DomUtils.setCssClass(this._element, "mfc-menuitem-expanded", value);

	        if (this.parent.loadOnDemand && this._expanded) {
	          if (!this.childrenContainer) {
	            var options = document.createElement("ul");
	            controls.DomUtils.addCssClass(options, "mfc-menu-content");
	            controls.DomUtils.addCssClass(options, "mfc-menuitem-children");
	            controls.DomUtils.addCssClass(options, this.parent.theme);
	            this.absoluteParent.appendChild(options);
	            this.childrenContainer = options;

	            for (var i = 0; i < this._items.count(); i++) {
	              options.appendChild(this._items._items[i].draw());

	              this._items._items[i].attach();

	              this.parent.attachItem(this._items._items[i]);
	            }
	          }
	        }

	        if (!this._expanded) {
	          for (var i = 0; i < this._items.count(); i++) {
	            if (this.items.items()[i].expandable) this.items.items()[i].expanded = false;
	          }
	        }

	        if (this.childrenContainer) {
	          if (this._expanded) {
	            var b = controls.DomUtils.getBounds(this.element.childNodes[0], this.absoluteParent);
	            var p = new drawing.Point(b.x + b.width, b.y);
	            controls.DomUtils.setLocation(this.childrenContainer, p);
	          }

	          if (this.enabled) controls.DomUtils.setCssClass(this.childrenContainer, "mfc-menuitem-expanded", this._expanded);
	        }
	      }
	    }
	  }, {
	    key: "setCollapseTimeout",
	    value: function setCollapseTimeout() {
	      this._collapseTimeout = setTimeout(function () {
	        this.expanded = false;
	      }.bind(this), this.parent._closeTimeout);
	      var p = this.parentNode;

	      if (p && p != this) {
	        p.setCollapseTimeout();
	      }
	    }
	  }, {
	    key: "clearCollapseTimeout",
	    value: function clearCollapseTimeout() {
	      clearTimeout(this._collapseTimeout);
	      var p = this.parentNode;

	      if (p) {
	        p.clearCollapseTimeout();
	      }
	    } // Serialization

	    /**
	    * Serializes this item to an object.
	    * @returns {Object} The serialized item.
	    * @private
	    */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var json = _get$1(_getPrototypeOf$1(MenuItem.prototype), "toJson", this).call(this);

	      json.href = this.href;
	      json.target = this.target;
	      return json;
	    }
	    /**
	    * Deserializes this item from an object.
	    * @param {Object} json The object containing item data.
	    * @private
	    */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      _get$1(_getPrototypeOf$1(MenuItem.prototype), "fromJson", this).call(this, json);

	      this.href = json.href;
	      this.target = json.target;
	    }
	  }, {
	    key: "loadItem",
	    value: function loadItem(json) {
	      var item = new MenuItem();
	      item.parent = this.parent;
	      item._level = this._level + 1;
	      item.fromJson(json);
	      return item;
	    }
	  }]);

	  return MenuItem;
	}(TreeNode);

	var css_248z$9 = ".mfc-menu\r\n{\r\n    display:inline-block;\r\n    position: relative;\r\n    background-color: #fff;\r\n    overflow: hidden;\r\n}\r\n.mfc-menu-content\r\n{\r\n    margin: 0;\r\n    padding: 0;\r\n    list-style-type:none;\r\n}\r\n.mfc-menu-content .mfc-indent\r\n{\r\n    display:inline-block;\r\n    width:20px;\r\n    height:16px;\r\n}\r\n.mfc-menu-content .mfc-templateditem\r\n{\r\n    display:inline-block;\r\n}\r\n.mfc-menu-content .mfc-menuitem img\r\n{\r\n    pointer-events: none;\r\n    flex: 0 0 auto;\r\n}\r\n.mfc-menu-content .mfc-menuitem .mfc-menuitem-image {\r\n     width: 16px;\r\n     height: 16px;\r\n     background-image: url(\"icons/b_small.png\");\r\n     background-position: -80px 0;\r\n }\r\n .mfc-menu-content.mfc-menuitem-children\r\n {\r\n     display: none;\r\n     position: absolute;\r\n     z-index: 1;\r\n }\r\n .mfc-menu-content .mfc-menuitem-expanded > .mfc-menuitem-header .mfc-menuitem-image\r\n {\r\n     background-position: -96px 0;\r\n }\r\n .mfc-menu-content.mfc-menuitem-expanded.mfc-menuitem-children\r\n {\r\n    display: block;\r\n }\r\n .mfc-menu-content .mfc-menuitem-header\r\n {\r\n    position: relative;\r\n    white-space: nowrap;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n    display: flex;\r\n    align-items: center;\r\n    /*justify-content: space-between;*/ /*flex on image and a*/\r\n }\r\n .mfc-menu-content .mfc-menuitem-header > a\r\n {\r\n     text-decoration: none;\r\n     flex: 1 1 auto;\r\n }\r\n .mfc-menu-content .mfc-disabled > .mfc-menuitem-header\r\n{\r\n    opacity: 0.65; \r\n    cursor: not-allowed;\r\n} \r\n.mfc-context-menu\r\n{\r\n    position: absolute !important;\r\n    box-shadow: 4px 4px 4px rgba(0,0,0,0.1);\r\n}\r\n.mfc-context-menu\r\n{\r\n    display: block !important;\r\n    visibility: visible;\r\n    opacity: 1;\r\n    transition-delay:0s;\r\n    transition: opacity 0.2s linear;\r\n}";
	styleInject(css_248z$9);

	function _createSuper$v(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$v(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$v() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a vertical menu.
	* @augments ListContainer
	*/

	var Menu = /*#__PURE__*/function (_ListContainer) {
	  inherits(Menu, _ListContainer);

	  var _super = _createSuper$v(Menu);

	  /**
	   * Initializes a new instance of the Menu class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function Menu(element) {
	    var _this;

	    classCallCheck(this, Menu);

	    _this = _super.call(this, element, null, Menu);
	    _this._loadOnDemand = true;
	    _this._allowDrag = false;
	    _this._allowDrop = false;
	    _this._closeTimeout = 200;
	    _this._orientation = Orientation.Vertical;
	    return _this;
	  }
	  /**
	  * Control.draw override.
	  */


	  createClass(Menu, [{
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Menu.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-menu");
	      var content = document.createElement("ul");
	      controls.DomUtils.addCssClass(content, "mfc-menu-content");
	      controls.DomUtils.addCssClass(content, this.theme);

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	  }, {
	    key: "collapse",
	    value: function collapse() {
	      this.flatItems.forEach(function (item) {
	        item.expanded = false;
	      }.bind(this));
	    } // Properties

	    /**
	    * Gets or sets the number of milliseconds to wait before closing an item.
	    * @type {Number} 
	    * @summary The close timeout in milliseconds.
	    */

	  }, {
	    key: "closeTimeout",
	    get: function get() {
	      return this._closeTimeout;
	    },
	    set: function set(value) {
	      if (this._closeTimeout != value) {
	        this._closeTimeout = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether menu items DOM will be created only after their parent item is expanded.
	    * @type {Boolean} 
	    * @summary true if items are loaded on demand, otherwise false.
	    */

	  }, {
	    key: "loadOnDemand",
	    get: function get() {
	      return this._loadOnDemand;
	    },
	    set: function set(value) {
	      if (this._loadOnDemand != value) {
	        this._loadOnDemand = value;
	      }
	    }
	    /**
	    * Gets the collection of items as a flat list.
	    * @type {List} 
	    * @summary The list of items.
	    */

	  }, {
	    key: "flatItems",
	    get: function get() {
	      var result = new commonCollections.List();
	      this.items.forEach(function (root) {
	        result.addRange(root.flatItems._items);
	      }.bind(this));
	      return result;
	    }
	    /**
	    * Gets the collection of loaded items as a flat list.
	    * @type {List} 
	    * @summary The list of loaded items.
	    */

	  }, {
	    key: "loadedItems",
	    get: function get() {
	      var result = this.flatItems.where(function (x) {
	        return x.loaded == true;
	      });
	      return result;
	    }
	    /**
	    * ListContainer.allowDrag override.
	    * @type {Boolean} 
	    * @summary false - not applicable.
	    */

	  }, {
	    key: "allowDrag",
	    get: function get() {
	      return false;
	    },
	    set: function set(value) {}
	    /**
	    * ListContainer.allowDrop override.
	    * @type {Boolean} 
	    * @summary false - not applicable.
	    */

	  }, {
	    key: "allowDrop",
	    get: function get() {
	      return false;
	    },
	    set: function set(value) {}
	    /**
	    * ListContainer.acceptDrop override.
	    * @type {ListItem} 
	    * @summary null - not applicable.
	    */

	  }, {
	    key: "acceptDrop",
	    get: function get() {
	      return null;
	    },
	    set: function set(value) {}
	    /**
	    * Gets a value indicating how to arrange child items.
	    * @type {Orientation} 
	    * @summary the orientation of the control.
	    * @remarks Only vertical orientation is currently supported by the Menu control.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return Orientation.Vertical;
	    },
	    set: function set(value) {
	      this._orientation = Orientation.Vertical;
	    } // Serialization

	    /**
	     * Loads the menu items from a data object.
	     * @param {Object} data The object containing the menu data.
	     */

	  }, {
	    key: "fromObject",
	    value: function fromObject(data) {
	      this.items.clear();

	      for (var key in data) {
	        var obj = data[key];
	        var node = new MenuItem();
	        node.parent = this;
	        node.fromJson(obj);
	        this.items.add(node);
	      }
	    }
	    /**
	     * Deserializes items from a JSON string.
	     * @param {String} json A string created by the toJson method.
	     */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (json > '') {
	        var items = JSON.parse(json);
	        this.items.clear();

	        if (items) {
	          for (var i = 0, l = items.length; i < l; i++) {
	            var item = new MenuItem();
	            item.parent = this;
	            item.fromJson(items[i]);
	            this.items.add(item);
	          }
	        }
	      }
	    } // Event Handlers

	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (this.loaded) {
	        if (name == "visible") this.collapse();

	        if (name === "theme") {
	          for (var i = 0, l = this.loadedItems.count(); i < l; i++) {
	            controls.DomUtils.removeCssClass(this.loadedItems.items()[i].childrenContainer, oldValue);
	            controls.DomUtils.addCssClass(this.loadedItems.items()[i].childrenContainer, newValue);
	          }

	          controls.DomUtils.removeCssClass(this.content, oldValue);
	          controls.DomUtils.addCssClass(this.content, newValue);
	        }
	      }

	      _get$1(_getPrototypeOf$1(Menu.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * ListContainer.onItemPropertyChanged override.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      if (this.loaded) {
	        var lp = ["href", "target"];
	        if (lp.indexOf(args.propertyName) > -1) this.reattachItem(sender);
	      }

	      _get$1(_getPrototypeOf$1(Menu.prototype), "onItemPropertyChanged", this).call(this, sender, args);
	    }
	  }, {
	    key: "onItemMouseLeave",
	    value: function onItemMouseLeave(sender, args) {
	      _get$1(_getPrototypeOf$1(Menu.prototype), "onItemMouseLeave", this).call(this, sender, args);

	      sender.setCollapseTimeout();
	    }
	  }, {
	    key: "onItemMouseEnter",
	    value: function onItemMouseEnter(sender, args) {
	      _get$1(_getPrototypeOf$1(Menu.prototype), "onItemMouseEnter", this).call(this, sender, args);

	      sender.clearCollapseTimeout();

	      if (sender.expandable) {
	        sender.expanded = true;
	      }
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$9);
	      shadow.adoptedStyleSheets = [controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new Menu(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return Menu;
	}(ListContainer);

	function _createSuper$u(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$u(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$u() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in a ToolStrip control.
	* @augments ListItem
	*/

	var ToolStripItem = /*#__PURE__*/function (_ListItem) {
	  inherits(ToolStripItem, _ListItem);

	  var _super = _createSuper$u(ToolStripItem);

	  /**
	   * Initializes a new instance of the ToolStripItem class.
	   * @constructor
	   * @param {ToolStripItemType} [type] The type of this item.
	   * @param {String} [title] The display text of this item.
	   */
	  function ToolStripItem(type, title) {
	    var _this;

	    classCallCheck(this, ToolStripItem);

	    _this = _super.call(this, title);
	    _this._type = type || ToolStripItemType.Default;
	    _this.groupIndex = 0;
	    _this.maxSize = common.Unit.empty();
	    if (_this._type == ToolStripItemType.Separator) _this.interactive = false;
	    return _this;
	  }
	  /**
	  * ListItem.draw override.
	  */


	  createClass(ToolStripItem, [{
	    key: "draw",
	    value: function draw() {
	      var b = document.createElement("li");
	      if (this.dataIndex != undefined) b.setAttribute("data-index", this.dataIndex);
	      if (this.dataMfc != undefined) b.setAttribute("data-mfc", this.dataMfc);
	      controls.DomUtils.addCssClass(b, "mfc-toolstrip-item");
	      if (this.cssClass) controls.DomUtils.addCssClass(b, this.cssClass);

	      switch (this.type) {
	        case ToolStripItemType.Default:
	          controls.DomUtils.addCssClass(b, "mfc-toolbutton-default");
	          break;

	        case ToolStripItemType.Separator:
	          controls.DomUtils.addCssClass(b, "mfc-toolbutton-separator");
	          break;

	        case ToolStripItemType.Label:
	          controls.DomUtils.addCssClass(b, "mfc-toolbutton-label");
	          break;

	        case ToolStripItemType.Icon:
	          controls.DomUtils.addCssClass(b, "mfc-toolbutton-icon");
	          break;
	      }

	      var w = document.createElement("div");
	      if (this.tooltip) w.title = this.tooltip;

	      if (this.type != ToolStripItemType.Separator) {
	        var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	        if (this.parent.orientation == Orientation.Vertical) w.style.height = s.toString();else w.style.width = s.toString();
	      }

	      if (!this.maxSize.isEmpty) {
	        if (this.parent.orientation == Orientation.Vertical) w.style.maxHeight = this.maxSize.toString();else w.style.maxWidth = this.maxSize.toString();
	      }

	      b.appendChild(w);

	      if (this.type == ToolStripItemType.Default) {
	        if (this.template) {
	          var c = this.drawContent();
	          w.appendChild(c);
	        }
	      }

	      if (this.type == ToolStripItemType.Icon && this.dataMfc || this.imageSrc) {
	        var img = document.createElement("img");
	        if (this.imageSrc) img.src = this.imageSrc; //  if (this.parent.orientation == Orientation.Vertical)

	        img.style.maxHeight = s.toString(); // else

	        img.style.maxWidth = s.toString();
	        w.appendChild(img);
	      }

	      if (this.type != ToolStripItemType.Separator && this.type != ToolStripItemType.Icon) {
	        if (this.title || this.type == ToolStripItemType.Default) {
	          var t = document.createElement("a");
	          t.innerHTML = this.title;
	          if (this.titleColor) t.style.color = this.titleColor;
	          w.appendChild(t);
	        }
	      }

	      this._element = b;
	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      this.raiseDraw();
	      return b;
	    } // Properties

	    /**
	    * Gets the type of the item.
	    * @type {ToolStripItemType} 
	    * @summary The type of the item.
	    */

	  }, {
	    key: "type",
	    get: function get() {
	      return this._type;
	    }
	  }]);

	  return ToolStripItem;
	}(ListItem);

	/**
	* @class Represents a content, which can be either templated or rendered as an IFrame.
	* @private
	*/

	var Content = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the Content class.
	   * @constructor
	   */
	  function Content(parent) {
	    var _this = this;

	    classCallCheck(this, Content);

	    this._parent = parent;
	    this._contentLoad = new controls.EventDispatcher();

	    this.contentLoadHandler = function (e) {
	      return _this.raiseContentLoad(e);
	    };
	  }

	  createClass(Content, [{
	    key: "element",
	    get: function get() {
	      return this._element;
	    }
	  }, {
	    key: "innerContent",
	    get: function get() {
	      return this._element.childNodes[0];
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this.navigateUrl) {
	        this.innerContent.removeEventListener("load", this.contentLoadHandler);
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (this.navigateUrl) {
	        this.innerContent.addEventListener("load", this.contentLoadHandler);
	      }

	      if (this.templateUrl) {
	        var obj = document.createElement("object");
	        obj.style.visibility = "hidden";
	        obj.style.width = "0";
	        obj.style.height = "0";
	        obj.type = "text/html";
	        obj.data = this.templateUrl;
	        obj.style.visibility = "hidden"; // wait for the object to be loaded before applying its content as a window template

	        obj.addEventListener("load", function () {
	          this.template = obj.contentDocument.body.innerHTML;
	          this.raiseContentLoad(controls.EventArgs.Empty);
	          document.body.removeChild(obj);
	        }.bind(this));
	        document.body.appendChild(obj);
	      }
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-content";
	      result = content;

	      if (this.navigateUrl) {
	        var c = document.createElement("iframe");
	        c.src = this.navigateUrl;
	        content.appendChild(c);
	      } else if (this.template) {
	        var c = document.createElement("div");
	        controls.DomUtils.addCssClass(c, "mfc-scrollable");
	        c.innerHTML = this.template;
	        content.appendChild(c);
	      } else {
	        var c = document.createElement("div");
	        content.appendChild(c);
	      }

	      this._element = content;
	      return result;
	    }
	  }, {
	    key: "updateBounds",
	    value: function updateBounds() {
	      var c = this.innerContent;
	      controls.DomUtils.setSize(c, new drawing.Rect(0, 0, 0, 0));
	      var b = controls.DomUtils.getBounds(c.parentNode);
	      controls.DomUtils.setSize(c, b);
	    } // Properties

	    /**
	    * Gets the parent control of this content.
	    * @type {Object} 
	    * @summary The parent control of this content.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	      }
	    }
	    /**
	    * Gets or sets the content template.
	    * @type {String} 
	    * @summary An HTML string representing the content template.
	    */

	  }, {
	    key: "template",
	    get: function get() {
	      return this._template;
	    },
	    set: function set(value) {
	      var oldValue = this._template;
	      this._template = value;
	      this.onPropertyChanged('template', oldValue, value);
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded as a content.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded as a content.
	    */

	  }, {
	    key: "templateUrl",
	    get: function get() {
	      return this._templateUrl;
	    },
	    set: function set(value) {
	      var oldValue = this._templateUrl;
	      this._templateUrl = value;
	      this.onPropertyChanged('templateUrl', oldValue, value);
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded as a content.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded as a content.
	    */

	  }, {
	    key: "navigateUrl",
	    get: function get() {
	      return this._navigateUrl;
	    },
	    set: function set(value) {
	      var oldValue = this._navigateUrl;
	      this._navigateUrl = value;
	      this.onPropertyChanged('navigateUrl', oldValue, value);
	    } // Event Handlers

	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {} // Events

	    /**
	    * Raises the contentLoad event.
	    */

	  }, {
	    key: "raiseContentLoad",
	    value: function raiseContentLoad(args) {
	      if (this.templateUrl) {
	        this.element.innerHTML = "";
	        var c = document.createElement("div");
	        controls.DomUtils.addCssClass(c, "mfc-scrollable");
	        c.innerHTML = this._template;
	        this.element.appendChild(c);
	      }

	      this.updateBounds();

	      this._contentLoad.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the content is loaded.
	    */

	  }, {
	    key: "contentLoad",
	    get: function get() {
	      return this._contentLoad;
	    }
	  }]);

	  return Content;
	}();

	function _createSuper$t(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$t(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$t() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a tab page in a TabControl.
	* @augments ListItem
	*/

	var TabPage = /*#__PURE__*/function (_ListItem) {
	  inherits(TabPage, _ListItem);

	  var _super = _createSuper$t(TabPage);

	  /**
	   * Initializes a new instance of the TabPage class.
	   * @constructor
	   * @param {String} [title] The display text of this tab.
	   */
	  function TabPage(title) {
	    var _this;

	    classCallCheck(this, TabPage);

	    _this = _super.call(this, title);
	    _this._visible = false;
	    _this._allowClose = false;

	    _this._contentLoadHandler = function (sender, args) {
	      _this.onContentLoad(sender, args);
	    };

	    _this.header = new ToolStripItem(ToolStripItemType.Label, title);
	    _this.header.tooltip = title;
	    _this.content = new Content(assertThisInitialized$1(_this));

	    _this.content.contentLoad.addEventListener(_this._contentLoadHandler);

	    _this._contentLoad = new controls.EventDispatcher();
	    return _this;
	  }
	  /**
	  * ListItem.attach override.
	  * @private
	  */


	  createClass(TabPage, [{
	    key: "detach",
	    value: function detach() {
	      this.content.contentLoad.removeEventListener(this._contentLoadHandler);
	      this.content.detach();

	      _get$1(_getPrototypeOf$1(TabPage.prototype), "detach", this).call(this);
	    }
	    /**
	    * ListItem.attach override.
	    * @private
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      this.content.attach();

	      _get$1(_getPrototypeOf$1(TabPage.prototype), "attach", this).call(this);
	    }
	    /**
	    * ListItem.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var b = document.createElement("li");
	      controls.DomUtils.addCssClass(b, "mfc-tabpage");
	      if (this.cssClass) controls.DomUtils.addCssClass(b, this.cssClass);
	      var c = document.createElement("div");
	      controls.DomUtils.addCssClass(c, "mfc-tabpage-content");
	      c.appendChild(this.content.draw());
	      b.appendChild(c);
	      this._element = b;
	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      return b;
	    } // Properties

	    /**
	    * Gets the parent control of this page.
	    * @type {TabControl} 
	    * @summary The parent control of this page.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	        this.header.parent = value;
	      }
	    }
	    /**
	    * Gets or sets the page title.
	    * @type {String} 
	    * @summary The text to display in the page header.
	    */

	  }, {
	    key: "title",
	    get: function get() {
	      return this.header.title;
	    },
	    set: function set(value) {
	      if (this.header.title != value) {
	        this.header.title = value;
	      }
	    }
	    /**
	    * Gets or sets the page content template.
	    * @type {String} 
	    * @summary An HTML string representing the content template.
	    */

	  }, {
	    key: "template",
	    get: function get() {
	      return this.content.template;
	    },
	    set: function set(value) {
	      this.content.template = value;
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded as a content template.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded as a content template.
	    */

	  }, {
	    key: "templateUrl",
	    get: function get() {
	      return this.content.templateUrl;
	    },
	    set: function set(value) {
	      this.content.templateUrl = value;
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded in the control.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded in the control's content IFrame.
	    */

	  }, {
	    key: "navigateUrl",
	    get: function get() {
	      return this.content.navigateUrl;
	    },
	    set: function set(value) {
	      this.content.navigateUrl = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to show a close button in the header of this tab page.
	    * @type {Boolean} 
	    * @summary true to show a close button, otherwise false.
	    */

	  }, {
	    key: "allowClose",
	    get: function get() {
	      return this._allowClose;
	    },
	    set: function set(value) {
	      if (this._allowClose != value) {
	        var oldValue = this._allowClose;
	        this._allowClose = value;
	        this.onPropertyChanged('allowClose', oldValue, value);
	      }
	    } // Event Handlers

	    /**
	    * onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "visible") {
	        if (this.loaded && newValue) this.content.updateBounds();
	      }

	      _get$1(_getPrototypeOf$1(TabPage.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onContentLoad",
	    value: function onContentLoad(sender, args) {
	      this._contentLoad.raiseEvent(this, args);
	    } // Events

	    /**
	    * Raised when the page's content is loaded.
	    * @event contentLoad
	    * @type {EventDispatcher}
	    * @property {TabPage} sender
	    * @property {EventArgs} args
	    */

	  }, {
	    key: "contentLoad",
	    get: function get() {
	      return this._contentLoad;
	    }
	  }]);

	  return TabPage;
	}(ListItem);

	function _arrayWithoutHoles(arr) {
	  if (Array.isArray(arr)) {
	    for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) {
	      arr2[i] = arr[i];
	    }

	    return arr2;
	  }
	}

	var arrayWithoutHoles$1 = _arrayWithoutHoles;

	function _iterableToArray(iter) {
	  if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter);
	}

	var iterableToArray$1 = _iterableToArray;

	function _nonIterableSpread() {
	  throw new TypeError("Invalid attempt to spread non-iterable instance");
	}

	var nonIterableSpread$1 = _nonIterableSpread;

	var arrayWithoutHoles = arrayWithoutHoles$1;

	var iterableToArray = iterableToArray$1;

	var nonIterableSpread = nonIterableSpread$1;

	function _toConsumableArray(arr) {
	  return arrayWithoutHoles(arr) || iterableToArray(arr) || nonIterableSpread();
	}

	var toConsumableArray = _toConsumableArray;

	function _createSuper$s(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$s(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$s() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in a ToolStrip control, that displays a drop-down menu.
	* @augments ListItem
	*/

	var ToolStripMenuItem = /*#__PURE__*/function (_ToolStripItem) {
	  inherits(ToolStripMenuItem, _ToolStripItem);

	  var _super = _createSuper$s(ToolStripMenuItem);

	  /**
	   * Initializes a new instance of the ToolStripMenuItem class.
	   * @constructor
	   * @param {String} [title] The display text of this item.
	   * @param {Array} [menuItems] The menu items to display.
	   * @param {Function} [menuCallback] The callback function to invoke when the menu is closed.
	   */
	  function ToolStripMenuItem(title, menuItems, menuCallback) {
	    var _this;

	    classCallCheck(this, ToolStripMenuItem);

	    _this = _super.call(this, ToolStripItemType.Default, title);
	    _this.menuItems = menuItems;
	    _this.menuCallback = menuCallback;
	    return _this;
	  }

	  return ToolStripMenuItem;
	}(ToolStripItem);

	function _createSuper$r(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$r(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$r() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a window, which can be either templated or rendered as an IFrame.
	* @augments UIControl
	*/

	var WindowBase = /*#__PURE__*/function (_UIControl) {
	  inherits(WindowBase, _UIControl);

	  var _super = _createSuper$r(WindowBase);

	  /**
	   * Initializes a new instance of the WindowBase class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function WindowBase(element, componentType) {
	    var _this;

	    classCallCheck(this, WindowBase);

	    _this = _super.call(this, element, null, componentType);
	    _this._buttonClick = new controls.EventDispatcher();
	    _this._contentLoad = new controls.EventDispatcher();
	    _this._windowOpening = new controls.EventDispatcher();
	    _this._windowOpen = new controls.EventDispatcher();
	    _this._windowClosing = new controls.EventDispatcher();
	    _this._windowClose = new controls.EventDispatcher();
	    _this._stateChanging = new controls.EventDispatcher();
	    _this._stateChanged = new controls.EventDispatcher();

	    _this.contentLoadHandler = function (e) {
	      return _this.raiseContentLoad(e);
	    };

	    return _this;
	  }

	  createClass(WindowBase, [{
	    key: "getElement",
	    value: function getElement() {
	      if (this.host) {
	        if (this.host.shadowParent) {
	          var element = this.host.shadowParent.querySelector("#" + this._element.id);
	          if (element) return element;
	        }
	      }

	      return _get$1(_getPrototypeOf$1(WindowBase.prototype), "getElement", this).call(this);
	    }
	  }, {
	    key: "getInnerContent",
	    value: function getInnerContent() {
	      if (!this.Dom.innerContent) {
	        this.Dom.innerContent = this.getElement().querySelector("div.mfc-content").childNodes[0];
	      }

	      return this.Dom.innerContent;
	    }
	    /**
	    * Control.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this.navigateUrl) {
	        this.getInnerContent().removeEventListener("load", this.contentLoadHandler);
	      }

	      _get$1(_getPrototypeOf$1(WindowBase.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (this.navigateUrl) {
	        this.getInnerContent().addEventListener("load", this.contentLoadHandler);
	      }

	      if (this.templateUrl) {
	        var obj = document.createElement("object");
	        obj.style.visibility = "hidden";
	        obj.style.width = "0";
	        obj.style.height = "0";
	        obj.type = "text/html";
	        obj.data = this.templateUrl; // wait for the object to be loaded before applying its content as a window template

	        obj.addEventListener("load", function () {
	          this.template = obj.contentDocument.body.innerHTML;
	          this.raiseContentLoad(controls.EventArgs.Empty);
	          document.body.removeChild(obj);
	        }.bind(this));
	        document.body.appendChild(obj);
	      }

	      _get$1(_getPrototypeOf$1(WindowBase.prototype), "attach", this).call(this);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-content";
	      result = content;

	      if (this.navigateUrl) {
	        var c = document.createElement("iframe");
	        c.src = this.navigateUrl;
	        content.appendChild(c);
	      } else if (this.template) {
	        var c = document.createElement("div");
	        controls.DomUtils.addCssClass(c, "mfc-scrollable");
	        c.innerHTML = this.template;
	        content.appendChild(c);
	      } else {
	        var c = document.createElement("div");
	        content.appendChild(c);
	      }

	      return result;
	    } // Properties

	    /**
	    * Gets or sets the window content template.
	    * @type {String} 
	    * @summary An HTML string representing the content template.
	    */

	  }, {
	    key: "template",
	    get: function get() {
	      return this._template;
	    },
	    set: function set(value) {
	      var oldValue = this._template;
	      this._template = value;
	      this.onPropertyChanged('template', oldValue, value);
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded in the control.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded in the control's content IFrame.
	    */

	  }, {
	    key: "templateUrl",
	    get: function get() {
	      return this._templateUrl;
	    },
	    set: function set(value) {
	      var oldValue = this._templateUrl;
	      this._templateUrl = value;
	      this.onPropertyChanged('templateUrl', oldValue, value);
	    }
	    /**
	    * Gets or sets the URL of the page that will be loaded in the control.
	    * @type {String} 
	    * @summary A string specifying the URL of the web page, that will be loaded in the control's content IFrame.
	    */

	  }, {
	    key: "navigateUrl",
	    get: function get() {
	      return this._navigateUrl;
	    },
	    set: function set(value) {
	      var oldValue = this._navigateUrl;
	      this._navigateUrl = value;
	      this.onPropertyChanged('navigateUrl', oldValue, value);
	    }
	    /**
	    * Gets the host of this window.
	    * @type {Container}
	    * @summary The host control.
	    */

	  }, {
	    key: "host",
	    get: function get() {
	      return this._host;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._host != value) {
	        this._host = value;
	        if (!this.theme) this.theme = this._host.theme;
	      }
	    }
	    /**
	    * Gets the host element.
	    * @type {HTMLElement}
	    * @summary The host element.
	    */

	  }, {
	    key: "hostElement",
	    get: function get() {
	      if (this.host) return this.host.getContent();
	      if (this._hostElement) return this._hostElement;

	      if (this.element) {
	        var p = this.element.parentNode;
	        if (p) return p instanceof ShadowRoot ? p.host.parentNode : p;
	      }

	      return document.body;
	    }
	    /**
	    * Gets the bounds of this control, relative to its host element.
	    * @type {Rect} 
	    * @summary The bounds.
	    */

	  }, {
	    key: "bounds",
	    get: function get() {
	      var b = controls.DomUtils.getBounds(this.element, this.hostElement);
	      return new drawing.Rect(b.x, b.y, b.width, b.height);
	    }
	    /**
	    * Gets or sets the state of this window.
	    * @type {WindowState} 
	    * @summary The window state.
	    */

	  }, {
	    key: "windowState",
	    get: function get() {
	      return this._windowState;
	    },
	    set: function set(value) {
	      if (this._windowState != value) {
	        var oldValue = this._windowState;
	        this._windowState = value;
	        this.onPropertyChanged('windowState', oldValue, value);
	      }
	    } // Event Handlers

	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "template") {
	        if (this.loaded) {
	          this.getContent().innerHTML = "";
	          var c = document.createElement("div");
	          controls.DomUtils.addCssClass(c, "mfc-scrollable");
	          c.innerHTML = this._template;
	          this.getContent().appendChild(c);
	          delete this.Dom.innerContent;
	          this.updateBounds();
	        }
	      }

	      _get$1(_getPrototypeOf$1(WindowBase.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    } // Events

	    /**
	    * Raises the contentLoad event.
	    * @private
	    */

	  }, {
	    key: "raiseContentLoad",
	    value: function raiseContentLoad(args) {
	      this._contentLoad.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the windows's contents are loaded.
	    * @event contentLoad
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	    * @property {EventArgs} args
	    */

	  }, {
	    key: "contentLoad",
	    get: function get() {
	      return this._contentLoad;
	    }
	    /**
	    * Raises the opening event.
	    * @private
	    */

	  }, {
	    key: "raiseOpening",
	    value: function raiseOpening(args) {
	      this.windowOpening.raiseEvent(this, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when the window is opening.
	    * @event windowOpening
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "windowOpening",
	    get: function get() {
	      return this._windowOpening;
	    }
	    /**
	    * Raises the open event.
	    * @private
	    */

	  }, {
	    key: "raiseOpen",
	    value: function raiseOpen(args) {
	      this._windowOpen.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the window is opened.
	    * @event windowOpen
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "windowOpen",
	    get: function get() {
	      return this._windowOpen;
	    }
	    /**
	    * Raises the closing event.
	    * @private
	    */

	  }, {
	    key: "raiseClosing",
	    value: function raiseClosing(args) {
	      this._windowClosing.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the window is closing.
	    * @event windowClosing
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "windowClosing",
	    get: function get() {
	      return this._windowClosing;
	    }
	    /**
	    * Raises the close event.
	    * @private
	    */

	  }, {
	    key: "raiseClose",
	    value: function raiseClose(args) {
	      this._windowClose.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the window is closed.
	    * @event windowClose
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "windowClose",
	    get: function get() {
	      return this._windowClose;
	    }
	    /**
	    * Raises the stateChanging event.
	    * @private
	    */

	  }, {
	    key: "raiseStateChanging",
	    value: function raiseStateChanging(args) {
	      this._stateChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the window's state is changing.
	    * @event stateChanging
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "stateChanging",
	    get: function get() {
	      return this._stateChanging;
	    }
	    /**
	    * Raises the stateChanged event.
	    * @private
	    */

	  }, {
	    key: "raiseStateChanged",
	    value: function raiseStateChanged(args) {
	      this._stateChanged.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the window's state is changed.
	    * @event stateChanged
	    * @type {EventDispatcher}
	    * @property {WindowBase} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "stateChanged",
	    get: function get() {
	      return this._stateChanged;
	    }
	  }]);

	  return WindowBase;
	}(UIControl);

	/**
	* @private
	*/

	var ResizeBehavior = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the ResizeBehavior class.
	   * @constructor
	   */
	  function ResizeBehavior(control, options) {
	    var _this = this;

	    classCallCheck(this, ResizeBehavior);

	    if (!options) {
	      options = {};
	    }

	    this._control = control;
	    this._target = control.element;
	    this._handles = options.handles;
	    this.parent = options.parent || document.body;
	    this.stayInParent = options.stayInParent || (options.parent ? true : false);
	    this.minSize = options.minSize || new drawing.Size(100, 20);

	    if (this.parent && this.parent.style) {
	      this.cacheParentCursor = this.parent.style.cursor;
	    }

	    this.content = options.content || null;
	    this.overlayed = options.overlayed;

	    if (this.parent) {
	      var parentRect = controls.DomUtils.getRect(this.parent);

	      if (parentRect.height == 0 || parentRect.width == 0) {
	        this.stayInParent = false;
	      }
	    }

	    this.mouseDownHandler = function (e) {
	      return _this.onMouseDown(e);
	    };

	    [].slice.call(this.handles, 0).forEach(function (h) {
	      h.addEventListener('mousedown', this.mouseDownHandler);
	    }, this);

	    this.mouseMoveHandler = function (e) {
	      return _this.onMouseMove(e);
	    };

	    document.addEventListener('mousemove', this.mouseMoveHandler);

	    this.mouseUpHandler = function (e) {
	      return _this.onMouseUp(e);
	    };

	    document.addEventListener('mouseup', this.mouseUpHandler); // Events

	    this._resizeStart = new controls.EventDispatcher();
	    this._resize = new controls.EventDispatcher();
	    this._resizeEnd = new controls.EventDispatcher();
	  }

	  createClass(ResizeBehavior, [{
	    key: "control",
	    get: function get() {
	      return this._control;
	    }
	  }, {
	    key: "detach",
	    value: function detach() {
	      [].slice.call(this.handles, 0).forEach(function (h) {
	        h.removeEventListener('mousedown', this.mouseDownHandler);
	      }, this);
	      document.removeEventListener("mousemove", this.mouseMoveHandler);
	      document.removeEventListener("mouseup", this.mouseUpHandler);
	    } //Events

	  }, {
	    key: "onMouseDown",
	    value: function onMouseDown(e) {
	      this.startPos = this.getCursorPos(e, this.parent);
	      this.curHandle = e.target;
	      this.initialPos = new drawing.Point(e.offsetX, e.offsetY);
	      this.initialBounds = controls.DomUtils.getBounds(this.target, this.parent);
	      this.initialRect = new drawing.Rect(this.initialBounds.x, this.initialBounds.y, this.initialBounds.width, this.initialBounds.height); // To prevent text selection in browsers while dragging.

	      controls.DomUtils.eventHandled(e || window.event);
	    }
	  }, {
	    key: "onMouseMove",
	    value: function onMouseMove(e) {
	      if (!this.curHandle) {
	        return;
	      }

	      if (!this.isResizing) {
	        this.startResize(e);
	      }

	      if (this.isResizing) {
	        // To prevent text selection in browsers while dragging.
	        controls.DomUtils.eventHandled(e || window.event);
	        return this.doResize(e);
	      }
	    }
	  }, {
	    key: "onMouseUp",
	    value: function onMouseUp(e) {
	      if (this.isResizing) {
	        this.endResize(e);
	      }

	      this.setCursor();
	      this.startPos = null;
	      this.curHandle = null;
	    } //Methods

	  }, {
	    key: "startResize",
	    value: function startResize(e) {
	      if (this.mouseMoved(e)) {
	        var r = this.onResizeStart(e, InteractionType.Resize); // if (EventManager.raiseEvent(this, Events.resizeStart, new WebUI.DragEventArgs({ rawEventArgs: e, action: MindFusion.UI.WebForms.EnabledInteraction.Resize })))
	        //  {

	        if (r) {
	          this.isResizing = true;

	          if (this.overlayed) {
	            this.addOverlay();
	          }
	        } else {
	          this.curHandle = null;
	          this.setCursor(-1);
	        }
	      }
	    }
	  }, {
	    key: "addOverlay",
	    value: function addOverlay() {
	      var overlay = document.createElement("div");
	      overlay.className = 'mfc-overlay-resize';
	      this.content.appendChild(overlay);
	      overlay.addEventListener('mousemove', this.mouseMoveHandler);
	      this.overlay = overlay;
	    }
	  }, {
	    key: "doResize",
	    value: function doResize(e) {
	      var point = this.getCursorPos(e, this.parent);
	      var rc = this.control.bounds;
	      var bounds = this.control.bounds;
	      var index = +this.curHandle.getAttribute("data-index");
	      this.setCursor(index);

	      switch (index) {
	        case 0:
	          point.x -= this.initialPos.x;
	          point.y -= this.initialPos.y;

	          if (point.x < rc.right() && point.y < rc.bottom()) {
	            rc = this.makeRect(point.x, point.y, rc.right(), rc.bottom(), bounds, index);
	          }

	          break;

	        case 1:
	          point.x += this.initialPos.x;
	          point.y -= this.initialPos.y;

	          if (point.x > rc.x && point.y < rc.bottom()) {
	            rc = this.makeRect(rc.x, point.y, point.x, rc.bottom(), bounds, index);
	          }

	          break;

	        case 2:
	          point.x += this.initialPos.x;
	          point.y += this.initialPos.y;

	          if (point.x > rc.x && point.y > rc.y) {
	            rc = this.makeRect(rc.x, rc.y, point.x, point.y, bounds, index);
	          }

	          break;

	        case 3:
	          point.x -= this.initialPos.x;
	          point.y += this.initialPos.y;

	          if (point.x < rc.right() && point.y > rc.y) {
	            rc = this.makeRect(point.x, rc.y, rc.right(), point.y, bounds, index);
	          }

	          break;

	        case 4:
	          point.y += this.initialPos.y;

	          if (point.y < rc.bottom() && point.y + this.minSize.height < rc.bottom()) {
	            rc = this.makeRect(rc.x, point.y, rc.right(), rc.bottom(), bounds, index);
	          }

	          break;

	        case 5:
	          point.x += this.initialPos.x;
	          rc = this.makeRect(rc.x, rc.y, Math.max(point.x, rc.x), rc.bottom(), bounds, index);
	          break;

	        case 6:
	          point.y += this.initialPos.y;
	          rc = this.makeRect(rc.x, rc.y, rc.right(), Math.max(point.y, rc.y), bounds, index);
	          break;

	        case 7:
	          point.x -= this.initialPos.x;

	          if (point.x < rc.right()) {
	            rc = this.makeRect(point.x, rc.y, rc.right(), rc.bottom(), bounds, index);
	          }

	          break;
	      }

	      this.currentRect = rc;
	      var r = this.onResize(e, InteractionType.Resize);

	      if (r) {
	        //   if (EventManager.raiseEvent(this, Events.resize, new WebUI.DragEventArgs({ rawEventArgs: e, action: MindFusion.UI.WebForms.EnabledInteraction.Resize })))
	        //   {
	        if (!this.control.minWidth.isEmpty) rc.width = Math.max(rc.width, this.control.minWidth.value);
	        if (!this.control.minHeight.isEmpty) rc.height = Math.max(rc.height, this.control.minHeight.value);
	        var rect = rc;
	        this.control.left = new common.Unit(rect.x);
	        this.control.top = new common.Unit(rect.y);
	        this.control.width = new common.Unit(rect.width);
	        this.control.height = new common.Unit(rect.height);
	        this.control.updateBounds(); // if (this.overlayed) {
	        //   this.overlay.style.width = contentBounds.width + 'px';
	        //   this.overlay.style.height = contentBounds.height + 'px';
	        // }
	      } else {
	        this.setCursor(-1);
	      }
	    }
	  }, {
	    key: "endResize",
	    value: function endResize(e) {
	      if (this.overlay) {
	        this.overlay.removeEventListener('mousemove', this.mouseMoveHandler);
	        controls.DomUtils.removeNode(this.overlay, this.overlay.parentNode);
	      }

	      var r = this.onResizeEnd(e, InteractionType.Resize);

	      if (!r) {
	        var rect = this.initialBounds;
	        this.control.left = new common.Unit(rect.x);
	        this.control.top = new common.Unit(rect.y);
	        this.control.width = new common.Unit(rect.width);
	        this.control.height = new common.Unit(rect.height);
	        this.control.updateBounds();
	      }

	      this.isResizing = false;
	    }
	    /* Events */

	    /**
	    * Raises the resizeStart event.
	    */

	  }, {
	    key: "onResizeStart",
	    value: function onResizeStart(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._resizeStart.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "resizeStart",
	    get: function get() {
	      return this._resizeStart;
	    }
	    /**
	    * Raises the resize event.
	    */

	  }, {
	    key: "onResize",
	    value: function onResize(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._resize.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "resize",
	    get: function get() {
	      return this._resize;
	    }
	    /**
	    * Raises the resizeEnd event.
	    */

	  }, {
	    key: "onResizeEnd",
	    value: function onResizeEnd(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._resizeEnd.raiseEvent(this, args);

	      return !args.cancel;
	    }
	  }, {
	    key: "resizeEnd",
	    get: function get() {
	      return this._resizeEnd;
	    } //Helpers

	  }, {
	    key: "mouseMoved",
	    value: function mouseMoved(e) {
	      var curPos = this.getCursorPos(e, this.parent);
	      if (Math.abs(curPos.x - this.startPos.x) > 0) return true;
	      if (Math.abs(curPos.y - this.startPos.y) > 0) return true;
	      return false;
	    }
	  }, {
	    key: "makeRect",
	    value: function makeRect(x1, y1, x2, y2, bounds, handle) {
	      var rect;
	      var parentRect = controls.DomUtils.getRect(this.parent);

	      if (this.stayInParent) {
	        rect = drawing.Rect.fromLTRB(Math.max(x1, parentRect.x), Math.max(y1, parentRect.y), Math.min(x2, parentRect.right()), Math.min(y2, parentRect.bottom()));
	      } else {
	        rect = drawing.Rect.fromLTRB(x1, y1, x2, y2);
	      }

	      if (handle != 4 && rect.width < this.minSize.width) {
	        rect.width = bounds.width;
	        rect.x = bounds.x;
	      }

	      if (handle != 4 && rect.height < this.minSize.height) {
	        rect.height = bounds.height;
	        rect.y = bounds.y;
	      }

	      return rect;
	    }
	  }, {
	    key: "setCursor",
	    value: function setCursor(handle) {
	      var cursor;

	      if (this.cacheParentCursor) {
	        cursor = this.cacheParentCursor;
	      } else {
	        cursor = controls.MouseCursors.Default;
	      }

	      if (handle == 0 || handle == 2) cursor = controls.MouseCursors.DiagonalResize;
	      if (handle == 1 || handle == 3) cursor = controls.MouseCursors.CounterDiagonalResize;
	      if (handle == 4 || handle == 6) cursor = controls.MouseCursors.VerticalResize;
	      if (handle == 5 || handle == 7) cursor = controls.MouseCursors.HorizontalResize;
	      if (handle == -1) cursor = controls.MouseCursors.NotAllowed;
	      this.target.style.cursor = cursor;

	      if (this.parent && this.parent.style) {
	        this.parent.style.cursor = cursor;
	      }
	    }
	  }, {
	    key: "getCursorPos",
	    value: function getCursorPos(e, element) {
	      var pos = controls.DomUtils.getCursorPosition(e, element);
	      return pos;
	    } // Property getters and setters

	    /**
	    * Gets the DomElement object that the ResizeBehavior is associated with.
	    * @returns {Object} The DomElement object.
	    */

	  }, {
	    key: "target",
	    get: function get() {
	      return this._target;
	    }
	    /**
	    * Gets the DomElement object from which the drag operation can be initiated.
	    * @returns {Object} The DomElement object.
	    */

	  }, {
	    key: "handles",
	    get: function get() {
	      return this._handles;
	    }
	    /**
	    * Gets the parent DomElement object that will define the constrains of a drag operation.
	    * @returns {Object} The DomElement object.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * Sets the parent DomElement object that will define the constrains of a drag operation.
	    * @param {Object} value The DomElement object.
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value && value != null) {
	        this._parent = value;
	      }
	    }
	  }, {
	    key: "minSize",
	    get: function get() {
	      return this._minSize;
	    },
	    set: function set(value) {
	      this._minSize = value;
	    }
	  }]);

	  return ResizeBehavior;
	}();

	var css_248z$8 = ".mfc-windowhost div,\r\n.mfc-window div,\r\n.mfc-window {\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-windowhost {\r\n    position: relative;\r\n}\r\n\r\n.mfc-windowhost>.mfc-wrapper {\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\n\r\n.mfc-windowhost>.mfc-wrapper,\r\n.mfc-windowhost>.mfc-wrapper .mfc-content {\r\n    left: 0;\r\n    top: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n}\r\n\r\n.mfc-windowhost,\r\n.mfc-window {\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    overflow: hidden;\r\n}\r\n\r\n.mfc-window {\r\n    position: absolute;\r\n    left: 0;\r\n    top: 0;\r\n    overflow: hidden;\r\n    cursor: default;\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n}\r\n\r\n.mfc-window .mfc-header,\r\n.mfc-window .mfc-footer {\r\n    flex: 0 0 auto;\r\n    text-align: left;\r\n}\r\n\r\n.mfc-window .mfc-content {\r\n    flex: 1 1 auto;\r\n}\r\n\r\n.mfc-window .mfc-resize-wrapper {\r\n    flex: 0 0 5px;\r\n}\r\n\r\n.mfc-window .mfc-resize.mfc-resize-left,\r\n.mfc-window .mfc-resize.mfc-resize-right,\r\n.mfc-window .mfc-resize.mfc-resize-topleft,\r\n.mfc-window .mfc-resize.mfc-resize-topright,\r\n.mfc-window .mfc-resize.mfc-resize-bottomleft,\r\n.mfc-window .mfc-resize.mfc-resize-bottomright {\r\n    flex: 0 0 5px;\r\n    width: 5px;\r\n}\r\n\r\n.mfc-window .mfc-resize.mfc-resize-top,\r\n.mfc-window .mfc-resize.mfc-resize-bottom {\r\n    flex: 1 1 100%;\r\n}\r\n\r\n.mfc-window:not(.mfc-resizable) .mfc-resize-wrapper,\r\n.mfc-window:not(.mfc-resizable) .mfc-resize {\r\n    display: none;\r\n}\r\n\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-top,\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-bottom {\r\n    cursor: n-resize;\r\n}\r\n\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-left,\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-right {\r\n    cursor: w-resize;\r\n}\r\n\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-topleft,\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-bottomright {\r\n    cursor: nw-resize;\r\n}\r\n\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-topright,\r\n.mfc-window.mfc-resizable .mfc-resize.mfc-resize-bottomleft {\r\n    cursor: ne-resize;\r\n}\r\n\r\n.mfc-window.mfc-draggable .mfc-header {\r\n    cursor: move;\r\n}\r\n\r\n.mfc-window .mfc-header {\r\n    display: flex;\r\n}\r\n\r\n.mfc-window .mfc-header>.mfc-toolstrip-wrapper,\r\n.mfc-window .mfc-header .mfc-window-title {\r\n    width: 100%;\r\n}\r\n\r\n.mfc-window .mfc-header .mfc-window-title a {\r\n    margin: 0;\r\n    margin-left: 4px;\r\n}\r\n\r\n.mfc-window.mfc-minimized .mfc-resize-wrapper,\r\n.mfc-window.mfc-minimized .mfc-resize-left,\r\n.mfc-window.mfc-minimized .mfc-resize-right,\r\n.mfc-window.mfc-minimized .mfc-content,\r\n.mfc-window.mfc-minimized .mfc-footer {\r\n    display: none;\r\n}\r\n\r\n.mfc-window.mfc-minimized {\r\n    height: auto !important;\r\n    width: auto !important;\r\n}\r\n\r\n.mfc-window.mfc-maximized {\r\n    top: 0 !important;\r\n    left: 0 !important;\r\n    width: 100% !important;\r\n    height: 100% !important;\r\n}\r\n\r\n.mfc-windowhost .mfc-window.mfc-maximized {\r\n    border: none;\r\n    box-shadow: none;\r\n}\r\n\r\n.mfc-windowhost .mfc-window.mfc-maximized .mfc-header,\r\n.mfc-windowhost .mfc-window.mfc-maximized .mfc-footer,\r\n.mfc-windowhost .mfc-window.mfc-maximized .mfc-resize-wrapper,\r\n.mfc-windowhost .mfc-window.mfc-maximized .mfc-resize-left,\r\n.mfc-windowhost .mfc-window.mfc-maximized .mfc-resize-right {\r\n    display: none;\r\n}\r\n\r\n.mfc-window iframe {\r\n    width: 100%;\r\n    height: 100%;\r\n    border: 0;\r\n}\r\n\r\n.mfc-window .mfc-overlay-resize {\r\n    position: absolute;\r\n    top: 0;\r\n    left: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\n.mfc-window.mfc-modal {\r\n    z-index: 2;\r\n}\r\n\r\n.mfc-overlay-modal,\r\n.mfc-overlay-disabled,\r\n.mfc-overlay-interaction {\r\n    z-index: 1;\r\n    top: 0;\r\n    left: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n    background-color: rgba(0, 0, 0, 0.1)\r\n}\r\n\r\n.mfc-overlay-modal {\r\n    position: fixed;\r\n}\r\n\r\n.mfc-overlay-disabled,\r\n.mfc-overlay-interaction {\r\n    position: absolute;\r\n}\r\n\r\n.mfc-overlay-interaction {\r\n    background-color: transparent;\r\n}\r\n\r\n.mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolbutton-default a {\r\n    padding: 2px;\r\n    height: 100%;\r\n    width: 100%;\r\n    display: inline-block;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    margin: 2px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolbutton-default a {\r\n    background-image: url(\"icons/b_small.png\");\r\n    padding: 2px;\r\n    height: 14px;\r\n    width: 14px;\r\n    display: block;\r\n}\r\n\r\n.mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolstrip-item.mfc-toolbutton-show-all a {\r\n    background: url(\"icons/b_show-all.png\") no-repeat center center;\r\n}\r\n\r\n.mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolstrip-item.mfc-toolbutton-restore-all a {\r\n    background: url(\"icons/b_restore-all.png\") no-repeat center center;\r\n}\r\n\r\n.mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolstrip-item.mfc-toolbutton-minimize-all a {\r\n    background: url(\"icons/b_minimize-all.png\") no-repeat center center;\r\n}\r\n\r\n.mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolstrip-item.mfc-toolbutton-close-all a {\r\n    background: url(\"icons/b_close-all.png\") no-repeat center center;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-pin a {\r\n    background-position: -80px 0;\r\n}\r\n\r\n.mfc-pinned .mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-pin a {\r\n    background-position: -96px 0;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-refresh a {\r\n    background-position: -64px 0px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-minimize a {\r\n    background-position: 0px 0px;\r\n}\r\n\r\n.mfc-minimized .mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-minimize a {\r\n    background-position: -32px 0;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-maximize a {\r\n    background-position: -16px 0;\r\n}\r\n\r\n.mfc-maximized .mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-maximize a {\r\n    background-position: -32px 0;\r\n}\r\n\r\n.mfc-toolstrip.mfc-window-toolstrip .mfc-toolstrip-item.mfc-toolbutton-close a {\r\n    background-position: -48px 0;\r\n}\r\n\r\n.mfc-windowhost .mfc-toolstrip.mfc-windowhost-toolstrip .mfc-toolbutton-label {\r\n    padding: 0 10px;\r\n    border-right-width: 1px;\r\n    border-right-style: solid;\r\n}\r\n\r\n.mfc-windowhost .mfc-toolstrip-wrapper-left {\r\n    position: relative;\r\n    top: 0;\r\n    bottom: 0;\r\n    z-index: 99999;\r\n}\r\n\r\n.mfc-windowhost .mfc-toolstrip-wrapper-left.mfc-toolstrip-wrapper-collapsible {\r\n    position: absolute;\r\n}";
	styleInject(css_248z$8);

	var css_248z$7 = ".mfc-toolstrip.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev,\r\n.mfc-toolstrip.mfc-toolstrip-scrollable .mfc-toolstrip-cue-next {\r\n    position: absolute;\r\n    width: 16px;\r\n    height: 16px;\r\n    display: inline-block;\r\n    background-image: url(\"icons/b_small.png\");\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev,\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable .mfc-toolstrip-cue-next {\r\n    top: 50%;\r\n    background-position: -80px -2px;\r\n    margin-top: -8px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev,\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable .mfc-toolstrip-cue-next {\r\n    left: 50%;\r\n    background-position: -100px -2px;\r\n    margin-left: -8px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev {\r\n    left: 0;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev {\r\n    top: 0;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable .mfc-toolstrip-cue-next {\r\n    right: 0;\r\n    background-position: -80px -2px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable .mfc-toolstrip-cue-next {\r\n    bottom: 0;\r\n    background-position: -100px -2px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev,\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable .mfc-toolstrip-cue-prev {\r\n    transform: rotate(180deg);\r\n}\r\n\r\n.mfc-toolstrip {\r\n    position: relative;\r\n}\r\n\r\n.mfc-toolstrip>div {\r\n    top: 0;\r\n    bottom: 0;\r\n    left: 0;\r\n    right: 0;\r\n    overflow: hidden;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal:not(.mfc-toolstrip-scrollable)>div {\r\n    height: 100%;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-scrollable>div {\r\n    position: absolute;\r\n    left: 20px;\r\n    right: 20px;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical:not(.mfc-toolstrip-scrollable)>div {\r\n    height: 100%;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-scrollable>div {\r\n    position: absolute;\r\n    top: 20px;\r\n    bottom: 20px;\r\n}\r\n\r\n.mfc-toolstrip>div>ul {\r\n    position: relative;\r\n    list-style-type: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    overflow: visible;\r\n    white-space: nowrap;\r\n    height: 100%;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal>div>ul {\r\n    height: 100%;\r\n    display: flex;\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item {\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n    position: relative;\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item img {\r\n    pointer-events: none;\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item>div {\r\n    display: flex;\r\n    white-space: nowrap;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    flex: 1 1 100%;\r\n    align-items: center;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal .mfc-toolstrip-item>div {\r\n    height: 100%;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical .mfc-toolstrip-item>div {\r\n    width: 100%;\r\n    /*writing-mode: vertical-lr;*/\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item a {\r\n    cursor: pointer;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    display: block;\r\n    position: relative;\r\n    /* text-align: center;\r\n    margin: auto; */\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item.mfc-toolbutton-separator {\r\n    padding: 0 !important;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal .mfc-toolstrip-item.mfc-toolbutton-separator::after {\r\n    content: '';\r\n    position: absolute;\r\n    top: 0;\r\n    height: 100%;\r\n    border-right-width: 1px;\r\n    border-right-style: solid;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical .mfc-toolstrip-item.mfc-toolbutton-separator::after {\r\n    content: '';\r\n    position: absolute;\r\n    left: 0;\r\n    width: 100%;\r\n    border-bottom-width: 1px;\r\n    border-bottom-style: solid;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-collapsible {\r\n    height: 10px;\r\n    transition: height 500ms;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-collapsible {\r\n    width: 10px;\r\n    transition: width 500ms ease-in-out;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-collapsible ul {\r\n    opacity: 0;\r\n    transition: opacity 500ms ease-in-out;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-collapsible::after {\r\n    content: \" \";\r\n    position: absolute;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-horizontal.mfc-toolstrip-collapsible::after {\r\n    top: 0;\r\n    left: 50%;\r\n    border-color: #fff transparent transparent transparent;\r\n}\r\n\r\n.mfc-toolstrip.mfc-toolstrip-vertical.mfc-toolstrip-collapsible::after {\r\n    top: 50%;\r\n    right: 0;\r\n    border-color: transparent #fff transparent transparent;\r\n}\r\n\r\n.mfc-toolstrip .mfc-dropHolder {\r\n    position: relative;\r\n    border-right: 2px dotted;\r\n}\r\n\r\n.mfc-toolstrip .mfc-toolstrip-item.mfc-disabled {\r\n    opacity: 0.65;\r\n    cursor: not-allowed;\r\n}\r\n\r\n";
	styleInject(css_248z$7);

	function _createSuper$q(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$q(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$q() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a window with title and contents, which can be moved, resized and arranged interactively.
	* @augments WindowBase
	*/

	var Window = /*#__PURE__*/function (_WindowBase) {
	  inherits(Window, _WindowBase);

	  var _super = _createSuper$q(Window);

	  /**
	   * Initializes a new instance of the Window class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function Window(element, componentType) {
	    var _this;

	    classCallCheck(this, Window);

	    _this = _super.call(this, element, componentType || Window);
	    _this._windowState = WindowState.Normal;
	    _this._modal = false;
	    _this._allowPin = true;
	    _this._allowRefresh = true;
	    _this._allowDrag = true;
	    _this._allowResize = true;
	    _this._allowMinimize = true;
	    _this._allowMaximize = true;
	    _this._allowClose = true;
	    _this.title = "";
	    _this.width = new common.Unit(200);
	    _this.height = new common.Unit(200);
	    _this.minWidth = common.Unit.empty();
	    _this.minHeight = common.Unit.empty(); // Event handlers

	    _this._dragStartHandler = function (sender, args) {
	      _this.onDragStart(sender, args);
	    };

	    _this._dragEndHandler = function (sender, args) {
	      _this.onDragEnd(sender, args);
	    };

	    _this._resizeStartHandler = function (sender, args) {
	      _this.onResizeStart(sender, args);
	    };

	    _this._resizeEndHandler = function (sender, args) {
	      _this.onResizeEnd(sender, args);
	    };

	    _this._toolstripButtonClickHandler = function (sender, args) {
	      _this.onToolstripButtonClick(sender, args);
	    };

	    _this._headerClickHandler = function (e) {
	      return _this.onHeaderClick(e);
	    };

	    _this._headerDoubleClickHandler = function (e) {
	      return _this.onHeaderDoubleClick(e);
	    }; // Events


	    _this._dragStart = new controls.EventDispatcher();
	    _this._dragEnd = new controls.EventDispatcher();
	    _this._resizeStart = new controls.EventDispatcher();
	    _this._resizeEnd = new controls.EventDispatcher();
	    _this._headerClick = new controls.EventDispatcher(); // Command strip

	    _this._commandStrip = new ToolStrip();
	    _this.commandStrip.width = common.Unit.percentage(100);
	    _this.commandStrip.allowDrag = false;
	    _this.commandStrip.allowDrop = false;
	    _this.commandStrip.scrollable = false;
	    _this.commandStrip.cssClass = "mfc-window-toolstrip";
	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Icon);
	    tb.imageSrc = _this.iconSrc;
	    tb.data = "icon";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.dataIndex = -1;
	    tb.title = _this.title;
	    tb.cssClass = "mfc-window-title";
	    tb.data = "title";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 1;
	    tb.data = "pin";
	    tb.cssClass = "mfc-toolbutton-pin";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 2;
	    tb.data = "refresh";
	    tb.tooltip = "Refresh";
	    tb.cssClass = "mfc-toolbutton-refresh";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 3;
	    tb.data = "minimize";
	    tb.cssClass = "mfc-toolbutton-minimize";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 4;
	    tb.data = "maximize";
	    tb.cssClass = "mfc-toolbutton-maximize";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 5;
	    tb.data = "close";
	    tb.tooltip = "Close";
	    tb.cssClass = "mfc-toolbutton-close";

	    _this.commandStrip.items.add(tb);

	    return _this;
	  }
	  /**
	    * Control.dispose override.
	    */


	  createClass(Window, [{
	    key: "dispose",
	    value: function dispose() {
	      this.close();

	      _get$1(_getPrototypeOf$1(Window.prototype), "dispose", this).call(this);
	    }
	    /* Dom */

	    /**
	    * Returns a reference to the DOM element of the window header.
	    * @type {HTMLElement}
	    * @summary A reference to the DOM element of the window header.
	    */

	  }, {
	    key: "header",
	    get: function get() {
	      return this.getHeader();
	    }
	    /**
	    * Returns a reference to the DOM element of the window footer.
	    * @type {HTMLElement}
	    * @summary A reference to the DOM element of the window footer.
	    */

	  }, {
	    key: "footer",
	    get: function get() {
	      return this.getFooter();
	    }
	  }, {
	    key: "getContent",
	    value: function getContent() {
	      if (!this.Dom.content) {
	        this.Dom.content = this.getElement().querySelector("div.mfc-content");
	      }

	      return this.Dom.content;
	    }
	  }, {
	    key: "getHeader",
	    value: function getHeader() {
	      if (!this.Dom.header) {
	        this.Dom.header = this.getElement().querySelector("div.mfc-header");
	      }

	      return this.Dom.header;
	    }
	  }, {
	    key: "getResizeHandles",
	    value: function getResizeHandles() {
	      if (!this.Dom.resizeHandles) {
	        this.Dom.resizeHandles = this.getElement().querySelectorAll("div.mfc-resize");
	      }

	      return this.Dom.resizeHandles;
	    }
	  }, {
	    key: "getFooter",
	    value: function getFooter() {
	      if (!this.Dom.footer) {
	        this.Dom.footer = this.getElement().querySelector("div.mfc-footer");
	      }

	      return this.Dom.footer;
	    }
	  }, {
	    key: "getDimensions",
	    value: function getDimensions() {
	      var rhs = 5;
	      var hb = controls.DomUtils.getBounds(this.getHeader());
	      this.minHeight.value = Math.max(this.minHeight.value || hb.height + rhs * 2);
	    }
	    /**
	    * WindowBase.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      //this.resetInteraction();
	      var h = this.getHeader();

	      if (h) {
	        h.removeEventListener("click", this._headerClickHandler);
	        h.removeEventListener("dblclick", this._headerDoubleClickHandler);
	      }

	      this.commandStrip.itemClick.removeEventListener(this._toolstripButtonClickHandler);
	      this.commandStrip.detach();

	      _get$1(_getPrototypeOf$1(Window.prototype), "detach", this).call(this);

	      this.resetDragInteraction();
	      this.resetResizeInteraction();
	    }
	    /**
	    * WindowBase.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      var h = this.getHeader();

	      if (h) {
	        h.addEventListener("click", this._headerClickHandler);
	        h.addEventListener("dblclick", this._headerDoubleClickHandler);
	      }

	      _get$1(_getPrototypeOf$1(Window.prototype), "attach", this).call(this);

	      this.commandStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);
	      this.commandStrip.attach();
	      if (this._windowState != WindowState.Normal) this.resetState(WindowState.Normal, this._windowState);
	      this.resetCommandStrip();
	      if (this._modal) this.resetModalOverlay();
	      this.resetInteraction();
	      this.getDimensions();
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Window.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-window");
	      var w = document.createElement("div");
	      controls.DomUtils.addCssClass(w, "mfc-container-vertical");
	      var tw = document.createElement("div");
	      controls.DomUtils.addCssClass(tw, "mfc-container-horizontal");
	      controls.DomUtils.addCssClass(tw, "mfc-resize-wrapper");
	      w.appendChild(tw);
	      var rtl = document.createElement("div");
	      controls.DomUtils.addCssClass(rtl, "mfc-resize");
	      controls.DomUtils.addCssClass(rtl, "mfc-resize-topleft");
	      rtl.setAttribute("data-index", 0);
	      tw.appendChild(rtl);
	      var rt = document.createElement("div");
	      controls.DomUtils.addCssClass(rt, "mfc-resize");
	      controls.DomUtils.addCssClass(rt, "mfc-resize-top");
	      rt.setAttribute("data-index", 4);
	      tw.appendChild(rt);
	      var rtr = document.createElement("div");
	      controls.DomUtils.addCssClass(rtr, "mfc-resize");
	      controls.DomUtils.addCssClass(rtr, "mfc-resize-topright");
	      rtr.setAttribute("data-index", 1);
	      tw.appendChild(rtr);
	      var frame1 = document.createElement("div");
	      controls.DomUtils.addCssClass(frame1, "mfc-container-horizontal");
	      w.appendChild(frame1);
	      var rl = document.createElement("div");
	      controls.DomUtils.addCssClass(rl, "mfc-resize");
	      controls.DomUtils.addCssClass(rl, "mfc-resize-left");
	      rl.setAttribute("data-index", 7);
	      frame1.appendChild(rl);
	      var frame2 = document.createElement("div");
	      controls.DomUtils.addCssClass(frame2, "mfc-container-vertical");
	      frame1.appendChild(frame2);
	      var h = this.drawHeader();
	      frame2.appendChild(h);
	      var c = this.drawContent();
	      frame2.appendChild(c);
	      var c = this.drawFooter();
	      frame2.appendChild(c);
	      var rr = document.createElement("div");
	      controls.DomUtils.addCssClass(rr, "mfc-resize");
	      controls.DomUtils.addCssClass(rr, "mfc-resize-right");
	      rr.setAttribute("data-index", 5);
	      frame1.appendChild(rr);
	      var bw = document.createElement("div");
	      controls.DomUtils.addCssClass(bw, "mfc-container-horizontal");
	      controls.DomUtils.addCssClass(bw, "mfc-resize-wrapper");
	      w.appendChild(bw);
	      var rbl = document.createElement("div");
	      controls.DomUtils.addCssClass(rbl, "mfc-resize");
	      controls.DomUtils.addCssClass(rbl, "mfc-resize-bottomleft");
	      rbl.setAttribute("data-index", 3);
	      bw.appendChild(rbl);
	      var rb = document.createElement("div");
	      controls.DomUtils.addCssClass(rb, "mfc-resize");
	      controls.DomUtils.addCssClass(rb, "mfc-resize-bottom");
	      rb.setAttribute("data-index", 6);
	      bw.appendChild(rb);
	      var rbr = document.createElement("div");
	      controls.DomUtils.addCssClass(rbr, "mfc-resize");
	      controls.DomUtils.addCssClass(rbr, "mfc-resize-bottomright");
	      rbr.setAttribute("data-index", 2);
	      bw.appendChild(rbr);

	      this._element.appendChild(w);

	      return this._element;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "drawHeader",
	    value: function drawHeader() {
	      var result = null;
	      var header = document.createElement("div");
	      header.className = "mfc-header";
	      result = header;
	      header.appendChild(this.commandStrip.draw());
	      return result;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "drawFooter",
	    value: function drawFooter() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-footer";
	      result = content;
	      return result;
	    } // Public methods

	    /**
	    * Shows the window.
	    */

	  }, {
	    key: "open",
	    value: function open() {
	      var oldValue = this.visible;
	      var args = new ControlModifyingEventArgs(this, {
	        visible: {
	          oldValue: oldValue,
	          newValue: true
	        }
	      });
	      var r = this.raiseOpening(args);

	      if (r) {
	        this.doOpen();
	        args = new ControlModifiedEventArgs(this, {
	          visible: {
	            oldValue: oldValue,
	            newValue: this.visible
	          }
	        });
	        this.raiseOpen(args);
	      }
	    }
	    /**
	    * Closes the window.
	    */

	  }, {
	    key: "close",
	    value: function close() {
	      var oldValue = this.visible;
	      var args = new ControlModifyingEventArgs(this, {
	        visible: {
	          oldValue: oldValue,
	          newValue: false
	        }
	      });
	      var r = this.raiseClosing(args);

	      if (r) {
	        this.doClose();
	        args = new ControlModifiedEventArgs(this, {
	          visible: {
	            oldValue: oldValue,
	            newValue: this.visible
	          }
	        });
	        this.raiseClose(args);
	      }
	    }
	    /**
	    * Minimizes the window.
	    */

	  }, {
	    key: "minimize",
	    value: function minimize() {
	      this.windowState = WindowState.Minimized;
	    }
	    /**
	    * Maximizes the window.
	    */

	  }, {
	    key: "maximize",
	    value: function maximize() {
	      this.windowState = WindowState.Maximized;
	    }
	    /**
	    * Restores the window to a normal state.
	    */

	  }, {
	    key: "restore",
	    value: function restore() {
	      if (!this.visible) this.doOpen();
	      this.windowState = WindowState.Normal;
	    }
	    /**
	    * Reloads the window iframe.
	    */

	  }, {
	    key: "refresh",
	    value: function refresh() {
	      if (this.getInnerContent().contentWindow) {
	        try {
	          this.getInnerContent().contentWindow.location.reload(true);
	        } catch (e) {}
	      }
	    }
	    /**
	    * Pins the window. Pinned windows cannot be moved or resized.
	    */

	  }, {
	    key: "pin",
	    value: function pin() {
	      this.pinned = true;
	    }
	    /**
	    * Unpins the window.
	    */

	  }, {
	    key: "unpin",
	    value: function unpin() {
	      this.pinned = false;
	    }
	    /**
	    * Resizes the window to fit its contents.
	    */

	  }, {
	    key: "autoSize",
	    value: function autoSize() {
	      this.updateBounds(true);
	    } // Properties

	    /**
	    * Gets or sets the title text of this window.
	    * @type {String} 
	    * @summary The title.
	    */

	  }, {
	    key: "title",
	    get: function get() {
	      return this._title;
	    },
	    set: function set(value) {
	      if (this._title != value) {
	        var oldValue = this._title;
	        this._title = value;
	        this.onPropertyChanged('title', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the window will display the title of its content iframe.
	    * @type {Boolean} 
	    * @summary true if the window should display the iframe title, otherwise false
	    */

	  }, {
	    key: "useFrameTitle",
	    get: function get() {
	      return this._useFrameTitle;
	    },
	    set: function set(value) {
	      if (this._useFrameTitle != value) {
	        this._useFrameTitle = value;
	      }
	    }
	    /**
	    * Gets or sets the icon, displayed in the headerof this window.
	    * @type {String} 
	    * @summary The URL of the icon.
	    */

	  }, {
	    key: "iconSrc",
	    get: function get() {
	      return this._iconSrc;
	    },
	    set: function set(value) {
	      if (this._iconSrc != value) {
	        var oldValue = this._iconSrc;
	        this._iconSrc = value;
	        this.onPropertyChanged('iconSrc', oldValue, value);
	      }
	    }
	    /**
	    * Gets a reference to the default commands toolStrip.
	    * @type {ToolStrip} 
	    * @summary A ToolStrip instance.
	    * @private
	    */

	  }, {
	    key: "commandStrip",
	    get: function get() {
	      return this._commandStrip;
	    }
	    /**
	    * Gets or sets a value indicating whether to show a pin button in the header toolStrip.
	    * @type {Boolean} 
	    * @summary true to show a pin button, otherwise false.
	    */

	  }, {
	    key: "allowPin",
	    get: function get() {
	      return this._allowPin;
	    },
	    set: function set(value) {
	      if (this._allowPin != value) {
	        this._allowPin = value;
	        this.resetCommandStrip();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to show a refresh button in the header toolStrip.
	    * @type {Boolean} 
	    * @summary true to show a refresh button, otherwise false.
	    */

	  }, {
	    key: "allowRefresh",
	    get: function get() {
	      return this._allowRefresh;
	    },
	    set: function set(value) {
	      if (this._allowRefresh != value) {
	        this._allowRefresh = value;
	        this.resetCommandStrip();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to show a minimize button in the header toolStrip.
	    * @type {Boolean} 
	    * @summary true to show a minimize button, otherwise false.
	    */

	  }, {
	    key: "allowMinimize",
	    get: function get() {
	      return this._allowMinimize;
	    },
	    set: function set(value) {
	      if (this._allowMinimize != value) {
	        this._allowMinimize = value;
	        this.resetCommandStrip();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to show a maximize button in the header toolStrip.
	    * @type {Boolean} 
	    * @summary true to show a maximize button, otherwise false.
	    */

	  }, {
	    key: "allowMaximize",
	    get: function get() {
	      return this._allowMaximize;
	    },
	    set: function set(value) {
	      if (this._allowMaximize != value) {
	        this._allowMaximize = value;
	        this.resetCommandStrip();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether this window can be dragged.
	    * @type {Boolean} 
	    * @summary true if the window can be dragged, otherwise false.
	    */

	  }, {
	    key: "allowDrag",
	    get: function get() {
	      return this._allowDrag;
	    },
	    set: function set(value) {
	      if (this._allowDrag != value) {
	        this._allowDrag = value;
	        this.resetInteraction();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether this window can be resized.
	    * @type {Boolean} 
	    * @summary true if the window can be resized, otherwise false.
	    */

	  }, {
	    key: "allowResize",
	    get: function get() {
	      return this._allowResize;
	    },
	    set: function set(value) {
	      if (this._allowResize != value) {
	        this._allowResize = value;
	        this.resetInteraction();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to show a close button in the header toolStrip.
	    * @type {Boolean} 
	    * @summary true to show a close button, otherwise false.
	    */

	  }, {
	    key: "allowClose",
	    get: function get() {
	      return this._allowClose;
	    },
	    set: function set(value) {
	      if (this._allowClose != value) {
	        this._allowClose = value;
	        this.resetCommandStrip();
	      }
	    }
	    /**
	    * Gets or sets  the minimum allowed width of this window.
	    * @type {Unit} 
	    * @summary The minimum allowed width.
	    */

	  }, {
	    key: "minWidth",
	    get: function get() {
	      return this._minWidth;
	    },
	    set: function set(value) {
	      if (this._minWidth != value) {
	        this._minWidth = value;
	      }
	    }
	    /**
	    * Gets or sets the minimum allowed height of this window.
	    * @type {Unit} 
	    * @summary The minimum allowed height.
	    */

	  }, {
	    key: "minHeight",
	    get: function get() {
	      return this._minHeight;
	    },
	    set: function set(value) {
	      if (this._minHeight != value) {
	        this._minHeight = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether this window should be modal.
	    * @type {Boolean} 
	    * @summary true if the window should be modal, otherwise false.
	    */

	  }, {
	    key: "modal",
	    get: function get() {
	      return this._modal;
	    },
	    set: function set(value) {
	      if (this._modal != value) {
	        this._modal = value;
	        this.resetModalOverlay();
	      }
	    }
	    /**
	    * Gets or sets a value, indicating whether this window is pinned.
	    * @type {Boolean}
	    * @summary true if the window is pinned, otherwise false.
	    * @remarks Pinned windows cannot be moved or resized.
	    */

	  }, {
	    key: "pinned",
	    get: function get() {
	      return this._pinned;
	    },
	    set: function set(value) {
	      if (this._pinned != value) {
	        this._pinned = value;

	        if (this.loaded) {
	          controls.DomUtils.setCssClass(this.element, "mfc-pinned", this.pinned);
	          this.resetCommandStrip();
	        }
	      }
	    }
	    /**
	    * Closes the window without raising events.
	    */

	  }, {
	    key: "doClose",
	    value: function doClose() {
	      this.visible = false;
	      this.resetOverlay();
	      this.resetModalOverlay();
	    }
	    /**
	    * Opens the window without raising events.
	    */

	  }, {
	    key: "doOpen",
	    value: function doOpen() {
	      this.visible = true;
	      this.resetOverlay();
	      this.resetModalOverlay();
	    }
	    /**
	    * Positions the window in the center of its host element or specified rect.
	    * @param {Rect} [rect] The rect to center in.
	    */

	  }, {
	    key: "center",
	    value: function center(rect) {
	      if (!rect) rect = controls.DomUtils.getBounds(this.hostElement);
	      var r = controls.DomUtils.getBounds(this.element);
	      var x = (rect.width - r.width) / 2;
	      var y = (rect.height - r.height) / 2;
	      this.left = new common.Unit(x);
	      this.top = new common.Unit(y);
	      this.updateBounds();
	    }
	    /**
	    * Updates window dimensions after applying changes to DOM elements.
	    * @param {Boolean} [autoSize] True to autosize the window, otherwise false.
	    */

	  }, {
	    key: "updateBounds",
	    value: function updateBounds(autoSize) {
	      var titleItem = this.commandStrip.getDataItem("title");
	      titleItem.title = ""; //this.commandStrip.items.items()[0].title = "";

	      if (autoSize) {
	        this.element.style.left = this.left.toString();
	        this.element.style.top = this.top.toString();
	        controls.DomUtils.setSize(this.element);
	        var c = this.getInnerContent();
	        controls.DomUtils.setSize(c);
	        c.style.overflow = "scroll";
	        var b = controls.DomUtils.getBounds(c);
	        controls.DomUtils.setSize(c, b);
	        c.style.overflow = "";
	        var b = controls.DomUtils.getBounds(this.element);
	        this.width = new common.Unit(b.width);
	        this.height = new common.Unit(b.height);
	        this.element.style.width = this.width.toString();
	        this.element.style.height = this.height.toString();
	      } else {
	        this.element.style.left = this.left.toString();
	        this.element.style.top = this.top.toString();
	        this.element.style.width = this.width.toString();
	        this.element.style.height = this.height.toString();
	        var c = this.getInnerContent();
	        controls.DomUtils.setSize(c, new drawing.Rect(0, 0, 0, 0));
	        var b = controls.DomUtils.getBounds(c.parentNode);
	        controls.DomUtils.setSize(c, b);
	        controls.DomUtils.setSize(this.element);
	        var b = controls.DomUtils.getBounds(this.element);
	        this.width = new common.Unit(Math.max(b.width, this.width.value));
	        this.height = new common.Unit(Math.max(b.height, this.height.value));
	        this.element.style.width = this.width.toString();
	        this.element.style.height = this.height.toString();
	      } // autosize title


	      var tw = controls.DomUtils.getBounds(titleItem.element).width;
	      titleItem.maxSize = new common.Unit(tw);
	      titleItem.title = this.title;
	    } // Private methods

	    /**
	    * Restores the window to its original state and bounds.
	    * @private
	    */

	  }, {
	    key: "doRestore",
	    value: function doRestore() {
	      //DomUtils.removeCssClass(this.element, "mfc-hidden");
	      this.restoreSize();
	      controls.DomUtils.setCssClass(this.element, "mfc-hidden", !this.visible);
	      controls.DomUtils.removeCssClass(this.element, 'mfc-minimized');
	      controls.DomUtils.removeCssClass(this.element, 'mfc-maximized');
	      this.updateBounds();
	    }
	  }, {
	    key: "restoreSize",
	    value: function restoreSize() {
	      if (this._restoreBounds) {
	        this.width = new common.Unit(this._restoreBounds.width);
	        this.height = new common.Unit(this._restoreBounds.height);
	      }
	    }
	  }, {
	    key: "doMinimize",
	    value: function doMinimize() {
	      this._restoreBounds = this.bounds;
	      controls.DomUtils.removeCssClass(this.element, 'mfc-maximized');
	      controls.DomUtils.addCssClass(this.element, 'mfc-minimized');
	    }
	  }, {
	    key: "doMaximize",
	    value: function doMaximize() {
	      this._restoreBounds = this.bounds;
	      controls.DomUtils.removeCssClass(this.element, 'mfc-minimized');
	      controls.DomUtils.addCssClass(this.element, 'mfc-maximized');
	      this.updateBounds();
	    }
	    /**
	    * Resets interaction behaviors.
	    * @private
	    */

	  }, {
	    key: "resetInteraction",
	    value: function resetInteraction() {
	      if (this.loaded) {
	        this.resetDragInteraction();
	        this.resetResizeInteraction();
	        this.updateBounds();
	      }
	    }
	    /**
	    * Resets drag behavior.
	    * @private
	    */

	  }, {
	    key: "resetDragInteraction",
	    value: function resetDragInteraction() {
	      if (this.dragBehavior) {
	        this.dragBehavior.dragStart.removeEventListener(this._dragStartHandler);
	        this.dragBehavior.dragEnd.removeEventListener(this._dragEndHandler);
	        this.dragBehavior.detach();
	        delete this.dragBehavior;
	        controls.DomUtils.removeCssClass(this.element, 'mfc-draggable');
	      }

	      if (this.loaded) {
	        if (this._allowDrag && !this.dragBehavior) {
	          this.dragBehavior = new DragBehavior(this, {
	            handle: this.getHeader(),
	            parent: this.hostElement,
	            threshold: 5
	          });
	          this.dragBehavior.dragStart.addEventListener(this._dragStartHandler);
	          this.dragBehavior.dragEnd.addEventListener(this._dragEndHandler);
	          controls.DomUtils.addCssClass(this.element, 'mfc-draggable');
	        }
	      }
	    }
	    /**
	    * Resets resize behavior.
	    * @private
	    */

	  }, {
	    key: "resetResizeInteraction",
	    value: function resetResizeInteraction(isSet) {
	      if (this.resizeBehavior) {
	        this.resizeBehavior.resizeStart.removeEventListener(this._resizeStartHandler);
	        this.resizeBehavior.resizeEnd.removeEventListener(this._resizeEndHandler);
	        this.resizeBehavior.detach();
	        delete this.resizeBehavior;
	        controls.DomUtils.removeCssClass(this.element, 'mfc-resizable');
	      }

	      if (this.loaded) {
	        if (this._allowResize && !this.resizeBehavior) {
	          this.resizeBehavior = new ResizeBehavior(this, {
	            handles: this.getResizeHandles(),
	            content: this.getContent(),
	            innerContent: this.getInnerContent(),
	            parent: this.hostElement,
	            overlayed: this.navigateUrl != undefined
	          });
	          this.resizeBehavior.resizeStart.addEventListener(this._resizeStartHandler);
	          this.resizeBehavior.resizeEnd.addEventListener(this._resizeEndHandler);
	          controls.DomUtils.addCssClass(this.element, 'mfc-resizable');
	        }
	      }
	    }
	  }, {
	    key: "resetState",
	    value: function resetState(oldState, newState) {
	      var args = new ControlModifyingEventArgs(this, {
	        windowState: {
	          oldValue: oldState,
	          newValue: newState
	        }
	      });
	      var r = this.raiseStateChanging(args);

	      if (r) {
	        switch (this.windowState) {
	          case WindowState.Minimized:
	            this.doMinimize();
	            break;

	          case WindowState.Maximized:
	            this.doMaximize();
	            break;

	          case WindowState.Normal:
	            this.doRestore();
	            break;
	        }

	        args = new ControlModifiedEventArgs(this, {
	          windowState: {
	            oldValue: oldState,
	            newValue: newState
	          }
	        });
	        this.raiseStateChanged(args);
	      } else this._windowState = oldState;
	    }
	  }, {
	    key: "resetCommandStrip",
	    value: function resetCommandStrip() {
	      this.commandStrip.getDataItem("icon").imageSrc = this.iconSrc;
	      this.commandStrip.getDataItem("title").title = this.title;
	      this.commandStrip.getDataItem("pin").visible = this._allowPin;
	      this.commandStrip.getDataItem("pin").tooltip = this.pinned ? "Unpin" : "Pin";
	      this.commandStrip.getDataItem("refresh").visible = this.navigateUrl && this._allowRefresh;
	      this.commandStrip.getDataItem("minimize").visible = this._allowMinimize;
	      this.commandStrip.getDataItem("minimize").tooltip = this.windowState == WindowState.Minimized ? "Restore" : "Minimize";
	      this.commandStrip.getDataItem("maximize").visible = this._allowMaximize;
	      this.commandStrip.getDataItem("maximize").tooltip = this.windowState == WindowState.Minimized ? "Restore" : "Maximize";
	      this.commandStrip.getDataItem("close").visible = this._allowClose;
	    }
	    /**
	    * Resets the modal overlay.
	    * @private
	    */

	  }, {
	    key: "resetModalOverlay",
	    value: function resetModalOverlay() {
	      if (!this.loaded) return;

	      if (this.modal && !this.overlay) {
	        var overlay = document.createElement("div");
	        overlay.className = 'mfc-overlay-modal';
	        var zindex = Math.max(+this.element.style.zIndex - 1, 0);
	        overlay.style.zIndex = zindex.toString();
	        document.body.appendChild(overlay);
	        this.overlay = overlay;
	      } else if ((!this.modal || !this.visible) && this.overlay) {
	        controls.DomUtils.removeNode(this.overlay, this.overlay.parentNode);
	        delete this.overlay;
	      }

	      controls.DomUtils.setCssClass(this.element, "mfc-modal", this.modal);
	    }
	    /* Events */

	    /**
	    * Raises the headerClick event.
	    * @private  
	    	*/

	  }, {
	    key: "raiseHeaderClick",
	    value: function raiseHeaderClick(e) {
	      this._headerClick.raiseEvent(this, e);
	    }
	    /**
	     * Raised when the window header is clicked.
	     * @event headerClick
	     * @type {EventDispatcher}
	     * @property {Window} sender
	     * @property {MouseEvent} args
	     */

	  }, {
	    key: "headerClick",
	    get: function get() {
	      return this._headerClick;
	    }
	    /**
	    * Raises the dragStart event.
	    * @private
	    */

	  }, {
	    key: "raiseDragStart",
	    value: function raiseDragStart(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._dragStart.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a drag operation is started.
	    * @event dragStart
	    * @type {EventDispatcher}
	    * @property {Window} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "dragStart",
	    get: function get() {
	      return this._dragStart;
	    }
	    /**
	    * Raises the dragEnd event.
	    * @private
	    */

	  }, {
	    key: "raiseDragEnd",
	    value: function raiseDragEnd(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._dragEnd.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when drag operation is finished.
	    * @event dragEnd
	    * @type {EventDispatcher}
	    * @property {Window} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "dragEnd",
	    get: function get() {
	      return this._dragEnd;
	    }
	    /**
	    * Raises the resizeStart event.
	    * @private
	    */

	  }, {
	    key: "raiseResizeStart",
	    value: function raiseResizeStart(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._resizeStart.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a resize operation is started.
	    * @event resizeStart
	    * @type {EventDispatcher}
	    * @property {Window} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "resizeStart",
	    get: function get() {
	      return this._resizeStart;
	    }
	    /**
	    * Raises the resizeEnd event.
	    * @private
	    */

	  }, {
	    key: "raiseResizeEnd",
	    value: function raiseResizeEnd(e, action) {
	      var args = new InteractionEventArgs(e, action);

	      this._resizeEnd.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a resize operation is finished.
	    * @event resizeEnd
	    * @type {EventDispatcher}
	    * @property {Window} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "resizeEnd",
	    get: function get() {
	      return this._resizeEnd;
	    }
	    /**
	    * Raises the buttonClick event.
	    * @private
	    */

	  }, {
	    key: "raiseButtonClick",
	    value: function raiseButtonClick(args) {
	      this._buttonClick.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	     * Raised when a button in the command strip is clicked.
	     * @event buttonClick
	     * @type {EventDispatcher}
	     * @property {Window} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "buttonClick",
	    get: function get() {
	      return this._buttonClick;
	    } // Event handlers

	    /**
	    * Handles the header click event.
	    * @private
	    */

	  }, {
	    key: "onHeaderClick",
	    value: function onHeaderClick(e) {
	      this.raiseHeaderClick(e);
	    }
	    /**
	    * Handles the header doubleClick event.
	    * @private
	    */

	  }, {
	    key: "onHeaderDoubleClick",
	    value: function onHeaderDoubleClick(e) {
	      if (this.allowMaximize) {
	        if (this.windowState == WindowState.Normal) {
	          this.windowState = WindowState.Maximized;
	        } else if (this.windowState == WindowState.Maximized) {
	          this.windowState = WindowState.Normal;
	        }
	      }
	    }
	    /**
	    * Handles the DragBehavior dragStart event.
	    * @private
	    */

	  }, {
	    key: "onDragStart",
	    value: function onDragStart(sender, args) {
	      if (this.windowState == WindowState.Maximized || this._pinned) {
	        args.cancel = true;
	      } else {
	        var r = this.raiseDragStart(this, args.action);
	        args.cancel = !r;
	      }
	    }
	    /**
	    * Handles the DragBehavior dragEnd event.
	    * @private
	    */

	  }, {
	    key: "onDragEnd",
	    value: function onDragEnd(sender, args) {
	      var r = this.raiseDragEnd(this, args.action);
	      args.cancel = !r;
	    }
	    /**
	    * Handles the ResizeBehavior resizeStart event.
	    * @private
	    */

	  }, {
	    key: "onResizeStart",
	    value: function onResizeStart(sender, args) {
	      if (this.windowState == WindowState.Maximized || this._pinned) {
	        args.cancel = true;
	      } else {
	        var r = this.raiseResizeStart(this, args.action);
	        args.cancel = !r;
	      }
	    }
	    /**
	    * Handles the ResizeBehavior resizeEnd event.
	    * @private
	    */

	  }, {
	    key: "onResizeEnd",
	    value: function onResizeEnd(sender, args) {
	      var r = this.raiseResizeEnd(this, args.action);
	      args.cancel = !r;
	    }
	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      var r = this.raiseButtonClick(args);

	      if (r) {
	        switch (args.item.dataIndex) {
	          case 1:
	            this.pinned = !this.pinned;
	            break;

	          case 2:
	            this.refresh();
	            break;

	          case 3:
	            this.windowState == WindowState.Minimized ? this.windowState = WindowState.Normal : this.windowState = WindowState.Minimized;
	            break;

	          case 4:
	            this.windowState == WindowState.Maximized ? this.windowState = WindowState.Normal : this.windowState = WindowState.Maximized;
	            break;

	          case 5:
	            this.close();
	            break;
	        }
	      }
	    }
	    /**
	    * Raises the contentLoad event.
	    * @private
	    */

	  }, {
	    key: "raiseContentLoad",
	    value: function raiseContentLoad(args) {
	      if (this.navigateUrl && this.useFrameTitle) {
	        try {
	          this.title = this.getInnerContent().contentWindow.document.title;
	        } catch (e) {}
	      }

	      _get$1(_getPrototypeOf$1(Window.prototype), "raiseContentLoad", this).call(this, args);
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "theme") {
	        if (this.loaded) {
	          controls.DomUtils.removeCssClass(this._element, oldValue);
	          controls.DomUtils.addCssClass(this._element, newValue);
	          this.getDimensions();
	          this.updateBounds();
	        }
	      }

	      if (name === "windowState") {
	        if (this.loaded) {
	          this.resetState(oldValue, newValue);
	          this.resetCommandStrip();
	        }
	      }

	      if (name === "navigateUrl" || name === "title" || name === "iconSrc") {
	        if (this.loaded) {
	          this.resetCommandStrip();
	        }
	      }

	      _get$1(_getPrototypeOf$1(Window.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$8);
	      var toolstripsheet = new CSSStyleSheet();
	      toolstripsheet.replace(css_248z$7);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet, toolstripsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new Window(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return Window;
	}(WindowBase);

	function _createSuper$p(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$p(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$p() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a modal dialog box.
	* @augments Win
	*/

	var Dialog = /*#__PURE__*/function (_Win) {
	  inherits(Dialog, _Win);

	  var _super = _createSuper$p(Dialog);

	  /**
	   * Initializes a new instance of the Dialog class.
	   * @constructor
	      * @param {HTMLElement} parent The DOM element to which to append the dialog.
	      * @param {Type} [componentType] The type of the component.
	   */
	  function Dialog(parent, componentType) {
	    var _this;

	    classCallCheck(this, Dialog);

	    _this = _super.call(this, null, componentType || Dialog);
	    _this._hostElement = parent;
	    _this.windowState = WindowState.Normal;
	    _this.modalResult = ModalResult.None;
	    _this._modal = true;
	    _this._allowPin = false;
	    _this._allowRefresh = false;
	    _this._allowResize = false;
	    _this._allowMinimize = false;
	    _this._allowMaximize = false;
	    _this._allowClose = false; // Event handlers

	    _this.clickHandler = function (e) {
	      return _this.onButtonClick(e);
	    };

	    _this.keyUpHandler = function (e) {
	      return _this.onKeyUp(e);
	    };

	    return _this;
	  }
	  /* Dom */

	  /**
	  * Window.detach override.
	  */


	  createClass(Dialog, [{
	    key: "detach",
	    value: function detach() {
	      var buttons = this.getElement().querySelectorAll(".mfc-dialog-button");

	      for (var i = 0; i < buttons.length; i++) {
	        buttons[i].removeEventListener("click", this.clickHandler);
	      }

	      this.commandStrip.itemClick.removeEventListener(this._toolstripButtonClickHandler);
	      document.removeEventListener('keyup', this.keyUpHandler);

	      _get$1(_getPrototypeOf$1(Dialog.prototype), "detach", this).call(this);
	    }
	    /**
	    * Window.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(Dialog.prototype), "attach", this).call(this);

	      var buttons = this.getElement().querySelectorAll(".mfc-dialog-button");

	      for (var i = 0; i < buttons.length; i++) {
	        buttons[i].addEventListener("click", this.clickHandler);
	      }

	      this.commandStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);
	      document.addEventListener('keyup', this.keyUpHandler);
	    }
	    /**
	    * Window.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      controls.DomUtils.addCssClass(this._element, "mfc-dialog");
	      if (this.parent == document.body) this._element.style.position = "fixed";
	      this._element.style.zIndex = controls.DomUtils.getMaxZIndex(this.parent) + 1;
	      return _get$1(_getPrototypeOf$1(Dialog.prototype), "draw", this).call(this);
	    }
	    /**
	    * Gets the parent element of this dialog.
	    * @returns {HTMLElement} The parent element.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._hostElement || document.body;
	    }
	    /* Events */

	    /**
	    * Handles the toolstrip buttonClick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      var r = this.raiseButtonClick(args);

	      if (r) {
	        switch (args.item.dataIndex) {
	          case 1:
	            this.pinned = !this.pinned;
	            break;

	          case 2:
	            this.refresh();
	            break;

	          case 3:
	            this.windowState == WindowState.Minimized ? this.windowState = WindowState.Normal : this.windowState = WindowState.Minimized;
	            break;

	          case 4:
	            this.windowState == WindowState.Maximized ? this.windowState = WindowState.Normal : this.windowState = WindowState.Maximized;
	            break;

	          case 5:
	            this.dispose();
	            break;
	        }
	      }
	    }
	    /**
	    * Handles the click event.
	    * @private
	    */

	  }, {
	    key: "onButtonClick",
	    value: function onButtonClick(e) {
	      this.modalResult = +e.currentTarget.getAttribute("data-index");
	      this.dispose();
	    }
	  }]);

	  return Dialog;
	}(Window);

	function _createSuper$o(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$o(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$o() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a modal dialog box, displaying a custom message.
	* @augments Dialog
	*/

	var InfoDialog = /*#__PURE__*/function (_Dialog) {
	  inherits(InfoDialog, _Dialog);

	  var _super = _createSuper$o(InfoDialog);

	  /**
	   * Initializes a new instance of the InfoDialog class.
	   * @constructor
	   * @param {String} [title] The text to display as a dialog title.
	   * @param {String} [message] The message to display as the dialog text.
	   * @param {HTMLElement} [parent] The Dom element to append the dialog to.
	   * If the parameter is not specified, the dialog will be appended to document.body.
	   */
	  function InfoDialog(title, message, parent) {
	    var _this;

	    classCallCheck(this, InfoDialog);

	    _this = _super.call(this, parent, InfoDialog);
	    _this.title = title;
	    _this._allowClose = true;
	    var c = document.createElement("div");
	    var m = document.createElement("div");
	    m.className = "mfc-dialog-message";
	    m.innerText = message;
	    c.appendChild(m);
	    var w = document.createElement("div");
	    w.className = "mfc-dialog-buttons";
	    c.appendChild(w);
	    var b = document.createElement("button");
	    b.className = "mfc-dialog-button";
	    b.setAttribute("data-index", ModalResult.OK);
	    b.innerHTML = "OK";
	    w.appendChild(b);
	    _this.template = c.innerHTML;
	    return _this;
	  }
	  /**
	  * Dialog.draw override.
	  */


	  createClass(InfoDialog, [{
	    key: "draw",
	    value: function draw() {
	      this.parent.appendChild(_get$1(_getPrototypeOf$1(InfoDialog.prototype), "draw", this).call(this));
	      this.autoSize();
	      this.center();
	    }
	    /**
	    * Handles the keyup event.
	    * @private
	    */

	  }, {
	    key: "onKeyUp",
	    value: function onKeyUp(e) {
	      if (e.keyCode === 13) {
	        this.modalResult = ModalResult.OK;
	        this.dispose();
	      }

	      if (e.keyCode === 27) {
	        this.modalResult = ModalResult.None;
	        this.dispose();
	      }
	    }
	  }]);

	  return InfoDialog;
	}(Dialog);

	function _createSuper$n(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$n(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$n() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a modal dialog box with OK and Cancel buttons.
	* @augments Dialog
	*/

	var ConfirmDialog = /*#__PURE__*/function (_Dialog) {
	  inherits(ConfirmDialog, _Dialog);

	  var _super = _createSuper$n(ConfirmDialog);

	  /**
	   * Initializes a new instance of the ConfirmDialog class.
	   * @constructor
	   * @param {String} [title] The text to display as a dialog title.
	   * @param {String} [message] The message to display as the dialog text.
	   * @param {HTMLElement} [parent] The Dom element to append the dialog to.
	   * If the parameter is not specified, the dialog will be appended to document.body.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function ConfirmDialog(title, message, parent, componentType) {
	    var _this;

	    classCallCheck(this, ConfirmDialog);

	    _this = _super.call(this, parent, componentType || ConfirmDialog);
	    _this.title = title;
	    _this.template = _this.createTemplate(message);
	    return _this;
	  }
	  /**
	  * Dialog.draw override.
	  */


	  createClass(ConfirmDialog, [{
	    key: "draw",
	    value: function draw() {
	      this.parent.appendChild(_get$1(_getPrototypeOf$1(ConfirmDialog.prototype), "draw", this).call(this));
	      this.autoSize();
	      this.center();
	    }
	    /**
	     * Creates the dialog contents.
	     * @private
	     */

	  }, {
	    key: "createTemplate",
	    value: function createTemplate(message) {
	      var c = document.createElement("div");
	      var m = document.createElement("div");
	      m.className = "mfc-dialog-message";
	      m.innerText = message;
	      c.appendChild(m);
	      var w = document.createElement("div");
	      w.className = "mfc-dialog-buttons";
	      c.appendChild(w);
	      var b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.OK);
	      b.innerHTML = "OK";
	      w.appendChild(b);
	      b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.Cancel);
	      b.innerHTML = "Cancel";
	      w.appendChild(b);
	      return c.innerHTML;
	    }
	    /**
	    * Handles the keyup event.
	    * @private
	    */

	  }, {
	    key: "onKeyUp",
	    value: function onKeyUp(e) {
	      if (e.keyCode === 13) {
	        this.modalResult = ModalResult.OK;
	        document.removeEventListener('keyup', this.keyUpHandler);
	        this.dispose();
	      }

	      if (e.keyCode === 27) {
	        this.modalResult = ModalResult.Cancel;
	        this.dispose();
	      }
	    }
	  }]);

	  return ConfirmDialog;
	}(Dialog);

	function _createSuper$m(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$m(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$m() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a modal dialog box, displaying a custom input control.
	* @augments ConfirmDialog
	*/

	var InputDialog = /*#__PURE__*/function (_ConfirmDialog) {
	  inherits(InputDialog, _ConfirmDialog);

	  var _super = _createSuper$m(InputDialog);

	  /**
	   * Initializes a new instance of the InputDialog class.
	   * @constructor
	   * @param {String} [title] The text to display as a dialog title.
	   * @param {String} [message] The message to display as the dialog text.
	   * @param {HTMLElement} [parent] The Dom element to append the dialog to.
	   * If the parameter is not specified, the dialog will be appended to document.body.
	   * @param {HTMLElement} [input] The input control to show in the dialog. 
	   * If the parameter is not specified, an empty HTML text input will be displayed.
	   * @param {String} [property] The name of the property of the input control, whose value will be passed as the second argument to the callback function.
	   * If the parameter is not specified, the value property will be used.
	   * @param {String} [initialValue] The initial value of the input control.
	   */
	  function InputDialog(title, message, parent, input, property, initialValue) {
	    var _this;

	    classCallCheck(this, InputDialog);

	    _this = _super.call(this, title, message, parent, InputDialog);
	    _this.initialValue = initialValue || "";
	    _this.template = _this.createTemplate(message, input);
	    _this.property = property || "value";
	    return _this;
	  }
	  /**
	  * Returns a reference to the dialog's input element.
	  * @type {HTMLElement} 
	  * @summary The input.
	  */


	  createClass(InputDialog, [{
	    key: "input",
	    get: function get() {
	      return this.element.querySelector(".mfc-dialog-input");
	    }
	    /**
	    * Dialog.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(InputDialog.prototype), "attach", this).call(this);

	      if (this.input) {
	        if (this.property) {
	          try {
	            this.input[this.property] = this.initialValue;
	          } catch (e) {}
	        }

	        this.input.focus();
	      }
	    }
	    /**
	     * Creates the dialog contents.
	     * @private
	     */

	  }, {
	    key: "createTemplate",
	    value: function createTemplate(message, input) {
	      var input = input || document.createElement("input");
	      controls.DomUtils.addCssClass(input, "mfc-dialog-input");
	      var c = document.createElement("div");
	      var m = document.createElement("div");
	      m.className = "mfc-dialog-message";
	      m.innerText = message;
	      c.appendChild(m);
	      var m = document.createElement("div");
	      m.className = "mfc-dialog-message";
	      m.appendChild(input);
	      c.appendChild(m);
	      var w = document.createElement("div");
	      w.className = "mfc-dialog-buttons";
	      c.appendChild(w);
	      var b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.OK);
	      b.innerHTML = "OK";
	      w.appendChild(b);
	      b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.Cancel);
	      b.innerHTML = "Cancel";
	      w.appendChild(b);
	      return c.innerHTML;
	    }
	    /**
	    * Dialog.onButtonClick override.
	    * @private
	    */

	  }, {
	    key: "onButtonClick",
	    value: function onButtonClick(e) {
	      this.modalResult = +e.currentTarget.getAttribute("data-index");
	      if (this.input) this.result = this.input[this.property];
	      this.dispose();
	    }
	    /**
	    * Handles the keyup event.
	    * @private
	    */

	  }, {
	    key: "onKeyUp",
	    value: function onKeyUp(e) {
	      if (e.keyCode === 13) {
	        if (this.input) this.result = this.input[this.property];
	        this.modalResult = ModalResult.OK;
	        this.dispose();
	      }

	      if (e.keyCode === 27) {
	        this.modalResult = ModalResult.Cancel;
	        this.dispose();
	      }
	    }
	  }]);

	  return InputDialog;
	}(ConfirmDialog);

	function _createSuper$l(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$l(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$l() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a modal dialog box, displaying custom HTML content.
	* @augments ConfirmDialog
	*/

	var TemplatedDialog = /*#__PURE__*/function (_Dialog) {
	  inherits(TemplatedDialog, _Dialog);

	  var _super = _createSuper$l(TemplatedDialog);

	  /**
	   * Initializes a new instance of the TemplatedDialog class.
	   * @constructor
	   * @param {String} [title] The text to display as a dialog title.
	   * @param {HTMLElement} [parent] The Dom element to append the dialog to.
	   * If the parameter is not specified, the dialog will be appended to document.body.
	   * @param {HTMLElement} [templateElement] The HTML content to display;
	   * @param {Map} [initialValues] Contains inital values mapped to element id-s.
	   */
	  function TemplatedDialog(title, parent, templateElement, initialValues) {
	    var _this;

	    classCallCheck(this, TemplatedDialog);

	    _this = _super.call(this, parent, TemplatedDialog);
	    _this.title = title;
	    _this.templateElement = templateElement;
	    _this.initialValues = initialValues || new Map();
	    _this.visibility = templateElement.style.visibility;
	    _this.display = templateElement.style.display;
	    _this.elementParent = templateElement.parentNode;
	    if (templateElement) _this.template = _this.createTemplate(templateElement);
	    return _this;
	  }

	  createClass(TemplatedDialog, [{
	    key: "detach",
	    value: function detach() {
	      this.elementParent.appendChild(this.templateElement);
	      this.templateElement.style.visibility = this.visibility;
	      this.templateElement.style.display = this.display;

	      _get$1(_getPrototypeOf$1(TemplatedDialog.prototype), "detach", this).call(this);
	    }
	    /**
	    * Dialog.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var _this2 = this;

	      this.parent.appendChild(_get$1(_getPrototypeOf$1(TemplatedDialog.prototype), "draw", this).call(this));
	      this.initialValues.forEach(function (value, key) {
	        _this2.element.querySelector("#" + key).value = value;
	      });
	      this.autoSize();
	      this.center();
	    }
	    /**
	     * Creates the dialog contents.
	     * @private
	     */

	  }, {
	    key: "createTemplate",
	    value: function createTemplate(templateElement) {
	      templateElement.style.display = "block";
	      templateElement.style.visibility = "visible";
	      var c = document.createElement("div");
	      var m = document.createElement("div");
	      m.className = "mfc-dialog-message";
	      m.appendChild(templateElement);
	      c.appendChild(m);
	      var w = document.createElement("div");
	      w.className = "mfc-dialog-buttons";
	      c.appendChild(w);
	      var b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.OK);
	      b.innerHTML = "OK";
	      w.appendChild(b);
	      b = document.createElement("button");
	      b.className = "mfc-dialog-button";
	      b.setAttribute("data-index", ModalResult.Cancel);
	      b.innerHTML = "Cancel";
	      w.appendChild(b);
	      return c.innerHTML;
	    }
	  }, {
	    key: "collectValues",
	    value: function collectValues() {
	      var result = new Map();

	      var inputs = toConsumableArray(this.element.querySelectorAll('*')).filter(function (e) {
	        return toConsumableArray(e.attributes).some(function (_ref) {
	          var name = _ref.name;
	          return name.startsWith("data-prop");
	        });
	      });

	      inputs.forEach(function (input) {
	        var propName = input.attributes["data-prop"].value == "true" ? "value" : input.attributes["data-prop"].value;
	        result.set(input.id, input[propName]);
	      });
	      return result;
	    }
	    /**
	    * Dialog.onButtonClick override.
	    * @private
	    */

	  }, {
	    key: "onButtonClick",
	    value: function onButtonClick(e) {
	      this.modalResult = +e.currentTarget.getAttribute("data-index");
	      this.result = this.collectValues();
	      this.dispose();
	    }
	    /**
	    * Handles the keyup event.
	    * @private
	    */

	  }, {
	    key: "onKeyUp",
	    value: function onKeyUp(e) {
	      if (e.keyCode === 13) {
	        this.result = this.collectValues();
	        this.modalResult = ModalResult.OK;
	        this.dispose();
	      }

	      if (e.keyCode === 27) {
	        this.modalResult = ModalResult.Cancel;
	        this.dispose();
	      }
	    }
	  }]);

	  return TemplatedDialog;
	}(Dialog);

	/**
	* @class Contains static methods for different user dialogs.
	*/

	var Dialogs = /*#__PURE__*/function () {
	  function Dialogs() {
	    classCallCheck(this, Dialogs);
	  }

	  createClass(Dialogs, null, [{
	    key: "showInfoDialog",
	    value:
	    /**
	    * Shows an info dialog, which displays a message and an OK button.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * @param {HTMLElement} [parentElement] The Dom element to append the dialog to.
	    * If the parameter is not specified, the dialog will be appended to document.body.
	    * @param {String} [theme] The theme of the dialog.
	    * @param {Object} [context] Contains custom parameteres passed to the callback function.
	    */
	    function showInfoDialog(title, message, callback, parentElement, theme, context) {
	      var dialog = new InfoDialog(title, message, parentElement);
	      dialog.theme = theme;
	      dialog.render();

	      if (callback) {
	        dialog.controlUnload.addEventListener(function () {
	          return callback(dialog.modalResult, context);
	        });
	      }
	    }
	    /**
	    * Shows a confirm dialog, which displays a message and OK and Cancel buttons.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * The dialog's modalResult will be passed as a parameter to the callback function.
	    * @param {HTMLElement} [parentElement] The Dom element to append the dialog to.
	    * If the parameter is not specified, the dialog will be appended to document.body.
	    * @param {String} [theme] The theme of the dialog.
	    * @param {Object} [context] Contains custom parameteres passed to the callback function.
	    */

	  }, {
	    key: "showConfirmDialog",
	    value: function showConfirmDialog(title, message, callback, parentElement, theme, context) {
	      var dialog = new ConfirmDialog(title, message, parentElement);
	      dialog.theme = theme;
	      dialog.render();

	      if (callback) {
	        dialog.controlUnload.addEventListener(function () {
	          return callback(dialog.modalResult, context);
	        });
	      }
	    }
	    /**
	    * Shows an input dialog, which displays a message, a custom input control and OK and Cancel buttons.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * The dialog's modalResult will be passed as the first, and the specified property value of the input control 
	    * will be passed as the second parameter to the callback function.
	    * @param {HTMLElement} [parentElement] The Dom element to append the dialog to.
	    * If the parameter is not specified, the dialog will be appended to document.body.
	    * @param {HTMLElement} [input] The input control to show in the dialog. 
	    * If the parameter is not specified, an empty HTML text input will be displayed.
	    * @param {String} [property] The name of the property of the input control, whose value will be passed as the second argument to the callback function.
	    * If the parameter is not specified, the value property will be used.
	    * @param {Object} [initialValue] The initial value of the input control.
	    * @param {String} [theme] The theme of the dialog.
	    * @param {Object} [context] Contains custom parameteres passed to the callback function.
	    */

	  }, {
	    key: "showInputDialog",
	    value: function showInputDialog(title, message, callback, parentElement, input, property, initialValue, theme, context) {
	      var dialog = new InputDialog(title, message, parentElement, input, property, initialValue);
	      dialog.theme = theme;
	      dialog.render();

	      if (callback) {
	        dialog.controlUnload.addEventListener(function () {
	          callback(dialog.modalResult, dialog.result, context);
	        });
	      }
	    }
	    /**
	    * Shows a dialog, which displays custom HTML content and OK and Cancel buttons.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {HTMLElement} [templateElement] The HTML content to display;
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * The dialog's modalResult will be passed as the first parameter to the callback function.
	    * The seconds parameter is Map instance, containing the values of the HTML elements, 
	    * marked with a data-prop attribute. 
	    * @param {HTMLElement} [parentElement] The Dom element to append the dialog to.
	    * If the parameter is not specified, the dialog will be appended to document.body.
	    * @param {Map} [initialValues] Contains inital values mapped to element id-s.
	    * @param {String} [theme] The theme of the dialog.
	    * @param {Object} [context] Contains custom parameteres passed to the callback function.
	    */

	  }, {
	    key: "showTemplatedDialog",
	    value: function showTemplatedDialog(title, templateElement, callback, parentElement, initialValues, theme, context) {
	      var dialog = new TemplatedDialog(title, parentElement, templateElement, initialValues);
	      dialog.theme = theme;
	      dialog.render();

	      if (callback) {
	        dialog.controlUnload.addEventListener(function () {
	          callback(dialog.modalResult, dialog.result, context);
	        });
	      }
	    }
	    /**
	    * Shows a context menu.
	    * @param {Object} [items] The object containing the items data.
	    * @param {Point} [position] A Point instance representing x and y coorinates of the menu position.
	    * @param {Function} [callback] The callback function to invoke when the menu is closed.
	    * The first parameter of the callback function contains a reference to the clicked item.
	    * @param {HTMLElement} [parentElement] The Dom element to append the menu to.
	    * If the parameter is not specified, the dialog will be appended to document.body.
	    * @param {String} [theme] The theme of the menu.
	    * @param {Object} [context] Contains custom parameteres passed to the callback function.
	    */

	  }, {
	    key: "showContextMenu",
	    value: function showContextMenu(items, position, callback, parentElement, theme, context) {
	      var menu = new Menu();
	      menu.fromObject(items);
	      menu.theme = theme;
	      menu.left = common.Unit.pixel(position.x);
	      menu.top = common.Unit.pixel(position.y);
	      menu.cssClass = "mfc-context-menu";
	      parentElement ? parentElement.appendChild(menu.draw()) : document.body.appendChild(menu.draw());
	      menu.attach();
	      menu._remove = setTimeout(function () {
	        menu.dispose();
	      }, 2000);
	      menu.itemMouseEnter.addEventListener(function () {
	        clearTimeout(menu._remove);
	      });
	      menu.itemMouseLeave.addEventListener(function () {
	        menu._remove = setTimeout(function () {
	          menu.dispose();
	        }, menu.closeTimeout);
	      });

	      if (callback) {
	        menu.controlUnload.addEventListener(function (sender, args) {
	          sender.collapse();
	          callback(null);
	        });
	        menu.itemClick.addEventListener(function (sender, args) {
	          callback(args.item, context);
	        });
	      }

	      return menu;
	    }
	  }]);

	  return Dialogs;
	}();

	function _createSuper$k(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$k(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$k() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	 * Represents a container of toolbar buttons.
	 * @augments ListContainer
	 */

	var ToolStrip = /*#__PURE__*/function (_ListContainer) {
	  inherits(ToolStrip, _ListContainer);

	  var _super = _createSuper$k(ToolStrip);

	  /**
	  * Initializes a new instance of the ToolStrip class.
	  * @constructor
	  * @param {HTMLElement} [element] The control's associated Dom element.
	  * @param {Object} [renderer] Optional.
	  * @param {Type} [componentType] The type of the component.
	  */
	  function ToolStrip(element, renderer, componentType) {
	    var _this;

	    classCallCheck(this, ToolStrip);

	    _this = _super.call(this, element, renderer, componentType || ToolStrip);
	    _this._defaultWidth = common.Unit.percentage(100);
	    _this._defaultHeight = common.Unit.pixel(40);
	    _this._orientation = Orientation.Horizontal;
	    _this._collapsible = false;
	    _this._scrollable = true;
	    _this._itemDragOut = new controls.EventDispatcher();

	    _this.scrollDelegate = function (sender) {
	      _this.scroll(sender);
	    };

	    _this._scrollIndex = 0;
	    _this._scrollDirection = 0;
	    return _this;
	  }
	  /**
	  * ListContainer.detach override.
	  */


	  createClass(ToolStrip, [{
	    key: "detach",
	    value: function detach() {
	      this._element.removeEventListener("mouseenter", this.expand);

	      this._element.removeEventListener("mouseleave", this.collapse);

	      this._element.removeEventListener("transitionend", this.onTransitionEnd);

	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "detach", this).call(this);
	    }
	    /**
	    * ListContainer.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "attach", this).call(this);

	      if (this.collapsible) {
	        this.element.addEventListener("mouseenter", this.expand.bind(this));
	        this.element.addEventListener("mouseleave", this.collapse.bind(this));
	        this.element.addEventListener("transitionend", this.onTransitionEnd.bind(this));
	      }

	      if (this.scrollable) {
	        this.element.querySelector(".mfc-toolstrip-cue-prev").addEventListener("mousedown", this.startScroll.bind(this));
	        this.element.querySelector(".mfc-toolstrip-cue-next").addEventListener("mousedown", this.startScroll.bind(this));
	        this.element.querySelector(".mfc-toolstrip-cue-prev").addEventListener("mouseup", this.stopScroll.bind(this));
	        this.element.querySelector(".mfc-toolstrip-cue-next").addEventListener("mouseup", this.stopScroll.bind(this));
	      }

	      this.resetCues();
	    }
	    /**
	    * ListContainer._addItem override.
	    * @private
	    */

	  }, {
	    key: "_addItem",
	    value: function _addItem(item, index) {
	      if (item.groupIndex != undefined) index = this.getGroupItems(item).indexOfItem(item);

	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "_addItem", this).call(this, item, index);

	      if (this.loaded && this.renderer.attachItemsFromParent) this.resetCues();
	    }
	    /**
	    * ListContainer._removeItem override.
	    * @private
	    */

	  }, {
	    key: "_removeItem",
	    value: function _removeItem(item, index) {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "_removeItem", this).call(this, item, index);

	      if (this.loaded && this.renderer.attachItemsFromParent) this.resetCues();
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-toolstrip");
	      controls.DomUtils.setCssClass(this._element, "mfc-toolstrip-vertical", this.orientation == Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-toolstrip-horizontal", this.orientation != Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-toolstrip-collapsible", this.collapsible);
	      controls.DomUtils.setCssClass(this._element, "mfc-toolstrip-scrollable", this.scrollable);

	      if (this.collapsible) {
	        if (this.orientation == Orientation.Vertical) this._element.style.width = null;else this._element.style.height = null;
	      }

	      if (this.scrollable) {
	        var c = document.createElement("span");
	        c.className = "mfc-toolstrip-cue-prev";
	        c.dataIndex = -1;

	        this._element.appendChild(c);
	      }

	      var scroller = document.createElement("div");

	      this._element.appendChild(scroller);

	      var content = document.createElement("ul");
	      content.style.zIndex = 0;
	      scroller.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      if (this.scrollable) {
	        var c = document.createElement("span");
	        c.className = "mfc-toolstrip-cue-next";
	        c.dataIndex = 1;

	        this._element.appendChild(c);
	      }

	      return this._element;
	    }
	    /**
	    * Collapses the toolstrip.
	    */

	  }, {
	    key: "collapse",
	    value: function collapse() {
	      if (this.collapsible) {
	        if (this.orientation == Orientation.Vertical) {
	          this.element.style.width = null;
	        } else {
	          this.element.style.height = null;
	        }

	        this.content.style.opacity = "0";
	        this.resetCues();
	      }
	    }
	    /**
	    * Expands the toolstrip.
	    */

	  }, {
	    key: "expand",
	    value: function expand() {
	      if (this.collapsible) {
	        if (this.orientation == Orientation.Vertical) {
	          this.element.style.width = this.width.toString();
	        } else {
	          this.element.style.height = this.height.toString();
	        }

	        this.content.style.opacity = "1";
	      }
	    }
	  }, {
	    key: "getGroupBounds",
	    value: function getGroupBounds(group) {
	      var x = 0;
	      var y = 0;

	      toConsumableArray(this.element.firstChild.childNodes).reverse().forEach(function (el) {
	        if (+el.style.zIndex > group) {
	          var bounds = controls.DomUtils.getBounds(el, el.parentNode);
	          x = bounds.right();
	          y = bounds.bottom();
	        }
	      });

	      var elementBounds = controls.DomUtils.getBounds(this._element);
	      return new drawing.Rect(x, y, elementBounds.width, elementBounds.height);
	    }
	  }, {
	    key: "isInView",
	    value: function isInView(item) {
	      var elementBounds = controls.DomUtils.getBounds(this._element);
	      var contentBounds = this.getGroupBounds(item.groupIndex);
	      var itemBounds = controls.DomUtils.getBounds(item.element, this.element);

	      if (this.orientation == Orientation.Horizontal) {
	        if (itemBounds.x >= contentBounds.x && itemBounds.right() <= elementBounds.width) return true;
	      }

	      return false;
	    }
	  }, {
	    key: "bringIntoView",
	    value: function bringIntoView(item) {
	      if (!this.loaded || this.isInView(item)) return;
	      var group = item.groupIndex; //if (this.scrollable) {

	      var elementBounds = controls.DomUtils.getBounds(this._element);
	      var contentBounds = this.getGroupBounds(group); // var contentBounds = DomUtils.getBounds(this.content, this.content.parentNode);

	      var itemBounds = controls.DomUtils.getBounds(item.element, this.content);
	      var itemBounds2 = controls.DomUtils.getBounds(item.element, this._element);
	      var c = new drawing.Point(0, 0);
	      if (itemBounds2.x < contentBounds.x || itemBounds2.y > contentBounds.y) c = new drawing.Point(itemBounds2.x - contentBounds.x, itemBounds2.y - contentBounds.y);
	      var maxR = elementBounds.width - contentBounds.x;
	      var maxB = elementBounds.height - contentBounds.y;
	      if (itemBounds.right() > maxR || itemBounds.bottom() > maxB) c = new drawing.Point(itemBounds.right() - maxR, itemBounds.bottom() - maxB);
	      if (c.x == 0 && c.y == 0) return;
	      if (this.orientation == Orientation.Horizontal) this.content.style.left = -c.x + "px";else this.content.style.top = -c.y + "px";

	      for (var i = 0; i < this.items.count(); i++) {
	        if (this.items.items()[i].groupIndex != group) continue;
	        var itemBounds = controls.DomUtils.getBounds(this.items.items()[i].element, this.content);
	        var dim = this.orientation == Orientation.Horizontal ? "x" : "y";

	        if (itemBounds[dim] - c[dim] >= 0) {
	          this.scrollIndex = i;
	          return;
	        } //  }


	        this.resetCues();
	      }
	    } //Properties

	    /**
	    * Gets or sets a value indicating whether the toolstrip displays scroll arrows when there is not enough room to display all items.
	    * @type {Boolean} 
	    * @summary true if the toolstrip displays scroll arrows, otherwise false.
	    */

	  }, {
	    key: "scrollable",
	    get: function get() {
	      return this._scrollable;
	    },
	    set: function set(value) {
	      if (this._scrollable != value) {
	        var oldValue = this._scrollable;
	        this._scrollable = value;
	        this.onPropertyChanged('scrollable', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether the toolstrip can be collapsed.
	    * @type {Boolean} 
	    * @summary true if the toolstrip can be collapsed, otherwise false.
	    */

	  }, {
	    key: "collapsible",
	    get: function get() {
	      return this._collapsible;
	    },
	    set: function set(value) {
	      if (this._collapsible != value) {
	        var oldValue = this._collapsible;
	        this._collapsible = value;
	        this.onPropertyChanged('collapsible', oldValue, value);
	      }
	    }
	    /**
	    * Gets a value indicating whether the toolstrip is currently expanded.
	    * @type {Boolean} 
	    * @summary true if the toolstrip is expanded, otherwise false.
	    */

	  }, {
	    key: "expanded",
	    get: function get() {
	      return this.orientation == Orientation.Vertical && this.element.style.width != "" || this.orientation != Orientation.Vertical && this.element.style.height != "";
	    }
	    /**
	    * Gets or sets the ToolStripItem instance that can be dropped.
	    * @type {ToolStripItem} 
	    * @summary A ToolStripItem instance.
	    */

	  }, {
	    key: "acceptDrop",
	    get: function get() {
	      return this._acceptDrop;
	    },
	    set: function set(value) {
	      if (this._acceptDrop != value) {
	        this._acceptDrop = value;

	        if (value == null) {
	          if (this._dropTarget) controls.DomUtils.removeNode(this._dropTarget.holder, this._dropTarget.holder.parentNode);
	        }
	      }
	    }
	    /**
	    * Gets the parent control of this toolstrip.
	    * @type {Control} 
	    * @summary The parent control of this toolstrip.
	    */

	  }, {
	    key: "parent",
	    get: function get() {
	      return this._parent;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      if (this._parent != value) {
	        this._parent = value;
	      }
	    } // Scroll

	    /**
	    * @private
	    */

	  }, {
	    key: "scrollIndex",
	    get: function get() {
	      return this._scrollIndex;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      var item = this.items.items()[value];
	      if (!item.element) return;
	      var c = controls.DomUtils.getBounds(item.element, this.content);
	      if (this.orientation == Orientation.Horizontal) this.content.style.left = -c.x + "px";else this.content.style.top = -c.y + "px";
	      this._scrollIndex = value;
	      this.resetCues();
	    }
	  }, {
	    key: "startScroll",
	    value: function startScroll(e) {
	      this._scrollDirection = +e.target.dataIndex;
	      this.stopScroll();
	      this.scrollInterval = setInterval(this.scrollDelegate, 100);
	    }
	  }, {
	    key: "scroll",
	    value: function scroll() {
	      var ns = this._scrollIndex + this._scrollDirection;

	      if (ns < 0 || ns > this.items.count() - 1 || this._scrollDirection == 1 && this.scrollMaxed()) {
	        this.stopScroll();
	        return;
	      }

	      this.scrollIndex = ns;
	    }
	  }, {
	    key: "stopScroll",
	    value: function stopScroll() {
	      if (this.scrollInterval) clearInterval(this.scrollInterval);
	    }
	  }, {
	    key: "resetCues",
	    value: function resetCues() {
	      controls.DomUtils.setCssClass(this.element.querySelector(".mfc-toolstrip-cue-prev"), "mfc-hidden", this.collapsible && !this.expanded || this.items.count() == 0 || !(this.scrollIndex > 0));
	      controls.DomUtils.setCssClass(this.element.querySelector(".mfc-toolstrip-cue-next"), "mfc-hidden", this.collapsible && !this.expanded || this.items.count() == 0 || this.scrollMaxed());
	    }
	  }, {
	    key: "scrollMaxed",
	    value: function scrollMaxed() {
	      var lastItem = this.items.last();
	      if (!lastItem.element) return false;
	      var c = controls.DomUtils.getBounds(lastItem.element);
	      var b = controls.DomUtils.getBounds(this.element);
	      if (this.orientation == Orientation.Horizontal) return c.x + c.width < b.x + b.width;else return c.y + c.height < b.y + b.height;
	    }
	  }, {
	    key: "dropAccepted",
	    value: function dropAccepted() {
	      return this.acceptDrop && this.acceptDrop instanceof ToolStripItem;
	    }
	  }, {
	    key: "resetGroups",
	    value: function resetGroups() {
	      var gs = this.element.querySelectorAll(".mfc-toolstrip-group");

	      toConsumableArray(gs).forEach(function (g) {
	        return g.replaceWith.apply(g, toConsumableArray(g.childNodes));
	      });

	      var groups = this.items.groupBy("groupIndex");
	      var l = Object.keys(groups).length;
	      if (l < 2) return;

	      for (var groupIndex in groups) {
	        if (groupIndex == "0") continue;
	        var group = document.createElement("ul");
	        group.style.zIndex = --l;
	        controls.DomUtils.addCssClass(group, "mfc-toolstrip-group");

	        for (var i = 0, l = groups[groupIndex].length; i < l; i++) {
	          group.appendChild(groups[groupIndex][i]._element);
	        }

	        if (groupIndex < 0) this.element.firstChild.insertBefore(group, this.element.firstChild.firstChild);else this.element.firstChild.appendChild(group);
	      }
	    }
	  }, {
	    key: "getGroupItems",
	    value: function getGroupItems(item) {
	      return this.items.where(function (x) {
	        return x.groupIndex == item.groupIndex;
	      });
	    } // Event Handlers

	    /**
	    * Handles transitionend event for collapsible toolStrip.
	    * @private
	    */

	  }, {
	    key: "onTransitionEnd",
	    value: function onTransitionEnd(e) {
	      if (e.propertyName == "width" || e.propertyName == "height") {
	        this.onPropertyChanged("collapsed", false, true);
	        this.resetCues();
	        controls.DomUtils.setCssClass(this.element, "mfc-expanded", this.expanded);
	      }
	    }
	    /**
	    * Handles the items DragBehavior dragEnd event.
	    * @private
	    */

	  }, {
	    key: "onItemDragEnd",
	    value: function onItemDragEnd(sender, args) {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "onItemDragEnd", this).call(this, sender, args);

	      var target = args.rawEventArgs.target;

	      if (!this.element.contains(target)) {
	        var r = this.raiseItemDragOut(sender.control, args);
	        args.cancel = !r;
	      }
	    }
	  }, {
	    key: "onItemClick",
	    value: function onItemClick(sender, args) {
	      if (sender instanceof ToolStripMenuItem) {
	        if (this.currentMenu) {
	          this.currentMenu.dispose();
	          this.currentMenu = null;
	        }

	        var b = controls.DomUtils.getBounds(sender.element);
	        this.currentMenu = Dialogs.showContextMenu(sender.menuItems, new drawing.Point(b.x, b.bottom()), this.menuCallback.bind(this), document.body, this.theme, sender);
	      }

	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "onItemClick", this).call(this, sender, args);
	    }
	  }, {
	    key: "menuCallback",
	    value: function menuCallback(item, context) {
	      if (context) context.menuCallback(item);

	      if (this.currentMenu) {
	        this.currentMenu.dispose();
	        this.currentMenu = null;
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "onItemsChanged",
	    value: function onItemsChanged(sender, args) {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "onItemsChanged", this).call(this, sender, args);

	      if (this.loaded) this.resetGroups();
	    }
	    /**
	    * ListContainer.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name == "orientation") {
	        if (newValue == Orientation.Vertical) {
	          this._defaultWidth = common.Unit.pixel(40);
	          this._defaultHeight = common.Unit.percentage(100);
	        } else {
	          this._defaultWidth = common.Unit.percentage(100);
	          this._defaultHeight = common.Unit.pixel(40);
	        }
	      }

	      if (this.loaded && this.renderer.attachItemsFromParent) {
	        var lp = ["scrollable", "collapsible"];
	        if (lp.indexOf(name) > -1) this.render();
	      }

	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * ListContainer.onItemPropertyChanged override.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      _get$1(_getPrototypeOf$1(ToolStrip.prototype), "onItemPropertyChanged", this).call(this, sender, args);
	    } // Events

	    /**
	    * Raises the itemDragOut event.
	    * @private
	    */

	  }, {
	    key: "raiseItemDragOut",
	    value: function raiseItemDragOut(sender, args) {
	      this._itemDragOut.raiseEvent(sender, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a child item is dragged outside the control element.
	    * @private
	    */

	  }, {
	    key: "itemDragOut",
	    get: function get() {
	      return this._itemDragOut;
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$7);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new ToolStrip(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return ToolStrip;
	}(ListContainer);

	var css_248z$6 = ".mfc-tabstrip {\r\n    overflow-x: hidden;\r\n}\r\n\r\n.mfc-tabstrip>div {\r\n    display: flex;\r\n}\r\n\r\n.mfc-tabstrip ul\r\n{\r\n    display: inline-flex;\r\n    background-color: #fff; /*opaque*/\r\n}\r\n\r\n.mfc-tabstrip .mfc-toolstrip-item.mfc-toolbutton-label\r\n{\r\n    padding: 0 4px;\r\n}\r\n\r\n.mfc-tabstrip .mfc-toolstrip-item:not(.mfc-navbutton) img,\r\n.mfc-drag-item img {\r\n    width: 16px;\r\n    height: 16px;\r\n    margin-right: 6px;\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton {\r\n    padding: 0 !important;\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton img {\r\n    width: 10px;\r\n    height: 10px;\r\n    padding: 0 2px;\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton[data-mfc=\"mfc-add\"] img {\r\n    content: url(\"icons/b_add.png\");\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton[data-mfc=\"mfc-first\"] img {\r\n    content: url(\"icons/b_first.png\");\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton[data-mfc=\"mfc-prev\"] img {\r\n    content: url(\"icons/b_prev.png\");\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton[data-mfc=\"mfc-next\"] img {\r\n    content: url(\"icons/b_next.png\");\r\n}\r\n\r\n.mfc-tabstrip .mfc-navbutton[data-mfc=\"mfc-last\"] img {\r\n    content: url(\"icons/b_last.png\");\r\n}\r\n\r\n.mfc-tabstrip .mfc-tabbutton-close {\r\n    width: 16px;\r\n    min-width: 16px;\r\n    height: 16px;\r\n    background-image: url(\"icons/b_remove.png\");\r\n    cursor: pointer;\r\n    margin-left: 4px;\r\n}\r\n\r\n.mfc-tabstrip .mfc-toolstrip-item.mfc-selected\r\n{\r\n    background-color: rgba(0, 0, 0, 0.3);\r\n}";
	styleInject(css_248z$6);

	function _createSuper$j(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$j(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$j() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Provides a container for tab headers.
	* @augments ToolStrip
	*/

	var TabStrip = /*#__PURE__*/function (_ToolStrip) {
	  inherits(TabStrip, _ToolStrip);

	  var _super = _createSuper$j(TabStrip);

	  /**
	   * Initializes a new instance of the TabStrip class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Object} [renderer] Optional.
	   */
	  function TabStrip(element, renderer) {
	    var _this;

	    classCallCheck(this, TabStrip);

	    _this = _super.call(this, element, renderer, TabStrip);
	    _this._closeButtonClick = new controls.EventDispatcher();
	    _this._addButtonClick = new controls.EventDispatcher();
	    _this._navButtonClick = new controls.EventDispatcher();
	    _this._allowMultipleSelection = false;
	    _this._scrollable = false;
	    _this._scrollMode = TabsScrollMode.NavButtons;
	    _this._autoSizeTabs = false;
	    _this._showCloseButtons = false;
	    _this._showAddButton = false;
	    _this._tabMaxSize = new common.Unit(100, common.UnitType.Pixel);
	    return _this;
	  }
	  /**
	  * ToolStrip.draw override.
	  */


	  createClass(TabStrip, [{
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-tabstrip");
	      return this._element;
	    }
	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "attach", this).call(this);

	      this.resetButtons();
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "autoSize",
	    value: function autoSize() {
	      if (!this.autoSizeTabs) {
	        if (this.setMaxSize) {
	          for (var i = 0, l = this.items.count(); i < l; i++) {
	            var tab = this.items.items()[i];
	            tab.element.style.maxWidth = this.tabMaxSize.toString();
	          }
	        }

	        return;
	      }

	      var calcTabSize = controls.DomUtils.getBounds(this.element).width / this.items.count();
	      if (this.parent.orientation == Orientation.Horizontal) calcTabSize = controls.DomUtils.getBounds(this.element).height / this.items.count();

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        var tab = this.items.items()[i];

	        if (tab.size.isEmpty) {
	          var e = tab.element;

	          if (this.parent.orientation == Orientation.Horizontal) {
	            e.style.maxHeight = this.tabMaxSize.toString();
	            e.style.height = new common.Unit(calcTabSize).toString();
	          } else {
	            e.style.maxWidth = this.tabMaxSize.toString();
	            e.style.width = new common.Unit(calcTabSize).toString();
	          }
	        }
	      }
	    }
	  }, {
	    key: "resetButtons",
	    value: function resetButtons() {
	      var _this2 = this;

	      var button = this.items.find(function (item) {
	        return item.dataMfc == "mfc-last";
	      });

	      if (this.scrollMode == TabsScrollMode.NavButtons) {
	        if (!button) {
	          var button = new ToolStripItem(ToolStripItemType.Icon);
	          button.cssClass = "mfc-navbutton";
	          button.dataMfc = "mfc-last";
	          button.interactive = false;
	          button.groupIndex = -1;
	          this.items.insert(0, button);
	          button = new ToolStripItem(ToolStripItemType.Icon);
	          button.cssClass = "mfc-navbutton";
	          button.dataMfc = "mfc-next";
	          button.interactive = false;
	          button.groupIndex = -1;
	          this.items.insert(0, button);
	          button = new ToolStripItem(ToolStripItemType.Icon);
	          button.cssClass = "mfc-navbutton";
	          button.dataMfc = "mfc-prev";
	          button.interactive = false;
	          button.groupIndex = -1;
	          this.items.insert(0, button);
	          button = new ToolStripItem(ToolStripItemType.Icon);
	          button.cssClass = "mfc-navbutton";
	          button.dataMfc = "mfc-first";
	          button.interactive = false;
	          button.groupIndex = -1;
	          this.items.insert(0, button);
	        }
	      } else {
	        this.items.where(function (item) {
	          return item.dataMfc;
	        }).forEach(function (item) {
	          return _this2.items.remove(item);
	        });
	      }

	      var button = this.items.find(function (item) {
	        return item.dataMfc == "mfc-add";
	      });

	      if (this.showAddButton) {
	        if (!button) {
	          var button = new ToolStripItem(ToolStripItemType.Icon);
	          button.cssClass = "mfc-navbutton";
	          button.dataMfc = "mfc-add";
	          button.interactive = false;
	          button.groupIndex = -1;
	          this.items.insert(0, button);
	        } else this.items.move(0, button);
	      } else {
	        if (button) this.items.remove(button);
	      }
	    }
	  }, {
	    key: "selectItem",
	    value: function selectItem(item, index, single) {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "selectItem", this).call(this, item, index, single);

	      this.bringIntoView(item);
	    }
	    /**
	    * Finalizes a drag-drop operation.
	    * @private
	    */

	  }, {
	    key: "addDroppedItem",
	    value: function addDroppedItem(item) {
	      var ni;
	      var dataIndex = item.dataIndex;
	      this.getGroupItems(this._dropTarget.item);
	      if (this._dropTarget.item == item) ni = this.items.indexOfItem(this._dropTarget.item);

	      if (item.parent == this) {
	        item.dataIndex = null;
	        this.items.remove(item);
	      }

	      if (this._dropTarget.item != item) {
	        ni = this.items.indexOfItem(this._dropTarget.item);
	        if (this._dropTarget.position == 1) ni += 1;
	      }

	      this.items.insert(ni, item);
	      item.dataIndex = dataIndex;
	    }
	    /**
	    * Gets or sets the maximum size of the tabs.
	    * @type {Unit} 
	    * @summary The maximum size of tabs when autoSizeTabs is on.
	    */

	  }, {
	    key: "tabMaxSize",
	    get: function get() {
	      return this._tabMaxSize;
	    },
	    set: function set(value) {
	      if (this._tabMaxSize != value) {
	        this._tabMaxSize = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating how tab scrolling is performed.
	    * @type {TabsScrollMode} 
	    * @summary A member of the TabsScrollMode enumeration.
	    */

	  }, {
	    key: "scrollMode",
	    get: function get() {
	      return this._scrollMode;
	    },
	    set: function set(value) {
	      if (this._scrollMode != value) {
	        this._scrollMode = value;
	        this.resetButtons();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to auto-size tabs so they fit in the header area.
	    * @type {Boolean} 
	    * @summary true to auto-size tabs, or false otherwise. The default value is false.
	    * @private
	    */

	  }, {
	    key: "autoSizeTabs",
	    get: function get() {
	      return this._autoSizeTabs;
	    },
	    set: function set(value) {
	      if (this._autoSizeTabs != value) {
	        this._autoSizeTabs = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to display a close button for each tab.
	    * @type {Boolean}
	    * @summary true if the tabs close buttons are visible, or false otherwise. The default value is false.
	    */

	  }, {
	    key: "showCloseButtons",
	    get: function get() {
	      return this._showCloseButtons;
	    },
	    set: function set(value) {
	      var _this3 = this;

	      if (this._showCloseButtons != value) {
	        this._showCloseButtons = value;
	        this.items.forEach(function (item) {
	          return _this3.reattachItem(item);
	        });
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to display an 'Add tab' button.
	    * @type {Boolean}
	    * @summary true to display an 'Add tab' button, or false otherwise. The default value is false.
	    */

	  }, {
	    key: "showAddButton",
	    get: function get() {
	      return this._showAddButton;
	    },
	    set: function set(value) {
	      if (this._showAddButton != value) {
	        this._showAddButton = value;
	        this.resetButtons();
	      }
	    }
	    /**
	    * Raised when a tab's close button is clicked.
	    * @event closeButtonClick
	    * @type {EventDispatcher}
	    * @property {TabStrip} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "closeButtonClick",
	    get: function get() {
	      return this._closeButtonClick;
	    }
	    /**
	    * Raised when the 'Add tab' button is clicked.
	    * @event addButtonClick
	    * @type {EventDispatcher}
	    * @property {TabStrip} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "addButtonClick",
	    get: function get() {
	      return this._addButtonClick;
	    }
	    /**
	    * Raised when a navigation button is clicked.
	    * @event navButtonClick
	    * @type {EventDispatcher}
	    * @property {TabStrip} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "navButtonClick",
	    get: function get() {
	      return this._navButtonClick;
	    }
	    /**
	    * ListContainer.onItemsChanged override.
	    * @private
	    */

	  }, {
	    key: "onItemsChanged",
	    value: function onItemsChanged(sender, args) {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "onItemsChanged", this).call(this, sender, args);

	      if (this.loaded && this.renderer.attachItemsFromParent) this.autoSize();
	    }
	    /**
	    * ListContainer.onItemPropertyChanged override.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "onItemPropertyChanged", this).call(this, sender, args);

	      if (this.loaded) {
	        var lp = ["title", "imageSrc", "size"];
	        if (lp.indexOf(args.propertyName) > -1) this.autoSize();
	      }
	    }
	    /**
	    * ListContainer.onItemMouseDown override.
	    * @private
	    */

	  }, {
	    key: "onItemMouseDown",
	    value: function onItemMouseDown(sender, args) {
	      var a = new ItemEventArgs(sender, args);
	      if (controls.DomUtils.hasCssClass(args.target, "mfc-tabbutton-close")) this._closeButtonClick.raiseEvent(this, a);else if (sender.dataMfc == "mfc-add") this._addButtonClick.raiseEvent(this, a);else if (sender.dataMfc) this._navButtonClick.raiseEvent(this, a);else this._itemMouseDown.raiseEvent(this, a);
	    }
	    /**
	    * ListContainer.onItemDraw override.
	    * @private
	    */

	  }, {
	    key: "onItemDraw",
	    value: function onItemDraw(sender, args) {
	      _get$1(_getPrototypeOf$1(TabStrip.prototype), "onItemDraw", this).call(this, sender, args);

	      if (sender.dataMfc) return;

	      if (this.showCloseButtons) {
	        var d = document.createElement("span");
	        controls.DomUtils.addCssClass(d, "mfc-tabbutton-close");
	        sender.contentElement.appendChild(d);
	      }
	    }
	  }]);

	  return TabStrip;
	}(ToolStrip);

	var css_248z$5 = ".mfc-tabcontrol {\r\n    position: relative;\r\n    display: flex;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-vertical {\r\n    flex-direction: column;\r\n}\r\n\r\n.mfc-tabcontrol .mfc-toolstrip-item {\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-vertical .mfc-tabstrip .mfc-toolstrip-item {\r\n    border-top-width: 1px;\r\n    border-top-style: solid;\r\n    border-right-width: 1px;\r\n    border-right-style: solid;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-horizontal .mfc-tabstrip .mfc-toolstrip-item {\r\n    border-bottom-width: 1px;\r\n    border-bottom-style: solid;\r\n    border-left-width: 1px;\r\n    border-left-style: solid;\r\n}\r\n\r\n.mfc-tabcontrol .mfc-tabstrip .mfc-toolstrip-item>div {\r\n    padding: 0 5px;\r\n    justify-content: space-around;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-vertical .mfc-tabstrip .mfc-toolstrip-item:first-child {\r\n    border-left-width: 1px;\r\n    border-left-style: solid;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-horizontal .mfc-tabstrip .mfc-toolstrip-item:first-child {\r\n    border-top-width: 1px;\r\n    border-top-style: solid;\r\n}\r\n\r\n.mfc-tabcontrol>ul {\r\n    position: relative;\r\n    list-style-type: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    overflow: hidden;\r\n    display: flex;\r\n    width: 100%;\r\n    height: 100%;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-tabcontrol .mfc-tabpage,\r\n.mfc-tabcontrol .mfc-tabpage-content>.mfc-content {\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\n.mfc-tabcontrol .mfc-tabpage-content {\r\n    /* display: block;*/\r\n    left: 0;\r\n    top: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n    position: relative;\r\n    /*  overflow: auto;*/\r\n}\r\n\r\n.mfc-tabcontrol .mfc-toolstrip-item.mfc-selected {\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.mfc-tabcontrol .mfc-tabbutton-close {\r\n    width: 16px;\r\n    min-width: 16px;\r\n    height: 16px;\r\n    background-image: url(\"icons/b_small.png\");\r\n    background-position: -48px 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.mfc-tabcontrol.mfc-tabcontrol-horizontal .mfc-tabbutton-close {\r\n    position: absolute;\r\n    top: 0;\r\n    left: 0;\r\n}\r\n";
	styleInject(css_248z$5);

	function _createSuper$i(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$i(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$i() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a tab pages container.
	* @augments ListContainer
	*/

	var TabControl = /*#__PURE__*/function (_ListContainer) {
	  inherits(TabControl, _ListContainer);

	  var _super = _createSuper$i(TabControl);

	  /**
	   * Initializes a new instance of the TabControl class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Object} [renderer] Optional.
	   */
	  function TabControl(element, renderer) {
	    var _this;

	    classCallCheck(this, TabControl);

	    _this = _super.call(this, element, renderer, TabControl);
	    _this._allowMultipleSelection = false;
	    _this.tabStripSize = new common.Unit(50);
	    _this.tabSize = new common.Unit(150);

	    _this._tabDrawHandler = function (sender, args) {
	      _this.onTabDraw(sender, args);
	    };

	    _this._tabDropHandler = function (sender, args) {
	      _this.onTabDrop(sender, args);
	    };

	    _this.header = new TabStrip(undefined, renderer);
	    _this.header.parent = assertThisInitialized$1(_this);
	    _this.header.scrollMode = TabsScrollMode.ScrollButtons;
	    _this.header.autoSizeTabs = true;

	    _this.header.itemDraw.addEventListener(_this._tabDrawHandler);

	    _this.header.itemDrop.addEventListener(_this._tabDropHandler);

	    _this._tabMouseDownHandler = function (sender, args) {
	      _this.onTabMouseDown(sender, args);
	    };

	    _this._tabClickHandler = function (sender, args) {
	      _this.onTabClick(sender, args);
	    };

	    _this._tabCloseClickHandler = function (sender, args) {
	      _this.onTabCloseClick(sender, args);
	    };

	    _this._tabHeaderClick = new controls.EventDispatcher();
	    _this._tabHeaderDraw = new controls.EventDispatcher();
	    _this._selectedItemChanging = new controls.EventDispatcher();
	    _this._selectedItemChanged = new controls.EventDispatcher();

	    _this.resetLayout();

	    return _this;
	  }
	  /**
	  * ListContainer.detach override.
	  */


	  createClass(TabControl, [{
	    key: "detach",
	    value: function detach() {
	      this.header.itemDraw.removeEventListener(this._tabDrawHandler);
	      this.header.itemDrop.removeEventListener(this._tabDropHandler);
	      this.header.itemMouseDown.removeEventListener(this._tabMouseDownHandler);
	      this.header.itemClick.removeEventListener(this._tabClickHandler);
	      this.header.closeButtonClick.removeEventListener(this._tabCloseClickHandler);
	      this.header.detach();

	      _get$1(_getPrototypeOf$1(TabControl.prototype), "detach", this).call(this);
	    }
	    /**
	    * ListContainer.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      this.header.itemMouseDown.addEventListener(this._tabMouseDownHandler);
	      this.header.itemClick.addEventListener(this._tabClickHandler);
	      this.header.closeButtonClick.addEventListener(this._tabCloseClickHandler);
	      this.header.attach();
	      this.resetLayout();
	      this.header.autoSize();
	      this.selectedItem = this.getTabToSelect();

	      _get$1(_getPrototypeOf$1(TabControl.prototype), "attach", this).call(this);
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(TabControl.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-tabcontrol");
	      controls.DomUtils.setCssClass(this._element, "mfc-tabcontrol-vertical", this.orientation == Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-tabcontrol-horizontal", this.orientation != Orientation.Vertical);

	      this._element.appendChild(this.header.draw());

	      var content = document.createElement("ul");
	      controls.DomUtils.addCssClass(content, "mfc-content");

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	  }, {
	    key: "getContent",
	    value: function getContent() {
	      if (!this.Dom.content) {
	        this.Dom.content = this.getElement().querySelector("ul.mfc-content");
	      }

	      return this.Dom.content;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getTabToSelect",
	    value: function getTabToSelect(index) {
	      var _this2 = this;

	      if (index == undefined) index = this.tabs.count() - 1;
	      var tab = this.items.where(function (t) {
	        return t.enabled && _this2.tabs.indexOfItem(t) <= index;
	      }).last();
	      return tab;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getItemByHeader",
	    value: function getItemByHeader(header) {
	      return this.items.where(function (x) {
	        return x.header == header;
	      }).first();
	    }
	    /**
	    * ListContainer._addItem override.
	    * @private
	    */

	  }, {
	    key: "_addItem",
	    value: function _addItem(item, index) {
	      _get$1(_getPrototypeOf$1(TabControl.prototype), "_addItem", this).call(this, item, index);

	      this.header.items.insert(index, item.header);
	      this.selectedItem = item;
	    }
	    /**
	    * ListContainer._removeItem override.
	    * @private
	    */

	  }, {
	    key: "_removeItem",
	    value: function _removeItem(item, index) {
	      _get$1(_getPrototypeOf$1(TabControl.prototype), "_removeItem", this).call(this, item, index);

	      this.header.items.remove(item.header);
	      this.selectedItem = this.getTabToSelect(index);
	    }
	    /**
	     * ListContainer.selectItem override.
	     * @param {ListItem} item The item to select.
	     */

	  }, {
	    key: "selectItem",
	    value: function selectItem(item) {
	      this.selectedItem = item;
	    }
	    /**
	     * ListContainer.deselectItem override.
	     * @param {ListItem} item The item to deselect.
	     */

	  }, {
	    key: "deselectItem",
	    value: function deselectItem(item) {} // Properties

	    /**
	    * Gets the collection of tab pages.
	    * @type {ObservableCollection} 
	    * @summary The collection of tab pages.
	    */

	  }, {
	    key: "tabs",
	    get: function get() {
	      return this._items;
	    }
	    /**
	    * Gets or sets the index of the currently selected tab page.
	    * @type {Number} 
	    * @summary The index of the selected tab page.
	    */

	  }, {
	    key: "selectedIndex",
	    get: function get() {
	      if (this._selectedItem) return this.items.indexOfItem(this._selectedItem);
	      return -1;
	    },
	    set: function set(value) {
	      var tab = this.items.items()[value];
	      if (tab) this.selectedItem = tab;
	    }
	    /**
	    * Gets or sets the currently selected tab page.
	    * @type {TabPage} 
	    * @summary The selected tab page.
	    */

	  }, {
	    key: "selectedItem",
	    get: function get() {
	      return this._selectedItem;
	    },
	    set: function set(value) {
	      if (value) {
	        if (!value.enabled) return;

	        if (this.onSelectedItemChanging(this._selectedItem, value)) {
	          for (var i = 0, l = this.items.count(); i < l; i++) {
	            this.items._items[i].visible = false;
	          }

	          var oldItem = this._selectedItem;
	          this._selectedItem = value;
	          this._selectedItem.visible = true;
	          this.header.selectItem(this._selectedItem.header);
	          this.onSelectedItemChanged(oldItem, this._selectedItem);
	        }
	      }
	    }
	    /**
	    * Gets or sets the size of the tabStrip.
	    * @type {Unit} 
	    * @summary The height of the tabStrip in a vertical tabControl, or the width of the tabStrip in a horizontal tabControl.
	    */

	  }, {
	    key: "itemSize",
	    get: function get() {
	      return this._itemSize;
	    },
	    set: function set(value) {
	      if (this._itemSize != value) {
	        var oldValue = this._itemSize;
	        this._itemSize = value;
	        this.onPropertyChanged('tabStripSize', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the size of the tabStrip.
	    * @type {Unit} 
	    * @summary The height of the tabStrip in a vertical tabControl, or the width of the tabStrip in a horizontal tabControl.
	    */

	  }, {
	    key: "tabStripSize",
	    get: function get() {
	      return this._itemSize;
	    },
	    set: function set(value) {
	      if (this._itemSize != value) {
	        var oldValue = this._itemSize;
	        this._itemSize = value;
	        this.onPropertyChanged('tabStripSize', oldValue, value);
	      }
	    }
	    /**
	    * Gets the size of the tabs.
	    * @type {Unit} 
	    * @summary The width of the tab headers in a vertical tabControl, or the height of the tab headers in a horizontal tabControl.
	    */

	  }, {
	    key: "tabSize",
	    get: function get() {
	      return this._tabSize;
	    },
	    set: function set(value) {
	      if (this._tabSize != value) {
	        var oldValue = this._tabSize;
	        this._tabSize = value;
	        this.onPropertyChanged('tabSize', oldValue, value);
	      }
	    }
	    /**
	    * ListContainer.allowMultipleSelection override.
	    * @returns {Boolean} false - not applicable.
	    */

	  }, {
	    key: "allowMultipleSelection",
	    get: function get() {
	      return false;
	    }
	    /**
	    * ListContainer.allowMultipleSelection override.
	    */
	    ,
	    set: function set(value) {
	      this._allowMultipleSelection = false;
	    }
	    /**
	    * ListContainer.allowDrag override.
	    * @type {Boolean} 
	    * @summary false - not applicable.
	    */

	  }, {
	    key: "allowDrag",
	    get: function get() {
	      return false;
	    },
	    set: function set(value) {}
	    /**
	    * ListContainer.allowDrop override.
	    * @type {Boolean} 
	    * @summary false - not applicable.
	    */

	  }, {
	    key: "allowDrop",
	    get: function get() {
	      return false;
	    },
	    set: function set(value) {}
	    /**
	    * ListContainer.acceptDrop override.
	    * @type {ListItem} 
	    * @summary null - not applicable.
	    */

	  }, {
	    key: "acceptDrop",
	    get: function get() {
	      return null;
	    },
	    set: function set(value) {} // Handlers

	    /**
	    * ListContainer.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (this.loaded) {
	        var lp = ["orientation", "tabStripSize", "tabSize"];
	        if (lp.indexOf(name) > -1) this.resetLayout();
	      }

	      _get$1(_getPrototypeOf$1(TabControl.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "resetLayout",
	    value: function resetLayout() {
	      if (this.orientation == Orientation.Horizontal) {
	        this.header.orientation = Orientation.Vertical;
	        this.header.tabMaxSize = this.tabSize;
	        this.header.width = this.tabStripSize;
	        this.header.height = common.Unit.empty();
	      } else {
	        this.header.orientation = Orientation.Horizontal;
	        this.header.height = this.tabStripSize;
	        this.header.width = common.Unit.empty();
	        this.header.tabMaxSize = this.tabSize;
	      }
	    }
	    /**
	    * ListContainer.onItemPropertyChanged override.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      if (this.loaded) {
	        var lp = ["allowClose"];
	        if (lp.indexOf(args.propertyName) > -1) this.header.reattachItem(sender.header);
	      }

	      _get$1(_getPrototypeOf$1(TabControl.prototype), "onItemPropertyChanged", this).call(this, sender, args);
	    }
	    /**
	    * ListContainer.onItemMouseDown override.
	    * @private
	    */

	  }, {
	    key: "onItemMouseDown",
	    value: function onItemMouseDown(sender, args) {
	      var a = new ItemEventArgs(sender, args);

	      this._itemMouseDown.raiseEvent(this, a);
	    }
	    /**
	    * Handles the tabStrip itemDraw event.
	    * @private
	    */

	  }, {
	    key: "onTabDraw",
	    value: function onTabDraw(sender, args) {
	      var item = this.getItemByHeader(args.item);
	      if (!item) return; // navbutton

	      if (this.onTabHeaderDraw(item, args)) {
	        if (item.allowClose) {
	          var d = document.createElement("span");
	          controls.DomUtils.addCssClass(d, "mfc-tabbutton-close");
	          args.item.contentElement.appendChild(d);
	        }
	      }
	    }
	  }, {
	    key: "onTabDrop",
	    value: function onTabDrop(sender, args) {
	      // update order of tab pages in items after tab header drag-drop
	      var index = sender.items.indexOfItem(args.item);
	      var item = this.getItemByHeader(args.item);

	      this.items._items.splice(this.items.indexOfItem(item), 1);

	      this.items._items.splice(index, 0, item);
	    }
	    /**
	    * Handles the tabStrip itemMouseDown event.
	    * @private
	    */

	  }, {
	    key: "onTabMouseDown",
	    value: function onTabMouseDown(sender, args) {
	      if (!args.item.enabled) return;
	      var item = this.getItemByHeader(args.item);

	      if (item) {
	        if (item.enabled) {
	          if (controls.DomUtils.hasCssClass(args.rawEventArgs.target, "mfc-tabbutton-close")) this.items.remove(item);else this.selectedItem = item;
	        }
	      }
	    }
	    /**
	    * Handles the tabStrip buttonClick event.
	    * @private
	    */

	  }, {
	    key: "onTabClick",
	    value: function onTabClick(sender, args) {
	      var item = this.getItemByHeader(args.item);
	      this.onTabHeaderClick(item, args);
	    }
	  }, {
	    key: "onTabCloseClick",
	    value: function onTabCloseClick(sender, args) {
	      if (!args.item.enabled) return;
	      var item = this.getItemByHeader(args.item);

	      if (item) {
	        if (item.enabled) {
	          this.items.remove(item);
	        }
	      }
	    }
	    /**
	    * Raised when a tab header is drawn.
	    * @event tabHeaderDraw
	    * @type {EventDispatcher}
	    * @property {TabPage} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "tabHeaderDraw",
	    get: function get() {
	      return this._tabHeaderDraw;
	    }
	    /**
	    * Handles the draw event in a tab header.
	    * @private
	    */

	  }, {
	    key: "onTabHeaderDraw",
	    value: function onTabHeaderDraw(sender, args) {
	      this._tabHeaderDraw.raiseEvent(sender, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a tab header is clicked.
	    * @event tabHeaderClick
	    * @type {EventDispatcher}
	    * @property {TabPage} sender
	    * @property {ItemEventArgs} args
	    */

	  }, {
	    key: "tabHeaderClick",
	    get: function get() {
	      return this._tabHeaderClick;
	    }
	    /**
	    * Handles the click event in a tab header.
	    * @private
	    */

	  }, {
	    key: "onTabHeaderClick",
	    value: function onTabHeaderClick(sender, args) {
	      this._tabHeaderClick.raiseEvent(sender, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the selected tab is changing.
	    * @event selectedItemChanging
	    * @type {EventDispatcher}
	    * @property {TabControl} sender
	    * @property {SelectedItemChangingEventArgs} args
	    */

	  }, {
	    key: "selectedItemChanging",
	    get: function get() {
	      return this._selectedItemChanging;
	    }
	    /**
	    * Raises the selectedItemChanging event.
	    * @private
	    */

	  }, {
	    key: "onSelectedItemChanging",
	    value: function onSelectedItemChanging(oldItem, newItem) {
	      if (!this.loaded) return true;
	      var args = new SelectedItemChangingEventArgs(oldItem, newItem);

	      this._selectedItemChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the selected tab is changed.
	    * @event selectedItemChanging
	    * @type {EventDispatcher}
	    * @property {TabControl} sender
	    * @property {SelectedItemChangedEventArgs} args
	    */

	  }, {
	    key: "selectedItemChanged",
	    get: function get() {
	      return this._selectedItemChanged;
	    }
	    /**
	    * Raises the selectedItemChanged event.
	    * @private
	    */

	  }, {
	    key: "onSelectedItemChanged",
	    value: function onSelectedItemChanged(oldItem, newItem) {
	      if (!this.loaded) return true;
	      var args = new SelectedItemChangedEventArgs(oldItem, newItem);

	      this._selectedItemChanged.raiseEvent(this, args);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$5);
	      var toolstripsheet = new CSSStyleSheet();
	      toolstripsheet.replace(css_248z$7);
	      var tabstripsheet = new CSSStyleSheet();
	      tabstripsheet.replace(css_248z$6);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet, toolstripsheet, tabstripsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new TabControl(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return TabControl;
	}(ListContainer);

	var css_248z$4 = ".mfc-treeview {\r\n    display: inline-block;\r\n    position: relative;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-treeview>ul {\r\n    margin: 0;\r\n    padding: 0;\r\n    list-style-type: none;\r\n}\r\n\r\n.mfc-treeview .mfc-indent {\r\n    display: inline-block;\r\n    width: 20px;\r\n    height: 20px;\r\n}\r\n\r\n.mfc-treeview .mfc-templateditem {\r\n    display: inline-block;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode img {\r\n    pointer-events: none;\r\n    vertical-align: middle;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode .mfc-treenode-image {\r\n    width: 16px;\r\n    height: 16px;\r\n    display: inline-block;\r\n    margin-right: 4px;\r\n    background-image: url(\"icons/b_small.png\");\r\n    background-position: -80px 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode>.mfc-treenode-children {\r\n    list-style: none;\r\n    padding: 0;\r\n    display: none;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode-expanded>.mfc-treenode-header>.mfc-treenode-image {\r\n    background-position: -96px 0;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode-expanded>.mfc-treenode-children {\r\n    list-style: none;\r\n    padding: 0;\r\n    display: block;\r\n}\r\n\r\n.mfc-treeview .mfc-treenode-header {\r\n    white-space: nowrap;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n    position: relative;\r\n}\r\n\r\n.mfc-treeview .mfc-selected>.mfc-treenode-header {\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.mfc-treeview .mfc-disabled>.mfc-treenode-header {\r\n    opacity: 0.65;\r\n    cursor: not-allowed;\r\n}\r\n\r\n.mfc-treeview .mfc-dropHolder {\r\n    position: relative;\r\n}\r\n\r\n.mfc-treeview .mfc-dropHolder::after {\r\n    content: \" \";\r\n    position: absolute;\r\n    border-width: 5px;\r\n    border-style: solid;\r\n    left: 0;\r\n    top: -5px;\r\n    border-color: transparent transparent transparent #000;\r\n}";
	styleInject(css_248z$4);

	function _createSuper$h(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$h(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$h() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a tree view control.
	* @augments ListContainer
	*/

	var TreeView = /*#__PURE__*/function (_ListContainer) {
	  inherits(TreeView, _ListContainer);

	  var _super = _createSuper$h(TreeView);

	  /**
	   * Initializes a new instance of the TreeView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Object} [renderer] Optional.
	   */
	  function TreeView(element, renderer) {
	    var _this;

	    classCallCheck(this, TreeView);

	    _this = _super.call(this, element, renderer, TreeView);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(300);
	    _this._orientation = Orientation.Vertical;
	    _this._toggleMode = ToggleMode.HeaderClick;
	    _this._loadOnDemand = true;
	    _this._itemToggling = new controls.EventDispatcher();

	    _this._itemTogglingHandler = function (sender, args) {
	      _this.onItemToggling(sender, args);
	    };

	    _this._itemToggle = new controls.EventDispatcher();

	    _this._itemToggleHandler = function (sender, args) {
	      _this.onItemToggle(sender, args);
	    };

	    return _this;
	  }
	  /**
	  * Control.draw override.
	  */


	  createClass(TreeView, [{
	    key: "draw",
	    value: function draw() {
	      return this.renderer.drawList();
	    }
	  }, {
	    key: "drawList",
	    value: function drawList() {
	      _get$1(_getPrototypeOf$1(TreeView.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-treeview");
	      var content = document.createElement("ul");

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	    /**
	      * ListContainer.detachItem override.
	      * @private
	      */

	  }, {
	    key: "detachItem",
	    value: function detachItem(item) {
	      item._itemToggling.removeEventListener(this._itemTogglingHandler);

	      item._itemToggle.removeEventListener(this._itemToggleHandler);

	      _get$1(_getPrototypeOf$1(TreeView.prototype), "detachItem", this).call(this, item);
	    }
	    /**
	    * ListContainer.attachItem override.
	    * @private
	    */

	  }, {
	    key: "attachItem",
	    value: function attachItem(item) {
	      item._itemToggling.addEventListener(this._itemTogglingHandler);

	      item._itemToggle.addEventListener(this._itemToggleHandler);

	      _get$1(_getPrototypeOf$1(TreeView.prototype), "attachItem", this).call(this, item);
	    }
	    /**
	     * Selects a tree node.
	     * @param {TreeNode} node The node to select.
	     * @param {Boolean} [selectChildren] True to select all of the node's children, otherwise false.
	     */

	  }, {
	    key: "selectNode",
	    value: function selectNode(node, selectChildren) {
	      if (!node) return;
	      if (!this._allowMultipleSelection) this._selection.clear();
	      if (!this._selection.contains(node)) this._selection.add(node);

	      if (selectChildren) {
	        for (var i = 0; i < node.items.count(); i++) {
	          this.selectNode(node.items._items[i], selectChildren);
	        }
	      }
	    }
	    /**
	     * Deselects a tree node.
	     * @param {TreeNode} node The node to deselect.
	     * @param {Boolean} [deselectChildren] True to deselect all of the node's children, otherwise false.
	     */

	  }, {
	    key: "deselectNode",
	    value: function deselectNode(node, deselectChildren) {
	      if (!node) return;

	      if (this._selection.contains(node)) {
	        this._selection.remove(node);
	      }

	      if (deselectChildren) {
	        for (var i = 0; i < node.items.count(); i++) {
	          this.deselectNode(node.items._items[i], deselectChildren);
	        }
	      }
	    } // Properties

	    /**
	    * Gets or sets a value indicating whether tree nodes DOM will be created only after their parent node is expanded.
	    * @type {Boolean} 
	    * @summary true if items are loaded on demand, otherwise false.
	    */

	  }, {
	    key: "loadOnDemand",
	    get: function get() {
	      return this._loadOnDemand;
	    },
	    set: function set(value) {
	      if (this._loadOnDemand != value) {
	        this._loadOnDemand = value;
	      }
	    }
	    /**
	    * Gets the collection of items as a flat list.
	    * @type {List} 
	    * @summary The list of items.
	    */

	  }, {
	    key: "flatItems",
	    get: function get() {
	      var result = new commonCollections.List();
	      this.items.forEach(function (root) {
	        result.addRange(root.flatItems._items);
	      }.bind(this));
	      return result;
	    }
	    /**
	    * Gets the collection of loaded items as a flat list.
	    * @type {List} 
	    * @summary The list of loaded items.
	    */

	  }, {
	    key: "loadedItems",
	    get: function get() {
	      var result = this.flatItems.where(function (x) {
	        return x.loaded == true;
	      });
	      return result;
	    }
	    /**
	    * Gets or sets the TreeNode instance that can be dropped.
	    * @type {TreeNode} 
	    * @summary A TreeNode instance.
	    */

	  }, {
	    key: "acceptDrop",
	    get: function get() {
	      return this._acceptDrop;
	    },
	    set: function set(value) {
	      if (this._acceptDrop != value) {
	        this._acceptDrop = value;

	        if (value == null) {
	          if (this._dropTarget) controls.DomUtils.removeNode(this._dropTarget.holder, this._dropTarget.holder.parentNode);
	        }
	      }
	    }
	    /**
	    * Gets or sets a value indicating how nodes expand/collapse will be triggered.
	    * @type {ToggleMode} 
	    * @summary the toggle mode.
	    */

	  }, {
	    key: "toggleMode",
	    get: function get() {
	      return this._toggleMode;
	    },
	    set: function set(value) {
	      if (this._toggleMode != value) {
	        this._toggleMode = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating how to arrange child items.
	    * @type {Orientation} 
	    * @summary the orientation of the control.
	    * @remarks Only vertical orientation is currently supported by the TreeView control.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return Orientation.Vertical;
	    },
	    set: function set(value) {
	      this._orientation = Orientation.Vertical;
	    } // Serialization

	    /**
	     * Loads the tree view items from a data object.
	     * @param {Object} data The object containing the tree view data.
	     */

	  }, {
	    key: "fromObject",
	    value: function fromObject(data) {
	      this.items.clear();
	      this.fromObj(data, null, 1);
	    }
	    /**
	    * Creates tree nodes from data object.
	    * @private
	    */

	  }, {
	    key: "fromObj",
	    value: function fromObj(data, parentNode, depth) {
	      for (var key in data) {
	        var obj = data[key];
	        var node = new TreeNode();
	        node.parent = this;
	        node.fromJson(obj);
	        this.items.add(node);

	        if (obj.selected) {
	          if (!this._selection.contains(node)) this._selection.add(node);
	        }
	      }
	    }
	    /**
	     * Deserializes items from a JSON string.
	     * @param {String} json A string created by the toJson method.
	     */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (json > '') {
	        var items = JSON.parse(json);
	        this.items.clear();

	        if (items) {
	          for (var i = 0, l = items.length; i < l; i++) {
	            var item = new TreeNode();
	            item.parent = this;
	            item.fromJson(items[i], this);
	            this.items.add(item);
	          }
	        }
	      }
	    } // Drag & drop

	    /**
	     * ListContainer.getDropTargetAt override.
	     * @private
	     */

	  }, {
	    key: "getDropTargetAt",
	    value: function getDropTargetAt(point) {
	      for (var i = 0; i < this.loadedItems.count(); i++) {
	        // nodes can't change parents
	        if (this._dragTarget) {
	          if (this.loadedItems._items[i].parentNode != this._dragTarget.parentNode) continue;
	        }

	        var b = controls.DomUtils.getBounds(this.loadedItems._items[i].element.childNodes[0], this.element.childNodes[0]);
	        var r = new drawing.Rect(b.x, b.y, b.width, b.height);

	        if (r.containsPoint(point)) {
	          var h = r.clone();
	          h.height = r.height / 2; // nodes from external source can only be dropped to root level

	          if ((!this._dragTarget || this._dragTarget && this._dragTarget.level == 0) && this.loadedItems._items[i].level > 0) return {
	            element: this.loadedItems._items[i].root.element,
	            item: this.loadedItems._items[i].root,
	            position: 1
	          };
	          return {
	            element: this.loadedItems._items[i].element,
	            item: this.loadedItems._items[i],
	            position: h.containsPoint(point) ? -1 : 1
	          };
	        }
	      }

	      return null;
	    }
	  }, {
	    key: "dropAccepted",
	    value: function dropAccepted() {
	      return this.acceptDrop && this.acceptDrop instanceof TreeNode;
	    }
	    /**
	     * ListContainer.addDroppedItem override.
	     * @private
	     */

	  }, {
	    key: "addDroppedItem",
	    value: function addDroppedItem(item) {
	      if (item.parentNode) {
	        item.parentNode.addDroppedItem(item, this._dropTarget);
	      } else {
	        _get$1(_getPrototypeOf$1(TreeView.prototype), "addDroppedItem", this).call(this, item);
	      }
	    } // Event Handlers

	    /**
	     * Raised when a tree node is being expanded or collapsed.
	     * @event itemToggling
	     * @type {EventDispatcher}
	     * @property {TreeView} sender
	     * @property {InteractionEventArgs} args
	     */

	  }, {
	    key: "itemToggling",
	    get: function get() {
	      return this._itemToggling;
	    }
	    /**
	     * Raised when a tree node is expanded or collapsed.
	     * @event itemToggle
	     * @type {EventDispatcher}
	     * @property {TreeView} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemToggle",
	    get: function get() {
	      return this._itemToggle;
	    }
	    /**
	    * Handles the toggling event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemToggling",
	    value: function onItemToggling(item, args) {
	      this._itemToggling.raiseEvent(item, args);

	      return !args.cancel;
	    }
	    /**
	    * Handles the toggle event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemToggle",
	    value: function onItemToggle(item) {
	      this._itemToggle.raiseEvent(this, new ItemEventArgs(item));
	    }
	    /**
	    * Handles the items DragBehavior dragStart event.
	    * @private
	    */

	  }, {
	    key: "onItemDragStart",
	    value: function onItemDragStart(sender, args) {
	      var t = sender.control;
	      t.expanded = false;

	      _get$1(_getPrototypeOf$1(TreeView.prototype), "onItemDragStart", this).call(this, sender, args);
	    }
	    /**
	    * Handles the propertyChanged event in a child item.
	    * Triggers redraw of the item if a layout-depending property is changed.
	    * @private
	    */

	  }, {
	    key: "onItemPropertyChanged",
	    value: function onItemPropertyChanged(sender, args) {
	      if (this.loaded) {
	        var lp = ["items"];
	        if (lp.indexOf(args.propertyName) > -1) this.reattachItem(sender);
	      }

	      _get$1(_getPrototypeOf$1(TreeView.prototype), "onItemPropertyChanged", this).call(this, sender, args);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$4);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new TreeView(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return TreeView;
	}(ListContainer);

	function _createSuper$g(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$g(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$g() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class A base class for UI container controls.
	* @augments UIControl
	*/

	var Container = /*#__PURE__*/function (_UIControl) {
	  inherits(Container, _UIControl);

	  var _super = _createSuper$g(Container);

	  /**
	   * Initializes a new instance of the Container class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function Container(element, componentType) {
	    var _this;

	    classCallCheck(this, Container);

	    _this = _super.call(this, element, null, componentType);
	    _this._defaultWidth = common.Unit.percentage(100);
	    _this._defaultHeight = common.Unit.percentage(100);
	    _this._children = new commonCollections.ObservableCollection();

	    _this._children.collectionChanged.addEventListener(function (sender, args) {
	      _this.onChildrenChanged(sender, args);
	    });

	    _this._childFocusHandler = function (sender, args) {
	      _this.onChildFocus(sender, args);
	    };

	    _this.resizeHandler = function (e) {
	      return _this.onResize(e);
	    };

	    return _this;
	  }
	  /**
	  * Control.dispose override.
	  */


	  createClass(Container, [{
	    key: "dispose",
	    value: function dispose() {
	      for (var i = 0, l = this.children.count(); i < l; i++) {
	        var w = this.children.items()[i];
	        this.removeChild(w);
	      }

	      this._children = new commonCollections.ObservableCollection();

	      _get$1(_getPrototypeOf$1(Container.prototype), "dispose", this).call(this);
	    }
	    /**
	    * Returns a reference to the container's content element.
	    * @type {HTMLDivElement}
	    * @summary A reference to the container's content element.
	    */

	  }, {
	    key: "content",
	    get: function get() {
	      return this.getContent();
	    }
	  }, {
	    key: "getContent",
	    value: function getContent() {
	      if (!this.Dom.content) {
	        this.Dom.content = this.getElement().querySelector("div.mfc-content");
	      }

	      return this.Dom.content;
	    }
	  }, {
	    key: "maxIndex",
	    get: function get() {
	      //return this.zOrder.keys.max(x => x);
	      if (this.zOrder.size) return Math.max.apply(Math, toConsumableArray(this.zOrder.keys()));
	      return 0;
	    }
	    /**
	    * Control.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      for (var i = 0, l = this.children.count(); i < l; i++) {
	        var w = this.children.items()[i];
	        this.detachChild(w);
	        w.detach();
	      }

	      window.removeEventListener('resize', this.resizeHandler);

	      _get$1(_getPrototypeOf$1(Container.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      this.zOrder = new Map();
	      this.baseZIndex = this.element.style.zIndex ? +this.element.style.zIndex : 1; //	this.maxIndex = this.baseZIndex;

	      for (var i = 0, l = this.children.count(); i < l; i++) {
	        var w = this.children.items()[i]; // var zindex = this.baseZIndex + i;
	        // this.zOrder.set(zindex, w);
	        // this.maxIndex = zindex;

	        w.attach();
	        this.attachChild(w);
	      } //this.updateZOrder();


	      window.addEventListener('resize', this.resizeHandler);

	      _get$1(_getPrototypeOf$1(Container.prototype), "attach", this).call(this);
	    }
	  }, {
	    key: "detachChild",
	    value: function detachChild(window) {
	      window.focus.removeEventListener(this._childFocusHandler);
	      this.moveInZOrder(window, true);
	      this.zOrder.delete(this.maxIndex); //this.maxIndex -= 1;

	      this.updateZOrder();
	    }
	  }, {
	    key: "attachChild",
	    value: function attachChild(window) {
	      window.focus.addEventListener(this._childFocusHandler); //	this.maxIndex += 1;

	      this.zOrder.set(this.maxIndex + 1, window);
	      this.updateZOrder();
	    }
	    /**
	    * Ensures that a child window fits into content bounds.
	    * @param {WindowBase} window The child window to check.
	    */

	  }, {
	    key: "fit",
	    value: function fit(window) {
	      if (!window.visible) {
	        return;
	      }

	      if (window.windowState == WindowState.Maximized) {
	        return;
	      }

	      var isMinimized = false;
	      var winRect = window.bounds;

	      if (window.windowState == WindowState.Minimized) {
	        winRect.height = window.headerHeight;
	        winRect.width = window.minWidth;
	        isMinimized = true;
	      }

	      var hostRect = this.contentRect;

	      if (hostRect.contains(winRect)) {
	        return;
	      }

	      var newBounds = window.bounds;

	      if (newBounds.x < 0 || newBounds.x > hostRect.width) {
	        newBounds.x = hostRect.x;
	      }

	      if (newBounds.y < 0 || newBounds.y > hostRect.height) {
	        newBounds.y = hostRect.y;
	      }

	      if (hostRect.contains(newBounds)) {
	        this.moveToBounds(window, newBounds.topLeft());
	        return;
	      }

	      if (isMinimized) {
	        return;
	      }

	      if (newBounds.x + newBounds.width > hostRect.width) newBounds.width = hostRect.width - newBounds.x;
	      if (newBounds.y + newBounds.height > hostRect.height) newBounds.height = hostRect.height - newBounds.y;
	      if (!window.minWidth.isEmpty) newBounds.width = Math.max(newBounds.width, window.minWidth.value);
	      if (!window.minHeight.isEmpty) newBounds.height = Math.max(newBounds.height, window.minHeight.value);

	      if (hostRect.contains(newBounds)) {
	        this.fitInBounds(window, newBounds);
	        return;
	      }

	      if (newBounds.x + newBounds.width > hostRect.width) newBounds.x = hostRect.width - newBounds.width;
	      if (newBounds.y + newBounds.height > hostRect.height) newBounds.y = hostRect.height - newBounds.height;

	      if (hostRect.contains(newBounds)) {
	        this.moveToBounds(window, newBounds);
	        return;
	      }

	      this.fitInBounds(window, newBounds);
	    }
	    /**
	    * Resizes a child window to fit parent bounds.
	    * @param {WindowBase} window The child window.
	    * @param {Rect} bounds the new bounds.
	    * @private
	    */

	  }, {
	    key: "fitInBounds",
	    value: function fitInBounds(window, bounds) {
	      window.width = new common.Unit(bounds.width);
	      window.height = new common.Unit(bounds.height);
	      window.updateBounds();
	    }
	    /**
	    * Relocates a child window to fit parent bounds.
	    * @param {WindowBase} window The child window.
	    * @param {Point} location The new location.
	    * @private
	    */

	  }, {
	    key: "moveToBounds",
	    value: function moveToBounds(window, location) {
	      window.left = new common.Unit(location.x);
	      window.top = new common.Unit(location.y);
	      window.updateBounds();
	    }
	    /**
	    * Brings a child window to the front, effectively making it topmost and active.
	    * @param {WindowBase} window The window to bring to front.
	    */

	  }, {
	    key: "bringToFront",
	    value: function bringToFront(window, ofStack) {
	      this.moveInZOrder(window, true, ofStack);
	    }
	    /**
	    * Sends a child window to the back.
	    * @param {WindowBase} window The window to send to back.
	    */

	  }, {
	    key: "sendToBack",
	    value: function sendToBack(window, ofStack) {
	      this.moveInZOrder(window, false, ofStack);
	    }
	    /**
	    * Moves a child window up or down in the zOrder list.
	    * @param {WindowBase} window The window to move.
	    * @param {Boolean} up True to move to the end of the zOrder list (bring to front), or false otherwise.
	    * @param {Boolean} ofStack True to move only within the stack of windows with the same windowState
	    * @private
	    */

	  }, {
	    key: "moveInZOrder",
	    value: function moveInZOrder(window, up, ofStack) {
	      var cacheZIndex = +window.element.style.zIndex.toString();

	      if (!this.zOrder.has(cacheZIndex)) {
	        return;
	      }

	      if (!ofStack && up && cacheZIndex === this.maxIndex) {
	        return;
	      }

	      var zOrder = toConsumableArray(this.zOrder.values());

	      zOrder.splice(zOrder.indexOf(window), 1);

	      if (!ofStack) {
	        if (up) zOrder.push(window);else zOrder.unshift(window);
	      } else {
	        var index = this.getStackZIndex(zOrder, window.windowState, up);
	        zOrder.splice(index, 0, window);
	      }

	      this.zOrder = new Map();

	      for (var i = 0, l = zOrder.length; i < l; i++) {
	        this.zOrder.set(this.baseZIndex + i, zOrder[i]);
	      }

	      this.updateZOrder();
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getStackZIndex",
	    value: function getStackZIndex(zOrder, state, up) {
	      var arr = up ? zOrder.slice().reverse() : zOrder;
	      var l = new commonCollections.List(arr);
	      var el = l.where(function (w) {
	        return w.windowState === state;
	      }).items()[0];
	      var index = zOrder.indexOf(el);

	      if (index == -1) {
	        if (state == WindowState.Maximized) index = 0;else if (state == WindowState.Minimized || !this.keepMinimizedOnTop) index = zOrder.length;else return this.getStackZIndex(zOrder, WindowState.Minimized, false);
	        return index;
	      }

	      if (up) index++;
	      return index;
	    }
	    /**
	    * Updates the zOrder dictionary to reflect changes in the zIndex positions.
	    * @private
	    */

	  }, {
	    key: "updateZOrder",
	    value: function updateZOrder() {
	      this.zOrder.forEach(function (item, key) {
	        controls.DomUtils.removeCssClass(item.element, "mfc-active");
	        item.element.style.zIndex = key.toString();
	      });
	      if (this.activeChild) controls.DomUtils.addCssClass(this.activeChild.element, "mfc-active");
	    }
	    /**
	    * Gets the collection of child windows.
	    * @type {ObservableCollection} 
	    * @summary The collection of child windows.
	    */

	  }, {
	    key: "children",
	    get: function get() {
	      return this._children;
	    }
	    /**
	    * Gets the topmost child window.
	    * @type {WindowBase} 
	    * @summary The topmost child.
	    */

	  }, {
	    key: "activeChild",
	    get: function get() {
	      if (this.children.count() == 0) return null;
	      return this.zOrder.get(this.maxIndex);
	    }
	    /**
	    * Gets the bounds of this container's content.
	    * @type {Rect} 
	    * @summary The bounds.
	    */

	  }, {
	    key: "contentBounds",
	    get: function get() {
	      var b = controls.DomUtils.getBounds(this.getContent());
	      return new drawing.Rect(b.x, b.y, b.width, b.height);
	    }
	    /**
	    * Gets the bounding rect of this container's content.
	    * @type {Rect} 
	    * @summary The bounding rect.
	    */

	  }, {
	    key: "contentRect",
	    get: function get() {
	      var b = controls.DomUtils.getBounds(this.getContent());
	      return new drawing.Rect(0, 0, b.width, b.height);
	    }
	    /**
	    * Attaches event handlers to a new child window.
	    * @param {WindowBase} child The new child window.
	    * @private
	    */

	  }, {
	    key: "addChild",
	    value: function addChild(child) {
	      child.host = this;

	      if (this.loaded) {
	        this.content.appendChild(child.draw());
	        child.attach();
	        this.attachChild(child);
	      }
	    }
	    /**
	    * Detaches event handlers from a child window.
	    * @param {WindowBase} child The child window.
	    * @private
	    */

	  }, {
	    key: "removeChild",
	    value: function removeChild(child) {
	      delete child.host;

	      if (child.loaded) {
	        this.detachChild(child);
	        child.dispose();
	      }
	    }
	    /* Events */

	  }, {
	    key: "onChildrenChanged",
	    value: function onChildrenChanged(sender, args) {
	      if (args.action == common.NotifyCollectionChangedAction.Add) {
	        for (var i = 0, l = args.newItems.length; i < l; i++) {
	          this.addChild(args.newItems[i]);
	        }
	      } else {
	        for (var i = 0, l = args.oldItems.length; i < l; i++) {
	          this.removeChild(args.oldItems[i]);
	        }
	      }
	    }
	    /**
	    * Bring a child window to front on focus.
	    * @private
	    */

	  }, {
	    key: "onChildFocus",
	    value: function onChildFocus(sender, args) {
	      this.bringToFront(sender, true);
	    }
	    /**
	    * Refit child windows on browser window change.
	    * @private
	    */

	  }, {
	    key: "onResize",
	    value: function onResize(e) {
	      for (var i = 0, l = this.children.count(); i < l; i++) {
	        var w = this.children.items()[i];
	        this.fit(w);
	      }
	    }
	  }]);

	  return Container;
	}(UIControl);

	function _createSuper$f(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$f(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$f() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a container for Window objects.
	* @augments Container
	*/

	var WindowHost = /*#__PURE__*/function (_Container) {
	  inherits(WindowHost, _Container);

	  var _super = _createSuper$f(WindowHost);

	  /**
	   * Initializes a new instance of the WindowHost class.
	  * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function WindowHost(element) {
	    var _this;

	    classCallCheck(this, WindowHost);

	    _this = _super.call(this, element, WindowHost); // Event handlers

	    _this._windowOpeningHandler = function (sender, args) {
	      _this.onWindowOpening(sender, args);
	    };

	    _this._windowOpenHandler = function (sender, args) {
	      _this.onWindowOpen(sender, args);
	    };

	    _this._windowClosingHandler = function (sender, args) {
	      _this.onWindowClosing(sender, args);
	    };

	    _this._windowCloseHandler = function (sender, args) {
	      _this.onWindowClose(sender, args);
	    };

	    _this._windowStateChangingHandler = function (sender, args) {
	      _this.onWindowStateChanging(sender, args);
	    };

	    _this._windowStateChangedHandler = function (sender, args) {
	      _this.onWindowStateChanged(sender, args);
	    };

	    _this._windowInteractionStartHandler = function (sender, args) {
	      _this.onWindowInteractionStart(sender, args);
	    };

	    _this._windowInteractionEndHandler = function (sender, args) {
	      _this.onWindowInteractionEnd(sender, args);
	    };

	    _this._toolstripButtonClickHandler = function (sender, args) {
	      _this.onToolstripButtonClick(sender, args);
	    };

	    _this._toolstripItemDragOutHandler = function (sender, args) {
	      _this.onToolstripItemDragOut(sender, args);
	    };

	    _this._toolstripPropertyChangedHandler = function (sender, args) {
	      _this.onToolstripPropertyChanged(sender, args);
	    };

	    _this.keepMinimizedOnTop = false; // Events

	    _this._windowOpening = new controls.EventDispatcher();
	    _this._windowOpen = new controls.EventDispatcher();
	    _this._windowClosing = new controls.EventDispatcher();
	    _this._windowClose = new controls.EventDispatcher();
	    _this._windowStateChanging = new controls.EventDispatcher();
	    _this._windowStateChanged = new controls.EventDispatcher(); // Command strip

	    _this._commandStrip = new ToolStrip();
	    _this.commandStrip.cssClass = "mfc-windowhost-toolstrip";
	    _this.commandStrip.orientation = Orientation.Vertical;
	    _this.commandStrip.width = common.Unit.pixel(50);
	    _this.commandStrip.height = common.Unit.percentage(100);
	    _this.commandStrip.itemSize = common.Unit.pixel(50);
	    _this.commandStrip.collapsible = true;
	    _this.commandStrip.scrollable = false;
	    _this.commandStrip.allowDrag = false;
	    var tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -1;
	    tb.tooltip = "Show All";
	    tb.cssClass = "mfc-toolbutton-show-all";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -2;
	    tb.tooltip = "Restore All";
	    tb.cssClass = "mfc-toolbutton-restore-all";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -3;
	    tb.tooltip = "Minimize All";
	    tb.cssClass = "mfc-toolbutton-minimize-all";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -4;
	    tb.tooltip = "Close All";
	    tb.cssClass = "mfc-toolbutton-close-all";

	    _this.commandStrip.items.add(tb); // Maximized strip


	    _this._maximizedStrip = new ToolStrip();

	    _this.maximizedStrip._cssClasses.push("mfc-windowhost-toolstrip");

	    _this.maximizedStrip._cssClasses.push("mfc-maximized-toolstrip");

	    _this.maximizedStrip.height = common.Unit.pixel(30);
	    _this.maximizedStrip.width = common.Unit.percentage(100);
	    _this.maximizedStrip.scrollable = true; // Minimized strip

	    _this._minimizedStrip = new ToolStrip();

	    _this.minimizedStrip._cssClasses.push("mfc-windowhost-toolstrip");

	    _this.minimizedStrip._cssClasses.push("mfc-minimized-toolstrip");

	    _this.minimizedStrip.height = common.Unit.pixel(20);
	    _this.minimizedStrip.width = common.Unit.percentage(100);
	    _this.minimizedStrip.scrollable = true;
	    return _this;
	  }
	  /**
	    * Container.dispose override.
	    */


	  createClass(WindowHost, [{
	    key: "dispose",
	    value: function dispose() {
	      this.commandStrip.dispose();
	      this.maximizedStrip.dispose();
	      this.minimizedStrip.dispose();

	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "dispose", this).call(this);
	    }
	    /**
	    * Container.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      this.commandStrip.itemClick.removeEventListener(this._toolstripButtonClickHandler);

	      this.commandStrip._propertyChanged.removeEventListener(this._toolstripPropertyChangedHandler);

	      if (this.commandStrip.loaded) this.commandStrip.detach();
	      this.maximizedStrip.itemClick.removeEventListener(this._toolstripButtonClickHandler);
	      this.maximizedStrip.itemDragOut.removeEventListener(this._toolstripItemDragOutHandler);
	      if (this.maximizedStrip.loaded) this.maximizedStrip.detach();
	      this.minimizedStrip.itemDragOut.removeEventListener(this._toolstripItemDragOutHandler);
	      if (this.minimizedStrip.loaded) this.minimizedStrip.detach();

	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "detach", this).call(this);
	    }
	    /**
	    * Container.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "attach", this).call(this);

	      this.commandStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);

	      this.commandStrip._propertyChanged.addEventListener(this._toolstripPropertyChangedHandler);

	      this.commandStrip.attach();
	      this.maximizedStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);
	      this.maximizedStrip.itemDragOut.addEventListener(this._toolstripItemDragOutHandler);
	      this.maximizedStrip.attach();
	      this.minimizedStrip.itemDragOut.addEventListener(this._toolstripItemDragOutHandler);
	      this.minimizedStrip.attach();
	      this.resetToolStrips();
	    }
	    /**
	    * Container.detachChild override.
	    * @private
	    */

	  }, {
	    key: "detachChild",
	    value: function detachChild(window) {
	      window.windowOpening.removeEventListener(this._windowOpeningHandler);
	      window.windowOpen.removeEventListener(this._windowOpenHandler);
	      window.windowClosing.removeEventListener(this._windowClosingHandler);
	      window.windowClose.removeEventListener(this._windowCloseHandler);
	      window.stateChanging.removeEventListener(this._windowStateChangingHandler);
	      window.stateChanged.removeEventListener(this._windowStateChangedHandler);
	      window.dragStart.removeEventListener(this._windowInteractionStartHandler);
	      window.resizeStart.removeEventListener(this._windowInteractionStartHandler);
	      window.dragEnd.removeEventListener(this._windowInteractionEndHandler);
	      window.resizeEnd.removeEventListener(this._windowInteractionEndHandler);

	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "detachChild", this).call(this, window);
	    }
	    /**
	    * Container.attachChild override.
	    * @private
	    */

	  }, {
	    key: "attachChild",
	    value: function attachChild(window) {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "attachChild", this).call(this, window);

	      window.windowOpening.addEventListener(this._windowOpeningHandler);
	      window.windowOpen.addEventListener(this._windowOpenHandler);
	      window.windowClosing.addEventListener(this._windowClosingHandler);
	      window.windowClose.addEventListener(this._windowCloseHandler);
	      window.stateChanging.addEventListener(this._windowStateChangingHandler);
	      window.stateChanged.addEventListener(this._windowStateChangedHandler);
	      window.dragStart.addEventListener(this._windowInteractionStartHandler);
	      window.resizeStart.addEventListener(this._windowInteractionStartHandler);
	      window.dragEnd.addEventListener(this._windowInteractionEndHandler);
	      window.resizeEnd.addEventListener(this._windowInteractionEndHandler);
	      this.fit(window);

	      if (window.width.type == common.UnitType.Percent) {
	        window.updateBounds();
	      }
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-windowhost");
	      var w = document.createElement("div");
	      controls.DomUtils.addCssClass(w, "mfc-wrapper");
	      controls.DomUtils.addCssClass(w, "mfc-container-vertical");
	      var tw = document.createElement("div");
	      tw.className = "mfc-toolstrip-wrapper-top";
	      w.appendChild(tw);
	      tw.appendChild(this.maximizedStrip.draw());

	      this._element.appendChild(w);

	      var w1 = document.createElement("div");
	      controls.DomUtils.addCssClass(w1, "mfc-wrapper");
	      controls.DomUtils.addCssClass(w1, "mfc-container-horizontal");
	      w.appendChild(w1);
	      var tw = document.createElement("div");
	      tw.className = "mfc-toolstrip-wrapper-left";
	      controls.DomUtils.setCssClass(tw, "mfc-toolstrip-wrapper-collapsible", this._commandStrip.collapsible);
	      w1.appendChild(tw);
	      tw.appendChild(this.commandStrip.draw());
	      var c = document.createElement("div");
	      controls.DomUtils.addCssClass(c, "mfc-content");
	      w1.appendChild(c);

	      for (var i = 0, l = this.windows.count(); i < l; i++) {
	        c.appendChild(this.windows.items()[i].draw());
	      }

	      var tw = document.createElement("div");
	      tw.className = "mfc-toolstrip-wrapper-right";
	      w1.appendChild(tw);
	      var tw = document.createElement("div");
	      tw.className = "mfc-toolstrip-wrapper-bottom";
	      w.appendChild(tw);
	      tw.appendChild(this.minimizedStrip.draw());
	      return this._element;
	    } // Public methods

	    /**
	    * Closes all open child windows.
	    */

	  }, {
	    key: "closeAll",
	    value: function closeAll() {
	      for (var i = 0, l = this.windows.count(); i < l; i++) {
	        this.windows.items()[i].doClose();
	      }

	      this.resetToolStrips();
	    }
	    /**
	    * Restores all minimized and maximized child windows.
	    */

	  }, {
	    key: "restoreAll",
	    value: function restoreAll() {
	      for (var i = 0, l = this.windows.count(); i < l; i++) {
	        var window = this.windows.items()[i];
	        if (window.visible && window.windowState != WindowState.Normal) window.restore();
	      }
	    }
	    /**
	    * Opens all closed child windows.
	    */

	  }, {
	    key: "openAll",
	    value: function openAll() {
	      for (var i = 0, l = this.windows.count(); i < l; i++) {
	        var window = this.windows.items()[i];
	        if (!window.visible) window.doOpen();
	      }

	      this.resetToolStrips();
	    }
	    /**
	    * Minimizes all child windows.
	    */

	  }, {
	    key: "minimizeAll",
	    value: function minimizeAll() {
	      for (var i = 0, l = this.windows.count(); i < l; i++) {
	        this.windows.items()[i].minimize();
	      }
	    }
	    /**
	    * Shows an info dialog.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    */

	  }, {
	    key: "showInfoDialog",
	    value: function showInfoDialog(title, message, callback) {
	      Dialogs.showInfoDialog(title, message, callback, this.content, this.theme);
	    }
	    /**
	    * Shows a confirmation dialog.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * The dialog's modalResult will be passed as a parameter to the callback function.
	    */

	  }, {
	    key: "showConfirmDialog",
	    value: function showConfirmDialog(title, message, callback) {
	      Dialogs.showConfirmDialog(title, message, callback, this.content, this.theme);
	    }
	    /**
	    * Shows an input dialog.
	    * @param {String} [title] The text to display as a dialog title.
	    * @param {String} [message] The message to display as the dialog text.
	    * @param {Function} [callback] The callback function to invoke when the dialog is closed.
	    * The dialog's modalResult will be passed as the first, and the specified property value of the input control 
	    * will be passed as the second parameter to the callback function.
	    * @param {HTMLElement} [input] The input control to show in the dialog. 
	    * If the parameter is not specified, an empty HTML text input will be displayed.
	    * @param {String} [property] The name of the property of the input control, whose value will be passed as the second argument to the callback function.
	    * If the parameter is not specified, the value property will be used.
	    */

	  }, {
	    key: "showInputDialog",
	    value: function showInputDialog(title, message, callback, input, property) {
	      Dialogs.showInputDialog(title, message, callback, this.content, input, property, this.theme);
	    } // Private methods

	  }, {
	    key: "updateZOrder",
	    value: function updateZOrder() {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "updateZOrder", this).call(this);

	      if (this._commandStrip.loaded) this._commandStrip.element.parentNode.style.zIndex = this.maxIndex + 100;
	    }
	  }, {
	    key: "resetToolStrips",
	    value: function resetToolStrips() {
	      this.resetMaximizedStrip();
	      this.resetMinimizedStrip();
	    }
	  }, {
	    key: "resetMaximizedStrip",
	    value: function resetMaximizedStrip() {
	      this.maximizedStrip.items.clear();
	      var maximized = this.windows.items().filter(function (window) {
	        return window.visible && window.windowState == WindowState.Maximized;
	      });
	      maximized.forEach(function (window) {
	        var tb = new ToolStripItem(ToolStripItemType.Label, window.title);
	        tb.dataIndex = this.windows.indexOfItem(window);
	        tb.tooltip = window.title;
	        this.maximizedStrip.items.add(tb);
	      }.bind(this));
	    }
	  }, {
	    key: "resetMinimizedStrip",
	    value: function resetMinimizedStrip() {
	      this.minimizedStrip.items.clear();
	      var minimized = this.windows.items().filter(function (window) {
	        return window.visible && window.windowState == WindowState.Minimized;
	      });
	      minimized.forEach(function (window) {
	        var tb = new ToolStripItem(ToolStripItemType.Label, window.title);
	        tb.dataIndex = this.windows.indexOfItem(window);
	        tb.tooltip = window.title;
	        this.minimizedStrip.items.add(tb);
	        controls.DomUtils.setCssClass(window.element, "mfc-hidden", true);
	      }.bind(this));
	    }
	    /**
	    * Adds a div overlay during interactions to prevent interactions with non-active windows and their content in response to mouse events.
	    * @private
	    */

	  }, {
	    key: "addInteractionOverlay",
	    value: function addInteractionOverlay(zIndex) {
	      if (this.overlay) {
	        return;
	      }

	      var overlay = document.createElement("div");
	      overlay.className = 'mfc-overlay-interaction';
	      overlay.style.zIndex = zIndex;
	      this.element.appendChild(overlay);
	      this.overlay = overlay;
	    }
	    /**
	    * Removes the div overlay.
	    * @private
	    */

	  }, {
	    key: "removeInteractionOverlay",
	    value: function removeInteractionOverlay() {
	      if (this.overlay) {
	        this.element.removeChild(this.overlay);
	        delete this.overlay;
	      }
	    }
	    /**
	    * Container.addChild override.
	    * @private
	    */

	  }, {
	    key: "addChild",
	    value: function addChild(child) {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "addChild", this).call(this, child);

	      this.resetToolStrips();
	    }
	    /**
	    * Container.removeChild override.
	    * @private
	    */

	  }, {
	    key: "removeChild",
	    value: function removeChild(child) {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "removeChild", this).call(this, child);

	      this.resetToolStrips();
	    } // Properties

	    /**
	    * Gets the collection of child windows.
	    * @type {ObservableCollection} 
	    * @summary The collection of child windows.
	    */

	  }, {
	    key: "windows",
	    get: function get() {
	      return this._children;
	    }
	    /**
	    * Gets a reference to the default commands toolStrip.
	    * @type {ToolStrip}
	    * @summary A ToolStrip instance.
	    */

	  }, {
	    key: "commandStrip",
	    get: function get() {
	      return this._commandStrip;
	    }
	    /**
	    * Gets a reference to the maximized windows toolStrip.
	    * @type {ToolStrip} 
	    * @summary A ToolStrip instance.
	    */

	  }, {
	    key: "maximizedStrip",
	    get: function get() {
	      return this._maximizedStrip;
	    }
	    /**
	    * Gets a reference to the minimized windows toolStrip.
	    * @type {ToolStrip} 
	    * @summary A ToolStrip instance.
	    */

	  }, {
	    key: "minimizedStrip",
	    get: function get() {
	      return this._minimizedStrip;
	    } // Event Handlers

	    /**
	    * Handles the window focus event in a child window.
	    * @private
	    */

	  }, {
	    key: "onChildFocus",
	    value: function onChildFocus(sender, args) {
	      _get$1(_getPrototypeOf$1(WindowHost.prototype), "onChildFocus", this).call(this, sender, args);

	      this.fit(sender);
	    }
	    /**
	    * Handles the opening event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowOpening",
	    value: function onWindowOpening(sender, args) {
	      this._windowOpening.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a child window is being opened.
	    * @event windowOpening
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "windowOpening",
	    get: function get() {
	      return this._windowOpening;
	    }
	    /**
	    * Handles the open event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowOpen",
	    value: function onWindowOpen(sender, args) {
	      this._windowOpen.raiseEvent(this, args);
	    }
	    /**
	    * Raised when a child window is opened.
	    * @event windowOpen
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "windowOpen",
	    get: function get() {
	      return this._windowOpen;
	    }
	    /**
	    * Handles the closing event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowClosing",
	    value: function onWindowClosing(sender, args) {
	      this._windowClosing.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when a child window is being closed.
	    * @event windowClosing
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "windowClosing",
	    get: function get() {
	      return this._windowClosing;
	    }
	    /**
	    * Handles the close event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowClose",
	    value: function onWindowClose(sender, args) {
	      this._windowClose.raiseEvent(this, args);
	    }
	    /**
	    * Raised when a child window is closed.
	    * @event windowClose
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "windowClose",
	    get: function get() {
	      return this._windowClose;
	    }
	    /**
	    * Handles the stateChanging event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowStateChanging",
	    value: function onWindowStateChanging(sender, args) {
	      this._windowStateChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the state of a child window is being modified.
	    * @event windowStateChanging
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifyingEventArgs} args
	    */

	  }, {
	    key: "windowStateChanging",
	    get: function get() {
	      return this._windowStateChanging;
	    }
	    /**
	    * Handles the stateChange event in a child window.
	    * @private
	    */

	  }, {
	    key: "onWindowStateChanged",
	    value: function onWindowStateChanged(sender, args) {
	      this.fit(sender);

	      if (args.changes.windowState) {
	        if (args.changes.windowState.oldValue == WindowState.Minimized || args.changes.windowState.newValue == WindowState.Minimized) this.resetMinimizedStrip();
	        if (args.changes.windowState.oldValue == WindowState.Maximized || args.changes.windowState.newValue == WindowState.Maximized) this.resetMaximizedStrip();
	      }

	      this.bringToFront(sender, true);

	      this._windowStateChanged.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the state of a child window is modified.
	    * @event windowStateChanged
	    * @type {EventDispatcher}
	    * @property {WindowHost} sender
	      * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "windowStateChanged",
	    get: function get() {
	      return this._windowStateChanged;
	    }
	    /**
	    * Handles dragStart and resizeStart events of child windows.
	    * @private
	    */

	  }, {
	    key: "onWindowInteractionStart",
	    value: function onWindowInteractionStart(sender, args) {
	      var zIndex = sender.element.style.zIndex;
	      var z = +zIndex + 5000; // (5000) IE fix...

	      sender.element.style.zIndex = z + 1;
	      this.addInteractionOverlay(z);
	    }
	    /**
	    * Handles dragEnd and resizeEnd events of child windows.
	    * @private
	    */

	  }, {
	    key: "onWindowInteractionEnd",
	    value: function onWindowInteractionEnd(sender, args) {
	      var z = +sender.element.style.zIndex;
	      sender.element.style.zIndex = z - 5001;
	      this.removeInteractionOverlay();
	    }
	    /**
	    * Handles the toolstrip buttonClick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      if (args.item.dataIndex >= 0) {
	        var window = this.windows.items()[args.item.dataIndex];
	        if (window.windowState == WindowState.Maximized) this.bringToFront(window, true);
	      } else {
	        switch (args.item.dataIndex) {
	          case -1:
	            this.openAll();
	            break;

	          case -2:
	            this.restoreAll();
	            break;

	          case -3:
	            this.minimizeAll();
	            break;

	          case -4:
	            this.closeAll();
	            break;
	        }
	      }
	    }
	  }, {
	    key: "onToolstripItemDragOut",
	    value: function onToolstripItemDragOut(sender, args) {
	      var window = this.windows.items()[sender.dataIndex];
	      var cursor = controls.DomUtils.getCursorPosition(args.rawEventArgs, this.content);
	      window.left = new common.Unit(cursor.x);
	      window.top = new common.Unit(cursor.y); //	window.doOpen();

	      controls.DomUtils.setCssClass(window.element, "mfc-hidden", !window.visible);
	      window.windowState = WindowState.Normal;
	      this.resetToolStrips();
	    }
	  }, {
	    key: "onToolstripPropertyChanged",
	    value: function onToolstripPropertyChanged(sender, args) {
	      if (args.propertyName == "collapsible") {
	        controls.DomUtils.setCssClass(sender.element.parentNode, "mfc-toolstrip-wrapper-collapsible", args.newValue); //sender.element.parentNode.style.position = args.newValue ? "absolute" : "relative";
	      }

	      if (args.propertyName == "collapsed") {
	        if (sender.expanded) {
	          this.windows.items().forEach(function (window) {
	            if (window.width.type == common.UnitType.Percent) {
	              window.updateBounds();
	            }
	          });
	        } else {
	          this.windows.items().forEach(function (window) {
	            if (window.width.type == common.UnitType.Percent) {
	              window.getInnerContent().style.width = "100%";
	            }
	          });
	        }
	      }
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "theme") {
	        for (var i = 0, l = this.windows.count(); i < l; i++) {
	          this.windows.items()[i].theme = newValue;
	        }

	        if (this.loaded) {
	          controls.DomUtils.removeCssClass(this.element, oldValue);
	          controls.DomUtils.addCssClass(this.element, newValue);
	        }
	      }
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$8);
	      var toolstripsheet = new CSSStyleSheet();
	      toolstripsheet.replace(css_248z$7);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet, toolstripsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new WindowHost(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return WindowHost;
	}(Container);

	function _createSuper$e(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$e(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$e() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class A base class for calendar views.
	* @augments UIControl
	*/

	var DateTimeView = /*#__PURE__*/function (_UIControl) {
	  inherits(DateTimeView, _UIControl);

	  var _super = _createSuper$e(DateTimeView);

	  /**
	   * Initializes a new instance of the DateTimeView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {HTMLElement} [calendar] Optional.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function DateTimeView(element, calendar, componentType) {
	    var _this;

	    classCallCheck(this, DateTimeView);

	    _this = _super.call(this, element, null, componentType);
	    _this._date = new Date();
	    _this._buttonClick = new controls.EventDispatcher();
	    _this._cellClick = new controls.EventDispatcher();

	    _this._toolstripButtonClickHandler = function (sender, args) {
	      _this.onToolstripButtonClick(sender, args);
	    };

	    _this._cellClickHandler = function (e) {
	      _this.onCellClick(e);
	    };

	    _this._footerClickHandler = function (e) {
	      _this.onFooterClick(e);
	    };

	    if (calendar) _this.calendar = calendar; // Command strip

	    _this._commandStrip = new ToolStrip();
	    _this.commandStrip.width = common.Unit.percentage(100);
	    _this.commandStrip.height = common.Unit.percentage(100);
	    _this.commandStrip.allowDrag = false;
	    _this.commandStrip.allowDrop = false;
	    _this.commandStrip.scrollable = false;
	    _this.commandStrip.cssClass = "mfc-calendar-toolstrip";
	    return _this;
	  }
	  /**
	  * Control.detach override.
	  */


	  createClass(DateTimeView, [{
	    key: "detach",
	    value: function detach() {
	      var cells = this.element.querySelectorAll(".mfc-calendar-content div[data-value]");
	      [].slice.call(cells, 0).forEach(function (cell) {
	        cell.removeEventListener('click', this._cellClickHandler);
	      }, this);
	      this.commandStrip.itemClick.removeEventListener(this._toolstripButtonClickHandler);
	      this.commandStrip.detach();

	      _get$1(_getPrototypeOf$1(DateTimeView.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(DateTimeView.prototype), "attach", this).call(this);

	      this.commandStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);
	      this.commandStrip.attach();
	      this.cells = [].slice.call(this.element.querySelectorAll(".mfc-calendar-content div[data-value]"), 0);
	      this.cells.forEach(function (cell) {
	        cell.addEventListener('click', this._cellClickHandler);
	      }, this);
	      this._min = new Date(+this.cells[0].getAttribute('data-value'));
	      this._max = new Date(+this.cells[this.cells.length - 1].getAttribute('data-value'));
	      this.updateSelection();
	    }
	    /**
	    * Gets a reference to the default commands toolStrip.
	    * @type {ToolStrip} 
	    * @summary A ToolStrip instance.
	    * @private
	    */

	  }, {
	    key: "commandStrip",
	    get: function get() {
	      return this._commandStrip;
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(DateTimeView.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-calendar-view");
	      var h = this.drawHeader();

	      this._element.appendChild(h);

	      controls.DomUtils.setCssClass(h, "mfc-hidden", !this.commandStrip.visible);

	      this._element.appendChild(this.drawContent());

	      return this._element;
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawHeader",
	    value: function drawHeader() {
	      var h = document.createElement("div");
	      h.className = "mfc-calendar-header";
	      h.appendChild(this.commandStrip.draw());
	      return h;
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {}
	  }, {
	    key: "updateSelection",
	    value: function updateSelection() {
	      this.selection = null;
	      this.cells.forEach(function (cell) {
	        controls.DomUtils.removeCssClass(cell, "mfc-selected");
	      }, this);
	    }
	  }, {
	    key: "inRange",
	    value: function inRange(date) {
	      if (date.valueOf() < this._min.valueOf()) return false;
	      if (date.valueOf() > this._max.valueOf()) return false;
	      return true;
	    }
	    /**
	    * Gets or sets the host calendar of this view.
	    * @type {Calendar} 
	    * @summary The host calendar of this view.
	    * @private
	    */

	  }, {
	    key: "calendar",
	    get: function get() {
	      return this._calendar;
	    },
	    set: function set(value) {
	      this._calendar = value;
	      this._date = this.calendar.date;
	    }
	    /**
	    * Gets or sets the date represented by this view.
	    * @type {Date} 
	    * @summary A Date instance.
	    */

	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      this._date = value;

	      if (this.loaded) {
	        if (!this.inRange(value)) this.render();else this.updateSelection();
	      }
	    }
	    /**
	    * Gets or sets the locale object used to format and display localizable information in the view.
	    * @type {Object} 
	    * @summary The locale.
	    */

	  }, {
	    key: "locale",
	    get: function get() {
	      if (!this._locale) this._locale = common.Locale.default();
	      return this._locale;
	    },
	    set: function set(value) {
	      var oldValue = this._locale;
	      this._locale = value;
	      this.onPropertyChanged('locale', oldValue, value);
	    }
	    /**
	    * Gets the locale object used to format and display date and time information in the view.
	    * @type {Object} 
	    * @summary The format info object.
	    */

	  }, {
	    key: "formatInfo",
	    get: function get() {
	      if (this.calendar) return this.calendar.formatInfo;
	      return this.locale.dateSettings;
	    } // Events

	    /**
	    * Raises the cellClick event.
	    * @private
	    */

	  }, {
	    key: "raiseCellClick",
	    value: function raiseCellClick(args) {
	      this._cellClick.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	     * Raised when a date-time cell is clicked.
	     * @event cellClick
	     * @type {EventDispatcher}
	     * @property {DateTimeView} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "cellClick",
	    get: function get() {
	      return this._cellClick;
	    }
	    /**
	    * Raises the buttonClick event.
	    * @private
	    */

	  }, {
	    key: "raiseButtonClick",
	    value: function raiseButtonClick(args) {
	      this._buttonClick.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	     * Raised when a button in the command strip is clicked.
	     * @event buttonClick
	     * @type {EventDispatcher}
	     * @property {DateTimeView} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "buttonClick",
	    get: function get() {
	      return this._buttonClick;
	    }
	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {}
	  }, {
	    key: "onCellClick",
	    value: function onCellClick(e) {}
	  }, {
	    key: "onFooterClick",
	    value: function onFooterClick(e) {}
	  }, {
	    key: "onKeyDown",
	    value: function onKeyDown(e) {
	      var code = e.which || e.keyCode;

	      if (code == 40) // arr down
	        {
	          this.increment();
	          controls.DomUtils.keepInView(this.selection, this.element.querySelector("div.mfc-calendar-content"));
	          return controls.DomUtils.eventHandled(e, true);
	        }

	      if (code == 38) // arr up
	        {
	          this.decrement();
	          controls.DomUtils.keepInView(this.selection, this.element.querySelector("div.mfc-calendar-content"));
	          return controls.DomUtils.eventHandled(e, true);
	        }
	    }
	  }]);

	  return DateTimeView;
	}(UIControl);

	function _defineProperty(obj, key, value) {
	  if (key in obj) {
	    Object.defineProperty(obj, key, {
	      value: value,
	      enumerable: true,
	      configurable: true,
	      writable: true
	    });
	  } else {
	    obj[key] = value;
	  }

	  return obj;
	}

	var defineProperty$1 = _defineProperty;

	var superPropBase = superPropBase$2;

	var defineProperty = defineProperty$1;

	function set(target, property, value, receiver) {
	  if (typeof Reflect !== "undefined" && Reflect.set) {
	    set = Reflect.set;
	  } else {
	    set = function set(target, property, value, receiver) {
	      var base = superPropBase(target, property);
	      var desc;

	      if (base) {
	        desc = Object.getOwnPropertyDescriptor(base, property);

	        if (desc.set) {
	          desc.set.call(receiver, value);
	          return true;
	        } else if (!desc.writable) {
	          return false;
	        }
	      }

	      desc = Object.getOwnPropertyDescriptor(receiver, property);

	      if (desc) {
	        if (!desc.writable) {
	          return false;
	        }

	        desc.value = value;
	        Object.defineProperty(receiver, property, desc);
	      } else {
	        defineProperty(receiver, property, value);
	      }

	      return true;
	    };
	  }

	  return set(target, property, value, receiver);
	}

	function _set(target, property, value, receiver, isStrict) {
	  var s = set(target, property, value, receiver || target);

	  if (!s && isStrict) {
	    throw new Error('failed to set property');
	  }

	  return value;
	}

	var set_1 = _set;

	function _createSuper$d(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$d(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$d() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a day, represented by a grid of arbitrary time interval cells.
	* @augments DateTimeView
	*/

	var DayView = /*#__PURE__*/function (_DateTimeView) {
	  inherits(DayView, _DateTimeView);

	  var _super = _createSuper$d(DayView);

	  /**
	   * Initializes a new instance of the DayView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {HTMLElement} [calendar] Optional.
	   */
	  function DayView(element, calendar) {
	    var _this;

	    classCallCheck(this, DayView);

	    _this = _super.call(this, element, calendar, DayView);
	    _this.span = TimeUnit.Day;
	    _this._minTime = 0;
	    _this._maxTime = 86400000;
	    _this._interval = 3600000;
	    _this.columns = 3; // Command strip

	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -1;
	    tb.title = "&lsaquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.title = _this.getTitle();
	    tb.cssClass = "mfc-calendar-view-title";
	    tb.data = "title";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 1;
	    tb.title = "&rsaquo;";

	    _this.commandStrip.items.add(tb);

	    return _this;
	  }
	  /**
	  * DateTimeView.detach override.
	  */


	  createClass(DayView, [{
	    key: "detach",
	    value: function detach() {
	      _get$1(_getPrototypeOf$1(DayView.prototype), "detach", this).call(this);
	    }
	    /**
	    * DateTimeView.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(DayView.prototype), "attach", this).call(this);
	    }
	    /**
	    * DateTimeView.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      this._element = _get$1(_getPrototypeOf$1(DayView.prototype), "draw", this).call(this);
	      controls.DomUtils.addCssClass(this._element, "mfc-calendar-dayview");
	      return this._element;
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-calendar-content"; //DomUtils.addCssClass(content, "mfc-flex-wrap");

	      result = content;
	      var row = null;
	      var tempDate = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate(), 0, 0, 0, 0);
	      this._minDate = new Date(tempDate.getTime() + this._minTime);
	      this._maxDate = new Date(tempDate.getTime() + this._maxTime);
	      tempDate = new Date(this._minDate.valueOf());
	      var text = "";
	      var l = Math.ceil((this._maxDate.valueOf() - this._minDate.valueOf()) / this._interval / this.columns);

	      for (var r = 0; r < l; r++) {
	        row = document.createElement("div");

	        for (var col = 0; col < this.columns; col++) {
	          text = common.DateUtils.formatDate(tempDate, this.format, this.formatInfo); //.toLowerCase();

	          var cell = document.createElement("div");

	          if (tempDate.getDate() == this.date.getDate()) {
	            if (tempDate.valueOf() >= this._minDate.valueOf() && tempDate.valueOf() <= this._maxDate.valueOf()) {
	              cell.innerHTML = text;
	              cell.setAttribute('data-value', tempDate.valueOf());
	            }
	          }

	          row.appendChild(cell);
	          controls.DomUtils.addCssClass(cell, "mfc-calendar-cell");
	          tempDate.setTime(tempDate.getTime() + this._interval);
	        }

	        content.appendChild(row);
	      }

	      return result;
	    }
	  }, {
	    key: "getTitle",
	    value: function getTitle() {
	      return common.DateUtils.formatDate(this.date, this.formatInfo.dateFormats.longDate, this.formatInfo);
	    }
	  }, {
	    key: "updateSelection",
	    value: function updateSelection() {
	      _get$1(_getPrototypeOf$1(DayView.prototype), "updateSelection", this).call(this);

	      var date = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate(), this.date.getHours(), this.date.getMinutes(), this.date.getSeconds());
	      this.cells.forEach(function (cell) {
	        var start = new Date(+cell.getAttribute("data-value"));
	        var end = new Date(start.getTime() + this.interval);

	        if (date.valueOf() >= start.valueOf() && date.valueOf() < end.valueOf()) {
	          controls.DomUtils.addCssClass(cell, "mfc-selected"); //	cell.scrollIntoView(false); TODO

	          this.selection = cell;
	          return;
	        }
	      }, this); //  setTimeout(function () {
	      // 	DomUtils.scrollIntoView(this.selection, this.element.querySelector("div.mfc-calendar-content"));
	      // }.bind(this), 100);
	    }
	  }, {
	    key: "increment",
	    value: function increment() {
	      var date = new Date(this.date.valueOf());
	      date.setMilliseconds(this.date.getMilliseconds() + this.interval);
	      if (date.valueOf() >= this._minDate.valueOf() && date.valueOf() <= this._maxDate.valueOf()) this.date = date;
	    }
	  }, {
	    key: "decrement",
	    value: function decrement() {
	      var date = new Date(this.date.valueOf());
	      date.setMilliseconds(this.date.getMilliseconds() - this.interval);
	      if (date.valueOf() >= this._minDate.valueOf() && date.valueOf() <= this._maxDate.valueOf()) this.date = date;
	    }
	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      set_1(_getPrototypeOf$1(DayView.prototype), "date", value, this, true);

	      this.commandStrip.items.items()[1].title = this.getTitle();
	    }
	  }, {
	    key: "dateValue",
	    get: function get() {
	      var cell = this.selection;
	      if (cell) return new Date(+cell.getAttribute('data-value'));
	      return this.date;
	    }
	    /**
	    * Gets or sets the time interval of a view cell.
	    * @type {Number} 
	    * @summary The time interval in milliseconds.
	    */

	  }, {
	    key: "interval",
	    get: function get() {
	      return this._interval;
	    },
	    set: function set(value) {
	      if (this._interval != value) {
	        this._interval = value;
	      }
	    }
	    /**
	    * Gets or sets the minimum value displayed in the view.
	    * @type {Number} 
	    * @summary The minimum value in milliseconds.
	    */

	  }, {
	    key: "minTime",
	    get: function get() {
	      return this._minTime;
	    },
	    set: function set(value) {
	      if (this._minTime != value) {
	        //if (value > this._maxTime) { this._minTime = this._maxTime; }
	        //else { this._minTime = value; }
	        if (value < this._maxTime) this._minTime = value;

	        if (this.loaded) {
	          this.render();
	        }
	      }
	    }
	    /**
	    * Gets or sets the maximum value displayed in the view.
	    * @type {Number} 
	    * @summary The maximum value in milliseconds.
	    */

	  }, {
	    key: "maxTime",
	    get: function get() {
	      return this._maxTime;
	    },
	    set: function set(value) {
	      if (this._maxTime != value) {
	        //if (value < this._minTime) { this._maxTime = this._minTime; }
	        //else { this._maxTime = value; }
	        if (value > this._minTime) this._maxTime = value;

	        if (this.loaded) {
	          this.render();
	        }
	      }
	    }
	  }, {
	    key: "format",
	    get: function get() {
	      return this.formatInfo.dateFormats.shortTime;
	    } // Events

	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      if (args.item.dataIndex) {
	        var date = new Date(this.date.valueOf());

	        switch (args.item.dataIndex) {
	          case -1:
	            date.setDate(date.getDate() - 1);
	            break;

	          case 1:
	            date.setDate(date.getDate() + 1);
	            break;
	        }

	        args.date = date;
	      } else args.span = TimeUnit.Month;

	      this.raiseButtonClick(args);
	    }
	  }, {
	    key: "onCellClick",
	    value: function onCellClick(e) {
	      var args = new ItemEventArgs();
	      args.cell = true;
	      args.date = new Date(+e.target.getAttribute('data-value'));
	      this.raiseCellClick(args);
	    }
	  }]);

	  return DayView;
	}(DateTimeView);

	function _createSuper$c(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$c(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$c() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a month, represented by a grid of day cells.
	* @augments DateTimeView
	*/

	var MonthView = /*#__PURE__*/function (_DateTimeView) {
	  inherits(MonthView, _DateTimeView);

	  var _super = _createSuper$c(MonthView);

	  /**
	   * Initializes a new instance of the MonthView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {HTMLElement} [calendar] Optional.
	   */
	  function MonthView(element, calendar) {
	    var _this;

	    classCallCheck(this, MonthView);

	    _this = _super.call(this, element, calendar, MonthView);
	    _this.span = TimeUnit.Month;
	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -2;
	    tb.title = "&laquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -1;
	    tb.title = "&lsaquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.title = _this.getTitle();
	    tb.cssClass = "mfc-calendar-view-title";
	    tb.data = "title";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 1;
	    tb.title = "&rsaquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 2;
	    tb.title = "&raquo;";

	    _this.commandStrip.items.add(tb);

	    return _this;
	  }
	  /**
	  * DateTimeView.detach override.
	  */


	  createClass(MonthView, [{
	    key: "detach",
	    value: function detach() {
	      _get$1(_getPrototypeOf$1(MonthView.prototype), "detach", this).call(this);
	    }
	    /**
	    * DateTimeView.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(MonthView.prototype), "attach", this).call(this);
	    }
	    /**
	    * DateTimeView.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      return _get$1(_getPrototypeOf$1(MonthView.prototype), "draw", this).call(this);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-calendar-content";
	      result = content;
	      var today = new Date();
	      today.setHours(12, 0, 0, 0);
	      var start = this._date;
	      if (isNaN(start)) start = new Date();
	      var DAY_TICKS = 24 * 60 * 60 * 1000;
	      var firstVisibleDate = new Date(start.getTime());
	      firstVisibleDate.setDate(1);
	      firstVisibleDate.setHours(12, 0, 0, 0);

	      while (firstVisibleDate.getDay() !== +this.formatInfo.firstDayOfWeek) {
	        firstVisibleDate.setTime(firstVisibleDate.getTime() - DAY_TICKS);
	      }

	      var tempDate = new Date(firstVisibleDate.getTime());
	      tempDate.setHours(12, 0, 0, 0);
	      var tempWeekDate = new Date(tempDate.valueOf());
	      var row = document.createElement("div");

	      for (var i = +this.formatInfo.firstDayOfWeek, l = i + 7; i < l; i++) {
	        var th = document.createElement("div");
	        th.innerHTML = this.formatInfo.days.narrow[i % 7];
	        row.appendChild(th);
	        tempWeekDate.setTime(tempWeekDate.getTime() + DAY_TICKS);
	      }

	      content.appendChild(row);

	      for (var rowIndex = 0; rowIndex < 6; rowIndex++) {
	        var row = document.createElement("div");

	        for (var columnIndex = 0; columnIndex < 7; columnIndex++) {
	          var cellClass = '';

	          if (tempDate.getMonth() === start.getMonth()) {
	            if (tempDate.getFullYear() === today.getFullYear() && tempDate.getMonth() === today.getMonth() && tempDate.getDate() === today.getDate()) cellClass = 'mfc-dtp-today';
	          } else cellClass = 'mfc-inactive';

	          var cell = document.createElement("div");
	          cell.className = cellClass;
	          cell.innerHTML = tempDate.getDate();
	          cell.setAttribute('data-value', tempDate.valueOf());
	          row.appendChild(cell);
	          controls.DomUtils.addCssClass(cell, "mfc-calendar-cell");
	          tempDate.setTime(tempDate.getTime() + DAY_TICKS);
	        }

	        content.appendChild(row);
	      }

	      return result;
	    }
	  }, {
	    key: "getTitle",
	    value: function getTitle() {
	      return common.DateUtils.formatDate(this.date, this.formatInfo.dateFormats.yearMonth, this.formatInfo);
	    }
	  }, {
	    key: "updateSelection",
	    value: function updateSelection() {
	      _get$1(_getPrototypeOf$1(MonthView.prototype), "updateSelection", this).call(this);

	      var date = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate(), 12, 0, 0);
	      this.cells.forEach(function (cell) {
	        var d = new Date(+cell.getAttribute("data-value"));

	        if (date.getFullYear() === d.getFullYear() && date.getMonth() === d.getMonth() && date.getDate() === d.getDate()) {
	          controls.DomUtils.addCssClass(cell, "mfc-selected");
	          this.selection = cell;
	          return;
	        }
	      }, this);
	    }
	  }, {
	    key: "increment",
	    value: function increment() {
	      var date = new Date(this.date.valueOf());
	      date.setDate(this.date.getDate() + 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "decrement",
	    value: function decrement() {
	      var date = new Date(this.date.valueOf());
	      date.setDate(this.date.getDate() - 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      set_1(_getPrototypeOf$1(MonthView.prototype), "date", value, this, true);

	      this.commandStrip.items.items()[2].title = this.getTitle();
	    }
	  }, {
	    key: "dateValue",
	    get: function get() {
	      var cell = this.selection;

	      if (cell) {
	        var d = new Date(+cell.getAttribute('data-value'));
	        d.setHours(0);
	        return d;
	      }

	      return new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate(), 0, 0, 0);
	    } // Events

	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      if (args.item.dataIndex) {
	        var date = new Date(this.date.valueOf());

	        switch (args.item.dataIndex) {
	          case -2:
	            date.setFullYear(date.getFullYear() - 1);
	            args.year = date.getFullYear();
	            break;

	          case -1:
	            date.setMonth(date.getMonth() - 1);
	            args.month = date.getMonth();
	            break;

	          case 1:
	            date.setMonth(date.getMonth() + 1);
	            args.month = date.getMonth();
	            break;

	          case 2:
	            date.setFullYear(date.getFullYear() + 1);
	            args.year = date.getFullYear();
	            break;
	        }

	        args.span = TimeUnit.Month;
	        args.date = date;
	      } else args.span = TimeUnit.Year;

	      this.raiseButtonClick(args);
	    }
	  }, {
	    key: "onCellClick",
	    value: function onCellClick(e) {
	      var args = new ItemEventArgs();
	      args.cell = true;
	      var d = new Date(+e.target.getAttribute('data-value'));
	      d.setHours(0);
	      args.date = d;
	      args.span = TimeUnit.Day;
	      this.raiseCellClick(args);
	    }
	  }]);

	  return MonthView;
	}(DateTimeView);

	function _createSuper$b(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$b(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$b() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a year, represented by a grid of month cells.
	* @augments DateTimeView
	*/

	var YearView = /*#__PURE__*/function (_DateTimeView) {
	  inherits(YearView, _DateTimeView);

	  var _super = _createSuper$b(YearView);

	  /**
	   * Initializes a new instance of the YearView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {HTMLElement} [calendar] Optional.
	   */
	  function YearView(element, calendar) {
	    var _this;

	    classCallCheck(this, YearView);

	    _this = _super.call(this, element, calendar, YearView);
	    _this.span = TimeUnit.Year; // Command strip

	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -1;
	    tb.title = "&lsaquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.title = _this._date.getFullYear();
	    tb.cssClass = "mfc-calendar-view-title";
	    tb.data = "title";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 1;
	    tb.title = "&rsaquo;";

	    _this.commandStrip.items.add(tb);

	    return _this;
	  }
	  /**
	  * DateTimeView.detach override.
	  */


	  createClass(YearView, [{
	    key: "detach",
	    value: function detach() {
	      _get$1(_getPrototypeOf$1(YearView.prototype), "detach", this).call(this);
	    }
	    /**
	    * DateTimeView.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(YearView.prototype), "attach", this).call(this);
	    }
	    /**
	    * DateTimeView.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      return _get$1(_getPrototypeOf$1(YearView.prototype), "draw", this).call(this);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-calendar-content";
	      result = content;
	      var start = new Date(this._date.getFullYear(), 0, 1);

	      for (var rowIndex = 0; rowIndex < 3; rowIndex++) {
	        var row = document.createElement("div");

	        for (var columnIndex = 0; columnIndex < 4; columnIndex++) {
	          var cell = document.createElement("div");
	          cell.className = "mfp-yearmonth";
	          cell.innerHTML = this.formatInfo.months ? this.formatInfo.months.short[start.getMonth()] : common.DateUtils.formatDate(start, this.formatInfo.dateFormats.shortMonth, this.formatInfo);
	          cell.setAttribute('data-value', start.valueOf());
	          row.appendChild(cell);
	          controls.DomUtils.addCssClass(cell, "mfc-calendar-cell");
	          start.setMonth(start.getMonth() + 1);
	        }

	        content.appendChild(row);
	      }

	      return result;
	    }
	  }, {
	    key: "updateSelection",
	    value: function updateSelection() {
	      _get$1(_getPrototypeOf$1(YearView.prototype), "updateSelection", this).call(this);

	      var date = new Date(this.date.getFullYear(), this.date.getMonth(), 1, 0, 0, 0);
	      var cell = this.cells.find(function (cell) {
	        return cell.getAttribute("data-value") == date.valueOf();
	      });
	      if (cell) controls.DomUtils.addCssClass(cell, "mfc-selected");
	    }
	  }, {
	    key: "increment",
	    value: function increment() {
	      var date = new Date(this.date.valueOf());
	      date.setMonth(this.date.getMonth() + 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "decrement",
	    value: function decrement() {
	      var date = new Date(this.date.valueOf());
	      date.setMonth(this.date.getMonth() - 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      set_1(_getPrototypeOf$1(YearView.prototype), "date", value, this, true);

	      this.commandStrip.items.items()[1].title = this.date.getFullYear();
	    }
	  }, {
	    key: "dateValue",
	    get: function get() {
	      return new Date(this._date.getFullYear(), 0, 1);
	    } // Events

	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      if (args.item.dataIndex) {
	        var date = new Date(this.date.valueOf());

	        switch (args.item.dataIndex) {
	          case -1:
	            date.setFullYear(date.getFullYear() - 1);
	            break;

	          case 1:
	            date.setFullYear(date.getFullYear() + 1);
	            break;
	        }

	        args.date = date;
	      } else args.span = TimeUnit.Decade;

	      this.raiseButtonClick(args);
	    }
	  }, {
	    key: "onCellClick",
	    value: function onCellClick(e) {
	      var args = new ItemEventArgs();
	      args.cell = true;
	      args.date = new Date(+e.target.getAttribute('data-value'));
	      args.span = TimeUnit.Month;
	      this.raiseCellClick(args);
	    }
	  }]);

	  return YearView;
	}(DateTimeView);

	function _createSuper$a(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$a(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$a() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a decade, represented by a grid of year cells.
	* @augments DateTimeView
	*/

	var DecadeView = /*#__PURE__*/function (_DateTimeView) {
	  inherits(DecadeView, _DateTimeView);

	  var _super = _createSuper$a(DecadeView);

	  /**
	   * Initializes a new instance of the DecadeView class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {HTMLElement} [calendar] Optional.
	   */
	  function DecadeView(element, calendar) {
	    var _this;

	    classCallCheck(this, DecadeView);

	    _this = _super.call(this, element, calendar, DecadeView);
	    _this.span = TimeUnit.Decade; // Command strip

	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = -1;
	    tb.title = "&lsaquo;";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.title = _this.getTitle();
	    tb.cssClass = "mfc-calendar-view-title";
	    tb.data = "title";

	    _this.commandStrip.items.add(tb);

	    tb = new ToolStripItem(ToolStripItemType.Default);
	    tb.dataIndex = 1;
	    tb.title = "&rsaquo;";

	    _this.commandStrip.items.add(tb);

	    return _this;
	  }
	  /**
	  * DateTimeView.detach override.
	  */


	  createClass(DecadeView, [{
	    key: "detach",
	    value: function detach() {
	      _get$1(_getPrototypeOf$1(DecadeView.prototype), "detach", this).call(this);
	    }
	    /**
	    * DateTimeView.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(DecadeView.prototype), "attach", this).call(this);
	    }
	    /**
	    * DateTimeView.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      return _get$1(_getPrototypeOf$1(DecadeView.prototype), "draw", this).call(this);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawContent",
	    value: function drawContent() {
	      var result = null;
	      var content = document.createElement("div");
	      content.className = "mfc-calendar-content";
	      result = content;
	      var start = this.getDecadeStart();

	      for (var rowIndex = 0; rowIndex < 3; rowIndex++) {
	        var row = document.createElement("div");

	        for (var columnIndex = 0; columnIndex < 4; columnIndex++) {
	          var cell = document.createElement("div");
	          cell.className = "mfp-yearmonth";
	          if (rowIndex === 0 && columnIndex === 0 || rowIndex === 2 && columnIndex === 3) cell.className = 'mfc-inactive';
	          row.appendChild(cell);
	          cell.innerHTML = start.getFullYear();
	          cell.setAttribute('data-value', start.valueOf());
	          controls.DomUtils.addCssClass(cell, "mfc-calendar-cell");
	          start.setFullYear(start.getFullYear() + 1);
	        }

	        content.appendChild(row);
	      }

	      return result;
	    }
	  }, {
	    key: "getDecadeStart",
	    value: function getDecadeStart() {
	      var decadeStart = Math.floor(this._date.getFullYear() / 10) * 10;
	      return new Date(decadeStart, 0, 1);
	    }
	  }, {
	    key: "getTitle",
	    value: function getTitle() {
	      return this.getDecadeStart().getFullYear() + ' - ' + (+this.getDecadeStart().getFullYear() + 11);
	    }
	  }, {
	    key: "updateSelection",
	    value: function updateSelection() {
	      _get$1(_getPrototypeOf$1(DecadeView.prototype), "updateSelection", this).call(this);

	      var date = new Date(this.date.getFullYear(), 0, 1, 0, 0, 0);
	      var cell = this.cells.find(function (cell) {
	        return cell.getAttribute("data-value") == date.valueOf();
	      });
	      if (cell) controls.DomUtils.addCssClass(cell, "mfc-selected");
	    }
	  }, {
	    key: "increment",
	    value: function increment() {
	      var date = new Date(this.date.valueOf());
	      date.setFullYear(date.getFullYear() + 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "decrement",
	    value: function decrement() {
	      var date = new Date(this.date.valueOf());
	      date.setFullYear(date.getFullYear() - 1); //if (checks) TODO

	      this.date = date;
	    }
	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      set_1(_getPrototypeOf$1(DecadeView.prototype), "date", value, this, true);

	      this.commandStrip.items.items()[1].title = this.getTitle();
	    }
	  }, {
	    key: "dateValue",
	    get: function get() {
	      return this.getDecadeStart();
	    } // Events

	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      if (args.item.dataIndex) {
	        var date = new Date(this.date.valueOf());

	        switch (args.item.dataIndex) {
	          case -1:
	            date.setFullYear(date.getFullYear() - 10);
	            args.year = date.getFullYear();
	            break;

	          case 1:
	            date.setFullYear(date.getFullYear() + 10);
	            args.year = date.getFullYear();
	            break;
	        }

	        args.date = date;
	        this.raiseButtonClick(args);
	      }
	    }
	  }, {
	    key: "onCellClick",
	    value: function onCellClick(e) {
	      var args = new ItemEventArgs();
	      args.cell = true;
	      args.date = new Date(+e.target.getAttribute('data-value'));
	      args.span = TimeUnit.Year;
	      this.raiseCellClick(args);
	    }
	  }]);

	  return DecadeView;
	}(DateTimeView);

	var css_248z$3 = ".mfc-calendar {\r\n    display: inline-block;\r\n    position: relative;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-calendar>div {\r\n    height: 100%;\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\n\r\n/* .mfc-calendar ul {\r\n    list-style-type: none;\r\n} */\r\n\r\n.mfc-calendar .mfc-calendar-footer {\r\n    font-size: smaller;\r\n}\r\n\r\n.mfc-calendar-view {\r\n    user-select: none;\r\n    display: flex;\r\n    flex-direction: column;\r\n    /*  overflow: auto;*/\r\n}\r\n\r\n.mfc-calendar div {\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-calendar .mfc-calendar-view {\r\n    height: 100%;\r\n    display: flex;\r\n    flex-direction: column;\r\n    /*flex: 1;*/\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-header,\r\n.mfc-calendar-view .mfc-calendar-footer {\r\n    white-space: nowrap;\r\n    display: flex;\r\n    flex: 0 0 auto;\r\n    justify-content: space-around;\r\n    /* padding:5px;*/\r\n}\r\n\r\n.mfc-toolstrip.mfc-calendar-toolstrip .mfc-toolbutton-default a {\r\n    padding: 2px;\r\n    width: 14px;\r\n    text-align: center;\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-view-title {\r\n    flex: 1 1 100%;\r\n    overflow: hidden;\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-view-title a {\r\n    margin: auto;\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-content {\r\n    display: flex;\r\n    flex: 1 1 100%;\r\n    flex-direction: column;\r\n    overflow: hidden;\r\n}\r\n\r\n.mfc-calendar-view.mfc-calendar-dayview .mfc-calendar-content {\r\n    overflow: auto;\r\n}\r\n\r\n.mfc-calendar-view.mfc-calendar-dayview .mfc-calendar-content div[data-value] {\r\n    padding: 4px;\r\n    margin: 0 4px;\r\n}\r\n\r\n.mfc-calendar-view.mfc-calendar-dayview .mfc-calendar-content div[data-value]:nth-child(even) {\r\n    /* border-left: 1px solid;*/\r\n}\r\n\r\n/*.mfc-calendar-view .mfc-calendar-content.mfc-flex-wrap\r\n{\r\n    flex-direction: row;\r\n    flex-wrap: wrap;\r\n}*/\r\n.mfc-calendar-view .mfc-calendar-content>div {\r\n    display: flex;\r\n    align-items: stretch;\r\n    justify-content: space-around;\r\n    text-align: center;\r\n    flex: 1 1 100%;\r\n    position: relative;\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-content>div>div {\r\n    flex: 1 1;\r\n    align-items: center;\r\n    justify-content: center;\r\n    display: flex;\r\n    /* padding: 1px;*/\r\n    cursor: pointer;\r\n}\r\n\r\n.mfc-calendar-view .mfc-calendar-content .mfc-selected {\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    padding: 0;\r\n}";
	styleInject(css_248z$3);

	function _createSuper$9(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$9(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$9() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a month calendar.
	* @augments UIControl
	*/

	var Calendar = /*#__PURE__*/function (_UIControl) {
	  inherits(Calendar, _UIControl);

	  var _super = _createSuper$9(Calendar);

	  /**
	   * Initializes a new instance of the Calendar class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function Calendar(element) {
	    var _this;

	    classCallCheck(this, Calendar);

	    _this = _super.call(this, element, null, Calendar);
	    _this._buttonClick = new controls.EventDispatcher(); // Event handlers

	    _this._viewClickHandler = function (sender, args) {
	      _this.onViewClick(sender, args);
	    };

	    _this._toolstripButtonClickHandler = function (sender, args) {
	      _this.onToolstripButtonClick(sender, args);
	    };

	    _this._selectedDateChanging = new controls.EventDispatcher();
	    _this._selectedDateChanged = new controls.EventDispatcher();
	    _this._viewChanged = new controls.EventDispatcher();
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(200);
	    _this._date = new Date();
	    _this._span = _this._minSpan = TimeUnit.Month;
	    _this._maxSpan = TimeUnit.Decade; // Command strip

	    _this._commandStrip = new ToolStrip();
	    _this.commandStrip.width = common.Unit.percentage(100);
	    _this.commandStrip.height = common.Unit.percentage(100);
	    _this.commandStrip.allowDrag = false;
	    _this.commandStrip.allowDrop = false;
	    _this.commandStrip.scrollable = false;
	    _this.commandStrip.cssClass = "mfc-calendar-toolstrip";
	    var tb;
	    tb = new ToolStripItem(ToolStripItemType.Label);
	    tb.title = common.DateUtils.formatDate(_this.date, _this.formatInfo.dateFormats.longDate, _this.formatInfo);
	    tb.cssClass = "mfc-calendar-view-title";
	    tb.data = "today";

	    _this.commandStrip.items.add(tb);

	    _this.updateView(_this._span);

	    return _this;
	  }

	  createClass(Calendar, [{
	    key: "onViewClick",
	    value: function onViewClick(sender, args) {
	      if (args.date != undefined) {
	        var date = args.date;

	        if (args.cell && this.view.span == this.minSpan) {
	          if (this.onSelectedDateChanging(this._date, date)) {
	            var oldDate = this._date;
	            this.date = date;
	            this.onSelectedDateChanged(oldDate, this._date);
	          }
	        } else this.date = args.date;
	      }

	      if (args.span != undefined) this.span = args.span;
	    }
	  }, {
	    key: "updateView",
	    value: function updateView(span) {
	      switch (span) {
	        case TimeUnit.Day:
	          this.view = new DayView(null, this);
	          break;

	        case TimeUnit.Month:
	          this.view = new MonthView(null, this);
	          break;

	        case TimeUnit.Year:
	          this.view = new YearView(null, this);
	          break;

	        case TimeUnit.Decade:
	          this.view = new DecadeView(null, this);
	          break;
	      }

	      this.commandStrip.visible = this.span != TimeUnit.Day;
	      this.view.commandStrip.visible = this.minSpan != this.maxSpan;
	    }
	    /**
	    * Control.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this.view.loaded) this.detachView();

	      _get$1(_getPrototypeOf$1(Calendar.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(Calendar.prototype), "attach", this).call(this);

	      this.attachView();
	      this.commandStrip.itemClick.addEventListener(this._toolstripButtonClickHandler);
	      this.commandStrip.attach();
	    }
	  }, {
	    key: "detachView",
	    value: function detachView() {
	      this.view.cellClick.removeEventListener(this._viewClickHandler);
	      this.view.buttonClick.removeEventListener(this._viewClickHandler);
	      this.view.detach();
	    }
	  }, {
	    key: "attachView",
	    value: function attachView() {
	      this.view.attach();
	      this.view.cellClick.addEventListener(this._viewClickHandler);
	      this.view.buttonClick.addEventListener(this._viewClickHandler);
	      this.view.updateSelection();
	    }
	    /**
	    * Gets a reference to the default commands toolStrip.
	    * @type {ToolStrip}
	    * @summary A ToolStrip instance.
	    * @private
	    */

	  }, {
	    key: "commandStrip",
	    get: function get() {
	      return this._commandStrip;
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Calendar.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-calendar");
	      var c = document.createElement("div");
	      c.appendChild(this.view.draw());
	      var f = this.drawFooter();
	      c.appendChild(f);
	      controls.DomUtils.setCssClass(f, "mfc-hidden", !this.commandStrip.visible);

	      this._element.appendChild(c);

	      return this._element;
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "drawFooter",
	    value: function drawFooter() {
	      var f = document.createElement("div");
	      f.className = "mfc-calendar-footer";
	      f.appendChild(this.commandStrip.draw());
	      return f;
	    } // Properties

	    /**
	    * Gets or sets the date of the calendar.
	    * @type {Date} 
	    * @summary The date.
	    */

	  }, {
	    key: "date",
	    get: function get() {
	      return this._date;
	    },
	    set: function set(value) {
	      if (this._date.valueOf() != value.valueOf()) {
	        this._date = value;

	        if (this.loaded) {
	          this.view.date = value;
	        }
	      }
	    }
	    /**
	    * Gets or sets the current date-time span of the calendar.
	    * @type {TimeUnit}
	    * @summary One of the TimeUnit enumeration values.
	    * @remarks Currently supported values are TimeSpan.Day, TimeSpan.Month, TimeSpan.Year and TimeSpan.Decade.
	    */

	  }, {
	    key: "span",
	    get: function get() {
	      return this._span;
	    },
	    set: function set(value) {
	      if (value < this.minSpan || value > this.maxSpan) return;
	      this._span = value;

	      if (this.loaded) {
	        this.updateView(this._span);
	        this.render();
	      }
	    }
	    /**
	    * Gets or sets the minimum date-time span of the calendar.
	    * @type {TimeUnit}
	    * @summary One of the TimeUnit enumeration values.
	    * @remarks Currently supported values are TimeSpan.Day, TimeSpan.Month, TimeSpan.Year and TimeSpan.Decade.
	    */

	  }, {
	    key: "minSpan",
	    get: function get() {
	      return this._minSpan;
	    },
	    set: function set(value) {
	      this._minSpan = value;

	      if (this.loaded) {
	        this.render();
	      }
	    }
	    /**
	    * Gets or sets the maximum date-time span of the calendar.
	    * @type {TimeUnit}
	    * @summary One of the TimeUnit enumeration values.
	    * @remarks Currently supported values are TimeSpan.Day, TimeSpan.Month, TimeSpan.Year and TimeSpan.Decade.
	    */

	  }, {
	    key: "maxSpan",
	    get: function get() {
	      return this._maxSpan;
	    },
	    set: function set(value) {
	      this._maxSpan = value;

	      if (this.loaded) {
	        this.render();
	      }
	    }
	    /**
	    * Gets the current calendar view.
	    * @type {DateTimeView} 
	    * @summary The current view.
	    */

	  }, {
	    key: "view",
	    get: function get() {
	      return this._view;
	    }
	    /**
	    * @private
	    */
	    ,
	    set: function set(value) {
	      this.onViewChanged(this._view, value);
	      this._view = value;
	      this._view.theme = this.theme;

	      if (this.loaded) {
	        this.render();
	      }
	    }
	    /**
	    * Gets or sets the locale object used to format and display localizable information in the calendar.
	    * @type {Locale} 
	    * @summary The locale.
	    */

	  }, {
	    key: "locale",
	    get: function get() {
	      if (!this._locale) {
	        this._locale = common.Locale.default();
	      }

	      return this._locale;
	    },
	    set: function set(value) {
	      var oldValue = this._locale;
	      this._locale = value;
	      this.onPropertyChanged('locale', oldValue, value);
	    }
	    /**
	    * Gets the DateSettings object used to format and display date and time information in the calendar.
	    * @type {DateSettings} 
	    * @summary The format info object.
	    */

	  }, {
	    key: "formatInfo",
	    get: function get() {
	      return this.locale.dateSettings;
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "theme") {
	        this.view.theme = newValue;
	      }

	      if (name === "locale") {
	        this.updateView(this.span);
	        this.commandStrip.items.items()[0].title = common.DateUtils.formatDate(this.date, this.formatInfo.dateFormats.longDate, this.formatInfo);
	      }

	      _get$1(_getPrototypeOf$1(Calendar.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	    /**
	    * Handles the toolstrip buttonclick event.
	    * @private
	    */

	  }, {
	    key: "onToolstripButtonClick",
	    value: function onToolstripButtonClick(sender, args) {
	      var today = new Date();
	      today.setHours(12, 0, 0, 0);
	      this.date = today;
	      this.updateView(TimeUnit.Month);
	    }
	    /**
	    * Raised when the selected date is changing.
	    * @event selectedDateChanging
	    * @type {EventDispatcher}
	    * @property {Calendar} sender
	    * @property {ValueChangingEventArgs} args
	    */

	  }, {
	    key: "selectedDateChanging",
	    get: function get() {
	      return this._selectedDateChanging;
	    }
	    /**
	    * Raises the selectedDateChanging event.
	    * @private
	    */

	  }, {
	    key: "onSelectedDateChanging",
	    value: function onSelectedDateChanging(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangingEventArgs(oldValue, newValue);

	      this._selectedDateChanging.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	    * Raised when the selected date is changed.
	    * @event selectedDateChanged
	    * @type {EventDispatcher}
	    * @property {Calendar} sender
	    * @property {ValueChangedEventArgs} args
	    */

	  }, {
	    key: "selectedDateChanged",
	    get: function get() {
	      return this._selectedDateChanged;
	    }
	    /**
	    * Raises the selectedDateChanged event.
	    * @private
	    */

	  }, {
	    key: "onSelectedDateChanged",
	    value: function onSelectedDateChanged(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangedEventArgs(oldValue, newValue);

	      this._selectedDateChanged.raiseEvent(this, args);
	    }
	    /**
	    * Raised when the selected view is changed.
	    * @event viewChanged
	    * @type {EventDispatcher}
	    * @property {Calendar} sender
	    * @property {ControlModifiedEventArgs} args
	    */

	  }, {
	    key: "viewChanged",
	    get: function get() {
	      return this._viewChanged;
	    }
	    /**
	    * Raises the viewChanged event.
	    * @private
	    */

	  }, {
	    key: "onViewChanged",
	    value: function onViewChanged(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ControlModifiedEventArgs(this, {
	        view: {
	          oldValue: oldValue,
	          newValue: newValue
	        }
	      });

	      this._viewChanged.raiseEvent(this, args);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$3);
	      var toolstripsheet = new CSSStyleSheet();
	      toolstripsheet.replace(css_248z$7);
	      shadow.adoptedStyleSheets = [uisheet, controlsheet, toolstripsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new Calendar(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return Calendar;
	}(UIControl);

	function _createSuper$8(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$8(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$8() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents a dropdown for a Picker control.
	* @augments Tooltip
	*/

	var DropDown = /*#__PURE__*/function (_Tooltip) {
	  inherits(DropDown, _Tooltip);

	  var _super = _createSuper$8(DropDown);

	  /**
	   * Initializes a new instance of the DropDown class.
	   * @constructor
	   * @param {Picker} parent The parent Picker control.
	   */
	  function DropDown(parent) {
	    var _this;

	    classCallCheck(this, DropDown);

	    _this = _super.call(this, parent.element, null, DropDown);
	    _this.trigger = TooltipTrigger.Click;
	    _this.position = TooltipPosition.Bottom;
	    _this._drop = new controls.EventDispatcher();
	    return _this;
	  }
	  /**
	  * Control.detach override.
	  */


	  createClass(DropDown, [{
	    key: "detach",
	    value: function detach() {
	      if (this.content) {
	        if (this.content.loaded) this.content.detach();
	      }

	      this.element.removeEventListener("transitionend", this.onTransitionEnd);

	      _get$1(_getPrototypeOf$1(DropDown.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (this.content) this.content.attach();
	      this.element.addEventListener("transitionend", this.onTransitionEnd.bind(this));

	      _get$1(_getPrototypeOf$1(DropDown.prototype), "attach", this).call(this);
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(DropDown.prototype), "draw", this).call(this);

	      if (this.content) this._element.appendChild(this.content.draw());
	      controls.DomUtils.addCssClass(this._element, "mfc-dropdown");
	      return this._element;
	    } // Event Handlers

	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "theme") {
	        this.content.theme = newValue;
	      }

	      _get$1(_getPrototypeOf$1(DropDown.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onTooltipClick",
	    value: function onTooltipClick(e) {}
	    /**
	    * Handles transitionend event for collapsible toolStrip.
	    * @private
	    */

	  }, {
	    key: "onTransitionEnd",
	    value: function onTransitionEnd(e) {
	      if (e.propertyName == "opacity") {
	        this._drop.raiseEvent(this, controls.EventArgs.Empty);
	      }
	    }
	  }]);

	  return DropDown;
	}(Tooltip);

	var css_248z$2 = ".mfc-picker-wrapper {\r\n    display: inline-flex;\r\n    /*align-items: center;*/\r\n    /* position: relative; */\r\n    /*overflow: hidden;*/\r\n    white-space: nowrap;\r\n    box-sizing: border-box;\r\n    /* padding: 0 4px;*/\r\n    vertical-align: middle;\r\n}\r\n\r\n.mfc-picker-button {\r\n    position: absolute;\r\n    background-color: #fff;\r\n    cursor: pointer;\r\n    display: flex;\r\n    justify-content: center;\r\n    align-items: center;\r\n    order: 2;\r\n}\r\n\r\n.mfc-picker-wrapper .mfc-picker-button {\r\n    position: initial;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.mfc-picker-wrapper input {\r\n    flex: 1 1 auto;\r\n    order: 0;\r\n}\r\n\r\n.mfc-picker-button::after {\r\n    content: \"\\25bc\";\r\n}\r\n\r\n.mfc-picker-button-inline {\r\n    transform: scale(0.7);\r\n}\r\n\r\n.mfc-picker-button-inline.mfc-picker-button-clear {\r\n    order: 1;\r\n}\r\n\r\n.mfc-picker-button-clear::after {\r\n    content: \"\\2715\";\r\n}\r\n\r\n.mfc-picker-button-inline+.mfc-picker-button-clear.mfc-picker-button-inline {\r\n    transform: scale(0.7) translate(30%)\r\n}\r\n\r\n.mfc-picker-wrapper .mfc-picker-button-inline+.mfc-picker-button-clear.mfc-picker-button-inline {\r\n    transform: scale(0.7) translate(30%) translate(-150%, 0)\r\n}\r\n\r\n.mfc-dropdown {\r\n    padding: 0;\r\n    margin: 0;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-dropdown.mfc-tooltip {\r\n    border-radius: 0 !important;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    max-width: none;\r\n}\r\n\r\n.mfc-dropdown.mfc-tooltip::before,\r\n.mfc-dropdown.mfc-tooltip::after {\r\n    border: none;\r\n}\r\n\r\n.mfc-dropdown.mfc-tooltip.mfc-hidden {\r\n    transform: translateY(-2em);\r\n    transition: all 0s, visibility 0s linear 0.3s;\r\n}\r\n\r\n.mfc-dropdown.mfc-tooltip:not(.mfc-hidden) {\r\n    transform: translateY(0%);\r\n    transition: all 0.3s ease-in-out 0s;\r\n}\r\n\r\n.mfc-dropdown .mfc-calendar,\r\n.mfc-dropdown .mfc-checklistbox {\r\n    display: block !important;\r\n    border-radius: 0 !important;\r\n    border: none !important;\r\n}\r\n\r\n.mfc-picker.mfc-imagepicker {\r\n    /*display: inline-block;\r\n    position: relative; */\r\n    /*  display: flex;*/\r\n    flex: 1 1 auto;\r\n    order: 0;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fdfdfd;\r\n    background-position: center center;\r\n    background-size: contain;\r\n    background-repeat: no-repeat;\r\n    background-color: #fff;\r\n}\r\n\r\n.mfc-dropdown .mfc-inline-image {\r\n    background-position: center center;\r\n    background-size: contain;\r\n    background-repeat: no-repeat;\r\n    height: 100%;\r\n    transform: scale(0.8);\r\n}\r\n\r\n.mfc-picker.mfc-checklistpicker {\r\n    flex: 1 1 auto;\r\n    overflow: hidden;\r\n    order: 0;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n}\r\n\r\n.mfc-picker.mfc-checklistpicker>span {\r\n    display: inline-block;\r\n    margin: 2px;\r\n    padding: 2px;\r\n    border-radius: 2px;\r\n    font-size: smaller;\r\n}\r\n\r\n.mfc-dropdown .mfc-listview {\r\n    display: block !important;\r\n    border-radius: 0 !important;\r\n    border: none !important;\r\n}\r\n\r\n.mfc-dropdown .mfc-listview .mfc-listview-item,\r\n.mfc-dropdown .mfc-listview .mfc-listview-item.mfc-selected {\r\n    background-color: #fff !important;\r\n}\r\n\r\n.mfc-dropdown .mfc-listview .mfc-listview-item.mfc-active,\r\n.mfc-dropdown .mfc-listview .mfc-listview-item.mfc-active.mfc-selected {\r\n    border: none !important;\r\n    background-color: rgba(125, 125, 125, 0.3) !important\r\n}\r\n\r\n/*.mfc-dropdown .mfc-listview .mfc-listview-item.mfc-selected\r\n{\r\n    background-color: #fff !important;\r\n    background-color:rgba(255,255,255,0.1) !important\r\n}*/";
	styleInject(css_248z$2);

	function _createSuper$7(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$7(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$7() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class A base class for picker controls.
	* @augments UIControl
	*/

	var Picker = /*#__PURE__*/function (_UIControl) {
	  inherits(Picker, _UIControl);

	  var _super = _createSuper$7(Picker);

	  /**
	   * Initializes a new instance of the Picker class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {String} [tagName] The tag name of the element.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function Picker(element, tagName, componentType) {
	    var _this;

	    classCallCheck(this, Picker);

	    _this = _super.call(this, element, tagName, componentType);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(35);
	    _this._dropdownWidth = common.Unit.empty();
	    _this._dropdownHeight = common.Unit.pixel(200);
	    _this._valueChanging = new controls.EventDispatcher();
	    _this._valueChanged = new controls.EventDispatcher();
	    _this._stateChanged = new controls.EventDispatcher();
	    _this._dropDownShow = new controls.EventDispatcher();
	    _this._dropDownClose = new controls.EventDispatcher();

	    _this._focusHandler = function (e) {
	      return _this.onFocus(e);
	    };

	    _this._blurHandler = function (e) {
	      return _this.onBlur(e);
	    };

	    _this._clickHandler = function (e) {
	      return _this.onClick(e);
	    };

	    _this._buttonMouseDownHandler = function (e) {
	      return _this.onButtonMouseDown(e);
	    };

	    _this._clearButtonClickHandler = function (e) {
	      return _this.onClearButtonClick(e);
	    };

	    _this._dropShowHandler = function (e) {
	      return _this.onDropDownShow(e);
	    };

	    _this._dropCloseHandler = function (e) {
	      return _this.onDropDownClose(e);
	    };

	    _this._closeDropdownHandler = function (e) {
	      //	if (this.element && DomUtils.isChildOf(e.target, this.element.parentNode)) return;
	      if (_this.dropdown.element && controls.DomUtils.isChildOf(e.target, _this.dropdown.element)) return;

	      _this.dropdown.hide();
	    };

	    _this.mouseWheelHandler = function (e) {
	      return _this.onMouseWheel(e);
	    };

	    _this.dropdown = new DropDown(assertThisInitialized$1(_this));
	    _this._dropdownOffset = new drawing.Point(0, 0);
	    _this._allowEmptyInput = true;
	    _this._buttonStyle = PickerButtonStyle.Block;
	    _this._clearButtonStyle = PickerButtonStyle.Inline;
	    _this._state = ValidationState.Valid;
	    _this._invalidString = "invalid";
	    _this._createWrapper = true;
	    return _this;
	  }
	  /**
	    * Control.dispose override.
	    */


	  createClass(Picker, [{
	    key: "dispose",
	    value: function dispose() {
	      controls.DomUtils.removeNode(this.button, this.element.parentNode);
	      controls.DomUtils.removeNode(this.clearButton, this.element.parentNode);

	      _get$1(_getPrototypeOf$1(Picker.prototype), "dispose", this).call(this);

	      this.dropdown.dispose();
	    }
	    /**
	    * Control.detach override.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      if (this._wrapper) {
	        this._wrapper.parentNode.replaceChild(this.element, this._wrapper);

	        this._wrapper = null;
	      }

	      if (this.scrollable) this.scroll.removeEventListener('wheel', this.mouseWheelHandler);
	      this.dropdown.tooltipShow.removeEventListener(this._dropShowHandler);
	      this.dropdown.tooltipHide.removeEventListener(this._dropCloseHandler);
	      this.dropdown.detach();
	      this.element.removeEventListener('focus', this._focusHandler);
	      this.element.removeEventListener('click', this._clickHandler); //	this.element.removeEventListener('keydown', this._keyDownHandler);

	      _get$1(_getPrototypeOf$1(Picker.prototype), "detach", this).call(this);
	    }
	    /**
	    * Control.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(Picker.prototype), "attach", this).call(this);

	      this.element.addEventListener('focus', this._focusHandler);
	      this.element.addEventListener('click', this._clickHandler); //	this.element.addEventListener('keydown', this._keyDownHandler);

	      var c = controls.DomUtils.getBounds(this.element, this.element.parentNode);

	      if (this._createWrapper && (this.buttonStyle != PickerButtonStyle.None || this.clearButtonStyle != PickerButtonStyle.None)) {
	        this._wrapper = document.createElement("div");
	        this._wrapper.innerHTML = this.element.innerHTML;
	        this._wrapper.style.cssText = this.element.style.cssText;
	        this.element.style.cssText = "";
	        controls.DomUtils.addCssClass(this._wrapper, "mfc-picker-wrapper");
	        this._element = this.element.parentNode.replaceChild(this._wrapper, this.element);

	        this._wrapper.appendChild(this._element);

	        c = controls.DomUtils.getBounds(this._wrapper, this._wrapper.parentNode);
	      }

	      var w = this.calcWidth();
	      var bounds = new drawing.Rect(c.x + c.width, c.y, c.height, c.height);

	      if (this.buttonStyle != PickerButtonStyle.None) {
	        this.element.parentNode.appendChild(this.button);
	        controls.DomUtils.setBounds(this.button, bounds);

	        if (this.buttonStyle == PickerButtonStyle.Inline) {
	          bounds.x -= c.height;
	          this.button.style.marginLeft = -bounds.height + "px";
	        }

	        this.dropdown.target = this.button;
	        this.dropdown.trigger = TooltipTrigger.Click;
	        this.button.addEventListener('mousedown', this._buttonMouseDownHandler);
	      } else {
	        this.dropdown.target = this.element;
	        this.dropdown.trigger = TooltipTrigger.None;

	        if (this.element.tagName == "DIV") {
	          this.dropdown.trigger = TooltipTrigger.Click;
	        }
	      }

	      if (this.clearButtonStyle != PickerButtonStyle.None) {
	        bounds.x -= c.height;
	        if (this.clearButtonStyle == PickerButtonStyle.Block) bounds.x -= c.width;
	        this.element.parentNode.appendChild(this.clearButton);
	        controls.DomUtils.setBounds(this.clearButton, bounds);

	        if (this._createWrapper && this.clearButtonStyle == PickerButtonStyle.Inline) {
	          this.clearButton.style.marginLeft = -bounds.width + "px";
	        }

	        this.clearButton.addEventListener('click', this._clearButtonClickHandler);
	      }

	      controls.DomUtils.setCssClass(this.clearButton, "mfc-hidden", this.clearButtonStyle == PickerButtonStyle.None || this.value == null);
	      var offset = this.calcOffset();
	      this.dropdown.offset = new drawing.Point(this.dropdownOffset.x + offset.x, this.dropdownOffset.y + offset.y);
	      this.dropdown.attach();
	      this.dropdown.tooltipShow.addEventListener(this._dropShowHandler);
	      this.dropdown.tooltipHide.addEventListener(this._dropCloseHandler);
	      this.dropdown.width = common.Unit.pixel(w);
	      this.dropdown.height = this.dropdownHeight;
	      if (this.scrollable) this.scroll.addEventListener('wheel', this.mouseWheelHandler);
	      this.updateValue();
	    }
	    /**
	    * Opens the picker.
	    */

	  }, {
	    key: "open",
	    value: function open() {
	      if (!this.dropdown.visible) this.dropdown.show();
	    }
	    /**
	    * Closes an open picker.
	    */

	  }, {
	    key: "close",
	    value: function close() {
	      if (this.dropdown.visible) this.dropdown.hide();
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Picker.prototype), "draw", this).call(this);

	      if (this._element.tagName == "INPUT") {
	        this._element.value = "";

	        this._element.setAttribute("autocomplete", "off");
	      } else if (this._element.tagName == "DIV") {
	        this._element.tabIndex = 0;
	      }

	      controls.DomUtils.addCssClass(this._element, "mfc-picker");
	      var b = document.createElement("div");
	      controls.DomUtils.addCssClass(b, "mfc-picker-button");
	      controls.DomUtils.setCssClass(b, "mfc-picker-button-inline", this.buttonStyle == PickerButtonStyle.Inline);
	      controls.DomUtils.addCssClass(b, this.theme);
	      this.button = b;
	      b = document.createElement("div");
	      controls.DomUtils.addCssClass(b, "mfc-picker-button");
	      controls.DomUtils.addCssClass(b, "mfc-picker-button-clear");
	      controls.DomUtils.setCssClass(b, "mfc-picker-button-inline", this.clearButtonStyle == PickerButtonStyle.Inline);
	      controls.DomUtils.addCssClass(b, this.theme);
	      this.clearButton = b;
	      document.body.appendChild(this.dropdown.draw());
	      return this._element;
	    }
	  }, {
	    key: "calcWidth",
	    value: function calcWidth() {
	      if (!this._dropdownWidth.isEmpty && this._dropdownWidth.type == common.UnitType.Pixel) return this._dropdownWidth.value;
	      var c = controls.DomUtils.getBounds(this.element, this.element.parentNode);
	      if (this._dropdownWidth.isEmpty) return Math.max(c.width, 200);
	      return c.width * this._dropdownWidth.value / 100;
	    }
	  }, {
	    key: "calcOffset",
	    value: function calcOffset() {
	      var c = controls.DomUtils.getBounds(this.element, this.element.parentNode);
	      var offset = new drawing.Point(0, -10);

	      switch (this.buttonStyle) {
	        case PickerButtonStyle.Block:
	          {
	            offset.x = -(c.width / 2);
	            break;
	          }

	        case PickerButtonStyle.Inline:
	          offset.x = -(c.width / 2) + c.height / 2;
	      }

	      return offset;
	    }
	    /**
	    * Validates the value.
	    * @private
	    */

	  }, {
	    key: "validateValue",
	    value: function validateValue(value) {
	      if (value == null && this._allowEmptyInput) {
	        return true;
	      }

	      if (value == null && !this._allowEmptyInput) {
	        return false;
	      }

	      return true;
	    }
	  }, {
	    key: "validateMinMax",
	    value: function validateMinMax(value) {
	      return true;
	    }
	    /**
	    * Updates the display value.
	    * @private
	    */

	  }, {
	    key: "updateValue",
	    value: function updateValue() {
	      //if (this._value == null) { return; }
	      this.element.value = this.displayValue;
	    }
	    /**
	    * Set value from textbox input.
	    * @private
	    */

	  }, {
	    key: "updateValueFromInput",
	    value: function updateValueFromInput(value) {
	      this.value = value;
	    }
	    /**
	    * Validates keyboard input.
	    */

	  }, {
	    key: "validateInput",
	    value: function validateInput(e) {
	      return true;
	    }
	  }, {
	    key: "checkEqual",
	    value: function checkEqual(value1, value2) {
	      return value1 == value2;
	    } // Properties

	    /**
	    * Gets or sets the value of this control.
	    * @type {Object} 
	    * @summary The value.
	    */

	  }, {
	    key: "value",
	    get: function get() {
	      return this._value;
	    },
	    set: function set(value) {
	      if (!this.checkEqual(this._value, value)) {
	        if (!this.onValueChanging(this._value, value)) return;
	        var _state = ValidationState.Valid;

	        if (!this.validateValue(value)) {
	          _state = ValidationState.Invalid;
	        } else if (!this.validateMinMax(value)) {
	          _state = ValidationState.Invalid;
	        } // else {
	        // 	//	this.invalidString = '';
	        // 	_state = ValidationState.Valid;
	        // }


	        var oldValue = this._value;
	        this._value = value;
	        this.state = _state;

	        if (this.loaded) {
	          this.updateValue();
	          this.onValueChanged(oldValue, value);
	        }
	      }
	    }
	    /**
	    * Gets the picker value as a string.
	    * @type {String} 
	    * @summary The string value.
	    */

	  }, {
	    key: "displayValue",
	    get: function get() {
	      if (this.state == ValidationState.Invalid) return this.invalidString;
	      if (this._value == null) return '';
	      return this._value.toString();
	    }
	    /**
	    * Gets or sets the validation state of this control.
	    * @type {ValidationState} 
	    * @summary One of the ValidationState enumeration values.
	    */

	  }, {
	    key: "state",
	    get: function get() {
	      return this._state;
	    },
	    set: function set(value) {
	      if (this._state != value) {
	        var oldValue = this._state;
	        this._state = value;
	        this.onPropertyChanged('state', oldValue, value);
	        this.onStateChanged(oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating the display mode of the dropdown button.
	    * @type {PickerButtonStyle} 
	    * @summary One of the PickerButtonStyle enumeration values.
	    */

	  }, {
	    key: "buttonStyle",
	    get: function get() {
	      return this._buttonStyle;
	    },
	    set: function set(value) {
	      var oldValue = this._buttonStyle;
	      this._buttonStyle = value;
	      this.onPropertyChanged('buttonStyle', oldValue, value);
	    }
	    /**
	    * Gets or sets a value indicating the display mode of the clear button.
	    * @type {PickerButtonStyle} 
	    * @summary One of the PickerButtonStyle enumeration values.
	    */

	  }, {
	    key: "clearButtonStyle",
	    get: function get() {
	      return this._clearButtonStyle;
	    },
	    set: function set(value) {
	      var oldValue = this._clearButtonStyle;
	      this._clearButtonStyle = value;
	      this.onPropertyChanged('clearButtonStyle', oldValue, value);
	    }
	    /**
	    * Gets or sets a value indicating whether empty input will be considered valid.
	    * @type {Boolean}
	    * @summary true if empty input will be considered valid, otherwise false.
	    */

	  }, {
	    key: "allowEmptyInput",
	    get: function get() {
	      return this._allowEmptyInput;
	    },
	    set: function set(value) {
	      this._allowEmptyInput = value;
	    }
	    /**
	    * Gets or sets the string to display in the control when the value is invalid.
	    * @type {String} 
	    * @summary The display string.
	    */

	  }, {
	    key: "invalidString",
	    get: function get() {
	      return this._invalidString;
	    },
	    set: function set(value) {
	      var oldValue = this._invalidString;
	      this._invalidString = value;
	      this.onPropertyChanged('invalidString', oldValue, value);
	    }
	    /**
	    * Gets or sets the offset of the dropdown.
	    * @type {Point} 
	    * @summary A Point instance representing the horizontal and vertical offset.
	    */

	  }, {
	    key: "dropdownOffset",
	    get: function get() {
	      return this._dropdownOffset;
	    },
	    set: function set(value) {
	      this._dropdownOffset = value;
	    }
	    /**
	    * Gets or sets  the width of the dropdown.
	    * @type {Unit} 
	    * @summary The width.
	    */

	  }, {
	    key: "dropdownWidth",
	    get: function get() {
	      return this._dropdownWidth;
	    },
	    set: function set(value) {
	      this._dropdownWidth = value;
	    }
	    /**
	    * Gets or sets the height of the dropdown.
	    * @type {Unit} 
	    * @summary The height.
	    */

	  }, {
	    key: "dropdownHeight",
	    get: function get() {
	      return this._dropdownHeight;
	    },
	    set: function set(value) {
	      this._dropdownHeight = value;
	    }
	    /**
	    * Gets or sets a value indicating whether a wrapper div element should be created for the control.
	    * @type {Boolean} 
	    * @summary true to create the wrapper, otherwise false.
	    * @remarks Default value is true. Set to false, if you wish to provide the wrapper yourself,
	    * (e.g.) when the control is used as an inplace editor.
	    */

	  }, {
	    key: "createWrapper",
	    get: function get() {
	      return this._createWrapper;
	    },
	    set: function set(value) {
	      this._createWrapper = value;
	    }
	  }, {
	    key: "closeOnChange",
	    get: function get() {
	      return !this.multiple;
	    }
	    /**
	      * Raised when the control value is changing.
	      * @event valueChanging
	      * @type {EventDispatcher}
	      * @property {Picker} sender
	      * @property {ValueChangingEventArgs} args
	      */

	  }, {
	    key: "valueChanging",
	    get: function get() {
	      return this._valueChanging;
	    }
	    /**
	    * Raises the valueChanging event.
	    * @private
	    */

	  }, {
	    key: "onValueChanging",
	    value: function onValueChanging(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangingEventArgs(oldValue, newValue);
	      this.valueChanging.raiseEvent(this, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when the control value is changed.
	    * @event valueChanged
	    * @type {EventDispatcher}
	    * @property {Picker} sender
	    * @property {ValueChangedEventArgs} args
	    */

	  }, {
	    key: "valueChanged",
	    get: function get() {
	      return this._valueChanged;
	    }
	    /**
	    * Raises the valueChanged event.
	    * @private
	    */

	  }, {
	    key: "onValueChanged",
	    value: function onValueChanged(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangedEventArgs(oldValue, newValue);

	      this._valueChanged.raiseEvent(this, args);

	      if (this.dropdown.visible && this.closeOnChange) {
	        this.dropdown.hide();
	        this.element.focus();
	      }

	      controls.DomUtils.setCssClass(this.clearButton, "mfc-hidden", this.clearButtonStyle == PickerButtonStyle.None || this.value == null);
	    }
	    /**
	      * Raised when the control validation state is changed.
	      * @event stateChanged
	      * @type {EventDispatcher}
	      * @property {Picker} sender
	      * @property {ValueChangedEventArgs} args
	      */

	  }, {
	    key: "stateChanged",
	    get: function get() {
	      return this._stateChanged;
	    }
	    /**
	    * Raises the stateChanged event.
	    * @private
	    */

	  }, {
	    key: "onStateChanged",
	    value: function onStateChanged(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangedEventArgs(oldValue, newValue);

	      this._stateChanged.raiseEvent(this, args);
	    }
	    /**
	     * Raised when the dropdown is shown.
	     * @event dropDownShow
	     * @type {EventDispatcher}
	     * @property {Picker} sender
	     * @property {EventArgs} args
	     */

	  }, {
	    key: "dropDownShow",
	    get: function get() {
	      return this._dropDownShow;
	    }
	    /**
	    * Raises the dropDownShow event.
	    * @private
	    */

	  }, {
	    key: "onDropDownShow",
	    value: function onDropDownShow(oldValue, newValue) {
	      if (!this.loaded) return true;
	      window.addEventListener("mousedown", this._closeDropdownHandler);
	      this.dropdown.element.style.zIndex = controls.DomUtils.getMaxZIndex() + 1;
	      this.dropdown.element.tabIndex = 0;
	      this.dropdown.element.focus();

	      this._dropDownShow.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	    * Raised when the dropdown is closed.
	    * @event dropDownClose
	    * @type {EventDispatcher}
	    * @property {Picker} sender
	    * @property {EventArgs} args
	    */

	  }, {
	    key: "dropDownClose",
	    get: function get() {
	      return this._dropDownClose;
	    }
	    /**
	    * Raises the dropDownClose event.
	    * @private
	    */

	  }, {
	    key: "onDropDownClose",
	    value: function onDropDownClose(oldValue, newValue) {
	      if (!this.loaded) return true;
	      window.removeEventListener("mousedown", this._closeDropdownHandler);

	      this._dropDownClose.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "theme") {
	        this.dropdown.theme = newValue;

	        if (this.loaded) {
	          controls.DomUtils.removeCssClass(this.button, oldValue);
	          controls.DomUtils.addCssClass(this.button, newValue);
	          controls.DomUtils.removeCssClass(this.clearButton, oldValue);
	          controls.DomUtils.addCssClass(this.clearButton, newValue);
	        }
	      }

	      if (name === "state") {
	        controls.DomUtils.setCssClass(this.element, "mfc-invalid", newValue == ValidationState.Invalid);
	      }

	      if (name === "buttonStyle" || name === "clearButtonStyle") {
	        if (this.loaded) this.render();
	      }

	      _get$1(_getPrototypeOf$1(Picker.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onClick",
	    value: function onClick(e) {//this.element.removeEventListener('blur', this._blurHandler);
	    }
	  }, {
	    key: "onFocus",
	    value: function onFocus(e) {
	      this.element.value = this.displayValue;
	      this.element.addEventListener('blur', this._blurHandler);
	    }
	  }, {
	    key: "onBlur",
	    value: function onBlur(e) {
	      this.updateValueFromInput(this.element.value);
	      this.element.removeEventListener('blur', this._blurHandler);
	    }
	  }, {
	    key: "onKeyDown",
	    value: function onKeyDown(e) {
	      if (!this._enabled) return; //if (this.dropdown.visible) this.dropdown.hide();

	      var code = e.which || e.keyCode;

	      if (e.ctrlKey) {
	        if (code == 40 && !this.dropdown.visible) this.dropdown.show();else if (code == 38 && this.dropdown.visible) this.dropdown.hide();
	        return controls.DomUtils.eventHandled(e, true);
	      }

	      var result = this.validateInput(e);

	      if (result === false) {
	        return controls.DomUtils.eventHandled(e, true);
	      }

	      return true;
	    }
	  }, {
	    key: "onClearButtonClick",
	    value: function onClearButtonClick(e) {
	      if (!this._enabled) return;
	      this.element.removeEventListener('blur', this._blurHandler);
	      this.value = null;
	    }
	  }, {
	    key: "onButtonMouseDown",
	    value: function onButtonMouseDown() {
	      this.element.removeEventListener('blur', this._blurHandler);
	    }
	  }, {
	    key: "scroll",
	    get: function get() {
	      return this.dropdown.content.element;
	    }
	  }, {
	    key: "scrollIncrement",
	    get: function get() {
	      return this.dropdown.content.itemSize.value;
	    }
	  }, {
	    key: "onMouseWheel",
	    value: function onMouseWheel(e) {
	      if (!this.enabled || !this.loaded) return;
	      var currentPoint = controls.DomUtils.getCursorPosition(e);
	      var bounds = this.dropdown.bounds;

	      if (bounds.containsPoint(currentPoint)) {
	        var timeNow = new Date().getTime();
	        e.preventDefault();
	        var delta = parseInt(e.wheelDelta || -e.detail);

	        if (timeNow - this.timeStamp < 100) {
	          this.timeStamp = timeNow;
	          return;
	        } else {
	          this.timeStamp = timeNow;
	          var scrollDelta = this.scrollIncrement * (delta > 0 ? -1 : 1);
	          this.scroll.scrollTop += scrollDelta;
	        }
	      }
	    }
	    /**
	      * Closes all open pickers.
	      */

	  }], [{
	    key: "closePickers",
	    value: function closePickers() {
	      if (controls.Control.MindFusionControls) {
	        controls.Control.MindFusionControls.forEach(function (control) {
	          if (control instanceof Picker) {
	            control.close();
	          }
	        });
	      }
	    }
	  }, {
	    key: "applyStyles",
	    value: function applyStyles(shadow) {
	      var pickersheet = new CSSStyleSheet();
	      pickersheet.replace(css_248z$2);
	      shadow.adoptedStyleSheets.push(pickersheet);
	    }
	  }]);

	  return Picker;
	}(UIControl);

	function _createSuper$6(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$6(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$6() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an input control with the ability to parse and select dates from a popup calendar and/or time from a popup list.
	* @augments Picker
	*/

	var DateTimePicker = /*#__PURE__*/function (_Picker) {
	  inherits(DateTimePicker, _Picker);

	  var _super = _createSuper$6(DateTimePicker);

	  /**
	   * Initializes a new instance of the DateTimePicker class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function DateTimePicker(element) {
	    var _this;

	    classCallCheck(this, DateTimePicker);

	    _this = _super.call(this, element, "input", DateTimePicker);
	    _this._mode = DateTimePickerMode.Date;
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(30);

	    _this._dropDownDrop = function (sender, args) {
	      _this.onDropDownDrop(sender, args);
	    };

	    _this._dropDownShowing = function (sender, args) {
	      _this.onDropDownShowing(sender, args);
	    };

	    _this._calendarDateChanged = function (sender, args) {
	      _this.onCalendarDateChanged(sender, args);
	    };

	    _this._calendarViewChanged = function (sender, args) {
	      _this.onCalendarViewChanged(sender, args);
	    };

	    _this.calendar = new Calendar();
	    _this.calendar.width = _this.calendar.height = common.Unit.percentage(100);
	    _this.dropdown.content = _this.calendar;
	    _this._datePartSelect = true;
	    _this._interval = 3600000;
	    _this._minTime = 0;
	    _this._maxTime = 86400000;
	    _this._autoComplete = true;
	    return _this;
	  }

	  createClass(DateTimePicker, [{
	    key: "onDropDownDrop",
	    value: function onDropDownDrop(sender, args) {
	      if (this.calendar.view.selection) controls.DomUtils.keepInView(this.calendar.view.selection, this.calendar.view.element.querySelector("div.mfc-calendar-content"));
	    }
	  }, {
	    key: "onDropDownShow",
	    value: function onDropDownShow(sender, args) {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "onDropDownShow", this).call(this, sender, args);

	      this.calendar.view.updateSelection();
	    }
	    /**
	     * Picker.detach override.
	     */

	  }, {
	    key: "detach",
	    value: function detach() {
	      this.dropdown._drop.removeEventListener(this._dropDownDrop);

	      this.dropdown.tooltipShowing.removeEventListener(this._dropDownShowing);
	      this.calendar.selectedDateChanged.removeEventListener(this._calendarDateChanged);
	      this.calendar.viewChanged.removeEventListener(this._calendarViewChanged);

	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "detach", this).call(this);
	    }
	    /**
	    * Picker.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "attach", this).call(this);

	      this.dropdown._drop.addEventListener(this._dropDownDrop);

	      this.dropdown.tooltipShowing.addEventListener(this._dropDownShowing);
	      this.calendar.viewChanged.addEventListener(this._calendarViewChanged);
	      this.calendar.selectedDateChanged.addEventListener(this._calendarDateChanged);
	      if (this._mode != DateTimePickerMode.Date) this.resetMode();
	    }
	    /**
	    * Picker.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-datetimepicker");
	      return this._element;
	    }
	    /**
	    * Validates the value.
	    * @private
	    */

	  }, {
	    key: "validateValue",
	    value: function validateValue(value) {
	      if (value == null && this._allowEmptyInput) {
	        return true;
	      }

	      if (value == null && !this._allowEmptyInput) {
	        return false;
	      }

	      if (!isNaN(value)) {
	        return true;
	      }

	      return false;
	    } // validateMinMax(value) {
	    // 	if (value == null && this._allowEmptyInput) { return true; }
	    // 	if (!isNaN(value)) {
	    // 		if (!this.checkMin(value) || !this.checkMax(value)) {
	    // 			//	this.invalidString = this.getValueAsString(value);
	    // 			return false;
	    // 		}
	    // 		return true;
	    // 	}
	    // 	return false;
	    // }
	    // checkMin(value) {
	    // 	var date = new Date(value.valueOf());
	    // 	var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	    // 	if (this.minDate)
	    // 	{
	    // 		if (d.valueOf() < this.minDate.valueOf())
	    // 	 		return false;
	    // 	}
	    // 	if (this.minTime)
	    // 	{
	    // 		d = new Date(d.getTime() + this.minTime);
	    // 		if (date.getTime() < d.getTime())
	    // 	 		return false;
	    // 	}
	    // 	return true;
	    // }
	    // checkMax(value) {
	    // 	var date = new Date(value.valueOf());
	    // 	var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
	    // 	if (this.maxDate)
	    // 	{
	    // 		if (d.valueOf() > this.maxDate.valueOf())
	    // 	 		return false;
	    // 	}
	    // 	if (this.maxTime)
	    // 	{
	    // 		d = new Date(d.getTime() + this.maxTime);
	    // 		if (date.getTime() > d.getTime())
	    // 	 		return false;
	    // 	}
	    // 	return true;
	    // }

	  }, {
	    key: "checkEqual",
	    value: function checkEqual(value1, value2) {
	      if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
	      if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
	      return value1.valueOf() === value2.valueOf();
	    }
	    /**
	    * Updates the display value.
	    * @private
	    */

	  }, {
	    key: "updateValue",
	    value: function updateValue() {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "updateValue", this).call(this);

	      this.calendar.date = this.value || new Date();

	      if (this.datePartSelect && this.datePart != undefined) {
	        this.selectDatePart(this.getDatePart(this.datePart.index));
	      }
	    }
	    /**
	    * Set value from textbox input.
	    * @private
	    */

	  }, {
	    key: "updateValueFromInput",
	    value: function updateValueFromInput(value) {
	      var numValue = this.parseDate(value);
	      this.value = numValue;
	    }
	    /**
	    * Parses a string to a Date.
	    * @returns {Date} The parsed Date. If the Date is not successfully parsed, NaN is returned.
	    * @private
	    */

	  }, {
	    key: "parseDate",
	    value: function parseDate(value) {
	      if (value == '' && this._allowEmptyInput) return null;
	      if (this.value == undefined && value == '') return null; // if (this.mode != DateTimePickerMode.Time) {
	      // 	if (!this._autoComplete) {
	      // 		var date = new Date(value);
	      // 		if (!isNaN(date))
	      // 			return date;
	      // 	}
	      // }

	      var time = common.DateUtils.parseDate(value, this.format, this.calendar.formatInfo);

	      if (time > 0) {
	        var date = new Date(time);
	        if (!isNaN(date)) return date;
	      }

	      if (this._autoComplete) {
	        var dtmode = this.mode == DateTimePickerMode.Date;
	        if (this.mode == DateTimePickerMode.DateTime) dtmode = null;
	        time = common.DateUtils.parseComplete(value, this.format, this.calendar.formatInfo, dtmode);

	        if (time !== 0) {
	          var date = new Date(time);

	          if (!isNaN(date)) {
	            return date;
	          }
	        }
	      }

	      return NaN;
	    }
	    /**
	    * Validates keyboard input.
	    */

	  }, {
	    key: "validateInput",
	    value: function validateInput(e) {
	      var code = e.which || e.keyCode;

	      if (this.dropdown.visible) {
	        if (code == 13) {
	          this.value = this.calendar.view.dateValue;
	        } else if (code == 27) {
	          this.element.value = this.displayValue;
	          this.dropdown.hide();
	        } else this.calendar.view.onKeyDown(e);

	        return false;
	      }

	      if (code == 40) // arr down
	        {
	          this.decrement();
	          return false;
	        }

	      if (code == 38) // arr up
	        {
	          this.increment();
	          return false;
	        }

	      if (code == 37) // arr left
	        {
	          if (this.datePartSelect && this.datePart != undefined) {
	            this.selectDatePart(this.getDatePart(this.datePart.index - 1));
	            return false;
	          }

	          if (e.ctrlKey || e.shiftKey) return true;
	        }

	      if (code == 39) // arr right
	        {
	          if (this.datePartSelect && this.datePart != undefined) {
	            this.selectDatePart(this.getDatePart(this.datePart.index + 1));
	            return false;
	          }

	          if (e.ctrlKey || e.shiftKey) return true;
	        }

	      return true;
	    }
	    /**
	    * Increments the value of the control.
	    * @private
	    */

	  }, {
	    key: "increment",
	    value: function increment() {
	      if (this.mode == DateTimePickerMode.Time) {
	        var date = new Date(this._value.getFullYear(), this._value.getMonth(), this._value.getDate(), 0, 0, 0, 0);
	        date = new Date(date.getTime() + this._interval);
	        var hours = date.getHours();
	        var minutes = date.getMinutes();
	        var seconds = date.getSeconds();

	        if (this.datePartSelect && this.datePart != undefined) {
	          if (this.datePart.type == 'M') {
	            minutes = 1;
	            hours = 0;
	            seconds = 0;
	          }

	          if (this.datePart.type == 'S') {
	            seconds = 1;
	            hours = 0;
	            minutes = 0;
	          }
	        }

	        this.advance(0, 0, 0, hours, minutes, seconds);
	      } else {
	        var years = 0;
	        var months = 0;
	        var days = 1;
	        var hours = 0;
	        var minutes = 0;

	        if (this.datePartSelect && this.datePart != undefined) {
	          if (this.datePart.type == 'Y') {
	            years = 1;
	            days = 0;
	          }

	          if (this.datePart.type == 'M') {
	            months = 1;
	            days = 0;
	          }

	          if (this.datePart.type == 'h') {
	            hours = 1;
	            days = 0;
	          }

	          if (this.datePart.type == 'm') {
	            minutes = 1;
	            days = 0;
	          }
	        }

	        this.advance(years, months, days, hours, minutes);
	      }
	    }
	    /**
	    * Decrements the value of the control.
	    * @private
	    */

	  }, {
	    key: "decrement",
	    value: function decrement() {
	      if (this.mode == DateTimePickerMode.Time) {
	        var date = new Date(this._value.getFullYear(), this._value.getMonth(), this._value.getDate(), 0, 0, 0, 0);
	        date = new Date(date.getTime() + this._interval);
	        var hours = -date.getHours();
	        var minutes = -date.getMinutes();
	        var seconds = -date.getSeconds();

	        if (this.datePartSelect && this.datePart != undefined) {
	          if (this.datePart.type == 'M') {
	            minutes = -1;
	            hours = 0;
	            seconds = 0;
	          }

	          if (this.datePart.type == 'S') {
	            seconds = -1;
	            hours = 0;
	            minutes = 0;
	          }
	        }

	        this.advance(0, 0, 0, hours, minutes, seconds);
	      } else {
	        var years = 0;
	        var months = 0;
	        var days = -1;
	        var hours = 0;
	        var minutes = 0;

	        if (this.datePartSelect && this.datePart != undefined) {
	          if (this.datePart.type == 'Y') {
	            years = -1;
	            days = 0;
	          }

	          if (this.datePart.type == 'M') {
	            months = -1;
	            days = 0;
	          }

	          if (this.datePart.type == 'h') {
	            hours = -1;
	            days = 0;
	          }

	          if (this.datePart.type == 'm') {
	            minutes = -1;
	            days = 0;
	          }
	        }

	        this.advance(years, months, days, hours, minutes);
	      }
	    }
	    /**
	    * Advances the control's date with the specified number of years, months and/or days.
	    * @param {Number} [years] The number of years to advance.
	    * @param {Number} [months] The number of months to advance.
	    * @param {Number} [days] The number of days to advance.
	    * @param {Number} [hours] The number of hours to advance.
	    * @param {Number} [minutes] The number of minutes to advance.
	    * @param {Number} [seconds] The number of seconds to advance.
	    */

	  }, {
	    key: "advance",
	    value: function advance(years, months, days, hours, minutes, seconds) {
	      if (this._value == null) return;
	      var newValue = new Date(this._value.getTime());

	      if (years) {
	        newValue.setFullYear(newValue.getFullYear() + years);
	      }

	      if (months) {
	        newValue.setMonth(newValue.getMonth() + months);
	      }

	      if (days) {
	        newValue.setDate(newValue.getDate() + days);
	      }

	      if (hours) {
	        newValue.setHours(newValue.getHours() + hours);
	      }

	      if (minutes) {
	        newValue.setMinutes(newValue.getMinutes() + minutes);
	      }

	      if (seconds) {
	        newValue.setTime(newValue.getTime() + seconds * 1000);
	      }

	      if (this._maxDate) {
	        if (newValue.valueOf() > this._maxDate.valueOf()) {
	          newValue = this._maxDate;
	        }
	      }

	      if (this._minDate) {
	        if (newValue.valueOf() < this._minDate.valueOf()) {
	          newValue = this._minDate;
	        }
	      }

	      this.value = newValue;
	    }
	    /**
	    * Gets a date part by index.
	    * @private
	    */

	  }, {
	    key: "getDatePart",
	    value: function getDatePart(index) {
	      if (index < 0) index = 0;
	      var max = this.mode == DateTimePickerMode.DateTime ? 4 : 2;
	      if (index > max) index = max;
	      return this.getDateParts()[index];
	    }
	    /**
	    * Gets the array of date parts.
	    * @private
	    */

	  }, {
	    key: "getDateParts",
	    value: function getDateParts() {
	      var string = this.element.value;
	      if (string == '') return [];
	      var dateFormat = this.calendar.formatInfo.dateFormats.shortDateTime;
	      var date = common.DateUtils.parseDate(string, dateFormat, this.calendar.formatInfo);
	      if (isNaN(date)) return [];

	      if (this.mode == DateTimePickerMode.Date) {
	        var parts = string.split(this.calendar.formatInfo.dateSeparator);
	        var types = this.calendar.formatInfo.dateFormats.shortDate.split(this.calendar.formatInfo.dateSeparator);
	        var len = 0;
	        var dateParts = [];

	        for (var i = 0, l = Math.min(3, parts.length); i < l; i++) {
	          var startPos = len;
	          var length = parts[i].length;
	          var datePart = {
	            startPos: startPos,
	            endPos: startPos + length,
	            type: types[i][0].toUpperCase(),
	            index: i
	          };
	          len += parts[i].length + 1;
	          dateParts.push(datePart);
	        }
	      } else if (this.mode == DateTimePickerMode.Time) {
	        var parts = string.split(this.calendar.formatInfo.timeSeparator);
	        var types = this.calendar.formatInfo.dateFormats.shortTime.split(this.calendar.formatInfo.timeSeparator);
	        var len = 0;
	        var dateParts = [];

	        for (var i = 0, l = Math.min(3, parts.length); i < l; i++) {
	          var startPos = len;
	          var length = parts[i].length;
	          var datePart = {
	            startPos: startPos,
	            endPos: startPos + length,
	            type: types[i][0].toUpperCase(),
	            index: i
	          };
	          len += parts[i].length + 1;
	          dateParts.push(datePart);
	        }
	      } else {
	        var parts0 = string.split(' ');
	        if (parts0.length < 2) return [];
	        var parts = [];

	        for (var i = 0, l = parts0.length; i < l; i++) {
	          if (parts0[i] != '' && parts0[i].length > 1 && !isNaN(parts0[i][0])) parts.push(parts0[i]);
	        }

	        if (parts.length < 2) return [];
	        var dateparts = parts[0].split(this.calendar.formatInfo.dateSeparator);
	        var timeparts = parts[1].split(this.calendar.formatInfo.timeSeparator);
	        var datetypes = this.calendar.formatInfo.dateFormats.shortDate.split(this.calendar.formatInfo.dateSeparator);
	        var timetypes = this.calendar.formatInfo.dateFormats.shortTime.split(this.calendar.formatInfo.timeSeparator);
	        var len = 0;
	        var dateParts = [];

	        for (var i = 0, l = Math.min(3, dateparts.length); i < l; i++) {
	          var startPos = len;
	          var length = dateparts[i].length;
	          var datePart = {
	            startPos: startPos,
	            endPos: startPos + length,
	            type: datetypes[i][0].toUpperCase(),
	            index: i
	          };
	          len += dateparts[i].length + 1;
	          dateParts.push(datePart);
	        }

	        len = common.DateUtils.formatDate(this._value, this.calendar.formatInfo.dateFormats.shortDate, this.calendar.formatInfo).length + 1;

	        for (var k = 0, m = Math.min(3, timeparts.length); k < m; k++) {
	          var startPos = len;
	          var length = timeparts[k].length;
	          var datePart = {
	            startPos: startPos,
	            endPos: startPos + length,
	            type: timetypes[k][0].toLowerCase(),
	            index: i
	          };
	          len += timeparts[k].length + 1;
	          i += 1;
	          dateParts.push(datePart);
	        }
	      }

	      return dateParts;
	    }
	    /**
	    * Gets a date part from cursor position.
	    * @private
	    */

	  }, {
	    key: "getDatePartFromPosition",
	    value: function getDatePartFromPosition() {
	      var pos = controls.DomUtils.getCaretPos(this.element);
	      var dateParts = this.getDateParts();

	      for (var i = 0, l = dateParts.length; i < l; i++) {
	        if (pos >= dateParts[i].startPos && pos < dateParts[i].endPos + 1) {
	          return dateParts[i];
	        }
	      }
	    }
	    /**
	    * Selects a date part.
	    * @private
	    */

	  }, {
	    key: "selectDatePart",
	    value: function selectDatePart(datePart) {
	      if (this.datePartSelect && datePart != undefined) {
	        this.datePart = datePart;
	        controls.DomUtils.setCaretPos(this.element, datePart.startPos, datePart.endPos);
	      }
	    }
	    /**
	    * Gets the formatting of the date displayed in the control.
	    * @type {String} 
	    * @summary The format string.
	    */

	  }, {
	    key: "format",
	    get: function get() {
	      switch (this.mode) {
	        case DateTimePickerMode.Time:
	          return this.calendar.formatInfo.dateFormats.shortTime;

	        case DateTimePickerMode.DateTime:
	          return this.calendar.formatInfo.dateFormats.shortDateTime;

	        default:
	          return this.calendar.formatInfo.dateFormats.shortDate;
	      }
	    }
	    /**
	    * Gets or sets the mode of the control.
	    * @type {DateTimePickerMode} 
	    * @summary One of the DateTimePickerMode enumeration values.
	    */

	  }, {
	    key: "mode",
	    get: function get() {
	      return this._mode;
	    },
	    set: function set(value) {
	      var oldValue = this._mode;
	      this._mode = value;
	      this.onPropertyChanged('mode', oldValue, value);
	    }
	    /**
	    * Gets or sets a value indicating whether the control will try to parse incomplete input.
	    * @type {Boolean} 
	    * @summary true to try to parse incomplete input, otherwise false.
	    */

	  }, {
	    key: "autoComplete",
	    get: function get() {
	      return this._autoComplete;
	    },
	    set: function set(value) {
	      this._autoComplete = value;
	    }
	    /**
	    * Gets or sets a value indicating whether date part selection is enabled.
	    * @type {Boolean} 
	    * @summary true if date part selection should be enabled, otherwise false.
	    */

	  }, {
	    key: "datePartSelect",
	    get: function get() {
	      return this._datePartSelect;
	    },
	    set: function set(value) {
	      if (this._datePartSelect != value) {
	        this._datePartSelect = value;
	      }
	    } // /**
	    // * Gets the minimum date value, which is considered valid.
	    // * @returns {Date} The minimum date value.
	    // */
	    // get minDate() {
	    // 	return this._minDate;
	    // }
	    // /**
	    // * Sets the minimum date value, which is considered valid.
	    // * @param {Date} value The minimum date value.
	    // */
	    // set minDate(value) {
	    // 	if (this._minDate != value) {
	    // 		if (value > this._maxDate) { this._minDate = this._maxDate; }
	    // 		else { this._minDate = value; }
	    // 	}
	    // }
	    // /**
	    // * Gets the maximum date value, which is considered valid.
	    // * @returns {Date} The maximum date value.
	    // */
	    // get maxDate() {
	    // 	return this._maxDate;
	    // }
	    // /**
	    // * Sets the maximum date value, which is considered valid.
	    // * @param {Date} value The maximum date value.
	    // */
	    // set maxDate(value) {
	    // 	if (this._maxDate != value) {
	    // 		if (value < this._minDate) { this._maxDate = this._minDate; }
	    // 		else { this._maxDate = value; }
	    // 	}
	    // }

	    /**
	    * Gets or sets the minimum time value, displayed in a Day view.
	    * @type {Number} 
	    * @summary The minimum time value.
	    */

	  }, {
	    key: "minTime",
	    get: function get() {
	      return this._minTime;
	    },
	    set: function set(value) {
	      if (this._minTime != value) {
	        if (value > this._maxTime) {
	          this._minTime = this._maxTime;
	        } else {
	          this._minTime = value;
	        }
	      }
	    }
	    /**
	    * Gets or sets the maximum time value, which is considered valid.
	    * @type {Number} 
	    * @summary The maximum time value.
	    */

	  }, {
	    key: "maxTime",
	    get: function get() {
	      return this._maxTime;
	    },
	    set: function set(value) {
	      if (this._maxTime != value) {
	        if (value < this._minTime) {
	          this._maxTime = this._minTime;
	        } else {
	          this._maxTime = value;
	        }
	      }
	    }
	    /**
	    * Gets or sets the time interval.
	    * @type {Number} 
	    * @summary The time interval in milliseconds.
	    */

	  }, {
	    key: "interval",
	    get: function get() {
	      return this._interval;
	    },
	    set: function set(value) {
	      if (this._interval != value) {
	        this._interval = value;
	      }
	    }
	    /**
	    * Gets or sets the locale object used to format and display dates.
	    * @type {Locale} 
	    * @summary The locale.
	    */

	  }, {
	    key: "locale",
	    get: function get() {
	      return this.calendar.locale;
	    },
	    set: function set(value) {
	      this.calendar.locale = value;
	    }
	    /**
	    * Gets the numerical value as formatted string.
	    * @type {String} 
	    * @summary The formatted value.
	    */

	  }, {
	    key: "displayValue",
	    get: function get() {
	      if (this.state == ValidationState.Invalid) return this.invalidString;
	      if (this._value == null) return '';
	      return common.DateUtils.formatDate(this._value, this.format, this.calendar.formatInfo);
	    }
	  }, {
	    key: "resetMode",
	    value: function resetMode() {
	      if (this.loaded) {
	        switch (this.mode) {
	          case DateTimePickerMode.Date:
	            this.calendar.minSpan = TimeUnit.Month;
	            this.calendar.maxSpan = TimeUnit.Decade;
	            this.calendar.commandStrip.visible = true;
	            this.calendar.span = TimeUnit.Month;
	            break;

	          case DateTimePickerMode.Time:
	            this.calendar.minSpan = TimeUnit.Day;
	            this.calendar.maxSpan = TimeUnit.Day; //this.calendar.commandStrip.visible = false;

	            this.calendar.span = TimeUnit.Day;
	            break;

	          case DateTimePickerMode.DateTime:
	            this.calendar.minSpan = TimeUnit.Day;
	            this.calendar.maxSpan = TimeUnit.Decade;
	            this.calendar.commandStrip.visible = true;
	            this.calendar.span = TimeUnit.Month;
	            break;
	        }
	      }
	    }
	  }, {
	    key: "onClick",
	    value: function onClick(e) {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "onClick", this).call(this, e);

	      if (!this.datePartSelect) {
	        this.element.select();
	      } else {
	        this.selectDatePart(this.getDatePartFromPosition());
	      }
	    }
	  }, {
	    key: "onFocus",
	    value: function onFocus(e) {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "onFocus", this).call(this, e);

	      if (!this.datePartSelect) {
	        this.element.select();
	      } else {
	        this.selectDatePart(this.getDatePart(0));
	      }
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "mode") {
	        this.resetMode();
	      }

	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onDropDownShowing",
	    value: function onDropDownShowing(sender, args) {
	      if (this.mode == DateTimePickerMode.Time) this.calendar.span = TimeUnit.Day;else this.calendar.span = TimeUnit.Month;
	    }
	  }, {
	    key: "onCalendarDateChanged",
	    value: function onCalendarDateChanged(sender, args) {
	      this.value = args.newValue;
	    }
	  }, {
	    key: "onCalendarViewChanged",
	    value: function onCalendarViewChanged(sender, args) {
	      var view = args.changes.view.newValue;

	      if (view.span == TimeUnit.Day) {
	        view.minTime = this.minTime;
	        view.maxTime = this.maxTime;
	        view.interval = this.interval;
	        view.columns = 2;
	      }
	    }
	  }, {
	    key: "onValueChanged",
	    value: function onValueChanged(oldValue, newValue) {
	      _get$1(_getPrototypeOf$1(DateTimePicker.prototype), "onValueChanged", this).call(this, oldValue, newValue);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var pickersheet = new CSSStyleSheet();
	      pickersheet.replace(css_248z$2);
	      var calendarsheet = new CSSStyleSheet();
	      calendarsheet.replace(css_248z$3);
	      var toolstripsheet = new CSSStyleSheet();
	      toolstripsheet.replace(css_248z$7);
	      shadow.adoptedStyleSheets = [uisheet, pickersheet, calendarsheet, toolstripsheet];
	      var div = document.createElement('input');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new DateTimePicker(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return DateTimePicker;
	}(Picker);

	function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
	  try {
	    var info = gen[key](arg);
	    var value = info.value;
	  } catch (error) {
	    reject(error);
	    return;
	  }

	  if (info.done) {
	    resolve(value);
	  } else {
	    Promise.resolve(value).then(_next, _throw);
	  }
	}

	function _asyncToGenerator(fn) {
	  return function () {
	    var self = this,
	        args = arguments;
	    return new Promise(function (resolve, reject) {
	      var gen = fn.apply(self, args);

	      function _next(value) {
	        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
	      }

	      function _throw(err) {
	        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
	      }

	      _next(undefined);
	    });
	  };
	}

	var asyncToGenerator = _asyncToGenerator;

	var runtime = {exports: {}};

	/**
	 * Copyright (c) 2014-present, Facebook, Inc.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */

	(function (module) {
	var runtime = (function (exports) {

	  var Op = Object.prototype;
	  var hasOwn = Op.hasOwnProperty;
	  var undefined$1; // More compressible than void 0.
	  var $Symbol = typeof Symbol === "function" ? Symbol : {};
	  var iteratorSymbol = $Symbol.iterator || "@@iterator";
	  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
	  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

	  function define(obj, key, value) {
	    Object.defineProperty(obj, key, {
	      value: value,
	      enumerable: true,
	      configurable: true,
	      writable: true
	    });
	    return obj[key];
	  }
	  try {
	    // IE 8 has a broken Object.defineProperty that only works on DOM objects.
	    define({}, "");
	  } catch (err) {
	    define = function(obj, key, value) {
	      return obj[key] = value;
	    };
	  }

	  function wrap(innerFn, outerFn, self, tryLocsList) {
	    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
	    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
	    var generator = Object.create(protoGenerator.prototype);
	    var context = new Context(tryLocsList || []);

	    // The ._invoke method unifies the implementations of the .next,
	    // .throw, and .return methods.
	    generator._invoke = makeInvokeMethod(innerFn, self, context);

	    return generator;
	  }
	  exports.wrap = wrap;

	  // Try/catch helper to minimize deoptimizations. Returns a completion
	  // record like context.tryEntries[i].completion. This interface could
	  // have been (and was previously) designed to take a closure to be
	  // invoked without arguments, but in all the cases we care about we
	  // already have an existing method we want to call, so there's no need
	  // to create a new function object. We can even get away with assuming
	  // the method takes exactly one argument, since that happens to be true
	  // in every case, so we don't have to touch the arguments object. The
	  // only additional allocation required is the completion record, which
	  // has a stable shape and so hopefully should be cheap to allocate.
	  function tryCatch(fn, obj, arg) {
	    try {
	      return { type: "normal", arg: fn.call(obj, arg) };
	    } catch (err) {
	      return { type: "throw", arg: err };
	    }
	  }

	  var GenStateSuspendedStart = "suspendedStart";
	  var GenStateSuspendedYield = "suspendedYield";
	  var GenStateExecuting = "executing";
	  var GenStateCompleted = "completed";

	  // Returning this object from the innerFn has the same effect as
	  // breaking out of the dispatch switch statement.
	  var ContinueSentinel = {};

	  // Dummy constructor functions that we use as the .constructor and
	  // .constructor.prototype properties for functions that return Generator
	  // objects. For full spec compliance, you may wish to configure your
	  // minifier not to mangle the names of these two functions.
	  function Generator() {}
	  function GeneratorFunction() {}
	  function GeneratorFunctionPrototype() {}

	  // This is a polyfill for %IteratorPrototype% for environments that
	  // don't natively support it.
	  var IteratorPrototype = {};
	  IteratorPrototype[iteratorSymbol] = function () {
	    return this;
	  };

	  var getProto = Object.getPrototypeOf;
	  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
	  if (NativeIteratorPrototype &&
	      NativeIteratorPrototype !== Op &&
	      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
	    // This environment has a native %IteratorPrototype%; use it instead
	    // of the polyfill.
	    IteratorPrototype = NativeIteratorPrototype;
	  }

	  var Gp = GeneratorFunctionPrototype.prototype =
	    Generator.prototype = Object.create(IteratorPrototype);
	  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
	  GeneratorFunctionPrototype.constructor = GeneratorFunction;
	  GeneratorFunction.displayName = define(
	    GeneratorFunctionPrototype,
	    toStringTagSymbol,
	    "GeneratorFunction"
	  );

	  // Helper for defining the .next, .throw, and .return methods of the
	  // Iterator interface in terms of a single ._invoke method.
	  function defineIteratorMethods(prototype) {
	    ["next", "throw", "return"].forEach(function(method) {
	      define(prototype, method, function(arg) {
	        return this._invoke(method, arg);
	      });
	    });
	  }

	  exports.isGeneratorFunction = function(genFun) {
	    var ctor = typeof genFun === "function" && genFun.constructor;
	    return ctor
	      ? ctor === GeneratorFunction ||
	        // For the native GeneratorFunction constructor, the best we can
	        // do is to check its .name property.
	        (ctor.displayName || ctor.name) === "GeneratorFunction"
	      : false;
	  };

	  exports.mark = function(genFun) {
	    if (Object.setPrototypeOf) {
	      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
	    } else {
	      genFun.__proto__ = GeneratorFunctionPrototype;
	      define(genFun, toStringTagSymbol, "GeneratorFunction");
	    }
	    genFun.prototype = Object.create(Gp);
	    return genFun;
	  };

	  // Within the body of any async function, `await x` is transformed to
	  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
	  // `hasOwn.call(value, "__await")` to determine if the yielded value is
	  // meant to be awaited.
	  exports.awrap = function(arg) {
	    return { __await: arg };
	  };

	  function AsyncIterator(generator, PromiseImpl) {
	    function invoke(method, arg, resolve, reject) {
	      var record = tryCatch(generator[method], generator, arg);
	      if (record.type === "throw") {
	        reject(record.arg);
	      } else {
	        var result = record.arg;
	        var value = result.value;
	        if (value &&
	            typeof value === "object" &&
	            hasOwn.call(value, "__await")) {
	          return PromiseImpl.resolve(value.__await).then(function(value) {
	            invoke("next", value, resolve, reject);
	          }, function(err) {
	            invoke("throw", err, resolve, reject);
	          });
	        }

	        return PromiseImpl.resolve(value).then(function(unwrapped) {
	          // When a yielded Promise is resolved, its final value becomes
	          // the .value of the Promise<{value,done}> result for the
	          // current iteration.
	          result.value = unwrapped;
	          resolve(result);
	        }, function(error) {
	          // If a rejected Promise was yielded, throw the rejection back
	          // into the async generator function so it can be handled there.
	          return invoke("throw", error, resolve, reject);
	        });
	      }
	    }

	    var previousPromise;

	    function enqueue(method, arg) {
	      function callInvokeWithMethodAndArg() {
	        return new PromiseImpl(function(resolve, reject) {
	          invoke(method, arg, resolve, reject);
	        });
	      }

	      return previousPromise =
	        // If enqueue has been called before, then we want to wait until
	        // all previous Promises have been resolved before calling invoke,
	        // so that results are always delivered in the correct order. If
	        // enqueue has not been called before, then it is important to
	        // call invoke immediately, without waiting on a callback to fire,
	        // so that the async generator function has the opportunity to do
	        // any necessary setup in a predictable way. This predictability
	        // is why the Promise constructor synchronously invokes its
	        // executor callback, and why async functions synchronously
	        // execute code before the first await. Since we implement simple
	        // async functions in terms of async generators, it is especially
	        // important to get this right, even though it requires care.
	        previousPromise ? previousPromise.then(
	          callInvokeWithMethodAndArg,
	          // Avoid propagating failures to Promises returned by later
	          // invocations of the iterator.
	          callInvokeWithMethodAndArg
	        ) : callInvokeWithMethodAndArg();
	    }

	    // Define the unified helper method that is used to implement .next,
	    // .throw, and .return (see defineIteratorMethods).
	    this._invoke = enqueue;
	  }

	  defineIteratorMethods(AsyncIterator.prototype);
	  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
	    return this;
	  };
	  exports.AsyncIterator = AsyncIterator;

	  // Note that simple async functions are implemented on top of
	  // AsyncIterator objects; they just return a Promise for the value of
	  // the final result produced by the iterator.
	  exports.async = function(innerFn, outerFn, self, tryLocsList, PromiseImpl) {
	    if (PromiseImpl === void 0) PromiseImpl = Promise;

	    var iter = new AsyncIterator(
	      wrap(innerFn, outerFn, self, tryLocsList),
	      PromiseImpl
	    );

	    return exports.isGeneratorFunction(outerFn)
	      ? iter // If outerFn is a generator, return the full iterator.
	      : iter.next().then(function(result) {
	          return result.done ? result.value : iter.next();
	        });
	  };

	  function makeInvokeMethod(innerFn, self, context) {
	    var state = GenStateSuspendedStart;

	    return function invoke(method, arg) {
	      if (state === GenStateExecuting) {
	        throw new Error("Generator is already running");
	      }

	      if (state === GenStateCompleted) {
	        if (method === "throw") {
	          throw arg;
	        }

	        // Be forgiving, per 25.3.3.3.3 of the spec:
	        // https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
	        return doneResult();
	      }

	      context.method = method;
	      context.arg = arg;

	      while (true) {
	        var delegate = context.delegate;
	        if (delegate) {
	          var delegateResult = maybeInvokeDelegate(delegate, context);
	          if (delegateResult) {
	            if (delegateResult === ContinueSentinel) continue;
	            return delegateResult;
	          }
	        }

	        if (context.method === "next") {
	          // Setting context._sent for legacy support of Babel's
	          // function.sent implementation.
	          context.sent = context._sent = context.arg;

	        } else if (context.method === "throw") {
	          if (state === GenStateSuspendedStart) {
	            state = GenStateCompleted;
	            throw context.arg;
	          }

	          context.dispatchException(context.arg);

	        } else if (context.method === "return") {
	          context.abrupt("return", context.arg);
	        }

	        state = GenStateExecuting;

	        var record = tryCatch(innerFn, self, context);
	        if (record.type === "normal") {
	          // If an exception is thrown from innerFn, we leave state ===
	          // GenStateExecuting and loop back for another invocation.
	          state = context.done
	            ? GenStateCompleted
	            : GenStateSuspendedYield;

	          if (record.arg === ContinueSentinel) {
	            continue;
	          }

	          return {
	            value: record.arg,
	            done: context.done
	          };

	        } else if (record.type === "throw") {
	          state = GenStateCompleted;
	          // Dispatch the exception by looping back around to the
	          // context.dispatchException(context.arg) call above.
	          context.method = "throw";
	          context.arg = record.arg;
	        }
	      }
	    };
	  }

	  // Call delegate.iterator[context.method](context.arg) and handle the
	  // result, either by returning a { value, done } result from the
	  // delegate iterator, or by modifying context.method and context.arg,
	  // setting context.delegate to null, and returning the ContinueSentinel.
	  function maybeInvokeDelegate(delegate, context) {
	    var method = delegate.iterator[context.method];
	    if (method === undefined$1) {
	      // A .throw or .return when the delegate iterator has no .throw
	      // method always terminates the yield* loop.
	      context.delegate = null;

	      if (context.method === "throw") {
	        // Note: ["return"] must be used for ES3 parsing compatibility.
	        if (delegate.iterator["return"]) {
	          // If the delegate iterator has a return method, give it a
	          // chance to clean up.
	          context.method = "return";
	          context.arg = undefined$1;
	          maybeInvokeDelegate(delegate, context);

	          if (context.method === "throw") {
	            // If maybeInvokeDelegate(context) changed context.method from
	            // "return" to "throw", let that override the TypeError below.
	            return ContinueSentinel;
	          }
	        }

	        context.method = "throw";
	        context.arg = new TypeError(
	          "The iterator does not provide a 'throw' method");
	      }

	      return ContinueSentinel;
	    }

	    var record = tryCatch(method, delegate.iterator, context.arg);

	    if (record.type === "throw") {
	      context.method = "throw";
	      context.arg = record.arg;
	      context.delegate = null;
	      return ContinueSentinel;
	    }

	    var info = record.arg;

	    if (! info) {
	      context.method = "throw";
	      context.arg = new TypeError("iterator result is not an object");
	      context.delegate = null;
	      return ContinueSentinel;
	    }

	    if (info.done) {
	      // Assign the result of the finished delegate to the temporary
	      // variable specified by delegate.resultName (see delegateYield).
	      context[delegate.resultName] = info.value;

	      // Resume execution at the desired location (see delegateYield).
	      context.next = delegate.nextLoc;

	      // If context.method was "throw" but the delegate handled the
	      // exception, let the outer generator proceed normally. If
	      // context.method was "next", forget context.arg since it has been
	      // "consumed" by the delegate iterator. If context.method was
	      // "return", allow the original .return call to continue in the
	      // outer generator.
	      if (context.method !== "return") {
	        context.method = "next";
	        context.arg = undefined$1;
	      }

	    } else {
	      // Re-yield the result returned by the delegate method.
	      return info;
	    }

	    // The delegate iterator is finished, so forget it and continue with
	    // the outer generator.
	    context.delegate = null;
	    return ContinueSentinel;
	  }

	  // Define Generator.prototype.{next,throw,return} in terms of the
	  // unified ._invoke helper method.
	  defineIteratorMethods(Gp);

	  define(Gp, toStringTagSymbol, "Generator");

	  // A Generator should always return itself as the iterator object when the
	  // @@iterator function is called on it. Some browsers' implementations of the
	  // iterator prototype chain incorrectly implement this, causing the Generator
	  // object to not be returned from this call. This ensures that doesn't happen.
	  // See https://github.com/facebook/regenerator/issues/274 for more details.
	  Gp[iteratorSymbol] = function() {
	    return this;
	  };

	  Gp.toString = function() {
	    return "[object Generator]";
	  };

	  function pushTryEntry(locs) {
	    var entry = { tryLoc: locs[0] };

	    if (1 in locs) {
	      entry.catchLoc = locs[1];
	    }

	    if (2 in locs) {
	      entry.finallyLoc = locs[2];
	      entry.afterLoc = locs[3];
	    }

	    this.tryEntries.push(entry);
	  }

	  function resetTryEntry(entry) {
	    var record = entry.completion || {};
	    record.type = "normal";
	    delete record.arg;
	    entry.completion = record;
	  }

	  function Context(tryLocsList) {
	    // The root entry object (effectively a try statement without a catch
	    // or a finally block) gives us a place to store values thrown from
	    // locations where there is no enclosing try statement.
	    this.tryEntries = [{ tryLoc: "root" }];
	    tryLocsList.forEach(pushTryEntry, this);
	    this.reset(true);
	  }

	  exports.keys = function(object) {
	    var keys = [];
	    for (var key in object) {
	      keys.push(key);
	    }
	    keys.reverse();

	    // Rather than returning an object with a next method, we keep
	    // things simple and return the next function itself.
	    return function next() {
	      while (keys.length) {
	        var key = keys.pop();
	        if (key in object) {
	          next.value = key;
	          next.done = false;
	          return next;
	        }
	      }

	      // To avoid creating an additional object, we just hang the .value
	      // and .done properties off the next function object itself. This
	      // also ensures that the minifier will not anonymize the function.
	      next.done = true;
	      return next;
	    };
	  };

	  function values(iterable) {
	    if (iterable) {
	      var iteratorMethod = iterable[iteratorSymbol];
	      if (iteratorMethod) {
	        return iteratorMethod.call(iterable);
	      }

	      if (typeof iterable.next === "function") {
	        return iterable;
	      }

	      if (!isNaN(iterable.length)) {
	        var i = -1, next = function next() {
	          while (++i < iterable.length) {
	            if (hasOwn.call(iterable, i)) {
	              next.value = iterable[i];
	              next.done = false;
	              return next;
	            }
	          }

	          next.value = undefined$1;
	          next.done = true;

	          return next;
	        };

	        return next.next = next;
	      }
	    }

	    // Return an iterator with no values.
	    return { next: doneResult };
	  }
	  exports.values = values;

	  function doneResult() {
	    return { value: undefined$1, done: true };
	  }

	  Context.prototype = {
	    constructor: Context,

	    reset: function(skipTempReset) {
	      this.prev = 0;
	      this.next = 0;
	      // Resetting context._sent for legacy support of Babel's
	      // function.sent implementation.
	      this.sent = this._sent = undefined$1;
	      this.done = false;
	      this.delegate = null;

	      this.method = "next";
	      this.arg = undefined$1;

	      this.tryEntries.forEach(resetTryEntry);

	      if (!skipTempReset) {
	        for (var name in this) {
	          // Not sure about the optimal order of these conditions:
	          if (name.charAt(0) === "t" &&
	              hasOwn.call(this, name) &&
	              !isNaN(+name.slice(1))) {
	            this[name] = undefined$1;
	          }
	        }
	      }
	    },

	    stop: function() {
	      this.done = true;

	      var rootEntry = this.tryEntries[0];
	      var rootRecord = rootEntry.completion;
	      if (rootRecord.type === "throw") {
	        throw rootRecord.arg;
	      }

	      return this.rval;
	    },

	    dispatchException: function(exception) {
	      if (this.done) {
	        throw exception;
	      }

	      var context = this;
	      function handle(loc, caught) {
	        record.type = "throw";
	        record.arg = exception;
	        context.next = loc;

	        if (caught) {
	          // If the dispatched exception was caught by a catch block,
	          // then let that catch block handle the exception normally.
	          context.method = "next";
	          context.arg = undefined$1;
	        }

	        return !! caught;
	      }

	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        var record = entry.completion;

	        if (entry.tryLoc === "root") {
	          // Exception thrown outside of any try block that could handle
	          // it, so set the completion value of the entire function to
	          // throw the exception.
	          return handle("end");
	        }

	        if (entry.tryLoc <= this.prev) {
	          var hasCatch = hasOwn.call(entry, "catchLoc");
	          var hasFinally = hasOwn.call(entry, "finallyLoc");

	          if (hasCatch && hasFinally) {
	            if (this.prev < entry.catchLoc) {
	              return handle(entry.catchLoc, true);
	            } else if (this.prev < entry.finallyLoc) {
	              return handle(entry.finallyLoc);
	            }

	          } else if (hasCatch) {
	            if (this.prev < entry.catchLoc) {
	              return handle(entry.catchLoc, true);
	            }

	          } else if (hasFinally) {
	            if (this.prev < entry.finallyLoc) {
	              return handle(entry.finallyLoc);
	            }

	          } else {
	            throw new Error("try statement without catch or finally");
	          }
	        }
	      }
	    },

	    abrupt: function(type, arg) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.tryLoc <= this.prev &&
	            hasOwn.call(entry, "finallyLoc") &&
	            this.prev < entry.finallyLoc) {
	          var finallyEntry = entry;
	          break;
	        }
	      }

	      if (finallyEntry &&
	          (type === "break" ||
	           type === "continue") &&
	          finallyEntry.tryLoc <= arg &&
	          arg <= finallyEntry.finallyLoc) {
	        // Ignore the finally entry if control is not jumping to a
	        // location outside the try/catch block.
	        finallyEntry = null;
	      }

	      var record = finallyEntry ? finallyEntry.completion : {};
	      record.type = type;
	      record.arg = arg;

	      if (finallyEntry) {
	        this.method = "next";
	        this.next = finallyEntry.finallyLoc;
	        return ContinueSentinel;
	      }

	      return this.complete(record);
	    },

	    complete: function(record, afterLoc) {
	      if (record.type === "throw") {
	        throw record.arg;
	      }

	      if (record.type === "break" ||
	          record.type === "continue") {
	        this.next = record.arg;
	      } else if (record.type === "return") {
	        this.rval = this.arg = record.arg;
	        this.method = "return";
	        this.next = "end";
	      } else if (record.type === "normal" && afterLoc) {
	        this.next = afterLoc;
	      }

	      return ContinueSentinel;
	    },

	    finish: function(finallyLoc) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.finallyLoc === finallyLoc) {
	          this.complete(entry.completion, entry.afterLoc);
	          resetTryEntry(entry);
	          return ContinueSentinel;
	        }
	      }
	    },

	    "catch": function(tryLoc) {
	      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
	        var entry = this.tryEntries[i];
	        if (entry.tryLoc === tryLoc) {
	          var record = entry.completion;
	          if (record.type === "throw") {
	            var thrown = record.arg;
	            resetTryEntry(entry);
	          }
	          return thrown;
	        }
	      }

	      // The context.catch method must only be called with a location
	      // argument that corresponds to a known catch block.
	      throw new Error("illegal catch attempt");
	    },

	    delegateYield: function(iterable, resultName, nextLoc) {
	      this.delegate = {
	        iterator: values(iterable),
	        resultName: resultName,
	        nextLoc: nextLoc
	      };

	      if (this.method === "next") {
	        // Deliberately forget the last sent value so that we don't
	        // accidentally pass it on to the delegate.
	        this.arg = undefined$1;
	      }

	      return ContinueSentinel;
	    }
	  };

	  // Regardless of whether this script is executing as a CommonJS module
	  // or not, return the runtime object so that we can declare the variable
	  // regeneratorRuntime in the outer scope, which allows this module to be
	  // injected easily by `bin/regenerator --include-runtime script.js`.
	  return exports;

	}(
	  // If this script is executing as a CommonJS module, use module.exports
	  // as the regeneratorRuntime namespace. Otherwise create a new empty
	  // object. Either way, the resulting object will be used to initialize
	  // the regeneratorRuntime variable at the top of this file.
	  module.exports 
	));

	try {
	  regeneratorRuntime = runtime;
	} catch (accidentalStrictMode) {
	  // This module should not be running in strict mode, so the above
	  // assignment should always work unless something is misconfigured. Just
	  // in case runtime.js accidentally runs in strict mode, we can escape
	  // strict mode using a global Function call. This could conceivably fail
	  // if a Content Security Policy forbids using Function, but in that case
	  // the proper solution is to fix the accidental strict mode problem. If
	  // you've misconfigured your bundler to force strict mode and applied a
	  // CSP to forbid Function, and you're not willing to fix either of those
	  // problems, please detail your unique predicament in a GitHub issue.
	  Function("r", "regeneratorRuntime = r")(runtime);
	}
	}(runtime));

	var regenerator = runtime.exports;

	function _createSuper$5(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$5(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$5() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an input control with the ability select images from the filesystem or a predefined list.
	* @augments Picker
	*/

	var ImagePicker = /*#__PURE__*/function (_Picker) {
	  inherits(ImagePicker, _Picker);

	  var _super = _createSuper$5(ImagePicker);

	  /**
	   * Initializes a new instance of the ImagePicker class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function ImagePicker(element) {
	    var _this;

	    classCallCheck(this, ImagePicker);

	    _this = _super.call(this, element, null, ImagePicker);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(30);

	    _this._dropDownDrop = function (sender, args) {
	      _this.onDropDownDrop(sender, args);
	    };

	    _this._selectedImageChanged = function (sender, args) {
	      _this.onSelectedImageChanged(sender, args);
	    };

	    _this._imageList = [];

	    _this._buttonClickHandler = function (e) {
	      return _this.onButtonClick(e);
	    };

	    _this._inputChangeHandler = function (e) {
	      return _this.onInputChange(e);
	    };

	    _this.list = new ListView();
	    _this.list.width = _this.list.height = common.Unit.percentage(100);
	    _this.list.itemSize = common.Unit.pixel(50);
	    _this.list.allowMultipleSelection = false;
	    _this.dropdown.content = _this.list;
	    return _this;
	  }

	  createClass(ImagePicker, [{
	    key: "onDropDownDrop",
	    value: function onDropDownDrop(sender, args) {
	      if (this.list.activeItem) controls.DomUtils.keepInView(this.list.activeItem.element, this.list.element);
	    }
	  }, {
	    key: "onDropDownShow",
	    value: function onDropDownShow(sender, args) {
	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "onDropDownShow", this).call(this, sender, args);

	      this.updateListSelection();
	    }
	    /**
	     * Picker.detach override.
	     */

	  }, {
	    key: "detach",
	    value: function detach() {
	      this.dropdown._drop.removeEventListener(this._dropDownDrop);

	      this.list.itemClick.removeEventListener(this._selectedImageChanged);

	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "detach", this).call(this);
	    }
	    /**
	    * Picker.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      if (!this.isList) {
	        var target = this.buttonStyle == PickerButtonStyle.None ? this.element : this.button;
	        target.addEventListener('click', this._buttonClickHandler);
	      }

	      this.dropdown._drop.addEventListener(this._dropDownDrop);

	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "attach", this).call(this);

	      this.list.itemClick.addEventListener(this._selectedImageChanged);
	      this.resetImageList();
	    }
	    /**
	    * Picker.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-imagepicker");
	      return this._element;
	    }
	    /**
	    * Loads the images from the specified list of image url-s.
	    * @param {Array} images An array of image url-s.
	    */

	  }, {
	    key: "resetImageList",
	    value:
	    /**
	    * Creates the drop-down list contents.
	    * @private
	    */
	    function resetImageList() {
	      this.list.items.clear();

	      for (var i = 0; i < this.imageList.length; i++) {
	        var item = new ListItem();
	        var d = document.createElement("div");
	        d.className = "mfc-inline-image";
	        d.style.backgroundImage = "url(" + this.imageList[i] + ")";
	        item.template = d.outerHTML;
	        item.data = this.imageList[i];
	        this.list.items.add(item);
	      }

	      this.dropdown.enabled = this.imageList.length > 0;
	    }
	  }, {
	    key: "updateListSelection",
	    value: function updateListSelection() {
	      var _this2 = this;

	      this.list._selection.clear();

	      var item = this.list.loadedItems.where(function (t) {
	        return t.data == _this2.value;
	      }).items()[0];

	      if (item) {
	        this.list._selection.add(item);

	        this.list.activeItem = item; //setTimeout(function () {
	        //	DomUtils.scrollIntoView(item.element, this.list.element);
	        //}.bind(this), 200);
	      }
	    }
	    /**
	    * Updates the display value.
	    * @private
	    */

	  }, {
	    key: "updateValue",
	    value: function updateValue() {
	      this.element.innerHTML = this.displayValue;

	      if (this.value > "" && this.state == ValidationState.Valid) {
	        this.element.style.backgroundImage = "url(" + this.value + ")";
	      } else this.element.style.backgroundImage = "";
	    }
	    /**
	    * Set value from textbox input.
	    * @private
	    */

	  }, {
	    key: "updateValueFromInput",
	    value: function updateValueFromInput(value) {
	      this.value = value;
	    }
	    /**
	    * Validates keyboard input.
	    * @private
	    */

	  }, {
	    key: "validateInput",
	    value: function validateInput(e) {
	      var code = e.which || e.keyCode;

	      if (this.dropdown.visible) {
	        if (code == 13) {
	          /*if (this.list.selection.count() > 0)
	          {
	          	this.value = this.list.selection.items()[0].data;
	          }
	          else*/
	          if (this.list.activeItem) {
	            //this.list.selection.clear();
	            //this.list.selection.add(this.list.activeItem);
	            this.value = this.list.activeItem.data;
	            this.dropdown.hide();
	          }
	        } else if (code == 27) {
	          this.element.value = this.displayValue;
	          this.dropdown.hide();
	        } else this.list.onKeyDown(e);

	        return false;
	      }

	      if (code == 40) // arr down
	        {
	          this.imageIndex++;
	          return false;
	        }

	      if (code == 38) // arr up
	        {
	          this.imageIndex--;
	          return false;
	        }

	      return true;
	    }
	    /**
	    * Gets the picker value as a string.
	    * @type {String} 
	    * @summary The string value.
	    */

	  }, {
	    key: "displayValue",
	    get: function get() {
	      if (this.state == ValidationState.Invalid) return this.invalidString;
	      return '&nbsp;';
	    }
	    /**
	    * Gets or sets the list of images, displayed in the dropdown.
	    * @type {Array} 
	    * @summary The list of images.
	    */

	  }, {
	    key: "imageList",
	    get: function get() {
	      return this._imageList;
	    },
	    set: function set(value) {
	      this._imageList = value;
	      this.resetImageList();
	      if (this.loaded) this.render();
	    }
	    /**
	    * Gets or sets the size of the dropdown items.
	    * @type {Unit} 
	    * @summary The size.
	    */

	  }, {
	    key: "itemSize",
	    get: function get() {
	      return this.list.itemSize;
	    },
	    set: function set(value) {
	      if (this.list.itemSize != value) {
	        this.list.itemSize = value;
	      }
	    }
	    /**
	    * Gets or sets the index of the selected image.
	    * @type {Number} 
	    * @summary The index.
	    */

	  }, {
	    key: "imageIndex",
	    get: function get() {
	      if (this.isList) return this.imageList.indexOf(this.value);
	      return -1;
	    },
	    set: function set(value) {
	      if (!this.isList) return;
	      if (value >= 0 && value < this.imageList.length) this.value = this.imageList[value];
	    }
	  }, {
	    key: "isList",
	    get: function get() {
	      return this.imageList.length > 0;
	    }
	  }, {
	    key: "onFocus",
	    value: function onFocus(e) {}
	  }, {
	    key: "onBlur",
	    value: function onBlur(e) {}
	  }, {
	    key: "onButtonClick",
	    value: function onButtonClick(e) {
	      if (!this._enabled) return;
	      var p = document.createElement("input");
	      p.type = "file";
	      p.accept = "image/*";
	      p.addEventListener('change', this._inputChangeHandler);
	      p.click();
	    }
	  }, {
	    key: "onInputChange",
	    value: function onInputChange(e) {
	      if (e.target.files && e.target.files[0]) {
	        var reader = new FileReader();

	        reader.onload = function (e) {
	          this.updateValueFromInput(e.target.result);
	        }.bind(this);

	        reader.readAsDataURL(e.target.files[0]);
	      }
	    }
	    /**
	    * Control.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "imageList") {
	        this.resetImageList();
	      }

	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onSelectedImageChanged",
	    value: function onSelectedImageChanged(sender, args) {
	      this.value = args.item.data;
	      this.dropdown.hide();
	    }
	  }, {
	    key: "onValueChanged",
	    value: function onValueChanged(oldValue, newValue) {
	      _get$1(_getPrototypeOf$1(ImagePicker.prototype), "onValueChanged", this).call(this, oldValue, newValue);
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var pickersheet = new CSSStyleSheet();
	      pickersheet.replace(css_248z$2);
	      shadow.adoptedStyleSheets = [uisheet, pickersheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new ImagePicker(div);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "loadImageList",
	    value: function () {
	      var _loadImageList = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(images) {
	        return regenerator.wrap(function _callee$(_context) {
	          while (1) {
	            switch (_context.prev = _context.next) {
	              case 0:
	                _context.next = 2;
	                return new Promise(function (resolve, reject) {
	                  var data = [];
	                  var count = images.length;

	                  for (var i = 0; i < count; i++) {
	                    controls.DomUtils.toDataUrl(images[i], function (base64str) {
	                      data.push(base64str);

	                      if (data.length == count) {
	                        resolve(data);
	                      }
	                    });
	                  }
	                });

	              case 2:
	                return _context.abrupt("return", _context.sent);

	              case 3:
	              case "end":
	                return _context.stop();
	            }
	          }
	        }, _callee);
	      }));

	      function loadImageList(_x) {
	        return _loadImageList.apply(this, arguments);
	      }

	      return loadImageList;
	    }()
	  }]);

	  return ImagePicker;
	}(Picker);

	function _createSuper$4(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$4(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$4() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in a CheckListBox control.
	* @augments ListItem
	* @private
	*/

	var CheckListItem = /*#__PURE__*/function (_ListItem) {
	  inherits(CheckListItem, _ListItem);

	  var _super = _createSuper$4(CheckListItem);

	  /**
	   * Initializes a new instance of the CheckListItem class.
	   * @constructor
	   * @param {String} [title] The display text of this item.
	   */
	  function CheckListItem(title) {
	    var _this;

	    classCallCheck(this, CheckListItem);

	    _this = _super.call(this, title);
	    _this._interactive = false;
	    return _this;
	  }
	  /**
	  * Returns a reference to the checkbox element.
	  * @type {HTMLElement}
	  * @summary A reference to the checkbox element.
	  */


	  createClass(CheckListItem, [{
	    key: "control",
	    get: function get() {
	      return this._element.querySelector("input");
	    }
	    /**
	    * Draws the item.
	    * @returns {HTMLElement} The item DOM element.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var b = document.createElement("li");
	      if (this.tooltip) b.title = this.tooltip;
	      if (this.dataIndex != undefined) b.setAttribute("data-index", this.dataIndex);
	      controls.DomUtils.addCssClass(b, "mfc-listview-item");
	      if (this.cssClass) controls.DomUtils.addCssClass(b, this.cssClass);
	      var w = document.createElement("div");
	      w.style.textAlign = "left";
	      var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	      if (this.parent.orientation == Orientation.Vertical) w.style.height = s.toString();else w.style.width = s.toString();
	      b.appendChild(w);
	      var c = document.createElement("input");
	      c.type = "checkbox";
	      if (this._checked) c.setAttribute("checked", "checked");
	      if (!this.checkable) controls.DomUtils.addCssClass(c, "mfc-hidden");
	      w.appendChild(c);

	      if (this.title) {
	        var t = document.createElement("a");
	        t.innerText = this.title;
	        w.appendChild(t);
	      }

	      this._element = b;
	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      this.raiseDraw();
	      return b;
	    }
	    /**
	    * Gets or sets a value indicating whether this item is checked.
	    * @type {Boolean} 
	    * @summary True if the items is checked, otherwise false.
	    */

	  }, {
	    key: "checked",
	    get: function get() {
	      return this._checked;
	    },
	    set: function set(value) {
	      if (this._checked != value) {
	        var oldValue = this._checked;
	        this._checked = value;
	        this.onPropertyChanged('checked', oldValue, value);
	      }
	    } // Event Handlers

	    /**
	    * onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name === "checked") {
	        if (this.loaded) {
	          this.control.checked = newValue;
	        }
	      }

	      _get$1(_getPrototypeOf$1(CheckListItem.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }]);

	  return CheckListItem;
	}(ListItem);

	var css_248z$1 = ".mfc-checklistbox {\r\n    display: inline-block;\r\n    position: relative;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    outline: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mfc-checklistbox>ul {\r\n    position: relative;\r\n    list-style-type: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    overflow: hidden;\r\n    display: flex;\r\n}\r\n\r\n.mfc-checklistbox.mfc-checklistbox-horizontal {\r\n    /* width:100%;*/\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-checklistbox.mfc-checklistbox-vertical {\r\n    /* height:100%;   */\r\n    overflow-y: auto;\r\n}\r\n\r\n.mfc-checklistbox.mfc-checklistbox-horizontal>ul {\r\n    height: 100%;\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-checklistbox.mfc-checklistbox-vertical>ul {\r\n    flex-direction: column;\r\n}\r\n\r\n.mfc-checklistbox .mfc-listview-item.mfc-selected {\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.mfc-checklistbox .mfc-listview-item.mfc-disabled {\r\n    opacity: 0.65;\r\n    cursor: not-allowed;\r\n}\r\n\r\n.mfc-checklistbox .mfc-listview-item input.mfc-hidden+a {\r\n    margin-left: 4px;\r\n}";
	styleInject(css_248z$1);

	function _createSuper$3(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$3(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$3() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a list of check-box items.
	* @augments ListContainer
	*/

	var CheckListBox = /*#__PURE__*/function (_ListContainer) {
	  inherits(CheckListBox, _ListContainer);

	  var _super = _createSuper$3(CheckListBox);

	  /**
	   * Initializes a new instance of the CheckListBox class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function CheckListBox(element) {
	    var _this;

	    classCallCheck(this, CheckListBox);

	    _this = _super.call(this, element, null, CheckListBox);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(300);
	    _this._itemSize = common.Unit.pixel(30);
	    _this._focusable = true;
	    _this._allowAutoSearch = true;
	    _this._mode = CheckListBoxType.List;
	    _this._multiple = true;
	    _this._values = new Map();
	    _this._valueChanging = new controls.EventDispatcher();
	    _this._valueChanged = new controls.EventDispatcher();
	    return _this;
	  }
	  /**
	  * Control.draw override.
	  */


	  createClass(CheckListBox, [{
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(CheckListBox.prototype), "draw", this).call(this);

	      this._element.tabIndex = 0;
	      controls.DomUtils.addCssClass(this._element, "mfc-checklistbox");
	      controls.DomUtils.setCssClass(this._element, "mfc-checklistbox-vertical", this.orientation == Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-checklistbox-horizontal", this.orientation != Orientation.Vertical);
	      var content = document.createElement("ul");

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "itemChecked",
	    value: function itemChecked(value) {
	      if (typeof this.value === "undefined" || this.value == null) return false;

	      if (this.mode == CheckListBoxType.Flags) {
	        if (value == 0) return this.value == 0;
	        return (this.value & value) == value;
	      } else {
	        return this.value instanceof Array ? this.value.indexOf(value) > -1 : this.value == value;
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "resetList",
	    value: function resetList(recreate) {
	      var _this2 = this;

	      if (recreate != false) {
	        this.items.clear();
	        var totalKeys = 0;
	        this.values.forEach(function (value, key) {
	          var item = new CheckListItem(value);
	          item.data = {
	            key: key,
	            value: value
	          };
	          item.checkable = _this2.showChecks;
	          item.checked = _this2.itemChecked(key);

	          _this2.items.add(item);

	          totalKeys += key;
	        });

	        if (this.mode == CheckListBoxType.Flags && this.items.count()) {
	          var allItem = this.items.last();

	          if (allItem.data.key == totalKeys - allItem.data.key) {
	            allItem.data.all = true;
	          }
	        }
	      } else {
	        this.items.forEach(function (item) {
	          return item.checked = _this2.itemChecked(item.data.key);
	        });
	      }
	    }
	    /**
	    * Gets the bits value corresponding to the checked items.
	    * @private
	    */

	  }, {
	    key: "valuesToBits",
	    value: function valuesToBits() {
	      var selection = this.items.items().map(function (item) {
	        if (item.element.querySelector("input:checked") && !item.data.all) return item.data.key;
	      });
	      if (this.mode == CheckListBoxType.Flags) return selection.reduce(function (total, selected, i) {
	        return total + (selected || 0);
	      }, 0);else return selection.filter(function (v) {
	        return v != undefined;
	      });
	    }
	    /**
	    * Gets the array of keys corresponding to the checked items.
	    * @private
	    */

	  }, {
	    key: "getValuesArray",
	    value: function getValuesArray() {
	      var selection = this.items.items().map(function (item) {
	        if (item.element.querySelector("input:checked")) return item.data.key;
	      });
	      return selection.filter(function (v) {
	        return v != undefined;
	      });
	    }
	  }, {
	    key: "refreshValue",
	    value: function refreshValue() {
	      if (this.mode == CheckListBoxType.Flags) this.value = this.valuesToBits();else this.value = this.getValuesArray();
	    }
	    /**
	    * Gets or sets the mode of the control.
	    * @type {CheckListBoxType} 
	    * @summary One of the CheckListBoxType enumeration values.
	    */

	  }, {
	    key: "mode",
	    get: function get() {
	      return this._mode;
	    },
	    set: function set(value) {
	      this._mode = value;
	      this.resetList();
	    }
	    /**
	    * Gets or sets the dictionary of items, displayed in this control.
	    * @type {Map} 
	    * @summary The dictionary of items.
	    */

	  }, {
	    key: "values",
	    get: function get() {
	      return this._values;
	    },
	    set: function set(value) {
	      this._values = value;
	      this.resetList();
	    }
	    /**
	    * Gets or sets the value of this control.
	    * @type {Array} 
	    * @summary The array of selected items' keys.
	    */

	  }, {
	    key: "value",
	    get: function get() {
	      return this._value;
	    },
	    set: function set(value) {
	      if (this.onValueChanging(this._value, value)) {
	        var oldValue = this._value;
	        this._value = value;
	        this.resetList(false);
	        this.onValueChanged(oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether multiple items can be checked.
	    * @type {Boolean} 
	    * @summary True if multiple items can be checked, otherwise false.
	    */

	  }, {
	    key: "multiple",
	    get: function get() {
	      return this._multiple;
	    },
	    set: function set(value) {
	      if (this._multiple != value) {
	        var oldValue = this._multiple;
	        this._multiple = value;
	        this.onPropertyChanged('multiple', oldValue, value);
	      }
	    }
	    /**
	    * Gets a value indicating whether to show check-boxes
	    * @type {Boolean} 
	    * @private
	    */

	  }, {
	    key: "showChecks",
	    get: function get() {
	      return this.multiple;
	    }
	    /**
	    * Handles the click event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemClick",
	    value: function onItemClick(sender, args) {
	      if (this.multiple) {
	        if (this.mode == CheckListBoxType.Flags && sender.data.key == 0) {
	          sender.checked = !sender.checked;
	          this.items.items().forEach(function (item) {
	            if (item.data.key) item.control.checked = !sender.checked;
	          });
	        } else if (this.mode == CheckListBoxType.Flags && sender.data.all) {
	          sender.checked = !sender.checked;
	          this.items.items().forEach(function (item) {
	            item.control.checked = item.data.key > 0 && sender.checked;
	          });
	        } else {
	          sender.checked = !sender.checked;
	        }
	      } else {
	        this.items.items().forEach(function (item) {
	          return item.control.checked = false;
	        });
	        sender.checked = true;
	      }

	      if (this.mode == CheckListBoxType.Flags) this.value = this.valuesToBits();else this.value = this.getValuesArray();
	    }
	    /**
	    * Raised when the control value is changing.
	    * @event valueChanging
	    * @type {EventDispatcher}
	    * @property {CheckListBox} sender
	    * @property {ValueChangingEventArgs} args
	    */

	  }, {
	    key: "valueChanging",
	    get: function get() {
	      return this._valueChanging;
	    }
	    /**
	    * Raises the valueChanging event.
	    * @private
	    */

	  }, {
	    key: "onValueChanging",
	    value: function onValueChanging(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangingEventArgs(oldValue, newValue);
	      this.valueChanging.raiseEvent(this, args);
	      return !args.cancel;
	    }
	    /**
	    * Raised when the control value is changed.
	    * @event valueChanged
	    * @type {EventDispatcher}
	    * @property {CheckListBox} sender
	    * @property {ValueChangedEventArgs} args
	    */

	  }, {
	    key: "valueChanged",
	    get: function get() {
	      return this._valueChanged;
	    }
	    /**
	    * Raises the valueChanged event.
	    * @private
	    */

	  }, {
	    key: "onValueChanged",
	    value: function onValueChanged(oldValue, newValue) {
	      if (!this.loaded) return true;
	      var args = new ValueChangedEventArgs(oldValue, newValue);

	      this._valueChanged.raiseEvent(this, args);
	    }
	    /**
	    * ListContainer.onPropertyChanged override.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      if (name == "orientation") {
	        if (newValue == Orientation.Vertical) {
	          this._defaultWidth = common.Unit.pixel(200);
	          this._defaultHeight = common.Unit.pixel(300);
	        } else {
	          this._defaultWidth = common.Unit.pixel(300);
	          this._defaultHeight = common.Unit.pixel(200);
	        }
	      }

	      if (name === "multiple") {
	        this.resetList();
	      }

	      _get$1(_getPrototypeOf$1(CheckListBox.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
	    }
	  }, {
	    key: "onKeyDown",
	    value: function onKeyDown(e) {
	      _get$1(_getPrototypeOf$1(CheckListBox.prototype), "onKeyDown", this).call(this, e);

	      var code = e.which || e.keyCode;

	      if (code == 32) {
	        if (this._activeItem) {
	          this.onItemClick(this._activeItem);
	        }

	        return controls.DomUtils.eventHandled(e, true);
	      }
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$1);
	      shadow.adoptedStyleSheets = [controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new CheckListBox(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return CheckListBox;
	}(ListContainer);

	function _createSuper$2(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$2(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$2() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an input control, that displays a drop-down list of check-box items.
	* @augments Picker
	*/

	var CheckListPicker = /*#__PURE__*/function (_Picker) {
	  inherits(CheckListPicker, _Picker);

	  var _super = _createSuper$2(CheckListPicker);

	  /**
	   * Initializes a new instance of the CheckListPicker class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   */
	  function CheckListPicker(element) {
	    var _this;

	    classCallCheck(this, CheckListPicker);

	    _this = _super.call(this, element, "div", CheckListPicker);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(30);
	    _this.scrollable = true;
	    _this.list = new CheckListBox();
	    _this.list.width = _this.list.height = common.Unit.percentage(100);
	    _this.list.allowMultipleSelection = false;
	    _this.dropdown.content = _this.list;

	    _this._valueChangingHandler = function (sender, args) {
	      _this.onValueChanging(args.oldValue, args.newValue);

	      return args.cancel;
	    };

	    _this._valueChangedHandler = function (sender, args) {
	      return _this.onValueChanged(args.oldValue, args.newValue);
	    };

	    return _this;
	  }
	  /**
	   * Picker.detach override.
	   */


	  createClass(CheckListPicker, [{
	    key: "detach",
	    value: function detach() {
	      this.list.valueChanging.removeEventListener(this._valueChangingHandler);
	      this.list.valueChanged.removeEventListener(this._valueChangedHandler);

	      _get$1(_getPrototypeOf$1(CheckListPicker.prototype), "detach", this).call(this);
	    }
	    /**
	    * Picker.attach override.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      _get$1(_getPrototypeOf$1(CheckListPicker.prototype), "attach", this).call(this);

	      this.list.valueChanging.addEventListener(this._valueChangingHandler);
	      this.list.valueChanged.addEventListener(this._valueChangedHandler);
	    }
	    /**
	    * Picker.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(CheckListPicker.prototype), "draw", this).call(this);

	      controls.DomUtils.addCssClass(this._element, "mfc-checklistpicker");
	      return this._element;
	    }
	    /**
	    * Gets the bits value as string.
	    * @private
	    */

	  }, {
	    key: "updateValue",
	    value:
	    /**
	    * Updates the display value.
	    * @private
	    */
	    function updateValue() {
	      var _this2 = this;

	      var values;

	      if (this.mode == CheckListBoxType.Flags) {
	        values = CheckListPicker.bitsValues(this.value, this.values);
	      } else {
	        values = CheckListPicker.keysValues(this.value, this.values);
	      }

	      this.element.innerHTML = "";
	      values.forEach(function (value, key) {
	        var span = document.createElement("span");
	        span.innerText = value;
	        span.data = key;
	        span.addEventListener("click", _this2.onSpanClick.bind(_this2));

	        _this2.element.appendChild(span);
	      });
	    }
	  }, {
	    key: "validateInput",
	    value:
	    /**
	    * Validates keyboard input.
	    * @private
	    */
	    function validateInput(e) {
	      var code = e.which || e.keyCode;

	      if (this.dropdown.visible) {
	        if (code == 13) {
	          if (this.list.activeItem) {
	            //this.value = this.list.activeItem.data;
	            this.dropdown.hide();
	          }
	        } else if (code == 27) {
	          this.dropdown.hide();
	        } else this.list.onKeyDown(e);

	        return false;
	      }

	      return true;
	    }
	    /**
	    * Gets the picker value as a string.
	    * @type {String} 
	    * @summary The string value.
	    */

	  }, {
	    key: "displayValue",
	    get: function get() {
	      if (this.value == null) return '';
	      return CheckListPicker.getStringValue(this.mode, this.values, this.value);
	    }
	    /**
	    * Gets or sets the dictionary of items, displayed in this control.
	    * @type {Map} 
	    * @summary The dictionary of items.
	    */

	  }, {
	    key: "values",
	    get: function get() {
	      return this.list.values;
	    },
	    set: function set(value) {
	      this.list.values = value;
	    }
	    /**
	    * Gets or sets the value of this control.
	    * @type {Array} 
	    * @summary The array of selected items' keys.
	    */

	  }, {
	    key: "value",
	    get: function get() {
	      return this.list.value;
	    },
	    set: function set(value) {
	      this.list.value = value;
	      if (this.loaded) this.updateValue();
	    }
	    /**
	    * Gets or sets the size of the dropdown items.
	    * @type {Unit} 
	    * @summary The size.
	    */

	  }, {
	    key: "itemSize",
	    get: function get() {
	      return this.list.itemSize;
	    },
	    set: function set(value) {
	      if (this.list.itemSize != value) {
	        this.list.itemSize = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether multiple items can be checked.
	    * @type {Boolean} 
	    * @summary True if multiple items can be checked, otherwise false.
	    */

	  }, {
	    key: "multiple",
	    get: function get() {
	      return this.list.multiple;
	    },
	    set: function set(value) {
	      this.list.multiple = value;
	    }
	    /**
	    * Gets or sets the mode of the control.
	    * @type {CheckListBoxType} 
	    * @summary One of the CheckListBoxType enumeration values.
	    */

	  }, {
	    key: "mode",
	    get: function get() {
	      return this.list.mode;
	    },
	    set: function set(value) {
	      this.list.mode = value;
	    }
	    /**
	    * Picker.closeOnChange override.
	    */

	  }, {
	    key: "closeOnChange",
	    get: function get() {
	      return !this.multiple;
	    }
	  }, {
	    key: "onFocus",
	    value: function onFocus(e) {}
	  }, {
	    key: "onBlur",
	    value: function onBlur(e) {}
	  }, {
	    key: "onValueChanged",
	    value: function onValueChanged(oldValue, newValue) {
	      _get$1(_getPrototypeOf$1(CheckListPicker.prototype), "onValueChanged", this).call(this, oldValue, newValue);

	      this.updateValue();
	    }
	  }, {
	    key: "onSpanClick",
	    value: function onSpanClick(e) {
	      var item = this.list.items.find(function (x) {
	        return x.data.key == e.target.data;
	      });

	      if (item) {
	        item.checked = false;
	        this.list.refreshValue();
	      }
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(css_248z$c);
	      var pickersheet = new CSSStyleSheet();
	      pickersheet.replace(css_248z$2);
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z$1);
	      shadow.adoptedStyleSheets = [uisheet, pickersheet, controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new CheckListPicker(div);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "bitsToString",
	    value: function bitsToString(bits, values) {
	      var vals = toConsumableArray(values.entries()).map(function (b) {
	        if ((bits & b[0]) === b[0]) return b[1];
	      });

	      return vals.filter(function (v) {
	        return v != undefined;
	      }).toString();
	    }
	    /**
	    * Gets the keys value as string.
	    * @private
	    */

	  }, {
	    key: "keysToString",
	    value: function keysToString(keys, values) {
	      if (keys instanceof Array) {
	        var vals = toConsumableArray(values.entries()).map(function (b) {
	          if (keys.indexOf(b[0]) > -1) return b[1];
	        });

	        return vals.filter(function (v) {
	          return v != undefined;
	        }).toString();
	      } else return values.get(keys);
	    }
	    /**
	    * Gets the bits value as map.
	    * @private
	    */

	  }, {
	    key: "bitsValues",
	    value: function bitsValues(bits, values) {
	      var vals = toConsumableArray(values.entries()).map(function (b) {
	        if ((bits & b[0]) === b[0]) return b;
	      });

	      var valuesMap = new Map(vals.filter(function (v) {
	        return v != undefined;
	      }));

	      if (valuesMap.size > 1 && valuesMap.get(0)) {
	        valuesMap.delete(0);
	      }

	      return valuesMap;
	    }
	    /**
	    * Gets the keys value as map.
	    * @private
	    */

	  }, {
	    key: "keysValues",
	    value: function keysValues(keys, values) {
	      if (keys instanceof Array) {
	        var vals = toConsumableArray(values.entries()).map(function (b) {
	          if (keys.indexOf(b[0]) > -1) return b;
	        });

	        return new Map(vals.filter(function (v) {
	          return v != undefined;
	        }));
	      } else return new Map([[keys, [values.get(keys)]]]);
	    }
	  }, {
	    key: "getStringValue",
	    value: function getStringValue(mode, value, values) {
	      var values;

	      if (mode == CheckListBoxType.Flags) {
	        values = CheckListPicker.bitsValues(value, values);
	      } else {
	        values = CheckListPicker.keysValues(value, values);
	      }

	      return toConsumableArray(values.values()).toString();
	    }
	  }]);

	  return CheckListPicker;
	}(Picker);

	/**
	* @namespace MindFusion.Common.UI
	*/
	var g = typeof window !== "undefined" ? window : global;
	/**
	* @class Implements registration of web components.
	*/

	var WebComponents = /*#__PURE__*/function () {
	  function WebComponents() {
	    classCallCheck(this, WebComponents);
	  }

	  createClass(WebComponents, null, [{
	    key: "register",
	    value:
	    /**
	    * Registers the controls in the package as web components.
	    */
	    function register() {
	      if (!common.UIControl.mindfusionWebComponents) common.WebComponents.register();
	      common.UIControl.isRegistering = true;

	      if (g.customElements != undefined) {
	        if (g.customElements.get('mindfusion-checklistbox') == undefined) g.customElements.define('mindfusion-checklistbox', CheckListBox);
	        if (g.customElements.get('mindfusion-dropdown') == undefined) g.customElements.define('mindfusion-dropdown', DropDown);
	        if (g.customElements.get('mindfusion-tooltip') == undefined) g.customElements.define('mindfusion-tooltip', Tooltip);
	        if (g.customElements.get('mindfusion-toolstrip') == undefined) g.customElements.define('mindfusion-toolstrip', ToolStrip);
	        if (g.customElements.get('mindfusion-checklistpicker') == undefined) g.customElements.define('mindfusion-checklistpicker', CheckListPicker);
	        if (g.customElements.get('mindfusion-listview') == undefined) g.customElements.define('mindfusion-listview', ListView);
	        if (g.customElements.get('mindfusion-imagepicker') == undefined) g.customElements.define('mindfusion-imagepicker', ImagePicker);
	        if (g.customElements.get('mindfusion-menu') == undefined) g.customElements.define('mindfusion-menu', Menu);
	        if (g.customElements.get('mindfusion-tabstrip') == undefined) g.customElements.define('mindfusion-tabstrip', TabStrip);
	        if (g.customElements.get('mindfusion-tabcontrol') == undefined) g.customElements.define('mindfusion-tabcontrol', TabControl);
	        if (g.customElements.get('mindfusion-treeview') == undefined) g.customElements.define('mindfusion-treeview', TreeView);
	        if (g.customElements.get('mindfusion-window') == undefined) g.customElements.define('mindfusion-window', Window);
	        if (g.customElements.get('mindfusion-windowhost') == undefined) g.customElements.define('mindfusion-windowhost', WindowHost);
	        if (g.customElements.get('mindfusion-dayview') == undefined) g.customElements.define('mindfusion-dayview', DayView);
	        if (g.customElements.get('mindfusion-monthview') == undefined) g.customElements.define('mindfusion-monthview', MonthView);
	        if (g.customElements.get('mindfusion-yearview') == undefined) g.customElements.define('mindfusion-yearview', YearView);
	        if (g.customElements.get('mindfusion-decadeview') == undefined) g.customElements.define('mindfusion-decadeview', DecadeView);
	        if (g.customElements.get('mindfusion-calendarview') == undefined) g.customElements.define('mindfusion-calendarview', Calendar);
	        if (g.customElements.get('mindfusion-datetimepicker') == undefined) g.customElements.define('mindfusion-datetimepicker', DateTimePicker);
	      }

	      common.UIControl.isRegistering = false;
	    }
	  }]);

	  return WebComponents;
	}();

	var css_248z = ".mfc-accordion {\r\n    display: inline-block;\r\n    position: relative;\r\n    border-width: 1px;\r\n    border-style: solid;\r\n    background-color: #fff;\r\n    outline: none;\r\n    box-sizing: border-box;\r\n    /*scrollbar-gutter: stable;*/\r\n}\r\n\r\n.mfc-accordion>ul {\r\n    position: relative;\r\n    list-style-type: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    display: flex;\r\n}\r\n\r\n.mfc-accordion.mfc-accordion-horizontal {\r\n    /* width:100%;*/\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-accordion.mfc-accordion-vertical {\r\n    /* height:100%;   */\r\n    overflow-y: auto;\r\n}\r\n\r\n.mfc-accordion.mfc-accordion-horizontal>ul {\r\n    height: 100%;\r\n    overflow-x: auto;\r\n}\r\n\r\n.mfc-accordion.mfc-accordion-vertical>ul {\r\n    flex-direction: column;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item:not(.mfc-expanded) .mfc-templateditem {\r\n    display: none;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item.mfc-selected {\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item.mfc-disabled {\r\n    opacity: 0.65;\r\n    cursor: not-allowed;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item .mfc-accordionitem-header {\r\n    display: flex;\r\n    position: relative;\r\n    white-space: nowrap;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    user-select: none;\r\n    -moz-user-select: -moz-none;\r\n    display: flex;\r\n    align-items: center;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item .mfc-accordionitem-header>a {\r\n    text-decoration: none;\r\n    flex: 1 1 auto;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item .mfc-accordionitem-header img {\r\n    width: auto;\r\n    height: 100%;\r\n    margin: auto 0;\r\n    pointer-events: none;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item .mfc-treenode-image {\r\n    position: absolute;\r\n    right: 4px;\r\n    width: 16px;\r\n    height: 16px;\r\n    display: inline-block;\r\n    margin-right: 4px;\r\n    background-image: url(\"icons/b_small.png\");\r\n    background-position: -96px 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.mfc-accordion .mfc-listview-item.mfc-expanded .mfc-treenode-image {\r\n    transform: rotate(180deg) translateY(-8px);\r\n}";
	styleInject(css_248z);

	function _createSuper$1(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$1(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct$1() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Represents an item in an accordion control.
	* @augments ListItem
	*/

	var AccordionItem = /*#__PURE__*/function (_ListItem) {
	  inherits(AccordionItem, _ListItem);

	  var _super = _createSuper$1(AccordionItem);

	  /**
	  * Initializes a new instance of the AccordionItem class.
	  * @constructor
	  * @param {String} [title] The display text of this item.
	  */
	  function AccordionItem(title) {
	    var _this;

	    classCallCheck(this, AccordionItem);

	    _this = _super.call(this, title);
	    _this._interactive = false;
	    _this._expanded = true;
	    _this.expandable = true;
	    _this.iconPosition = IconPosition.Left;
	    _this._itemToggling = new controls.EventDispatcher();
	    _this._itemToggle = new controls.EventDispatcher();
	    return _this;
	  }

	  createClass(AccordionItem, [{
	    key: "headerElement",
	    get: function get() {
	      return this.element.querySelector(".mfc-accordionitem-header");
	    }
	    /**
	    * Draws the item.
	    * @returns {HTMLElement} The item DOM element.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      var b = document.createElement("li");
	      if (this.tooltip) b.title = this.tooltip;
	      if (this.dataIndex != undefined) b.setAttribute("data-index", this.dataIndex);
	      controls.DomUtils.addCssClass(b, "mfc-listview-item");
	      if (this.cssClass) controls.DomUtils.addCssClass(b, this.cssClass);
	      var w = document.createElement("div");
	      b.appendChild(w);
	      var h = document.createElement("div");
	      controls.DomUtils.addCssClass(h, "mfc-accordionitem-header");
	      var s = this.size.isEmpty ? this.parent.itemSize : this.size;
	      if (this.parent.orientation == Orientation.Vertical) h.style.height = s.toString();else h.style.width = s.toString();

	      if (this.title && this.iconPosition == IconPosition.Right) {
	        var t = document.createElement("a");
	        t.innerText = this.title;
	        h.appendChild(t);
	      }

	      if (this.imageSrc) {
	        var img = document.createElement("img");
	        img.src = this.imageSrc;
	        img.style.maxHeight = s.toString();
	        img.style.maxWidth = s.toString();
	        h.appendChild(img);
	      }

	      if (this.title && this.iconPosition == IconPosition.Left) {
	        var t = document.createElement("a");
	        t.innerText = this.title;
	        h.appendChild(t);
	      }

	      var image = document.createElement("div");
	      controls.DomUtils.addCssClass(image, "mfc-treenode-image");
	      h.appendChild(image);
	      w.appendChild(h);

	      if (this.template) {
	        var c = this.drawContent();
	        if (this.tooltip) c.title = this.tooltip;
	        w.appendChild(c);
	      }

	      this._element = b;
	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);
	      controls.DomUtils.setCssClass(this._element, "mfc-disabled", !this.enabled);
	      controls.DomUtils.setCssClass(this._element, "mfc-selected", this.selected);
	      controls.DomUtils.setCssClass(this._element, "mfc-expanded", this.expanded);
	      this.raiseDraw();
	      return b;
	    }
	    /**
	    * Gets or sets a value indicating whether this item is expanded.
	    * @type {Boolean} 
	    * @summary True if the items is expanded, otherwise false.
	    */

	  }, {
	    key: "expanded",
	    get: function get() {
	      return this._expanded;
	    },
	    set: function set(value) {
	      //if (this._expanded != value) {
	      var oldValue = this._expanded;
	      this._expanded = value;
	      controls.DomUtils.setCssClass(this._element, "mfc-expanded", this.expanded);
	      this.onPropertyChanged('expanded', oldValue, value); //}
	    }
	    /**
	    * Handles the click event.
	    * @private
	    */

	  }, {
	    key: "onClick",
	    value: function onClick(e) {
	      _get$1(_getPrototypeOf$1(AccordionItem.prototype), "onClick", this).call(this, e);

	      if (this.enabled && this.expandable) {
	        var target = e.target;

	        if (this.parent.toggleMode == ToggleMode.HeaderClick && controls.DomUtils.isChildOf(target, this.headerElement) || this.parent.toggleMode == ToggleMode.IconClick && target.classList.contains("mfc-treenode-image")) {
	          if (this.raiseToggling(e)) {
	            this.expanded = !this.expanded;
	            this.raiseToggle();
	          }
	        }
	      }
	    }
	    /**
	    * Raises the toggle event.
	    * @private
	    */

	  }, {
	    key: "raiseToggling",
	    value: function raiseToggling(e) {
	      var args = new InteractionEventArgs(e, InteractionType.Toggle);

	      this._itemToggling.raiseEvent(this, args);

	      return !args.cancel;
	    }
	    /**
	     * Raised when the item is being expanded or collapsed.
	     * @private
	     */

	  }, {
	    key: "itemToggling",
	    get: function get() {
	      return this._itemToggling;
	    }
	    /**
	    * Raises the toggle event.
	    * @private
	    */

	  }, {
	    key: "raiseToggle",
	    value: function raiseToggle() {
	      this._itemToggle.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the item is expanded or collapsed.
	     * @private
	     */

	  }, {
	    key: "itemToggle",
	    get: function get() {
	      return this._itemToggle;
	    }
	  }]);

	  return AccordionItem;
	}(ListItem);

	function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

	function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
	/**
	* @class Displays a list of collapsible panels.
	* @augments ListContainer
	*/

	var Accordion = /*#__PURE__*/function (_ListContainer) {
	  inherits(Accordion, _ListContainer);

	  var _super = _createSuper(Accordion);

	  /**
	   * Initializes a new instance of the Accordion class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated DOM element.
	   */
	  function Accordion(element) {
	    var _this;

	    classCallCheck(this, Accordion);

	    _this = _super.call(this, element, null, Accordion);
	    _this._defaultWidth = common.Unit.pixel(200);
	    _this._defaultHeight = common.Unit.pixel(300);
	    _this._orientation = Orientation.Vertical;
	    _this._toggleMode = ToggleMode.HeaderClick;
	    _this._expandMode = ExpandMode.Single;
	    _this._itemToggling = new controls.EventDispatcher();

	    _this._itemTogglingHandler = function (sender, args) {
	      _this.onItemToggling(sender, args);
	    };

	    _this._itemToggle = new controls.EventDispatcher();

	    _this._itemToggleHandler = function (sender, args) {
	      _this.onItemToggle(sender, args);
	    };

	    return _this;
	  }
	  /**
	  * ListContainer.detachItem override.
	  * @private
	  */


	  createClass(Accordion, [{
	    key: "detachItem",
	    value: function detachItem(item) {
	      item._itemToggling.removeEventListener(this._itemTogglingHandler);

	      item._itemToggle.removeEventListener(this._itemToggleHandler);

	      _get$1(_getPrototypeOf$1(Accordion.prototype), "detachItem", this).call(this, item);
	    }
	    /**
	    * ListContainer.attachItem override.
	    * @private
	    */

	  }, {
	    key: "attachItem",
	    value: function attachItem(item) {
	      item._itemToggling.addEventListener(this._itemTogglingHandler);

	      item._itemToggle.addEventListener(this._itemToggleHandler);

	      _get$1(_getPrototypeOf$1(Accordion.prototype), "attachItem", this).call(this, item);

	      if (this.expandMode == ExpandMode.Single) this.collapseItems(this.items, this.items.last());
	    }
	    /**
	    * Control.draw override.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      _get$1(_getPrototypeOf$1(Accordion.prototype), "draw", this).call(this);

	      this._element.tabIndex = 0;
	      controls.DomUtils.addCssClass(this._element, "mfc-accordion");
	      controls.DomUtils.setCssClass(this._element, "mfc-accordion-vertical", this.orientation == Orientation.Vertical);
	      controls.DomUtils.setCssClass(this._element, "mfc-accordion-horizontal", this.orientation != Orientation.Vertical);
	      var content = document.createElement("ul");

	      this._element.appendChild(content);

	      for (var i = 0, l = this.items.count(); i < l; i++) {
	        content.appendChild(this.items.items()[i].draw());
	      }

	      return this._element;
	    }
	    /**
	    * Toggles the expanded mode of the specified items.
	    * @param {AccordionItem | Array | List} [items] The item(s) to expand or collapse,
	    * or unspecified to toggle all items.
	    * @param {Boolean} [expand]
	    * @param {AccordionItem} [exclude]
	    */

	  }, {
	    key: "toggleItems",
	    value: function toggleItems(items, expand, exclude) {
	      var ci = items || this.items.items();
	      if (items instanceof AccordionItem) ci = [items];
	      if (items instanceof commonCollections.List) ci = items.items();

	      for (var i = 0; i < ci.length; i++) {
	        if (exclude != undefined && ci[i] == exclude) continue;
	        ci[i].expanded = expand != undefined ? expand : !ci[i].expanded;
	      }
	    }
	    /**
	    * Expands the specified items.
	    * @param {AccordionItem | Array | List} [items] The item(s) to expand, 
	    * or unspecified to expand all items.
	    */

	  }, {
	    key: "expandItems",
	    value: function expandItems(items) {
	      this.toggleItems(items, true);
	    }
	    /**
	    * Collapses the specified items.
	    * @param {AccordionItem | Array | List} [items] The item(s) to collapse,
	    * or unspecified to collapse all items.
	    * @param {AccordionItem} [exclude]
	    */

	  }, {
	    key: "collapseItems",
	    value: function collapseItems(items, exclude) {
	      this.toggleItems(items, false, exclude);
	    }
	    /**
	    * Gets the list of currently expanded items.
	    * @type {List} 
	    * @summary the list of expanded items.
	    */

	  }, {
	    key: "expandedItems",
	    get: function get() {
	      return new commonCollections.List(this.items.filter(function (i) {
	        return i.expanded;
	      }));
	    }
	    /**
	    * Gets an array of indices of expanded items.
	    * @private
	    */

	  }, {
	    key: "expandedItemsIndices",
	    get: function get() {
	      return this.items.items().filter(function (i) {
	        return i.expanded;
	      }).map(function (i) {
	        return i.dataIndex;
	      });
	    }
	    /**
	    * Gets or sets a value indicating how items expand/collapse will be triggered.
	    * @type {ToggleMode} 
	    * @summary A member of the ToggleMode enumeration.
	    */

	  }, {
	    key: "toggleMode",
	    get: function get() {
	      return this._toggleMode;
	    },
	    set: function set(value) {
	      if (this._toggleMode != value) {
	        this._toggleMode = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether multiple items can be expanded.
	    * @type {ExpandMode} 
	    * @summary A member of the ExpandMode enumeration.
	    */

	  }, {
	    key: "expandMode",
	    get: function get() {
	      return this._expandMode;
	    },
	    set: function set(value) {
	      if (this._expandMode != value) {
	        this._expandMode = value;
	      }
	    }
	    /**
	    * Raised when an item is being expanded or collapsed.
	    * @event itemToggling
	    * @type {EventDispatcher}
	    * @property {Accordion} sender
	    * @property {InteractionEventArgs} args
	    */

	  }, {
	    key: "itemToggling",
	    get: function get() {
	      return this._itemToggling;
	    }
	    /**
	     * Raised when an item is expanded or collapsed.
	     * @event itemToggle
	     * @type {EventDispatcher}
	     * @property {Accordion} sender
	     * @property {ItemEventArgs} args
	     */

	  }, {
	    key: "itemToggle",
	    get: function get() {
	      return this._itemToggle;
	    }
	    /**
	    * Handles the toggling event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemToggling",
	    value: function onItemToggling(item, args) {
	      if (this.expandMode == ExpandMode.Single) {
	        this.collapseItems(this.items, item);
	      }

	      this._itemToggling.raiseEvent(item, args);

	      return !args.cancel;
	    }
	    /**
	    * Handles the toggle event in a child item.
	    * @private
	    */

	  }, {
	    key: "onItemToggle",
	    value: function onItemToggle(item) {
	      this._itemToggle.raiseEvent(this, new ItemEventArgs(item));
	    }
	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      common.UIControl.isRegistering = false;
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var controlsheet = new CSSStyleSheet();
	      controlsheet.replace(css_248z);
	      shadow.adoptedStyleSheets = [controlsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.getAttribute('style');
	      this.removeAttribute('style');
	      div.id = this.getAttribute("id");
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = new Accordion(div);
	      view.shadowParent = shadow;
	    }
	  }]);

	  return Accordion;
	}(ListContainer);

	exports.Accordion = Accordion;
	exports.AccordionItem = AccordionItem;
	exports.Calendar = Calendar;
	exports.CheckListBox = CheckListBox;
	exports.CheckListBoxType = CheckListBoxType;
	exports.CheckListItem = CheckListItem;
	exports.CheckListPicker = CheckListPicker;
	exports.ConfirmDialog = ConfirmDialog;
	exports.DateTimePicker = DateTimePicker;
	exports.DateTimePickerMode = DateTimePickerMode;
	exports.DateTimeView = DateTimeView;
	exports.DayView = DayView;
	exports.DecadeView = DecadeView;
	exports.Dialogs = Dialogs;
	exports.DomRenderer = DomRenderer;
	exports.ImagePicker = ImagePicker;
	exports.InfoDialog = InfoDialog;
	exports.InputDialog = InputDialog;
	exports.InteractionType = InteractionType;
	exports.ListContainer = ListContainer;
	exports.ListItem = ListItem;
	exports.ListView = ListView;
	exports.Menu = Menu;
	exports.MenuItem = MenuItem;
	exports.ModalResult = ModalResult;
	exports.MonthView = MonthView;
	exports.Orientation = Orientation;
	exports.Picker = Picker;
	exports.PickerButtonStyle = PickerButtonStyle;
	exports.TabControl = TabControl;
	exports.TabPage = TabPage;
	exports.TabStrip = TabStrip;
	exports.TabsScrollMode = TabsScrollMode;
	exports.TemplatedDialog = TemplatedDialog;
	exports.TimeUnit = TimeUnit;
	exports.ToggleMode = ToggleMode;
	exports.ToolStrip = ToolStrip;
	exports.ToolStripItem = ToolStripItem;
	exports.ToolStripItemType = ToolStripItemType;
	exports.ToolStripMenuItem = ToolStripMenuItem;
	exports.Tooltip = Tooltip;
	exports.TooltipPosition = TooltipPosition;
	exports.TooltipTrigger = TooltipTrigger;
	exports.TreeNode = TreeNode;
	exports.TreeView = TreeView;
	exports.ValidationState = ValidationState;
	exports.WebComponents = WebComponents;
	exports.Window = Window;
	exports.WindowHost = WindowHost;
	exports.WindowState = WindowState;
	exports.YearView = YearView;
	exports.listviewcss = css_248z$a;
	exports.pickercss = css_248z$2;
	exports.tabcontrolcss = css_248z$5;
	exports.tabstripcss = css_248z$6;
	exports.toolstripcss = css_248z$7;
	exports.uicss = css_248z$c;

	Object.defineProperty(exports, '__esModule', { value: true });

})));
