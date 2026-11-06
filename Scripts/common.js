(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/drawing')) :
	typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/drawing'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Common = {}), global.MindFusion.Controls, global.MindFusion.Drawing));
}(this, (function (exports, controls, drawing) { 'use strict';

	/**
	* @namespace MindFusion.Common
	*/
	/**
	 * Copyright (c) 2015-2022, MindFusion LLC - Bulgaria.
	 *
	 * This source code is provided to you as part of the MindFusion software components
	 * package you have purchased. You may use the source code to trace and/or fix
	 * problems or customize the library as needed for your application. To get permission
	 * to use the source code in any other way, please contact us at support@mindfusion.eu.
	 */
	/**
	* @class Creates a timer, that is called in each frame while it is active.
	*/
	var AnimationTimer = /** @class */ (function () {
	    function AnimationTimer(callback, autoStart) {
	        this.callback = callback;
	        if (autoStart == false)
	            return;
	        this.start();
	    }
	    AnimationTimer.prototype.stop = function () {
	        if (window["requestAnimationFrame"])
	            window.cancelAnimationFrame(this.timer);
	        else
	            this.timer = clearTimeout(this.timer);
	    };
	    AnimationTimer.prototype.start = function () {
	        if (!this.callback)
	            throw new Error("callback has not been set");
	        if (window["requestAnimationFrame"])
	            this.timer = window.requestAnimationFrame(this.callback);
	        else
	            this.timer = setTimeout(this.callback, 1000 / 60);
	    };
	    AnimationTimer.prototype.repeat = function () {
	        this.start();
	    };
	    return AnimationTimer;
	}());

	/******************************************************************************
	Copyright (c) Microsoft Corporation.

	Permission to use, copy, modify, and/or distribute this software for any
	purpose with or without fee is hereby granted.

	THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
	REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
	AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
	INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
	LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
	OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
	PERFORMANCE OF THIS SOFTWARE.
	***************************************************************************** */
	/* global Reflect, Promise */

	var extendStatics = function(d, b) {
	    extendStatics = Object.setPrototypeOf ||
	        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
	        function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
	    return extendStatics(d, b);
	};

	function __extends(d, b) {
	    if (typeof b !== "function" && b !== null)
	        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
	    extendStatics(d, b);
	    function __() { this.constructor = d; }
	    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
	}

	/**
	* @namespace MindFusion.Common
	*/
	/**
	* Describes an action that triggered a INotifyCollectionChanged.collectionChanged event.
	 * @enum {Number}
	* @name NotifyCollectionChangedAction
	*/
	exports.NotifyCollectionChangedAction = void 0;
	(function (NotifyCollectionChangedAction) {
	    /**
	    * Item was added to the collection.
	    */
	    NotifyCollectionChangedAction[NotifyCollectionChangedAction["Add"] = 0] = "Add";
	    /**
	    * One or more items were removed from the collection.
	    */
	    NotifyCollectionChangedAction[NotifyCollectionChangedAction["Remove"] = 1] = "Remove";
	    /**
	    * The contents of the collection changed dramatically.
	    */
	    NotifyCollectionChangedAction[NotifyCollectionChangedAction["Reset"] = 2] = "Reset";
	})(exports.NotifyCollectionChangedAction || (exports.NotifyCollectionChangedAction = {}));
	/** @class */ ((function (_super) {
	    __extends(EmptyEventArgs, _super);
	    /** Initializes a new instance of the EmptyEventArgs class. */
	    function EmptyEventArgs() {
	        return _super.call(this) || this;
	    }
	    return EmptyEventArgs;
	})(controls.EventArgs));
	/** @class */ ((function (_super) {
	    __extends(ElapsedEventArgs, _super);
	    /** Initializes a new instance of the ElapsedEventArgs class. */
	    function ElapsedEventArgs() {
	        return _super.call(this) || this;
	    }
	    return ElapsedEventArgs;
	})(controls.EventArgs));
	/**
	* @class Provides data for PropertyChanged events.
	*/
	var PropertyChangedEventArgs = /** @class */ (function (_super) {
	    __extends(PropertyChangedEventArgs, _super);
	    /** Initializes a new instance of the PropertyChangedEventArgs class. */
	    function PropertyChangedEventArgs(propertyName) {
	        var _this = _super.call(this) || this;
	        _this.m_propertyName = propertyName;
	        return _this;
	    }
	    Object.defineProperty(PropertyChangedEventArgs.prototype, "propertyName", {
	        /**
	        * Gets the name of the property that changed.
	        * @type {String}
	        * @summary The name of the property.
	        */
	        get: function () {
	            return this.m_propertyName;
	        },
	        enumerable: false,
	        configurable: true
	    });
	    return PropertyChangedEventArgs;
	}(controls.EventArgs));
	/**
	* @class Provides data for CollectionChanged events.
	*/
	var NotifyCollectionChangedEventArgs = /** @class */ (function (_super) {
	    __extends(NotifyCollectionChangedEventArgs, _super);
	    /**
	    * Initializes a new instance of the NotifyCollectionChangedEventArgs class.
	    * @param {NotifyCollectionChangedAction} action The action that caused the event.
	    * @param {Array} [changes] The items affected by the change.
	    * @param {Number} [index] The index where the change occurred.
	    */
	    function NotifyCollectionChangedEventArgs(action, changes, index) {
	        var _this = _super.call(this) || this;
	        _this.m_action = action;
	        if (changes == null && index == null && action != exports.NotifyCollectionChangedAction.Reset)
	            throw new Error();
	        if (action == exports.NotifyCollectionChangedAction.Add) {
	            _this.m_newItems = changes;
	        }
	        else {
	            _this.m_oldItems = changes;
	        }
	        _this.m_index = index;
	        return _this;
	    }
	    Object.defineProperty(NotifyCollectionChangedEventArgs.prototype, "action", {
	        /**
	        * Gets the action that caused the vent.
	        * @type {NotifyCollectionChangedAction}
	        * @summary The action that caused the event.
	        */
	        get: function () { return this.m_action; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(NotifyCollectionChangedEventArgs.prototype, "oldItems", {
	        /**
	        * Gets a list of the items affected by a Remove action.
	        * @type {Array}
	        * @summary The list of affected items.
	        */
	        get: function () { return this.m_oldItems; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(NotifyCollectionChangedEventArgs.prototype, "newItems", {
	        /**
	        * Gets the list of new items involved in the change.
	        * @type {Array}
	        * @summary The list of involed items.
	        */
	        get: function () { return this.m_newItems; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(NotifyCollectionChangedEventArgs.prototype, "index", {
	        /**
	        * Gets index where the change occurred.
	        * @type {Number}
	        * @summary The index.
	        */
	        get: function () {
	            return this.m_index;
	        },
	        enumerable: false,
	        configurable: true
	    });
	    return NotifyCollectionChangedEventArgs;
	}(controls.EventArgs));
	/**
	* @class Provides data for CollectionChanging events.
	*/
	var NotifyCollectionChangingEventArgs = /** @class */ (function (_super) {
	    __extends(NotifyCollectionChangingEventArgs, _super);
	    /**
	    * Initializes a new instance of the NotifyCollectionChangingEventArgs class.
	    * @param {NotifyCollectionChangedAction} action The action that caused the event.
	    * @param {Array} [changes] The items affected by the change.
	    * @param {Number} [index] The index where the change occurred.
	    */
	    function NotifyCollectionChangingEventArgs(action, changes, index) {
	        var _this = _super.call(this) || this;
	        _this.m_action = action;
	        if (changes == null && index == null && action != exports.NotifyCollectionChangedAction.Reset)
	            throw new Error();
	        if (action == exports.NotifyCollectionChangedAction.Add) {
	            _this.m_newItems = changes;
	        }
	        else if (action == exports.NotifyCollectionChangedAction.Remove) {
	            _this.m_oldItems = changes;
	        }
	        return _this;
	    }
	    Object.defineProperty(NotifyCollectionChangingEventArgs.prototype, "action", {
	        /**
	        * Gets the action that caused the event.
	        * @type {NotifyCollectionChangedAction}
	        * @summary The action that caused the event.
	        */
	        get: function () { return this.m_action; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(NotifyCollectionChangingEventArgs.prototype, "oldItems", {
	        /**
	        * Gets a list of the items affected by a Remove action.
	        * @type {Array}
	        * @summary	The list of affected items.
	        */
	        get: function () { return this.m_oldItems; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(NotifyCollectionChangingEventArgs.prototype, "newItems", {
	        /**
	        * Gets the list of new items involved in the change.
	        * @type {Array}
	        * @summary The list of involed items.
	        */
	        get: function () { return this.m_newItems; },
	        enumerable: false,
	        configurable: true
	    });
	    /**
	    * Gets a value indicating whether to allow the current operation.
	    * @returns {Boolean} true to cancel the operation; otherwise, false.
	    */
	    NotifyCollectionChangingEventArgs.prototype.getCancel = function () {
	        return this.m_cancel;
	    };
	    /**
	    * Sets a value indicating whether to allow the current operation.
	    * @param {Boolean} value true to cancel the operation; otherwise, false.
	    */
	    NotifyCollectionChangingEventArgs.prototype.setCancel = function (value) {
	        this.m_cancel = value;
	    };
	    return NotifyCollectionChangingEventArgs;
	}(controls.CancelEventArgs));
	/**
	* @class Provides data for PropertyValueChanged events.
	*/
	var PropertyEventArgs = /** @class */ (function (_super) {
	    __extends(PropertyEventArgs, _super);
	    /**
	    * Initlializes a new instance of the PropertyEventArgs class.
	    * @param {String} propertyName The name of the property that changed.
	    * @param {Object} oldValue The old value of the property.
	    * @param {Object} newValue The new value of the property.
	    */
	    function PropertyEventArgs(propertyName, oldValue, newValue) {
	        var _this = _super.call(this) || this;
	        _this.m_propertyName = propertyName;
	        _this.m_oldValue = oldValue;
	        _this.m_newValue = newValue;
	        return _this;
	    }
	    Object.defineProperty(PropertyEventArgs.prototype, "propertyName", {
	        /**
	        * Gets the name of the property that changed.
	        * @type {String}
	        * @summary	The property name.
	        */
	        get: function () { return this.m_propertyName; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(PropertyEventArgs.prototype, "oldValue", {
	        /**
	        * Gets the value of the property before the change.
	        * @type {Object}
	        * @summary	The value before the change.
	        */
	        get: function () { return this.m_oldValue; },
	        enumerable: false,
	        configurable: true
	    });
	    Object.defineProperty(PropertyEventArgs.prototype, "newValue", {
	        /**
	        * Gets the current value of the property.
	        * @type {Object}
	        * @summary	The value after the change.
	        */
	        get: function () { return this.m_newValue; },
	        enumerable: false,
	        configurable: true
	    });
	    return PropertyEventArgs;
	}(controls.EventArgs));

	/**
	* @namespace MindFusion.Common
	*/
	/**
	 * Copyright (c) 2015-2022, MindFusion LLC - Bulgaria.
	 *
	 * This source code is provided to you as part of the MindFusion software components
	 * package you have purchased. You may use the source code to trace and/or fix
	 * problems or customize the library as needed for your application. To get permission
	 * to use the source code in any other way, please contact us at support@mindfusion.eu.
	 */
	/**
	* @class Executes a callback function after a set interval.
	*/
	var Timer = /** @class */ (function () {
	    function Timer(callback, interval, autoRepeat) {
	        this.callback = callback;
	        this.interval = interval || 0;
	        this.autoRepeat = autoRepeat || false;
	    }
	    Timer.prototype.start = function () {
	        if (this.autoRepeat)
	            this.timer = setInterval(this.callback, this.interval);
	        else
	            this.timer = setTimeout(this.callback, this.interval);
	    };
	    Timer.prototype.stop = function () {
	        if (this.autoRepeat)
	            clearInterval(this.timer);
	        else
	            clearTimeout(this.timer);
	    };
	    return Timer;
	}());

	function _classCallCheck(instance, Constructor) {
	  if (!(instance instanceof Constructor)) {
	    throw new TypeError("Cannot call a class as a function");
	  }
	}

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
	  if (superClass) _setPrototypeOf(subClass, superClass);
	}

	function _getPrototypeOf(o) {
	  _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
	    return o.__proto__ || Object.getPrototypeOf(o);
	  };
	  return _getPrototypeOf(o);
	}

	function _setPrototypeOf(o, p) {
	  _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
	    o.__proto__ = p;
	    return o;
	  };

	  return _setPrototypeOf(o, p);
	}

	function _isNativeReflectConstruct() {
	  if (typeof Reflect === "undefined" || !Reflect.construct) return false;
	  if (Reflect.construct.sham) return false;
	  if (typeof Proxy === "function") return true;

	  try {
	    Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
	    return true;
	  } catch (e) {
	    return false;
	  }
	}

	function _assertThisInitialized(self) {
	  if (self === void 0) {
	    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	  }

	  return self;
	}

	function _possibleConstructorReturn(self, call) {
	  if (call && (typeof call === "object" || typeof call === "function")) {
	    return call;
	  }

	  return _assertThisInitialized(self);
	}

	function _createSuper(Derived) {
	  var hasNativeReflectConstruct = _isNativeReflectConstruct();

	  return function _createSuperInternal() {
	    var Super = _getPrototypeOf(Derived),
	        result;

	    if (hasNativeReflectConstruct) {
	      var NewTarget = _getPrototypeOf(this).constructor;

	      result = Reflect.construct(Super, arguments, NewTarget);
	    } else {
	      result = Super.apply(this, arguments);
	    }

	    return _possibleConstructorReturn(this, result);
	  };
	}

	/** 
	* @namespace MindFusion.Common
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
	* @class Generates unique ids.
	 */
	var IdGenerator = /*#__PURE__*/function () {
	  function IdGenerator() {
	    _classCallCheck(this, IdGenerator);
	  }

	  _createClass(IdGenerator, null, [{
	    key: "generate",
	    value:
	    /**
	     * Generates a new id that starts with the specified prefix.
	     * @param {String} prefix A prefix to insert at the beginning of the identifier.
	     * @returns {String} A string containing the generated identifier.
	     */
	    function generate(prefix) {
	      var result, i, j;
	      result = '';

	      for (j = 0; j < 32; j++) {
	        if (j == 8 || j == 12 || j == 16 || j == 20) result = result + '-';
	        i = Math.floor(Math.random() * 16).toString(16).toLowerCase();
	        result = result + i;
	      }

	      this._guid = prefix + result;
	      return this._guid;
	    }
	  }]);

	  return IdGenerator;
	}();

	/** 
	* @namespace MindFusion.Common
	*/

	/**
	* @class Represents a length measurement.
	* @property {Number} value The unit value.
	* @property {UnitType} type The unit type.
	* @property {Boolean} isEmpty Gets a value representing whether this Unit instance has a set value.
	**/
	var Unit = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the Unit class.
	   * @constructor
	      * @param {Number} [value] The value of the unit.
	      * @param {UnitType} [type] The type of the unit.
	   */
	  function Unit(value, type) {
	    _classCallCheck(this, Unit);

	    this.value = typeof value === "undefined" ? 0 : value;
	    this.type = type || UnitType.Pixel;
	  }
	  /**
	  * Gets a value representing whether this Unit instance has a set value.
	   * @type {Boolean}
	   * @summary true if the Unit's value is null, or false otherwise.
	  */


	  _createClass(Unit, [{
	    key: "isEmpty",
	    get: function get() {
	      return this.value == null;
	    }
	    /**
	     * Returns a string representation of this Unit.
	        * @returns {String} The string representation.
	     */

	  }, {
	    key: "toString",
	    value: function toString() {
	      if (this.value == null) return "";
	      var t = "px";
	      if (this.type === UnitType.Percent) t = "%";
	      return (this.value || 0) + t;
	    }
	    /**
	     * Creates a Unit instance from a string representation.
	        * @param {String} value The string representation of the unit.
	        * @returns {Unit} The new Unit, or null if the string is invalid.
	     */

	  }], [{
	    key: "parse",
	    value: function parse(value) {
	      if (value == "") return Unit.empty();
	      if (value.indexOf("%") > -1) return new Unit(parseFloat(value), UnitType.Percent);
	      if (isNaN(parseInt(value))) return null;
	      return new Unit(parseInt(value), UnitType.Pixel);
	    }
	    /**
	     * Creates a Unit instance with the specified value and UnitType.Pixel.
	        * @param {Number} value The value of the unit.
	        * @returns {Unit} The new Unit.
	     */

	  }, {
	    key: "pixel",
	    value: function pixel(value) {
	      return new Unit(value, UnitType.Pixel);
	    }
	    /**
	     * Creates a Unit instance with the specified value and UnitType.Percent.
	        * @param {Number} value The value of the unit.
	        * @returns {Unit} The new Unit.
	     */

	  }, {
	    key: "percentage",
	    value: function percentage(value) {
	      return new Unit(value, UnitType.Percent);
	    }
	    /**
	     * Creates an empty Unit instance.
	        * @returns {Unit} The new Unit.
	     */

	  }, {
	    key: "empty",
	    value: function empty() {
	      return new Unit(null);
	    }
	  }]);

	  return Unit;
	}();
	/**
	 * Specifies a unit of measurement.
	 * @enum {Number}
	 */

	var UnitType = {
	  /**
	   * The measurement is in pixels.
	   */
	  Pixel: 1,

	  /**
	   * The measurement is a percentage relative to the parent element.
	   */
	  Percent: 2
	};

	/** 
	* @namespace MindFusion.Common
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
	 * Specifies a control state.
	 * @enum {Number}
	 */
	var ControlState = {
	  /**
	   * The control is loaded and ready for interaction.
	   */
	  Loaded: 0,

	  /**
	   * The control is unloaded.
	   */
	  Unloaded: 1
	};

	/**
	* @class A base class for UI controls.
	* @augments Control
	*/

	var UIControl = /*#__PURE__*/function (_Control) {
	  _inherits(UIControl, _Control);

	  var _super = _createSuper(UIControl);

	  /**
	   * Initializes a new instance of the UIControl class.
	   * @constructor
	   * @param {HTMLElement} [element] The control's associated Dom element.
	   * @param {String} [tagName] The tag name of the element.
	   * @param {Type} [componentType] The type of the component.
	   */
	  function UIControl(element, tagName, componentType) {
	    var _this;

	    _classCallCheck(this, UIControl);

	    _this = _super.call(this, element, componentType || UIControl); // var result = this;
	    // if (Control.mindfusionWebComponents)
	    //     result = Reflect.construct(g.HTMLElement, [], componentType || UIControl);

	    if (element) _this._element = element;else {
	      if (!UIControl.isRegistering) {
	        _this._element = document.createElement(tagName || "div");
	        _this._element.id = "MFC" + IdGenerator.generate("");
	        _this._freeElement = true;
	      }
	    }
	    _this.Dom = {};
	    _this._visible = true;
	    _this._enabled = true;
	    _this._focusable = false;
	    _this._left = new Unit(0);
	    _this._top = new Unit(0);
	    _this._width = Unit.empty();
	    _this._height = Unit.empty();
	    _this._cssClasses = [];
	    _this._theme = undefined; // Events

	    _this._controlLoad = new controls.EventDispatcher();
	    _this._controlUnload = new controls.EventDispatcher();
	    _this._propertyChanged = new controls.EventDispatcher();
	    _this._focus = new controls.EventDispatcher();
	    _this._controlState = ControlState.Unloaded;

	    _this.mouseDownHandler = function (e) {
	      return _this.onMouseDown(e);
	    };

	    _this.keyDownHandler = function (e) {
	      return _this.onKeyDown(e);
	    };

	    _this.unloadHandler = function (e) {
	      return _this.dispose(e);
	    };

	    if (_this._element) UIControl.registerControl(_this._element.id, _assertThisInitialized(_this));
	    return _possibleConstructorReturn(_this, _assertThisInitialized(_this));
	  }

	  _createClass(UIControl, [{
	    key: "maxIndex",
	    get: function get() {
	      return 0;
	    }
	    /**
	    * Disposes the control.
	    * @remarks Detaches control event handlers and removes its element from the DOM, if it was internally created.
	    */

	  }, {
	    key: "dispose",
	    value: function dispose() {
	      if (this.loaded) this.detach();
	      controls.Control.MindFusionControls.delete(this._element.id);

	      if (this.element) {
	        if (this._freeElement) controls.DomUtils.removeNode(this.element, this.element.parentNode); // else
	        //      this.element.innerHTML = "";
	      }

	      window.removeEventListener("unload", this.unloadHandler);
	    }
	  }, {
	    key: "getElement",
	    value: function getElement() {
	      if (this.shadowParent) {
	        var element = this.shadowParent.querySelector("#" + this._element.id);
	        if (element) return element;
	      }

	      var shadowParent = controls.DomUtils.hasShadowParent(this._element);

	      if (shadowParent) {
	        var element = shadowParent.querySelector("#" + this._element.id);
	        if (element) return element;
	      }

	      var element = document.querySelector("#" + this._element.id);
	      if (element) return element;
	      return this._element;
	    }
	  }, {
	    key: "findElement",
	    value: function findElement(id) {
	      function check(node) {
	        if (node.id == id) {
	          return node;
	        }

	        if (node.shadowRoot) node = node.shadowRoot;

	        for (var i = 0; i < node.childNodes.length; i++) {
	          check(node.childNodes[i]);
	        }

	        return node;
	      }

	      var node = document;
	      check(node);
	    }
	    /**
	    * Returns a reference to the control DOM element.
	    * @type {HTMLElement}
	    * @summary A reference to the control DOM element.
	    */

	  }, {
	    key: "element",
	    get: function get() {
	      return this.getElement();
	    }
	    /**
	    * Attach control event handlers.
	    */

	  }, {
	    key: "attach",
	    value: function attach() {
	      this._element.addEventListener('mousedown', this.mouseDownHandler);

	      this._element.addEventListener('keydown', this.keyDownHandler);

	      this.raiseControlLoad();
	      this.resetOverlay();
	    }
	    /**
	    * Detach control event handlers.
	    */

	  }, {
	    key: "detach",
	    value: function detach() {
	      this.Dom = {};

	      this._element.removeEventListener('mousedown', this.mouseDownHandler);

	      this._element.removeEventListener('keydown', this.keyDownHandler);

	      this.raiseControlUnload();
	    }
	    /**
	    * Draws the control.
	    * @returns {HTMLElement} The control DOM element.
	    */

	  }, {
	    key: "draw",
	    value: function draw() {
	      this._element.innerHTML = "";
	      if (!this.left.isEmpty) this._element.style.left = this.left.toString();
	      if (!this.top.isEmpty) this._element.style.top = this.top.toString();

	      if (!this.width.isEmpty) {
	        if (this.width != 'auto') this._element.style.width = this.width.toString();
	      } else if (this._defaultWidth && !this._defaultWidth.isEmpty) this._element.style.width = this._defaultWidth.toString();

	      if (!this.height.isEmpty) {
	        if (this.height != 'auto') this._element.style.height = this.height.toString();
	      } else if (this._defaultHeight && !this._defaultHeight.isEmpty) this._element.style.height = this._defaultHeight.toString();

	      if (this.theme) controls.DomUtils.addCssClass(this._element, this.theme);
	      if (this.cssClass) controls.DomUtils.addCssClass(this._element, this.cssClass);

	      for (var i = 0; i < this.cssClasses.length; i++) {
	        controls.DomUtils.addCssClass(this._element, this.cssClasses[i]);
	      }

	      controls.DomUtils.setCssClass(this._element, "mfc-hidden", !this.visible);

	      this._messenger.message(this);

	      return this._element;
	    }
	    /**
	    * Draws the control and prepares it for user interaction.
	    */

	  }, {
	    key: "render",
	    value: function render() {
	      if (this.loaded) this.detach();
	      this.draw();
	      this.attach();
	    }
	    /**
	    * Toggles the disabled overlay.
	    * @private
	    */

	  }, {
	    key: "resetOverlay",
	    value: function resetOverlay() {
	      if (this.enabled && !this.disabledOverlay) {
	        return;
	      }

	      if (!this.enabled) {
	        var overlay = document.createElement("div");
	        overlay.className = 'mfc-overlay-disabled';
	        overlay.style.zIndex = +this.maxIndex + 1;
	        this.element.appendChild(overlay);
	        this.disabledOverlay = overlay;
	      } else {
	        this.element.removeChild(this.disabledOverlay);
	        delete this.disabledOverlay;
	      }
	    }
	  }, {
	    key: "changeCursor",
	    value: function changeCursor(value) {
	      var d = document.documentElement;

	      if (value) {
	        if (d.className.indexOf('mfp-cursor-' + value) === -1) d.className += 'mfp-cursor-' + value;
	      } else {
	        var cursors = ['mfp-cursor-move', 'mfp-cursor-n-resize', 'mfp-cursor-w-resize', 'mfp-cursor-not-allowed'];

	        for (var i = 0; i < cursors.length; i++) {
	          if (d.className.indexOf(cursors[i]) > -1) d.className = d.className.replace(cursors[i], '');
	        }
	      }
	    }
	    /**
	    * Sets the X-coordinate of the location of this control.
	    * @param {Object} value An object representing the X-coordinate of the control's location.
	    */

	  }, {
	    key: "setLeft",
	    value: function setLeft(value) {
	      this.left = Unit.parse(value.toString());
	    }
	    /**
	    * Sets the Y-coordinate of the location of this control.
	    * @param {Object} value An object representing the Y-coordinate of the control's location.
	    */

	  }, {
	    key: "setTop",
	    value: function setTop(value) {
	      this.top = Unit.parse(value.toString());
	    }
	    /**
	    * Sets the width of this control.
	    * @param {Object} value An object representing the width of the control.
	    */

	  }, {
	    key: "setWidth",
	    value: function setWidth(value) {
	      this.width = Unit.parse(value.toString());
	    }
	    /**
	    * Sets the height of this control.
	    * @param {Object} value An object representing the height of the control.
	    */

	  }, {
	    key: "setHeight",
	    value: function setHeight(value) {
	      this.height = Unit.parse(value.toString());
	    }
	    /**
	    * Sets the control bounds.
	    * @private
	    */

	  }, {
	    key: "setBounds",
	    value: function setBounds(left, top, width, height) {
	      if (left != undefined) this.left = left.toString();
	      if (top != undefined) this.top = top.toString();
	      if (width != undefined) this.width = width.toString();
	      if (height != undefined) this.height = height.toString();
	    }
	  }, {
	    key: "copySettings",
	    value: function copySettings(settings) {
	      if (settings instanceof Map) settings = controls.DomUtils.mapToObject(settings);
	      Object.assign(this, settings);
	    }
	    /**
	    * Gets a value indicating whether this control is loaded and ready for interaction.
	    * @type {Boolean}
	    * @summary true if the control is loaded, or false otherwise.
	    */

	  }, {
	    key: "loaded",
	    get: function get() {
	      return this._controlState == ControlState.Loaded;
	    }
	    /**
	    * Gets or sets the visibility of this control.
	    * @type {Boolean}
	    * @summary true if the control is visible, or false otherwise.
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

	        if (this.loaded) {
	          controls.DomUtils.setCssClass(this.element, "mfc-hidden", !this._visible);
	        }

	        this.onPropertyChanged('visible', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether user interactions are allowed for this control.
	    * @type {Boolean}
	    * @summary true if user interactions are allowed, or false otherwise.
	    */

	  }, {
	    key: "enabled",
	    get: function get() {
	      return this._enabled;
	    },
	    set: function set(value) {
	      this._enabled = value;

	      if (this.loaded) {
	        var oldValue = this._enabled;
	        this.resetOverlay();
	        this.onPropertyChanged('enabled', oldValue, value);
	      }
	    }
	    /**
	    * Gets the bounds of this control.
	    * @type {Rect}
	    * @summary The bounds.
	    */

	  }, {
	    key: "bounds",
	    get: function get() {
	      var b = controls.DomUtils.getBounds(this.element);
	      return new drawing.Rect(b.x, b.y, b.width, b.height);
	    }
	    /**
	    * Gets the bounding rect of this control.
	    * @type {Rect}
	    * @summary The bounding rect.
	    */

	  }, {
	    key: "rect",
	    get: function get() {
	      var b = controls.DomUtils.getBounds(this.element);
	      return new drawing.Rect(0, 0, b.width, b.height);
	    }
	    /**
	    * Gets or sets the width of this control.
	    * @type {Unit}
	    * @summary The width.
	    */

	  }, {
	    key: "width",
	    get: function get() {
	      return this._width;
	    },
	    set: function set(value) {
	      if (this._width != value) {
	        this._width = value;

	        if (this.loaded) {
	          this.element.style.width = value.toString();
	        }
	      }
	    }
	    /**
	    * Gets or sets the height of this control.
	    * @type {Unit}
	    * @summary The height.
	    */

	  }, {
	    key: "height",
	    get: function get() {
	      return this._height;
	    },
	    set: function set(value) {
	      if (this._height != value) {
	        this._height = value;

	        if (this.loaded) {
	          this.element.style.height = value.toString();
	        }
	      }
	    }
	    /**
	    * Gets or sets the X-coordinate of the location of this control.
	    * @type {Unit}
	    * @summary The X-coordinate of the control's location.
	    */

	  }, {
	    key: "left",
	    get: function get() {
	      return this._left;
	    },
	    set: function set(value) {
	      if (this._left != value) {
	        this._left = value;

	        if (this.loaded) {
	          this.element.style.left = value.toString();
	        }
	      }
	    }
	    /**
	    * Gets or sets the Y-coordinate of the location of this control.
	    * @type {Unit}
	    * @summary The Y-coordinate of the control's location.
	    */

	  }, {
	    key: "top",
	    get: function get() {
	      return this._top;
	    },
	    set: function set(value) {
	      if (this._top != value) {
	        this._top = value;

	        if (this.loaded) {
	          this.element.style.top = value.toString();
	        }
	      }
	    }
	    /**
	    * Gets or sets an object holding custom data.
	    * @type {Object}
	    * @summary The custom data.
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
	    * Gets or sets the current theme of the control.
	    * @type {String}
	    * @summary The current theme. 
	    */

	  }, {
	    key: "theme",
	    get: function get() {
	      return this._theme != undefined ? this._theme : controls.ThemeManager.currentTheme;
	    },
	    set: function set(value) {
	      var oldValue = this._theme;
	      this._theme = value;

	      if (this.loaded) {
	        controls.DomUtils.removeCssClass(this.element, oldValue);
	        controls.DomUtils.addCssClass(this.element, value);
	      }

	      if (value) {
	        // web comps
	        var shadowParent = this.shadowParent;
	        if (!shadowParent) shadowParent = controls.DomUtils.hasShadowParent(this.element);

	        if (shadowParent) {
	          //var links = shadowParent.querySelectorAll("link");
	          //[...links].forEach(l => { if  l.parentNode.removeChild(l); );
	          var link = document.createElement("link");
	          link.href = this.themesPath + this._theme + ".css";
	          link.rel = "stylesheet";
	          shadowParent.appendChild(link);
	        }
	      }

	      this.onPropertyChanged('theme', oldValue, value);
	      this.themeChanged(oldValue, value);
	    }
	    /**
	    * Gets or sets the path to the control's css themes.
	    * @type {String}
	    * @summary A string specifying the path.
	    * @remarks Only applies to web components.
	    */

	  }, {
	    key: "themesPath",
	    get: function get() {
	      return this._themesPath || "";
	    },
	    set: function set(value) {
	      if (this._themesPath != value) {
	        var oldValue = this._themesPath;
	        this._themesPath = value;
	        this.onPropertyChanged('themesPath', oldValue, value);
	      }
	    }
	    /**
	    * Gets or sets the css class of the control.
	    * @type {String}
	    * @summary The name of the css class of the control.
	    */

	  }, {
	    key: "cssClass",
	    get: function get() {
	      return this._cssClass;
	    },
	    set: function set(value) {
	      var oldValue = this._cssClass;
	      this._cssClass = value;

	      if (this.loaded) {
	        controls.DomUtils.removeCssClass(this.element, oldValue);
	        controls.DomUtils.addCssClass(this.element, value);
	      }
	    }
	  }, {
	    key: "cssClasses",
	    get: function get() {
	      return this._cssClasses;
	    } // Event handlers

	    /**
	    * Handles the mousedown event.
	    * @private
	    */

	  }, {
	    key: "onMouseDown",
	    value: function onMouseDown(e) {
	      if (this._focusable && this.element) this.element.focus();
	      this.raiseFocus();

	      this._messenger.message(this);
	    }
	  }, {
	    key: "onKeyDown",
	    value: function onKeyDown(e) {}
	    /* Events */

	    /**
	    * Raises the controlLoad event.
	    * @private
	    */

	  }, {
	    key: "raiseControlLoad",
	    value: function raiseControlLoad() {
	      this._controlState = ControlState.Loaded;

	      this._controlLoad.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the control is loaded.
	     * @event controlLoad
	     * @type {EventDispatcher}
	     * @property {UIControl} sender
	     * @property {EventArgs} args
	     */

	  }, {
	    key: "controlLoad",
	    get: function get() {
	      return this._controlLoad;
	    }
	    /**
	    * Raises the controlUnload event.
	    * @private
	    */

	  }, {
	    key: "raiseControlUnload",
	    value: function raiseControlUnload() {
	      this._controlState = ControlState.Unloaded;

	      this._controlUnload.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the control is unloaded.
	     * @event controlUnload
	     * @type {EventDispatcher}
	     * @property {UIControl} sender
	     * @property {EventArgs} args
	     */

	  }, {
	    key: "controlUnload",
	    get: function get() {
	      return this._controlUnload;
	    }
	    /**
	    * Raises the focus event.
	    * @private
	    */

	  }, {
	    key: "raiseFocus",
	    value: function raiseFocus() {
	      this._focus.raiseEvent(this, controls.EventArgs.Empty);
	    }
	    /**
	     * Raised when the control is focused.
	     * @event focus
	     * @type {EventDispatcher}
	     * @property {UIControl} sender
	     * @property {EventArgs} args
	     */

	  }, {
	    key: "focus",
	    get: function get() {
	      return this._focus;
	    }
	    /**
	    * Raises the propertyChanged event.
	    * @protected
	    */

	  }, {
	    key: "onPropertyChanged",
	    value: function onPropertyChanged(name, oldValue, newValue) {
	      this._propertyChanged.raiseEvent(this, new PropertyEventArgs(name, oldValue, newValue));
	    }
	  }, {
	    key: "targetElement",
	    get: function get() {
	      var el = document.querySelector(".mfc-attr");
	      if (el) el.parentNode.removeChild(el);
	      el = document.createElement("div");
	      el.classList.add("mfc-attr");
	      document.body.appendChild(el);
	      return el;
	    }
	  }, {
	    key: "mindfusionWebComponents",
	    get: function get() {
	      return controls.Control.mindfusionWebComponents;
	    }
	  }], [{
	    key: "registerControl",
	    value: function registerControl(id, control) {
	      if (!controls.Control.MindFusionControls) controls.Control.MindFusionControls = new Map();
	      window.addEventListener("unload", this.unloadHandler);
	      controls.Control.MindFusionControls.set(id, control);
	    }
	    /**
	    * Returns the control with the specified ID. 
	    * @param {String} id The ID.
	    * @returns {UIControl} The control with the specified ID, if found; otherwise, null.
	    */

	  }, {
	    key: "find",
	    value: function find(id) {
	      try {
	        var control = controls.Control.MindFusionControls.get(id);
	        return control;
	      } catch (err) {
	        return null;
	      }
	    }
	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (JSON) {
	        return JSON.parse(json);
	      } else throw new Error('JSON is undefined.');
	    }
	  }, {
	    key: "toJson",
	    value: function toJson(instance) {
	      if (JSON) {
	        return JSON.stringify(instance);
	      } else throw new Error('JSON is undefined.');
	    }
	  }]);

	  return UIControl;
	}(controls.Control);

	/** 
	* @namespace MindFusion.Common
	*/

	/**
	 * @class Contains helper functions for Dates manipulation.
	 * @private
	 */
	var DateUtils = /*#__PURE__*/function () {
	  function DateUtils() {
	    _classCallCheck(this, DateUtils);
	  }

	  _createClass(DateUtils, null, [{
	    key: "formatDate",
	    value:
	    /**
	    * Formats a Date instance by the specified format string.
	    * @private
	    */
	    function formatDate(date, format, formatInfo) {
	      function LZ(x) {
	        return (x < 0 || x > 9 ? "" : "0") + x;
	      }

	      var dtFormat = formatInfo;
	      var monthN = dtFormat.months.long.slice(0);
	      var monthAbrev = dtFormat.months.short.slice(0);
	      var MONTH_NAMES = (monthN + ',' + monthAbrev).split(',');
	      var DAY_NAMES = (dtFormat.days.long + ',' + dtFormat.days.short).split(',');
	      var amDesignator = dtFormat.dayPeriods.am;
	      var pmDesignator = dtFormat.dayPeriods.pm;
	      format = format + "";
	      var result = "";
	      var i_format = 0;
	      var c = "";
	      var token = "";
	      var y = date.getYear() + "";
	      var M = date.getMonth() + 1;
	      var d = date.getDate();
	      var E = date.getDay();
	      var H = date.getHours();
	      var m = date.getMinutes();
	      var s = date.getSeconds(); // var yyyy, yy, MMM, MM, dd, hh, h, mm, ss, ampm, HH, H, KK, K, kk, k;
	      // Convert real date parts into formatted versions

	      var value = new Object();

	      if (y.length < 4) {
	        y = "" + (y - 0 + 1900);
	      }

	      value["y"] = "" + y;
	      value["yyyy"] = y;
	      value["yy"] = y.substring(2, 4);
	      value["M"] = M;
	      value["MM"] = LZ(M);
	      value["MMMM"] = MONTH_NAMES[M - 1];
	      value["MMM"] = MONTH_NAMES[M + 11];
	      value["d"] = d;
	      value["dd"] = LZ(d);
	      value["ddd"] = DAY_NAMES[E + 7];
	      value["dddd"] = DAY_NAMES[E];
	      value["H"] = H;
	      value["HH"] = LZ(H);

	      if (H == 0) {
	        value["h"] = 12;
	      } else if (H > 12) {
	        value["h"] = H - 12;
	      } else {
	        value["h"] = H;
	      }

	      value["hh"] = LZ(value["h"]);

	      if (H > 11) {
	        value["K"] = H - 12;
	      } else {
	        value["K"] = H;
	      }

	      value["k"] = H + 1;
	      value["KK"] = LZ(value["K"]);
	      value["kk"] = LZ(value["k"]);

	      if (H > 11) {
	        value["tt"] = pmDesignator;
	      } else {
	        value["tt"] = amDesignator;
	      }

	      value["m"] = m;
	      value["mm"] = LZ(m);
	      value["s"] = s;
	      value["ss"] = LZ(s);

	      while (i_format < format.length) {
	        c = format.charAt(i_format);
	        token = "";

	        while (format.charAt(i_format) == c && i_format < format.length) {
	          token += format.charAt(i_format++);
	        }

	        if (value[token] != null) {
	          result = result + value[token];
	        } else {
	          result = result + token;
	        }
	      }

	      return result;
	    }
	    /** 
	    * @remarks This function matches a date string with a format string.
	    * If the date string matches the format string, it returns the 
	    * getTime() of the date. If it does not match, it returns 0.
	    * @private
	    */

	  }, {
	    key: "parseDate",
	    value: function parseDate(dateValue, format, formatInfo) {
	      var zeroTime = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;

	      var _getInt = function _getInt(str, i, minlength, maxlength) {
	        var _isInteger = function _isInteger(val) {
	          var digits = '1234567890';

	          for (var _i = 0; _i < val.length; _i += 1) {
	            if (digits.indexOf(val.charAt(_i)) == -1) {
	              return false;
	            }
	          }

	          return true;
	        };

	        for (var _x = maxlength; _x >= minlength; _x -= 1) {
	          var _token = str.substring(i, i + _x);

	          if (_token.length < minlength) {
	            return null;
	          }

	          if (_isInteger(_token)) {
	            return _token;
	          }
	        }

	        return null;
	      };

	      var dtFormat = formatInfo;
	      var monthN = dtFormat.months.long.slice(0);
	      var monthAbrev = dtFormat.months.short.slice(0);
	      var MONTH_NAMES = (monthN + ',' + monthAbrev).split(',');
	      var DAY_NAMES = (dtFormat.days.long + ',' + dtFormat.days.short).split(',');
	      var amDesignator = dtFormat.dayPeriods.am;
	      var pmDesignator = dtFormat.dayPeriods.pm;
	      dateValue = dateValue + '';
	      format = format + '';
	      var i_val = 0;
	      var i_format = 0;
	      var c = '';
	      var token = '';
	      var x;
	      var y;
	      var now = new Date();
	      var year = now.getFullYear();
	      var month = now.getMonth() + 1;
	      var date = now.getDate();
	      var hh = now.getHours();
	      var mm = now.getMinutes();
	      var ss = now.getSeconds();
	      var ampm = '';

	      if (zeroTime) {
	        hh = 0;
	        mm = 0;
	        ss = 0;
	      }

	      while (i_format < format.length) {
	        // Get next token from format string
	        c = format.charCodeAt(i_format);
	        token = ''; // parse string literals between ''

	        if (c === 39) {
	          while (format.charCodeAt(++i_format) !== 39 && i_format < format.length) {
	            token += format.charAt(i_format);
	          }
	        } else {
	          while (format.charCodeAt(i_format) == c && i_format < format.length) {
	            token += format.charAt(i_format++);
	          }
	        } //  while ((format.charAt(i_format) == c) && (i_format < format.length)) {
	        //     token += format.charAt(i_format++);
	        // }
	        // Extract contents of value based on format token


	        if (token === 'yyyy' || token === 'yy' || token === 'y') {
	          if (token === 'yyyy') {
	            x = 4;
	            y = 4;
	          }

	          if (token === 'yy') {
	            x = 2;
	            y = 2;
	          }

	          if (token === 'y') {
	            x = 2;
	            y = 4;
	          }

	          year = _getInt(dateValue, i_val, x, y);

	          if (year == null) {
	            return 0;
	          }

	          i_val += year.length;

	          if (year.length === 2) {
	            if (year > 70) {
	              year = 1900 + (year - 0);
	            } else {
	              year = 2000 + (year - 0);
	            }
	          }
	        } else if (token === 'MMM' || token === 'NNN') {
	          month = 0;

	          for (var i = 0; i < MONTH_NAMES.length; i++) {
	            var month_name = MONTH_NAMES[i];

	            if (dateValue.substring(i_val, i_val + month_name.length).toLowerCase() == month_name.toLowerCase()) {
	              if (token === 'MMM' || token === 'NNN' && i > 11) {
	                month = i + 1;

	                if (month > 12) {
	                  month -= 12;
	                }

	                i_val += month_name.length;
	                break;
	              }
	            }
	          }

	          if (month < 1 || month > 12) {
	            return 0;
	          }
	        } else if (token === 'EE' || token === 'E') {
	          for (var _i2 = 0; _i2 < DAY_NAMES.length; _i2++) {
	            var day_name = DAY_NAMES[_i2];

	            if (dateValue.substring(i_val, i_val + day_name.length).toLowerCase() == day_name.toLowerCase()) {
	              i_val += day_name.length;
	              break;
	            }
	          }
	        } else if (token === 'MM' || token === 'M') {
	          month = _getInt(dateValue, i_val, token.length, 2);

	          if (month == null || month < 1 || month > 12) {
	            return 0;
	          }

	          i_val += month.length;
	        } else if (token === 'dd' || token === 'd') {
	          date = _getInt(dateValue, i_val, token.length, 2);

	          if (date == null || date < 1 || date > 31) {
	            return 0;
	          }

	          i_val += date.length;
	        } else if (token === 'hh' || token === 'h') {
	          hh = _getInt(dateValue, i_val, token.length, 2);

	          if (hh == null || hh < 1 || hh > 12) {
	            return 0;
	          }

	          i_val += hh.length;
	        } else if (token === 'HH' || token === 'H') {
	          hh = _getInt(dateValue, i_val, token.length, 2);

	          if (hh == null || hh < 0 || hh > 23) {
	            return 0;
	          }

	          i_val += hh.length;
	        } else if (token === 'KK' || token === 'K') {
	          hh = _getInt(dateValue, i_val, token.length, 2);

	          if (hh == null || hh < 0 || hh > 11) {
	            return 0;
	          }

	          i_val += hh.length;
	        } else if (token === 'kk' || token === 'k') {
	          hh = _getInt(dateValue, i_val, token.length, 2);

	          if (hh == null || hh < 1 || hh > 24) {
	            return 0;
	          }

	          i_val += hh.length;
	          hh--;
	        } else if (token === 'mm' || token === 'm') {
	          mm = _getInt(dateValue, i_val, token.length, 2);

	          if (mm == null || mm < 0 || mm > 59) {
	            return 0;
	          }

	          i_val += mm.length;
	        } else if (token === 'ss' || token === 's') {
	          ss = _getInt(dateValue, i_val, token.length, 2);

	          if (ss == null || ss < 0 || ss > 59) {
	            return 0;
	          }

	          i_val += ss.length;
	        } else if (token === 'tt') {
	          var amLen = amDesignator.length;
	          var pmLen = pmDesignator.length;

	          if (pmLen !== 0 || amLen !== 0) {
	            if (dateValue.substring(i_val, i_val + amLen) === amDesignator) {
	              ampm = 'AM';
	              i_val += amLen - 2;
	            } else if (dateValue.substring(i_val, i_val + pmLen) === pmDesignator) {
	              ampm = 'PM';
	              i_val += pmLen - 2;
	            } else {
	              return 0;
	            }

	            i_val += 2;
	          }
	        } else if (token == 't') {
	          if (amDesignator !== '' || pmDesignator !== '') {
	            if (dateValue.substring(i_val, i_val + 1) === amDesignator.substring(0, 1)) {
	              ampm = 'AM';
	            } else if (dateValue.substring(i_val, i_val + 1) === pmDesignator.substring(0, 1)) {
	              ampm = 'PM';
	            } else {
	              return 0;
	            }

	            i_val += 1;
	          }
	        } else {
	          if (dateValue.substring(i_val, i_val + token.length) != token) {
	            return 0;
	          } else {
	            i_val += token.length;
	          }
	        }
	      } // If there are any trailing characters left in the value, it doesn't match


	      if (i_val != dateValue.length) {
	        return 0;
	      } // Is date valid for month?


	      if (month == 2) {
	        // Check for leap year
	        if (year % 4 == 0 && year % 100 != 0 || year % 400 == 0) {
	          // leap year
	          if (date > 29) {
	            return 0;
	          }
	        } else {
	          if (date > 28) {
	            return 0;
	          }
	        }
	      }

	      if (month == 4 || month == 6 || month == 9 || month == 11) {
	        if (date > 30) {
	          return 0;
	        }
	      } // Correct hours value


	      if (hh < 12 && ampm == 'PM') {
	        hh = hh - 0 + 12;
	      } else if (hh > 11 && ampm == 'AM') {
	        hh -= 12;
	      }

	      var newdate = new Date(year, month - 1, date, hh, mm, ss);
	      return newdate.getTime();
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "parseComplete",
	    value: function parseComplete(dateValue, format, formatInfo, isDate) {
	      // sorting callback for dateformat valid strings
	      var sortFormatParts = function sortFormatParts(a, b) {
	        return a.idx - b.idx;
	      }; // checks if a string is an integer


	      var isInt = function isInt(val) {
	        if (val == null || val == '') {
	          return false;
	        }

	        var digits = "1234567890";

	        for (var i = 0; i < val.length; i++) {
	          if (digits.indexOf(val.charAt(i)) == -1) {
	            return false;
	          }
	        }

	        return true;
	      };

	      var isAmPmSymbol = function isAmPmSymbol(val, am, pm) {
	        if (val == '' || am == '') {
	          return false;
	        }

	        if (val == am || val == am.substr(0, 1) || val == pm || val == pm.substr(0, 1)) {
	          return true;
	        }

	        return false;
	      };

	      var dtFormat = formatInfo; // date and time valid separators

	      var dsep = ['/', '.', '-'];
	      var tsep = [':', '.']; // am & pm designators

	      var amDesignator = dtFormat.dayPeriods.am;
	      var pmDesignator = dtFormat.dayPeriods.pm;
	      var dateProcessed = undefined;
	      var ampm = -1; // the reference date

	      var now = new Date();
	      var beacon = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	      var mIsDate = isDate; // split the input to parts separated by a space

	      var tr = dateValue.trim().replace(/\s{2,}/g, ' ');
	      var dateFirst = format.search(/(d+|M+|y+)/) < format.search(/(h+|H+|m+|s+|f+)/);
	      var wvalue = tr.split(' '); // process am or pm or undefined

	      if (amDesignator !== '' && pmDesignator !== '') {
	        if (tr.search(new RegExp('(\\s(' + amDesignator.substr(0, 1) + '|' + amDesignator.replace(/\./g, '\\.') + ')($|\\s))', 'i')) > -1) {
	          ampm = 0;
	        } else if (tr.search(new RegExp('(\\s(' + pmDesignator.substr(0, 1) + '|' + pmDesignator.replace(/\./g, '\\.') + ')($|\\s))', 'i')) > -1) {
	          ampm = 1;
	        }
	      } // process the individual datetime parts


	      for (var i = 0; i < wvalue.length; i++) {
	        var part = wvalue[i]; // do not process am/pm designators

	        if (isAmPmSymbol(part.toLowerCase(), amDesignator, pmDesignator)) {
	          continue;
	        } // check if the part contains illegal chars


	        var cnt = 0;
	        var shouldContinue = false;

	        while (cnt < part.length) {
	          var token = part[cnt++];

	          if (!isInt(token)) {
	            if (dsep.indexOf(token) == -1 && tsep.indexOf(token) == -1) {
	              /*// maybe this is a literal in the format
	              if (format.search(new RegExp(part.replace(/\+/, '\\+').replace(/\./, '\\.'))) == -1) {
	              return 0; 
	              }
	              else { */
	              shouldContinue = true;
	              break; //}
	            }
	          }
	        }

	        if (shouldContinue) {
	          continue;
	        } // determine if the part is a date or a time string


	        if (isDate == null) {
	          if (part.indexOf(tsep[0]) > -1) {
	            mIsDate = false;
	          } else {
	            if (dateProcessed === undefined) {
	              mIsDate = dateFirst;
	            } else {
	              mIsDate = !dateProcessed;
	            }
	          }
	        } // split the date/time part at the delimiter


	        var parts = mIsDate ? part.split(/[\/\.-]+/) : part.split(/[:\.]+/); // process the input format to determine the order of occurrence of separate
	        // format identifiers

	        var idxs = [];

	        if (mIsDate) {
	          idxs.push({
	            idx: format.search(/y{1,4}/g),
	            type: 'year'
	          });
	          idxs.push({
	            idx: format.search(/M{1,4}/g),
	            type: 'month'
	          });
	          idxs.push({
	            idx: format.search(/d{1,4}/g),
	            type: 'day'
	          });
	        } else {
	          if (format.search(/h{1,2}/g) > -1 && amDesignator != '') {
	            var shouldIncludeAmPm = true;
	          }

	          idxs.push({
	            idx: format.search(/h{1,2}/gi),
	            type: 'hour'
	          });
	          idxs.push({
	            idx: format.search(/m{1,2}/g),
	            type: 'minute'
	          });
	          idxs.push({
	            idx: format.search(/s{1,2}/g),
	            type: 'second'
	          });
	          idxs.push({
	            idx: format.search(/f{1,7}/gi),
	            type: 'frac'
	          });
	        } // remove empty entries and sort the map


	        for (var p = idxs.length - 1; p >= 0; p--) {
	          if (idxs[p].idx === -1) {
	            idxs.splice(p, 1);
	          }
	        }

	        idxs.sort(sortFormatParts); // set the corresponding date/time values

	        for (var j = 0, l = parts.length; j < l; j++) {
	          if (idxs[j]) {
	            var type = idxs[j].type;

	            if (isInt(parts[j])) {
	              var p = parseInt(parts[j], 10);

	              switch (type) {
	                case 'year':
	                  if (parts[j].length <= 2) {
	                    p = now.getFullYear().toString().substr(0, 4 - parts[j].length) + parts[j];
	                  }

	                  beacon.setFullYear(p);
	                  break;

	                case 'month':
	                  beacon.setMonth(p - 1);
	                  break;

	                case 'day':
	                  beacon.setDate(p);
	                  break;

	                case 'hour':
	                  var hour = p;

	                  if (p > 24) {
	                    hour = p % 24;
	                  }

	                  if (ampm === 1 && hour < 12) {
	                    beacon.setHours(p + 12);
	                  } else if (ampm === -1 && shouldIncludeAmPm && hour < 12) {
	                    // ambiguous hour value (12 h format w/o specified am/pm designator) 
	                    // results in an invalid input.
	                    return 0;
	                  } else {
	                    beacon.setHours(p);
	                  }

	                  break;

	                case 'minute':
	                  beacon.setMinutes(p);
	                  break;

	                case 'second':
	                  beacon.setSeconds(p);
	                  break;

	                case 'frac':
	                  beacon.setMilliseconds(p);
	                  break;
	              }
	            } else {
	              return 0;
	            }
	          }
	        }

	        dateProcessed = mIsDate;
	      }

	      return beacon.valueOf();
	    }
	  }]);

	  return DateUtils;
	}();

	/** 
	* @namespace MindFusion.Common
	*/
	//  Intl options
	//   weekday: 'narrow' | 'short' | 'long',
	//   era: 'narrow' | 'short' | 'long',
	//   year: 'numeric' | '2-digit',
	//   month: 'numeric' | '2-digit' | 'narrow' | 'short' | 'long',
	//   day: 'numeric' | '2-digit',
	//   hour: 'numeric' | '2-digit',
	//   minute: 'numeric' | '2-digit',
	//   second: 'numeric' | '2-digit',
	//   timeZoneName: 'short' | 'long',
	//   timeZone: 'Asia/Shanghai',
	//   hour12: true | false,
	//   hourCycle: 'h11' | 'h12' | 'h23' | 'h24',
	//   formatMatcher: 'basic' | 'best fit'

	/**
	* @class Provides culture-specific information.
	**/
	var Locale = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the Locale class.
	   * @constructor
	   * @param {String} [id] The string identifier of the locale.
	   */
	  function Locale(id) {
	    _classCallCheck(this, Locale);

	    this._id = id;
	    this._dateSettings = new DateSettings(id);
	  }
	  /**
	  * Gets the string identifier of the locale.
	  * @type {String}
	  * @summary The id.
	  */


	  _createClass(Locale, [{
	    key: "id",
	    get: function get() {
	      return this._id;
	    }
	    /**
	    * Gets the DateSettings object used to hold date-specific information.
	    * @type {DateSettings}
	    * @summary The settings object.
	    */

	  }, {
	    key: "dateSettings",
	    get: function get() {
	      return this._dateSettings;
	    }
	    /**
	    * Gets the DateFormats object used to hold date and time format strings.
	    * @type {DateFormats}
	    * @summary The formats object.
	    */

	  }, {
	    key: "dateFormats",
	    get: function get() {
	      return this._dateSettings.dateFormats;
	    }
	    /**
	    * Gets or sets the dictionary of custom strings.
	    * @type {Object}
	    * @summary The dictionary of custom strings.
	    */

	  }, {
	    key: "strings",
	    get: function get() {
	      return this._strings;
	    },
	    set: function set(value) {
	      this._strings = value;
	    }
	    /**
	     * Deserializes the locale from a JSON string.
	     * @param {String} dateSettingsJson A string containing data for the date settings.
	     */

	  }, {
	    key: "fromJson",
	    value: function fromJson(dateSettingsJson) {
	      this._dateSettings.fromJson(dateSettingsJson);
	    }
	  }], [{
	    key: "fromObject",
	    value: function fromObject(localeObj) {
	      var locale = new Locale(localeObj.locale);
	      locale.dateSettings.copyFrom(localeObj.date);
	      locale.dateSettings.generate();
	      return locale;
	    }
	    /**
	     * Returns a default Locale object.
	     * @returns {Locale} A locale object with default settings.
	     */

	  }, {
	    key: "default",
	    value: function _default() {
	      var locale = new Locale("en");
	      locale.dateSettings.firstDayOfWeek = 0;
	      locale.dateSettings.dateSeparator = "/";
	      locale.dateSettings.timeSeparator = ":";
	      locale.dateSettings.dayPeriodAM = "AM";
	      locale.dateSettings.dayPeriodPM = "PM";
	      locale.dateSettings.dateFormats.shortDate = "MM/d/yyyy";
	      locale.dateSettings.dateFormats.shortTime = "h:mm tt";
	      locale.dateSettings.dateFormats.shortDateTime = "MM/d/yyyy h:mm tt";
	      locale.dateSettings.dateFormats.longDate = "dddd, MMMM dd, yyyy";
	      locale.dateSettings.dateFormats.longTime = "h:mm:ss tt";
	      locale.dateSettings.dateFormats.longDateTime = "dddd, MMMM dd, yyyy h:mm:ss tt";
	      locale.dateSettings.dateFormats.dayMonth = "d/MM";
	      locale.dateSettings.dateFormats.yearMonth = "MMMM, yyyy";
	      locale.dateSettings.generate();
	      return locale;
	    }
	    /**
	     * Creates a Locale from CLDR data.
	     * @param {Object} cldrObj An object containing locale-specific information from the Unicode Common Localization Data Repository.
	     * @returns {Locale} A locale object containing the specified CLDR data.
	     */

	  }, {
	    key: "create",
	    value: function create(cldrObj) {
	      var id = Object.keys(cldrObj.main)[0];
	      var locale = new Locale(id);
	      locale.dateSettings.fromObject(cldrObj);
	      return locale;
	    }
	  }]);

	  return Locale;
	}();
	/**
	* @class Defines properties that allow customization of date-specific information.
	**/

	var DateSettings = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the DateSettings class.
	   * @constructor
	   * @param {String} localeId The string identifier of the locale.
	   */
	  function DateSettings(localeId) {
	    _classCallCheck(this, DateSettings);

	    this._localeId = localeId;
	    this._firstDayOfWeek = 0;
	    this._dateFormats = new DateFormats();
	    this._longMonths = [];
	    this._shortMonths = [];
	    this._narrowMonths = [];
	    this._longDays = [];
	    this._shortDays = [];
	    this._narrowDays = [];
	    this._dayPeriodAM = "";
	    this._dayPeriodPM = "";
	    var s = new Intl.DateTimeFormat(this._localeId, {
	      dateStyle: "short"
	    }).format(new Date());
	    this._dateSeparator = s.match(/\D/)[0].toString();
	    this._timeSeparator = ":";
	  }
	  /**
	  * Deserializes the settings from a JSON string.
	  * @param {String} json A string containing data for the settings.
	  */


	  _createClass(DateSettings, [{
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (json > '') {
	        var obj = JSON.parse(json);
	        this.fromObject(obj);
	      }
	    }
	  }, {
	    key: "fromObject",
	    value: function fromObject(obj) {
	      var calendar = obj.main[this._localeId].dates.calendars.gregorian;
	      this._dateFormats._shortDate = calendar.dateFormats.short;
	      this._dateFormats._shortTime = calendar.timeFormats.short;
	      this._dateFormats._longDate = calendar.dateFormats.long;
	      this._dateFormats._longTime = calendar.timeFormats.long;
	      this._longMonths = Object.keys(calendar.months.format.wide).map(function (m) {
	        return calendar.months.format.wide[m];
	      });
	      this._shortMonths = Object.keys(calendar.months.format.abbreviated).map(function (m) {
	        return calendar.months.format.abbreviated[m];
	      });
	      this._narrowMonths = Object.keys(calendar.months.format.narrow).map(function (m) {
	        return calendar.months.format.narrow[m];
	      });
	      this._longDays = Object.keys(calendar.days.format.wide).map(function (m) {
	        return calendar.days.format.wide[m];
	      });
	      this._shortDays = Object.keys(calendar.days.format.abbreviated).map(function (m) {
	        return calendar.days.format.abbreviated[m];
	      });
	      this._narrowDays = Object.keys(calendar.days.format.narrow).map(function (m) {
	        return calendar.days.format.narrow[m];
	      });
	      this._dayPeriodAM = calendar.dayPeriods.format.narrow.am;
	      this._dayPeriodPM = calendar.dayPeriods.format.narrow.pm;
	    }
	  }, {
	    key: "copyFrom",
	    value: function copyFrom(settings) {
	      this._dateFormats = settings.dateFormats;
	      this._firstDayOfWeek = settings.firstDayOfWeek;
	      this._dayPeriods = settings.dayPeriods;
	    }
	  }, {
	    key: "generate",
	    value: function generate() {
	      var date = new Date(new Date().getFullYear(), 0, 1);

	      for (var i = 0; i < 12; i++) {
	        this.longMonths.push(new Intl.DateTimeFormat(this._localeId, {
	          month: "long"
	        }).format(date));
	        this.shortMonths.push(new Intl.DateTimeFormat(this._localeId, {
	          month: "short"
	        }).format(date));
	        this.narrowMonths.push(new Intl.DateTimeFormat(this._localeId, {
	          month: "narrow"
	        }).format(date));
	        date.setMonth(date.getMonth() + 1);
	      }

	      date.setHours(12, 0, 0, 0);

	      while (date.getDay() !== 0) {
	        date.setTime(date.getTime() - 24 * 60 * 60 * 1000);
	      }

	      for (var i = 0; i < 7; i++) {
	        this.longDays.push(new Intl.DateTimeFormat(this._localeId, {
	          weekday: "long"
	        }).format(date));
	        this.shortDays.push(new Intl.DateTimeFormat(this._localeId, {
	          weekday: "short"
	        }).format(date));
	        this.narrowDays.push(new Intl.DateTimeFormat(this._localeId, {
	          weekday: "narrow"
	        }).format(date));
	        date.setTime(date.getTime() + 24 * 60 * 60 * 1000);
	      }
	    }
	    /**
	    * Gets or sets a value indicating the first day of the week to use.
	    * @type {Number}
	    * @summary The index of the first day of the week.
	    * @remarks 0 is Sunday, 6 is Saturday.
	    */

	  }, {
	    key: "firstDayOfWeek",
	    get: function get() {
	      return this._firstDayOfWeek;
	    },
	    set: function set(value) {
	      this._firstDayOfWeek = value;
	    }
	    /**
	    * Gets the DateFormats object used to hold date and time format strings.
	    * @type {DateFormats}
	    * @summary The DateFormats object.
	    */

	  }, {
	    key: "dateFormats",
	    get: function get() {
	      return this._dateFormats;
	    }
	    /**
	    * Gets an object containing lists of month names.
	    * @type {Object}
	    * @summary An object containing lists of month names.
	    */

	  }, {
	    key: "months",
	    get: function get() {
	      return {
	        long: this._longMonths,
	        short: this._shortMonths,
	        narrow: this._narrowMonths
	      };
	    }
	    /**
	    * Gets or sets a list of long month names.
	    * @type {Array}
	    * @summary An array of long month names.
	    */

	  }, {
	    key: "longMonths",
	    get: function get() {
	      return this._longMonths;
	    },
	    set: function set(value) {
	      this._longMonths = value;
	    }
	    /**
	    * Gets or sets a list of short month names.
	    * @type {Array}
	    * @summary An array of short month names.
	    */

	  }, {
	    key: "shortMonths",
	    get: function get() {
	      return this._shortMonths;
	    },
	    set: function set(value) {
	      this._shortMonths = value;
	    }
	    /**
	    * Gets or sets a list of narrow month names.
	    * @type {Array}
	    * @summary An array of narrow month names.
	    */

	  }, {
	    key: "narrowMonths",
	    get: function get() {
	      return this._narrowMonths;
	    },
	    set: function set(value) {
	      this._narrowMonths = value;
	    }
	    /**
	    * Gets an object containing lists of day names.
	    * @type {Object}
	    * @summary An object containing lists of day names.
	    */

	  }, {
	    key: "days",
	    get: function get() {
	      return {
	        long: this._longDays,
	        short: this._shortDays,
	        narrow: this._narrowDays
	      };
	    }
	    /**
	    * Gets or sets a list of long day names.
	    * @type {Array}
	    * @summary An array of long day names.
	    */

	  }, {
	    key: "longDays",
	    get: function get() {
	      return this._longDays;
	    },
	    set: function set(value) {
	      this._longDays = value;
	    }
	    /**
	    * Gets or sets a list of short month names.
	    * @type {Array}
	    * @summary An array of short month names.
	    */

	  }, {
	    key: "shortDays",
	    get: function get() {
	      return this._shortDays;
	    },
	    set: function set(value) {
	      this._shortDays = value;
	    }
	    /**
	    * Gets or sets a list of narrow day names.
	    * @type {Array}
	    * @summary An array of narrow day names.
	    */

	  }, {
	    key: "narrowDays",
	    get: function get() {
	      return this._narrowDays;
	    },
	    set: function set(value) {
	      this._narrowDays = value;
	    }
	    /**
	    * Gets an object containing the time designators.
	    * @type {Object}
	    * @summary An object containing the time designators.
	    */

	  }, {
	    key: "dayPeriods",
	    get: function get() {
	      return {
	        am: this._dayPeriodAM,
	        pm: this._dayPeriodPM
	      };
	    }
	    /**
	    * Gets or sets the before noon time designator. 
	    * @type {String}
	    * @summary The AM time designator. 
	    */

	  }, {
	    key: "dayPeriodAM",
	    get: function get() {
	      return this._dayPeriodAM;
	    },
	    set: function set(value) {
	      this._dayPeriodAM = value;
	    }
	    /**
	    * Gets or sets the after noon time designator. 
	    * @type {String}
	    * @summary The PM time designator. 
	    */

	  }, {
	    key: "dayPeriodPM",
	    get: function get() {
	      return this._dayPeriodPM;
	    },
	    set: function set(value) {
	      this._dayPeriodPM = value;
	    }
	    /**
	    * Gets or sets the date separator character. 
	    * @type {String}
	    * @summary The date separator.
	    */

	  }, {
	    key: "dateSeparator",
	    get: function get() {
	      return this._dateSeparator;
	    },
	    set: function set(value) {
	      this._dateSeparator = value;
	    }
	    /**
	    * Gets or sets the time separator character. 
	    * @type {String}
	    * @summary The time separator.
	    */

	  }, {
	    key: "timeSeparator",
	    get: function get() {
	      return this._timeSeparator;
	    },
	    set: function set(value) {
	      this._timeSeparator = value;
	    }
	  }]);

	  return DateSettings;
	}();
	/**
	* @class Defines format strings for dates and time.
	**/

	var DateFormats = /*#__PURE__*/function () {
	  /**
	   * Initializes a new instance of the DateFormats class.
	   * @constructor
	   */
	  function DateFormats() {
	    _classCallCheck(this, DateFormats);

	    this._dayMonth = "d MM";
	    this._yearMonth = "MMMM yyyy"; // Intl options

	    this.shortDateOption = {
	      day: 'numeric',
	      month: '2-digit',
	      year: 'numeric'
	    };
	    this.shortTimeOption = {
	      hour: 'numeric',
	      minute: 'numeric'
	    };
	    this.shortDateTimeOption = {
	      day: 'numeric',
	      month: '2-digit',
	      year: 'numeric',
	      hour: 'numeric',
	      minute: 'numeric'
	    };
	    this.longDateOption = {
	      weekday: 'long',
	      day: 'numeric',
	      month: 'long',
	      year: 'numeric'
	    };
	    this.longTimeOption = {
	      hour: 'numeric',
	      minute: 'numeric',
	      second: 'numeric'
	    };
	    this.longDateTimeOption = {
	      weekday: 'long',
	      day: 'numeric',
	      month: 'long',
	      year: 'numeric',
	      hour: 'numeric',
	      minute: 'numeric',
	      second: 'numeric'
	    };
	    this.dayMonthOption = {
	      day: 'numeric',
	      month: 'numeric'
	    };
	    this.yearMonthOption = {
	      year: 'numeric',
	      month: 'long'
	    };
	  }
	  /**
	  * Gets or sets the short date format string.
	  * @type {String}
	  * @summary The short date format string.
	  */


	  _createClass(DateFormats, [{
	    key: "shortDate",
	    get: function get() {
	      return this._shortDate;
	    },
	    set: function set(value) {
	      this._shortDate = value;
	    }
	    /**
	    * Gets or sets the short time format string.
	    * @type {String}
	    * @summary The short time format string.
	    */

	  }, {
	    key: "shortTime",
	    get: function get() {
	      return this._shortTime;
	    },
	    set: function set(value) {
	      this._shortTime = value;
	    }
	    /**
	    * Gets or sets the short date-time format string.
	    * @type {String}
	    * @summary The short date-time format string.
	    */

	  }, {
	    key: "shortDateTime",
	    get: function get() {
	      if (this._shortDateTime) return this._shortDateTime;
	      return this.shortDate + " " + this.shortTime;
	    },
	    set: function set(value) {
	      this._shortDateTime = value;
	    }
	    /**
	    * Gets or sets the long date format string.
	    * @type {String}
	    * @summary The long date format string.
	    */

	  }, {
	    key: "longDate",
	    get: function get() {
	      return this._longDate;
	    },
	    set: function set(value) {
	      this._longDate = value;
	    }
	    /**
	    * Gets or sets the long time format string.
	    * @type {String}
	    * @summary The long time format string.
	    */

	  }, {
	    key: "longTime",
	    get: function get() {
	      return this._longTime;
	    },
	    set: function set(value) {
	      this._longTime = value;
	    }
	    /**
	    * Gets or sets the long date-time format string.
	    * @type {String}
	    * @summary The long date-time format string.
	    */

	  }, {
	    key: "longDateTime",
	    get: function get() {
	      if (this._longDateTime) return this._longDateTime;
	      return this.longDate + " " + this.longTime;
	    },
	    set: function set(value) {
	      this._longDateTime = value;
	    }
	    /**
	    * Gets or sets the day-month format string.
	    * @type {String}
	    * @summary The day-month format string.
	    */

	  }, {
	    key: "dayMonth",
	    get: function get() {
	      return this._dayMonth;
	    },
	    set: function set(value) {
	      this._dayMonth = value;
	    }
	    /**
	    * Gets or sets the year-month format string.
	    * @type {String}
	    * @summary The long year-month format string.
	    */

	  }, {
	    key: "yearMonth",
	    get: function get() {
	      return this._yearMonth;
	    },
	    set: function set(value) {
	      this._yearMonth = value;
	    }
	  }]);

	  return DateFormats;
	}();

	/**
	* @class Implements registration of web components.
	*/

	var WebComponents = /*#__PURE__*/function () {
	  function WebComponents() {
	    _classCallCheck(this, WebComponents);
	  }

	  _createClass(WebComponents, null, [{
	    key: "register",
	    value:
	    /**
	    * Registers the controls in the package as web components.
	    */
	    function register() {
	      UIControl.isRegistering = true;
	      if (!UIControl.mindfusionWebComponents) controls.WebComponents.register(); // Object.setPrototypeOf(Control.prototype, g.HTMLElement.prototype);
	      // Object.setPrototypeOf(Control, g.HTMLElement);

	      UIControl.isRegistering = false;
	    }
	  }]);

	  return WebComponents;
	}();

	exports.AnimationTimer = AnimationTimer;
	exports.ControlState = ControlState;
	exports.DateUtils = DateUtils;
	exports.IdGenerator = IdGenerator;
	exports.Locale = Locale;
	exports.NotifyCollectionChangedEventArgs = NotifyCollectionChangedEventArgs;
	exports.NotifyCollectionChangingEventArgs = NotifyCollectionChangingEventArgs;
	exports.PropertyChangedEventArgs = PropertyChangedEventArgs;
	exports.PropertyEventArgs = PropertyEventArgs;
	exports.Timer = Timer;
	exports.UIControl = UIControl;
	exports.Unit = Unit;
	exports.UnitType = UnitType;
	exports.WebComponents = WebComponents;

	Object.defineProperty(exports, '__esModule', { value: true });

})));
