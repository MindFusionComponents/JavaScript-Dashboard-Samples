(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/diagramming'), require('@mindfusion/common'), require('@mindfusion/common-ui'), require('@mindfusion/common-collections'), require('@mindfusion/drawing')) :
	typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/diagramming', '@mindfusion/common', '@mindfusion/common-ui', '@mindfusion/common-collections', '@mindfusion/drawing'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Diagramming = global.MindFusion.Diagramming || {}, global.MindFusion.Diagramming.Controls = {}), global.MindFusion.Controls, global.MindFusion.Diagramming, global.MindFusion.Common, global.MindFusion.Common.UI, global.MindFusion.Common.Collections, global.MindFusion.Drawing));
}(this, (function (exports, controls, diagramming, common, commonUi, commonCollections, drawing) { 'use strict';

	/**
	* @namespace MindFusion.Diagramming.Controls
	*/

	/**
	* Specifies the alignment of a tab strip relative to its container control.
	* @enum {Number}
	*/
	var TabAlignment = {
	  /**
	  * The tab strip is not shown.
	  */
	  None: 0,

	  /**
	  * The tab strip is located at the top of the control.
	  */
	  Top: 1,

	  /**
	  * The tab strip is located at the bottom of the control.
	  */
	  Bottom: 3
	};
	var AnchorType = {
	  In: 0,
	  Out: 1,
	  BothWays: 2
	};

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

	function _construct(Parent, args, Class) {
	  if (_isNativeReflectConstruct()) {
	    _construct = Reflect.construct;
	  } else {
	    _construct = function _construct(Parent, args, Class) {
	      var a = [null];
	      a.push.apply(a, args);
	      var Constructor = Function.bind.apply(Parent, a);
	      var instance = new Constructor();
	      if (Class) _setPrototypeOf(instance, Class.prototype);
	      return instance;
	    };
	  }

	  return _construct.apply(null, arguments);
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

	function _superPropBase(object, property) {
	  while (!Object.prototype.hasOwnProperty.call(object, property)) {
	    object = _getPrototypeOf(object);
	    if (object === null) break;
	  }

	  return object;
	}

	function _get(target, property, receiver) {
	  if (typeof Reflect !== "undefined" && Reflect.get) {
	    _get = Reflect.get;
	  } else {
	    _get = function _get(target, property, receiver) {
	      var base = _superPropBase(target, property);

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

	function _toConsumableArray(arr) {
	  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
	}

	function _arrayWithoutHoles(arr) {
	  if (Array.isArray(arr)) return _arrayLikeToArray(arr);
	}

	function _iterableToArray(iter) {
	  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
	}

	function _unsupportedIterableToArray(o, minLen) {
	  if (!o) return;
	  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
	  var n = Object.prototype.toString.call(o).slice(8, -1);
	  if (n === "Object" && o.constructor) n = o.constructor.name;
	  if (n === "Map" || n === "Set") return Array.from(o);
	  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
	}

	function _arrayLikeToArray(arr, len) {
	  if (len == null || len > arr.length) len = arr.length;

	  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];

	  return arr2;
	}

	function _nonIterableSpread() {
	  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}

	function _createForOfIteratorHelper(o, allowArrayLike) {
	  var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];

	  if (!it) {
	    if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
	      if (it) o = it;
	      var i = 0;

	      var F = function () {};

	      return {
	        s: F,
	        n: function () {
	          if (i >= o.length) return {
	            done: true
	          };
	          return {
	            done: false,
	            value: o[i++]
	          };
	        },
	        e: function (e) {
	          throw e;
	        },
	        f: F
	      };
	    }

	    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	  }

	  var normalCompletion = true,
	      didErr = false,
	      err;
	  return {
	    s: function () {
	      it = it.call(o);
	    },
	    n: function () {
	      var step = it.next();
	      normalCompletion = step.done;
	      return step;
	    },
	    e: function (e) {
	      didErr = true;
	      err = e;
	    },
	    f: function () {
	      try {
	        if (!normalCompletion && it.return != null) it.return();
	      } finally {
	        if (didErr) throw err;
	      }
	    }
	  };
	}

	/** 
	* @namespace MindFusion.Diagramming.Controls
	*/

	/**
	* @class Defines all events raised by the controls in the MindFusion.Diagrammming.Controls namespace.
	*/
	var Events = /*#__PURE__*/function () {
	  function Events() {
	    _classCallCheck(this, Events);
	  }

	  _createClass(Events, null, [{
	    key: "pageChanging",
	    get:
	    /**
	    * Raised before the selected page in a TabbedDiagramView control is changed.
	       * @type {String}
	       * @summary A string containing the event name.
	    */
	    function get() {
	      return "pageChanging";
	    }
	    /**
	    * Raised when the selected page in a TabbedDiagramView control has changed.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "pageChanged",
	    get: function get() {
	      return "pageChanged";
	    }
	    /**
	    * Raised before a page is added to a TabbedDiagramView control.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "pageAdding",
	    get: function get() {
	      return "pageAdding";
	    }
	    /**
	    * Raised when a page has been added to a TabbedDiagramView control.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "pageAdded",
	    get: function get() {
	      return "pageAdded";
	    }
	    /**
	    * Raised before a page is removed from a TabbedDiagramView control.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "pageRemoving",
	    get: function get() {
	      return "pageRemoving";
	    }
	    /**
	    * Raised when a page has been removed from a TabbedDiagramView control.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "pageRemoved",
	    get: function get() {
	      return "pageRemoved";
	    }
	    /**
	    * Raised when the shape drawing changes in a ShapeDesigner control.
	       * @type {String}
	       * @summary A string containing the event name.
	    */

	  }, {
	    key: "shapeChanged",
	    get: function get() {
	      return "shapeChanged";
	    }
	  }]);

	  return Events;
	}();

	/**
	* @class Contains the arguments passed to handlers of page-related events in a TabbedDiagramView.
	* @augments CancelEventArgs
	*/

	var PageEventArgs = /*#__PURE__*/function (_CancelEventArgs) {
	  _inherits(PageEventArgs, _CancelEventArgs);

	  var _super = _createSuper(PageEventArgs);

	  /**
	  * Initializes a new instance of the PageEventArgs class.
	  * @constructor
	  * @param {Object} args
	  */
	  function PageEventArgs(args) {
	    var _this;

	    _classCallCheck(this, PageEventArgs);

	    _this = _super.call(this);
	    if (args.sender) _this.sender = args.sender;
	    if (args.page) _this._page = args.page;
	    if (args.oldPage) _this._oldPage = args.oldPage;
	    return _this;
	  }
	  /**
	  * Gets the page for which the event is raised.
	  * @type {DiagramPage}
	  * @summary A DiagramPage instance.
	  */


	  _createClass(PageEventArgs, [{
	    key: "page",
	    get: function get() {
	      return this._page;
	    }
	    /**
	    * Gets the page before the event.
	    * @type {DiagramPage}
	    * @summary A DiagramPage instance.
	    */

	  }, {
	    key: "oldPage",
	    get: function get() {
	      return this._oldPage;
	    }
	  }]);

	  return PageEventArgs;
	}(controls.CancelEventArgs);

	/**
	* @class Represents a DiagramView that can display DiagramDocument objects.
	* The individual diagram pages can be activated through the tabs in the
	* tray located at one of the view sides. 
	* @augments DiagramView
	*/

	var TabbedDiagramView = /*#__PURE__*/function (_DiagramView) {
	  _inherits(TabbedDiagramView, _DiagramView);

	  var _super = _createSuper(TabbedDiagramView);

	  /**
	  * Initializes a new instance of the TabbedDiagramView class.	
	  * @constructor
	  * @param {HTMLCanvasElement} element The Canvas DOM Element this TabbedDiagramView is associated with.
	  * @param {DiagramDocument} [document] The DiagramDocument instance this control is associated with.
	  */
	  function TabbedDiagramView(element, document) {
	    var _this;

	    _classCallCheck(this, TabbedDiagramView);

	    var doc = document || new diagramming.DiagramDocument();

	    if (!doc.pages.length) {
	      var page = new diagramming.DiagramPage();
	      page.title = "diagram1";
	      doc.addPage(page);
	    }

	    _this = _super.call(this, element, doc.pages[0], TabbedDiagramView);
	    _this._tabAlignment = TabAlignment.None;
	    _this.tabStrip = new commonUi.TabStrip();
	    _this.tabStrip.parent = _assertThisInitialized(_this);

	    _this.tabStrip.req = function () {
	      return true;
	    };

	    _this.tabStrip.visible = false;
	    _this.tabStrip.autoSizeTabs = false;
	    _this.tabStrip.showAddButton = false;
	    _this.tabStrip.setMaxSize = true;

	    _this.pageRenameStartHandler = function (sender, args) {
	      return _this.onPageRenameStart(sender, args);
	    };

	    _this.pageRenameEndHandler = function (sender, args) {
	      return _this.onPageRenameEnd(sender, args);
	    };

	    _this.tabStrip._itemEditStart.addEventListener(_this.pageRenameStartHandler);

	    _this.tabStrip._itemEditEnd.addEventListener(_this.pageRenameEndHandler);

	    _this.tabsSize = 20;
	    _this._showTabCloseButtons = false;
	    _this._showNavigationButtons = false;
	    _this._allowRenamePages = false;

	    _this.documentChangedDelegate = function (sender, args) {
	      return _this.onDocumentChanged(sender, args);
	    };

	    _this.document = doc;
	    _this._lastIndex = 1;
	    _this.items = new commonCollections.List(_this._document.pages);

	    if (diagramming.CompatConfig.propFunctions) {
	      diagramming.CompatConfig.generatePropFunctions(TabbedDiagramView.prototype);
	    }

	    return _this;
	  }
	  /**
	  * DiagramView.initialize override.
	  */


	  _createClass(TabbedDiagramView, [{
	    key: "initialize",
	    value: function initialize() {
	      var _this2 = this;

	      _get(_getPrototypeOf(TabbedDiagramView.prototype), "initialize", this).call(this);

	      this._tabMouseDownHandler = function (sender, args) {
	        _this2.onTabMouseDown(sender, args);
	      };

	      this.tabStrip.itemMouseDown.addEventListener(this._tabMouseDownHandler);
	      this.tabStrip.closeButtonClick.addEventListener(this._tabMouseDownHandler);
	      this.tabStrip.addButtonClick.addEventListener(this._tabMouseDownHandler);
	      this.tabStrip.navButtonClick.addEventListener(this._tabMouseDownHandler);

	      this._tabDropHandler = function (sender, args) {
	        _this2.onTabDrop(sender, args);
	      };

	      this.tabStrip.itemDrop.addEventListener(this._tabDropHandler);
	      if (this.shadowParent) this.tabStrip.shadowParent = this.element.parentNode;
	      this.resetTabs();
	      if (this.tabAlignment == TabAlignment.Top) this.element.parentNode.insertBefore(this.tabStrip.draw(), this.element);else this.element.parentNode.appendChild(this.tabStrip.draw());
	      this.tabStrip.attach();
	      this.selectedPage = this.items.last();
	    }
	    /**
	    * DiagramView.dispose override.
	    */

	  }, {
	    key: "dispose",
	    value: function () {
	      var _dispose = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee() {
	        var d;
	        return regeneratorRuntime.wrap(function _callee$(_context) {
	          while (1) {
	            switch (_context.prev = _context.next) {
	              case 0:
	                _context.next = 2;
	                return _get(_getPrototypeOf(TabbedDiagramView.prototype), "onBeforeDispose", this).call(this);

	              case 2:
	                d = _context.sent;

	                if (d) {
	                  this.items.forEach(function (item) {
	                    return item.dispose();
	                  });
	                  this.tabStrip.dispose();

	                  _get(_getPrototypeOf(TabbedDiagramView.prototype), "doDispose", this).call(this);
	                }

	              case 4:
	              case "end":
	                return _context.stop();
	            }
	          }
	        }, _callee, this);
	      }));

	      function dispose() {
	        return _dispose.apply(this, arguments);
	      }

	      return dispose;
	    }()
	  }, {
	    key: "attachDiagramEvents",
	    value: function attachDiagramEvents() {
	      this.document.addEventListener(diagramming.Events.dataLoaded, this.dataLoadedDelegate);
	      this.document.addEventListener(diagramming.Events.queryView, this.queryViewDelegate);
	    }
	  }, {
	    key: "detachDiagramEvents",
	    value: function detachDiagramEvents() {
	      this.document.removeEventListener(diagramming.Events.dataLoaded, this.dataLoadedDelegate);
	      this.document.removeEventListener(diagramming.Events.queryView, this.queryViewDelegate);
	    }
	    /**
	    * Saves the diagram to a JSON string.
	    * @returns {String} A string containing the diagram's JSON representation.
	    */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var json = this.document.toJsonObject();
	      this.saveViewProps(json);
	      return controls.Control.toJson(json);
	    }
	  }, {
	    key: "saveViewProps",
	    value: function saveViewProps(json) {
	      _get(_getPrototypeOf(TabbedDiagramView.prototype), "saveViewProps", this).call(this, json);

	      json.tabAlignment = this.tabAlignment;
	      json.tabsSize = this.tabsSize;
	      json.showNavigationButtons = this.showNavigationButtons;
	      json.showAddButton = this.showAddButton;
	      json.showTabCloseButtons = this.showTabCloseButtons;
	      json.allowReorder = this.allowReorder;
	      json.allowRenamePages = this.allowRenamePages;
	      json.theme = this.theme ? this.theme.id : null;
	      json.selectedIndex = this.selectedIndex;
	    }
	    /**
	    * Loads the diagram from a JSON string.
	    */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      if (json > '') {
	        var obj = controls.Control.fromJson(json);
	        this.document.fromJsonObject(obj);
	        this.updateScale();
	        this.loadViewProps(obj);
	      }

	      this.raiseEvent(diagramming.Events.controlLoaded);
	    }
	  }, {
	    key: "loadViewProps",
	    value: function loadViewProps(obj) {
	      _get(_getPrototypeOf(TabbedDiagramView.prototype), "loadViewProps", this).call(this, obj);

	      this.prepareScriptEvent(Events.pageChanging, obj.pageChangingScript);
	      this.prepareScriptEvent(Events.pageChanged, obj.pageChangedScript);
	      this.prepareScriptEvent(Events.pageAdding, obj.pageAddingScript);
	      this.prepareScriptEvent(Events.pageAdded, obj.pageAddedScript);
	      this.prepareScriptEvent(Events.pageRemoving, obj.pageRemovingScript);
	      this.prepareScriptEvent(Events.pageRemoved, obj.pageRemovedScript);
	      if (obj.tabAlignment !== undefined) this.tabAlignment = obj.tabAlignment;
	      if (obj.tabsSize !== undefined) this.tabsSize = obj.tabsSize;
	      if (obj.showNavigationButtons !== undefined) this.showNavigationButtons = obj.showNavigationButtons;
	      if (obj.showAddButton !== undefined) this.showAddButton = obj.showAddButton;
	      if (obj.showTabCloseButtons !== undefined) this.showTabCloseButtons = obj.showTabCloseButtons;
	      if (obj.allowReorder !== undefined) this.allowReorder = obj.allowReorder;
	      if (obj.allowRenamePages !== undefined) this.allowRenamePages = obj.allowRenamePages;
	      if (obj.theme) this.theme = diagramming.Theme.fromId(obj.theme);
	      if (obj.selectedIndex !== undefined) this.selectedIndex = obj.selectedIndex;
	    }
	    /**
	    * Saves the diagram to an XML file.
	    * @param {String} url A URL specifying where the diagram's XML should be posted to.
	    */

	  }, {
	    key: "saveToXml",
	    value: function saveToXml(url) {
	      var xhr = new XMLHttpRequest();
	      xhr.open("POST", url, true);
	      xhr.setRequestHeader('Content-Type', 'text/xml');
	      var xmlDoc = this.document.toXmlDocument();
	      var context = new diagramming.XmlPersistContext(this.diagram, xmlDoc);
	      var rootElement = context.selectSingleNode("DiagramDocument", xmlDoc);
	      var viewElement = xmlDoc.createElement("View");
	      rootElement.appendChild(viewElement);
	      this.saveView(viewElement, context);
	      var serializer = new XMLSerializer();
	      xhr.send(serializer.serializeToString(xmlDoc));
	    }
	  }, {
	    key: "saveView",
	    value: function saveView(element, context) {
	      _get(_getPrototypeOf(TabbedDiagramView.prototype), "saveView", this).call(this, element, context);

	      if (this.theme) context.writeString(this.theme.id, "Theme", element);
	    }
	    /**
	    * Loads the diagram from an XML file.
	    * @param {String} fileUrl The URL of an XML file where the data should be read from.
	    * @param {Function} [onLoad] A callback that should be invoked if the file is loaded successfully.
	    * @param {Function} [onError] A callback that should be invoked if the file could not be downloaded.
	    */

	  }, {
	    key: "loadFromXml",
	    value: function loadFromXml(fileUrl, onLoad, onError) {
	      var diagram = this.document;
	      var xhr = new XMLHttpRequest();

	      xhr.onload = function () {
	        var document = xhr.responseXML;
	        diagram.fromXmlDocument(document);
	        var context = new diagramming.XmlPersistContext(diagram, document);
	        var diagramElement = context.selectSingleNode("DiagramDocument", document);
	        this.loadView("View", diagramElement, context);
	        if (onLoad) onLoad(diagram);
	      }.bind(this);

	      xhr.onerror = function () {
	        console.log("Error while getting XML.");
	        if (onError) onError(diagram);
	      };

	      xhr.open("GET", fileUrl);
	      xhr.responseType = "document";
	      xhr.send();
	    }
	  }, {
	    key: "loadView",
	    value: function loadView(elementName, parentElement, context) {
	      var element = _get(_getPrototypeOf(TabbedDiagramView.prototype), "loadView", this).call(this, elementName, parentElement, context);

	      if (!element) return;
	      var themeId = context.readString("Theme", element);
	      if (themeId) this.theme = diagramming.Theme.fromId(themeId);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "trackMouseHover",
	    value: function trackMouseHover() {
	      return controls.Control.getHandler(this.document, 'nodeHovered') || controls.Control.getHandler(this.document, 'linkHovered') || controls.Control.getHandler(this.diagram, 'nodeHovered') || controls.Control.getHandler(this.diagram, 'linkHovered');
	    }
	  }, {
	    key: "trackPointerEvents",
	    value: function trackPointerEvents() {
	      return this.trackMouseHover() || controls.Control.getHandler(this.document, 'nodePointerEnter') || controls.Control.getHandler(this.document, 'nodePointerLeave') || controls.Control.getHandler(this.document, 'linkPointerEnter') || controls.Control.getHandler(this.document, 'linkPointerLeave') || controls.Control.getHandler(this.diagram, 'nodePointerEnter') || controls.Control.getHandler(this.diagram, 'nodePointerLeave') || controls.Control.getHandler(this.diagram, 'linkPointerEnter') || controls.Control.getHandler(this.diagram, 'linkPointerLeave');
	    }
	  }, {
	    key: "resetVirtualScrollGrid",
	    value: function resetVirtualScrollGrid() {
	      var canvas = this.element;
	      if (!canvas.parentNode) return;

	      if (!this.scrollerH) {
	        controls.Control.clearHandlers(canvas.parentNode);
	        var bounds = controls.DomUtils.getBounds(canvas.parentNode, null, true);
	        var w = bounds.width;
	        var h = bounds.height;
	        if (h != 0) canvas.parentNode._mf_originalHeight = h;
	        this.parentSize = {
	          width: w,
	          height: h
	        };
	        canvas.parentNode.style.display = 'grid';
	        canvas.parentNode.style.gridTemplateColumns = 'auto ' + this.scrollbarSize + 'px';
	        if (this.tabAlignment == TabAlignment.Top) canvas.parentNode.style.gridTemplateRows = this.tabsSize + 'px auto ' + this.scrollbarSize + 'px';else canvas.parentNode.style.gridTemplateRows = 'auto ' + this.scrollbarSize + 'px ' + this.tabsSize + 'px';
	        canvas.parentNode.style.overflow = '';
	        canvas.style.gridRow = this.tabAlignment == TabAlignment.Top ? 2 : 1;
	        canvas.width = Math.min(bounds.width - this.getScrollbarSize(1), this.diagram.bounds.width * this.scale);
	        canvas.height = Math.min(h - this.tabsSize - this.getScrollbarSize(0), this.diagram.bounds.height * this.scale);
	        this.tabStrip._element.style.display = "inline-block";
	        this.tabStrip._element.style.gridColumn = "1 / -1";
	        var scrollerH = document.createElement('div');
	        scrollerH.className = "mf_diagram_scrollerH";
	        scrollerH.style.gridRow = this.tabAlignment == TabAlignment.Top ? 3 : 2;
	        scrollerH.style.gridColumnStart = 1;
	        scrollerH.style.gridColumnEnd = 2;
	        scrollerH.style.height = this.scrollbarSize + 'px';
	        scrollerH.style.width = bounds.width - this.scrollbarSize + "px";
	        scrollerH.style.overflowX = 'auto';
	        scrollerH.style.overflowY = 'hidden';
	        scrollerH.style.backgroundColor = "#eee";
	        this.scrollerH = scrollerH;
	        var innerH = document.createElement('div');
	        innerH.style.height = this.scrollbarSize + 'px';
	        scrollerH.appendChild(innerH);
	        canvas.parentNode.appendChild(scrollerH);
	        var scrollerV = document.createElement('div');
	        scrollerV.className = "mf_diagram_scrollerV";
	        scrollerV.style.gridRowStart = this.tabAlignment == TabAlignment.Top ? 2 : 1;
	        scrollerV.style.width = this.scrollbarSize + 'px';
	        scrollerV.style.height = bounds.height - this.tabsSize - this.scrollbarSize + "px";
	        scrollerV.style.overflowX = 'hidden';
	        scrollerV.style.overflowY = 'auto';
	        scrollerV.style.backgroundColor = "#eee";
	        this.scrollerV = scrollerV;
	        var innerV = document.createElement('div');
	        innerV.style.width = this.scrollbarSize + 'px';
	        scrollerV.appendChild(innerV);
	        canvas.parentNode.appendChild(scrollerV);
	        controls.Control.addHandlers(scrollerH, {
	          scroll: this.scrollDelegate
	        });
	        controls.Control.addHandlers(scrollerV, {
	          scroll: this.scrollDelegate
	        });

	        if (!this.resizeTimeoutId) {
	          var thisObj = this;
	          this.resizeTimeoutId = setInterval(function () {
	            thisObj.onVirtualResize();
	          }, 200);
	        }
	      }
	    }
	  }, {
	    key: "resetTabAlignment",
	    value: function resetTabAlignment() {
	      if (!this.element) return;
	      this.tabStrip.visible = this.tabAlignment != TabAlignment.None;
	      var canvas = this.element;
	      if (this.tabAlignment == TabAlignment.Top) canvas.parentNode.style.gridTemplateRows = this.tabsSize + 'px auto ' + this.scrollbarSize + 'px';else canvas.parentNode.style.gridTemplateRows = 'auto ' + this.scrollbarSize + 'px ' + this.tabsSize + 'px';
	      canvas.style.gridRow = this.tabAlignment == TabAlignment.Top ? 2 : 1;
	      var scrollerH = this.element.parentNode.querySelector(".mf_diagram_scrollerH");

	      if (this.scrollerH) {
	        scrollerH.style.gridRow = this.tabAlignment == TabAlignment.Top ? 3 : 2;
	        var scrollerV = this.element.parentNode.querySelector(".mf_diagram_scrollerV");
	        scrollerV.style.gridRowStart = this.tabAlignment == TabAlignment.Top ? 2 : 1;
	      }

	      this.updateCanvasSize();
	    }
	  }, {
	    key: "updateCanvasSize",
	    value: function updateCanvasSize() {
	      if (!this.element) return;
	      var scale = this._zoomFactor / 100 / drawing.GraphicsUnit.getPixel(this.canvas.measureUnit);

	      if (this.scrollerH) {
	        var parentDiv = this.element.parentNode;
	        this.scrollerH.firstChild.style.width = this.canvas.bounds.width * scale + 'px';
	        this.scrollerV.firstChild.style.height = this.canvas.bounds.height * scale + 'px';
	        var vScrollSize = this.getScrollbarSize(1);
	        var hScrollSize = this.getScrollbarSize(0);
	        this.scrollerV.style.width = vScrollSize + 'px';
	        this.scrollerH.style.height = hScrollSize + 'px';
	        parentDiv.style.gridTemplateColumns = 'auto ' + vScrollSize + 'px';
	        if (this.tabAlignment == TabAlignment.Top) parentDiv.style.gridTemplateRows = this.tabsSize + 'px auto ' + hScrollSize + 'px';else parentDiv.style.gridTemplateRows = 'auto ' + hScrollSize + 'px ' + this.tabsSize + 'px';
	        var bounds = controls.DomUtils.getBounds(parentDiv, null, true);
	        var h = bounds.height;
	        if (h == 0) h = parentDiv._mf_originalHeight;
	        if (h == 0) h = this.canvas.bounds.height * scale;
	        this.element.width = Math.min(bounds.width - vScrollSize, this.canvas.bounds.width * scale);
	        this.element.height = Math.min(h - this.tabsSize - hScrollSize, this.canvas.bounds.height * scale);
	        this.scrollerH.style.width = bounds.width - vScrollSize + "px";
	        this.scrollerV.style.height = h - this.tabsSize - hScrollSize + "px";
	      } // the resized canvas is cleared and flickers if not repainted immediately


	      this.canvas.invalidRect = null;
	      this.canvas.repaint();
	      this.diagram.raiseEvent(diagramming.Events.sizeChanged, controls.EventArgs.Empty);
	    }
	  }, {
	    key: "resetTabs",
	    value: function resetTabs() {
	      var _this3 = this;

	      this.tabStrip.items.clear();
	      this.document.pages.forEach(function (page, index) {
	        //if (page.title == undefined) page.title = "diagram" + index.toString();
	        var header = new commonUi.ToolStripItem(commonUi.ToolStripItemType.Label, page.title);
	        header.titleColor = page.titleColor;
	        header.imageSrc = page.iconUrl;

	        _this3.tabStrip.items.add(header);

	        page.header = header;
	      });
	    }
	  }, {
	    key: "addPage",
	    value: function addPage(page) {
	      var c = this.onPageValidateAction(Events.pageAdding, page);

	      if (c) {
	        this.document.addPage(page);
	        this.raiseEvent(Events.pageAdded, new PageEventArgs({
	          page: page
	        }));
	      }
	    }
	  }, {
	    key: "removePage",
	    value: function removePage(page) {
	      var c = this.onPageValidateAction(Events.pageRemoving, page, page);

	      if (c) {
	        this.document.removePage(page);
	        this.raiseEvent(Events.pageRemoved, new PageEventArgs({
	          oldPage: page
	        }));
	      }
	    }
	  }, {
	    key: "savePageState",
	    value: function savePageState(page) {
	      if (this._zoomFactor != 100) page.zoomFactor = this._zoomFactor;
	      if (this.scrollX != 0) page.scrollX = this.scrollX;
	      if (this.scrollY != 0) page.scrollY = this.scrollY;
	    }
	  }, {
	    key: "restorePageState",
	    value: function restorePageState(page) {
	      this.zoomFactor = page.zoomFactor || 100;
	      this.scrollX = page.scrollX != undefined ? page.scrollX : this.diagram.bounds.x;
	      this.scrollY = page.scrollY != undefined ? page.scrollY : this.diagram.bounds.y;
	    }
	  }, {
	    key: "onTabMouseDown",
	    value: function onTabMouseDown(sender, args) {
	      if (!args.item.enabled) return; // add button

	      if (args.item.dataMfc == "mfc-add") {
	        var page = new diagramming.DiagramPage();
	        page.title = "diagram" + (++this._lastIndex).toString();
	        this.addPage(page);
	        return;
	      } // nav button


	      if (args.item.dataMfc) {
	        if (args.item.dataMfc == "mfc-first") this.selectedPage = this.items.first();else if (args.item.dataMfc == "mfc-prev") this.selectedIndex--;else if (args.item.dataMfc == "mfc-next") this.selectedIndex++;else if (args.item.dataMfc == "mfc-last") this.selectedPage = this.items.last();
	        return;
	      }

	      var item = this.getItemByHeader(args.item);

	      if (item) {
	        if (controls.DomUtils.hasCssClass(args.rawEventArgs.target, "mfc-tabbutton-close")) {
	          this.selectedPage = item;
	          this.removePage(item);
	          return;
	        }

	        if (this.selectedPage == item) {
	          if (args.item.inplaceEditBehavior) {
	            args.item.inplaceEditBehavior.startEdit();
	            controls.DomUtils.eventHandled(args.rawEventArgs, true);
	          }
	        }

	        this.selectedPage = item;
	      }
	    }
	  }, {
	    key: "onTabDrop",
	    value: function onTabDrop(sender, args) {
	      // update order of tab pages in items after tab header drag-drop
	      var index = sender.getGroupItems(args.item).indexOfItem(args.item);
	      var item = this.getItemByHeader(args.item);

	      this.items._items.splice(this.items.indexOfItem(item), 1);

	      this.items._items.splice(index, 0, item);
	    }
	    /**
	    * Gets or sets the currently selected tab page.
	    * @type {DiagramPage} 
	    * @summary The selected diagram page.
	    */

	  }, {
	    key: "selectedPage",
	    get: function get() {
	      return this._selectedPage;
	    },
	    set: function set(value) {
	      if (value) {
	        // if (!value.enabled)
	        // 	return;
	        if (this.onPageValidateAction(Events.pageChanging, value, this._selectedPage)) {
	          var oldPage = this._selectedPage;
	          if (oldPage) this.savePageState(oldPage);
	          this._selectedPage = value;
	          this.setDiagram(this._selectedPage);
	          this.restorePageState(this._selectedPage);

	          this._selectedPage.repaint();

	          this.tabStrip.selectItem(this._selectedPage.header);
	          this.raiseEvent(Events.pageChanged, new PageEventArgs({
	            page: this._selectedPage,
	            oldPage: oldPage
	          }));
	        }
	      }
	    }
	    /**
	    * Gets or sets the index of the currently selected diagram page.
	    * @type {Number} 
	    * @summary The index of the selected diagram page.
	    */

	  }, {
	    key: "selectedIndex",
	    get: function get() {
	      if (this._selectedPage) return this.items.indexOfItem(this._selectedPage);
	      return -1;
	    },
	    set: function set(value) {
	      var tab = this.items.items()[value];
	      if (tab) this.selectedPage = tab;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getItemByHeader",
	    value: function getItemByHeader(header) {
	      return this.items.where(function (x) {
	        return x.header.element == header.element;
	      }).first();
	    }
	    /**
	    * Gets or sets the diagram document displayed by this view.
	    * @type {DiagramDocument}
	    * @summary The DiagramDocument instance displayed by this view.
	    */

	  }, {
	    key: "document",
	    get: function get() {
	      return this._document;
	    },
	    set: function set(value) {
	      if (this._document != value) {
	        if (this.document != null) this._document.removeEventListener(diagramming.Events.documentChanged, this.documentChangedDelegate);
	        this._document = value;

	        this._document.addEventListener(diagramming.Events.documentChanged, this.documentChangedDelegate);

	        this.onDataLoaded(this.document, {});
	        this.raiseEvent(diagramming.Events.diagramChanged, controls.EventArgs.Empty);
	      }
	    }
	    /**
	    * Gets or sets the height of the tab strip.
	    * @type {Number}
	    * @summary The height.
	    */

	  }, {
	    key: "tabsSize",
	    get: function get() {
	      if (this.tabAlignment == TabAlignment.None) return 0;
	      return this.tabStrip.height.value;
	    },
	    set: function set(value) {
	      if (this.tabStrip.height.value != value) {
	        this.tabStrip.height = new common.Unit(value, common.UnitType.Pixel);
	        this.resetTabAlignment();
	      }
	    }
	    /**
	    * Gets or sets the tab alignment.
	    * @type {TabAlignment}
	    * @summary A member of the TabAlignment enumeration.
	    */

	  }, {
	    key: "tabAlignment",
	    get: function get() {
	      return this._tabAlignment;
	    },
	    set: function set(value) {
	      if (this._tabAlignment != value) {
	        this._tabAlignment = value;
	        this.resetTabAlignment();
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to display a close button for each tab.
	    * @type {Boolean}
	    * @summary true if the tabs close buttons are visible, or false otherwise. 
	    * The default value is false.
	    */

	  }, {
	    key: "showTabCloseButtons",
	    get: function get() {
	      return this.tabStrip.showCloseButtons;
	    },
	    set: function set(value) {
	      if (this.tabStrip.showCloseButtons != value) {
	        this.tabStrip.showCloseButtons = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to show tab navigation buttons.
	    * @type {Boolean}
	    * @summary true if the tab navigation buttons are visible, or false otherwise. 
	    * The default value is false.
	    */

	  }, {
	    key: "showNavigationButtons",
	    get: function get() {
	      return this.tabStrip.scrollMode == commonUi.TabsScrollMode.NavButtons;
	    },
	    set: function set(value) {
	      if (this.tabStrip.scrollMode == commonUi.TabsScrollMode.NavButtons != value) {
	        this.tabStrip.scrollMode = value ? commonUi.TabsScrollMode.NavButtons : commonUi.TabsScrollMode.None;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to display the 'Add Tab' button.
	    * @type {Boolean}
	    * @summary true if the 'Add Tab' button is visible, or false otherwise. 
	    * The default value is false.
	    */

	  }, {
	    key: "showAddButton",
	    get: function get() {
	      return this.tabStrip.showAddButton;
	    },
	    set: function set(value) {
	      if (this.tabStrip.showAddButton != value) {
	        this.tabStrip.showAddButton = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether tabs can be rearranged interactively.
	    * @type {Boolean}
	    * @summary true if tabs can be rearranged interactively, or false otherwise. The default value is false.
	    */

	  }, {
	    key: "allowReorder",
	    get: function get() {
	      return this.tabStrip.allowDrag;
	    },
	    set: function set(value) {
	      if (this.tabStrip.allowDrag != value) {
	        this.tabStrip.allowDrag = value;
	      }
	    }
	    /**
	    * Gets or sets the theme of the control.
	    * @type {Theme}
	    * @summary An instance of the Theme class.
	    */

	  }, {
	    key: "theme",
	    get: function get() {
	      return this._theme;
	    },
	    set: function set(value) {
	      if (this._theme != value) {
	        this._theme = value;

	        if (this.shadowParent) {
	          var links = this.shadowParent.querySelectorAll("link");

	          _toConsumableArray(links).forEach(function (l) {
	            return l.parentNode.removeChild(l);
	          });

	          var link = document.createElement("link");
	          link.href = this.themesPath + this._theme.id + ".css";
	          link.rel = "stylesheet";
	          this.shadowParent.appendChild(link);
	        }

	        if (this._theme) this.tabStrip.theme = this._theme.id;else this.tabStrip.theme = "";
	      }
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
	        this._themesPath = value;
	        this.tabStrip.themesPath = value;
	      }
	    }
	    /**
	      * Sets the current theme of the control and its pages.
	      * @param {Theme} theme The theme.
	      * @param {Boolean} [setToPages] true to set pages' themes, otherwise false.
	      */

	  }, {
	    key: "setTheme",
	    value: function setTheme(theme, setToPages) {
	      this.theme = theme;

	      if (setToPages) {
	        this.items.forEach(function (item) {
	          return item.theme = theme;
	        });
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether DiagramPage titles can be renamed interactively.
	    * @type {Boolean}
	    * @summary true if tabs can be renamed interactively, or false otherwise. The default value is false.
	    */

	  }, {
	    key: "allowRenamePages",
	    get: function get() {
	      return this.tabStrip.allowInplaceEdit;
	    },
	    set: function set(value) {
	      if (this.tabStrip.allowInplaceEdit != value) {
	        this.tabStrip.allowInplaceEdit = value;
	      }
	    }
	  }, {
	    key: "onDataLoaded",
	    value: function onDataLoaded(sender, args) {
	      var si = this.selectedIndex;
	      this.onDocumentChanged(sender, args);
	      this.selectedIndex = si != -1 ? si : this.items._lastIndex; //this.selectedPage = this.items.last();

	      this._lastIndex = this.items.count();
	    }
	  }, {
	    key: "onDocumentChanged",
	    value: function onDocumentChanged(sender, args) {
	      var empty = this.document.pages.length == 0;

	      if (empty) {
	        this.diagram = new diagramming.Diagram();
	        this._selectedPage = null;
	      }

	      this.enabled = !empty;
	      this.items = new commonCollections.List(this.document.pages);
	      this.resetTabs();
	      this.tabStrip.resetButtons();
	      if (args.oldIndex != undefined) // page removed
	        this.selectedIndex = Math.max(--args.oldIndex, 0);
	      if (args.index != undefined) this.selectedIndex = args.index;
	    }
	  }, {
	    key: "onPageValidateAction",
	    value: function onPageValidateAction(event, page, oldPage) {
	      var args = new PageEventArgs({
	        page: page,
	        oldPage: oldPage
	      });
	      this.raiseEvent(event, args);
	      if (args.cancel) return false;
	      return true;
	    }
	  }, {
	    key: "onPageRenameStart",
	    value: function onPageRenameStart(sender, args) {
	      var _this4 = this;

	      this.inplaceController = args.item.inplaceEditBehavior;

	      this.inplaceHandler = function () {
	        _this4.inplaceController.endEdit(true);
	      };

	      this.element.addEventListener("pointerdown", this.inplaceHandler);
	    }
	  }, {
	    key: "onPageRenameEnd",
	    value: function onPageRenameEnd(sender, args) {
	      var item = this.getItemByHeader(args.item);
	      if (item) item.title = args.text;
	      this.element.removeEventListener("pointerdown", this.inplaceHandler);
	    }
	    /**
	    * Raised before the selected page is changed.
	    * @event pageChanging
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageChanging",
	    get: function get() {
	      if (!this._pageChanging) this._pageChanging = new controls.EventDispatcher();
	      return this._pageChanging;
	    }
	    /**
	    * Raised when the selected page is changed.
	    * @event pageChanged
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageChanged",
	    get: function get() {
	      if (!this._pageChanged) this._pageChanged = new controls.EventDispatcher();
	      return this._pageChanged;
	    }
	    /**
	    * Raised before a page is added.
	    * @event pageAdding
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageAdding",
	    get: function get() {
	      if (!this._pageAdding) this._pageAdding = new controls.EventDispatcher();
	      return this._pageAdding;
	    }
	    /**
	    * Raised when a page has been added.
	    * @event pageAdded
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageAdded",
	    get: function get() {
	      if (!this._pageAdded) this._pageAdded = new controls.EventDispatcher();
	      return this._pageAdded;
	    }
	    /**
	    * Raised before a page is removed.
	    * @event pageRemoving
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageRemoving",
	    get: function get() {
	      if (!this._pageRemoving) this._pageRemoving = new controls.EventDispatcher();
	      return this._pageRemoving;
	    }
	    /**
	    * Raised when a page has been removed.
	    * @event pageRemoved
	      * @type {EventDispatcher}
	      * @property {TabbedDiagramView} sender
	      * @property {PageEventArgs} args
	    */

	  }, {
	    key: "pageRemoved",
	    get: function get() {
	      if (!this._pageRemoved) this._pageRemoved = new controls.EventDispatcher();
	      return this._pageRemoved;
	    }
	    /**
	    * Creates and initializes a new TabbedDiagramView from the specified element. 
	    * This method is static and can be called without creating an instance of the class.
	    * @param {HTMLCanvasElement} element The DOM element that the DiagramView should be attached to.
	    * @param {DiagramDocument} [document] The DiagramDocument instance this control is associated with.
	    * @returns {TabbedDiagramView} The newly created TabbedDiagramView object.
	    */

	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var uisheet = new CSSStyleSheet();
	      uisheet.replace(commonUi.uicss);
	      var listsheet = new CSSStyleSheet();
	      listsheet.replace(commonUi.listviewcss);
	      var toolsheet = new CSSStyleSheet();
	      toolsheet.replace(commonUi.toolstripcss);
	      var tabsheet = new CSSStyleSheet();
	      tabsheet.replace(commonUi.tabstripcss);
	      shadow.adoptedStyleSheets = [uisheet, listsheet, toolsheet, tabsheet];
	      var div = document.createElement('div');
	      div.style.cssText = this.style.cssText;
	      this.style.cssText = "";
	      var canvas = document.createElement('canvas');
	      canvas.id = this.getAttribute("id");
	      div.appendChild(canvas);
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = TabbedDiagramView.create(canvas);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "create",
	    value: function create(element, document) {
	      return controls.Control.createControl(TabbedDiagramView, element, document);
	    }
	    /**
	    * Returns the specified TabbedDiagramView object. This member is static and can be 
	    * invoked without creating an instance of the class.
	    * @param {String} id The id of the TabbedDiagramView's element.
	    * @returns {TabbedDiagramView} A TabbedDiagramView object with the specified id, if found; otherwise, null.
	    */

	  }, {
	    key: "find",
	    value: function find(id) {
	      return controls.Control.findControl(id);
	    }
	  }]);

	  return TabbedDiagramView;
	}(diagramming.DiagramView);

	var InteractiveElement = /*#__PURE__*/function () {
	  function InteractiveElement() {
	    _classCallCheck(this, InteractiveElement);
	  }

	  _createClass(InteractiveElement, [{
	    key: "drawControlPoint",
	    value: function drawControlPoint(context, size, location, brush) {
	      var rect = new drawing.Rect(location, new drawing.Size(size, size));
	      rect.offset(-size / 2, -size / 2);
	      context.save();
	      context.fillStyle = brush;
	      context.fillRect(rect.x, rect.y, rect.width, rect.height);
	      context.strokeRect(rect.x, rect.y, rect.width, rect.height);
	      context.restore();
	    }
	  }, {
	    key: "firstHandle",
	    get: function get() {
	      return 0;
	    }
	  }, {
	    key: "lastHandle",
	    get: function get() {
	      return 1;
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = {};
	      state.strokeColor = this.strokeColor;
	      state.strokeThickness = this.strokeThickness;
	      state.strokeDashStyle = this.strokeDashStyle;
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      this.strokeColor = state.strokeColor;
	      this.strokeThickness = state.strokeThickness;
	      this.strokeDashStyle = state.strokeDashStyle;
	    }
	  }, {
	    key: "isDummy",
	    value: function isDummy() {
	      return false;
	    }
	  }], [{
	    key: "defaultSize",
	    get: function get() {
	      return new drawing.Size(100, 40);
	    }
	  }]);

	  return InteractiveElement;
	}();
	var LineBuilder = /*#__PURE__*/function (_InteractiveElement) {
	  _inherits(LineBuilder, _InteractiveElement);

	  var _super = _createSuper(LineBuilder);

	  function LineBuilder(p1, p2) {
	    var _this;

	    _classCallCheck(this, LineBuilder);

	    _this = _super.call(this);
	    _this.startPoint = p1 || new drawing.Point(0, 50);
	    _this.endPoint = p2 || new drawing.Point(100, 50);
	    return _this;
	  }

	  _createClass(LineBuilder, [{
	    key: "clone",
	    value: function clone() {
	      return new LineBuilder(this.startPoint.clone(), this.endPoint.clone());
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      return drawing.DrawingUtils.mid(this.startPoint, this.endPoint);
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      return drawing.DrawingUtils.distToLine(point, this.startPoint, this.endPoint);
	    }
	  }, {
	    key: "offset",
	    value: function offset(point) {
	      this.startPoint.addVector(point);
	      this.endPoint.addVector(point);
	    }
	  }, {
	    key: "orientate",
	    value: function orientate(from, to) {
	      this.startPoint = from.clone();
	      this.endPoint = to.clone();
	    }
	  }, {
	    key: "scale",
	    value: function scale(_scale, center) {
	      var matrix = new drawing.Matrix();
	      matrix.translate(center.x, center.y);
	      matrix.scale(_scale, _scale);
	      matrix.translate(-center.x, -center.y);
	      matrix.transformPoint(this.startPoint);
	      matrix.transformPoint(this.endPoint);
	    }
	  }, {
	    key: "toShape",
	    value: function toShape() {
	      var params = {
	        outline: this.exportElement(true),
	        id: "Line"
	      };
	      return new diagramming.Shape(params);
	    }
	  }, {
	    key: "addToContext",
	    value: function addToContext(context, startPath) {
	      if (startPath) context.moveTo(this.startPoint.x, this.startPoint.y);
	      context.lineTo(this.endPoint.x, this.endPoint.y);
	    }
	  }, {
	    key: "draw",
	    value: function draw(context, pen) {
	      context.save();
	      if (!pen) pen = {
	        color: "#000000",
	        width: 1,
	        dashStyle: 0
	      };
	      context.strokeStyle = this.strokeColor || pen.color;
	      context.lineWidth = (this.strokeThickness != undefined ? this.strokeThickness : pen.width) * context._mf_scale;
	      drawing.DashStyle.apply(context, this.strokeDashStyle != undefined ? this.strokeDashStyle : pen.dashStyle);
	      context.beginPath();
	      context.moveTo(this.startPoint.x, this.startPoint.y);
	      context.lineTo(this.endPoint.x, this.endPoint.y);
	      context.stroke();
	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      this.drawControlPoint(context, size, this.startPoint, brush);
	      this.drawControlPoint(context, size, this.endPoint, brush);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var d1 = point.distance(this.startPoint);
	      if (d1 < maxDist) return 0;
	      var d2 = point.distance(this.endPoint);
	      if (d2 < maxDist) return 1;
	      return -1;
	    }
	  }, {
	    key: "updateFromHandle",
	    value: function updateFromHandle(handle, point) {
	      if (handle == 0) this.startPoint = point;
	      if (handle == 1) this.endPoint = point;
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement(startPath) {
	      var result = "";
	      if (startPath) result = "M".concat(this.startPoint.x, ",").concat(this.startPoint.y, " ");
	      result += "L".concat(this.endPoint.x, ",").concat(this.endPoint.y, " ");
	      return result;
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];
	      elements.push(new diagramming.ShapeElement("moveTo", [this.startPoint.x, this.startPoint.y]));
	      elements.push(new diagramming.ShapeElement("lineTo", [this.endPoint.x, this.endPoint.y], this.strokeColor, this.strokeThickness, this.strokeDashStyle));
	      return elements;
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = _get(_getPrototypeOf(LineBuilder.prototype), "saveState", this).call(this);

	      state.startPoint = this.startPoint.clone();
	      state.endPoint = this.endPoint.clone();
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      _get(_getPrototypeOf(LineBuilder.prototype), "loadState", this).call(this, state);

	      this.startPoint = state.startPoint;
	      this.endPoint = state.endPoint;
	    }
	  }], [{
	    key: "fromCenter",
	    value: function fromCenter(point) {
	      var bounds = drawing.Rect.fromCenterAndSize(point, InteractiveElement.defaultSize);
	      var startPoint = new drawing.Point(bounds.x, bounds.y + bounds.height / 2);
	      var endPoint = new drawing.Point(bounds.x + bounds.width, bounds.y + bounds.height / 2);
	      return new LineBuilder(startPoint, endPoint);
	    }
	  }, {
	    key: "default",
	    value: function _default() {
	      return new LineBuilder();
	    }
	  }]);

	  return LineBuilder;
	}(InteractiveElement);
	var BezierBuilder = /*#__PURE__*/function (_InteractiveElement2) {
	  _inherits(BezierBuilder, _InteractiveElement2);

	  var _super2 = _createSuper(BezierBuilder);

	  function BezierBuilder(x1, y1, x2, y2, x3, y3, x4, y4) {
	    var _this2;

	    _classCallCheck(this, BezierBuilder);

	    _this2 = _super2.call(this);
	    _this2.points = [new drawing.Point(x1, y1), new drawing.Point(x2, y2), new drawing.Point(x3, y3), new drawing.Point(x4, y4)];
	    return _this2;
	  }

	  _createClass(BezierBuilder, [{
	    key: "clone",
	    value: function clone() {
	      return BezierBuilder.fromPoints(this.points);
	    }
	  }, {
	    key: "startPoint",
	    get: function get() {
	      return this.points[0];
	    }
	  }, {
	    key: "endPoint",
	    get: function get() {
	      return this.points[3];
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      var x = 0,
	          y = 0;

	      for (var point in this.points) {
	        x += point.x;
	        y += point.y;
	      }

	      return new drawing.Point(x / 4, y / 4);
	    }
	  }, {
	    key: "lastHandle",
	    get: function get() {
	      return 3;
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      return drawing.DrawingUtils.distToBezier(point, this.points, {
	        value: 4
	      });
	    }
	  }, {
	    key: "offset",
	    value: function offset(point) {
	      this.points.forEach(function (p) {
	        return p.addVector(point);
	      });
	    }
	  }, {
	    key: "orientate",
	    value: function orientate(from, to) {
	      this.points[0] = from.clone();
	      this.points[3] = to.clone();
	      var v = new drawing.Point(to.x - from.x, to.y - from.y);
	      var l = Math.sqrt(v.x * v.x + v.y * v.y);
	      var p = new drawing.Point(v.y, -v.x);
	      var left = new drawing.Point(p.x / l, p.y / l);
	      this.points[1] = new drawing.Point(from.x + v.x / 3 + left.x * l / 8, from.y + v.y / 3 + left.y * l / 8);
	      this.points[2] = new drawing.Point(from.x + 2 * v.x / 3 - left.x * l / 8, from.y + 2 * v.y / 3 - left.y * l / 8);
	    }
	  }, {
	    key: "scale",
	    value: function scale(_scale2, center) {
	      var matrix = new drawing.Matrix();
	      matrix.translate(center.x, center.y);
	      matrix.scale(_scale2, _scale2);
	      matrix.translate(-center.x, -center.y);
	      matrix.transformPoint(this.points[0]);
	      matrix.transformPoint(this.points[1]);
	      matrix.transformPoint(this.points[2]);
	      matrix.transformPoint(this.points[3]);
	    }
	  }, {
	    key: "addToContext",
	    value: function addToContext(context, startPath) {
	      context.moveTo(this.points[0].x, this.points[0].y);
	      context.bezierCurveTo(this.points[1].x, this.points[1].y, this.points[2].x, this.points[2].y, this.points[3].x, this.points[3].y);
	    }
	  }, {
	    key: "draw",
	    value: function draw(context, pen) {
	      context.save();
	      if (!pen) pen = {
	        color: "#000000",
	        width: 1,
	        dashStyle: 0
	      };
	      context.strokeStyle = this.strokeColor || pen.color;
	      context.lineWidth = (this.strokeThickness != undefined ? this.strokeThickness : pen.width) * context._mf_scale;
	      drawing.DashStyle.apply(context, this.strokeDashStyle != undefined ? this.strokeDashStyle : pen.dashStyle);
	      context.beginPath();
	      this.addToContext(context);
	      context.stroke();
	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      for (var i = 0; i < 4; i++) {
	        this.drawControlPoint(context, size, this.points[i], brush);
	      }
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      for (var i = 0; i < 4; i++) {
	        var distance = point.distance(this.points[i]);
	        if (distance < maxDist) return i;
	      }

	      return -1;
	    }
	  }, {
	    key: "updateFromHandle",
	    value: function updateFromHandle(handle, point) {
	      this.points[handle] = point;
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = _get(_getPrototypeOf(BezierBuilder.prototype), "saveState", this).call(this);

	      state.points = _toConsumableArray(this.points);
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      _get(_getPrototypeOf(BezierBuilder.prototype), "loadState", this).call(this, state);

	      this.points = state.points;
	    }
	  }, {
	    key: "toShape",
	    value: function toShape() {
	      var params = {
	        outline: this.exportElement(true),
	        id: "Bezier"
	      };
	      return new diagramming.Shape(params);
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement(startPath) {
	      var result = "";
	      if (startPath) result = "M".concat(this.points[0].x, ",").concat(this.points[0].y, " ");
	      result += "C".concat(this.points[1].x, ",").concat(this.points[1].y, ",").concat(this.points[2].x, ",").concat(this.points[2].y, ",").concat(this.points[3].x, ",").concat(this.points[3].y, " ");
	      return result;
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];
	      elements.push(new diagramming.ShapeElement("moveTo", [this.points[0].x, this.points[0].y]));
	      elements.push(new diagramming.ShapeElement("bezierCurveTo", [this.points[1].x, this.points[1].y, this.points[2].x, this.points[2].y, this.points[3].x, this.points[3].y], this.strokeColor, this.strokeThickness, this.strokeDashStyle));
	      return elements;
	    }
	  }], [{
	    key: "fromPoints",
	    value: function fromPoints(points) {
	      return new BezierBuilder(points[0].x, points[0].y, points[1].x, points[1].y, points[2].x, points[2].y, points[3].x, points[3].y);
	    }
	  }, {
	    key: "fromCenter",
	    value: function fromCenter(point) {
	      var bounds = drawing.Rect.fromCenterAndSize(point, InteractiveElement.defaultSize);
	      var points = [new drawing.Point(bounds.x, bounds.y + bounds.height / 2), new drawing.Point(bounds.x + bounds.width / 3, bounds.y), new drawing.Point(bounds.x + bounds.width - bounds.width / 3, bounds.y + bounds.height), new drawing.Point(bounds.x + bounds.width, bounds.y + bounds.height / 2)];
	      var x = 0,
	          y = 0;
	      points.forEach(function (p) {
	        x += p.x;
	        y += p.y;
	      });
	      var center = new drawing.Point(x / 4, y / 4);
	      var newPoints = [].concat(points);
	      newPoints.forEach(function (p) {
	        p.x += point.x - center.x;
	        p.y += point.y - center.y;
	      });
	      return BezierBuilder.fromPoints(newPoints);
	    }
	  }, {
	    key: "default",
	    value: function _default() {
	      var bounds = new drawing.Rect(0, 0, 100, 100);
	      var point = bounds.center();
	      var points = [new drawing.Point(bounds.x, bounds.y + bounds.height / 2), new drawing.Point(bounds.x + bounds.width / 3, bounds.y), new drawing.Point(bounds.x + bounds.width - bounds.width / 3, bounds.y + bounds.height), new drawing.Point(bounds.x + bounds.width, bounds.y + bounds.height / 2)];
	      var x = 0,
	          y = 0;
	      points.forEach(function (p) {
	        x += p.x;
	        y += p.y;
	      });
	      var center = new drawing.Point(x / 4, y / 4);
	      var newPoints = [].concat(points);
	      newPoints.forEach(function (p) {
	        p.x += point.x - center.x;
	        p.y += point.y - center.y;
	      });
	      return BezierBuilder.fromPoints(newPoints);
	    }
	  }]);

	  return BezierBuilder;
	}(InteractiveElement);
	var ArcBuilder = /*#__PURE__*/function (_InteractiveElement3) {
	  _inherits(ArcBuilder, _InteractiveElement3);

	  var _super3 = _createSuper(ArcBuilder);

	  function ArcBuilder(x, y, radius, startAngle, endAngle, anticlockwise) {
	    var _this3;

	    _classCallCheck(this, ArcBuilder);

	    _this3 = _super3.call(this);

	    if (x != undefined) {
	      var points = [];
	      drawing.DrawingUtils.addArcPoints(points, 2, x, y, radius, startAngle, endAngle, anticlockwise);
	      _this3.startPoint = points[0];
	      _this3.endPoint = points[2];
	      _this3.controlPoint = points[1];
	    }

	    return _this3;
	  }

	  _createClass(ArcBuilder, [{
	    key: "clone",
	    value: function clone() {
	      return ArcBuilder.fromPoints(this.startPoint, this.controlPoint, this.endPoint);
	    }
	  }, {
	    key: "lastHandle",
	    get: function get() {
	      return 2;
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      return this.calcCenter();
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      var dist = point.distance(this.startPoint);
	      dist = Math.min(dist, point.distance(this.controlPoint));
	      dist = Math.min(dist, point.distance(this.endPoint));
	      return dist;
	    }
	  }, {
	    key: "offset",
	    value: function offset(point) {
	      this.startPoint.addVector(point);
	      this.endPoint.addVector(point);
	      this.controlPoint.addVector(point);
	    }
	  }, {
	    key: "orientate",
	    value: function orientate(from, to) {
	      this.startPoint = from.clone();
	      this.endPoint = to.clone();
	      var v = new drawing.Point(to.x - from.x, to.y - from.y);
	      var l = Math.sqrt(v.x * v.x + v.y * v.y);
	      var p = new drawing.Point(v.y, -v.x);
	      var left = new drawing.Point(p.x / l, p.y / l);
	      this.controlPoint = new drawing.Point(from.x + v.x * 0.5 - left.x * l / 8, from.y + v.y * 0.5 - left.y * l / 8);
	    }
	  }, {
	    key: "scale",
	    value: function scale(_scale3, center) {
	      var matrix = new drawing.Matrix();
	      matrix.translate(center.x, center.y);
	      matrix.scale(_scale3, _scale3);
	      matrix.translate(-center.x, -center.y);
	      matrix.transformPoint(this.startPoint);
	      matrix.transformPoint(this.endPoint);
	      matrix.transformPoint(this.controlPoint);
	    }
	  }, {
	    key: "addToContext",
	    value: function addToContext(context) {
	      var center = this.center;
	      var radius = Math.abs(center.distance(this.startPoint));
	      var startAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.startPoint));
	      var endAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.endPoint));
	      var ac = drawing.DrawingUtils.ccw(this.startPoint, this.controlPoint, this.endPoint) == 1 ? 0 : 1;
	      context.arc(center.x, center.y, radius, startAngle, endAngle, ac);
	    }
	  }, {
	    key: "draw",
	    value: function draw(context, pen) {
	      context.save();
	      if (!pen) pen = {
	        color: "#000000",
	        width: 1,
	        dashStyle: 0
	      };
	      context.strokeStyle = this.strokeColor || pen.color;
	      context.lineWidth = (this.strokeThickness != undefined ? this.strokeThickness : pen.width) * context._mf_scale;
	      drawing.DashStyle.apply(context, this.strokeDashStyle != undefined ? this.strokeDashStyle : pen.dashStyle);
	      context.beginPath();
	      this.addToContext(context);
	      context.stroke();
	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      this.drawControlPoint(context, size, this.startPoint, brush);
	      this.drawControlPoint(context, size, this.controlPoint, brush);
	      this.drawControlPoint(context, size, this.endPoint, brush);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var d = point.distance(this.startPoint);
	      if (d < maxDist) return 0;
	      var d = point.distance(this.controlPoint);
	      if (d < maxDist) return 1;
	      var d = point.distance(this.endPoint);
	      if (d < maxDist) return 2;
	      return -1;
	    }
	  }, {
	    key: "calcCenter",
	    value: function calcCenter() {
	      var x1 = this.startPoint.x;
	      var y1 = this.startPoint.y;
	      var x2 = this.controlPoint.x;
	      var y2 = this.controlPoint.y;
	      var x3 = this.endPoint.x;
	      var y3 = this.endPoint.y;
	      var x12 = x1 - x2;
	      var x13 = x1 - x3;
	      var y12 = y1 - y2;
	      var y13 = y1 - y3;
	      var y31 = y3 - y1;
	      var y21 = y2 - y1;
	      var x31 = x3 - x1;
	      var x21 = x2 - x1;
	      var sx13 = Math.pow(x1, 2) - Math.pow(x3, 2);
	      var sy13 = Math.pow(y1, 2) - Math.pow(y3, 2);
	      var sx21 = Math.pow(x2, 2) - Math.pow(x1, 2);
	      var sy21 = Math.pow(y2, 2) - Math.pow(y1, 2);
	      var f = (sx13 * x12 + sy13 * x12 + sx21 * x13 + sy21 * x13) / (2 * (y31 * x12 - y21 * x13));
	      var g = (sx13 * y12 + sy13 * y12 + sx21 * y13 + sy21 * y13) / (2 * (x31 * y12 - x21 * y13));
	      return new drawing.Point(-g, -f);
	    }
	  }, {
	    key: "updateFromHandle",
	    value: function updateFromHandle(handle, point) {
	      if (handle == 0) this.startPoint = point.clone();
	      if (handle == 1) this.controlPoint = point.clone();
	      if (handle == 2) this.endPoint = point.clone();
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = _get(_getPrototypeOf(ArcBuilder.prototype), "saveState", this).call(this);

	      state.startPoint = this.startPoint.clone();
	      state.endPoint = this.endPoint.clone();
	      state.controlPoint = this.controlPoint.clone();
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      _get(_getPrototypeOf(ArcBuilder.prototype), "loadState", this).call(this, state);

	      this.startPoint = state.controlPoint.clone();
	      this.endPoint = state.controlPoint.clone();
	      this.controlPoint = state.controlPoint.clone();
	    }
	  }, {
	    key: "toShape",
	    value: function toShape() {
	      var params = {
	        outline: this.exportElement(),
	        id: "Arc"
	      };
	      return new diagramming.Shape(params);
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement() {
	      var center = this.center;
	      var radius = Math.abs(center.distance(this.startPoint));
	      var startAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.startPoint));
	      var endAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.endPoint));
	      var ac = drawing.DrawingUtils.ccw(this.startPoint, this.controlPoint, this.endPoint) == 1 ? 0 : 1;
	      return "X".concat(center.x, ",").concat(center.y, ",").concat(radius, ",").concat(startAngle, ",").concat(endAngle, ",").concat(ac);
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];
	      elements.push(new diagramming.ShapeElement("moveTo", [this.startPoint.x, this.startPoint.y]));
	      var center = this.center;
	      var radius = Math.abs(center.distance(this.startPoint));
	      var startAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.startPoint));
	      var endAngle = drawing.Geometry.degreeToRadian(center.angleBetween(this.endPoint));
	      var ac = drawing.DrawingUtils.ccw(this.startPoint, this.controlPoint, this.endPoint) == 1 ? 0 : 1;
	      elements.push(new diagramming.ShapeElement("arc", [center.x, center.y, radius, startAngle, endAngle, ac], this.strokeColor, this.strokeThickness, this.strokeDashStyle));
	      return elements;
	    }
	  }], [{
	    key: "fromPoints",
	    value: function fromPoints(p1, p2, p3) {
	      var b = new ArcBuilder();
	      b.startPoint = p1;
	      b.controlPoint = p2;
	      b.endPoint = p3;
	      return b;
	    }
	  }, {
	    key: "fromCenter",
	    value: function fromCenter(point) {
	      var bounds = drawing.Rect.fromCenterAndSize(point, InteractiveElement.defaultSize);
	      var b = new ArcBuilder();
	      b.startPoint = new drawing.Point(bounds.x, bounds.y + bounds.height);
	      b.controlPoint = new drawing.Point(bounds.x + bounds.width / 2, bounds.y);
	      b.endPoint = new drawing.Point(bounds.x + bounds.width, bounds.y + bounds.height);
	      return b;
	    }
	  }, {
	    key: "default",
	    value: function _default() {
	      return ArcBuilder.fromCenter(new drawing.Point(InteractiveElement.defaultSize.width / 2, InteractiveElement.defaultSize.height / 2));
	    }
	  }]);

	  return ArcBuilder;
	}(InteractiveElement);
	var RoundRectBuilder = /*#__PURE__*/function (_InteractiveElement4) {
	  _inherits(RoundRectBuilder, _InteractiveElement4);

	  var _super4 = _createSuper(RoundRectBuilder);

	  function RoundRectBuilder(x1, y1, x2, y2, cornerRadius) {
	    var _this4;

	    _classCallCheck(this, RoundRectBuilder);

	    _this4 = _super4.call(this);
	    _this4.topLeft = new drawing.Point(x1, y1);
	    _this4.bottomRight = new drawing.Point(x2, y2);
	    _this4.cornerRadius = cornerRadius;
	    return _this4;
	  }

	  _createClass(RoundRectBuilder, [{
	    key: "clone",
	    value: function clone() {
	      return new RoundRectBuilder(this.topLeft.clone(), this.bottomRight.clone());
	    }
	  }, {
	    key: "startPoint",
	    get: function get() {
	      return this.topLeft;
	    }
	  }, {
	    key: "endPoint",
	    get: function get() {
	      return this.bottomRight;
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      return drawing.Rect.fromPoints(this.topLeft, this.bottomRight).center();
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      var dist = drawing.DrawingUtils.distToLine(point, this.topLeft, new drawing.Point(this.bottomRight.x, this.topLeft.y));
	      dist = Math.min(dist, drawing.DrawingUtils.distToLine(point, new drawing.Point(this.bottomRight.x, this.topLeft.y), this.bottomRight));
	      dist = Math.min(dist, drawing.DrawingUtils.distToLine(point, this.bottomRight, new drawing.Point(this.topLeft.x, this.bottomRight.y)));
	      dist = Math.min(dist, drawing.DrawingUtils.distToLine(point, new drawing.Point(this.topLeft.x, this.bottomRight.y), this.topLeft));
	      return dist;
	    }
	  }, {
	    key: "offset",
	    value: function offset(point) {
	      this.topLeft.addVector(point);
	      this.bottomRight.addVector(point);
	    }
	  }, {
	    key: "orientate",
	    value: function orientate(from, to) {
	      this.topLeft = from.clone();
	      this.bottomRight = to.clone();
	    }
	  }, {
	    key: "scale",
	    value: function scale(_scale4, center) {
	      var matrix = new drawing.Matrix();
	      matrix.translate(center.x, center.y);
	      matrix.scale(_scale4, _scale4);
	      matrix.translate(-center.x, -center.y);
	      matrix.transformPoint(this.topLeft);
	      matrix.transformPoint(this.bottomRight);
	    }
	  }, {
	    key: "draw",
	    value: function draw(context, pen) {
	      context.save();
	      if (!pen) pen = {
	        color: "#000000",
	        width: 1,
	        dashStyle: 0
	      };
	      context.strokeStyle = this.strokeColor || pen.color;
	      context.lineWidth = (this.strokeThickness != undefined ? this.strokeThickness : pen.width) * context._mf_scale;
	      drawing.DashStyle.apply(context, this.strokeDashStyle != undefined ? this.strokeDashStyle : pen.dashStyle);
	      context.beginPath();
	      context.moveTo(this.topLeft.x, this.topLeft.y + this.cornerRadius);
	      context.lineTo(this.topLeft.x, this.bottomRight.y - this.cornerRadius);
	      context.quadraticCurveTo(this.topLeft.x, this.bottomRight.y, this.topLeft.x + this.cornerRadius, this.bottomRight.y);
	      context.lineTo(this.bottomRight.x - this.cornerRadius, this.bottomRight.y);
	      context.quadraticCurveTo(this.bottomRight.x, this.bottomRight.y, this.bottomRight.x, this.bottomRight.y - this.cornerRadius);
	      context.lineTo(this.bottomRight.x, this.topLeft.y + this.cornerRadius);
	      context.quadraticCurveTo(this.bottomRight.x, this.topLeft.y, this.bottomRight.x - this.cornerRadius, this.topLeft.y);
	      context.lineTo(this.topLeft.x + this.cornerRadius, this.topLeft.y);
	      context.quadraticCurveTo(this.topLeft.x, this.topLeft.y, this.topLeft.x, this.topLeft.y + this.cornerRadius);
	      context.stroke();
	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      this.drawControlPoint(context, size, this.topLeft, brush);
	      this.drawControlPoint(context, size, this.bottomRight, brush);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var d1 = point.distance(this.topLeft);
	      if (d1 < maxDist) return 0;
	      var d2 = point.distance(this.bottomRight);
	      if (d2 < maxDist) return 1;
	      return -1;
	    }
	  }, {
	    key: "updateFromHandle",
	    value: function updateFromHandle(handle, point) {
	      if (handle == 0) this.topLeft = point;
	      if (handle == 1) this.bottomRight = point;
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = _get(_getPrototypeOf(RoundRectBuilder.prototype), "saveState", this).call(this);

	      state.topLeft = this.topLeft.clone();
	      state.bottomRight = this.bottomRight.clone();
	      state.cornerRadius = this.cornerRadius;
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      _get(_getPrototypeOf(RoundRectBuilder.prototype), "loadState", this).call(this, state);

	      this.topLeft = state.topLeft;
	      this.bottomRight = state.bottomRight;
	      this.cornerRadius = state.cornerRadius;
	    }
	  }, {
	    key: "toShape",
	    value: function toShape() {
	      var params = {
	        outline: this.exportElement(true),
	        id: "RoundyRect"
	      };
	      return new diagramming.Shape(params);
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement(startPath) {
	      var result = "";
	      if (startPath) result = "M".concat(this.topLeft.x, ",").concat(this.topLeft.y, " ");
	      result += "U".concat(this.topLeft.x, ",").concat(this.topLeft.y, ",").concat(this.bottomRight.x - this.topLeft.x, ",").concat(this.bottomRight.y - this.topLeft.y, ",").concat(this.cornerRadius, " ");
	      return result;
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];
	      elements.push(new diagramming.ShapeElement("moveTo", [this.topLeft.x, this.topLeft.y]));
	      elements.push(new diagramming.ShapeElement("roundRect", [this.topLeft.x, this.topLeft.y, this.bottomRight.x - this.topLeft.x, this.bottomRight.y - this.topLeft.y, this.cornerRadius], this.strokeColor, this.strokeThickness, this.strokeDashStyle));
	      return elements;
	    }
	  }], [{
	    key: "fromPoints",
	    value: function fromPoints(p1, p2) {
	      return new RoundRectBuilder(p1.x, p1.y, p2.x, p2.y, 5);
	    }
	  }, {
	    key: "fromCenter",
	    value: function fromCenter(point) {
	      var bounds = drawing.Rect.fromCenterAndSize(point, InteractiveElement.defaultSize);
	      return RoundRectBuilder.fromPoints(bounds.topLeft(), bounds.bottomRight());
	    }
	  }, {
	    key: "fromBounds",
	    value: function fromBounds(bounds) {
	      return RoundRectBuilder.fromPoints(bounds.topLeft(), bounds.bottomRight());
	    }
	  }, {
	    key: "default",
	    value: function _default() {
	      var bounds = new drawing.Rect(0, 0, 100, 100);
	      return RoundRectBuilder.fromPoints(bounds.topLeft(), bounds.bottomRight());
	    }
	  }]);

	  return RoundRectBuilder;
	}(InteractiveElement);
	var Composite = /*#__PURE__*/function () {
	  function Composite(type, bounds) {
	    _classCallCheck(this, Composite);

	    this.type = type;
	    this.bounds = bounds;
	  }

	  _createClass(Composite, [{
	    key: "clone",
	    value: function clone() {
	      return new Composite(this.type, this.bounds.clone());
	    }
	  }, {
	    key: "getElements",
	    value: function getElements(bounds) {
	      if (bounds == undefined) bounds = this.bounds;

	      if (this.type == "RectangleComposite") {
	        var x1 = bounds.x;
	        var y1 = bounds.y;
	        var x2 = bounds.right();
	        var y2 = bounds.bottom();
	        var list = [];
	        list.push(new LineBuilder(new drawing.Point(x1, y1), new drawing.Point(x2, y1)));
	        list.push(new LineBuilder(new drawing.Point(x2, y1), new drawing.Point(x2, y2)));
	        list.push(new LineBuilder(new drawing.Point(x2, y2), new drawing.Point(x1, y2)));
	        list.push(new LineBuilder(new drawing.Point(x1, y2), new drawing.Point(x1, y1)));
	        return list;
	      }

	      if (this.type == "DiamondComposite") {
	        var x1 = bounds.x;
	        var y1 = bounds.y;
	        var x2 = bounds.right();
	        var y2 = bounds.bottom();
	        var xc = (x1 + x2) / 2;
	        var yc = (y1 + y2) / 2;
	        var list = [];
	        list.push(new LineBuilder(new drawing.Point(xc, y1), new drawing.Point(x2, yc)));
	        list.push(new LineBuilder(new drawing.Point(x2, yc), new drawing.Point(xc, y2)));
	        list.push(new LineBuilder(new drawing.Point(xc, y2), new drawing.Point(x1, yc)));
	        list.push(new LineBuilder(new drawing.Point(x1, yc), new drawing.Point(xc, y1)));
	        return list;
	      }

	      if (this.type == "EllipseComposite") {
	        var list = [];
	        list.push(new ArcBuilder(bounds.center().x, bounds.center().y, bounds.width / 2, 0, Math.PI));
	        list.push(new ArcBuilder(bounds.center().x, bounds.center().y, bounds.width / 2, Math.PI, Math.PI * 2));
	        return list;
	      }
	    }
	  }], [{
	    key: "fromCenter",
	    value: function fromCenter(point, type) {
	      var bounds = drawing.Rect.fromCenterAndSize(point, InteractiveElement.defaultSize);
	      return new Composite(type, bounds);
	    }
	  }, {
	    key: "fromBounds",
	    value: function fromBounds(bounds, type) {
	      return new Composite(type, bounds);
	    }
	  }]);

	  return Composite;
	}();
	var Command = /*#__PURE__*/function () {
	  function Command(type, dropLocation, hitElement, element, elementIndex, outline, filledDecoration) {
	    _classCallCheck(this, Command);

	    this.type = type;

	    if (type == "ChangeCommand") {
	      this.states = new Map();
	      this.newStates = new Map();
	    }

	    this.dropLocation = dropLocation;
	    this.hitElement = hitElement;
	    this.element = element;
	    this.elementIndex = elementIndex;
	    this.outline = outline;
	    this.filledDecoration = filledDecoration;
	  }

	  _createClass(Command, [{
	    key: "registerElement",
	    value: function registerElement(element) {
	      this.states.set(element, element.saveState());
	    }
	  }, {
	    key: "execute",
	    value: function execute(canvas) {
	      var _this5 = this;

	      if (this.type == "ChangeCommand") this.states.forEach(function (v, k) {
	        return _this5.newStates.set(k, k.saveState());
	      });else if (this.type == "AddDecorationCommand") {
	        this.element = this.element.constructor.fromCenter(this.dropLocation, this.element.type);
	        canvas.shapeBuilder.decorations.push(this.element);
	      } else if (this.type == "AddFilledDecorationCommand") {
	        var bounds = new drawing.Rect(this.dropLocation.x, this.dropLocation.y, 25, 25);

	        if (this.element != null) {
	          var elements = this.element.getElements(bounds);
	          this.newDecoration = new FilledDecorationBuilder(elements);
	          this.newDecoration.bounds = bounds;
	          canvas.shapeBuilder.filledDecorations.push(this.newDecoration);
	        } // else {
	        // 	var rect = new RoundRectBuilder(bounds);
	        // 	var newDecoration = new FilledDecorationBuilder([rect]);
	        // 	newDecoration.bounds = bounds;
	        // 	canvas.shapeBuilder.filledDecorations.push(newDecoration);
	        // }

	      } else if (this.type == "AddAnchorCommand") {
	        this.element.setCenter(this.dropLocation);
	        canvas.shapeBuilder.anchorPoints.push(this.element);
	      } else if (this.type == "ReplaceOutlineCommand") {
	        if (this.filledDecoration != null) {
	          var bounds = this.filledDecoration.bounds;
	          this.oldOutline = canvas.clearOutline(this.filledDecoration);

	          if (this.element instanceof Composite) {
	            var _this$filledDecoratio;

	            var elements = this.element.getElements(bounds);

	            (_this$filledDecoratio = this.filledDecoration.outline).push.apply(_this$filledDecoratio, _toConsumableArray(elements));

	            this.newOutline = elements;
	          } else {
	            var element = RoundRectBuilder.fromBounds(bounds);
	            this.filledDecoration.outline.push(element);
	            this.newOutline = [element];
	          }
	        } else {
	          this.oldOutline = canvas.clearOutline();

	          if (this.element instanceof Composite) {
	            var _canvas$shapeBuilder$;

	            var elements = this.element.getElements(new drawing.Rect(0, 0, 100, 100));

	            (_canvas$shapeBuilder$ = canvas.shapeBuilder.outline).push.apply(_canvas$shapeBuilder$, _toConsumableArray(elements));

	            this.newOutline = elements;
	          } else {
	            var element = RoundRectBuilder.fromBounds(new drawing.Rect(0, 0, 100, 100));
	            canvas.shapeBuilder.outline.push(element);
	            this.newOutline = [element];
	          }
	        }
	      } else if (this.type == "ReplaceElementCommand") {
	        var c = this.outline.length;
	        var n = (this.elementIndex + 1) % c;
	        var p = this.elementIndex > 0 ? this.elementIndex - 1 : c - 1;
	        var next = this.outline[n];
	        var prev = this.outline[p];
	        this.element.orientate(prev.endPoint, next.startPoint);
	        this.outline.splice(this.elementIndex, 1, this.element);
	      } else if (this.type == "InsertElementCommand") {
	        this.outline.splice(this.elementIndex, 0, this.element);
	        var c = this.outline.length;
	        var n = (this.elementIndex + 1) % c;
	        var p = this.elementIndex > 0 ? this.elementIndex - 1 : c - 1;
	        var next = this.outline[n];
	        this.nextState = next.saveState();
	        next.scale(2 / 3, next.endPoint);
	        var prev = this.outline[p];
	        this.prevState = prev.saveState();
	        prev.scale(2 / 3, prev.startPoint);
	        this.element.orientate(prev.endPoint, next.startPoint);
	      } else if (this.type == "RemoveElementCommand") {
	        if (this.element instanceof FilledDecorationBuilder) {
	          this.elementIndex = canvas.shapeBuilder.filledDecorations.indexOf(this.element);
	          this.removeElements(canvas.shapeBuilder.filledDecorations, this.element);
	          this.target = canvas.shapeBuilder.filledDecorations;
	        } else if (canvas.shapeBuilder.outline.indexOf(this.element) > -1) {
	          var r = canvas.removeFromOutline(canvas.shapeBuilder.outline, this.element);
	          this.elementIndex = r.index;
	          this.prevState = r.prevState;
	          this.nextState = r.nextState;
	          this.target = canvas.shapeBuilder.outline;
	        } else if (canvas.shapeBuilder.decorations.indexOf(this.element) > -1) {
	          this.elementIndex = canvas.shapeBuilder.decorations.indexOf(this.element);
	          this.removeElements(canvas.shapeBuilder.decorations, this.element);
	          this.target = canvas.shapeBuilder.decorations;
	        } else if (canvas.shapeBuilder.textArea.outline.indexOf(this.element) > -1) {
	          var r = canvas.removeFromOutline(canvas.shapeBuilder.textArea.outline, this.element);
	          this.elementIndex = r.index;
	          this.prevState = r.prevState;
	          this.nextState = r.nextState;
	          this.target = canvas.shapeBuilder.textArea.outline;
	        } else canvas.shapeBuilder.filledDecorations.forEach(function (fd) {
	          if (fd.outline.indexOf(_this5.element) > -1) {
	            var r = canvas.removeFromOutline(fd.outline, _this5.element);
	            _this5.elementIndex = r.index;
	            _this5.prevState = r.prevState;
	            _this5.nextState = r.nextState;
	            _this5.target = fd.outline;
	          }
	        });
	      }
	    }
	  }, {
	    key: "drawHighlight",
	    value: function drawHighlight(context) {
	      //console.log(this.type);
	      context.save();
	      context.strokeThickness = 3;

	      if (this.type == "ReplaceElementCommand") {
	        this.hitElement.draw(context, {
	          color: "#ff0000"
	        });
	      } else if (this.type == "InsertElementCommand") {
	        context.beginPath();
	        context.ellipse(this.dropLocation.x, this.dropLocation.y, 5, 5, Math.PI / 4, 0, 2 * Math.PI);
	        context.closePath();
	        context.strokeStyle = "#0000ff";
	        context.stroke();
	      } else if (this.type == "ReplaceOutlineCommand") {
	        var elements;
	        if (this.hitElement instanceof Composite) elements = this.hitElement.getElements();else elements = this.hitElement.outline;
	        elements.forEach(function (element) {
	          element.draw(context, {
	            color: "#ff0000"
	          });
	        });
	      }

	      context.restore();
	    }
	  }, {
	    key: "undo",
	    value: function undo(canvas) {
	      if (this.type == "ChangeCommand") this.states.forEach(function (v, k) {
	        k.loadState(v);
	      });else if (this.type == "AddDecorationCommand") {
	        // if (this.element instanceof Composite)
	        // 	this.removeElements(canvas.shapeBuilder.filledDecorations, this.element.getElements());
	        // else
	        this.removeElements(canvas.shapeBuilder.decorations, this.element);
	      } else if (this.type == "AddFilledDecorationCommand") {
	        this.removeElements(canvas.shapeBuilder.filledDecorations, this.newDecoration);
	      } else if (this.type == "AddAnchorCommand") {
	        this.removeElements(canvas.shapeBuilder.anchorPoints, this.element);
	      } else if (this.type == "ReplaceOutlineCommand") {
	        if (this.filledDecoration != null) {
	          var _this$filledDecoratio2;

	          canvas.clearOutline(this.filledDecoration);

	          (_this$filledDecoratio2 = this.filledDecoration.outline).push.apply(_this$filledDecoratio2, _toConsumableArray(this.oldOutline)); // foreach (var element in oldOutline)
	          // 	canvas.AppendOutline(element, filledDecoration);

	        } else {
	          var _canvas$shapeBuilder$2;

	          canvas.clearOutline();

	          (_canvas$shapeBuilder$2 = canvas.shapeBuilder.outline).push.apply(_canvas$shapeBuilder$2, _toConsumableArray(this.oldOutline)); // foreach (var element in oldOutline)
	          // 	canvas.AppendOutline(element);

	        }
	      } else if (this.type == "ReplaceElementCommand") {
	        this.outline.splice(this.elementIndex, 1, this.hitElement);
	      } else if (this.type == "InsertElementCommand") {
	        var c = this.outline.length;
	        var n = this.elementIndex % c;
	        var p = this.elementIndex > 0 ? this.elementIndex - 1 : c - 1;
	        this.outline.splice(this.elementIndex, 1);
	        var next = this.outline[n];
	        next.loadState(this.nextState);
	        var prev = this.outline[p];
	        prev.loadState(this.prevState);
	      } else if (this.type == "RemoveElementCommand") {
	        this.target.splice(this.elementIndex, 0, this.element);

	        if (this.prevState) {
	          var c = this.target.length;
	          var n = (this.elementIndex + 1) % c;
	          var p = this.elementIndex > 0 ? this.elementIndex - 1 : c - 1;
	          var next = this.target[n];
	          next.loadState(this.nextState);
	          var prev = this.target[p];
	          prev.loadState(this.prevState);
	        }
	      }
	      canvas.selectedElement = null;
	      canvas.invalidate();
	    }
	  }, {
	    key: "redo",
	    value: function redo(canvas) {
	      if (this.type == "ChangeCommand") this.newStates.forEach(function (v, k) {
	        k.loadState(v);
	      });else if (this.type == "AddDecorationCommand") {
	        canvas.shapeBuilder.decorations.push(this.element);
	      } else if (this.type == "AddFilledDecorationCommand") {
	        canvas.shapeBuilder.filledDecorations.push(this.newDecoration);
	      } else if (this.type == "AddAnchorCommand") {
	        canvas.shapeBuilder.anchorPoints.push(this.element);
	      } else if (this.type == "ReplaceOutlineCommand") {
	        if (this.filledDecoration != null) {
	          var _this$filledDecoratio3;

	          canvas.clearOutline(this.filledDecoration);

	          (_this$filledDecoratio3 = this.filledDecoration.outline).push.apply(_this$filledDecoratio3, _toConsumableArray(this.newOutline));
	        } else {
	          var _canvas$shapeBuilder$3;

	          canvas.clearOutline();

	          (_canvas$shapeBuilder$3 = canvas.shapeBuilder.outline).push.apply(_canvas$shapeBuilder$3, _toConsumableArray(this.newOutline));
	        }
	      } else if (this.type == "ReplaceElementCommand") {
	        this.outline.splice(this.elementIndex, 1, this.element);
	      } else if (this.type == "InsertElementCommand") {
	        this.outline.splice(this.elementIndex, 0, this.element);
	        var c = this.outline.length;
	        var n = (this.elementIndex + 1) % c;
	        var p = this.elementIndex > 0 ? this.elementIndex - 1 : c - 1;
	        var next = this.outline[n];
	        next.scale(2 / 3, next.endPoint);
	        var prev = this.outline[p];
	        prev.scale(2 / 3, prev.startPoint);
	      } else if (this.type == "RemoveElementCommand") {
	        this.execute(canvas);
	      }
	      canvas.selectedElement = null;
	      canvas.invalidate();
	    }
	  }, {
	    key: "removeElements",
	    value: function removeElements(array, elements) {
	      if (elements instanceof Array) {
	        var fi = array.indexOf(elements[0]);
	        array.splice(fi, elements.length);
	      } else array.splice(array.indexOf(elements), 1);
	    }
	  }]);

	  return Command;
	}();
	var FilledDecorationBuilder = /*#__PURE__*/function (_InteractiveElement5) {
	  _inherits(FilledDecorationBuilder, _InteractiveElement5);

	  var _super5 = _createSuper(FilledDecorationBuilder);

	  function FilledDecorationBuilder(outline) {
	    var _this6;

	    _classCallCheck(this, FilledDecorationBuilder);

	    _this6 = _super5.call(this);
	    _this6.outline = outline;
	    _this6.fillColor = "#000000";
	    return _this6;
	  }

	  _createClass(FilledDecorationBuilder, [{
	    key: "bounds",
	    get: function get() {
	      if (!this._bounds) {
	        var p = new drawing.Path(this.exportElement().path);
	        this._bounds = p.getBounds();
	      }

	      return this._bounds;
	    },
	    set: function set(value) {
	      this._bounds = value;
	    }
	  }, {
	    key: "draw",
	    value: function draw(context) {
	      context.save();
	      context.fillStyle = this.fillColor;
	      context.beginPath();
	      var start = true;

	      var _iterator = _createForOfIteratorHelper(this.outline),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var element = _step.value;
	          element.addToContext(context, start);
	          start = false;
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      context.fill();
	      var pen = {
	        color: this.strokeColor,
	        width: this.strokeThickness,
	        dashStyle: this.strokeDashStyle
	      };
	      context.beginPath();

	      var _iterator2 = _createForOfIteratorHelper(this.outline),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var element = _step2.value;
	          element.draw(context, pen);
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      if (this.outline.length) {
	        this.drawControlPoint(context, size, this.center, brush);
	        context.strokeRect(this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height, "#ccc");
	      }
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      var center = this.center;
	      return point.distance(center);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var center = this.center;
	      var dist = point.distance(center);
	      if (dist < maxDist) return 0;
	      if (drawing.DrawingUtils.minDistToRect(point, this.bounds) < maxDist) return 1;
	      return -1;
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      var p = new drawing.Point(0, 0);
	      this.outline.forEach(function (element) {
	        var c = element.center;
	        p.x += c.x;
	        p.y += c.y;
	      });
	      p.x /= this.outline.length;
	      p.y /= this.outline.length;
	      return p;
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement() {
	      var elements = [];
	      var start = true;

	      var _iterator3 = _createForOfIteratorHelper(this.outline),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var element = _step3.value;
	          elements.push(element.exportElement(start));
	          start = false;
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      return {
	        path: elements.join("")
	      };
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];

	      var _iterator4 = _createForOfIteratorHelper(this.outline),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var element = _step4.value;
	          elements = elements.concat(element.exportShapeElement());
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return new diagramming.ShapeDecoration(elements, this.fillColor, this.strokeColor, this.strokeThickness, this.strokeDashStyle);
	    }
	  }, {
	    key: "getElements",
	    value: function getElements(bounds) {
	      var result = [];
	      var offset = new drawing.Point(bounds.center().x - this.bounds.center().x, bounds.center().y - this.bounds.center().y);
	      this.outline.forEach(function (element) {
	        var newElement = element.clone();
	        newElement.offset(offset);
	        result.push(newElement);
	      });
	      return result;
	    }
	  }]);

	  return FilledDecorationBuilder;
	}(InteractiveElement);
	var AnchorPointBuilder = /*#__PURE__*/function (_InteractiveElement6) {
	  _inherits(AnchorPointBuilder, _InteractiveElement6);

	  var _super6 = _createSuper(AnchorPointBuilder);

	  function AnchorPointBuilder(x, y, type, style, size, color) {
	    var _this7;

	    _classCallCheck(this, AnchorPointBuilder);

	    _this7 = _super6.call(this);
	    _this7.center = new drawing.Point(x, y);
	    _this7.style = style;
	    _this7.size = size;
	    if (color) _this7.strokeColor = color;
	    _this7.anchorSize = size * 10;
	    _this7.anchorType = type;
	    return _this7;
	  }

	  _createClass(AnchorPointBuilder, [{
	    key: "clone",
	    value: function clone() {
	      return new AnchorPointBuilder(this.center.x, this.center.y, this.anchorType, this.style, this.size);
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      return this.center.distance(point);
	    }
	  }, {
	    key: "offset",
	    value: function offset(point) {
	      this.center.addVector(point);
	    }
	  }, {
	    key: "setCenter",
	    value: function setCenter(point) {
	      this.center = point;
	    }
	  }, {
	    key: "toShape",
	    value: function toShape() {
	      var params = {
	        outline: this.exportElement(true),
	        id: "Anchor"
	      };
	      return new diagramming.Shape(params);
	    }
	  }, {
	    key: "draw",
	    value: function draw(context, pen) {
	      context.save();
	      if (!pen) pen = {
	        color: "#000000",
	        width: 1,
	        dashStyle: 0
	      };
	      context.strokeStyle = this.strokeColor || pen.color;
	      context.lineWidth = (this.strokeThickness != undefined ? this.strokeThickness : pen.width) * context._mf_scale;
	      drawing.DashStyle.apply(context, this.strokeDashStyle != undefined ? this.strokeDashStyle : pen.dashStyle);
	      context.beginPath();
	      context.ellipse(this.center.x, this.center.y, 5, 5, Math.PI / 4, 0, 2 * Math.PI);

	      if (this.anchorType == AnchorType.In) {
	        context.moveTo(this.center.x + 5, this.center.y);
	        context.lineTo(this.center.x + 15, this.center.y);
	        context.moveTo(this.center.x + 5, this.center.y);
	        context.lineTo(this.center.x + 10, this.center.y - 3);
	        context.moveTo(this.center.x + 5, this.center.y);
	        context.lineTo(this.center.x + 10, this.center.y + 3);
	      } else if (this.anchorType == AnchorType.Out) {
	        context.moveTo(this.center.x + 5, this.center.y);
	        context.lineTo(this.center.x + 15, this.center.y);
	        context.lineTo(this.center.x + 10, this.center.y - 3);
	        context.moveTo(this.center.x + 15, this.center.y);
	        context.lineTo(this.center.x + 10, this.center.y + 3);
	      } else if (this.anchorType == AnchorType.BothWays) {
	        context.moveTo(this.center.x + 5, this.center.y - 3);
	        context.lineTo(this.center.x + 15, this.center.y - 3);
	        context.moveTo(this.center.x + 5, this.center.y - 3);
	        context.lineTo(this.center.x + 10, this.center.y - 6);
	        context.moveTo(this.center.x + 5, this.center.y - 3);
	        context.lineTo(this.center.x + 9, this.center.y);
	        context.moveTo(this.center.x + 5, this.center.y + 3);
	        context.lineTo(this.center.x + 15, this.center.y + 3);
	        context.lineTo(this.center.x + 10, this.center.y);
	        context.moveTo(this.center.x + 15, this.center.y + 3);
	        context.lineTo(this.center.x + 11, this.center.y + 6);
	      }

	      context.closePath();
	      context.stroke();
	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      this.drawControlPoint(context, size, this.center, brush);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var d1 = point.distance(this.center);
	      if (d1 < maxDist) return 0;
	      return -1;
	    }
	  }, {
	    key: "updateFromHandle",
	    value: function updateFromHandle(handle, point) {
	      if (handle == 0) this.center = point;
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement(startPath) {
	      var r = this.anchorSize;
	      var a = r / 4;
	      var result = "O".concat(this.center.x, ",").concat(this.center.y, ",").concat(r, ",").concat(r, " ");

	      if (this.anchorType == AnchorType.In) {
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r * 2, ",").concat(this.center.y);
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y - a);
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y + a);
	      } else if (this.anchorType == AnchorType.Out) {
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r * 2, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y - a);
	        result += "M".concat(this.center.x + r * 2, ",").concat(this.center.y);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y + a);
	      } else if (this.anchorType == AnchorType.BothWays) {
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y - a);
	        result += "L".concat(this.center.x + r * 2, ",").concat(this.center.y - a);
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y - a);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y - a * 2);
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y - a);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y);
	        result += "M".concat(this.center.x + r, ",").concat(this.center.y + a);
	        result += "L".concat(this.center.x + r * 2, ",").concat(this.center.y + a);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y);
	        result += "M".concat(this.center.x + r * 2, ",").concat(this.center.y + a);
	        result += "L".concat(this.center.x + r + r / 2, ",").concat(this.center.y + a * 2);
	      }

	      return result;
	    }
	  }, {
	    key: "saveState",
	    value: function saveState() {
	      var state = _get(_getPrototypeOf(AnchorPointBuilder.prototype), "saveState", this).call(this);

	      state.center = this.center.clone();
	      state.anchorType = this.anchorType;
	      state.style = this.style;
	      state.size = this.size;
	      return state;
	    }
	  }, {
	    key: "loadState",
	    value: function loadState(state) {
	      _get(_getPrototypeOf(AnchorPointBuilder.prototype), "loadState", this).call(this, state);

	      this.center = state.center;
	      this.anchorType = state.anchorType;
	      this.style = state.style;
	      this.size = state.size;
	    }
	  }], [{
	    key: "fromPoint",
	    value: function fromPoint(point) {
	      var type = AnchorType.BothWays;
	      if (!point.allowIncoming) type = AnchorType.Out;
	      if (!point.allowOutgoing) type = AnchorType.In;
	      return new AnchorPointBuilder(point.x, point.y, type, point.markStyle, point.size, point.color);
	    }
	  }, {
	    key: "default",
	    value: function _default(type) {
	      return new AnchorPointBuilder(40, 40, type, diagramming.MarkStyle.Cross, 3);
	    }
	  }]);

	  return AnchorPointBuilder;
	}(InteractiveElement);
	var TextAreaBuilder = /*#__PURE__*/function (_InteractiveElement7) {
	  _inherits(TextAreaBuilder, _InteractiveElement7);

	  var _super7 = _createSuper(TextAreaBuilder);

	  function TextAreaBuilder(outline) {
	    var _this8;

	    _classCallCheck(this, TextAreaBuilder);

	    _this8 = _super7.call(this);
	    _this8.outline = outline;

	    _this8.outline.forEach(function (element) {
	      element.ignoreStyle = true;
	    });

	    return _this8;
	  }

	  _createClass(TextAreaBuilder, [{
	    key: "bounds",
	    get: function get() {
	      if (!this._bounds) {
	        var p = new drawing.Path(this.exportElement().path);
	        this._bounds = p.getBounds();
	      }

	      return this._bounds;
	    },
	    set: function set(value) {
	      this._bounds = value;
	    }
	  }, {
	    key: "draw",
	    value: function draw(context) {
	      context.save();
	      context.beginPath();
	      var start = true;

	      var _iterator5 = _createForOfIteratorHelper(this.outline),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var element = _step5.value;
	          element.addToContext(context, start);
	          start = false;
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      context.fillStyle = "rgba(0, 0, 100, 0.5)";
	      context.fill();
	      var pen = {
	        color: this.strokeColor,
	        width: this.strokeThickness,
	        dashStyle: this.strokeDashStyle
	      };
	      context.beginPath();

	      var _iterator6 = _createForOfIteratorHelper(this.outline),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var element = _step6.value;
	          element.draw(context, pen);
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      context.restore();
	    }
	  }, {
	    key: "drawControlPoints",
	    value: function drawControlPoints(context, size, brush) {
	      if (this.outline.length) {
	        this.drawControlPoint(context, size, this.center, brush);
	        context.strokeRect(this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height, "#ccc");
	      }
	    }
	  }, {
	    key: "distance",
	    value: function distance(point) {
	      var center = this.center;
	      return point.distance(center);
	    }
	  }, {
	    key: "hitTestHandle",
	    value: function hitTestHandle(point, maxDist) {
	      var center = this.center;
	      var dist = point.distance(center);
	      if (dist < maxDist) return 0;
	      if (drawing.DrawingUtils.minDistToRect(point, this.bounds) < maxDist) return 1;
	      return -1;
	    }
	  }, {
	    key: "center",
	    get: function get() {
	      var p = new drawing.Point(0, 0);
	      this.outline.forEach(function (element) {
	        var c = element.center;
	        p.x += c.x;
	        p.y += c.y;
	      });
	      p.x /= this.outline.length;
	      p.y /= this.outline.length;
	      return p;
	    }
	  }, {
	    key: "exportElement",
	    value: function exportElement() {
	      var elements = [];
	      var start = true;

	      var _iterator7 = _createForOfIteratorHelper(this.outline),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var element = _step7.value;
	          elements.push(element.exportElement(start));
	          start = false;
	        }
	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }

	      return {
	        path: elements.join("")
	      };
	    }
	  }, {
	    key: "exportShapeElement",
	    value: function exportShapeElement() {
	      var elements = [];

	      var _iterator8 = _createForOfIteratorHelper(this.outline),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var element = _step8.value;
	          elements = elements.concat(element.exportShapeElement());
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }

	      return new diagramming.ShapeDecoration(elements, this.fillColor, this.strokeColor, this.strokeThickness, this.strokeDashStyle);
	    }
	  }, {
	    key: "getElements",
	    value: function getElements(bounds) {
	      var result = [];
	      var offset = new drawing.Point(bounds.center().x - this.bounds.center().x, bounds.center().y - this.bounds.center().y);
	      this.outline.forEach(function (element) {
	        var newElement = element.clone();
	        newElement.offset(offset);
	        result.push(newElement);
	      });
	      return result;
	    }
	  }], [{
	    key: "default",
	    value: function _default() {
	      var elements = [];
	      elements.push(new LineBuilder(new drawing.Point(0, 0), new drawing.Point(0, 100)));
	      elements.push(new LineBuilder(new drawing.Point(0, 100), new drawing.Point(100, 100)));
	      elements.push(new LineBuilder(new drawing.Point(100, 100), new drawing.Point(100, 0)));
	      elements.push(new LineBuilder(new drawing.Point(100, 0), new drawing.Point(0, 0)));
	      return new TextAreaBuilder(elements);
	    }
	  }]);

	  return TextAreaBuilder;
	}(InteractiveElement);

	var ShapeBuilder = /*#__PURE__*/function () {
	  function ShapeBuilder(shape, offset) {
	    _classCallCheck(this, ShapeBuilder);

	    this.outline = null;
	    this.decorations = null;
	    this.filledDecorations = [];
	    this.anchorPoints = null;
	    this.shape = shape;
	    this.offset = offset || new drawing.Point(0, 0);
	    this.parseShape();
	  }

	  _createClass(ShapeBuilder, [{
	    key: "draw",
	    value: function draw(context) {
	      context.save();
	      context.translate(this.offset.x, this.offset.y);
	      context.beginPath();
	      context.strokeStyle = "black";
	      context.fillStyle = "#fff";
	      context.fillRect(0, 0, 100, 100);
	      context.fillStyle = "black";

	      if (this.outline) {
	        var _iterator = _createForOfIteratorHelper(this.outline),
	            _step;

	        try {
	          for (_iterator.s(); !(_step = _iterator.n()).done;) {
	            var element = _step.value;
	            element.draw(context);
	          }
	        } catch (err) {
	          _iterator.e(err);
	        } finally {
	          _iterator.f();
	        }
	      }

	      if (this.decorations) {
	        var _iterator2 = _createForOfIteratorHelper(this.decorations),
	            _step2;

	        try {
	          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	            var element = _step2.value;
	            element.draw(context);
	          }
	        } catch (err) {
	          _iterator2.e(err);
	        } finally {
	          _iterator2.f();
	        }
	      }

	      if (this.filledDecorations) {
	        this.filledDecorations.forEach(function (fd) {
	          fd.draw(context);
	        });
	      }

	      if (this.anchorPoints) {
	        var _iterator3 = _createForOfIteratorHelper(this.anchorPoints),
	            _step3;

	        try {
	          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	            var element = _step3.value;
	            element.draw(context);
	          }
	        } catch (err) {
	          _iterator3.e(err);
	        } finally {
	          _iterator3.f();
	        }
	      }

	      if (this.useTextArea()) {
	        this.textArea.draw(context);
	      } //context.stroke();


	      context.restore();
	    }
	  }, {
	    key: "parseShape",
	    value: function parseShape() {
	      var _this = this;

	      var renderer = new diagramming.ShapeRenderer(this.shape);
	      this.outline = this.createBuilders(this.shape.outlineElements || renderer.outlineBuilder);
	      this.decorations = this.createBuilders(this.shape.decorationElements || renderer.decorationBuilder);
	      this.anchorPoints = [];
	      var sd = this.shape.shapeDecorationElements || renderer.shapeDecorationBuilder;

	      if (sd && sd.length) {
	        this.filledDecorations = [];
	        sd.forEach(function (d) {
	          var b = new FilledDecorationBuilder(_this.createBuilders(d.elements)); //					b.path = this.shape.params.shapeDecorations[i].path;

	          b.fillColor = d.brush || d.fillColor;
	          b.strokeColor = d.pen || d.strokeColor; // ?pen

	          b.strokeThickness = d.strokeThickness;
	          b.strokeDashStyle = d.strokeDashStyle;

	          _this.filledDecorations.push(b);
	        });
	      }

	      if (this.shape.anchorPattern) {
	        this.shape.anchorPattern.points.forEach(function (point) {
	          var builder = AnchorPointBuilder.fromPoint(point);

	          _this.anchorPoints.push(builder);
	        });
	      }

	      if (this.shape.textAreaElements) {
	        this.textArea = new TextAreaBuilder(this.createBuilders(this.shape.textAreaElements));
	      } else {
	        this.textArea = TextAreaBuilder.default();
	      }
	    }
	  }, {
	    key: "createBuilders",
	    value: function createBuilders(commands) {
	      this.lastPoint = new drawing.Point(0, 0);
	      var builders = [];
	      if (!commands) return builders;

	      var _iterator4 = _createForOfIteratorHelper(commands),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var command = _step4.value;
	          var b = this.createBuilder(command);

	          if (b) {
	            b.command = command;
	            builders.push(b);
	          }
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return builders;
	    }
	  }, {
	    key: "createBuilder",
	    value: function createBuilder(command) {
	      switch (command.func) {
	        case "moveTo":
	          {
	            this.lastPoint = _construct(drawing.Point, _toConsumableArray(command.args));
	            break;
	          }

	        case "lineTo":
	          {
	            var b = new LineBuilder(this.lastPoint.clone(), _construct(drawing.Point, _toConsumableArray(command.args)));
	            this.lastPoint = b.endPoint;
	            break;
	          }

	        case "line":
	          {
	            var b = new LineBuilder(new drawing.Point(command.args[0], command.args[1]), new drawing.Point(command.args[2], command.args[3]));
	            this.lastPoint = b.endPoint;
	            break;
	          }

	        case "bezierCurveTo":
	          {
	            var b = _construct(BezierBuilder, [this.lastPoint.x, this.lastPoint.y].concat(_toConsumableArray(command.args)));

	            this.lastPoint = b.points[3];
	            break;
	          }

	        case "bezier":
	          {
	            var b = _construct(BezierBuilder, _toConsumableArray(command.args));

	            this.lastPoint = b.points[3];
	            break;
	          }

	        case "arc":
	          {
	            var b = _construct(ArcBuilder, _toConsumableArray(command.args)); //if (this.lastPoint) b.startPoint = this.lastPoint.clone();


	            this.lastPoint = b.endPoint;
	            break;
	          }

	        case "roundRect":
	          {
	            var b = _construct(RoundRectBuilder, _toConsumableArray(command.args));

	            this.lastPoint = b.bottomRight;
	            break;
	          }
	      }

	      if (b) {
	        b.fillColor = command.fillColor;
	        b.strokeColor = command.strokeColor;
	        b.strokeThickness = command.strokeThickness;
	        b.strokeDashStyle = command.strokeDashStyle;
	        return b;
	      }

	      return null;
	    }
	  }, {
	    key: "exportShape",
	    value: function exportShape(shapeId) {
	      var params = {};
	      params.id = shapeId;
	      params.outline = this.exportElements(this.outline, true);
	      params.decoration = this.exportElements(this.decorations);
	      params.shapeDecorations = this.exportElements(this.filledDecorations, false, true); // compatibility for older js vers

	      var b = this.outline.find(function (b) {
	        return b.strokeColor != undefined;
	      });
	      if (b) params.outlinePen = b.strokeColor;
	      var b = this.decorations.find(function (b) {
	        return b.strokeColor != undefined;
	      });
	      if (b) params.decorationPen = b.strokeColor;

	      if (this.filledDecorations.length) {
	        params.shapeDecorationPen = this.filledDecorations[0].strokeColor;
	        params.shapeDecorationBrush = this.filledDecorations[0].fillColor;
	      } //


	      if (this.anchorPoints != null) {
	        var anchorPattern = new diagramming.AnchorPattern();
	        this.anchorPoints.forEach(function (builder) {
	          var p = builder.center;
	          if (builder.anchorType == AnchorType.In) anchorPattern.points.push(new diagramming.AnchorPoint(p.x, p.y, true, false, builder.style, builder.strokeColor, builder.size));
	          if (builder.anchorType == AnchorType.Out) anchorPattern.points.push(new diagramming.AnchorPoint(p.x, p.y, false, true, builder.style, builder.strokeColor, builder.size));
	          if (builder.anchorType == AnchorType.BothWays) anchorPattern.points.push(new diagramming.AnchorPoint(p.x, p.y, true, true, builder.style, builder.strokeColor, builder.size));
	        });
	      }

	      var shape = new diagramming.Shape(params);
	      shape.outlineElements = this.exportShapeElements(this.outline);
	      shape.decorationElements = this.exportShapeElements(this.decorations);
	      shape.shapeDecorationElements = this.exportShapeElements(this.filledDecorations, true);
	      shape.anchorPattern = anchorPattern;

	      if (this.useTextArea()) {
	        shape.textAreaElements = this.exportShapeElements(this.textArea.outline);
	        var params = {};
	        params.outline = this.exportElements(this.textArea.outline, true);
	        var textShape = new diagramming.Shape(params);
	        textShape.outlineElements = this.textArea.outline;
	        var textRenderer = new diagramming.ShapeRenderer(textShape);
	        var b = textRenderer.outlineBounds;
	        shape.textArea = drawing.Rect.fromLTRB(b.minX, b.minY, b.maxX, b.maxY);
	      } else shape.textArea = this.shape.textArea;

	      return shape;
	    }
	  }, {
	    key: "exportElements",
	    value: function exportElements(elementBuilders, merge, array) {
	      if (elementBuilders == null) return null;
	      var elements = [];
	      var startPath = true;
	      elementBuilders.forEach(function (b) {
	        elements.push(b.exportElement(startPath));
	        if (merge) startPath = false;
	      });
	      if (array) return elements;
	      return elements.join("");
	    }
	  }, {
	    key: "exportShapeElements",
	    value: function exportShapeElements(elementBuilders, array) {
	      if (elementBuilders == null) return null;
	      var elements = [];
	      elementBuilders.forEach(function (b) {
	        if (array) elements.push(b.exportShapeElement());else elements = elements.concat(b.exportShapeElement());
	      });
	      return elements;
	    }
	  }, {
	    key: "useTextArea",
	    value: function useTextArea() {
	      return this.textArea && this.showTextArea;
	    }
	  }, {
	    key: "allElements",
	    value: function allElements() {
	      var elements = [];
	      if (this.outline) elements = elements.concat(this.outline);
	      if (this.decorations) elements = elements.concat(this.decorations);

	      if (this.filledDecorations) {
	        this.filledDecorations.forEach(function (fd) {
	          elements = elements.concat(fd);
	          fd.outline.forEach(function (element) {
	            return elements.push(element);
	          });
	        });
	      }

	      if (this.anchorPoints) elements = elements.concat(this.anchorPoints);

	      if (this.useTextArea()) {
	        elements = elements.concat(this.textArea);
	        this.textArea.outline.forEach(function (element) {
	          return elements.push(element);
	        });
	      }

	      return elements;
	    }
	  }, {
	    key: "nearestElement",
	    value: function nearestElement(point, maxDist, elements) {
	      // if (elements == null)
	      // 	return null;
	      if (!elements) elements = this.allElements();
	      var minDistElement = null;
	      var anchorElement = null;
	      var minDist = Number.MAX_VALUE;
	      var minAnchorDist = Number.MAX_VALUE;

	      var _iterator5 = _createForOfIteratorHelper(elements),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var element = _step5.value;

	          if (element instanceof AnchorPointBuilder) {
	            var distance = element.distance(point);

	            if (distance < minAnchorDist) {
	              minAnchorDist = distance;
	              anchorElement = element;
	            }
	          }
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      var _iterator6 = _createForOfIteratorHelper(elements),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var element = _step6.value;
	          var distance = element.distance(point);

	          if (distance < minDist) {
	            minDist = distance;
	            minDistElement = element;
	          }
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      if (minAnchorDist <= 5) return anchorElement;else return minDist < maxDist ? minDistElement : null;
	    }
	  }, {
	    key: "hitTestDropTarget",
	    value: function hitTestDropTarget(point, newElement) {
	      if (newElement instanceof Composite || newElement instanceof RoundRectBuilder) {
	        var target = this.nearestElement(point, 5, this.outline);
	        if (target != null) return new Command("ReplaceOutlineCommand", point, this, newElement);

	        if (this.filledDecorations != null) {
	          for (var i = 0; i < this.filledDecorations.length; i++) {
	            var filledDecoration = this.filledDecorations[i];
	            var element = this.nearestElement(point, 5, filledDecoration.outline);

	            if (element != null) {
	              return new Command("ReplaceOutlineCommand", point, filledDecoration, newElement, null, null, filledDecoration);
	            }
	          }
	        }

	        if (newElement instanceof Composite) return new Command("AddFilledDecorationCommand", point, null, newElement);else return new Command("AddDecorationCommand", point, null, newElement);
	      } else if (newElement instanceof InteractiveElement) {
	        var cmd = this.hitTestOutlineTarget(this.outline, point, newElement);
	        if (cmd != null) return cmd;

	        if (this.useTextArea() && newElement instanceof LineBuilder) {
	          var cmd = this.hitTestOutlineTarget(this.textArea.outline, point, newElement);
	          if (cmd != null) return cmd;
	        }

	        if (this.filledDecorations != null) {
	          for (var i = 0; i < this.filledDecorations.length; i++) {
	            var filledDecoration = this.filledDecorations[i];
	            var decorCmd = this.hitTestOutlineTarget(filledDecoration.outline, point, newElement);
	            if (decorCmd != null) return decorCmd;
	          }
	        }

	        return new Command("AddDecorationCommand", point, null, newElement);
	      }
	    }
	  }, {
	    key: "hitTestOutlineTarget",
	    value: function hitTestOutlineTarget(outline, point, newElement) {
	      var outlineElements = outline != null ? outline.length : 0;

	      for (var i = 0; i < outlineElements; i++) {
	        var child = outline[i];
	        var handle = child.hitTestHandle(point, this.handlesSize);

	        if (handle == child.firstHandle) {
	          return new Command("InsertElementCommand", child.startPoint, null, newElement, i, outline);
	        }
	      }

	      var outlineElement = this.nearestElement(point, 5, outline);

	      if (outlineElement != null) {
	        return new Command("ReplaceElementCommand", point, outlineElement, newElement, outline.indexOf(outlineElement), outline);
	      }

	      return null;
	    }
	  }, {
	    key: "hitTest",
	    value: function hitTest(point, activeElement) {
	      if (activeElement == null) return null;

	      if (activeElement instanceof AnchorPointBuilder) {
	        var i = this.anchorPoints.indexOf(activeElement);

	        if (i > -1) {
	          var handle = activeElement.hitTestHandle(point, 4);
	          if (handle != -1) return new ElementController("AnchorController", activeElement, handle);
	        }
	      }

	      if (activeElement instanceof FilledDecorationBuilder) {
	        var handle = activeElement.hitTestHandle(point, this.handlesSize);
	        if (handle == 0) return new ElementController("FilledDecorationMoveController", null, handle, activeElement);
	        if (handle == 1) return new ElementController("FilledDecorationResizeController", null, handle, activeElement);
	      }

	      if (this.outline != null) {
	        var controller = this.hitTestOutline(this.outline, activeElement, point, null);
	        if (controller != null) return controller;
	      }

	      if (this.decorations != null) {
	        var i = this.decorations.indexOf(activeElement);

	        if (i > -1) {
	          var handle = activeElement.hitTestHandle(point, this.handlesSize);
	          if (handle != -1) return new ElementController("ElementController", activeElement, handle, null);
	        }
	      }

	      if (this.filledDecorations != null) {
	        for (var i = 0; i < this.filledDecorations.length; i++) {
	          var controller = this.hitTestOutline(this.filledDecorations[i].outline, activeElement, point, this.filledDecorations[i]);
	          if (controller != null) return controller;
	        }
	      }

	      if (this.textArea != null) {
	        var controller = this.hitTestOutline(this.textArea.outline, activeElement, point, this.textArea);
	        if (controller != null) return controller;
	      }

	      return null;
	    }
	  }, {
	    key: "hitTestOutline",
	    value: function hitTestOutline(outline, child, point, filledDecoration) {
	      var outlineElements = outline != null ? outline.length : 0;
	      var i = outline.indexOf(child);

	      if (i > -1) {
	        var handle = child.hitTestHandle(point, this.handlesSize);

	        if (outlineElements > 1 && handle == child.firstHandle) {
	          var adjacent = outline[i - 1 < 0 ? outlineElements - 1 : i - 1];
	          return new ElementController("OutlineController", child, handle, filledDecoration, adjacent, adjacent.lastHandle);
	        } else if (outlineElements > 1 && handle == child.lastHandle) {
	          var adjacent = outline[(i + 1) % outlineElements];
	          return new ElementController("OutlineController", child, handle, filledDecoration, adjacent, adjacent.firstHandle);
	        } else if (handle != -1) {
	          return new ElementController("ElementController", child, handle, filledDecoration);
	        }
	      }

	      return null;
	    }
	    /**
	    * Creates a new Shape from the current content of the design canvas.
	    * @param {String} shapeId The shape's string identifier.
	    */

	  }], [{
	    key: "createShape",
	    value: function createShape(shapeId, outlineElements, decorationElements, shapeDecorationElements) {
	      var shape = new diagramming.Shape({
	        id: shapeId
	      });
	      shape.outlineElements = outlineElements;
	      shape.decorationElements = decorationElements;
	      shape.shapeDecorationElements = shapeDecorationElements;
	      var b = new ShapeBuilder(shape);
	      return b.exportShape(shapeId);
	    }
	  }]);

	  return ShapeBuilder;
	}();

	var ElementController = /*#__PURE__*/function () {
	  function ElementController(type, element, handle, filledDecoration, adjacent, adjacentHandle) {
	    var _this2 = this;

	    _classCallCheck(this, ElementController);

	    this.type = type;
	    this.element = element;
	    this.handle = handle;
	    this.filledDecoration = filledDecoration;
	    this.adjacent = adjacent;
	    this.adjacentHandle = adjacentHandle;
	    this.changeCommand = new Command("ChangeCommand");
	    if (element) this.changeCommand.registerElement(element);
	    if (this.type == "OutlineController") this.changeCommand.registerElement(adjacent);

	    if (this.type.indexOf("FilledDecoration") > -1) {
	      this.filledDecoration.outline.forEach(function (element) {
	        return _this2.changeCommand.registerElement(element);
	      });
	      this.center = this.filledDecoration.center;
	      this.currentScale = 1;
	    }
	  }

	  _createClass(ElementController, [{
	    key: "onMouseDown",
	    value: function onMouseDown(point) {
	      this.hasMoved = false;
	      this.previousPosition = point;
	      if (this.type == "FilledDecorationResizeController") this.initialDistance = point.distance(this.center);
	    }
	  }, {
	    key: "onMouseMove",
	    value: function onMouseMove(point) {
	      var _this3 = this;

	      this.hasMoved = true;

	      if (this.type == "FilledDecorationMoveController") {
	        var offset = new drawing.Point(point.x - this.previousPosition.x, point.y - this.previousPosition.y);

	        if (offset.x || offset.y) {
	          this.filledDecoration.outline.forEach(function (element) {
	            return element.offset(offset);
	          });
	          this.filledDecoration.bounds.offset(offset.x, offset.y);
	          this.previousPosition = point;
	        }

	        return;
	      }

	      if (this.type == "FilledDecorationResizeController") {
	        var newDistance = point.distance(this.center);
	        var newScale = newDistance / this.initialDistance;
	        var dscale = newScale / this.currentScale;
	        this.filledDecoration.outline.forEach(function (element) {
	          element.scale(dscale, _this3.center);
	        });
	        this.filledDecoration.bounds.scaleCentered(dscale, dscale);
	        this.currentScale = newScale;
	        return;
	      }

	      if (this.element) {
	        this.element.updateFromHandle(this.handle, point);
	        if (this.filledDecoration) this.filledDecoration.bounds = null;
	      }

	      if (this.type == "OutlineController") {
	        this.adjacent.updateFromHandle(this.adjacentHandle, point.clone());
	      }
	    }
	  }, {
	    key: "onMouseUp",
	    value: function onMouseUp(point) {}
	  }]);

	  return ElementController;
	}();

	var ShapeCanvas = /*#__PURE__*/function (_Diagram) {
	  _inherits(ShapeCanvas, _Diagram);

	  var _super = _createSuper(ShapeCanvas);

	  function ShapeCanvas() {
	    var _this;

	    _classCallCheck(this, ShapeCanvas);

	    _this = _super.call(this);
	    _this.shapeSize = 50;
	    _this.selectedHandlesBrush = "#ffffff";
	    _this.pointedHandlesBrush = "#cccccc";
	    _this.shadowsStyle = 0;
	    _this.showGrid = true;
	    _this.backBrush = "#eeeeee";
	    _this.gridSizeX = 10;
	    _this.gridSizeY = 10;
	    _this.gridStyle = diagramming.GridStyle.Lines;
	    _this.gridColor = "#ffffff";
	    return _this;
	  }

	  _createClass(ShapeCanvas, [{
	    key: "doRepaint",
	    value: function doRepaint(repaintArgs) {
	      var matrix = repaintArgs.matrix;
	      var viewport = repaintArgs.viewport;
	      this.context = repaintArgs.context;
	      var scale = repaintArgs.scale;
	      if (!this.context) return;
	      var clipRect = viewport;
	      this.context._mf_transform = matrix;
	      this.context._mf_scale = scale;
	      this.context._mf_minVisibleFontSize = this.minVisibleFontSize;
	      this.context._mf_measureUnit = this.measureUnit;
	      this.context.save();
	      this.drawBackground(repaintArgs.zoomFactor, repaintArgs.disabled);
	      this.context.transform.apply(this.context, matrix.matrix());
	      this.context.lineWidth = 1 / scale;
	      if (this.showGrid) this.drawGrid(clipRect, viewport);
	      var zOrder = this.getZOrder();

	      for (var i = 0; i < zOrder.length; i++) {
	        var element = zOrder[i];
	        element.draw(this.context, false, false);
	      }

	      this.raiseRepaint(repaintArgs);
	      this.drawForeground();
	      this.context.restore();
	      this.repainting = false;
	    }
	  }, {
	    key: "drawForeground",
	    value: function drawForeground() {
	      var offset = this.shapeBuilder ? this.shapeBuilder.offset : new drawing.Point(0, 0);
	      this.context.save();
	      this.context.translate(offset.x, offset.y);
	      if (this.selectedElement != null) this.selectedElement.drawControlPoints(this.context, this.handlesSize, this.selectedHandlesBrush);
	      if (this.pointedElement != null && this.selectedElement != this.pointedElement) this.pointedElement.drawControlPoints(this.context, this.handlesSize, this.pointedHandlesBrush);
	      if (this.dropCommand != null) this.dropCommand.drawHighlight(this.context);
	      this.context.restore();
	    }
	  }, {
	    key: "clearOutline",
	    value: function clearOutline(filledDecoration) {
	      if (filledDecoration) {
	        var elements = filledDecoration.outline;
	        filledDecoration.outline = [];
	        return elements;
	      }

	      if (this.shapeBuilder.outline != null) {
	        var elements = this.shapeBuilder.outline;
	        this.shapeBuilder.outline = [];
	        return elements;
	      }

	      return [];
	    }
	  }, {
	    key: "removeFromOutline",
	    value: function removeFromOutline(outline, element) {
	      if (outline.length < 3) {
	        return {
	          index: -1
	        };
	      }

	      var elementIndex = outline.indexOf(element);

	      if (elementIndex > -1) {
	        var c = outline.length;
	        var n = (elementIndex + 1) % c;
	        var p = elementIndex > 0 ? elementIndex - 1 : c - 1;
	        var next = outline[n];
	        var prev = outline[p];
	        var prevState = prev.saveState();
	        var nextState = next.saveState();
	        var center = element.center;
	        outline.splice(elementIndex, 1);
	        prev.orientate(prev.startPoint, center);
	        next.orientate(center, next.endPoint);
	        return {
	          index: elementIndex,
	          prevState: prevState,
	          nextState: nextState
	        };
	      }

	      return {
	        index: -1
	      };
	    }
	  }, {
	    key: "selectedElement",
	    get: function get() {
	      return this._selectedElement;
	    },
	    set: function set(value) {
	      if (this._selectedElement != value) {
	        this._selectedElement = value;

	        if (value == null) {
	          if (this.pointedElement) this.pointedElement = null;
	        }
	      }
	    }
	  }, {
	    key: "shapeBuilder",
	    get: function get() {
	      return this._shapeBuilder;
	    },
	    set: function set(value) {
	      if (this._shapeBuilder) this.removeElement(this._shapeBuilder);
	      this._shapeBuilder = value;
	      this._shapeBuilder.handlesSize = this.handlesSize;
	      this.addElement(this._shapeBuilder);
	      this.invalidate();
	    }
	  }, {
	    key: "raiseSizeChanged",
	    value: function raiseSizeChanged() {}
	    /**
	    	* Gets or sets a value indicating whether the diagram has changed since loading it.
	    	* @type {Boolean}
	    	* @summary true if the diagram has changed, or false otherwise.
	    	*/

	  }, {
	    key: "dirty",
	    get: function get() {
	      return this._dirty;
	    },
	    set: function set(value) {
	      // if (Diagram.suppressSetDirty)
	      // 	return;
	      if (value === undefined) value = true;
	      this._dirty = value;
	    }
	  }, {
	    key: "setDirty",
	    value: function setDirty(value) {
	      this.dirty = value;
	    }
	  }, {
	    key: "handlesSize",
	    get: function get() {
	      return this.shapeSize * this.scale / 10;
	    }
	  }]);

	  return ShapeCanvas;
	}(diagramming.Diagram);

	var ShapeView = /*#__PURE__*/function (_DiagramView) {
	  _inherits(ShapeView, _DiagramView);

	  var _super = _createSuper(ShapeView);

	  function ShapeView(element) {
	    var _this;

	    _classCallCheck(this, ShapeView);

	    _this = _super.call(this, element, new ShapeCanvas(), ShapeView);
	    _this.behavior = diagramming.Behavior.DoNothing;
	    _this.undoHistory = [];
	    _this.currentCommand = -1;
	    _this.offset = new drawing.Point(0, 0);
	    _this.zoomFactor = 50;
	    return _this;
	  }

	  _createClass(ShapeView, [{
	    key: "initialize",
	    value: function initialize() {
	      _get(_getPrototypeOf(ShapeView.prototype), "initialize", this).call(this);

	      this.mouseInputDispatcher.onPointerDown = this.onPointerDown.bind(this);
	      this.mouseInputDispatcher.onPointerMove = this.onPointerMove.bind(this);
	      this.mouseInputDispatcher.onPointerUp = this.onPointerUp.bind(this);
	      this.keyboardInputDispatcher.onKeyUp = this.onKeyUp.bind(this);
	      var bounds = controls.DomUtils.getBounds(this.element.parentNode, this.element.parentNode.parentNode);
	      this.element.width = bounds.width;
	      this.element.height = bounds.height;
	      var w = bounds.width / this.canvas.scale;
	      var h = bounds.height / this.canvas.scale;
	      this.canvas.bounds = new drawing.Rect(0, 0, w, h);
	      this.offset = new drawing.Point((w - 100) / 2, (h - 100) / 2);
	      this.offset.x -= w / this.canvas.gridSizeX - Math.floor(w / this.canvas.gridSizeX);
	      this.offset.y -= h / this.canvas.gridSizeY - Math.floor(h / this.canvas.gridSizeY);
	    }
	  }, {
	    key: "onBeforeRepaint",
	    value: function onBeforeRepaint(sender, args) {
	      var matrix = new drawing.Matrix();
	      var scale = this.zoomFactor / 100 / drawing.GraphicsUnit.getPixel(this.diagram.measureUnit);
	      matrix.scale(scale, scale);
	      args.matrix = matrix;
	      args.scale = scale;
	      args.zoomFactor = this.zoomFactor;
	      args.viewport = this.diagram.bounds;
	      args.context = this.context;
	      args.disabled = !this.enabled;
	      args.doClip = false;
	      var b = this.canvas.bounds;
	      var r = new drawing.Rect(0, 0, b.width * scale, b.height * scale);
	      args.viewport = r;
	      this.canvas.context.fillStyle = "cyan";
	      this.canvas.context.fillRect(0, 0, b.width * scale, b.height * scale);
	      sender.doRepaint(args);
	    }
	  }, {
	    key: "resetVirtualScroll",
	    value: function resetVirtualScroll() {}
	  }, {
	    key: "recalcVirtualScroll",
	    value: function recalcVirtualScroll() {}
	  }, {
	    key: "clientToDoc",
	    value: function clientToDoc(point) {
	      var x = point.x;
	      var y = point.y;
	      var p = new drawing.Point(x / this.canvas.scale, y / this.canvas.scale);
	      return new drawing.Point(p.x + this.canvas.bounds.x - this.offset.x, p.y + this.canvas.bounds.y - this.offset.y);
	    }
	  }, {
	    key: "onElementDrag",
	    value: function onElementDrag(element, position) {
	      var point = this.clientToDoc(position);
	      if (element instanceof AnchorPointBuilder) this.canvas.dropCommand = new Command("AddAnchorCommand", point, null, element);else this.canvas.dropCommand = this.canvas.shapeBuilder.hitTestDropTarget(point, element);
	      this.canvas.invalidate();
	    }
	  }, {
	    key: "onElementDrop",
	    value: function onElementDrop(element) {
	      if (element && this.canvas.dropCommand != null) {
	        this.canvas.dropCommand.execute(this.canvas);
	        this.saveCommand(this.canvas.dropCommand);
	        this.canvas.dropCommand = null;
	        this.canvas.selectedElement = null;
	        this.canvas.invalidate();
	        this.designer.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	      }
	    }
	  }, {
	    key: "onPointerDown",
	    value: function onPointerDown(position, button, id) {
	      var point = this.clientToDoc(position);
	      this.controller = this.canvas.shapeBuilder.hitTest(point, this.selectedElement);
	      if (!this.controller) this.controller = this.canvas.shapeBuilder.hitTest(point, this.pointedElement);
	      if (this.controller != null) this.controller.onMouseDown(point);
	    }
	  }, {
	    key: "onPointerMove",
	    value: function () {
	      var _onPointerMove = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee(position, id) {
	        var point, align, pointedElement, p;
	        return regeneratorRuntime.wrap(function _callee$(_context) {
	          while (1) {
	            switch (_context.prev = _context.next) {
	              case 0:
	                point = this.clientToDoc(position);
	                align = this.canvas.alignToGrid; // || (Keyboard.Modifiers & ModifierKeys.Shift) != 0;

	                if (this.controller != null) {
	                  if (align) point = this.alignPointToGrid(point);
	                  this.controller.onMouseMove(point);
	                  this.canvas.invalidate();
	                } else {
	                  pointedElement = this.canvas.shapeBuilder.nearestElement(point, 10);

	                  if (pointedElement != null && pointedElement != this.pointedElement) {
	                    this.pointedElement = pointedElement;
	                    this.canvas.invalidate();
	                  }
	                }

	                p = point.newWithOffset(this.offset.x, this.offset.y);
	                this.updateDragIndicator(p);

	              case 5:
	              case "end":
	                return _context.stop();
	            }
	          }
	        }, _callee, this);
	      }));

	      function onPointerMove(_x, _x2) {
	        return _onPointerMove.apply(this, arguments);
	      }

	      return onPointerMove;
	    }()
	  }, {
	    key: "onPointerUp",
	    value: function () {
	      var _onPointerUp = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee2(position, button, id) {
	        var point, align;
	        return regeneratorRuntime.wrap(function _callee2$(_context2) {
	          while (1) {
	            switch (_context2.prev = _context2.next) {
	              case 0:
	                point = this.clientToDoc(position);
	                align = this.canvas.alignToGrid; // || (Keyboard.Modifiers & ModifierKeys.Shift) != 0;

	                if (this.controller != null) {
	                  if (align) point = this.alignPointToGrid(point);
	                  this.controller.onMouseUp(point);

	                  if (this.controller.hasMoved) {
	                    this.controller.changeCommand.execute(this);
	                    this.saveCommand(this.controller.changeCommand);
	                  }

	                  this.controller = null;
	                  this.canvas.invalidate();
	                  this.selectedElement = this.pointedElement;
	                  this.designer.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	                } else {
	                  this.selectedElement = this.canvas.shapeBuilder.nearestElement(point, 10);
	                  this.canvas.invalidate();
	                }

	              case 3:
	              case "end":
	                return _context2.stop();
	            }
	          }
	        }, _callee2, this);
	      }));

	      function onPointerUp(_x3, _x4, _x5) {
	        return _onPointerUp.apply(this, arguments);
	      }

	      return onPointerUp;
	    }()
	  }, {
	    key: "onKeyUp",
	    value: function () {
	      var _onKeyUp = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee3(target, keyCode, recorded, value) {
	        return regeneratorRuntime.wrap(function _callee3$(_context3) {
	          while (1) {
	            switch (_context3.prev = _context3.next) {
	              case 0:
	                if (this.selectedElement) {
	                  if (keyCode == 46 || keyCode == 127 || navigator.platform.toLowerCase().indexOf('mac') > -1 && keyCode == 8) {
	                    this.removeElement(this.selectedElement);
	                  }
	                }

	              case 1:
	              case "end":
	                return _context3.stop();
	            }
	          }
	        }, _callee3, this);
	      }));

	      function onKeyUp(_x6, _x7, _x8, _x9) {
	        return _onKeyUp.apply(this, arguments);
	      }

	      return onKeyUp;
	    }()
	  }, {
	    key: "removeElement",
	    value: function removeElement(element) {
	      var command = new Command("RemoveElementCommand", null, null, element);
	      command.execute(this.canvas);
	      this.saveCommand(command);
	      this.selectedElement = null;
	      this.canvas.invalidate();
	      this.designer.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	    }
	  }, {
	    key: "saveCommand",
	    value: function saveCommand(command) {
	      this.undoHistory.splice(this.currentCommand + 1, this.undoHistory.length - this.currentCommand - 1);
	      this.undoHistory.push(command);
	      this.currentCommand++;
	    }
	  }, {
	    key: "undo",
	    value: function undo() {
	      if (this.currentCommand >= 0) {
	        var command = this.undoHistory[this.currentCommand--];
	        this.fromCommand = true;
	        command.undo(this.canvas);
	        this.fromCommand = false;
	        this.designer.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	      }
	    }
	  }, {
	    key: "redo",
	    value: function redo() {
	      if (this.currentCommand < this.undoHistory.length - 1) {
	        var command = this.undoHistory[++this.currentCommand];
	        this.fromCommand = true;
	        command.redo(this.canvas);
	        this.fromCommand = false;
	        this.designer.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	      }
	    }
	  }, {
	    key: "importShape",
	    value: function importShape(shape) {
	      var showTextArea = this.canvas.shapeBuilder ? this.canvas.shapeBuilder.showTextArea : false;
	      this.canvas.shapeBuilder = new ShapeBuilder(shape, this.offset);
	      this.canvas.shapeBuilder.showTextArea = showTextArea;
	    }
	    /**
	    * Copies the current selection of items to the clipboard.
	    */

	  }, {
	    key: "copyToClipboard",
	    value: function copyToClipboard() {
	      if (!this.selectedElement) return;
	      window.mf_clipboard = this.selectedElement;
	    }
	    /**
	    * Pastes diagram items from the clipboard.
	    * @param {Number} offsetX Horizontal offset of pasted items from their original positions.
	    * @param {Number} offsetY Vertical offset of pasted items from their original positions.
	    */

	  }, {
	    key: "pasteFromClipboard",
	    value: function pasteFromClipboard(offsetX, offsetY) {
	      var element = window.mf_clipboard;

	      if (element) {
	        var point = element.center.clone();
	        point.offset(offsetX, offsetY);
	        var command;
	        if (element instanceof FilledDecorationBuilder) command = new Command("AddFilledDecorationCommand", point, null, element);else command = new Command("AddDecorationCommand", point, null, element);
	        command.execute(this.canvas);
	        this.saveCommand(command);
	      }
	    }
	  }, {
	    key: "alignPointToGrid",
	    value: function alignPointToGrid(point) {
	      return new drawing.Point(Math.floor(point.x / this.canvas.gridSizeX) * this.canvas.gridSizeX, Math.floor(point.y / this.canvas.gridSizeY) * this.canvas.gridSizeY);
	    }
	  }, {
	    key: "selectedElement",
	    get: function get() {
	      return this.canvas.selectedElement;
	    },
	    set: function set(value) {
	      if (this.canvas.selectedElement != value) {
	        this.canvas.selectedElement = value;
	        this.designer.selectedElement = value;
	      }
	    }
	  }, {
	    key: "pointedElement",
	    get: function get() {
	      return this.canvas.pointedElement;
	    },
	    set: function set(value) {
	      if (this.canvas.pointedElement != value) {
	        this.canvas.pointedElement = value;
	      }
	    }
	    /**
	    * Creates and initializes a new ShapeDesigner from the specified element. 
	    * This method is static and can be called without creating an instance of the class.
	    * @param {HTMLCanvasElement} element The DOM element that the DiagramView should be attached to.
	    * @param {DiagramDocument} [document] The DiagramDocument instance this control is associated with.
	    * @returns {ShapeDesigner} The newly created ShapeDesigner object.
	    */

	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var div = document.createElement('div');
	      div.style.cssText = this.style.cssText;
	      this.style.cssText = "";
	      var canvas = document.createElement('canvas');
	      canvas.id = this.getAttribute("id");
	      div.appendChild(canvas);
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = ShapeView.create(canvas);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "create",
	    value: function create(element, document) {
	      return controls.Control.createControl(ShapeView, element, document);
	    }
	  }]);

	  return ShapeView;
	}(diagramming.DiagramView);

	var ShapePalette = /*#__PURE__*/function (_NodeListView) {
	  _inherits(ShapePalette, _NodeListView);

	  var _super = _createSuper(ShapePalette);

	  function ShapePalette(element) {
	    var _this;

	    _classCallCheck(this, ShapePalette);

	    _this = _super.call(this, element);
	    _this.templatesLabel = "Decorations";
	    _this.primitivesLabel = "Elements";
	    _this.anchorPointsLabel = "Anchor Points";
	    _this.labelBrush = "#495f77";
	    _this.iconSize = null;
	    _this.padding = 5;
	    _this.measureUnit = drawing.GraphicsUnit.Pixel;
	    _this.drawShadow = false;

	    _this.fillShapes();

	    return _this;
	  }

	  _createClass(ShapePalette, [{
	    key: "fillShapes",
	    value: function fillShapes() {
	      var diagram = new diagramming.Diagram();
	      var labelStyle = new diagramming.Style();
	      labelStyle.brush = this.labelBrush;
	      labelStyle.stroke = this.labelBrush;
	      labelStyle.textColor = "#fff";
	      labelStyle.fontSize = 13;
	      labelStyle.backBrush = this.labelBrush;
	      var labelBounds = new drawing.Rect(0, 0, 120, 20);
	      var nodeStyle = new diagramming.Style();
	      nodeStyle.brush = "#fff";
	      nodeStyle.stroke = "#000";
	      nodeStyle.backBrush = "#fff";
	      var nodeBounds = new drawing.Rect(0, 0, 100, 40);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = labelBounds.clone();
	      node.text = this.templatesLabel;
	      node.style = labelStyle;
	      this.addNode(node, "", true, true);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = Composite.fromBounds(nodeBounds, "RectangleComposite");
	      node.shape = diagramming.Shapes.Rectangle();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = Composite.fromBounds(nodeBounds, "DiamondComposite");
	      node.shape = diagramming.Shapes.Rhombus();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = Composite.fromBounds(nodeBounds, "EllipseComposite");
	      node.shape = diagramming.Shapes.Ellipse();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = labelBounds.clone();
	      node.style = labelStyle;
	      node.text = this.primitivesLabel;
	      this.addNode(node, "", true, true);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = LineBuilder.default();
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = BezierBuilder.default();
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = ArcBuilder.default();
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = RoundRectBuilder.default();
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = labelBounds.clone();
	      node.style = labelStyle;
	      node.text = this.anchorPointsLabel;
	      this.addNode(node, "", true, true);
	      nodeBounds = new drawing.Rect(0, 0, 40, 40);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = AnchorPointBuilder.default(AnchorType.In);
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = AnchorPointBuilder.default(AnchorType.Out);
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	      var node = new diagramming.ShapeNode(diagram);
	      node.bounds = nodeBounds.clone();
	      node.tag = AnchorPointBuilder.default(AnchorType.BothWays);
	      node.shape = node.tag.toShape();
	      node.style = nodeStyle;
	      this.addNode(node);
	    }
	  }, {
	    key: "onMouseMove",
	    value: function onMouseMove(e) {
	      _get(_getPrototypeOf(ShapePalette.prototype), "onMouseMove", this).call(this, e);

	      if (this.draggedNode != null) {
	        var target = this.targetAsDiagramView(e);

	        if (target) {
	          var cursor = controls.DomUtils.getCursorPos(e, target.element);
	          target.onElementDrag(this.draggedNode.tag.clone(), cursor);
	          target.element.parentNode.style.cursor = 'move';
	        }
	      }
	    }
	  }, {
	    key: "onMouseLeftButtonUp",
	    value: function () {
	      var _onMouseLeftButtonUp = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee(e) {
	        var target, cursor;
	        return regeneratorRuntime.wrap(function _callee$(_context) {
	          while (1) {
	            switch (_context.prev = _context.next) {
	              case 0:
	                if (!(this.draggedNode == null)) {
	                  _context.next = 2;
	                  break;
	                }

	                return _context.abrupt("return");

	              case 2:
	                target = this.targetAsDiagramView(e);

	                if (!(target != null)) {
	                  _context.next = 12;
	                  break;
	                }

	                if (target.dragIndicator) {
	                  _context.next = 6;
	                  break;
	                }

	                return _context.abrupt("return");

	              case 6:
	                cursor = controls.DomUtils.getCursorPos(e, target.element);
	                target.onElementDrop(this.draggedNode.tag, cursor);
	                target.removeDragIndicator();
	                delete window.mf_drag;
	                target.diagram.invalidate();
	                target.element.parentNode.style.cursor = 'default';

	              case 12:
	                document.body.style.cursor = 'default';
	                this._draggedNode = null;
	                this.removeDragShape();

	              case 15:
	              case "end":
	                return _context.stop();
	            }
	          }
	        }, _callee, this);
	      }));

	      function onMouseLeftButtonUp(_x) {
	        return _onMouseLeftButtonUp.apply(this, arguments);
	      }

	      return onMouseLeftButtonUp;
	    }()
	  }, {
	    key: "targetAsDiagramView",
	    value: function targetAsDiagramView(e) {
	      var etarget = e.target;
	      if (e.composed) etarget = e.composedPath()[0];

	      if (etarget.nodeType === 1) {
	        if (etarget.id) {
	          var target = controls.Control.findControl(etarget.id);

	          if (target != null) {
	            if (controls.ControlUtils.isInstanceOfType(ShapeView, target)) {
	              return target;
	            }
	          }
	        }
	      }

	      return null;
	    }
	  }], [{
	    key: "create",
	    value: function create(element) {
	      return controls.Control.createControl(ShapePalette, element);
	    }
	  }]);

	  return ShapePalette;
	}(diagramming.NodeListView);

	/**
	* @class Represents an interactive vector-drawing control that can be used to design node shapes.
	*/

	var ShapeDesigner = /*#__PURE__*/function (_Control) {
	  _inherits(ShapeDesigner, _Control);

	  var _super = _createSuper(ShapeDesigner);

	  /**
	  * Initializes a new instance of the ShapeDesigner class.	
	  * @constructor
	  * @param {HTMLDivElement} element The DOM Element this ShapeDesigner is associated with.
	  */
	  function ShapeDesigner(element) {
	    _classCallCheck(this, ShapeDesigner);

	    return _super.call(this, element);
	  }

	  _createClass(ShapeDesigner, [{
	    key: "initialize",
	    value: function initialize() {
	      _get(_getPrototypeOf(ShapeDesigner.prototype), "initialize", this).call(this);

	      this.element.style.display = "grid";
	      this.element.style.gridTemplateColumns = "1fr 140px";
	      this.element.style.position = "relative";
	      var bounds = controls.DomUtils.getBounds(this.element, this.element.parentNode);
	      var div = document.createElement("div");
	      div.style.height = bounds.height + "px";
	      div.style.overflow = "hidden";
	      var canvasElement = document.createElement("canvas");
	      canvasElement.id = this.element.id + "_view";
	      canvasElement.height = bounds.height;
	      div.appendChild(canvasElement);
	      this.element.appendChild(div);
	      this.view = ShapeView.create(canvasElement);
	      this.view.designer = this;
	      var div = document.createElement("div");
	      div.style.width = "140px";
	      div.style.overflowX = "hidden";
	      div.style.overflowY = "auto";
	      div.style.height = bounds.height + "px";
	      var canvasElement = document.createElement("canvas");
	      canvasElement.height = bounds.height;
	      canvasElement.width = "120";
	      div.appendChild(canvasElement);
	      this.element.appendChild(div);
	      this.palette = ShapePalette.create(canvasElement);
	      var window = new commonUi.Window();
	      window.allowResize = false;
	      window.allowMaximize = false;
	      window.allowMinimize = false;
	      window.allowPin = false;
	      window.title = "Properties";
	      window.host = this;
	      window.template = this.generatePropertyPanelTemplate();
	      this.element.appendChild(window.draw());
	      window.attach();
	      window.autoSize();
	      window.visible = false;
	      this.propertyPanel = window;
	      this.showShapeProperties = true;
	    }
	  }, {
	    key: "dispose",
	    value: function dispose() {
	      this.view.dispose();
	      this.palette.dispose();
	      this.propertyPanel.dispose();

	      _get(_getPrototypeOf(ShapeDesigner.prototype), "dispose", this).call(this);
	    }
	  }, {
	    key: "getContent",
	    value: function getContent() {
	      return this.element;
	    }
	  }, {
	    key: "generatePropertyPanelTemplate",
	    value: function generatePropertyPanelTemplate() {
	      var t = document.createElement("div");
	      t.style.display = "flex";
	      t.style.flexDirection = "column";
	      t.style.alignItems = "stretch";
	      t.style.padding = "4px";
	      t.style.rowGap = "4px";
	      var l = document.createElement("label");
	      l.innerText = "Stroke Color";
	      t.appendChild(l);
	      var c = document.createElement("input");
	      c.id = this.element.id + "p_strokecolor";
	      c.type = "color";
	      c.style.width = "auto";
	      t.appendChild(c);
	      var l = document.createElement("label");
	      l.id = this.element.id + "l_strokethickness";
	      l.innerText = "Stroke Thickness";
	      t.appendChild(l);
	      var c = document.createElement("input");
	      c.id = this.element.id + "p_strokethickness";
	      c.type = "number";
	      c.min = -1;
	      c.max = 10;
	      c.onchange = this.setProp.bind(this);
	      t.appendChild(c);
	      var l = document.createElement("label");
	      l.id = this.element.id + "l_strokedashstyle";
	      l.innerText = "Stroke Dash Style";
	      t.appendChild(l);
	      var c = document.createElement("select");
	      c.id = this.element.id + "p_strokedashstyle";
	      Object.entries(drawing.DashStyle).forEach(function (i) {
	        if (i[1] instanceof Function) ; else {
	          var option = document.createElement("option");
	          option.value = i[1];
	          option.text = i[0];
	          c.appendChild(option);
	        }
	      });
	      c.onchange = this.setProp.bind(this);
	      t.appendChild(c);
	      var l = document.createElement("label");
	      l.id = this.element.id + "l_fillcolor";
	      l.innerText = "Fill Color";
	      t.appendChild(l);
	      var c = document.createElement("input");
	      c.id = this.element.id + "p_fillcolor";
	      c.type = "color";
	      c.style.width = "auto";
	      c.onchange = this.setProp.bind(this);
	      t.appendChild(c); // Anchor pattern

	      var l = document.createElement("label");
	      l.id = this.element.id + "l_anchorstyle";
	      l.innerText = "Style";
	      t.appendChild(l);
	      var c = document.createElement("select");
	      c.id = this.element.id + "p_anchorstyle";
	      Object.entries(diagramming.MarkStyle).forEach(function (i) {
	        if (i[1] instanceof Function) ; else {
	          var option = document.createElement("option");
	          option.value = i[1];
	          option.text = i[0];
	          c.appendChild(option);
	        }
	      });
	      c.onchange = this.setProp.bind(this);
	      t.appendChild(c);
	      var l = document.createElement("label");
	      l.id = this.element.id + "l_anchorsize";
	      l.innerText = "Size";
	      t.appendChild(l);
	      var c = document.createElement("input");
	      c.id = this.element.id + "p_anchorsize";
	      c.type = "number";
	      c.min = 1;
	      c.max = 20;
	      c.onchange = this.setProp.bind(this);
	      t.appendChild(c);
	      return t.outerHTML;
	    }
	  }, {
	    key: "rebindPropertyPanel",
	    value: function rebindPropertyPanel(element) {
	      if (!element) return;
	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_strokecolor");
	      c.value = element.strokeColor;
	      c.onchange = this.setProp.bind(this);
	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_strokethickness");
	      var l = this.propertyPanel.element.querySelector("#" + this.element.id + "l_strokethickness");

	      if (element instanceof AnchorPointBuilder) {
	        c.style.display = "none";
	        l.style.display = "none";
	      } else {
	        c.style.display = "block";
	        l.style.display = "block";
	        c.value = element.strokeThickness || -1;
	        c.onchange = this.setProp.bind(this);
	      }

	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_strokedashstyle");
	      var l = this.propertyPanel.element.querySelector("#" + this.element.id + "l_strokedashstyle");

	      if (element instanceof AnchorPointBuilder) {
	        c.style.display = "none";
	        l.style.display = "none";
	      } else {
	        c.style.display = "block";
	        l.style.display = "block";
	        c.value = element.strokeDashStyle;
	        c.onchange = this.setProp.bind(this);
	      }

	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_fillcolor");
	      var l = this.propertyPanel.element.querySelector("#" + this.element.id + "l_fillcolor");

	      if (element instanceof FilledDecorationBuilder) {
	        c.style.display = "block";
	        l.style.display = "block";
	        c.value = element.fillColor;
	        c.onchange = this.setProp.bind(this);
	      } else {
	        c.style.display = "none";
	        l.style.display = "none";
	      }

	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_anchorstyle");
	      var l = this.propertyPanel.element.querySelector("#" + this.element.id + "l_anchorstyle");

	      if (element instanceof AnchorPointBuilder) {
	        c.style.display = "block";
	        l.style.display = "block";
	        c.value = element.style;
	        c.onchange = this.setProp.bind(this);
	      } else {
	        c.style.display = "none";
	        l.style.display = "none";
	      }

	      var c = this.propertyPanel.element.querySelector("#" + this.element.id + "p_anchorsize");
	      var l = this.propertyPanel.element.querySelector("#" + this.element.id + "l_anchorsize");

	      if (element instanceof AnchorPointBuilder) {
	        c.style.display = "block";
	        l.style.display = "block";
	        c.value = element.size;
	        c.onchange = this.setProp.bind(this);
	      } else {
	        c.style.display = "none";
	        l.style.display = "none";
	      }
	    }
	  }, {
	    key: "setProp",
	    value: function setProp(e) {
	      if (!this.selectedElement) return;
	      if (e.target.id.indexOf("strokecolor") > -1) this.selectedElement.strokeColor = e.target.value;else if (e.target.id.indexOf("strokethickness") > -1) this.selectedElement.strokeThickness = +e.target.value == -1 ? undefined : +e.target.value;else if (e.target.id.indexOf("strokedashstyle") > -1) this.selectedElement.strokeDashStyle = +e.target.value;else if (e.target.id.indexOf("fillcolor") > -1) this.selectedElement.fillColor = e.target.value;else if (e.target.id.indexOf("anchorstyle") > -1) this.selectedElement.style = +e.target.value;else if (e.target.id.indexOf("anchorsize") > -1) this.selectedElement.size = +e.target.value;
	      this.view.canvas.invalidate();
	      this.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	    }
	    /**
	    * Imports a Shape into the designer's drawing canvas.
	    * @param {Shape} shape A Shape instance.
	    */

	  }, {
	    key: "importShape",
	    value: function importShape(shape) {
	      this.selectedElement = null;
	      this.view.importShape(shape);
	      this.raiseEvent(Events.shapeChanged, controls.EventArgs.Empty);
	    }
	    /**
	    * Creates a new Shape from the current content of the design canvas.
	    * @param {String} shapeId The shape's string identifier.
	    */

	  }, {
	    key: "exportShape",
	    value: function exportShape(shapeId) {
	      if (this.view.canvas == null) return null;
	      return this.view.canvas.shapeBuilder.exportShape(shapeId);
	    }
	    /**
	    * Undoes the most recent user action.
	    */

	  }, {
	    key: "undo",
	    value: function undo() {
	      this.view.undo();
	    }
	    /**
	    * Executes again the most recently undone user action.
	    */

	  }, {
	    key: "redo",
	    value: function redo() {
	      this.view.redo();
	    }
	  }, {
	    key: "removeElement",
	    value: function removeElement(element) {
	      this.view.removeElement(element);
	    }
	    /**
	    * Copies the currently selected element to the clipboard.
	    */

	  }, {
	    key: "copyToClipboard",
	    value: function copyToClipboard() {
	      this.view.copyToClipboard();
	    }
	    /**
	    * Pastes a previously copied element from the clipboard.
	    */

	  }, {
	    key: "pasteFromClipboard",
	    value: function pasteFromClipboard(offsetX, offsetY) {
	      this.view.pasteFromClipboard(offsetX, offsetY);
	    }
	  }, {
	    key: "refresh",
	    value: function refresh() {
	      this.view.canvas.invalidate();
	      this.rebindPropertyPanel(this.selectedElement);
	    }
	    /**
	    * Gets or sets the selected element in the shape designer.
	    * @type {InteractiveElement}
	    * @summary An InteractiveElement instance.
	    */

	  }, {
	    key: "selectedElement",
	    get: function get() {
	      return this.view.canvas.selectedElement;
	    },
	    set: function set(value) {
	      if (this.view.selectedElement != value) {
	        this.view.selectedElement = value;
	      }

	      if (value != null && !value.ignoreStyle && !(value instanceof TextAreaBuilder)) {
	        this.rebindPropertyPanel(value);

	        if (this.showShapeProperties) {
	          this.propertyPanel.visible = true;
	          this.propertyPanel.autoSize();
	        }
	      } else this.propertyPanel.visible = false;
	    }
	    /**
	    * Gets or sets a value indicating whether to display the property panel.
	    * @type {Boolean}
	    * @summary true to display the property panel, or false otherwise. 
	    * The default value is true.
	    */

	  }, {
	    key: "showShapeProperties",
	    get: function get() {
	      return this._showShapeProperties;
	    },
	    set: function set(value) {
	      if (this._showShapeProperties != value) {
	        this._showShapeProperties = value;
	      }
	    }
	    /**
	    * Gets or sets a value indicating whether to display the shape's text area.
	    * @type {Boolean}
	    * @summary true to display the text area, or false otherwise. 
	    * The default value is false.
	    */

	  }, {
	    key: "showTextArea",
	    get: function get() {
	      return this.view.canvas.shapeBuilder.showTextArea;
	    },
	    set: function set(value) {
	      this.view.canvas.shapeBuilder.showTextArea = value;

	      if (!value) {
	        if (this.selectedElement && this.selectedElement.ignoreStyle) this.selectedElement = null;
	      }

	      this.view.canvas.invalidate();
	    }
	    /**
	    * Gets or sets a string specifying the label of outline templates category in shape designer toolbox.
	    * @type {String}
	    * @summary The label of outline templates category.
	    */

	  }, {
	    key: "templatesLabel",
	    get: function get() {
	      return this.palette.templatesLabel;
	    },
	    set: function set(value) {
	      this.palette.templatesLabel = value;
	    }
	    /**
	    * Gets or sets a string specifying the label of graphic primitives category in shape designer toolbox.
	    * @type {String}
	    * @summary The label of graphic primitives category.
	    */

	  }, {
	    key: "primitivesLabel",
	    get: function get() {
	      return this.palette.primitivesLabel;
	    },
	    set: function set(value) {
	      this.palette.primitivesLabel = value;
	    }
	    /**
	    * Gets or sets a string specifying the label of graphic AnchorPoints category in shape designer toolbox.
	    * @type {String}
	    * @summary The label of graphic AnchorPoints category.
	    */

	  }, {
	    key: "anchorPointsLabel",
	    get: function get() {
	      return this.palette.anchorPointsLabel;
	    },
	    set: function set(value) {
	      this.palette.anchorPointsLabel = value;
	    }
	    /**
	    * Gets or sets a value indicating whether the alignment grid is visible.
	    * @type {Boolean}
	    * @summary true if the alignment grid is visible, or false otherwise.
	    */

	  }, {
	    key: "showGrid",
	    get: function get() {
	      return this.view.canvas.showGrid;
	    },
	    set: function set(value) {
	      this.view.canvas.showGrid = value;
	    }
	    /**
	    * Gets or sets a value indicating whether the diagram items should be aligned to a grid.
	    * @type {Boolean}
	    * @summary true if the diagram items should be aligned to a grid, or false otherwise.
	    */

	  }, {
	    key: "alignToGrid",
	    get: function get() {
	      return this.view.canvas.alignToGrid;
	    },
	    set: function set(value) {
	      this.view.canvas.alignToGrid = value;
	    }
	    /**
	    * Gets or sets the horizontal distance between adjacent grid points.
	    * @type {Number}
	    * @summary The horizontal distance between adjacent grid points.
	    */

	  }, {
	    key: "gridSizeX",
	    get: function get() {
	      return this.view.canvas.gridSizeX;
	    },
	    set: function set(value) {
	      this.view.canvas.gridSizeX = value;
	    }
	    /**
	    * Gets or sets the vertical distance between adjacent grid points.
	    * @type {Number}
	    * @summary The vertical distance between adjacent grid points.
	    */

	  }, {
	    key: "gridSizeY",
	    get: function get() {
	      return this.view.canvas.gridSizeY;
	    },
	    set: function set(value) {
	      this.view.canvas.gridSizeY = value;
	    }
	    /**
	    * Gets or sets the theme of the control.
	    * @type {Theme}
	    * @summary An instance of the Theme class.
	    */

	  }, {
	    key: "theme",
	    get: function get() {
	      return this._theme;
	    },
	    set: function set(value) {
	      if (this._theme != value) {
	        this._theme = value;

	        if (this.shadowParent) {
	          var links = this.shadowParent.querySelectorAll("link");

	          _toConsumableArray(links).forEach(function (l) {
	            return l.parentNode.removeChild(l);
	          });

	          var link = document.createElement("link");
	          link.href = this.themesPath + this._theme.id + ".css";
	          link.rel = "stylesheet";
	          this.shadowParent.appendChild(link);
	        }

	        this.propertyPanel.theme = value;
	      }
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
	        this._themesPath = value;
	      }
	    }
	    /**
	    * Raised when the shape has changed.
	    * @event shapeChanged
	      * @type {EventDispatcher}
	      * @property {ShapeDesigner} sender
	      * @property {EventArgs} args
	    */

	  }, {
	    key: "shapeChanged",
	    get: function get() {
	      if (!this._shapeChanged) this._shapeChanged = new controls.EventDispatcher();
	      return this._shapeChanged;
	    }
	    /**
	    * Creates and initializes a new ShapeDesigner from the specified element. 
	    * This method is static and can be called without creating an instance of the class.
	    * @param {HTMLDivElement} element The DOM element that the ShapeDesigner should be attached to.
	    * @returns {ShapeDesigner} The newly created ShapeDesigner object.
	    */

	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      var shadow = this.attachShadow({
	        mode: 'open'
	      });
	      var div = document.createElement('div');
	      div.style.cssText = this.style.cssText;
	      this.style.cssText = "";
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = ShapeDesigner.create(div);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "create",
	    value: function create(element) {
	      return controls.Control.createControl(ShapeDesigner, element);
	    }
	  }]);

	  return ShapeDesigner;
	}(controls.Control);

	/**
	* @class Represents a tool palette control that displays DiagramItem objects grouped 
	* into categories. Items from the palette can be added to a diagram by drag-and-drop.
	* @augments Accordion
	*/

	var Palette = /*#__PURE__*/function (_Accordion) {
	  _inherits(Palette, _Accordion);

	  var _super = _createSuper(Palette);

	  /**
	  * Initializes a new instance of the Palette class.	
	  * @constructor
	  * @param {HTMLDivElement} element The DOM Element this Palette is associated with.
	  */
	  function Palette(element) {
	    var _this;

	    _classCallCheck(this, Palette);

	    _this = _super.call(this, element);
	    _this._measureUnit = drawing.GraphicsUnit.Millimeter;
	    _this._columns = 1;
	    _this._labelPosition = diagramming.LabelPosition.Auto;
	    _this._padding = 1;
	    _this._iconSize = new drawing.Size(6, 6);
	    _this._newInstanceSize = new drawing.Size(24, 24);
	    _this._textColor = "black";
	    _this._captionFont = new drawing.Font("sans-serif", 4);
	    _this._controls = new Map();

	    _this.req = function () {
	      return true;
	    };

	    _this.itemSelectedDelegate = function (sender, args) {
	      return _this.onItemSelected(sender, args);
	    };

	    _this.updateSizeDelegate = function (sender, args) {
	      return _this.onUpdateSize(sender, args);
	    };

	    return _this;
	  }

	  _createClass(Palette, [{
	    key: "dispose",
	    value: function dispose() {
	      var _this2 = this;

	      this.items.forEach(function (item) {
	        item.control._layoutUpdated.removeEventListener(_this2.updateSizeDelegate);

	        item.control.dispose();
	      });

	      _get(_getPrototypeOf(Palette.prototype), "dispose", this).call(this);
	    } //Serialization

	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "fromJson",
	    value: function fromJson(json) {
	      var _this3 = this;

	      this.clearAll();
	      var obj = controls.Control.fromJson(json);

	      if (obj.categories) {
	        obj.categories.forEach(function (category) {
	          var c = _this3.addCategory(category.title, category.imageLocation);

	          c.control.deserializeItems(category);
	        });
	      }

	      this.columns = obj.columns;
	      this.labelPosition = obj.labelPosition;

	      if (obj.iconSize != null) {
	        if (obj.iconSize.width == 0 && obj.iconSize.height == 0) this.iconSize = null;else this.iconSize = drawing.Size.copy(obj.iconSize);
	      }

	      if (obj.newInstanceSize != null) {
	        if (obj.newInstanceSize.width == 0 && obj.newInstanceSize.height == 0) this.newInstanceSize = null;else this.newInstanceSize = drawing.Size.copy(obj.newInstanceSize);
	      }

	      this.padding = obj.padding;
	      this.enabled = obj.enabled;
	      this.measureUnit = obj.measureUnit;
	      if (obj.backColor !== undefined) this.backColor = obj.backColor;
	      if (obj.textColor !== undefined) this.textColor = obj.textColor;
	      if (obj.captionFont) this.captionFont = drawing.Font.copy(obj.captionFont);
	      if (obj.orientation !== undefined) this.orientation = obj.orientation;
	      if (obj.minVisibleFontSize !== undefined) this.minVisibleFontSize = obj.minVisibleFontSize;
	      if (obj.theme) this.theme = obj.theme;
	      this.prepareScriptEvent(diagramming.Events.controlLoaded, obj.controlLoadedScript);
	      this.prepareScriptEvent(diagramming.Events.nodeSelected, obj.nodeSelectedScript);
	      this.prepareScriptEvent(diagramming.Events.linkSelected, obj.linkSelectedScript);
	      this.prepareScriptEvent(diagramming.Events.shapeLibraryLoaded, obj.shapeLibraryLoadedScript);
	      this.collapseItems();
	      this.items.forEach(function (item) {
	        return item.control.updateLayout();
	      });

	      if (obj.expandedItems) {
	        var expandedItems = this.items.where(function (item) {
	          return obj.expandedItems.indexOf(item.dataIndex) > -1;
	        }).items();
	        this.expandItems(expandedItems);
	      }
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "toJson",
	    value: function toJson() {
	      var json = {
	        id: this.element.id,
	        columns: this.columns,
	        labelPosition: this.labelPosition,
	        iconSize: this.iconSize == null ? new drawing.Size(0, 0).toJson() : this.iconSize.toJson(),
	        newInstanceSize: this.newInstanceSize == null ? new drawing.Size(0, 0).toJson() : this.newInstanceSize.toJson(),
	        backColor: this.backColor,
	        textColor: this.textColor,
	        enabled: this.enabled,
	        measureUnit: this.measureUnit,
	        padding: this.padding,
	        orientation: this.orientation,
	        minVisibleFontSize: this.minVisibleFontSize
	      };
	      if (this.captionFont) json.captionFont = this.captionFont.toJson();
	      if (this.theme) json.theme = this.theme;
	      json.categories = [];
	      this.items.forEach(function (category) {
	        var c = {
	          title: category.title,
	          imageLocation: category.imageSrc,
	          items: category.control.serializeItems(),
	          captions: category.control.captions.map(function (caption) {
	            return caption.text;
	          })
	        };
	        json.categories.push(c);
	      });
	      json.expandedItems = this.expandedItemsIndices;
	      return controls.Control.toJson(json);
	    }
	  }, {
	    key: "attachItem",
	    value: function attachItem(item) {
	      _get(_getPrototypeOf(Palette.prototype), "attachItem", this).call(this, item);

	      var element = item.element.querySelector("canvas");
	      var control = diagramming.ItemListView.create(element);
	      control.nodeSelected.addEventListener(this.itemSelectedDelegate);
	      control.linkSelected.addEventListener(this.itemSelectedDelegate);

	      control._layoutUpdated.addEventListener(this.updateSizeDelegate);

	      item.control = control;
	      item.control.measureUnit = this.measureUnit;
	      item.control.columns = this.columns;
	      item.control.labelPosition = this.labelPosition;
	      item.control.iconSize = this.iconSize;
	      item.control.newInstanceSize = this.newInstanceSize;
	      item.control.padding = this.padding;
	      item.control.textColor = this.textColor;
	      item.control.captionFont = this.captionFont;
	      item.control.backColor = this.backColor;
	      item.control.shapeLibraryLocation = this.shapeLibraryLocation;
	      item.control.minVisibleFontSize = this.minVisibleFontSize;
	    }
	  }, {
	    key: "onUpdateSize",
	    value: function onUpdateSize(control) {
	      if (this.columns < 2) return;

	      this._controls.set(control, control.columnWidth);

	      if (this._controls.size == this.items.count()) {
	        var maxColumnWidth = Math.max.apply(Math, _toConsumableArray(this._controls.values()));
	        this.items.forEach(function (item) {
	          item.control.updateLayout(maxColumnWidth);
	        });
	        this._controls = new Map();
	      }
	    }
	    /**
	    * Adds a new category to the palette.
	    * @param {String} title The title text of the category.
	    * @param {String} [image] The URL of an image to be displayed in the category header.
	    */

	  }, {
	    key: "addCategory",
	    value: function addCategory(title, image) {
	      var item = new commonUi.AccordionItem(title);
	      item.imageSrc = image;
	      var canvas = document.createElement("canvas");
	      canvas.width = 200;
	      canvas.height = 200;
	      item.template = canvas.outerHTML;
	      this.items.add(item);
	      return item;
	    }
	    /**
	    * Removes a category from the control.
	    * @param {String} title The title of the category to remove.
	    */

	  }, {
	    key: "removeCategory",
	    value: function removeCategory(title) {
	      var categoryItem = this.items.find(function (i) {
	        return i.title == title;
	      });

	      if (categoryItem) {
	        this.items.remove(categoryItem);
	      }
	    }
	    /**
	    * Adds an item to the control.
	    * @param {DiagramItem} item The item to add.
	    * @param {String} category The category of the item.
	    * @param {String} [caption] The caption to display for the item.
	    */

	  }, {
	    key: "addItem",
	    value: function addItem(item, category, caption) {
	      var categoryItem = this.items.find(function (i) {
	        return i.title == category;
	      });

	      if (categoryItem) {
	        categoryItem.control.addItem(item, caption);
	      }
	    }
	    /**
	    * Removes an item from the control.
	    * @param {DiagramItem} item The item to remove.
	    */

	  }, {
	    key: "removeItem",
	    value: function removeItem(item) {
	      var categoryItem = this.items.find(function (i) {
	        return i.control.items.indexOf(item) > -1;
	      });

	      if (categoryItem) {
	        categoryItem.control.removeItem(item);
	      }
	    }
	    /**
	    * Removes all items from the palette.
	    */

	  }, {
	    key: "clearAll",
	    value: function clearAll() {
	      this.items.forEach(function (item) {
	        item.control.clearAll();
	        item.control.dispose();
	      });
	      this.items.clear();
	    }
	    /**
	    * Expands the specified category.
	    * @param {String} title The title of the category to expand.
	    */

	  }, {
	    key: "expandCategory",
	    value: function expandCategory(title) {
	      this.toggleCategory(title, true);
	    }
	    /**
	    * Collapses the specified category.
	    * @param {String} title The title of the category to collapse.
	    */

	  }, {
	    key: "collapseCategory",
	    value: function collapseCategory(title) {
	      this.toggleCategory(title, false);
	    }
	    /**
	    * Toggles the expanded state of the specified category.
	    * @param {String} title The title of the category to toggle.
	    * @param {Boolean} [expand]
	    */

	  }, {
	    key: "toggleCategory",
	    value: function toggleCategory(title, expand) {
	      var categoryItem = this.items.find(function (i) {
	        return i.title == title;
	      });

	      if (categoryItem) {
	        this.toggleItems(categoryItem, expand);
	      }
	    }
	    /**
	    * Gets or sets the unit of measure used to specify item sizes.
	    * @type {GraphicsUnit}
	    * @summary A GraphicsUnit instance.
	    */

	  }, {
	    key: "measureUnit",
	    get: function get() {
	      return this._measureUnit;
	    },
	    set: function set(value) {
	      var _this4 = this;

	      if (this._measureUnit != value) {
	        this._measureUnit = value;
	        this.items.forEach(function (item) {
	          item.control.measureUnit = _this4._measureUnit;
	        });
	      }
	    }
	    /**
	    * Gets or sets the orientation of the view layout.
	    * @type {Orientation}
	    * @summary A member of the Orientation enumeration.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return this._orientation;
	    },
	    set: function set(value) {
	      var _this5 = this;

	      if (this._orientation != value) this._orientation = value;
	      this.items.forEach(function (item) {
	        item.control.orientation = _this5._orientation;
	      });
	    }
	    /**
	    * Gets or sets the number of columns in palette's layout.
	    * @type {Number}
	    * @summary An integer value specifying the number of columns.
	    */

	  }, {
	    key: "columns",
	    get: function get() {
	      return this._columns;
	    },
	    set: function set(value) {
	      var _this6 = this;

	      if (this._columns != value) this._columns = value;
	      this.items.forEach(function (item) {
	        item.control.columns = _this6._columns;
	      });
	    }
	    /**
	    * Gets or sets a value indicating the position of labels relative to item icons.
	    * @type {LabelPosition}
	    * @summary A member of the LabelPosition enumeration.
	    */

	  }, {
	    key: "labelPosition",
	    get: function get() {
	      return this._labelPosition;
	    },
	    set: function set(value) {
	      var _this7 = this;

	      if (this._labelPosition != value) this._labelPosition = value;
	      this.items.forEach(function (item) {
	        item.control.labelPosition = _this7._labelPosition;
	      });
	    }
	    /**
	    * Gets the location of a shape library file containing custom shape definitions.
	    * @type {String}
	    * @summary URL of a shape library file containing custom shape definitions.
	    */

	  }, {
	    key: "shapeLibraryLocation",
	    get: function get() {
	      return this._shapeLibraryLocation;
	    },
	    set: function set(value) {
	      var _this8 = this;

	      if (this._shapeLibraryLocation != value) {
	        this._shapeLibraryLocation = value;
	        this.items.forEach(function (item) {
	          item.control.shapeLibraryLocation = _this8._shapeLibraryLocation;
	        });
	      }
	    }
	    /**
	    * Gets or sets the default size of items created by drag-and-drop from this palette.
	    * @type {Size}
	    * @summary An instance of the Size class specifying item size.
	    */

	  }, {
	    key: "newInstanceSize",
	    get: function get() {
	      return this._newInstanceSize;
	    },
	    set: function set(value) {
	      var _this9 = this;

	      if (this._newInstanceSize != value) this._newInstanceSize = value;
	      this.items.forEach(function (item) {
	        item.control.newInstanceSize = _this9._newInstanceSize;
	      });
	    }
	    /**
	    * Gets or sets the size of items displayed in the palette.
	    * @type {Size}
	    * @summary An instance of the Size class specifying item size.
	    */

	  }, {
	    key: "iconSize",
	    get: function get() {
	      return this._iconSize;
	    },
	    set: function set(value) {
	      var _this10 = this;

	      if (this._iconSize != value) this._iconSize = value;
	      this.items.forEach(function (item) {
	        item.control.iconSize = _this10._iconSize;
	      });
	    }
	    /**
	    * Gets or sets the padding space between item's slot bounds and its contents.
	    * @type {Number}
	    * @summary A number that specifies the padding space size.
	    */

	  }, {
	    key: "padding",
	    get: function get() {
	      return this._padding;
	    },
	    set: function set(value) {
	      var _this11 = this;

	      if (this._padding != value) this._padding = value;
	      this.items.forEach(function (item) {
	        item.control.padding = _this11._padding;
	      });
	    }
	    /**
	    * Gets or sets the background color of the control.
	    * @type {String}
	    * @summary A string specifying the color name or hexadecimal value.
	    */

	  }, {
	    key: "backColor",
	    get: function get() {
	      return this._backColor;
	    },
	    set: function set(value) {
	      var _this12 = this;

	      if (this._backColor != value) this._backColor = value;
	      this.items.forEach(function (item) {
	        item.control.backColor = _this12._backColor;
	      });
	    }
	    /**
	    * Gets or sets the color used to paint item captions.
	    * @type {String}
	    * @summary A string specifying the color name or hexadecimal value.
	    */

	  }, {
	    key: "textColor",
	    get: function get() {
	      return this._textColor;
	    },
	    set: function set(value) {
	      var _this13 = this;

	      if (this._textColor != value) this._textColor = value;
	      this.items.forEach(function (item) {
	        item.control.textColor = _this13._textColor;
	      });
	    }
	    /**
	    * Gets or sets the font used for item captions.
	    * @type {Font}
	    * @summary An instance of the Font class.
	    */

	  }, {
	    key: "captionFont",
	    get: function get() {
	      return this._captionFont;
	    },
	    set: function set(value) {
	      var _this14 = this;

	      if (this._captionFont != value) this._captionFont = value;
	      this.items.forEach(function (item) {
	        item.control.captionFont = _this14._captionFont;
	      });
	    }
	    /**
	    * Gets or sets a threshold value that hides text if scaled font sizes become smaller.
	    * @type {Number}
	    * @summary A value specifying the smallest visible font size.
	    */

	  }, {
	    key: "minVisibleFontSize",
	    get: function get() {
	      return this._minVisibleFontSize;
	    },
	    set: function set(value) {
	      var _this15 = this;

	      if (this._minVisibleFontSize != value) this._minVisibleFontSize = value;
	      this.items.forEach(function (item) {
	        item.control.minVisibleFontSize = _this15._minVisibleFontSize;
	      });
	    }
	    /**
	    * Raised when a node is selected, either programmatically or by the user. 
	    * @event nodeSelected
	    * @type {EventDispatcher}
	    * @property {Palette} sender
	    * @property {NodeEventArgs} args
	    */

	  }, {
	    key: "nodeSelected",
	    get: function get() {
	      if (!this._nodeSelected) this._nodeSelected = new controls.EventDispatcher();
	      return this._nodeSelected;
	    }
	    /**
	    * Raised when a link is selected, either programmatically or by the user. 
	    * @event linkSelected
	      * @type {EventDispatcher}
	      * @property {Palette} sender
	      * @property {LinkEventArgs} args
	    */

	  }, {
	    key: "linkSelected",
	    get: function get() {
	      if (!this._linkSelected) this._linkSelected = new controls.EventDispatcher();
	      return this._linkSelected;
	    }
	  }, {
	    key: "onItemSelected",
	    value: function onItemSelected(sender, args) {
	      if (args instanceof diagramming.NodeEventArgs) this.nodeSelected.raiseEvent(this, args);else this.linkSelected.raiseEvent(this, args);
	    }
	  }, {
	    key: "onItemToggle",
	    value: function onItemToggle(item) {
	      _get(_getPrototypeOf(Palette.prototype), "onItemToggle", this).call(this, item);

	      item.control.updateSize();
	    }
	    /**
	    * Creates and initializes a new Palette from the specified element. 
	    * This method is static and can be called without creating an instance of the class.
	    * @param {HTMLDivElement} element The DOM element that the Palette should be attached to.
	    * @returns {Palette} The newly created Palette object.
	    */

	  }, {
	    key: "connectedCallback",
	    value: function connectedCallback() {
	      var shadow = this.attachShadow({
	        mode: 'open'
	      }); // let uisheet = new CSSStyleSheet();
	      // uisheet.replace(uicss);
	      // let listsheet = new CSSStyleSheet();
	      // listsheet.replace(listviewcss);
	      // shadow.adoptedStyleSheets = [uisheet, listsheet];

	      var div = document.createElement('div');
	      div.style.cssText = this.style.cssText;
	      this.style.cssText = "";
	      var canvas = document.createElement('canvas');
	      canvas.id = this.getAttribute("id");
	      div.appendChild(canvas);
	      shadow.appendChild(div);
	      this.removeAttribute("id");
	      var view = Palette.create(canvas);
	      view.shadowParent = shadow;
	    }
	  }], [{
	    key: "create",
	    value: function create(element) {
	      var control = controls.Control.createControl(Palette, element);
	      control.draw(element);
	      control.attach();
	      return control;
	    }
	    /**
	    * Returns the specified Palette object. This member is static and can be 
	    * invoked without creating an instance of the class.
	    * @param {String} id The id of the Palette's element.
	    * @returns {Palette} A Palette object with the specified id, if found; otherwise, null.
	    */

	  }, {
	    key: "find",
	    value: function find(id) {
	      return controls.Control.findControl(id);
	    }
	  }]);

	  return Palette;
	}(commonUi.Accordion);

	/**
	* @namespace MindFusion.Diagramming.Controls
	*/
	var g = typeof window !== "undefined" ? window : global;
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
	      if (g.customElements != undefined) {
	        commonUi.WebComponents.register();
	        diagramming.WebComponents.register();
	        if (g.customElements.get('mindfusion-tabbeddiagramview') == undefined) g.customElements.define('mindfusion-tabbeddiagramview', TabbedDiagramView);
	      }
	    }
	  }]);

	  return WebComponents;
	}();

	exports.Events = Events;
	exports.PageEventArgs = PageEventArgs;
	exports.Palette = Palette;
	exports.ShapeBuilder = ShapeBuilder;
	exports.ShapeDesigner = ShapeDesigner;
	exports.TabAlignment = TabAlignment;
	exports.TabbedDiagramView = TabbedDiagramView;
	exports.WebComponents = WebComponents;

	Object.defineProperty(exports, '__esModule', { value: true });

})));
