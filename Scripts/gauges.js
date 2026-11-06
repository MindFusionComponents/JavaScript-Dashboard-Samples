(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/drawing'), require('@mindfusion/common')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/drawing', '@mindfusion/common'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Gauges = {}), global.MindFusion.Controls, global.MindFusion.Drawing, global.MindFusion.Common));
}(this, (function (exports, controls, Drawing, Common) { 'use strict';

  function _interopNamespace(e) {
    if (e && e.__esModule) return e;
    var n = Object.create(null);
    if (e) {
      Object.keys(e).forEach(function (k) {
        if (k !== 'default') {
          var d = Object.getOwnPropertyDescriptor(e, k);
          Object.defineProperty(n, k, d.get ? d : {
            enumerable: true,
            get: function () {
              return e[k];
            }
          });
        }
      });
    }
    n['default'] = e;
    return Object.freeze(n);
  }

  var Drawing__namespace = /*#__PURE__*/_interopNamespace(Drawing);
  var Common__namespace = /*#__PURE__*/_interopNamespace(Common);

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

  /**
  * @class Provides data for the various custom painting event.
  */

  var PaintEventArgs = /*#__PURE__*/function (_EventArgs) {
    _inherits(PaintEventArgs, _EventArgs);

    var _super = _createSuper(PaintEventArgs);

    /**
    * Creates an instance of PaintEventArgs class.
    * @constructor
    */
    function PaintEventArgs(args) {
      var _this;

      _classCallCheck(this, PaintEventArgs);

      _this = _super.call(this);

      if (args != undefined) {
        if (args.context !== undefined) _this._context = args.context;
        if (args.element !== undefined) _this._element = args.element;
      }

      return _this;
    }
    /**
    * Paints the specified visual element to the underlying canvas.
    * @param {VisualElement} element The VisualElement to paint.
    * @param {Size} constraint The available size.
    */


    _createClass(PaintEventArgs, [{
      key: "paintVisualElement",
      value: function paintVisualElement(element, constraint) {
        element.transform = new Drawing.Matrix();
        element.measure(constraint);
        element.arrange();
        var r = VisualElementContainer.arrangeChild(element, constraint);
        element.renderSize = r.getSize();
        element.offsetX = r.x;
        element.offsetY = r.y;
        this.context.save();
        this.context.translate(element.offsetX, element.offsetY);
        element.repaint(this.context);
        this.context.restore();
      }
      /**
      * Gets or sets the element being custom drawn.
      * @type {VisualElement} 
      * @summary A VisualElement instance.
      */

    }, {
      key: "element",
      get: function get() {
        return this._element;
      },
      set: function set(value) {
        this._element = value;
      }
      /**
      * Gets the canvas rendering context.
      * @type {CanvasRenderingContext2D} 
      * @summary A rendering context used to draw on the Canvas element.
      */

    }, {
      key: "context",
      get: function get() {
        return this._context;
      }
    }]);

    return PaintEventArgs;
  }(controls.EventArgs);
  /**
  * @class Provides data for various pre-paint events.
  */

  var PrepaintEventArgs = /*#__PURE__*/function (_PaintEventArgs) {
    _inherits(PrepaintEventArgs, _PaintEventArgs);

    var _super2 = _createSuper(PrepaintEventArgs);

    /**
    * Creates an instance of PrepaintEventArgs class.
    * @constructor
    */
    function PrepaintEventArgs(args) {
      _classCallCheck(this, PrepaintEventArgs);

      return _super2.call(this, args);
    }
    /**
    * Gets or sets a value indicating whether the default painting of this element should be performed.
    * @type {Boolean} 
    * @summary true if the default painting of this element should be performed; otherwise, false.
    */


    _createClass(PrepaintEventArgs, [{
      key: "cancelDefaultPainting",
      get: function get() {
        return this._cancelDefaultPainting;
      },
      set: function set(value) {
        this._cancelDefaultPainting = value;
      }
    }]);

    return PrepaintEventArgs;
  }(PaintEventArgs);
  /**
  * @class Contains the arguments passed to value changing notification handlers.
  */

  var ValueChangingEventArgs = /*#__PURE__*/function (_CancelEventArgs) {
    _inherits(ValueChangingEventArgs, _CancelEventArgs);

    var _super3 = _createSuper(ValueChangingEventArgs);

    /**
    * Creates an instance of ValueChangingEventArgs class.
    * @constructor
    */
    function ValueChangingEventArgs(oldValue, newValue) {
      var _this2;

      _classCallCheck(this, ValueChangingEventArgs);

      _this2 = _super3.call(this);
      _this2._oldValue = oldValue;
      _this2._newValue = newValue;
      return _this2;
    }
    /**
    * Gets the previous value of the changing property.
    * @type {Object} 
    * @summary The previous value of the changing property.
    */


    _createClass(ValueChangingEventArgs, [{
      key: "oldValue",
      get: function get() {
        return this._oldValue;
      }
      /**
      * Gets the new value of the changing property.
      * @type {Object} 
      * @summary The new value of the changing property.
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
  * @class Contains the arguments passed to value changed notification handlers.
  */

  var ValueChangedEventArgs = /*#__PURE__*/function (_EventArgs2) {
    _inherits(ValueChangedEventArgs, _EventArgs2);

    var _super4 = _createSuper(ValueChangedEventArgs);

    /**
    * Creates an instance of ValueChangedEventArgs class.
    * @constructor
    */
    function ValueChangedEventArgs(oldValue, newValue) {
      var _this3;

      _classCallCheck(this, ValueChangedEventArgs);

      _this3 = _super4.call(this);
      _this3._oldValue = oldValue;
      _this3._newValue = newValue;
      return _this3;
    }
    /**
    * Gets the previous value of the changed property.
    * @type {Object} 
    * @summary The previous value of the changed property.
    */


    _createClass(ValueChangedEventArgs, [{
      key: "oldValue",
      get: function get() {
        return this._oldValue;
      }
      /**
      * Gets the new value of the changed property.
      * @type {Object} 
      * @summary The new value of the changed property.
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
   * @class Contains helper functions.
  */

  var Utils = /*#__PURE__*/function () {
    function Utils() {
      _classCallCheck(this, Utils);
    }

    _createClass(Utils, null, [{
      key: "createLinearGradient",
      value:
      /**
      * Creates a linear gradient brush with the specified data.
      * @returns {Object} The brush.
      */
      function createLinearGradient(angle, params) {
        if (params != undefined && params.length > 0) {
          var stops = [];

          for (var i = 0, l = params.length - 1; i < l; i++) {
            stops.push({
              position: 1 - params[i],
              color: params[i + 1]
            });
            i += 1;
          }
        }

        var brush = {
          type: 'LinearGradientBrush',
          angle: angle,
          colorStops: stops
        };
        return brush;
      }
      /**
      * Creates a radial gradient brush with the specified data.
      * @returns {Object} The brush.
      */

    }, {
      key: "createRadialGradient",
      value: function createRadialGradient(center, radius, params, center2, radius2) {
        if (params != undefined && params.length > 0) {
          var stops = [];

          for (var i = 0, l = params.length - 1; i < l; i++) {
            stops.push({
              position: 1 - params[i],
              color: params[i + 1]
            });
            i += 1;
          }
        }

        var brush = {
          type: 'RadialGradientBrush',
          colorStops: stops
        };

        if (center != null) {
          brush.x1 = center.x;
          brush.y1 = center.y;
        }

        if (radius != null) {
          brush.radius1 = radius;
        }

        if (center2 != undefined && center2 != null) {
          brush.x2 = center2.x;
          brush.y2 = center2.y;
        }

        if (radius2 != undefined && radius2 != null) {
          brush.radius2 = radius2;
        }

        return brush;
      }
    }, {
      key: "offset",
      value: function offset(p, x, y) {
        var point = new Drawing.Point(p.x + x, p.y + y);
        return point;
      }
    }, {
      key: "log10",
      value: function log10(value) {
        return Math.log(value) / Math.LN10;
      }
    }, {
      key: "getBrush",
      value: function getBrush(context, brush, bounds, isPen) {
        return Drawing.DrawingUtils.getBrush(context, brush, bounds, isPen);
      }
    }]);

    return Utils;
  }();
  Utils.tm10 = [99, 104, 97, 114, 116, 95, 108, 105, 99, 46, 116, 120, 116];
  Utils.tm11 = [112, 97, 99, 107, 95, 108, 105, 99, 46, 116, 120, 116];

  /** 
  * @namespace MindFusion.Gauges
  */

  /**
  * @class Defines all events raised by the Gauge component.
  */
  var Events = /*#__PURE__*/function () {
    function Events() {
      _classCallCheck(this, Events);
    }

    _createClass(Events, null, [{
      key: "prepaint",
      get: function get() {
        return "prepaint";
      }
      /**
      * Raised before the gauge background is painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "prepaintBackground",
      get: function get() {
        return "prepaintBackground";
      }
      /**
      * Raised before the gauge foreground is painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "prepaintForeground",
      get: function get() {
        return "prepaintForeground";
      }
      /**
      * Raised before a gauge scale is painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "prepaintScale",
      get: function get() {
        return "prepaintScale";
      }
      /**
      * Raised before a gauge tick is painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "prepaintTick",
      get: function get() {
        return "prepaintTick";
      }
      /**
      * Raised before a gauge pointer is painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "prepaintPointer",
      get: function get() {
        return "prepaintPointer";
      }
    }, {
      key: "paint",
      get: function get() {
        return "paint";
      }
      /**
      * Raised when the gauge background is being painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "paintBackground",
      get: function get() {
        return "paintBackground";
      }
      /**
      * Raised when the gauge foreground is being painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "paintForeground",
      get: function get() {
        return "paintForeground";
      }
      /**
      * Raised when a gauge scale is being painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "paintScale",
      get: function get() {
        return "paintScale";
      }
      /**
      * Raised when a gauge tick is being painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "paintTick",
      get: function get() {
        return "paintTick";
      }
      /**
      * Raised when a gauge pointer is being painted.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "paintPointer",
      get: function get() {
        return "paintPointer";
      }
      /**
      * Raised when the value of a pointer has changed interactively.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "valueChanging",
      get: function get() {
        return "valueChanging";
      }
      /**
      * Raised when the value of a pointer is being changed interactively.
      * @type {String}
      * @summary A string containing the event name.
      */

    }, {
      key: "valueChanged",
      get: function get() {
        return "valueChanged";
      }
    }]);

    return Events;
  }();

  /**
  * @class Represents an object with outline and fill, which can render itself to a canvas.
  */

  var VisualElement = /*#__PURE__*/function () {
    /**
    * Creates an instance of VisualElement class.
    * @constructor
    */
    function VisualElement() {
      _classCallCheck(this, VisualElement);

      this.type = 'element';
      this.width = this.height = NaN;
      this.x = this.y = 0;
      this.isVisible = true;
      this.relativeCoordinates = true;
      this.fill = null;
      this.stroke = null;
      this.strokeThickness = 0;
      this.offsetX = 0;
      this.offsetY = 0;
      this.eventHandlers = controls.Control.eventHandlerList();
    }

    _createClass(VisualElement, [{
      key: "getType",
      value: function getType() {
        return this.constructor.__typeName;
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        this.fill = obj.fill;
        this.stroke = obj.stroke;
        this.name = obj.name;
        this.x = obj.x;
        this.y = obj.y;
        this.width = obj.width;
        this.height = obj.height;
        this.margin = new Drawing.Thickness(obj.margin.left, obj.margin.top, obj.margin.right, obj.margin.bottom, obj.margin.isRelative);
        this.relativeCoordinates = obj.relativeCoordinates;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = {};
        json.__type = this.constructor.__typeName.substr(this.constructor.__typeName.lastIndexOf(".") + 1);
        json.fill = this.fill;
        json.stroke = this.stroke;
        json.name = this.name;
        json.x = this.x;
        json.y = this.y;
        if (!isNaN(this.width)) json.width = this.width;
        if (!isNaN(this.height)) json.height = this.height;
        json.margin = this.margin;
        json.relativeCoordinates = this.relativeCoordinates;
        return json;
      }
    }, {
      key: "repaint",
      value: function repaint(context) {
        context._mf_scale = 0;

        if (this.raisePrepaint(context)) {
          this.applyTransform(context, true);
          this.outline = this.createPath();

          if (this.outline) {
            var stroke = this.stroke;
            if (!stroke) stroke = 'transparent';
            this.outline.pen = stroke;
            if (this.strokeThickness) this.outline.strokeThickness = this.strokeThickness;
            var fill = this.fill;
            if (!fill) fill = 'transparent';
            this.outline.brush = fill;
            this.outline.draw(context);
            this.raisePostpaint(context);
          }
        }
      }
    }, {
      key: "raisePrepaint",
      value: function raisePrepaint(context) {
        if (!this.isVisible) return false;
        var args = new PrepaintEventArgs({
          context: context,
          element: this
        });
        this.raiseEvent(Events.prepaint, args);
        return !args.cancelDefaultPainting;
      }
    }, {
      key: "raisePostpaint",
      value: function raisePostpaint(context) {
        var args = new PaintEventArgs({
          context: context,
          element: this
        });
        this.raiseEvent(Events.paint, args);
      }
    }, {
      key: "measure",
      value: function measure(size) {
        this.measureOverride(size);
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(size) {
        var width = this.getSize().width || size.width;
        var height = this.getSize().height || size.height;
        this.desiredSize = new Drawing.Size(width, height);
        return this.desiredSize;
      }
    }, {
      key: "arrange",
      value: function arrange() {
        this.transform = new Drawing.Matrix();
        this.arrangeOverride();
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {}
    }, {
      key: "createPath",
      value: function createPath() {
        return null;
      }
    }, {
      key: "applyTransform",
      value: function applyTransform(context, applyRelativeScale) {
        if (applyRelativeScale && this.relativeCoordinates) {
          context.scale(this.renderSize.width, this.renderSize.height);
          context._mf_scale = Math.max(this.renderSize.width, this.renderSize.height);
          return context._mf_scale;
        }

        return 1;
      }
    }, {
      key: "toLocal",
      value: function toLocal(parentCoordinates) {
        var size = this.renderSize;
        if (size.empty()) return new Drawing.Point(0, 0);
        var res = Utils.offset(parentCoordinates, -this.offsetX, -this.offsetY);

        if (this.relativeCoordinates) {
          res.x /= size.width;
          res.y /= size.height;
        }

        if (this.transform != null && !this.transform.isIdentity()) {
          var matrix = this.transform.invert();
          matrix.transformPoint(res);
        }

        return res;
      }
    }, {
      key: "getElementByName",
      value: function getElementByName(name) {
        if (this.name == name) return this;
        return null;
      }
    }, {
      key: "handleMouse",
      value: function handleMouse(info, point) {}
    }, {
      key: "containsPoint",
      value: function containsPoint(point) {}
    }, {
      key: "raiseEvent",
      value: function raiseEvent(eventName, args) {
        var handler = controls.Control.getHandler(this, eventName);
        if (handler != null) handler(this, args);
      } // Properties

      /**
      	* Gets or sets the name of this element.
      	* @type {String} 
      	* @summary The name of this element.
      	* @remarks The name can be used to obtain a reference to the element through a call to the getElementByName method.
      	*/

    }, {
      key: "name",
      get: function get() {
        return this._name;
      },
      set: function set(value) {
        this._name = value;
      }
    }, {
      key: "outline",
      get: function get() {
        return this._outline;
      },
      set: function set(value) {
        this._outline = value;
      }
      /**
      * Gets or sets the fill of this element.
      * @type {Object} 
      * @summary The fill of this element.
      */

    }, {
      key: "fill",
      get: function get() {
        if (this._fill) return this._fill;
        if (this.defaultFill) return this.defaultFill;
        if (this.parent && this.parent.fill) return this.parent.fill;
        return null;
      },
      set: function set(value) {
        this._fill = value;
      }
      /**
      * @private
      */

    }, {
      key: "defaultFill",
      get: function get() {
        return null;
      }
      /**
      * Gets or sets the stroke of this element.
      * @type {Object} 
      * @summary The stroke of this element.
      */

    }, {
      key: "stroke",
      get: function get() {
        if (this._stroke) return this._stroke;
        if (this.defaultStroke) return this.defaultStroke;
        if (this.parent) return this.parent.stroke;
        return null;
      },
      set: function set(value) {
        this._stroke = value;
      }
    }, {
      key: "defaultStroke",
      get: function get() {
        return null;
      }
      /**
      * Gets or sets a value indicating whether this element is visible.
      * @type {Boolean} 
      * @summary True if the element is visible, otherwise false.
      */

    }, {
      key: "isVisible",
      get: function get() {
        return this._isVisible;
      },
      set: function set(value) {
        this._isVisible = value;
      }
      /**
      * Gets or sets the margin of this element.
      * @type {Thickness} 
      * @summary The margin of this element.
      */

    }, {
      key: "margin",
      get: function get() {
        if (this._margin) {
          if (!this._margin.empty()) return this._margin;
        }

        if (this.parent) {
          if (this.parent.getOrientationMargin) return this.parent.getOrientationMargin();
        }

        return new Drawing.Thickness(0, 0, 0, 0);
      },
      set: function set(value) {
        this._margin = value;
      }
      /**
      * Gets or sets the normalized x position of this element, relative to its parent.
      * @type {Number} 
      * @summary The normalized x position of this element, relative to its parent.
      */

    }, {
      key: "x",
      get: function get() {
        return this._x;
      },
      set: function set(value) {
        this._x = value;
      }
      /**
      * Gets or sets the normalized y position of this element, relative to its parent.
      * @type {Number} 
      * @summary The normalized y position of this element, relative to its parent.
      */

    }, {
      key: "y",
      get: function get() {
        return this._y;
      },
      set: function set(value) {
        this._y = value;
      }
      /**
      * Gets or sets the bounding rectangle of this element.
      * @type {Rect} 
      * @summary The bounding rectangle of this element.
      */

    }, {
      key: "bounds",
      get: function get() {
        return new Drawing.Rect(this.x, this.y, this.width, this.height);
      },
      set: function set(value) {
        this.x = value.x;
        this.y = value.y;
        this.width = value.width;
        this.height = value.height;
      }
      /**
      * Gets the size of this element.
      * @returns {Size} The size of this element.
      */

    }, {
      key: "getSize",
      value: function getSize() {
        return new Drawing.Size(this.width, this.height);
      }
      /**
      * @private
      */

    }, {
      key: "width",
      get: function get() {
        return this._width;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._width = value;
      }
      /**
      * @private
      */

    }, {
      key: "height",
      get: function get() {
        return this._height;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._height = value;
      }
      /**
      * Gets or sets a value indicating whether the metrics of this element are expressed as relative or absolute quantities.
      * @type {Boolean} 
      * @summary True if the metrics are relative, otherwise false.
      */

    }, {
      key: "relativeCoordinates",
      get: function get() {
        return this._relativeCoordinates;
      },
      set: function set(value) {
        this._relativeCoordinates = value;
      }
      /**
      * Gets or sets the rendering size of the element.
      * @type {Size} 
      * @summary The rendering size of the element.
      */

    }, {
      key: "renderSize",
      get: function get() {
        return this._renderSize || new Drawing.Size(0, 0);
      },
      set: function set(value) {
        this._renderSize = value;
      }
      /**
      * @private
      */

    }, {
      key: "desiredSize",
      get: function get() {
        return this._desiredSize || new Drawing.Size(0, 0);
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._desiredSize = value;
      }
      /**
      * @private
      */

    }, {
      key: "transform",
      get: function get() {
        return this._transform;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._transform = value;
      }
      /**
      * Gets or sets the stroke thickness of this element.
      * @type {Number} 
      * @summary The stroke thickness of this element.
      */

    }, {
      key: "strokeThickness",
      get: function get() {
        return this._strokeThickness;
      },
      set: function set(value) {
        this._strokeThickness = value;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
       * @type {EventDispatcher}
       * @property {ShapeDesigner} sender
       * @property {EventArgs} args
      */

    }, {
      key: "prepaint",
      get: function get() {
        if (!this._prepaint) this._prepaint = new controls.EventDispatcher();
        return this._prepaint;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
       * @type {EventDispatcher}
       * @property {ShapeDesigner} sender
       * @property {EventArgs} args
      */

    }, {
      key: "paint",
      get: function get() {
        if (!this._paint) this._paint = new controls.EventDispatcher();
        return this._paint;
      }
    }]);

    return VisualElement;
  }();

  /**
  * @class Represents a visual element which contains other visual elements.
  */

  var VisualElementContainer = /*#__PURE__*/function (_VisualElement) {
    _inherits(VisualElementContainer, _VisualElement);

    var _super = _createSuper(VisualElementContainer);

    /**
    * Creates an instance of VisualElementContainer class.
    * @constructor
    */
    function VisualElementContainer() {
      var _this;

      _classCallCheck(this, VisualElementContainer);

      _this = _super.call(this);
      _this.type = 'container';
      _this.children = [];
      _this.relativeCoordinates = false;
      _this.isHitTestVisible = true;
      return _this;
    }

    _createClass(VisualElementContainer, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(VisualElementContainer.prototype), "fromJson", this).call(this, obj);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return _get(_getPrototypeOf(VisualElementContainer.prototype), "toJson", this).call(this);
      }
    }, {
      key: "repaint",
      value: function repaint(context) {
        if (!this.isVisible || this.renderSize.empty()) return;

        if (this.raisePrepaint(context)) {
          for (var i = 0, l = this.children.length; i < l; i++) {
            context.save();

            if (this.transform) {
              context.transform.apply(context, this.transform.matrix());
            }

            context.translate(this.children[i].offsetX, this.children[i].offsetY);
            this.children[i].repaint(context);
            this.raisePostpaint(context);
            context.restore();
          }
        }
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        _get(_getPrototypeOf(VisualElementContainer.prototype), "measureOverride", this).call(this, constraint);

        for (var i = 0, l = this.children.length; i < l; i++) {
          var r = VisualElementContainer.arrangeChild(this.children[i], this.desiredSize);
          this.children[i].measure(r.getSize());
        }

        return this.desiredSize;
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        _get(_getPrototypeOf(VisualElementContainer.prototype), "arrangeOverride", this).call(this);

        for (var i = 0, l = this.children.length; i < l; i++) {
          var child = this.children[i];
          if (!child.isVisible) continue;
          child.arrange();
          var r = VisualElementContainer.arrangeChild(child, this.desiredSize);
          child.renderSize = r.getSize();
          child.offsetX = r.x;
          child.offsetY = r.y;
        }
      }
    }, {
      key: "getElementByName",
      value: function getElementByName(name) {
        var result = _get(_getPrototypeOf(VisualElementContainer.prototype), "getElementByName", this).call(this, name);

        if (result != null) return result;

        for (var i = 0, l = this.children.length; i < l; i++) {
          result = this.children[i].getElementByName(name);
          if (result != null) return result;
        }

        return null;
      }
    }, {
      key: "handleMouse",
      value: function handleMouse(info, point) {
        if (!this.isHitTestVisible) return;
        var local = this.toLocal(point);

        for (var i = 0, l = this.children.length; i < l; i++) {
          this.children[i].handleMouse(info, local);
        }

        _get(_getPrototypeOf(VisualElementContainer.prototype), "handleMouse", this).call(this, info, point);
      } // Properties

    }, {
      key: "isHitTestVisible",
      get: function get() {
        return this._isHitTestVisible;
      },
      set: function set(value) {
        this._isHitTestVisible = value;
      }
    }], [{
      key: "arrangeChild",
      value: function arrangeChild(element, size) {
        var r = new Drawing.Rect();
        var margin = element.margin.toAbsolute(size);
        if (margin.left != 0) ;
        r.width = element.width ? element.width : size.width - margin.width();
        r.height = element.height ? element.height : size.height - margin.height();
        r.x = element.x + margin.left;
        r.y = element.y + margin.top;
        return r;
      }
    }]);

    return VisualElementContainer;
  }(VisualElement);
  /**
  * @private
  */


  var PointerContainer = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(PointerContainer, _VisualElementContain);

    var _super2 = _createSuper(PointerContainer);

    function PointerContainer() {
      _classCallCheck(this, PointerContainer);

      return _super2.call(this);
    }

    _createClass(PointerContainer, [{
      key: "arrangeOverride",
      value: function arrangeOverride() {
        _get(_getPrototypeOf(PointerContainer.prototype), "arrangeOverride", this).call(this);

        for (var i = 0, l = this.children.length; i < l; i++) {
          var child = this.children[i];
          child.renderSize = child.desiredSize;
        }
      }
    }]);

    return PointerContainer;
  }(VisualElementContainer);
  /**
  * @class Represents a container which centers its children and makes them with square size.
  */

  var CenterPanel = /*#__PURE__*/function (_VisualElementContain2) {
    _inherits(CenterPanel, _VisualElementContain2);

    var _super3 = _createSuper(CenterPanel);

    /**
    * Creates an instance of CenterPanel class.
    * @constructor
    */
    function CenterPanel() {
      _classCallCheck(this, CenterPanel);

      return _super3.call(this);
    }

    _createClass(CenterPanel, [{
      key: "measureOverride",
      value: function measureOverride(constraint) {
        this.size = Math.min(constraint.width, constraint.height);
        this.desiredSize = new Drawing.Size(this.size, this.size);

        _get(_getPrototypeOf(CenterPanel.prototype), "measureOverride", this).call(this, this.desiredSize);

        this.measureSize = constraint;
        return this.desiredSize;
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        _get(_getPrototypeOf(CenterPanel.prototype), "arrangeOverride", this).call(this);

        this.transform = Drawing.Matrix.fromValues([1, 0, 0, 1, (this.measureSize.width - this.size) / 2, (this.measureSize.height - this.size) / 2]);
      }
    }]);

    return CenterPanel;
  }(VisualElementContainer);

  /**
  * @namespace MindFusion.Gauges
  */

  /**
  * Specifies the orientation of elements.
  * @enum {Number}
  */
  var Orientation = {
    /**
    * The element is oriented horizontally.
    */
    Horizontal: 0,

    /**
    * The element is oriented vertically.
    */
    Vertical: 1
  };
  /**
  * Indicates an alignment of an object relative to the scale. In the descriptions
  * below 'outbound' refers to an element's outer outline, 'inbound' refers to an
  * element's inner outline and 'center' refers to en element's center, that is,
  * the middle of the inbound and outbound.
  * @enum {Number}
  */

  var Alignment = {
    /**
    * Specifies that the outbound of an object is aligned with the inbound of the scale.
    */
    InnerInside: 0,

    /**
    * Specifies that the center of an object is aligned with the inbound of the scale.
    */
    InnerCenter: 1,

    /**
    * Specifies that the inbound of an object is aligned with the inbound of the scale.
    */
    InnerOutside: 2,

    /**
    * Specifies that the outbound of an object is aligned with the outbound of the scale.
    */
    OuterInside: 3,

    /**
    * Specifies that the center of an object is aligned with the outbound of the scale.
    */
    OuterCenter: 4,

    /**
    * Specifies that the inbound of an object is aligned with the outbound of the scale.
    */
    OuterOutside: 5,

    /**
    * Specifies that the outbound of an object is aligned with the center of the scale.
    */
    CenterInside: 6,

    /**
    * Specifies that the center of an object is aligned with the center of the scale.
    */
    TrueCenter: 7,

    /**
    * Specifies that the inbound of an object is aligned with the center of the scale.
    */
    CenterOutside: 8
  };
  /**
  * Indicates the type of the units of a Length object.
  * @enum {Number}
  */

  var LengthType = {
    /**
    * Specifies absolute length, expressed in pixels.
    */
    Absolute: 0,

    /**
    * Specifies relative length, expressed as a percentage of the container's size.
    */
    Relative: 1
  };
  /**
  * Specifies a display condition.
  * @enum {Number}
  */

  var DisplayType = {
    /**
    * Indicates that the visibility of an element should be determined automatically.
    */
    Auto: 0,

    /**
    * Indicates that the the element should always be displayed.
    */
    Always: 1,

    /**
    * Indicates that the the element should always be hidden.
    */
    Never: 2
  };
  /**
  * Indicates the type of a scale tick.
  * @enum {Number}
  */

  var TickType = {
    /**
    * Specifies ticks of an unknown type.
    */
    None: 0,

    /**
    * Specifies a major tick.
    */
    Major: 1,

    /**
    * Specifies a middle tick.
    */
    Middle: 2,

    /**
    * Specifies a minor tick.
    */
    Minor: 3
  };
  /**
  * Indicates the shape of a scale tick.
  * @enum {Number}
  */

  var TickShape = {
    /**
    * Specifies an empty shape, that is, the tick is not displayed.
    */
    None: 0,

    /**
    * Specifies a custom shape.
    */
    Custom: 1,

    /**
    * Specifies an elliptical shape.
    */
    Ellipse: 2,

    /**
    * Specifies a rectangular shape.
    */
    Rectangle: 3,

    /**
    * Specifies a rounded rectangle as a shape.
    */
    RoundRect: 4,

    /**
    * Specifies a rhombus as a shape.
    */
    Rhombus: 5,

    /**
    * Specifies a line as a shape.
    */
    Line: 6,

    /**
    * Specifies a triangular shape.
    */
    Triangle: 7,

    /**
    * Specifies an arrow shape.
    */
    Arrow1: 8,

    /**
    * Specifies an arrow shape.
    */
    Arrow2: 9,

    /**
    * Specifies an arrow shape.
    */
    Arrow3: 10
  };
  /**
  * Indicates the type of function that will be used to distribute values along the gauge scale.
  * @enum {Number}
  */

  var FunctionType = {
    /**
    * Specifies that the values will be distributed linearly.
    */
    Linear: 0,

    /**
    * Specifies a logarithmic function with base specified by the LogarithmBase property.
    */
    Logarithmic: 1,

    /**
    * Specifies a user defined function, which will be supplied by the CustomFunction property.
    */
    Custom: 2
  };
  /**
  * Indicates the rotation of a label within a scale.
  * @enum {Number}
  */

  var LabelRotation = {
    /**
    * Specifies no rotation.
    */
    None: 0,

    /**
    * Specifies that the labels are automatically rotated so that their baseline always points downwards.
    */
    Auto: 1,

    /**
    * Specifies that the labels are rotated so that their baseline points towards the center of the scale.
    */
    BaselineToCenter: 2,

    /**
    * Specifies that the labels are rotated so that their baseline points away from the center of the scale.
    */
    BaselineAwayFromCenter: 3,

    /**
    * Specifies that the labels are aligned sideways to the scale.
    */
    Sideways: 4
  };
  /**
  * Indicates the shape of a pointer.
  * @enum {Number}
  */

  var PointerShape = {
    /**
    * Specifies an empty shape, that is, the pointer is not displayed.
    */
    None: 0,

    /**
    *  Specifies a custom shape.
    */
    Custom: 1,

    /**
    * Specifies a sharp pointer with a circle at its base.
    */
    Needle: 2,

    /**
    * Specifies a sharp pointer with a circle at its base.
    */
    Needle2: 3,

    /**
    * Specifies an elliptical shape.
    */
    Ellipse: 4,

    /**
    * Specifies a rectangular shape.
    */
    Rectangle: 5
  };
  /**
  * Specifies an action performed with the mouse.
  * @enum {Number}
  */

  var MouseAction = {
    /**
    *  Indicates the release of a mouse button.
    */
    Up: 0,

    /**
    *  Indicates the press of a mouse button.
    */
    Down: 1,

    /**
    *  Indicates the move of a mouse.
    */
    Move: 2
  };
  /**
  * Specifies the appearance of an oval gauge.
  * @enum {Number}
  */

  var OvalGaugeStyle = {
    /**
    *  Indicates a regular circular appearance.
    */
    Circular: 0,

    /**
    *  Indicates a quadratic appearance with the scales oriented towards North-East.
    */
    QuadraticNE: 1,

    /**
    *  Indicates a quadratic appearance with the scales oriented towards North-West.
    */
    QuadraticNW: 2,

    /**
    *  Indicates a quadratic appearance with the scales oriented towards South-East.
    */
    QuadraticSE: 3,

    /**
    *  Indicates a quadratic appearance with the scales oriented towards South-West.
    */
    QuadraticSW: 4,

    /**
    *  Indicates a semi-circular appearance with the scales oriented towards North.
    */
    SemicircleN: 5,

    /**
    *  Indicates a semi-circular appearance with the scales oriented towards East.
    */
    SemicircleE: 6,

    /**
    *  Indicates a semi-circular appearance with the scales oriented towards South.
    */
    SemicircleS: 7,

    /**
    *  Indicates a semi-circular appearance with the scales oriented towards West.
    */
    SemicircleW: 8
  };

  /**
  * @class Specifies distance expressed either absolutely, through pixels, or relatively, through a percentage of the container's size.
  */

  var Length = /*#__PURE__*/function () {
    /**
    * Creates an instance of Length class.
    * @constructor
    * @param {Number} value A number specifying the initial length value.
    * @param {LengthType} [type] A member of the LengthType enumeration specifying the length type.
    */
    function Length(value, type) {
      _classCallCheck(this, Length);

      this.value = value;
      this.type = type || LengthType.Absolute;
    }
    /**
    * Calculates the absolute length corresponding to the specified argument, relative to the the specified area.
    */


    _createClass(Length, [{
      key: "getAbsoluteLength",
      value: function getAbsoluteLength(space) {
        return this.type == LengthType.Absolute ? this.value : this.value * space / 100;
      }
      /**
      * Gets or sets the value representing this length.
      * @type {Number} 
      * @summary The value representing this length.
      */

    }, {
      key: "value",
      get: function get() {
        return this._value;
      },
      set: function set(value) {
        this._value = value;
      }
      /**
      * Gets or sets the type of this length.
      * @type {LengthType} 
      * @summary The type of this length.
      */

    }, {
      key: "type",
      get: function get() {
        return this._type;
      },
      set: function set(value) {
        this._type = value;
      }
    }]);

    return Length;
  }();

  /**
  * @class Represents a connected series of geometric segments.
  */

  var PathFigure = /*#__PURE__*/function (_VisualElement) {
    _inherits(PathFigure, _VisualElement);

    var _super = _createSuper(PathFigure);

    /**
    * Creates an instance of PathFigure class.
    * @constructor
    * @param {String} data The path data string.
    */
    function PathFigure(data) {
      var _this;

      _classCallCheck(this, PathFigure);

      _this = _super.call(this);
      _this.type = 'pathFigure';
      _this.segments = [];

      if (data != undefined) {
        _this.parsePathData(data);
      }

      return _this;
    }

    _createClass(PathFigure, [{
      key: "parsePathData",
      value: function parsePathData(data) {
        if (!data) return;
        this.path = new Drawing.Path(data);
      }
    }, {
      key: "createPath",
      value: function createPath() {
        if (this.path != undefined) return this.path;
        var path = new Drawing.Path();
        path.init();
        var point = this.startPoint;
        if (point != undefined) path.moveTo(point.x, point.y);

        for (var i = 0, l = this.segments.length; i < l; i++) {
          point = this.segments[i].addTo(path, point, false);
        }

        if (this.getIsClosed()) path.close();
        return path;
      }
    }, {
      key: "getIsClosed",
      value: function getIsClosed() {
        return this.isClosed;
      }
    }, {
      key: "setIsClosed",
      value: function setIsClosed(value) {
        this.isClosed = value;
      }
    }, {
      key: "getStartPoint",
      value: function getStartPoint() {
        return this.startPoint;
      }
    }, {
      key: "setStartPoint",
      value: function setStartPoint(value) {
        this.startPoint = value;
      }
    }]);

    return PathFigure;
  }(VisualElement);

  /**
  * @class Represents a tick mark within a gauge scale.
  */

  var Tick = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(Tick, _VisualElementContain);

    var _super = _createSuper(Tick);

    /**
    * Creates an instance of Tick class.
    * @constructor
    * @param {TickSettings} settings The TickSettings object associated with this tick.
    */
    function Tick(settings) {
      var _this;

      _classCallCheck(this, Tick);

      _this = _super.call(this);
      _this.name = 'tick';
      _this.settings = settings;
      _this.margin = new Drawing.Thickness(0);

      _this.createVisuals();

      return _this;
    }

    _createClass(Tick, [{
      key: "createVisuals",
      value: function createVisuals() {
        var root = null;

        switch (this.settings.tickShape) {
          case TickShape.Custom:
            root = new PathFigure(this.settings.customTickShape);
            break;

          case TickShape.Ellipse:
            root = new PathFigure("M0,0.5 A0.5, 0.5, 0, 0, 1, 1, 0.500000001 A0.5, 0.5, 0, 0, 1, 0, 0.499999999 Z");
            break;

          case TickShape.Rectangle:
            root = new PathFigure("M0,0 L1,0 L1,1 L0,1 Z");
            root.name = "TickShape.Rectangle";
            break;

          case TickShape.RoundRect:
            root = new PathFigure("M0.25,0 L0.75,0 C1,0 1,0 1,0.25 L1,0.75 C1,1 1,1 0.75,1 L0.25,1 C0,1 0,1 0,0.75 L0,0.25 C0,0 0,0 0.25,0 Z");
            break;

          case TickShape.Rhombus:
            root = new PathFigure("M0.5,0 L1,0.5 L0.5,1 L0,0.5 Z");
            break;

          case TickShape.Line:
            var pathFigure = new PathFigure("M0,0.5 L1,0.5 Z");
            pathFigure.setIsClosed(false);
            root = pathFigure;
            break;

          case TickShape.Triangle:
            root = new PathFigure("M1,0 L1,1 L0,0.5 Z");
            root.name = "TickShape.Triangle";
            break;

          case TickShape.Arrow1:
            root = new PathFigure("M0,0 L0.6,0 L1,0.5 L0.6,1 L0,1 L0.4,0.5 Z");
            break;

          case TickShape.Arrow2:
            root = new PathFigure("M0,0 L0.1,0 L0.1,0.4 L0.4,0.4 L0.4,0 L1,0.5 L0.4,1 L0.4,0.6 L0.1,0.6 L0.1,1 L0,1 Z");
            break;

          case TickShape.Arrow3:
            root = new PathFigure("M0,0.5 L0.72,0.32 L0.77,0 L1,0.5 L0.77,1 L0.72,0.68 L0,0.5 Z");
            break;
        }

        if (root != null) {
          root.relativeCoordinates = true;
          root.name = 'tickshape';
          root.parent = this;
          this.children.push(root);
        }
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        _get(_getPrototypeOf(Tick.prototype), "measureOverride", this).call(this, constraint);

        if (this.parent != null) {
          this.desiredSize = this.parent.measureTick(this, constraint);
        }

        return this.desiredSize;
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        if (this.parent != null) this.parent.arrangeTick(this);

        _get(_getPrototypeOf(Tick.prototype), "arrangeOverride", this).call(this);
      } // Properties

      /**
      	* Gets the value associated with this tick.
      	* @type {Number} 
      	* @summary The value associated with this tick.
      	*/

    }, {
      key: "value",
      get: function get() {
        return this._value;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._value = value;
      }
      /**
      * Gets the value associated with this tick before it was processed by any value distribution functions.
      * @type {Number} 
      * @summary The value associated with this tick before it was processed by any value distribution functions.
      */

    }, {
      key: "rawValue",
      get: function get() {
        return this._rawValue;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._rawValue = value;
      }
      /**
      * Gets the TickSettings object associated with this tick.
      * @type {TickSettings} 
      * @summary The TickSettings object associated with this tick.
      */

    }, {
      key: "settings",
      get: function get() {
        return this._settings;
      }
      /**
      * @privatefg
      */
      ,
      set: function set(value) {
        this._settings = value;
      }
    }]);

    return Tick;
  }(VisualElementContainer);

  /**
  * @class Represents a tick label within a gauge scale.
  */

  var TickLabel = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(TickLabel, _VisualElementContain);

    var _super = _createSuper(TickLabel);

    /**
    * Creates an instance of TickLabel class.
    * @constructor
    * @param {TickSettings} settings The TickSettings object associated with this label.
    */
    function TickLabel(settings) {
      var _this;

      _classCallCheck(this, TickLabel);

      _this = _super.call(this);
      _this.margin = new Drawing.Thickness(0);
      _this.settings = settings;
      _this.type = 'ticklabel';
      return _this;
    }

    _createClass(TickLabel, [{
      key: "measureOverride",
      value: function measureOverride(constraint) {
        if (this.parent != null) {
          this.fontSize = this.parent.calculateAbsoluteLength(this.settings.fontSize);
          this.font = new Drawing.Font(this.settings.fontFamily, this.fontSize, this.settings.fontStyle);
          var absolute = this.parent.measureString(this.getValueAsString(), this.font);
          this.width = absolute.width;
          this.height = absolute.height;
        }

        return _get(_getPrototypeOf(TickLabel.prototype), "measureOverride", this).call(this, new Drawing.Size(this.width, this.height));
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        _get(_getPrototypeOf(TickLabel.prototype), "arrangeOverride", this).call(this);

        if (this.parent != null) this.parent.arrangeLabel(this);
      }
    }, {
      key: "repaint",
      value: function repaint(context) {
        if (!this.isVisible) return;
        context.save();
        context.textBaseline = 'top';
        context.font = this.font.toString();
        context.fillStyle = this.foreground;
        context.transform.apply(context, this.transform.matrix());
        context.fillText(this.getValueAsString(), this.x, this.y);
        context.restore();
      }
    }, {
      key: "getValueAsString",
      value: function getValueAsString() {
        if (this.settings.numberPrecision != undefined) {
          var value = this.value.toFixed(this.settings.numberPrecision);
          return value.toString();
        }

        return this.value.toString(); //TODO format
      } // Properties

      /**
      * Gets the value associated with this label.
      * @type {Number} 
      * @summary The value associated with this label.
      */

    }, {
      key: "value",
      get: function get() {
        return this._value;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._value = value;
      }
      /**
      * Gets the value associated with this tick before it was processed by any value distribution functions.
      * @type {Number} 
      * @summary The value associated with this tick before it was processed by any value distribution functions.
      */

    }, {
      key: "rawValue",
      get: function get() {
        return this._rawValue;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._rawValue = value;
      }
      /**
      * Gets the foreground color of this label.
      * @type {Color} 
      * @summary The foreground color of this label.
      */

    }, {
      key: "foreground",
      get: function get() {
        return this._foreground;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._foreground = value;
      }
      /**
      * Gets the TickSettings object associated with this label.
      * @type {TickSettings} 
      * @summary The TickSettings object associated with this label.
      */

    }, {
      key: "settings",
      get: function get() {
        return this._settings;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._settings = value;
      }
    }]);

    return TickLabel;
  }(VisualElementContainer);

  /**
  * @class Represents a needle (or arrow) within a gauge scale.
  */

  var Pointer = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(Pointer, _VisualElementContain);

    var _super = _createSuper(Pointer);

    /**
    * Creates an instance of Pointer class.
    * @constructor
    */
    function Pointer() {
      var _this;

      _classCallCheck(this, Pointer);

      _this = _super.call(this);
      _this.name = 'pointer';
      _this.alignment = Alignment.TrueCenter;
      _this.shape = PointerShape.Ellipse;
      _this.isInteractive = false;
      _this.isDiscrete = false;
      _this.pointerOffset = new Length(0);
      _this.margin = new Drawing.Thickness(0);

      _this.createVisuals();

      return _this;
    }

    _createClass(Pointer, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Pointer.prototype), "fromJson", this).call(this, obj);

        this.value = obj.value;
        this.isInteractive = obj.isInteractive;
        this.pointerWidth = new Length(obj.pointerWidth.value, obj.pointerWidth.type);
        this.pointerHeight = new Length(obj.pointerHeight.value, obj.pointerHeight.type);
        this.alignment = obj.alignment;
        this.pointerOffset = new Length(obj.pointerOffset.value, obj.pointerOffset.type);
        this.isDiscrete = obj.isDiscrete;
        this.shape = obj.shape;
        this.customShape = obj.customShape;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(Pointer.prototype), "toJson", this).call(this);

        json.value = this.value;
        json.isInteractive = this.isInteractive;
        json.pointerWidth = this.pointerWidth;
        json.pointerHeight = this.pointerHeight;
        json.alignment = this.alignment;
        json.pointerOffset = this.pointerOffset;
        json.isDiscrete = this.isDiscrete;
        json.shape = this.shape;
        json.customShape = this.customShape;
        return json;
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        var root = new VisualElementContainer();
        root.relativeCoordinates = true;
        var figure, figure2;

        switch (this.shape) {
          case PointerShape.None:
            break;

          case PointerShape.Custom:
            if (this.customShape) {
              figure = new PathFigure(this.customShape);
              figure.relativeCoordinates = true;
            }

            break;

          case PointerShape.Needle:
            figure = new PathFigure("M0,0.5 A0.5, 0.5, 0, 0, 1, 1, 0.500000001 A0.5, 0.5, 0, 0, 1, 0, 0.499999999 Z");
            figure.relativeCoordinates = true;
            figure.margin = new Drawing.Thickness(0, 0, 0.75, 1 - 1);
            figure2 = new PathFigure("M0,0.5 L0.72,0.45 L0.77,0.3 L1,0.5 L0.77,0.7 L0.72,0.55 L0,0.5 Z");
            figure2.relativeCoordinates = true;
            break;

          case PointerShape.Needle2:
            figure = new PathFigure("M0,0.5 A0.5, 0.5, 0, 0, 1, 1, 0.500000001 A0.5, 0.5, 0, 0, 1, 0, 0.499999999 Z");
            figure.relativeCoordinates = false;
            figure.margin = new Drawing.Thickness(0, 0, 0.75, 1 - 1);
            figure2 = new PathFigure("M0,0.3 L0.1,0.5 L0,0.7 L0.9,0.7 L1,0.5 L0.9,0.3 Z");
            figure2.relativeCoordinates = true;
            break;

          case PointerShape.Ellipse:
            var figure = new PathFigure("M0,0.5 A0.5, 0.5, 0, 0, 1, 1, 0.500000001 A0.5, 0.5, 0, 0, 1, 0, 0.499999999 Z");
            figure.relativeCoordinates = true;
            break;

          case PointerShape.Rectangle:
            var figure = new PathFigure("M0,0 L1,0 L1,1 L0,1 Z");
            break;
        }

        if (figure) {
          figure.fill = this.fill;
          figure.stroke = this.stroke;
          figure.strokeThickness = this.strokeThickness;
          figure.parent = root;
          root.children.push(figure);
        }

        if (figure2) {
          figure2.fill = this.fill;
          figure2.stroke = this.stroke;
          figure2.strokeThickness = this.strokeThickness;
          figure2.parent = root;
          root.children.push(figure2);
        }

        root.parent = this;
        this.children = [];
        this.children.push(root);
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        if (this.parent != null) {
          this.desiredSize = this.parent.measurePointer(this, constraint);
        }

        this.createVisuals();

        _get(_getPrototypeOf(Pointer.prototype), "measureOverride", this).call(this, this.desiredSize);

        return this.desiredSize;
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        _get(_getPrototypeOf(Pointer.prototype), "arrangeOverride", this).call(this);

        if (this.parent != null) this.parent.arrangePointer(this);
      }
    }, {
      key: "discretizeValue",
      value: function discretizeValue() {
        this.value = Math.round(this.value);
      }
    }, {
      key: "processValueChanged",
      value: function processValueChanged(oldValue, newValue) {
        if (this.discretizingValue) return;

        if (this.isDiscrete) {
          this.discretizingValue = true;
          this.discretizeValue();
          this.discretizingValue = false;
        }

        this.arrangeOverride();
      }
    }, {
      key: "raiseValueChanging",
      value: function raiseValueChanging(oldValue, newValue) {
        var args = new ValueChangingEventArgs(oldValue, newValue);
        return this.parent.parent.onPointerValueChanging(this, args);
      }
    }, {
      key: "raiseValueChanged",
      value: function raiseValueChanged(oldValue, newValue) {
        var args = new ValueChangedEventArgs(oldValue, newValue);
        this.parent.pointerEvents.push({
          index: this.parent.pointers.indexOf(this),
          oldValue: args.oldValue,
          newValue: args.newValue
        });
        this.parent.parent.onPointerValueChanged(this, args);
      } // Properties

      /**
      	* Gets or sets the value this pointer points to.
      	* @type {Number} 
      	* @summary The value this pointer points to.
      	*/

    }, {
      key: "value",
      get: function get() {
        return this._value || 0;
      },
      set: function set(value) {
        var oldValue = this._value;
        this._value = value;
        this.processValueChanged(oldValue, value);
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether the pointer position should be affected by user interactions.
      * @type {Boolean} 
      * @summary True if the pointer is interactive, otherwise false.
      */

    }, {
      key: "isInteractive",
      get: function get() {
        return this._isInteractive;
      },
      set: function set(value) {
        this._isInteractive = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the width of the pointer.
      * @type {Length} 
      * @summary The width of the pointer.
      */

    }, {
      key: "pointerWidth",
      get: function get() {
        if (this._pointerWidth) return this._pointerWidth;

        if (this.parent) {
          if (this.parent instanceof LinearScale) return new Length(15, LengthType.Relative);else if (this.parent instanceof OvalScale) return new Length(80, LengthType.Relative);
        }

        return new Length(15, LengthType.Relative);
      },
      set: function set(value) {
        this._pointerWidth = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the height of the pointer.
      * @type {Length} 
      * @summary The height of the pointer.
      */

    }, {
      key: "pointerHeight",
      get: function get() {
        if (this._pointerHeight) return this._pointerHeight;

        if (this.parent) {
          if (this.parent instanceof LinearScale) return new Length(15, LengthType.Relative);else if (this.parent instanceof OvalScale) return new Length(20, LengthType.Relative);
        }

        return new Length(15, LengthType.Relative);
      },
      set: function set(value) {
        this._pointerHeight = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the offset of the pointer along the direction it points to.
      * @type {Length} 
      * @summary The offset of the pointer along the direction it points to.
      */

    }, {
      key: "pointerOffset",
      get: function get() {
        return this._pointerOffset;
      },
      set: function set(value) {
        this._pointerOffset = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the alignment of the pointer relative to the scale.
      * @type {Alignment} 
      * @summary The alignment of the pointer relative to the scale.
      * @remarks This property is ignored in oval gauges where the pointer is always pinned to the center of the gauge.
      */

    }, {
      key: "alignment",
      get: function get() {
        return this._alignment;
      },
      set: function set(value) {
        this._alignment = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether the pointer value can be changed only discretely(the pointer Value can be only integer).
      * @type {Boolean} 
      * @summary True if the pointer is discrete, otherwise false.
      */

    }, {
      key: "isDiscrete",
      get: function get() {
        return this._isDiscrete;
      },
      set: function set(value) {
        this._isDiscrete = value;
        this.processValueChanged(this.value, this.value);
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the shape of the pointer.
      * @type {PointerShape} 
      * @summary The shape of the pointer.
      */

    }, {
      key: "shape",
      get: function get() {
        return this._shape;
      },
      set: function set(value) {
        this._shape = value;
        this.createVisuals();
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the definition of the pointer shape when Shape is set to Custom.
      * @type {String} 
      * @summary The definition of the pointer shape when Shape is set to Custom.
      */

    }, {
      key: "customShape",
      get: function get() {
        return this.customshape;
      },
      set: function set(value) {
        this.customshape = value;
        this.createVisuals();
        if (this.parent) this.parent.invalidate();
      }
    }, {
      key: "defaultFill",
      get: function get() {
        if (this.shape == PointerShape.Ellipse) return Utils.createRadialGradient(null, null, [0, 'darkgray', 0.2, 'darkgray', 0.8, 'whitesmoke', 1, 'whitesmoke']);else return Utils.createLinearGradient(90, [0.4, 'darkgray', 0.6, 'whitesmoke']);
      }
    }, {
      key: "defaultStroke",
      get: function get() {
        return 'rgba(51,51,51,0)';
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "valueChanging",
      get: function get() {
        if (!this._valueChanging) this._valueChanging = new controls.EventDispatcher();
        return this._valueChanging;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "valueChanged",
      get: function get() {
        if (!this._valueChanged) this._valueChanged = new controls.EventDispatcher();
        return this._valueChanged;
      }
    }]);

    return Pointer;
  }(VisualElementContainer);

  /**
  * @namespace MindFusion.Gauges
  */

  /**
  * @class Represents an interval with associated custom values for fill and stroke.
  */
  var CustomInterval = /*#__PURE__*/function () {
    /**
    * Creates an instance of CustomInterval class.
    * @constructor
    */
    function CustomInterval() {
      _classCallCheck(this, CustomInterval);

      this.minValue = NaN;
      this.maxValue = NaN;
    }
    /**
    * Checks whether the specified value falls within this interval.
    */


    _createClass(CustomInterval, [{
      key: "contains",
      value: function contains(value) {
        var min = Number.MIN_VALUE;
        if (!isNaN(this.minValue)) min = this.minValue;
        var max = Number.MAX_VALUE;
        if (!isNaN(this.maxValue)) max = this.maxValue;
        return min <= value && value <= max;
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        this.setMinValue(obj.minValue);
        this.setMaxValue(obj.maxValue);
        this.fill = obj.fill;
        this.stroke = obj.stroke;
        this.setForeground(obj.foreground);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = {};
        if (!isNaN(this.minValue)) json.minValue = this.minValue;
        if (!isNaN(this.maxValue)) json.maxValue = this.maxValue;
        json.fill = this.fill;
        json.stroke = this.stroke;
        json.foreground = this.foreground;
        return json;
      }
      /**
      * Gets or sets the start of this custom interval.
      * @type {Number} 
      * @summary The start of this custom interval.
      */

    }, {
      key: "minValue",
      get: function get() {
        return this._minValue;
      },
      set: function set(value) {
        this._minValue = value;
      }
      /**
      * Gets or sets the end of this custom interval.
      * @type {Number} 
      * @summary The end of this custom interval.
      */

    }, {
      key: "maxValue",
      get: function get() {
        return this._maxValue;
      },
      set: function set(value) {
        this._maxValue = value;
      }
      /**
      * Gets or sets the brush to apply as a background of the elements within the custom interval.
      * @type {Object} 
      * @summary The brush to apply as a background of the elements within the custom interval.
      */

    }, {
      key: "fill",
      get: function get() {
        return this._fill;
      },
      set: function set(value) {
        this._fill = value;
      }
      /**
      * Gets or sets the brush to apply as an outline of the elements within the custom interval.
      * @type {Object} 
      * @summary The brush to apply as an outline of the elements within the custom interval.
      */

    }, {
      key: "stroke",
      get: function get() {
        return this._stroke;
      },
      set: function set(value) {
        this._stroke = value;
      }
      /**
      * Gets or sets the color to apply as a foreground to the elements within this custom interval.
      * @type {Object} 
      * @summary The color to apply as a foreground to the elements within this custom interval.
      */

    }, {
      key: "foreground",
      get: function get() {
        return this._foreground;
      },
      set: function set(value) {
        this._foreground = value;
      }
    }]);

    return CustomInterval;
  }();

  /**
  * @class Provides settings for the ticks and labels in a gauge scale.
  */

  var TickSettings = /*#__PURE__*/function () {
    /**
    * Creates an instance of TickSettings class.
    * @constructor
    * @param {BaseScale} parent The scale these settings belong to.
    */
    function TickSettings(parent) {
      _classCallCheck(this, TickSettings);

      this.parent = parent;
      this._count = this.defaultCount;
      this._step = this.defaultStep;
      this._tickWidth = this.defaultTickWidth;
      this._tickHeight = this.defaultTickHeight;
      this._fill = this.defaultFill;
      this._stroke = this.defaultStroke;
      this._showTicks = this.defaultShowTicks;
      this._showLabels = this.defaultShowLabels; //this.labelFormat = this.defaultLabelFormat;

      this._labelOffset = this.defaultLabelOffset;
      this._tickOffset = this.defaultTickOffset;
      this._labelRotation = this.defaultLabelRotation;
      this._fontFamily = this.defaultFontFamily;
      this._fontSize = this.defaultFontSize;
      this._fontStyle = this.defaultFontStyle;
      this._labelForeground = this.defaultLabelForeground;
      this._tickAlignment = this.defaultTickAlignment;
      this._labelAlignment = this.defaultLabelAlignment;
      this._tickShape = this.defaultTickShape; //this.customTickShape = this.defaultCustomTickShape;

      this._showMaxValueTick = this.defaultShowMaxValueTick;
      this._numberPrecision = this.defaultNumberPrecision;
      this._customIntervals = [];
    }

    _createClass(TickSettings, [{
      key: "fromJson",
      value: function fromJson(obj) {
        this.count = obj.count;
        this.step = obj.step;
        this.tickWidth = new Length(obj.tickWidth.value, obj.tickWidth.type);
        this.tickHeight = new Length(obj.tickHeight.value, obj.tickHeight.type);
        this.fill = obj.fill;
        this.stroke = obj.stroke;
        this.showTicks = obj.showTicks;
        this.showLabels = obj.showLabels;
        this.labelOffset = new Length(obj.labelOffset.value, obj.labelOffset.type);
        this.tickOffset = new Length(obj.tickOffset.value, obj.tickOffset.type);
        this.labelRotation = obj.labelRotation;
        this.fontFamily = obj.fontFamily;
        this.fontSize = new Length(obj.fontSize.value, obj.fontSize.type);
        this.fontStyle = obj.fontStyle;
        this.labelForeground = obj.labelForeground;
        this.labelAlignment = obj.labelAlignment;
        this.tickAlignment = obj.tickAlignment;
        this.tickShape = obj.tickShape;
        this.showMaxValueTick = obj.showMaxValueTick;

        if (obj.customIntervals) {
          for (var i = 0, l = obj.customIntervals.length; i < l; i++) {
            var customInterval = new CustomInterval(this);
            customInterval.fromJson(obj.customIntervals[i]);
            this.customIntervals.push(customInterval);
          }
        }
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = {
          count: this.count,
          tickWidth: this.tickWidth,
          tickHeight: this.tickHeight,
          fill: this.fill,
          stroke: this.stroke,
          showTicks: this.showTicks,
          showLabels: this.showLabels,
          labelOffset: this.labelOffset,
          tickOffset: this.tickOffset,
          labelRotation: this.labelRotation,
          fontFamily: this.fontFamily,
          fontSize: this.fontSize,
          fontStyle: this.fontStyle,
          labelForeground: this.labelForeground,
          labelAlignment: this.labelAlignment,
          tickAlignment: this.tickAlignment,
          tickShape: this.tickShape,
          showMaxValueTick: this.showMaxValueTick
        };
        if (!isNaN(this.step)) json.step = this.step;
        var customIntervals = [];

        for (var i = 0, l = this.customIntervals.length; i < l; i++) {
          if (this.customIntervals[i] != null) {
            customIntervals.push(this.customIntervals[i].toJson());
          }
        }

        json.customIntervals = customIntervals;
        return json;
      }
      /**
      * Gets or sets the number of ticks and labels.
      * @type {Number} 
      * @summary The number of ticks and labels.
      * @remarks This property is mutually exclusive with the Step property. If both are specified the Step property will take precedence.
      */

    }, {
      key: "count",
      get: function get() {
        return this._count;
      },
      set: function set(value) {
        this._count = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the value between adjacent ticks and labels.
      * @type {Number} 
      * @summary The value between adjacent ticks and labels.
      * @remarks This property is mutually exclusive with the Count property. If both are specified the Step property will take precedence.
      */

    }, {
      key: "step",
      get: function get() {
        return this._step;
      },
      set: function set(value) {
        this._step = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the width of a tick.
      * @type {Length} 
      * @summary The width of a tick.
      */

    }, {
      key: "tickWidth",
      get: function get() {
        return this._tickWidth;
      },
      set: function set(value) {
        this._tickWidth = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the height of a tick.
      * @type {Length} 
      * @summary The height of a tick.
      */

    }, {
      key: "tickHeight",
      get: function get() {
        return this._tickHeight;
      },
      set: function set(value) {
        this._tickHeight = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the fill brush of the ticks.
      * @type {Object} 
      * @summary The fill brush of the ticks.
      */

    }, {
      key: "fill",
      get: function get() {
        return this._fill;
      },
      set: function set(value) {
        this._fill = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the stroke brush of the ticks.
      * @type {Object}
      * @summary The stroke brush of the ticks.
      */

    }, {
      key: "stroke",
      get: function get() {
        return this._stroke;
      },
      set: function set(value) {
        this._stroke = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets a value indicating whether the ticks are visible.
      * @type {Boolean} 
      * @summary True if ticks are visible, otherwise false.
      */

    }, {
      key: "showTicks",
      get: function get() {
        return this._showTicks;
      },
      set: function set(value) {
        this._showTicks = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets a value indicating whether the labels are visible.
      * @type {Boolean} 
      * @summary True if labels are visible, otherwise false.
      */

    }, {
      key: "showLabels",
      get: function get() {
        return this._showLabels;
      },
      set: function set(value) {
        this._showLabels = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the shape of the ticks.
      * @type {TickShape} 
      * @summary The shape of the ticks.
      */

    }, {
      key: "tickShape",
      get: function get() {
        return this._tickShape;
      },
      set: function set(value) {
        this._tickShape = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the alignment of the ticks relative to the scale.
      * @type {Alignment} 
      * @summary The alignment of the ticks relative to the scale.
      */

    }, {
      key: "tickAlignment",
      get: function get() {
        return this._tickAlignment;
      },
      set: function set(value) {
        this._tickAlignment = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the offset of the ticks relative to their calculated position.
      * @type {Length} 
      * @summary The offset of the ticks relative to their calculated position.
      */

    }, {
      key: "tickOffset",
      get: function get() {
        return this._tickOffset;
      },
      set: function set(value) {
        this._tickOffset = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the alignment of the labels relative to the scale.
      * @type {Alignment} 
      * @summary The alignment of the labels relative to the scale.
      */

    }, {
      key: "labelAlignment",
      get: function get() {
        return this._labelAlignment;
      },
      set: function set(value) {
        this._labelAlignment = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the offset of the labels relative to their calculated position.
      * @type {Length} 
      * @summary The offset of the labels relative to their calculated position.
      */

    }, {
      key: "labelOffset",
      get: function get() {
        return this._labelOffset;
      },
      set: function set(value) {
        this._labelOffset = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the rotation mode of the labels.
      * @type {LabelRotation} 
      * @summary The rotation mode of the labels.
      */

    }, {
      key: "labelRotation",
      get: function get() {
        return this._labelRotation;
      },
      set: function set(value) {
        this._labelRotation = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the number recision of the labels.
      * @type {Number} 
      * @summary The number recision of the labels.
      */

    }, {
      key: "numberPrecision",
      get: function get() {
        return this._numberPrecision;
      },
      set: function set(value) {
        this._numberPrecision = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the font family of the labels.
      * @type {String}
      * @summary The font family of the labels.
      */

    }, {
      key: "fontFamily",
      get: function get() {
        return this._fontFamily;
      },
      set: function set(value) {
        this._fontFamily = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the font size of the labels.
      * @type {Length} 
      * @summary The font size of the labels.
      */

    }, {
      key: "fontSize",
      get: function get() {
        return this._fontSize;
      },
      set: function set(value) {
        this._fontSize = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the font style of the labels.
      * @type {String} 
      * @summary The font style of the labels.
      */

    }, {
      key: "fontStyle",
      get: function get() {
        return this._fontStyle;
      },
      set: function set(value) {
        this._fontStyle = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets the brush used to paint label texts.
      * @type {Object} 
      * @summary The brush used to paint label texts.
      */

    }, {
      key: "labelForeground",
      get: function get() {
        return this._labelForeground;
      },
      set: function set(value) {
        this._labelForeground = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets or sets a value indicating whether to display a tick for the maxValue of the scale.
      * @type {Boolean} 
      * @summary True to display a tick for the maxValue, otherwise false.
      */

    }, {
      key: "showMaxValueTick",
      get: function get() {
        return this._showMaxValueTick;
      },
      set: function set(value) {
        this._showMaxValueTick = value;
        this.parent.updateTicksAndLabels();
      }
      /**
      * Gets an array of CustomInterval objects, which can be used to customize the appearance of the ticks in a particular interval.
      * @type {Array} 
      * @summary An array of CustomInterval objects, which can be used to customize the appearance of the ticks in a particular interval.
      */

    }, {
      key: "customIntervals",
      get: function get() {
        return this._customIntervals;
      }
      /**
      * Adds a CustomInterval object to these settings' customIntervals collection.
      * @param {CustomInterval} interval The interval to add.
      */

    }, {
      key: "addCustomInterval",
      value: function addCustomInterval(interval) {
        this.customIntervals.push(interval);
      }
      /**
      * Removes a CustomInterval object from these settings' customIntervals collection.
      * @param {CustomInterval} interval The interval to remove.
      */

    }, {
      key: "removeCustomInterval",
      value: function removeCustomInterval(interval) {
        this.customIntervals.pop(interval);
      } // Defaults

    }, {
      key: "defaultStep",
      get: function get() {
        return undefined;
      }
    }, {
      key: "defaultFill",
      get: function get() {
        return Utils.createLinearGradient(-90, [0.4, 'darkgray', 0.6, 'whitesmoke']);
      }
    }, {
      key: "defaultStroke",
      get: function get() {
        return 'gray';
      }
    }, {
      key: "defaultTickOffset",
      get: function get() {
        return new Length(0);
      }
    }, {
      key: "defaultTickAlignment",
      get: function get() {
        return Alignment.TrueCenter;
      }
    }, {
      key: "defaultLabelFormat",
      get: function get() {
        return '0.#';
      }
    }, {
      key: "defaultLabelOffset",
      get: function get() {
        return new Length(5);
      }
    }, {
      key: "defaultLabelAlignment",
      get: function get() {
        return Alignment.InnerInside;
      }
    }, {
      key: "defaultLabelRotation",
      get: function get() {
        return LabelRotation.Sideways;
      }
    }, {
      key: "defaultFontFamily",
      get: function get() {
        return 'Arial';
      }
    }, {
      key: "defaultLabelForeground",
      get: function get() {
        return 'rgba(50, 50, 50, 1)';
      }
    }, {
      key: "defaultShowMaxValueTick",
      get: function get() {
        return DisplayType.Always;
      }
    }, {
      key: "defaultNumberPrecision",
      get: function get() {
        return 1;
      }
    }]);

    return TickSettings;
  }();
  /**
  * @class Provides settings for the major ticks and labels in a gauge scale.
  */

  var MajorTickSettings = /*#__PURE__*/function (_TickSettings) {
    _inherits(MajorTickSettings, _TickSettings);

    var _super = _createSuper(MajorTickSettings);

    /**
    * Creates an instance of MajorTickSettings class.
    * @constructor
    * @param {BaseScale} parent The scale these settings belong to.
    */
    function MajorTickSettings(parent) {
      var _this;

      _classCallCheck(this, MajorTickSettings);

      _this = _super.call(this, parent);
      _this.tickType = TickType.Major;
      return _this;
    }

    _createClass(MajorTickSettings, [{
      key: "defaultCount",
      get: function get() {
        return 10;
      }
    }, {
      key: "defaultTickWidth",
      get: function get() {
        return new Length(10, LengthType.Relative);
      }
    }, {
      key: "defaultTickHeight",
      get: function get() {
        return new Length(10, LengthType.Relative);
      }
    }, {
      key: "defaultShowTicks",
      get: function get() {
        return true;
      }
    }, {
      key: "defaultShowLabels",
      get: function get() {
        return true;
      }
    }, {
      key: "defaultFontSize",
      get: function get() {
        return new Length(16, LengthType.Relative);
      }
    }, {
      key: "defaultFontStyle",
      get: function get() {
        return 'bold';
      }
    }, {
      key: "defaultTickShape",
      get: function get() {
        return TickShape.Triangle;
      }
    }]);

    return MajorTickSettings;
  }(TickSettings);
  /**
  * @class Provides settings for the middle ticks and labels in a gauge scale.
  */

  var MiddleTickSettings = /*#__PURE__*/function (_TickSettings2) {
    _inherits(MiddleTickSettings, _TickSettings2);

    var _super2 = _createSuper(MiddleTickSettings);

    /**
    * Creates an instance of MiddleTickSettings class.
    * @constructor
    * @param {BaseScale} parent The scale these settings belong to.
    */
    function MiddleTickSettings(parent) {
      var _this2;

      _classCallCheck(this, MiddleTickSettings);

      _this2 = _super2.call(this, parent);
      _this2.tickType = TickType.Middle;
      return _this2;
    }

    _createClass(MiddleTickSettings, [{
      key: "defaultCount",
      get: function get() {
        return 2;
      }
    }, {
      key: "defaultTickWidth",
      get: function get() {
        return new Length(6, LengthType.Relative);
      }
    }, {
      key: "defaultTickHeight",
      get: function get() {
        return new Length(6, LengthType.Relative);
      }
    }, {
      key: "defaultShowTicks",
      get: function get() {
        return true;
      }
    }, {
      key: "defaultShowLabels",
      get: function get() {
        return true;
      }
    }, {
      key: "defaultFontSize",
      get: function get() {
        return new Length(12, LengthType.Relative);
      }
    }, {
      key: "defaultFontStyle",
      get: function get() {
        return '';
      }
    }, {
      key: "defaultTickShape",
      get: function get() {
        return TickShape.Ellipse;
      }
    }]);

    return MiddleTickSettings;
  }(TickSettings);
  /**
  * @class Provides settings for the minor ticks and labels in a gauge scale.
  */

  var MinorTickSettings = /*#__PURE__*/function (_TickSettings3) {
    _inherits(MinorTickSettings, _TickSettings3);

    var _super3 = _createSuper(MinorTickSettings);

    /**
    * Creates an instance of MinorTickSettings class.
    * @constructor
    * @param {BaseScale} parent The scale these settings belong to.
    */
    function MinorTickSettings(parent) {
      var _this3;

      _classCallCheck(this, MinorTickSettings);

      _this3 = _super3.call(this, parent);
      _this3.tickType = TickType.Minor;
      return _this3;
    }

    _createClass(MinorTickSettings, [{
      key: "defaultCount",
      get: function get() {
        return 2;
      }
    }, {
      key: "defaultTickWidth",
      get: function get() {
        return new Length(2, LengthType.Relative);
      }
    }, {
      key: "defaultTickHeight",
      get: function get() {
        return new Length(2, LengthType.Relative);
      }
    }, {
      key: "defaultShowTicks",
      get: function get() {
        return false;
      }
    }, {
      key: "defaultShowLabels",
      get: function get() {
        return false;
      }
    }, {
      key: "defaultFontSize",
      get: function get() {
        return new Length(8, LengthType.Relative);
      }
    }, {
      key: "defaultFontStyle",
      get: function get() {
        return '';
      }
    }, {
      key: "defaultTickShape",
      get: function get() {
        return TickShape.Ellipse;
      }
    }]);

    return MinorTickSettings;
  }(TickSettings);

  /**
  * @class Represents a range within a gauge scale.
  */

  var Range = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(Range, _VisualElementContain);

    var _super = _createSuper(Range);

    /**
    * Creates an instance of Range class.
    * @constructor
    */
    function Range() {
      var _this;

      _classCallCheck(this, Range);

      _this = _super.call(this);
      _this.startWidth = new Length(5, LengthType.Relative);
      _this.endWidth = new Length(5, LengthType.Relative);
      _this.strokeInside = true;
      _this.strokeOutside = true;
      _this.capStart = true;
      _this.capEnd = true;
      _this.offset = new Length(0);
      _this.alignment = Alignment.InnerInside;
      _this.margin = new Drawing.Thickness(0);
      return _this;
    }

    _createClass(Range, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Range.prototype), "fromJson", this).call(this, obj);

        this.minValue = obj.minValue;
        this.maxValue = obj.maxValue;
        this.startWidth = new Length(obj.startWidth.value, obj.startWidth.type);
        this.endWidth = new Length(obj.endWidth.value, obj.endWidth.type);
        this.alignment = obj.alignment;
        this.offset = new Length(obj.offset.value, obj.offset.type);
        this.capStart = obj.capStart;
        this.capEnd = obj.capEnd;
        this.strokeInside = obj.strokeInside;
        this.strokeOutside = obj.strokeOutside;
        this.autoSize = obj.autoSize;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(Range.prototype), "toJson", this).call(this);

        json.minValue = this.minValue;
        json.maxValue = this.maxValue;
        json.startWidth = this.startWidth;
        json.endWidth = this.endWidth;
        json.alignment = this.alignment;
        json.offset = this.offset;
        json.capStart = this.capStart;
        json.capEnd = this.capEnd;
        json.strokeInside = this.strokeInside;
        json.strokeOutside = this.strokeOutside;
        json.autoSize = this.autoSize;
        return json;
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        if (this.parent != null) {
          var size = this.parent.measureRange(this, constraint);
          this.width = size.width;
          this.height = size.height;
        }

        return _get(_getPrototypeOf(Range.prototype), "measureOverride", this).call(this, constraint);
      }
    }, {
      key: "arrangeOverride",
      value: function arrangeOverride() {
        var geometry = null;

        if (this.parent != null) {
          this.children = [];
          geometry = this.parent.createRangeGeometry(this);
          geometry.fill = this.fill;
          geometry.stroke = this.stroke;
          geometry.strokeThickness = this.strokeThickness;
          this.children.push(geometry);
        }

        _get(_getPrototypeOf(Range.prototype), "arrangeOverride", this).call(this); //			if (geometry != null)
        //				this.renderSize = (new Size(geometry.width, geometry.height));

      } // Properties

      /**
      * Gets or sets the start value of this range.
      * @type {Number} 
      * @summary The start value of this range.
      */

    }, {
      key: "minValue",
      get: function get() {
        return this._minValue;
      },
      set: function set(value) {
        this._minValue = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the end value of this range.
      * @type {Number} 
      * @summary The end value of this range.
      */

    }, {
      key: "maxValue",
      get: function get() {
        return this._maxValue;
      },
      set: function set(value) {
        this._maxValue = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the alignment of this range relative to the scale it is associated with.
      * @type {Alignment} 
      * @summary The alignment of this range relative to the scale it is associated with.
      */

    }, {
      key: "alignment",
      get: function get() {
        return this._alignment;
      },
      set: function set(value) {
        this._alignment = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the width of this range at its start.
      * @type {Length} 
      * @summary The width of this range at its start.
      */

    }, {
      key: "startWidth",
      get: function get() {
        return this._startWidth;
      },
      set: function set(value) {
        this._startWidth = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the width of this range at its end.
      * @type {Length} 
      * @summary The width of this range at its end.
      */

    }, {
      key: "endWidth",
      get: function get() {
        return this._endWidth;
      },
      set: function set(value) {
        this._endWidth = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets the offset of the range from the position calculated according to its alignment.
      * @type {Length} 
      * @summary The offset of the range from the position calculated according to its alignment.
      */

    }, {
      key: "offset",
      get: function get() {
        return this._offset;
      },
      set: function set(value) {
        this._offset = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether to draw a stroke in the beginning of this range.
      * @type {Boolean} 
      * @summary True if there should be a stroke in the beginning of this range, otherwise false.
      */

    }, {
      key: "capStart",
      get: function get() {
        return this._capStart;
      },
      set: function set(value) {
        this._capStart = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether to draw a stroke in the end of this range.
      * @type {Boolean} 
      * @summary True if there should be a stroke in the end of this range, otherwise false.
      */

    }, {
      key: "capEnd",
      get: function get() {
        return this._capEnd;
      },
      set: function set(value) {
        this._capEnd = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether to draw a stroke at the inside of this range.
      * @type {Boolean} 
      * @summary True if there should be a stroke at the inside of this range, otherwise false.
      */

    }, {
      key: "strokeInside",
      get: function get() {
        return this._strokeInside;
      },
      set: function set(value) {
        this._strokeInside = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether to draw a stroke at the outside of this range.
      * @type {Boolean} 
      * @summary True if there should be a stroke at the outside of this range, otherwise false.
      */

    }, {
      key: "strokeOutside",
      get: function get() {
        return this._strokeOutside;
      },
      set: function set(value) {
        this._strokeOutside = value;
        if (this.parent) this.parent.invalidate();
      }
      /**
      * Gets or sets a value indicating whether the start and end width of the range will be automatically adjusted to match the width of the scale.
      * @type {Boolean} 
      * @summary True if the range is autosized, otherwise false.
      * @remarks If this property is set to true the values of startWidth and endWidth properties are ignored.
      */

    }, {
      key: "autoSize",
      get: function get() {
        return this._autoSize;
      },
      set: function set(value) {
        this._autoSize = value;
        if (this.parent) this.parent.invalidate();
      }
    }]);

    return Range;
  }(VisualElementContainer);

  var BaseScale = /*#__PURE__*/function (_VisualElementContain) {
    _inherits(BaseScale, _VisualElementContain);

    var _super = _createSuper(BaseScale);

    /**
    * Creates an instance of BaseScale.
    * @constructor
    * @param {BaseGauge} parent The gauge control this scale belongs to.
    * @class Represents a scale within a gauge control.
    */
    function BaseScale(parent) {
      var _this;

      _classCallCheck(this, BaseScale);

      _this = _super.call(this);
      _this.parent = parent;
      _this.root = _this.createVisuals();
      /**
      * A list of pointer objects.
      * @type {Array<Pointer>} 
      */

      _this._pointers = [];
      /**
      * A list of range objects.
      * @type {Range} 
      */

      _this._ranges = [];
      _this._fill = "lightgrey";
      _this._stroke = "darkgrey";
      _this._margin = new Drawing.Thickness(0);
      _this._minValue = 0;
      _this._maxValue = 100; // moved from oval

      _this._desiredSize = new Drawing.Size(0, 0);
      _this.scaleCenter = new Drawing.Point(0, 0);
      _this.scaleRadius = 0; // moved from lin

      _this.absoluteSize = new Drawing.Size(0, 0);
      _this.startWidth = new Length(10, LengthType.Relative);
      _this.endWidth = new Length(10, LengthType.Relative);
      _this._logarithmBase = 10;
      _this._functionType = FunctionType.Linear;
      _this._functionArgument = 0;
      _this._majorTickSettings = new MajorTickSettings(_assertThisInitialized(_this));
      _this._middleTickSettings = new MiddleTickSettings(_assertThisInitialized(_this));
      _this._minorTickSettings = new MinorTickSettings(_assertThisInitialized(_this));

      if (parent) {
        _this.parent.addScale(_assertThisInitialized(_this));
      }

      _this.pointerEvents = [];
      return _this;
    }

    _createClass(BaseScale, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(BaseScale.prototype), "fromJson", this).call(this, obj);

        this.minValue = obj.minValue;
        this.maxValue = obj.maxValue;
        this.startWidth = new Length(obj.startWidth.value, obj.startWidth.type);
        this.endWidth = new Length(obj.endWidth.value, obj.endWidth.type);
        this.logarithmBase = obj.logarithmBase;
        this.functionType = obj.functionType;
        this.functionArgument = obj.functionArgument;
        this.customFunction = obj.customFunction;
        this.reversedCustomFunction = obj.reversedCustomFunction;
        this.majorTickSettings = new MajorTickSettings(this);
        this.majorTickSettings.fromJson(obj.majorTickSettings);
        this.middleTickSettings = new MiddleTickSettings(this);
        this.middleTickSettings.fromJson(obj.middleTickSettings);
        this.minorTickSettings = new MinorTickSettings(this);
        this.minorTickSettings.fromJson(obj.minorTickSettings);

        if (obj.ranges) {
          for (var i = 0, l = obj.ranges.length; i < l; i++) {
            var range = new Range();
            range.fromJson(obj.ranges[i]);
            this.addRange(range);
          }
        }

        if (obj.pointers) {
          for (var i = 0, l = obj.pointers.length; i < l; i++) {
            var pointer = new Pointer();
            pointer.fromJson(obj.pointers[i]);
            this.addPointer(pointer);
          }
        }
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(BaseScale.prototype), "toJson", this).call(this);

        json.minValue = this.minValue;
        json.maxValue = this.maxValue;
        json.startWidth = this.startWidth;
        json.endWidth = this.endWidth;
        json.logarithmBase = this.logarithmBase;
        json.functionType = this.functionType;
        json.functionArgument = this.functionArgument;
        json.customFunction = this.customFunction;
        json.reversedCustomFunction = this.reversedCustomFunction;
        json.majorTickSettings = this.majorTickSettings.toJson();
        json.middleTickSettings = this.middleTickSettings.toJson();
        json.minorTickSettings = this.minorTickSettings.toJson();
        var ranges = [];

        for (var i = 0, l = this.ranges.length; i < l; i++) {
          if (this.ranges[i] != null) {
            ranges.push(this.ranges[i].toJson());
          }
        }

        json.ranges = ranges;
        var pointers = [];

        for (var i = 0, l = this.pointers.length; i < l; i++) {
          if (this.pointers[i] != null) {
            pointers.push(this.pointers[i].toJson());
          }
        }

        json.pointers = pointers;
        json.pointerEvents = this.pointerEvents;
        return json;
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        this.geometryContainer = new VisualElementContainer();
        this.geometryContainer.name = 'geometryContainer';
        this.tickContainer = new PointerContainer();
        this.tickContainer.name = 'tickContainer';
        this.rangeContainer = new VisualElementContainer();
        this.rangeContainer.name = 'rangeContainer';
        this.labelContainer = new VisualElementContainer();
        this.labelContainer.name = 'labelContainer';
        this.childrenContainer = new VisualElementContainer();
        this.childrenContainer.name = 'childrenContainer';
        this.pointerContainer = new PointerContainer();
        this.pointerContainer.name = 'pointerContainer';
        this.children.push(this.geometryContainer);
        this.children.push(this.rangeContainer);
        this.children.push(this.tickContainer);
        this.children.push(this.labelContainer);
        this.children.push(this.childrenContainer);
        this.children.push(this.pointerContainer);
      }
    }, {
      key: "invalidate",
      value: function invalidate() {
        if (this.parent) this.parent.invalidate();
      }
    }, {
      key: "updateScaleGeometry",
      value: function updateScaleGeometry() {
        if (this.geometryContainer == null) return;
        this.geometryContainer.children = [];
        this.geometry = this.createScaleGeometry();

        if (this.geometry != null) {
          this.geometryContainer.children.push(this.geometry);
        }

        this.geometryContainer.measure(this.renderSize);
        this.geometryContainer.arrange();
      }
    }, {
      key: "updateTicksAndLabels",
      value: function updateTicksAndLabels() {
        this.tickContainer.children = [];
        this.labelContainer.children = [];
        var tickSettingsQueue = [];
        tickSettingsQueue.push(this.minorTickSettings);
        tickSettingsQueue.push(this.middleTickSettings);
        tickSettingsQueue.push(this.majorTickSettings);
        var intervalStart = this.minValue;
        var intervalEnd = this.maxValue;
        var step = this.getTickStep(this.majorTickSettings, intervalEnd - intervalStart);

        if (step > 0) {
          var relax = (intervalEnd - intervalStart) % step;
          if (relax != 0) intervalEnd += step - relax;
        }

        this.renderTicksAndLabels(tickSettingsQueue, intervalStart, intervalEnd, this.maxValue, true, true);

        if (this.tickContainer.children.length > 0) {
          // Add a major tick at the end
          var addOneTick = true;
          var removeOneTick = false;

          switch (this.majorTickSettings.showMaxValueTick) {
            case DisplayType.Never:
              addOneTick = false;
              removeOneTick = this.tickContainer.children[this.tickContainer.children.length - 1].rawValue == this.maxValue;
              break;

            case DisplayType.Auto:
              addOneTick = false;
              break;

            case DisplayType.Always:
              addOneTick = this.tickContainer.children[this.tickContainer.children.length - 1].rawValue != this.maxValue;
              break;
          }

          if (addOneTick) {
            this.addTickAndLabel(this.maxValue, this.majorTickSettings);
          } else if (removeOneTick) {
            this.tickContainer.children.splice(this.tickContainer.children.length - 1, 1);
            this.labelContainer.children.splice(this.labelContainer.children.length - 1, 1);
          }
        }
      }
    }, {
      key: "renderTicksAndLabels",
      value: function renderTicksAndLabels(settingsQueue, intervalStart, intervalEnd, endRestriction, includeStart, includeEnd) {
        if (settingsQueue.length == 0) return;
        var settings = settingsQueue.pop();
        var tickStep = this.getTickStep(settings, intervalEnd - intervalStart);

        if (tickStep > 0) {
          var current = intervalStart;

          while (current <= intervalEnd) {
            if ((Math.abs(current - intervalStart) > tickStep / 2 || includeStart) && (Math.abs(current - intervalEnd) > tickStep / 2 || includeEnd) && current <= endRestriction) {
              this.addTickAndLabel(current, settings);
            }

            if (current + tickStep <= intervalEnd + 0.01) this.renderTicksAndLabels(settingsQueue, current, current + tickStep, endRestriction, false, false);
            current += tickStep;
          }
        }

        settingsQueue.push(settings);
      }
    }, {
      key: "addTickAndLabel",
      value: function addTickAndLabel(value, settings) {
        var cvalue = this.convertValue(value);
        var tick = new Tick(settings);
        tick.relativeCoordinates = false;
        tick.value = cvalue;
        tick.rawValue = value;
        tick.isVisible = settings.showTicks; //tick.Clicked += OnTickClicked;

        tick.parent = this;
        var label = new TickLabel(settings);
        label.relativeCoordinates = false;
        label.value = this.getLabelValue(cvalue, settings);
        label.rawValue = value;
        label.isVisible = settings.showLabels;
        label.parent = this; // Check if the tick/label belong to one of the custom intervals

        var custom = false;

        if (settings.customIntervals.length > 0) {
          for (var i = 0, l = settings.customIntervals.length; i < l; i++) {
            var interval = settings.customIntervals[i];

            if (interval.contains(cvalue)) {
              tick.fill = interval.fill != undefined ? interval.fill : settings.fill;
              tick.stroke = interval.stroke != undefined ? interval.stroke : settings.stroke;
              label.foreground = interval.foreground ? settings.labelForeground : interval.foreground;
              custom = true;
              break;
            }
          }
        }

        if (!custom) {
          tick.stroke = settings.stroke;
          tick.fill = settings.fill;
          label.foreground = settings.labelForeground;
        }

        this.tickContainer.children.push(tick);
        this.labelContainer.children.push(label);
        controls.Control.addHandler(tick, "prepaint", this.parent.onPrepaintElementDelegate);
        controls.Control.addHandler(tick, "paint", this.parent.onPaintElementDelegate);
      }
    }, {
      key: "getLabelValue",
      value: function getLabelValue(calculatedLabelValue, settings) {
        //TODO
        return calculatedLabelValue;
      }
    }, {
      key: "convertValue",
      value: function convertValue(input) {
        switch (this.functionType) {
          case FunctionType.Linear:
            return input;

          case FunctionType.Logarithmic:
            {
              if (Drawing.DrawingUtils.equalEpsilon(this.maxValue, this.minValue)) return input;
              if (Drawing.DrawingUtils.equalEpsilon(input, this.minValue)) return input;
              var min = this.minValue;
              if (min < 1) min = 1;
              var max = this.maxValue;
              if (Drawing.DrawingUtils.equalEpsilon(max, min)) return input;
              return Math.pow(this.logarithmBase, (input - min) / (max - min) * Utils.log10(max / min, this.logarithmBase)) * min;
            }

          case FunctionType.Custom:
            {
              if (this.customFunction != null) return this.customFunction(input, this.functionArgument);
            }
        }

        return input;
      }
      /**
      * Adds a Pointer object to the pointers collection.
      * @param {Pointer} pointer The pointer to add.
      */

    }, {
      key: "addPointer",
      value: function addPointer(pointer) {
        this.pointers.push(pointer);
        pointer.parent = this;
        this.pointerContainer.children.push(pointer);
        controls.Control.addHandler(pointer, "prepaint", this.parent.onPrepaintElementDelegate);
        controls.Control.addHandler(pointer, "paint", this.parent.onPaintElementDelegate);
        pointer.createVisuals();
        this.invalidate();
      }
      /**
      * Removes a Pointer object from the pointers collection.
      * @param {Pointer} pointer The pointer to remove.
      */

    }, {
      key: "removePointer",
      value: function removePointer(pointer) {
        this.pointers.pop(pointer);
        delete pointer.parent;
        this.pointerContainer.children.pop(pointer);
        controls.Control.removeHandler(pointer, "prepaint", this.parent.onPrepaintElementDelegate);
        controls.Control.removeHandler(pointer, "paint", this.parent.onPaintElementDelegate);
        this.invalidate();
      }
    }, {
      key: "updateInteractivePointers",
      value: function updateInteractivePointers(point, started, finished) {
        var valueAtPoint = this.getValueFromPoint(point);
        valueAtPoint = this.convertValue(valueAtPoint);

        for (var i = 0, l = this.pointers.length; i < l; i++) {
          var pointer = this.pointers[i];

          if (pointer.isInteractive) {
            var oldValue = pointer.value;
            if (started) this.pointerStartValue = oldValue;

            if (valueAtPoint != oldValue) {
              if (!pointer.raiseValueChanging(oldValue, valueAtPoint)) break;
              pointer.value = valueAtPoint;
            }

            if (finished) {
              pointer.raiseValueChanged(this.pointerStartValue, pointer.value);
              delete this.pointerStartValue;
            }
          }
        }
      }
      /**
      * Adds a Range object to the ranges collection.
      * @param {Range} range The ranges to add.
      */

    }, {
      key: "addRange",
      value: function addRange(range) {
        this.ranges.push(range);
        range.parent = this;
        this.rangeContainer.children.push(range);
        this.invalidate();
      }
      /**
      * Removes a Range object from the ranges collection.
      * @param {Range} range The ranges to remove.
      */

    }, {
      key: "removeRange",
      value: function removeRange(range) {
        this.ranges.pop(range);
        delete range.parent;
        this.rangeContainer.children.pop(range);
        this.invalidate();
      }
    }, {
      key: "measureString",
      value: function measureString(text, font, bounds) {
        if (!bounds) bounds = new Drawing.Rect(0, 0, Number.MAX_VALUE, Number.MAX_VALUE);
        var t = new Drawing.Text(text, bounds);
        t.font = font;
        var context = this.parent.context;
        context.save();
        context.font = font;
        var lines = t.getLines(this.context, bounds);
        if (bounds.width != Number.MAX_VALUE) width = bounds.width;else {
          var width = context.measureText(text).width;

          if (lines.length > 1) {
            var lw = 0;

            for (var i = 0; i < lines.length; i++) {
              lw = Math.max(lw, context.measureText(lines[i]).width);
            }

            width = lw;
          }
        }
        context.restore();
        var height = t.font.size * lines.length;
        return new Drawing.Size(width, height);
      }
    }, {
      key: "convertValueBack",
      value: function convertValueBack(input) {
        switch (this.functionType) {
          case FunctionType.Linear:
            return input;

          case FunctionType.Logarithmic:
            {
              if (Drawing.DrawingUtils.equalEpsilon(this.maxValue, this.minValue)) return input;
              if (Drawing.DrawingUtils.equalEpsilon(input, this.minValue)) return input;
              var min = this.minValue;
              if (min < 1) min = 1;
              var max = this.maxValue;
              return Utils.log10(input / min, this.logarithmBase) / Utils.log10(max / min, this.logarithmBase) * (max - min) + min;
            }

          case FunctionType.Custom:
            {
              if (this.reversedCustomFunction != null) return this.reversedCustomFunction(input, this.functionArgument);
            }
        }

        return input;
      }
    }, {
      key: "handleMouse",
      value: function handleMouse(mouseInfo, point) {
        var localPoint = this.toLocal(point);
        this.updateInteractivePointers(localPoint, mouseInfo.action == MouseAction.Down, mouseInfo.action == MouseAction.Up);
      }
    }, {
      key: "getTickStep",
      value: function getTickStep(settings, span) {
        if (!(settings.step == undefined) && settings.step != 0 && !isNaN(settings.step)) return settings.step;
        return settings.count > 0 ? span / settings.count : 0;
      } // Properties

      /**
      * Gets the settings for the major ticks and their associated labels.
      * @type {MajorTickSettings} 
      * @summary The settings for the major ticks and their associated labels.
      */

    }, {
      key: "majorTickSettings",
      get: function get() {
        return this._majorTickSettings;
      }
      /**
      * Gets the settings for the middle ticks and their associated labels.
      * @type {MiddleTickSettings} 
      * @summary The settings for the middle ticks and their associated labels.
      */

    }, {
      key: "middleTickSettings",
      get: function get() {
        return this._middleTickSettings;
      }
      /**
      * Gets the settings for the minor ticks and their associated labels.
      * @type {MinorTickSettings} 
      * @summary The settings for the minor ticks and their associated labels.
      */

    }, {
      key: "minorTickSettings",
      get: function get() {
        return this._minorTickSettings;
      }
      /**
      * Returns the array of all pointers in this scale.
      * @type {Array} 
      * @summary Array of all Pointer instances in the scale.
      */

    }, {
      key: "pointers",
      get: function get() {
        return this._pointers;
      }
      /**
      * Returns the array of all ranges in this scale.
      * @type {Array}
      * @summary Array of all Range instances in the scale.
      */

    }, {
      key: "ranges",
      get: function get() {
        return this._ranges;
      }
      /**
      * Gets or sets the minimal value displayed by the scale.
      * @type {Number} 
      * @summary The minimal value displayed by the scale.
      */

    }, {
      key: "minValue",
      get: function get() {
        return this._minValue;
      },
      set: function set(value) {
        this._minValue = value;
        this.invalidate();
      }
      /**
      * Gets or sets the maximal value displayed by the scale.
      * @type {Number} 
      * @summary The maximal value displayed by the scale.
      */

    }, {
      key: "maxValue",
      get: function get() {
        return this._maxValue;
      },
      set: function set(value) {
        this._maxValue = value;
        this.invalidate();
      }
      /**
      * Gets or sets the width of the scale at its beginning.
      * @type {Length} 
      * @summary The width of the scale at its beginning.
      */

    }, {
      key: "startWidth",
      get: function get() {
        return this._startWidth || new Length(0);
      },
      set: function set(value) {
        this._startWidth = value;
        this.updateScaleGeometry();
      }
      /**
      * Gets or sets the width of the scale at its end.
      * @type {Length} 
      * @summaryThe width of the scale at its end.
      */

    }, {
      key: "endWidth",
      get: function get() {
        return this._endWidth || new Length(0);
      },
      set: function set(value) {
        this._endWidth = value;
        this.updateScaleGeometry();
      }
      /**
      * Gets or sets the logarithm base when FunctionType is set to Logarithmic.
      * @type {Number} 
      * @summary The logarithm base when functionType is set to Logarithmic.
      */

    }, {
      key: "logarithmBase",
      get: function get() {
        return this._logarithmBase;
      },
      set: function set(value) {
        this._logarithmBase = value;
        this.updateTicksAndLabels();
        this.invalidate();
      }
      /**
      * Gets or sets the type of the function used to calculate the distribution of values along the scale.
      * @type {FunctionType}
      * @summary The type of the function used to calculate the distribution of values along the scale.
      */

    }, {
      key: "functionType",
      get: function get() {
        return this._functionType;
      },
      set: function set(value) {
        this._functionType = value;
        this.updateTicksAndLabels();
        this.invalidate();
      }
      /**
      * Gets or sets the argument passed to custom functions.
      * @type {Number} 
      * @summary The argument passed to custom functions.
      */

    }, {
      key: "functionArgument",
      get: function get() {
        return this._functionArgument;
      },
      set: function set(value) {
        this._functionArgument = value;
        this.updateTicksAndLabels();
        this.invalidate();
      }
      /**
      * Gets or sets the function to be used for distribution of values along the scale when functionType is set to Custom.
      * @type {FunctionDelegate} 
      * @summary The function to be used for distribution of values along the scale when functionType is set to Custom.
      */

    }, {
      key: "customFunction",
      get: function get() {
        return this._customFunction;
      },
      set: function set(value) {
        this._customFunction = value;
        this.updateTicksAndLabels();
        this.invalidate();
      }
      /**
      * Gets or sets the reversed version of the function specified through customFunction.
      * @type {FunctionDelegate} 
      * @summary The reversed version of the function specified through CustomFunction.
      */

    }, {
      key: "reversedCustomFunction",
      get: function get() {
        return this._reversedCustomFunction;
      }
      /**
      * Sets the reversed version of the function specified through customFunction.
      * @param {FunctionDelegate} value The reversed version of the function specified through CustomFunction.
      */
      ,
      set: function set(value) {
        this._reversedCustomFunction = value;
        this.updateTicksAndLabels();
        this.invalidate();
      }
    }]);

    return BaseScale;
  }(VisualElementContainer);

  /**
  * @class Represents a segment of a PathFigure object.
  */

  var Segment = /*#__PURE__*/function () {
    /**
    * Creates an instance of Segment class.
    * @constructor
    */
    function Segment() {
      _classCallCheck(this, Segment);

      this.isStroked = true;
    }
    /**
    * Adds the segment to the specified graphics path.
    */


    _createClass(Segment, [{
      key: "addTo",
      value: function addTo(path, startPoint, isOutline) {}
      /**
      * Gets or sets a value that indicates whether the segment is stroked.
      * @type {Boolean} 
      * @summary True if the segment is stroked, otherwise false.
      */

    }, {
      key: "isStroked",
      get: function get() {
        return this._isStroked;
      },
      set: function set(value) {
        this._isStroked = value;
      }
    }]);

    return Segment;
  }();
  var LineSegment = /*#__PURE__*/function (_Segment) {
    _inherits(LineSegment, _Segment);

    var _super = _createSuper(LineSegment);

    /**
    * Creates an instance of LineSegment class.
    * @constructor
    * @class Represents a line between two points. 
    */
    function LineSegment(point, isStroked) {
      var _this;

      _classCallCheck(this, LineSegment);

      _this = _super.call(this);
      _this.point = point;
      if (isStroked != undefined) _this.isStroked = isStroked;
      return _this;
    }
    /**
    * Segment.addTo override.
    */


    _createClass(LineSegment, [{
      key: "addTo",
      value: function addTo(path, startPoint, isOutline) {
        if (!isOutline || this.isStroked) path.addLine(startPoint, this.point);else path.init();
        return this.point;
      }
      /**
      * Gets or sets the end point of the line segment.
      * @type {Point} 
      * @summary The end point of the line segment.
      */

    }, {
      key: "point",
      get: function get() {
        return this._point;
      },
      set: function set(value) {
        this._point = value;
      }
    }]);

    return LineSegment;
  }(Segment);
  var ArcSegment = /*#__PURE__*/function (_Segment2) {
    _inherits(ArcSegment, _Segment2);

    var _super2 = _createSuper(ArcSegment);

    /**
    * Creates an instance of ArcSegment class.
    * @constructor
    * @class Represents an elliptical arc between two points.
    */
    function ArcSegment(point, size, rotationAngle, isLargeArc, isCounterclockwise, isStroked) {
      var _this2;

      _classCallCheck(this, ArcSegment);

      _this2 = _super2.call(this);

      if (point != undefined) {
        _this2.point = point;
        _this2.size = size;
        _this2.rotationAngle = rotationAngle;
        _this2.isLargeArc = isLargeArc;
        _this2.isCounterclockwise = isCounterclockwise;
        if (isStroked != undefined) _this2.isStroked = isStroked;
      }

      return _this2;
    }
    /**
    * Segment.addTo override.
    */


    _createClass(ArcSegment, [{
      key: "addTo",
      value: function addTo(path, startPoint, isOutline) {
        var params = this.getArcParams(startPoint, this.point, this.isLargeArc, this.isCounterclockwise, this.size.width / 2, this.size.height / 2, 0);
        var center = params[0];
        var startAngle = Drawing.DrawingUtils.radians(params[1]);
        var endAngle = startAngle + Drawing.DrawingUtils.radians(params[2]); // Very small sizes result in NaN arc parameters, which causes
        // the AddArc invocation below to fail. Perform a check

        if (isNaN(center.x) || isNaN(center.y) || isNaN(startAngle) || isNaN(endAngle)) return startPoint;
        if (!isOutline || this.isStroked) path.arcTo(center.x, center.y, this.size.width / 2, startAngle, endAngle, this.isCounterclockwise); // TODO - elliptical
        else path.init();
        return this.point;
      } //		function ellipse(context, cx, cy, rx, ry){
      //        context.save(); // save state
      //        context.beginPath();
      //        context.translate(cx-rx, cy-ry);
      //        context.scale(rx, ry);
      //        context.arc(1, 1, 1, 0, 2 * Math.PI, false);
      //        context.restore(); // restore to original state
      //        context.stroke();
      //		}

    }, {
      key: "getArcParams",
      value: function getArcParams(pt1, pt2, isLargeArc, isCounterclockwise, radiusX, radiusY, angleRotation) {
        // http://www.charlespetzold.com/blog/2008/01/Mathematics-of-ArcSegment.html
        // Adjust for different radii and rotation angle
        var matrix = new Drawing.Matrix();
        matrix.rotate(-angleRotation);
        matrix.scale(radiusY / radiusX, 1);
        matrix.transformPoint(pt1);
        matrix.transformPoint(pt2); // Get info about chord that connects both points

        var midPoint = new Drawing.Point((pt1.x + pt2.x) / 2, (pt1.y + pt2.y) / 2);
        var vect = new Drawing.Vector(pt2.x - pt1.x, pt2.y - pt1.y);
        var halfChord = vect.length() / 2; // Get vector from chord to center

        var vectRotated; // (comparing two Booleans here!)

        if (isLargeArc == isCounterclockwise) vectRotated = new Drawing.Vector(-vect.y, vect.x);else vectRotated = new Drawing.Vector(vect.y, -vect.x);
        vectRotated = vectRotated.normalize(); // Distance from chord to center 

        var d2 = radiusY * radiusY - halfChord * halfChord;
        var centerDistance = d2 > 0 ? Math.sqrt(d2) : 0; // Calculate center point

        var cv = Drawing.Vector.multiplyScalar(vectRotated, centerDistance);
        var center = midPoint;
        center.x += cv.x;
        center.y += cv.y; // Get angles from center to the two points

        var angle1 = Math.atan2(pt1.y - center.y, pt1.x - center.x);
        var angle2 = Math.atan2(pt2.y - center.y, pt2.x - center.x); // (another comparison of two Booleans!)

        if (isLargeArc == Math.abs(angle2 - angle1) < Math.PI) {
          if (angle1 < angle2) angle1 += 2 * Math.PI;else angle2 += 2 * Math.PI;
        }

        var startAngle = angle1 * 180 / Math.PI % 360;

        if (isCounterclockwise) {
          angle1 = angle1 < 0 ? 2 * Math.PI - Math.abs(angle1) : angle1;
          angle2 = angle2 < 0 ? 2 * Math.PI - Math.abs(angle2) : angle2;
        }

        var sweepAngle = (angle2 - angle1) * 180 / Math.PI % 360;
        startAngle = startAngle < 0 ? 360 - Math.abs(startAngle) : startAngle;

        if (!isCounterclockwise) {
          sweepAngle = sweepAngle < 0 ? 360 - Math.abs(sweepAngle) : sweepAngle;
        }

        if (sweepAngle > 180 && !isLargeArc) sweepAngle = sweepAngle - 360;
        matrix.invert();
        matrix.transformPoint(center);
        var result = [];
        result.push(center);
        result.push(startAngle);
        result.push(sweepAngle);
        return result;
      }
      /**
      * Gets or sets the endpoint of the elliptical arc.
      * @type {Point} 
      * @summary The endpoint of the elliptical arc.
      */

    }, {
      key: "point",
      get: function get() {
        return this._point;
      },
      set: function set(value) {
        this._point = value;
      }
      /**
      * Gets or sets the x- and y-radius of the arc as a Size structure.
      * @type {Size} 
      * @summary The x- and y-radius of the arc as a Size structure.
      */

    }, {
      key: "size",
      get: function get() {
        return this._size;
      },
      set: function set(value) {
        this._size = value;
      }
      /**
      * Gets or sets the amount (in degrees) by which the ellipse is rotated about the x-axis.
      * @type {Number} 
      * @summary The amount (in degrees) by which the ellipse is rotated about the x-axis.
      */

    }, {
      key: "rotationAngle",
      get: function get() {
        return this._rotationAngle;
      },
      set: function set(value) {
        this._rotationAngle = value;
      }
      /**
      * Gets or sets a value that indicates whether the arc should be greater than 180 degrees.
      * @type {Boolean} 
      	* @summary True if the arc should be greater than 180 degrees, otherwise false.
      */

    }, {
      key: "isLargeArc",
      get: function get() {
        return this._isLargeArc;
      },
      set: function set(value) {
        this._isLargeArc = value;
      }
      /**
      * Gets or sets a value that indicates whether the arc is drawn in counterclockwise or clockwise direction.
      * @type {Boolean} 
      * @summary True if the arc is drawn in counterclockwise, otherwise false.
      */

    }, {
      key: "isCounterclockwise",
      get: function get() {
        return this._isCounterclockwise;
      },
      set: function set(value) {
        this._isCounterclockwise = value;
      }
    }]);

    return ArcSegment;
  }(Segment);

  /**
  * @class A factory class for various geometry objects.
  */

  var GeometryFactory = /*#__PURE__*/function () {
    /**
    * Creates an instance of GeometryFactory class.
    * @constructor
    */
    function GeometryFactory() {
      _classCallCheck(this, GeometryFactory);
    }
    /**
    * Generates a linear bar geometry with the specified parameters.
    * @param {Number} centerX The x-coordinate of the generated geometry.
    * @param {Number} centerY The y-coordinate of the generated geometry.
    * @param {Number} startInnerOffset The start inner offset of the generated geometry relative to the specified center.
    * @param {Number} startOuterOffset The start outer offset of the generated geometry relative to the specified center.
    * @param {Number} endInnerOffset The end inner offset of the generated geometry relative to the specified center.
    * @param {Number} endOuterOffset The end outer offset of the generated geometry relative to the specified center.
    * @param {Number} length The length of the generated geometry.
    * @param {Boolean} isVertical A flag indicating whether the generated geometry is vertical.
    * @param {Boolean} capStart A flag indicating whether to draw a stroke at the start of the bar.
    * @param {Boolean} capEnd A flag indicating whether to draw a stroke at the end of the bar.
    * @param {Boolean} strokeInner A flag indicating whether to draw a stroke at the inner side of the bar.
    * @param {Boolean} strokeOuter A flag indicating whether to draw a stroke at the outer side of the bar.
    * @returns {PathFigure} A PathFigure representing a linear bar with the specified parameters.
    * @remarks The generated geometry is a trapezium.
    * For example, a vertical linear geometry with centerX = 10, centerY = 10,
    * startInnerOffset = 0, startOuterOffset = 5, endInnerOffset = 0, endOuerOffset = 10,
    * length = 100; will be a trapezium with points (10, 110), (15, 110), (20, 10), (10, 10).
    * A horizontal lienar geometry with the above parameters will be a trapezium
    * with points (10, 10), (10, 15), (110, 20), (110, 10).
    */


    _createClass(GeometryFactory, null, [{
      key: "createLinearGeometry",
      value: function createLinearGeometry(centerX, centerY, startInnerOffset, startOuterOffset, endInnerOffset, endOuterOffset, length, isVertical, capStart, capEnd, strokeInner, strokeOuter) {
        var figure = new PathFigure();
        figure.setIsClosed(true);
        figure.relativeCoordinates = false;
        var w = Math.abs(endInnerOffset - endOuterOffset);

        if (isVertical) {
          figure.setStartPoint(new Drawing.Point(centerX + startInnerOffset, centerY + length));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + startOuterOffset, centerY + length), capStart));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + endOuterOffset, centerY), strokeOuter));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + endInnerOffset, centerY), capEnd));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + startInnerOffset, centerY + length), strokeInner));
          figure.width = w;
          figure.height = length;
        } else {
          figure.setStartPoint(new Drawing.Point(centerX, centerY + startInnerOffset));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX, centerY + startOuterOffset), capStart));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + length, centerY + endOuterOffset), strokeOuter));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX + length, centerY + endInnerOffset), capEnd));
          figure.segments.push(new LineSegment(new Drawing.Point(centerX, centerY + startInnerOffset), strokeOuter));
          figure.width = length;
          figure.height = w;
        }

        return figure;
      }
      /**
      * Generates a radial bar geometry with the specified parameters.
      * @param {Number} centerX The x-coordinate of the generated geometry.
      * @param {Number} centerY The y-coordinate of the generated geometry.
      * @param {Number} startInnerRadius The radius of the start point of the inner outline of the bar.
      * @param {Number} startOuterRadius The radius of the start point of the outer outline of the bar.
      * @param {Number} endInnerRadius The radius of the end point of the inner outline of the bar.
      * @param {Number} endOuterRadius The radius of the end point of the outer outline of the bar.
      * @param {Number} startAngle The start angle of the radial bar.
      * @param {Number} endAngle The end angle of the radial bar.
      * @param {Boolean} capStart A flag indicating whether to draw a stroke at the start of the bar.
      * @param {Boolean} capEnd A flag indicating whether to draw a stroke at the end of the bar.
      * @param {Boolean} strokeInner A flag indicating whether to draw a stroke at the inner curve of the bar.
      * @param {Boolean} strokeOuter A flag indicating whether to draw a stroke at the outer curve of the bar.
      * @returns {PathFigure} A PathFigure representing a radial bar with the specified parameters.
      */

    }, {
      key: "createRadialGeometry",
      value: function createRadialGeometry(centerX, centerY, startInnerRadius, startOuterRadius, endInnerRadius, endOuterRadius, startAngle, endAngle, capStart, capEnd, strokeInner, strokeOuter) {
        var figure = new PathFigure();
        figure.setIsClosed(false);
        figure.relativeCoordinates = false;
        var currentAngle = startAngle;
        var currentRadius = GeometryFactory.getOutlineRadius(startInnerRadius, endInnerRadius, startAngle, endAngle, currentAngle);
        figure.setStartPoint(new Drawing.Point(centerX + currentRadius * Math.cos(Drawing.DrawingUtils.radians(currentAngle)), centerY + currentRadius * Math.sin(Drawing.DrawingUtils.radians(currentAngle))));
        var interpolationSegments = 10;
        var interpolationStep = (endAngle - startAngle) / interpolationSegments;
        figure.getStartPoint();

        for (var i = 0; i < interpolationSegments; i++) {
          var nextAngle = startAngle + (i + 1) * interpolationStep;
          var nextRadius = GeometryFactory.getOutlineRadius(startInnerRadius, endInnerRadius, startAngle, endAngle, nextAngle);
          var nextPoint = new Drawing.Point(centerX + nextRadius * Math.cos(Drawing.DrawingUtils.radians(nextAngle)), centerY + nextRadius * Math.sin(Drawing.DrawingUtils.radians(nextAngle)));
          var size = currentRadius + nextRadius;

          if (size >= 0) {
            figure.segments.push(new ArcSegment(nextPoint, new Drawing.Size(size, size), interpolationStep, interpolationStep > 180, !(nextAngle > currentAngle), strokeInner));
          }

          currentAngle = nextAngle;
          currentRadius = nextRadius;
        }

        currentAngle = endAngle;
        currentRadius = GeometryFactory.getOutlineRadius(startOuterRadius, endOuterRadius, startAngle, endAngle, currentAngle);
        figure.segments.push(new LineSegment(new Drawing.Point(centerX + currentRadius * Math.cos(Drawing.DrawingUtils.radians(currentAngle)), centerY + currentRadius * Math.sin(Drawing.DrawingUtils.radians(currentAngle))), capEnd));

        for (var i = interpolationSegments - 1; i >= 0; i--) {
          var nextAngle = startAngle + i * interpolationStep;
          var nextRadius = GeometryFactory.getOutlineRadius(startOuterRadius, endOuterRadius, startAngle, endAngle, nextAngle);
          var nextPoint = new Drawing.Point(centerX + nextRadius * Math.cos(Drawing.DrawingUtils.radians(nextAngle)), centerY + nextRadius * Math.sin(Drawing.DrawingUtils.radians(nextAngle)));
          var size = currentRadius + nextRadius; // / 2;

          figure.segments.push(new ArcSegment(nextPoint, new Drawing.Size(size, size), interpolationStep, interpolationStep > 180, !(nextAngle > currentAngle), strokeOuter));
          currentAngle = nextAngle;
          currentRadius = nextRadius;
        }

        figure.segments.push(new LineSegment(figure.getStartPoint(), capStart));
        return figure;
      }
    }, {
      key: "getOutlineRadius",
      value: function getOutlineRadius(startRadius, endRadius, startAngle, endAngle, angle) {
        if (startAngle == endAngle) return startRadius;
        if (startRadius == endRadius) return startRadius;
        var percent = (angle - startAngle) / (endAngle - startAngle);
        return startRadius + (endRadius - startRadius) * percent;
      }
    }]);

    return GeometryFactory;
  }();

  /**
  * @class Represents a linear scale.
  */

  var LinearScale = /*#__PURE__*/function (_BaseScale) {
    _inherits(LinearScale, _BaseScale);

    var _super = _createSuper(LinearScale);

    /**
    * Creates an instance of LinearScale.
    * @constructor
    * @param {BaseGauge} parent The gauge control this scale belongs to.
    */
    function LinearScale(parent) {
      var _this;

      _classCallCheck(this, LinearScale);

      _this = _super.call(this, parent);
      _this.desiredSize = new Drawing.Size(0, 0);
      _this.absoluteSize = new Drawing.Size(0, 0);
      _this.scaleLength = new Length(80, LengthType.Relative);
      _this.orientation = Orientation.Horizontal;
      _this.scaleAlignment = Alignment.InnerInside;
      _this.type = 'LinearScale';
      return _this;
    }

    _createClass(LinearScale, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(LinearScale.prototype), "fromJson", this).call(this, obj);

        this.setScaleLength(new Length(obj.scaleLength.value, obj.scaleLength.type));
        this.setScaleAlignment(obj.scaleAlignment);
        this.setOrientation(obj.orientation);
        this.setLeft(new Length(obj.left.value, obj.left.type));
        this.setTop(new Length(obj.top.value, obj.top.type));
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(LinearScale.prototype), "toJson", this).call(this);

        json.typeName = 'MindFusion.Gauges.LinearScale';
        json.scaleLength = this.scaleLength;
        json.scaleAlignment = this.scaleAlignment;
        json.orientation = this.orientation;
        json.left = this.left;
        json.top = this.top;
        return json;
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        this.absoluteSize = constraint;

        _get(_getPrototypeOf(LinearScale.prototype), "measureOverride", this).call(this, constraint);

        this.desiredSize = constraint;
        return this.desiredSize;
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        _get(_getPrototypeOf(LinearScale.prototype), "createVisuals", this).call(this);
      }
    }, {
      key: "createScaleGeometry",
      value: function createScaleGeometry() {
        if (this.absoluteSize.empty()) return null;
        var length = this.getAbsoluteLength();
        var left = this.getAbsoluteLeft();
        var top = this.getAbsoluteTop();
        var startWidth = this.getAbsoluteStartWidth();
        var endWidth = this.getAbsoluteEndWidth();
        var startInner = Math.max(0, endWidth / 2 - startWidth / 2);
        var endInner = Math.max(0, startWidth / 2 - endWidth / 2);

        if (this.scaleAlignment == Alignment.InnerInside || this.scaleAlignment == Alignment.InnerCenter || this.scaleAlignment == Alignment.InnerOutside) {
          startInner = endInner = 0;
        } else if (this.scaleAlignment == Alignment.OuterInside || this.scaleAlignment == Alignment.OuterCenter || this.scaleAlignment == Alignment.OuterOutside) {
          startInner *= 2;
          endInner *= 2;
        }

        var geometry = GeometryFactory.createLinearGeometry(left, top, startInner, startInner + startWidth, endInner, endInner + endWidth, length, this.getIsVertical());
        geometry.fill = this.fill;
        geometry.stroke = this.stroke;
        geometry.strokeThickness = this.strokeThickness;
        return geometry;
      }
    }, {
      key: "measureTick",
      value: function measureTick(tick, constraint) {
        if (this.getIsVertical()) {
          return new Drawing.Size(tick.settings.tickWidth.getAbsoluteLength(constraint.width), tick.settings.tickHeight.getAbsoluteLength(constraint.width));
        } else {
          return new Drawing.Size(tick.settings.tickWidth.getAbsoluteLength(constraint.height), tick.settings.tickHeight.getAbsoluteLength(constraint.height));
        }
      }
    }, {
      key: "arrangeTick",
      value: function arrangeTick(tick) {
        var size = tick.desiredSize;
        var value = tick.rawValue;
        var distance = this.getDistanceFromValue(value);
        var tickPoint = this.alignBasePoint(tick.settings.tickOffset, tick.settings.tickAlignment, value, size);
        var transform = new Drawing.Matrix();
        if (this.getIsVertical()) transform.translate(tickPoint.x - size.width, tickPoint.y - size.height / 2 - distance);else {
          tickPoint = Utils.offset(tickPoint, -size.width / 2 + distance, -size.height);
          transform.translate(tickPoint.x, tickPoint.y);
          transform.rotateAt(90, size.width / 2, size.height / 2);
        }
        tick.transform = transform;
      }
    }, {
      key: "measurePointer",
      value: function measurePointer(pointer, constraint) {
        if (this.getIsVertical()) {
          return new Drawing.Size(pointer.pointerWidth.getAbsoluteLength(constraint.width), pointer.pointerHeight.getAbsoluteLength(constraint.width));
        } else {
          return new Drawing.Size(pointer.pointerWidth.getAbsoluteLength(constraint.height), pointer.pointerHeight.getAbsoluteLength(constraint.height));
        }
      }
    }, {
      key: "arrangePointer",
      value: function arrangePointer(pointer) {
        var size = pointer.desiredSize;
        var value = this.convertValueBack(pointer.value);
        var offset = this.getDistanceFromValue(value);
        var tickPoint = this.alignBasePoint(pointer.pointerOffset, pointer.alignment, value, size);
        var transform = new Drawing.Matrix();
        if (this.getIsVertical()) transform.translate(tickPoint.x - size.width, tickPoint.y - offset - size.height / 2);else transform.translate(tickPoint.x + offset - size.width / 2, tickPoint.y - size.height);
        pointer.transform = transform;
      }
    }, {
      key: "alignBasePoint",
      value: function alignBasePoint(offset, alignment, value, size) {
        var point = this.getBasePoint();
        var isVertical = this.getIsVertical();
        if (isVertical) point.x -= offset.getAbsoluteLength(this.getAbsoluteSize().width);else point.y -= offset.getAbsoluteLength(this.getAbsoluteSize().height);
        var innerOutlineOffset = this.getOutlineOffset(value);
        var coordinateToChange = isVertical ? point.x : point.y;
        var sizeToConsider = isVertical ? size.width : size.height;
        var scaleWidth = this.getAbsoluteWidth();

        switch (alignment) {
          case Alignment.InnerInside:
            coordinateToChange -= innerOutlineOffset / 2;
            break;

          case Alignment.InnerCenter:
            coordinateToChange -= innerOutlineOffset / 2 - sizeToConsider / 2;
            break;

          case Alignment.InnerOutside:
            coordinateToChange -= innerOutlineOffset / 2 - sizeToConsider;
            break;

          case Alignment.CenterInside:
            break;

          case Alignment.TrueCenter:
            coordinateToChange += sizeToConsider / 2;
            break;

          case Alignment.CenterOutside:
            coordinateToChange += sizeToConsider;
            break;

          case Alignment.OuterInside:
            coordinateToChange += innerOutlineOffset / 2;
            break;

          case Alignment.OuterCenter:
            coordinateToChange += innerOutlineOffset / 2 + sizeToConsider / 2;
            break;

          case Alignment.OuterOutside:
            coordinateToChange += innerOutlineOffset / 2 + sizeToConsider;
            break;
        }

        var scaleAlignment = this.scaleAlignment; // Scale alignment: true = inner, null = center, false = outer

        if (scaleAlignment == Alignment.InnerInside || scaleAlignment == Alignment.InnerCenter || scaleAlignment == Alignment.InnerOutside) coordinateToChange -= scaleWidth / 2 - innerOutlineOffset / 2;else if (scaleAlignment == Alignment.OuterInside || scaleAlignment == Alignment.OuterCenter || scaleAlignment == Alignment.OuterOutside) coordinateToChange += scaleWidth / 2 - innerOutlineOffset / 2;
        if (isVertical) point.x = coordinateToChange;else point.y = coordinateToChange;
        return point;
      }
    }, {
      key: "getOutlineOffset",
      value: function getOutlineOffset(value) {
        var startWidth = 0;
        var endWidth = 0;
        var absoluteSize = this.getAbsoluteSize();

        if (this.getIsVertical()) {
          startWidth = this.startWidth.getAbsoluteLength(absoluteSize.width);
          endWidth = this.endWidth.getAbsoluteLength(absoluteSize.width);
        } else {
          startWidth = this.startWidth.getAbsoluteLength(absoluteSize.height);
          endWidth = this.endWidth.getAbsoluteLength(absoluteSize.height);
        }

        if (this.minValue == this.maxValue) return startWidth;
        var percent = (value - this.minValue) / (this.maxValue - this.minValue);
        return startWidth + (endWidth - startWidth) * percent;
      }
    }, {
      key: "arrangeLabel",
      value: function arrangeLabel(label) {
        var settings = label.settings;
        var value = label.rawValue;
        var distance = this.getDistanceFromValue(value);
        var labelPoint = this.alignBasePoint(settings.labelOffset, settings.labelAlignment, value, label.desiredSize);
        var transform = new Drawing.Matrix();
        var isVertical = this.getIsVertical();

        if (isVertical) {
          var rotationAngle = 0;
          var labelOffset = settings.labelOffset.getAbsoluteLength(isVertical ? this.desiredSize.width : this.desiredSize.height);
          var isLeft = this.isLeftAlignment(settings.labelAlignment, labelOffset);

          switch (settings.labelRotation) {
            case LabelRotation.None:
            case LabelRotation.Auto:
            case LabelRotation.Sideways:
              rotationAngle = 0;
              break;

            case LabelRotation.BaselineToCenter:
              if (isLeft == null) rotationAngle = 0;else if (isLeft == true) rotationAngle = 270;else rotationAngle = 90;
              break;

            case LabelRotation.BaselineAwayFromCenter:
              if (isLeft == null) rotationAngle = 0;else if (isLeft == true) rotationAngle = 90;else rotationAngle = 270;
              break;
          }

          transform.translate(labelPoint.x - label.width, labelPoint.y - distance - label.height / 2);
          transform.rotateAt(rotationAngle, label.width / 2, label.height / 2);
        } else {
          var rotationAngle = 0;
          var labelOffset = settings.labelOffset.getAbsoluteLength(isVertical ? this.desiredSize.width : this.desiredSize.height);
          var isLeft = this.isLeftAlignment(settings.labelAlignment, labelOffset);

          switch (settings.labelRotation) {
            case LabelRotation.None:
            case LabelRotation.Auto:
              rotationAngle = 0;
              break;

            case LabelRotation.BaselineToCenter:
              if (isLeft == null || isLeft == true) rotationAngle = 0;else rotationAngle = 180;
              break;

            case LabelRotation.BaselineAwayFromCenter:
              if (isLeft == null || isLeft == true) rotationAngle = 180;else rotationAngle = 0;
              break;

            case LabelRotation.Sideways:
              rotationAngle = -90;
              break;
          }

          transform.translate(labelPoint.x + distance - label.width / 2, labelPoint.y - label.height);
          transform.rotateAt(rotationAngle, label.width / 2, label.height / 2);
        }

        label.transform = transform;
      }
    }, {
      key: "measureRange",
      value: function measureRange(range, constraint) {
        return new Drawing.Size(this.width, this.height);
      }
    }, {
      key: "createRangeGeometry",
      value: function createRangeGeometry(range) {
        if (this.maxValue - this.minValue == 0) return null;
        var isVertical = this.getIsVertical();
        var zeroSize = new Drawing.Size(0, 0);
        var min = this.convertValueBack(range.minValue);
        var max = this.convertValueBack(range.maxValue);
        var startDistance = this.getDistanceFromValue(min);
        var endDistance = this.getDistanceFromValue(max);
        var left = this.getBasePoint().x;
        var top = this.getBasePoint().y;
        if (isVertical) top -= endDistance;else left += startDistance;
        var length = this.getAbsoluteLength() * (max - min) / (this.maxValue - this.minValue);
        var startWidth = 0;
        var endWidth = 0;

        if (range.autoSize) {
          startWidth = this.getOutlineOffset(min);
          endWidth = this.getOutlineOffset(max);
        } else {
          startWidth = range.startWidth.getAbsoluteLength(this.getAbsoluteShortDim());
          endWidth = range.endWidth.getAbsoluteLength(this.getAbsoluteShortDim());
        }

        var startInnerOffset = 0;
        var startOuterOffset = startInnerOffset + startWidth;
        var endInnerOffset = 0;
        var endOuterOffset = endInnerOffset + endWidth;

        switch (range.alignment) {
          case Alignment.InnerInside:
          case Alignment.CenterInside:
          case Alignment.OuterInside:
            {
              var alignedStart = this.alignBasePoint(range.offset, range.alignment, min, zeroSize);
              var alignedEnd = this.alignBasePoint(range.offset, range.alignment, max, zeroSize);

              if (isVertical) {
                startOuterOffset = alignedStart.x - left;
                endOuterOffset = alignedEnd.x - left;
              } else {
                startOuterOffset = alignedStart.y - top;
                endOuterOffset = alignedEnd.y - top;
              }

              startInnerOffset = startOuterOffset - startWidth;
              endInnerOffset = endOuterOffset - endWidth;
            }
            break;

          case Alignment.InnerCenter:
          case Alignment.TrueCenter:
          case Alignment.OuterCenter:
            {
              var alignedStart = this.alignBasePoint(range.offset, range.alignment, min, zeroSize);
              var alignedEnd = this.alignBasePoint(range.offset, range.alignment, max, zeroSize);

              if (isVertical) {
                startOuterOffset = alignedStart.x - left + startWidth / 2;
                endOuterOffset = alignedEnd.x - left + endWidth / 2;
              } else {
                startOuterOffset = alignedStart.y - top + startWidth / 2;
                endOuterOffset = alignedEnd.y - top + endWidth / 2;
              }

              startInnerOffset = startOuterOffset - startWidth;
              endInnerOffset = endOuterOffset - endWidth;
            }
            break;

          case Alignment.InnerOutside:
          case Alignment.CenterOutside:
          case Alignment.OuterOutside:
            {
              var alignedStart = this.alignBasePoint(range.offset, range.alignment, min, zeroSize);
              var alignedEnd = this.alignBasePoint(range.offset, range.alignment, max, zeroSize);

              if (isVertical) {
                startOuterOffset = alignedStart.x - left + startWidth;
                endOuterOffset = alignedEnd.x - left + endWidth;
              } else {
                startOuterOffset = alignedStart.y - top + startWidth;
                endOuterOffset = alignedEnd.y - top + endWidth;
              }

              startInnerOffset = startOuterOffset - startWidth;
              endInnerOffset = endOuterOffset - endWidth;
            }
            break;
        }

        return GeometryFactory.createLinearGeometry(left, top, startInnerOffset, startOuterOffset, endInnerOffset, endOuterOffset, length, isVertical, range.capStart, range.capEnd, range.strokeInside, range.strokeOutside);
      }
    }, {
      key: "isLeftAlignment",
      value: function isLeftAlignment(alignment, offset) {
        switch (alignment) {
          case Alignment.InnerInside:
          case Alignment.InnerCenter:
          case Alignment.InnerOutside:
          case Alignment.CenterInside:
            return true;

          case Alignment.TrueCenter:
            if (offset > 0) return true;else if (offset < 0) return false;else return null;

          case Alignment.CenterOutside:
          case Alignment.OuterInside:
          case Alignment.OuterCenter:
          case Alignment.OuterOutside:
            return false;
        }

        return null;
      }
    }, {
      key: "calculateAbsoluteLength",
      value: function calculateAbsoluteLength(length) {
        return length.getAbsoluteLength(this.getAbsoluteShortDim());
      }
      /**
      * BaseScale.getValueFromPoint override.
      * @param {Point} point The point to test.
      * @returns {Number} The value from the scale, corresponding to the point, possibly MinValue or
      * MaxValue if the specified point cannot be associated with a value.
      */

    }, {
      key: "getValueFromPoint",
      value: function getValueFromPoint(point) {
        return this.getValueFromDistance(this.getDistanceFromPoint(point));
      }
    }, {
      key: "getDistanceFromPoint",
      value: function getDistanceFromPoint(point) {
        return this.getIsVertical() ? this.getBasePoint().y - point.y : point.x - this.getBasePoint().x;
      }
    }, {
      key: "getValueFromDistance",
      value: function getValueFromDistance(distance) {
        var span = this.getAbsoluteLength();
        if (span == 0) return 0;
        var value = distance * (this.maxValue - this.minValue) / span + this.minValue;
        if (value < this.minValue) value = this.minValue;
        if (value > this.maxValue) value = this.maxValue;
        return value;
      }
    }, {
      key: "getDistanceFromValue",
      value: function getDistanceFromValue(value) {
        var span = this.getAbsoluteLength();
        if (value < this.minValue) value = this.minValue;
        if (value > this.maxValue) value = this.maxValue;
        if (this.minValue == this.maxValue) return 0;
        return span * (value - this.minValue) / (this.maxValue - this.minValue);
      } // Properties

      /**
      * Gets or sets the length of the scale.
      * @type {Length} 
      * @summary The length of the scale.
      */

    }, {
      key: "scaleLength",
      get: function get() {
        return this._scaleLength || new Length(0, LengthType.Absolute);
      },
      set: function set(value) {
        this._scaleLength = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets  the alignment of the scale.
      * @type {Alignment} 
      * @summary The alignment of the scale.
      * @remarks All Inner* values align a vertical scale to the left side and a horizontal
      * scale to the top side of the control. All Outer* values align a vertical
      * scale to the right side and a horizontal scale to the bottom side of the
      * control. All Center* values center the scale along its length.
      */

    }, {
      key: "scaleAlignment",
      get: function get() {
        return this._scaleAlignment;
      },
      set: function set(value) {
        this._scaleAlignment = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets the orientation of the scale.
      * @type {Orientation} 
      * @summary The orientation of the scale.
      */

    }, {
      key: "orientation",
      get: function get() {
        return this._orientation;
      },
      set: function set(value) {
        this._orientation = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets the distance between the left of this scale and the left of its container.
      * @type {Length} 
      * @summary The distance between the left of this scale and the left of its container.
      */

    }, {
      key: "left",
      get: function get() {
        if (this._left != null) return this._left;
        return this.parent.left;
      },
      set: function set(value) {
        this._left = value;
        this.invalidate();
      }
      /**
      * Gets or sets the distance between the top of this scale and the top of its container.
      * @type {Length} 
      * @summary The distance between the top of this scale and the top of its container.
      */

    }, {
      key: "top",
      get: function get() {
        if (this._top != null) return this._top;
        return this.parent.top;
      },
      set: function set(value) {
        this._top = value;
        this.invalidate();
      }
    }, {
      key: "getBasePoint",
      value: function getBasePoint() {
        if (this.getIsVertical()) return new Drawing.Point(this.left.getAbsoluteLength(this.absoluteSize.width), this.top.getAbsoluteLength(this.absoluteSize.height) + this.scaleLength.getAbsoluteLength(this.absoluteSize.height));else return new Drawing.Point(this.left.getAbsoluteLength(this.absoluteSize.width), this.top.getAbsoluteLength(this.absoluteSize.height));
      }
    }, {
      key: "getIsVertical",
      value: function getIsVertical() {
        return this.orientation == Orientation.Vertical;
      }
    }, {
      key: "getAbsoluteWidth",
      value: function getAbsoluteWidth() {
        return Math.max(this.startWidth.getAbsoluteLength(this.getAbsoluteShortDim()), this.endWidth.getAbsoluteLength(this.getAbsoluteShortDim()));
      }
    }, {
      key: "getAbsoluteLength",
      value: function getAbsoluteLength() {
        return this.scaleLength.getAbsoluteLength(this.getAbsoluteLongDim());
      }
    }, {
      key: "getAbsoluteStartWidth",
      value: function getAbsoluteStartWidth() {
        return this.startWidth.getAbsoluteLength(this.getAbsoluteShortDim());
      }
    }, {
      key: "getAbsoluteEndWidth",
      value: function getAbsoluteEndWidth() {
        return this.endWidth.getAbsoluteLength(this.getAbsoluteShortDim());
      }
    }, {
      key: "getAbsoluteLeft",
      value: function getAbsoluteLeft() {
        var left = this.left.getAbsoluteLength(this.getAbsoluteSize().width);
        if (this.getIsVertical()) left -= Math.max(this.getAbsoluteStartWidth(), this.getAbsoluteEndWidth()) / 2;
        return left;
      }
    }, {
      key: "getAbsoluteTop",
      value: function getAbsoluteTop() {
        var top = this.top.getAbsoluteLength(this.getAbsoluteSize().height);
        if (!this.getIsVertical()) top -= Math.max(this.getAbsoluteStartWidth(), this.getAbsoluteEndWidth()) / 2;
        return top;
      }
    }, {
      key: "getAbsoluteShortDim",
      value: function getAbsoluteShortDim() {
        return this.getIsVertical() ? this.getAbsoluteSize().width : this.getAbsoluteSize().height;
      }
    }, {
      key: "getAbsoluteLongDim",
      value: function getAbsoluteLongDim() {
        return this.getIsVertical() ? this.getAbsoluteSize().height : this.getAbsoluteSize().width;
      }
    }, {
      key: "getAbsoluteSize",
      value: function getAbsoluteSize() {
        return this.absoluteSize;
      }
    }, {
      key: "renderSize",
      get: function get() {
        return this._renderSize || new Drawing.Size(0, 0);
      },
      set: function set(value) {
        this._renderSize = value;
        this.updateScaleGeometry();
      }
    }]);

    return LinearScale;
  }(BaseScale);

  /**
  * @class Represents a radial scale.
  */

  var OvalScale = /*#__PURE__*/function (_BaseScale) {
    _inherits(OvalScale, _BaseScale);

    var _super = _createSuper(OvalScale);

    /**
    * Creates an instance of OvalScale.
    * @constructor
    * @param {BaseGauge} parent The gauge control this scale belongs to.
    */
    function OvalScale(parent) {
      var _this;

      _classCallCheck(this, OvalScale);

      _this = _super.call(this, parent);
      _this.desiredSize = new Drawing.Size(0, 0);
      _this.scaleCenter = new Drawing.Point(0, 0);
      _this.scaleRadius = 0;
      _this.type = 'OvalScale';
      return _this;
    }

    _createClass(OvalScale, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(OvalScale.prototype), "fromJson", this).call(this, obj);

        this.scaleRelativeCenter = obj.scaleRelativeCenter;
        this.scaleRelativeRadius = obj.scaleRelativeRadius;
        this.startAngle = obj.startAngle;
        this.endAngle = obj.endAngle;
        this.updateScaleGeometry();
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(OvalScale.prototype), "toJson", this).call(this);

        json.typeName = 'MindFusion.Gauges.OvalScale';
        json.scaleRelativeCenter = this.scaleRelativeCenter;
        json.scaleRelativeRadius = this.scaleRelativeRadius;
        json.startAngle = this.startAngle;
        json.endAngle = this.endAngle;
        return json;
      }
    }, {
      key: "measureOverride",
      value: function measureOverride(constraint) {
        this.scaleHalfSize = Math.min(constraint.width, constraint.height) / 2;
        this.scaleRadius = Math.min(constraint.width, constraint.height) * this.scaleRelativeRadius;
        var previousScaleSize = this.scaleSize;
        var previousScaleCenter = this.scaleCenter;
        this.scaleSize = new Drawing.Size(constraint.width, constraint.height);
        this.scaleCenter = new Drawing.Point(constraint.width * this.scaleRelativeCenter.x, constraint.height * this.scaleRelativeCenter.y);
        if (previousScaleSize != this.scaleSize || previousScaleCenter != this.scaleCenter) this.updateScaleGeometry();
        this.desiredSize.width = this.desiredSize.height = Math.min(constraint.width, constraint.height);
        this.x = (constraint.width - this.desiredSize.width) / 2;
        this.y = (constraint.height - this.desiredSize.height) / 2;

        _get(_getPrototypeOf(OvalScale.prototype), "measureOverride", this).call(this, constraint);

        return this.desiredSize;
      }
    }, {
      key: "createScaleGeometry",
      value: function createScaleGeometry() {
        if (this.scaleRadius == 0) return null;
        var startWidth = this.getAbsoluteLength(this.startWidth);
        var endWidth = this.getAbsoluteLength(this.endWidth);
        var geometry = GeometryFactory.createRadialGeometry(this.scaleCenter.x, this.scaleCenter.y, this.scaleRadius - startWidth, this.scaleRadius, this.scaleRadius - endWidth, this.scaleRadius, this.startAngle, this.endAngle);
        geometry.fill = this.fill;
        geometry.stroke = this.stroke;
        geometry.strokeThickness = this.strokeThickness;
        return geometry;
      }
    }, {
      key: "measureTick",
      value: function measureTick(tick, constraint) {
        return new Drawing.Size(this.getAbsoluteLength(tick.settings.tickWidth), this.getAbsoluteLength(tick.settings.tickHeight));
      }
    }, {
      key: "arrangeTick",
      value: function arrangeTick(tick) {
        var size = tick.desiredSize;
        var settings = tick.settings;
        var angle = this.getAngleFromValue(tick.rawValue);
        var tickPoint = this.alignBasePoint(settings.tickOffset, settings.tickAlignment, angle, size);
        var transform = new Drawing.Matrix();
        transform.rotateAt(angle, this.scaleCenter.x, this.scaleCenter.y);
        transform.translate(tickPoint.x - size.width, tickPoint.y - size.height / 2);
        tick.transform = transform;
      }
    }, {
      key: "measurePointer",
      value: function measurePointer(pointer, constraint) {
        return new Drawing.Size(this.getAbsoluteLength(pointer.pointerWidth), this.getAbsoluteLength(pointer.pointerHeight));
      }
    }, {
      key: "arrangePointer",
      value: function arrangePointer(pointer) {
        var size = pointer.desiredSize;
        var value = this.convertValueBack(pointer.value);
        var offset = this.getAbsoluteLength(pointer.pointerOffset);
        var angle = this.getAngleFromValue(value);
        this.alignBasePoint(pointer.pointerOffset, pointer.alignment, value, size);
        var transform = new Drawing.Matrix();
        transform.translate(this.scaleCenter.x - size.height / 2 - offset, this.scaleCenter.y - size.height / 2);
        transform.rotateAt(angle, size.height / 2 + offset, size.height / 2);
        pointer.transform = transform;
      }
    }, {
      key: "alignBasePoint",
      value: function alignBasePoint(offset, alignment, value, size) {
        var point = this.getBasePoint();
        point.x -= this.getAbsoluteLength(offset);
        var innerOutlineOffset = this.getOutlineOffset(value);

        switch (alignment) {
          case Alignment.InnerInside:
            point.x -= innerOutlineOffset;
            break;

          case Alignment.InnerCenter:
            point.x -= innerOutlineOffset - size.width / 2;
            break;

          case Alignment.InnerOutside:
            point.x -= innerOutlineOffset - size.width;
            break;

          case Alignment.CenterInside:
            point.x -= innerOutlineOffset / 2;
            break;

          case Alignment.TrueCenter:
            point.x -= innerOutlineOffset / 2 - size.width / 2;
            break;

          case Alignment.CenterOutside:
            point.x -= innerOutlineOffset / 2 - size.width;
            break;

          case Alignment.OuterInside:
            break;

          case Alignment.OuterCenter:
            point.x += size.width / 2;
            break;

          case Alignment.OuterOutside:
            point.x += size.width;
            break;
        }

        return point;
      }
    }, {
      key: "getOutlineOffset",
      value: function getOutlineOffset(value) {
        var startWidth = this.getAbsoluteLength(this.startWidth);
        var endWidth = this.getAbsoluteLength(this.endWidth);
        if (this.startAngle == this.endAngle) return startWidth;
        var percent = (value - this.startAngle) / (this.endAngle - this.startAngle);
        return startWidth + (endWidth - startWidth) * percent;
      }
    }, {
      key: "arrangeLabel",
      value: function arrangeLabel(label) {
        var settings = label.settings;
        var value = label.rawValue;
        var angle = this.getAngleFromValue(value);
        var size = new Drawing.Size(label.width, label.height);
        var labelPoint = this.alignBasePoint(settings.labelOffset, settings.labelAlignment, angle, size);
        var rotationAngle = 0;
        var normalizedAngle = (angle + 360) % 360;

        switch (settings.labelRotation) {
          case LabelRotation.None:
            rotationAngle = -normalizedAngle;
            break;

          case LabelRotation.BaselineToCenter:
            rotationAngle = 90;
            break;

          case LabelRotation.BaselineAwayFromCenter:
            rotationAngle = -90;
            break;

          case LabelRotation.Auto:
            if (normalizedAngle >= 0 && normalizedAngle <= 180) rotationAngle = -90;else rotationAngle = 90;
            break;

          case LabelRotation.Sideways:
            if (normalizedAngle >= 0 && normalizedAngle <= 90 || normalizedAngle >= 270 && normalizedAngle <= 360) rotationAngle = 0;else rotationAngle = 180;
            break;
        }

        var transform = new Drawing.Matrix();
        transform.rotateAt(angle, this.scaleCenter.x, this.scaleCenter.y);
        transform.translate(labelPoint.x - label.width, labelPoint.y - label.height / 2);
        transform.rotateAt(rotationAngle, label.width / 2, label.height / 2);
        label.transform = transform;
      }
    }, {
      key: "calculateAbsoluteLength",
      value: function calculateAbsoluteLength(length) {
        return length.getAbsoluteLength(this.scaleHalfSize);
      }
      /**
      * BaseScale.getValueFromPoint override.
      * @param {Point} point The point to test.
      * @returns {Number} The value from the scale, corresponding to the point, possibly MinValue or
      * MaxValue if the specified point cannot be associated with a value.
      */

    }, {
      key: "getValueFromPoint",
      value: function getValueFromPoint(point) {
        return this.getValueFromAngle(this.getAngleFromPoint(point));
      }
    }, {
      key: "getValueFromAngle",
      value: function getValueFromAngle(angle) {
        var relativeAngle = (angle + 360) % 360; // When the specified angle is outside of the interval [StartAngle..EndAngle]
        // these two values will hold the distance of the specified angle from the
        // StartAngle and EndAngle respectively

        var startDeficiency = 0;
        var endDeficiency = 0; // TODO: Apply this pattern everywhere StartAngle and EndAngle are accessed

        var startAngle = Math.min(this.startAngle, this.endAngle);
        var endAngle = Math.max(this.startAngle, this.endAngle);
        var sweep = endAngle - startAngle;

        while (relativeAngle < startAngle) {
          relativeAngle += 360;
        }

        while (relativeAngle > endAngle) {
          endDeficiency = relativeAngle - endAngle;
          relativeAngle -= 360;
        }

        while (relativeAngle < startAngle) {
          startDeficiency = startAngle - relativeAngle;
          relativeAngle += 360;
        }

        if (relativeAngle < startAngle || endAngle < relativeAngle) {
          if (startDeficiency < endDeficiency) return this.minValue;else return this.maxValue;
        }

        if (sweep == 0) return this.minValue;
        if (Drawing.DrawingUtils.equalEpsilon(this.maxValue, this.minValue)) return this.minValue;
        var value = (relativeAngle - startAngle) / sweep * (this.maxValue - this.minValue) + this.minValue;
        if (this.startAngle > this.endAngle) value = this.maxValue - value + this.minValue;
        return value;
      }
    }, {
      key: "getAngleFromValue",
      value: function getAngleFromValue(value) {
        var startAngle = this.startAngle;
        var sweep = this.endAngle - startAngle;
        if (value < this.minValue) value = this.minValue;
        if (value > this.maxValue) value = this.maxValue;
        if (sweep == 0) return startAngle;
        if (Drawing.DrawingUtils.equalEpsilon(this.maxValue, this.minValue)) return startAngle;
        var angle = startAngle + (value - this.minValue) / (this.maxValue - this.minValue) * sweep;
        if (isNaN(angle) || !isFinite(angle)) return startAngle;
        return angle;
      }
    }, {
      key: "getAngleFromPoint",
      value: function getAngleFromPoint(point) {
        if (Drawing.DrawingUtils.equalEpsilon(point.x, this.scaleCenter.x)) return point.y > this.scaleCenter.y ? 90 : -90;
        var atan = Math.atan((point.y - this.scaleCenter.y) / (point.x - this.scaleCenter.x));

        if (point.x >= this.scaleCenter.x) {
          if (point.y >= this.scaleCenter.y) ; else {
            atan = 2 * Math.PI + atan; // Q2
          }
        } else {
          if (point.y >= this.scaleCenter.y) {
            atan = Math.PI + atan; // Q3
          } else {
            atan = Math.PI + atan; // Q4
          }
        }

        return atan * 180 / Math.PI;
      }
    }, {
      key: "measureRange",
      value: function measureRange(range, constraint) {
        return this.scaleSize;
      }
    }, {
      key: "createRangeGeometry",
      value: function createRangeGeometry(range) {
        var zeroSize = new Drawing.Size(0, 0);
        var min = this.convertValueBack(range.minValue);
        var max = this.convertValueBack(range.maxValue);
        var startAngle = this.getAngleFromValue(min);
        var endAngle = this.getAngleFromValue(max);
        var startWidth = 0;
        var endWidth = 0;

        if (range.autoSize) {
          startWidth = this.getInnerOutlineOffset(startAngle);
          endWidth = this.getInnerOutlineOffset(endAngle);
        } else {
          startWidth = this.getAbsoluteLength(range.startWidth);
          endWidth = this.getAbsoluteLength(range.endWidth);
        }

        var startInnerRadius = 100;
        var startOuterRadius = startInnerRadius + startWidth;
        var endInnerRadius = 100;
        var endOuterRadius = endInnerRadius + endWidth;

        switch (range.alignment) {
          case Alignment.InnerInside:
            {
              startOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize));
              startInnerRadius = startOuterRadius - startWidth;
              endOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize));
              endInnerRadius = endOuterRadius - endWidth;
            }
            break;

          case Alignment.TrueCenter:
            {
              startOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize)) + startWidth / 2;
              startInnerRadius = startOuterRadius - startWidth;
              endOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize)) + endWidth / 2;
              endInnerRadius = endOuterRadius - endWidth;
            }
            break;

          case Alignment.CenterInside:
            {
              startOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize));
              startInnerRadius = startOuterRadius - startWidth;
              endOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize));
              endInnerRadius = endOuterRadius - endWidth;
            }
            break;

          case Alignment.CenterOutside:
            {
              startOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize)) + startWidth;
              startInnerRadius = startOuterRadius - startWidth;
              endOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize)) + endWidth;
              endInnerRadius = endOuterRadius - endWidth;
            }
            break;

          case Alignment.InnerCenter:
            {
              startInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize)) - startWidth / 2;
              startOuterRadius = startInnerRadius + startWidth;
              endInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize)) - endWidth / 2;
              endOuterRadius = endInnerRadius + endWidth;
            }
            break;

          case Alignment.InnerOutside:
            {
              startInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize));
              startOuterRadius = startInnerRadius + startWidth;
              endInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize));
              endOuterRadius = endInnerRadius + endWidth;
            }
            break;

          case Alignment.OuterCenter:
            {
              startInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize)) - startWidth / 2;
              startOuterRadius = startInnerRadius + startWidth;
              endInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize)) - endWidth / 2;
              endOuterRadius = endInnerRadius + endWidth;
            }
            break;

          case Alignment.OuterInside:
            {
              startOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize));
              startInnerRadius = startOuterRadius - startWidth;
              endOuterRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize));
              endInnerRadius = endOuterRadius - endWidth;
            }
            break;

          case Alignment.OuterOutside:
            {
              startInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, startAngle, zeroSize));
              startOuterRadius = startInnerRadius + startWidth;
              endInnerRadius = this.distanceFromCenter(this.alignBasePoint(range.offset, range.alignment, endAngle, zeroSize));
              endOuterRadius = endInnerRadius + endWidth;
            }
            break;
        }

        var p1 = new PathFigure('A, 85.0000000000001, 85.00000000000006, 78.625, 2.094395102393196, 2.172934918732941, false, A, 84.99999999999997, 84.99999999999999, 78.625, 2.1729349187329396, 2.2514747350726845, false, A, 84.99999999999999, 84.99999999999997, 78.625, 2.251474735072685, 2.33001455141243, false, A, 85.00000000000004, 85.00000000000003, 78.625, 2.3300145514124315, 2.4085543677521764, false, A, 84.99999999999991, 84.99999999999989, 78.625, 2.4085543677521732, 2.4870941840919176, false, A, 84.99999999999997, 84.99999999999996, 78.625, 2.487094184091919, 2.5656340004316633, false, A, 84.99999999999997, 84.99999999999997, 78.625, 2.565634000431664, 2.6441738167714086, false, A, 85, 85, 78.625, 2.644173816771409, 2.7227136331111543, false, A, 85.00000000000006, 85.00000000000011, 78.625, 2.7227136331111557, 2.801253449450901, false, A, 84.99999999999999, 84.99999999999994, 78.625, 2.8012534494508983, 2.8797932657906427, false, M, 9.054081908022013, 105.34964742118572, L, 4.948897146293476, 106.44962836287144, A, 84.99999999999997, 84.99999999999994, 82.875, 2.8797932657906427, 2.8012534494508983, true, A, 85.00000000000003, 85.00000000000007, 82.875, 2.8012534494508996, 2.7227136331111548, true, A, 84.99999999999997, 84.99999999999996, 82.875, 2.7227136331111534, 2.6441738167714086, true, A, 85.00000000000003, 85.00000000000006, 82.875, 2.6441738167714104, 2.5656340004316656, true, A, 85.00000000000003, 85.00000000000007, 82.875, 2.5656340004316656, 2.4870941840919207, true, A, 84.99999999999994, 84.99999999999996, 82.875, 2.4870941840919185, 2.408554367752174, true, A, 84.99999999999994, 84.99999999999994, 82.875, 2.408554367752174, 2.3300145514124293, true, A, 85.00000000000006, 85.00000000000006, 82.875, 2.3300145514124315, 2.2514747350726863, true, A, 85.00000000000017, 85.00000000000014, 82.875, 2.2514747350726876, 2.1729349187329428, true, A, 84.99999999999977, 84.99999999999987, 82.875, 2.172934918732937, 2.094395102393192, true');
        p1.createPath();
        var p = GeometryFactory.createRadialGeometry(this.scaleCenter.x, this.scaleCenter.y, startInnerRadius, startOuterRadius, endInnerRadius, endOuterRadius, startAngle, endAngle, range.capStart, range.capEnd, range.strokeInside, range.strokeOutside);
        return p;
      }
    }, {
      key: "distanceFromCenter",
      value: function distanceFromCenter(point) {
        return Math.sqrt(Math.pow(point.x - this.scaleCenter.x, 2) + Math.pow(point.y - this.scaleCenter.y, 2));
      } // Properties

      /**
      * Gets or sets the center of the scale relative to the scale bounds.
      * @type {Point} 
      * @summary The center of the scale relative to the scale bounds.
      * @remarks A value of (0.5, 0.5) indicates the center of the bounds, a value of (0, 0) indicates the top-left corner.
      */

    }, {
      key: "scaleRelativeCenter",
      get: function get() {
        if (this._scaleRelativeCenter) return this._scaleRelativeCenter;
        if (this.parent && this.parent.scaleRelativeCenter) return this.parent.scaleRelativeCenter;
        return new Drawing.Point(0.5, 0.5);
      },
      set: function set(value) {
        this._scaleRelativeCenter = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets the radius of the scale relative to the scale bounds.
      * @type {Number} 
      * @summary The radius of the scale relative to the scale bounds.
      * @remarks A value of 0.5 indicates that the radius is half the size of the scale.
      */

    }, {
      key: "scaleRelativeRadius",
      get: function get() {
        if (this._scaleRelativeRadius) return this._scaleRelativeRadius;
        if (this.parent && this.parent.scaleRelativeRadius) return this.parent.scaleRelativeRadius;
        return 0.5;
      },
      set: function set(value) {
        this._scaleRelativeRadius = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets the start angle of the scale.
      * @type {Number} 
      * @summary The start angle of the scale.
      */

    }, {
      key: "startAngle",
      get: function get() {
        if (this._startAngle != null) return this._startAngle;
        if (this.parent && this.parent.startAngle != undefined) return this.parent.startAngle;
        return 120;
      },
      set: function set(value) {
        this._startAngle = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
      /**
      * Gets or sets the end angle of the scale.
      * @type {Number}
      * @summary The end angle of the scale.
      */

    }, {
      key: "endAngle",
      get: function get() {
        if (this._endAngle != null) return this._endAngle;
        if (this.parent && this.parent.endAngle != undefined) return this.parent.endAngle;
        return 420;
      },
      set: function set(value) {
        this._endAngle = value;
        this.updateScaleGeometry();
        this.invalidate();
      }
    }, {
      key: "getBasePoint",
      value: function getBasePoint() {
        return new Drawing.Point(this.scaleCenter.x + this.scaleRadius, this.scaleCenter.y);
      }
    }, {
      key: "getAbsoluteLength",
      value: function getAbsoluteLength(length) {
        return length.getAbsoluteLength(this.scaleRadius);
      }
    }]);

    return OvalScale;
  }(BaseScale);

  /**
  * @class Represents an ellipse visual.	
  */

  var ArcArea = /*#__PURE__*/function (_PathFigure) {
    _inherits(ArcArea, _PathFigure);

    var _super = _createSuper(ArcArea);

    /**
    * Creates an instance of ArcArea class.
    * @constructor
    */
    function ArcArea() {
      var _this;

      _classCallCheck(this, ArcArea);

      _this = _super.call(this);
      var as1 = new ArcSegment();
      as1.isLargeArc = true;
      as1.isCounterclockwise = false;
      var as2 = new ArcSegment();
      as2.isLargeArc = false;
      as2.isCounterclockwise = true;

      _this.segments.push(as1);

      _this.segments.push(as2);

      _this.isClosed = true;
      return _this;
    }

    _createClass(ArcArea, [{
      key: "arrangeOverride",
      value: function arrangeOverride() {
        this.createGeometry(this.relativeCoordinates ? new Drawing.Size(1, 1) : this.desiredSize);

        _get(_getPrototypeOf(ArcArea.prototype), "arrangeOverride", this).call(this);
      }
    }, {
      key: "createGeometry",
      value: function createGeometry(size) {
        var margin = this.margin;
        if (size.width < margin.left + margin.right || size.height < margin.top + margin.bottom) return;
        var point = this.arcPoint(margin.left, margin.top, size.width - (margin.left + margin.right), size.height - (margin.top + margin.bottom), this.startAngle);
        var pointTo = this.arcPoint(margin.left, margin.top, size.width - (margin.left + margin.right), size.height - (margin.top + margin.bottom), this.endAngle);
        this.startPoint = point;
        this.segments[0].point = pointTo;
        this.segments[0].size = new Drawing.Size(size.width - (margin.left + margin.right), size.height - (margin.top + margin.bottom));
        this.segments[1].point = point;
        this.segments[1].size = new Drawing.Size((size.width - (margin.left + margin.right)) * 2, (size.height - (margin.top + margin.bottom)) * 2);
      }
    }, {
      key: "arcPoint",
      value: function arcPoint(ex, ey, ewidth, eheight, angle) {
        var rads = Drawing.DrawingUtils.radians(angle);
        var cos = Math.cos(rads);
        var rx = ewidth / 2;
        var ry = eheight / 2;
        var x;
        var y;

        if (cos == 0) {
          x = 0;
          y = ry * Math.sin(rads);
        } else {
          var sin = Math.sin(rads);
          var r1 = 1 / Math.sqrt(Math.pow(cos / rx, 2) + Math.pow(sin / ry, 2));
          x = r1 * cos;
          y = r1 * sin;
        }

        var result = new Drawing.Point();
        result.x = ex + rx + x;
        result.y = ey + ry + y;
        return result;
      } // Properties

      /**
      * Gets or sets the start angle of the arc.
      * @type {Number}
      * @summary The start angle of the arc.
      */

    }, {
      key: "startAngle",
      get: function get() {
        return this._startAngle;
      },
      set: function set(value) {
        this._startAngle = value;
      }
      /**
      * Gets or sets  the end angle of the arc.
      * @type {Number}
      * @summary The end angle of the arc.
      */

    }, {
      key: "endAngle",
      get: function get() {
        return this._endAngle;
      },
      set: function set(value) {
        this._endAngle = value;
      }
    }]);

    return ArcArea;
  }(PathFigure);

  /**
  * @namespace MindFusion.Gauges
  */

  /**
  * @class Provides mouse information when processing mouse events in the visual element hierarchy.
  */
  var MouseInfo = /*#__PURE__*/function () {
    /**
    * Creates an instance of MouseInfo class.
    * @constructor
    */
    function MouseInfo() {
      _classCallCheck(this, MouseInfo);
    }
    /**
    * Gets the action that was performed.
    * @type {MouseAction} 
    * @summary The action that was performed.
    */


    _createClass(MouseInfo, [{
      key: "action",
      get: function get() {
        return this._action;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._action = value;
      }
      /**
      * Gets the mouse location.
      * @type {Point} 
      * @summary The mouse location.
      */

    }, {
      key: "point",
      get: function get() {
        return this._point;
      }
      /**
      * @private
      */
      ,
      set: function set(value) {
        this._point = value;
      }
    }]);

    return MouseInfo;
  }();

  /**
  * @namespace MindFusion.Gauges
  */
  /**
   * @class Represents a gauge's theme defining all appearance attributes of its elements.
   * @property {Drawing.Brush} gaugeBackground Gets or sets a Brush used to draw gauge backgrounds.
   * @property {Drawing.Brush} gaugeStroke Gets or sets a Brush used to stroke gauge borders.
   * @property {Number} gaugeStrokeThickness Gets or sets the thickness of gauge borders.
   * @property {Drawing.Brush} gaugeScaleBackground Gets or sets a Brush used to draw gauge scale backgrounds.
   * @property {Drawing.Brush} gaugeScaleStroke Gets or sets a Brush used to stroke gauge scale borders.
   * @property {Number} gaugeScaleStrokeThickness Gets or sets the thickness of gauge scale borders.
   * @property {Drawing.Brush} gaugePointerBackground Gets or sets a Brush used to draw gauge pointer backgrounds.
   * @property {Drawing.Brush} gaugePointerStroke Gets or sets a Brush used to stroke gauge pointer borders.
   * @property {Number} gaugePointerStrokeThickness Gets or sets the thickness of gauge pointer borders.
   * @property {Drawing.Brush} gaugeTickBackground Gets or sets a Brush used to draw gauge tick backgrounds.
   * @property {Drawing.Brush} gaugeTickStroke Gets or sets a Brush used to stroke gauge tick borders.
   * @property {Number} gaugeTickStrokeThickness Gets or sets the thickness of gauge tick borders.
   * @property {String} gaugeFontName Gets or sets the name of font used to draw text in gauges.
   * @property {Drawing.FontStyle} gaugeFontStyle Gets or sets the style of font used to draw text in gauges.
   * @property {Number} gaugeFontSize Gets or sets the size of font used to draw text in gauges.
   */
  var Theme = /** @class */ (function () {
      /**
       * Initializes a new instance of the Theme class.
       */
      function Theme() {
          this.suppressEvent = false;
          this.m_propertyChanged = new controls.EventDispatcher();
          this.fileVersion = 1;
          this.initDefaults();
          controls.ControlUtils.registerClass(this, "Theme");
      }
      Theme.prototype.initDefaults = function () {
          this.m_gaugeBackground = new Drawing__namespace.Brush(Theme.generalThemeColor1);
          this.m_gaugeStroke = new Drawing__namespace.Brush(Theme.defaultGaugeStrokeColor);
          this.m_gaugeStrokeThickness = 2;
          this.m_gaugeScaleBackground = new Drawing__namespace.Brush(Theme.defaultBackColor);
          this.m_gaugeScaleStroke = new Drawing__namespace.Brush(Theme.defaultGaugeElementColor);
          this.m_gaugeScaleStrokeThickness = 1;
          this.m_gaugePointerBackground = new Drawing__namespace.Brush(Theme.generalThemeColor2);
          this.m_gaugePointerStroke = new Drawing__namespace.Brush(Theme.generalThemeColor3);
          this.m_gaugePointerStrokeThickness = 2;
          this.m_gaugeTickBackground = new Drawing__namespace.Brush(Theme.generalThemeColor4);
          this.m_gaugeTickStroke = new Drawing__namespace.Brush(Theme.defaultGaugeElementColor);
          this.m_gaugeTickStrokeThickness = 1;
          this.m_gaugeFontName = "Verdana";
          this.m_gaugeFontStyle = Drawing__namespace.FontStyle.Regular;
      };
      Theme.prototype.resolveCssStyle = function (element, prefix) {
          var _this = this;
          if (typeof window === 'undefined' || !element)
              return;
          var computed = window.getComputedStyle(element);
          var getVar = function (name) {
              var val = computed.getPropertyValue("--" + prefix + name);
              return val ? val.trim() : null;
          };
          var props = [
              { name: "gaugeBackground", type: "brush" },
              { name: "gaugeStroke", type: "brush" },
              { name: "gaugeStrokeThickness", type: "number" },
              { name: "gaugeScaleBackground", type: "brush" },
              { name: "gaugeScaleStroke", type: "brush" },
              { name: "gaugeScaleStrokeThickness", type: "number" },
              { name: "gaugePointerBackground", type: "brush" },
              { name: "gaugePointerStroke", type: "brush" },
              { name: "gaugePointerStrokeThickness", type: "number" },
              { name: "gaugeTickBackground", type: "brush" },
              { name: "gaugeTickStroke", type: "brush" },
              { name: "gaugeTickStrokeThickness", type: "number" },
              { name: "gaugeFontName", type: "string" },
              { name: "gaugeFontStyle", type: "fontStyle" },
              { name: "gaugeFontSize", type: "number" }
          ];
          var targetUnit = Drawing__namespace.GraphicsUnit.Pixel;
          props.forEach(function (p) {
              var val = getVar(Theme.toKebabCase(p.name));
              if (val) {
                  switch (p.type) {
                      case "string":
                          _this[p.name] = val;
                          break;
                      case "number":
                          _this[p.name] = Theme._parseUnit(val, targetUnit);
                          break;
                      case "brush":
                          _this[p.name] = new Drawing__namespace.Brush(val);
                          break;
                      case "color":
                          _this[p.name] = new Drawing__namespace.Color(val);
                          break;
                      case "fontStyle":
                          var fs = Drawing__namespace.FontStyle.Regular;
                          var lval = val.toLowerCase();
                          if (lval.includes("bold"))
                              fs |= Drawing__namespace.FontStyle.Bold;
                          if (lval.includes("italic"))
                              fs |= Drawing__namespace.FontStyle.Italic;
                          if (lval.includes("underline"))
                              fs |= Drawing__namespace.FontStyle.Underline;
                          _this[p.name] = fs;
                          break;
                      case "dashStyle":
                          if (Drawing__namespace.DashStyle[val] !== undefined)
                              _this[p.name] = Drawing__namespace.DashStyle[val];
                          else
                              _this[p.name] = parseInt(val);
                          break;
                  }
              }
          });
      };
      Theme._parseUnit = function (value, targetUnit) {
          if (value === undefined || value === null || value === "")
              return 0;
          var match = value.toString().match(/^([\d.-]+)([a-z]*)$/);
          if (!match) {
              var parsed = parseFloat(value);
              return isNaN(parsed) ? 0 : parsed;
          }
          var amount = parseFloat(match[1]);
          var unit = match[2];
          var sourceUnit = Drawing__namespace.GraphicsUnit.Pixel;
          switch (unit) {
              case "px":
                  sourceUnit = Drawing__namespace.GraphicsUnit.Pixel;
                  break;
              case "pt":
                  sourceUnit = Drawing__namespace.GraphicsUnit.Point;
                  break;
              case "mm":
                  sourceUnit = Drawing__namespace.GraphicsUnit.Millimeter;
                  break;
              case "cm":
                  sourceUnit = Drawing__namespace.GraphicsUnit.Centimeter;
                  break;
              case "in":
                  sourceUnit = Drawing__namespace.GraphicsUnit.Inch;
                  break;
              default: return amount;
          }
          return Drawing__namespace.GraphicsUnit.convert(amount, sourceUnit, targetUnit);
      };
      Theme.toKebabCase = function (str) {
          return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
      };
      Theme.prototype.onPropertyChanged = function (propertyName) {
          if (!this.suppressEvent)
              this.m_propertyChanged.raiseEvent(this, new Common__namespace.PropertyChangedEventArgs(propertyName));
      };
      Object.defineProperty(Theme.prototype, "propertyChanged", {
          /**
           * Occurs when a property value changes.
           * @event Theme.propertyChanged
           * @type {EventDispatcher}
           * @property {Theme} sender
           * @property {PropertyChangedEventArgs} args
           */
          get: function () { return this.m_propertyChanged; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeBackground", {
          /**
           * Gets or sets a Brush used to draw gauge backgrounds.
           */
          get: function () { return this.m_gaugeBackground; },
          /**
           * Gets or sets a Brush used to draw gauge backgrounds.
           */
          set: function (value) {
              this.m_gaugeBackground = value;
              this.onPropertyChanged("GaugeBackground");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeStroke", {
          /**
           * Gets or sets a Brush used to stroke gauge borders.
           */
          get: function () { return this.m_gaugeStroke; },
          /**
           * Gets or sets a Brush used to stroke gauge borders.
           */
          set: function (value) {
              this.m_gaugeStroke = value;
              this.onPropertyChanged("GaugeStroke");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeStrokeThickness", {
          /**
           * Gets or sets the thickness of gauge borders.
           */
          get: function () { return this.m_gaugeStrokeThickness; },
          /**
           * Gets or sets the thickness of gauge borders.
           */
          set: function (value) {
              this.m_gaugeStrokeThickness = value;
              this.onPropertyChanged("GaugeStrokeThickness");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeScaleBackground", {
          /**
           * Gets or sets a Brush used to draw the background of gauge scales.
           */
          get: function () { return this.m_gaugeScaleBackground; },
          /**
           * Gets or sets a Brush used to draw the background of gauge scales.
           */
          set: function (value) {
              this.m_gaugeScaleBackground = value;
              this.onPropertyChanged("GaugeScaleBackground");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeScaleStroke", {
          /**
           * Gets or sets a Brush used to stroke gauge scales.
           */
          get: function () { return this.m_gaugeScaleStroke; },
          /**
           * Gets or sets a Brush used to stroke gauge scales.
           */
          set: function (value) {
              this.m_gaugeScaleStroke = value;
              this.onPropertyChanged("GaugeScaleStroke");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeScaleStrokeThickness", {
          /**
           * Gets or sets the thickness of gauge scale strokes.
           */
          get: function () { return this.m_gaugeScaleStrokeThickness; },
          /**
           * Gets or sets the thickness of gauge scale strokes.
           */
          set: function (value) {
              this.m_gaugeScaleStrokeThickness = value;
              this.onPropertyChanged("GaugeScaleStrokeThickness");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugePointerBackground", {
          /**
           * Gets or sets a Brush used to draw gauge pointer backgrounds.
           */
          get: function () { return this.m_gaugePointerBackground; },
          /**
           * Gets or sets a Brush used to draw gauge pointer backgrounds.
           */
          set: function (value) {
              this.m_gaugePointerBackground = value;
              this.onPropertyChanged("GaugePointerBackground");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugePointerStroke", {
          /**
           * Gets or sets a Brush used to stroke gauge pointers.
           */
          get: function () { return this.m_gaugePointerStroke; },
          /**
           * Gets or sets a Brush used to stroke gauge pointers.
           */
          set: function (value) {
              this.m_gaugePointerStroke = value;
              this.onPropertyChanged("GaugePointerStroke");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugePointerStrokeThickness", {
          /**
           * Gets or sets the thickness of gauge pointer strokes.
           */
          get: function () { return this.m_gaugePointerStrokeThickness; },
          /**
           * Gets or sets the thickness of gauge pointer strokes.
           */
          set: function (value) {
              this.m_gaugePointerStrokeThickness = value;
              this.onPropertyChanged("GaugePointerStrokeThickness");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeTickBackground", {
          /**
           * Gets or sets a Brush used to draw gauge tick backgrounds.
           */
          get: function () { return this.m_gaugeTickBackground; },
          /**
           * Gets or sets a Brush used to draw gauge tick backgrounds.
           */
          set: function (value) {
              this.m_gaugeTickBackground = value;
              this.onPropertyChanged("GaugeTickBackground");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeTickStroke", {
          /**
           * Gets or sets a Brush used to stroke gauge ticks.
           */
          get: function () { return this.m_gaugeTickStroke; },
          /**
           * Gets or sets a Brush used to stroke gauge ticks.
           */
          set: function (value) {
              this.m_gaugeTickStroke = value;
              this.onPropertyChanged("GaugeTickStroke");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeTickStrokeThickness", {
          /**
           * Gets or sets the thickness of gauge tick strokes.
           */
          get: function () { return this.m_gaugeTickStrokeThickness; },
          /**
           * Gets or sets the thickness of gauge tick strokes.
           */
          set: function (value) {
              this.m_gaugeTickStrokeThickness = value;
              this.onPropertyChanged("GaugeTickStrokeThickness");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeFontName", {
          /**
           * Gets or sets the name of font used to draw text in gauges.
           */
          get: function () { return this.m_gaugeFontName; },
          /**
           * Gets or sets the name of font used to draw text in gauges.
           */
          set: function (value) {
              this.m_gaugeFontName = value;
              this.onPropertyChanged("GaugeFontName");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeFontStyle", {
          /**
           * Gets or sets the style of font used to draw text in gauges.
           */
          get: function () { return this.m_gaugeFontStyle; },
          /**
           * Gets or sets the style of font used to draw text in gauges.
           */
          set: function (value) {
              this.m_gaugeFontStyle = value;
              this.onPropertyChanged("GaugeFontStyle");
          },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Theme.prototype, "gaugeFontSize", {
          /**
           * Gets or sets the size of font used to draw text in gauges.
           */
          get: function () { return this.m_gaugeFontSize; },
          /**
           * Gets or sets the size of font used to draw text in gauges.
           */
          set: function (value) {
              this.m_gaugeFontSize = value;
              this.onPropertyChanged("GaugeFontSize");
          },
          enumerable: false,
          configurable: true
      });
      Theme.prototype.fromJson = function (obj) {
          if (obj.gaugeBackground)
              this.gaugeBackground = Drawing__namespace.Brush.fromObject(obj.gaugeBackground);
          this.gaugeFontName = obj.gaugeFontName;
          this.gaugeFontSize = obj.gaugeFontSize;
          this.gaugeFontStyle = obj.gaugeFontStyle;
          if (obj.gaugePointerBackground)
              this.gaugePointerBackground = Drawing__namespace.Brush.fromObject(obj.gaugePointerBackground);
          if (obj.gaugePointerStroke)
              this.gaugePointerStroke = Drawing__namespace.Brush.fromObject(obj.gaugePointerStroke);
          this.gaugePointerStrokeThickness = obj.gaugePointerStrokeThickness;
          if (obj.gaugeScaleBackground)
              this.gaugeScaleBackground = Drawing__namespace.Brush.fromObject(obj.gaugeScaleBackground);
          if (obj.gaugeScaleStroke)
              this.gaugeScaleStroke = Drawing__namespace.Brush.fromObject(obj.gaugeScaleStroke);
          this.gaugeScaleStrokeThickness = obj.gaugeScaleStrokeThickness;
          if (obj.gaugeStroke)
              this.gaugeStroke = Drawing__namespace.Brush.fromObject(obj.gaugeStroke);
          this.gaugeStrokeThickness = obj.gaugeStrokeThickness;
          if (obj.gaugeTickBackground)
              this.gaugeTickBackground = Drawing__namespace.Brush.fromObject(obj.gaugeTickBackground);
          if (obj.gaugeTickStroke)
              this.gaugeTickStroke = Drawing__namespace.Brush.fromObject(obj.gaugeTickStroke);
          this.gaugeTickStrokeThickness = obj.gaugeTickStrokeThickness;
      };
      Theme.prototype.toJson = function () {
          var json = {
              __type: "MindFusion.Gauges.Theme",
              gaugeBackground: this.gaugeBackground.toObject(),
              gaugeFontName: this.gaugeFontName,
              gaugeFontSize: this.gaugeFontSize,
              gaugeFontStyle: this.gaugeFontStyle,
              gaugePointerBackground: this.gaugePointerBackground.toObject(),
              gaugePointerStroke: this.gaugePointerStroke.toObject(),
              gaugePointerStrokeThickness: this.gaugePointerStrokeThickness,
              gaugeScaleBackground: this.gaugeScaleBackground.toObject(),
              gaugeScaleStroke: this.gaugeScaleStroke.toObject(),
              gaugeScaleStrokeThickness: this.gaugeScaleStrokeThickness,
              gaugeStroke: this.gaugeStroke.toObject(),
              gaugeStrokeThickness: this.gaugeStrokeThickness,
              gaugeTickBackground: this.gaugeTickBackground.toObject(),
              gaugeTickStroke: this.gaugeTickStroke.toObject(),
              gaugeTickStrokeThickness: this.gaugeTickStrokeThickness
          };
          return json;
      };
      Theme.defaultBackColor = new Drawing__namespace.Color("#F5F5F5");
      Theme.defaultGaugeStrokeColor = new Drawing__namespace.Color("#003466");
      Theme.defaultGaugeElementColor = new Drawing__namespace.Color("#696969");
      Theme.generalThemeColor1 = new Drawing__namespace.Color("#C0C0C0");
      Theme.generalThemeColor2 = new Drawing__namespace.Color("#9CAAC6");
      Theme.generalThemeColor3 = new Drawing__namespace.Color("#CE0000");
      Theme.generalThemeColor4 = new Drawing__namespace.Color("#5A79A5");
      return Theme;
  }());

  /**
  * @class Represents the base class of linear and oval gauges.
  */

  var BaseGauge = /*#__PURE__*/function (_Control) {
    _inherits(BaseGauge, _Control);

    var _super = _createSuper(BaseGauge);

    /**
    * Creates an instance of BaseGauge.
    * @constructor
    * @param {Object} element The Div DOM element this gauge is associated with.
    * @param {Boolean} [ignoreMouseEvents] Optional.
    * @param {Type} [componentType] The type of the component.
    * @class Represents the base class of linear and oval gauges.
    */
    function BaseGauge(element, ignoreMouseEvents, componentType) {
      var _this;

      _classCallCheck(this, BaseGauge);

      _this = _super.call(this, element, componentType || BaseGauge);
      _this.stopRepaint = false;
      _this.customDraw = true;
      /**
      * A list of scale objects.
      * @type {Array<BaseScale>} 
      */

      _this._scales = [];
      _this._size = new Drawing.Size(100, 100);

      _this.repaintDelegate = function () {
        return _this.repaint();
      };

      if (element) {
        var bounds = controls.DomUtils.getBounds(element);
        _this.bounds = new Drawing.Rect(bounds.x, bounds.y, bounds.width, bounds.height);
        _this.width = bounds.width;
        _this.height = bounds.height;
        controls.DomUtils.addCssClass(element, _this.cssClass);
      }

      _this.ignoreMouseEvents = ignoreMouseEvents;
      _this.theme = new Theme();

      _this.theme.resolveCssStyle(element, "mfg-");

      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(BaseGauge, [{
      key: "initialize",
      value: function initialize() {
        var _this2 = this;

        this.postDataField = document.getElementById(this.element.id + '_PostData');

        if (this.ignoreMouseEvents !== true) {
          controls.Control.addHandlers(this.element, {
            mousedown: function mousedown(e) {
              return _this2.onMouseDown(e);
            }
          });
          controls.Control.addHandlers(this.element, {
            mousemove: function mousemove(e) {
              return _this2.onMouseMove(e);
            }
          });
          controls.Control.addHandlers(this.element, {
            contextmenu: function contextmenu(e) {
              return _this2.onContextMenu(e);
            }
          });

          this.mouseUpDelegate = function (e) {
            return _this2.onMouseUp(e);
          };

          controls.Control.addHandlers(document, {
            mouseup: this.mouseUpDelegate
          });
        }

        this.onPrepaintBackgroundDelegate = function (sender, args) {
          return _this2.onPrepaintBackground(sender, args);
        };

        this.onPrepaintForegroundDelegate = function (sender, args) {
          return _this2.onPrepaintForeground(sender, args);
        };

        this.onPrepaintElementDelegate = function (sender, args) {
          return _this2.onPrepaintElement(sender, args);
        };

        this.onPaintBackgroundDelegate = function (sender, args) {
          return _this2.onPaintBackground(sender, args);
        };

        this.onPaintForegroundDelegate = function (sender, args) {
          return _this2.onPaintForeground(sender, args);
        };

        this.onPaintElementDelegate = function (sender, args) {
          return _this2.onPaintElement(sender, args);
        };

        this.scaleContainer = new VisualElementContainer();
        this.scaleContainer.relativeCoordinates = false;
        var canvas = this.element;
        if (typeof canvas.getContext !== "undefined") this.context = canvas.getContext("2d");

        _get(_getPrototypeOf(BaseGauge.prototype), "initialize", this).call(this);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "dispose",
      value: function dispose() {
        this.context = null;
        controls.Control.removeHandler(document, "mouseup", this.mouseUpDelegate);

        _get(_getPrototypeOf(BaseGauge.prototype), "dispose", this).call(this);
      }
      /**
      * Deserializes the gauge from a JSON string.
      * @param {String} json A string created by the toJson method.
      */

    }, {
      key: "fromJson",
      value: function fromJson(json) {
        if (json > '') {
          this.clear();
          var obj = controls.Control.fromJson(json);
          this.width = obj.width;
          this.height = obj.height;
          if (obj.backroundFrameDashStops !== undefined) Utils.tm = obj.backroundFrameDashStops;
          this.autoPostBack = obj.autoPostBack;

          if (obj.scales) {
            for (var i = 0, l = obj.scales.length; i < l; i++) {
              var type = mflayer.parseType(obj.scales[i].typeName);

              if (type) {
                var scale = new type(this);
                scale.fromJson(obj.scales[i]);
              }
            }
          }

          this.prepareScriptEvent(Events.controlLoaded, obj.controlLoadedScript);
          this.prepareScriptEvent(Events.prepaintBackground, obj.prepaintBackgroundScript);
          this.prepareScriptEvent(Events.paintBackground, obj.paintBackgroundScript);
          this.prepareScriptEvent(Events.prepaintForeground, obj.prepaintForegroundScript);
          this.prepareScriptEvent(Events.paintForeground, obj.paintForegroundScript);
          this.prepareScriptEvent(Events.prepaintScale, obj.prepaintScaleScript);
          this.prepareScriptEvent(Events.paintScale, obj.paintScaleScript);
          this.prepareScriptEvent(Events.prepaintPointer, obj.prepaintPointerScript);
          this.prepareScriptEvent(Events.paintPointer, obj.paintPointerScript);
          this.prepareScriptEvent(Events.prepaintTick, obj.prepaintTickScript);
          this.prepareScriptEvent(Events.paintTickS, obj.paintTickScript);
          this.repaint();
        }

        this.raiseEvent(Events.controlLoaded);
      }
      /**
      * Serializes the gauge into a JSON string.
      * @returns {String} A string containing the view's JSON representation.
      */

    }, {
      key: "toJson",
      value: function toJson() {
        var json = {
          width: this.width,
          height: this.height,
          autoPostBack: this.autoPostBack
        };
        var scales = [];

        for (var i = 0, l = this.scales.length; i < l; i++) {
          if (this.scales[i] != null) {
            scales.push(this.scales[i].toJson());
          }
        }

        json.scales = scales;
        return json;
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        this.background = new VisualElementContainer();
        this.background.name = 'background';
        controls.Control.addHandler(this.background, "prepaint", this.onPrepaintBackgroundDelegate);
        this.foreground = new VisualElementContainer();
        this.foreground.name = 'foreground';
        controls.Control.addHandler(this.foreground, "prepaint", this.onPrepaintForegroundDelegate);
        return this.scaleContainer;
      }
    }, {
      key: "repaint",
      value: function repaint() {
        if (!this.context) return;
        if (this.stopRepaint) return;
        this.context._mf_scale = 1;
        this.context._mf_strokeScale = 1;
        this.context.clearRect(0, 0, this.element.width, this.element.height);
        this.root = this.createVisuals();
        controls.Control.addHandler(this.root, "prepaint", this.onPrepaintElementDelegate);
        controls.Control.addHandler(this.root, "paint", this.onPaintElementDelegate);
        this.root.measure(this.size);
        this.root.arrange();
        this.root.renderSize = this.root.desiredSize;
        this.root.repaint(this.context);

        this._messenger.message(this);

        if (this.repaintId) {
          clearTimeout(this.repaintId);
          this.repaintId = null;
        }
      }
    }, {
      key: "invalidate",
      value: function invalidate() {
        if (this.stopRepaint) return;
        if (!this.repaintId) this.repaintId = setTimeout(this.repaintDelegate, 20);
      }
    }, {
      key: "clear",
      value: function clear() {
        this._scales = [];
        this.scaleContainer.children = [];
      }
      /**
      * Adds a scale to the gauge.
      * @param {BaseScale} scale The scale to add.
      */

    }, {
      key: "addScale",
      value: function addScale(scale) {
        this.scales.push(scale);
        this.scaleContainer.children.push(scale);
        controls.Control.addHandler(scale, "prepaint", this.onPrepaintElementDelegate);
        controls.Control.addHandler(scale, "paint", this.onPaintElementDelegate);
        this.invalidate();
      }
      /**
      * Removes a scale from the gauge.
      * @param {BaseScale} scale The scale to remove.
      */

    }, {
      key: "removeScale",
      value: function removeScale(scale) {
        this.scales.pop(scale);
        this.scaleContainer.children.pop(scale);
        controls.Control.removeHandler(scale, "prepaint", this.onPrepaintElementDelegate);
        controls.Control.removeHandler(scale, "paint", this.onPaintElementDelegate);
        this.invalidate();
      }
    }, {
      key: "onPrepaintBackground",
      value: function onPrepaintBackground(sender, args) {
        this.raiseEvent(Events.prepaintBackground, args);
      }
    }, {
      key: "onPrepaintForeground",
      value: function onPrepaintForeground(sender, args) {
        this.raiseEvent(Events.prepaintForeground, args);
      }
    }, {
      key: "onPrepaintElement",
      value: function onPrepaintElement(sender, args) {
        var element = args.element;
        if (element instanceof BaseScale) this.raiseEvent(Events.prepaintScale, args);else if (element instanceof Tick) this.raiseEvent(Events.prepaintTick, args);else if (element instanceof Pointer) this.raiseEvent(Events.prepaintPointer, args);
      }
    }, {
      key: "onPaintBackground",
      value: function onPaintBackground(sender, args) {
        this.raiseEvent(Events.paintBackground, args);
      }
    }, {
      key: "onPaintForeground",
      value: function onPaintForeground(sender, args) {
        this.raiseEvent(Events.paintForeground, args);
      }
    }, {
      key: "onPaintElement",
      value: function onPaintElement(sender, args) {
        var element = args.element;
        if (element instanceof BaseScale) this.raiseEvent(Events.paintScale, args);else if (element instanceof Tick) this.raiseEvent(Events.paintTick, args);else if (element instanceof Pointer) this.raiseEvent(Events.paintPointer, args);
      }
    }, {
      key: "onPointerValueChanging",
      value: function onPointerValueChanging(sender, args) {
        sender.raiseEvent(Events.valueChanging, args);
        return !args.cancel;
      }
    }, {
      key: "onPointerValueChanged",
      value: function onPointerValueChanged(sender, args) {
        sender.raiseEvent(Events.valueChanged, args);

        if (this.postDataField) {
          this.preparePostback(this, this.postDataField.id);

          if (this.autoPostBack) {
            this.postback();
          }
        }
      }
      /**
      * For internal use only
      * @private
      */

    }, {
      key: "preparePostback",
      value: function preparePostback(sender, args) {
        var field = document.getElementById(args.id);
        if (field) field.value = this.toJson();
      }
    }, {
      key: "postback",
      value: function postback() {
        if (this.element) {
          window.__doPostBack(this.element.id, this.postDataField);
        }
      }
      /**
      * Returns the VisualElement object corresponding to the specified name.
      * @param {String} name The name of the object to find.
      */

    }, {
      key: "getElementByName",
      value: function getElementByName(name) {
        return this.root.getElementByName(name);
      }
    }, {
      key: "onMouseDown",
      value: function onMouseDown(e) {
        this.capture = true;
        var cursor = controls.DomUtils.getCursorPos(e, this.element);
        this.handleMouse(MouseAction.Down, cursor);
      }
    }, {
      key: "onMouseMove",
      value: function onMouseMove(e) {
        if (this.capture) {
          var cursor = controls.DomUtils.getCursorPos(e, this.element);
          this.handleMouse(MouseAction.Move, cursor);
        }
      }
    }, {
      key: "onMouseUp",
      value: function onMouseUp(e) {
        if (this.capture) {
          var cursor = controls.DomUtils.getCursorPos(e, this.element);
          this.handleMouse(MouseAction.Up, cursor);
          this.capture = false;
        }
      }
    }, {
      key: "handleMouse",
      value: function handleMouse(action, point) {
        var mi = new MouseInfo();
        mi.action = action;
        mi.point = point;
        this.root.handleMouse(mi, point);
        this.repaint();
      }
    }, {
      key: "onContextMenu",
      value: function onContextMenu(e) {
        e.preventDefault();
      } // Properties

      /**
      	* Returns the array of all scales in this gauge.
      	* @type {Array} 
      	* @summary Array of all BaseScale instances in the gauge.
      	*/

    }, {
      key: "scales",
      get: function get() {
        return this._scales;
      }
    }, {
      key: "size",
      get: function get() {
        return this._size;
      },
      set: function set(value) {
        this._size = value;
        this.invalidate();
      }
    }, {
      key: "width",
      get: function get() {
        return this._width;
      },
      set: function set(value) {
        this._width = value;
        this.size.width = value;
        this.invalidate();
      }
    }, {
      key: "height",
      get: function get() {
        return this._height;
      },
      set: function set(value) {
        this._height = value;
        this.size.height = value;
        this.invalidate();
      }
      /**
      * Gets or sets a value indicating whether the control will post back to the server when a pointer's value has changed.
      * @type {Boolean} 
      * @summary true if the control should post back, otherwise, false.
      */

    }, {
      key: "autoPostBack",
      get: function get() {
        return this._autoPostBack;
      },
      set: function set(value) {
        this._autoPostBack = value;
      }
      /**
       * Gets or sets a Theme specifying appearance of gauge elements.
       */

    }, {
      key: "theme",
      get: function get() {
        return this._theme;
      },
      set: function set(value) {
        var _this3 = this;

        if (this._theme != value) {
          if (this._theme != null) this._theme.propertyChanged.removeEventListener(function (s, e) {
            _this3.onThemePropertyChanged(e);
          });
          this._theme = value;

          this._theme.propertyChanged.addEventListener(function (s, e) {
            _this3.onThemePropertyChanged(e);
          });
        }
      }
    }, {
      key: "onThemePropertyChanged",
      value: function onThemePropertyChanged() {
        this.repaint();
      }
      /**
       * Gets or sets a CSS theme specifying appearance of gauge elements.
       */

    }, {
      key: "cssTheme",
      get: function get() {
        return this._cssTheme != undefined ? this._cssTheme : controls.ThemeManager.currentTheme;
      },
      set: function set(value) {
        if (this._cssTheme != value) {
          var oldValue = this._cssTheme;
          controls.DomUtils.removeCssClass(this.element, this._cssTheme);
          this._cssTheme = value;
          controls.DomUtils.addCssClass(this.element, this._cssTheme);
          this.themeChanged(oldValue, value);
        }
      }
    }, {
      key: "themeChanged",
      value: function themeChanged(oldTheme, newTheme) {
        if (this.theme) this.theme.resolveCssStyle(this.element, "mfg-");
        this.repaint();
      }
    }, {
      key: "cssClass",
      get: function get() {
        return "mfg-gauge";
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "prepaintBackground",
      get: function get() {
        if (!this._prepaintBackground) this._prepaintBackground = new controls.EventDispatcher();
        return this._prepaintBackground;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "prepaintForeground",
      get: function get() {
        if (!this._prepaintForeground) this._prepaintForeground = new controls.EventDispatcher();
        return this._prepaintForeground;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "prepaintScale",
      get: function get() {
        if (!this._prepaintScale) this._prepaintScale = new controls.EventDispatcher();
        return this._prepaintScale;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "prepaintTick",
      get: function get() {
        if (!this._prepaintTick) this._prepaintTick = new controls.EventDispatcher();
        return this._prepaintTick;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "prepaintPointer",
      get: function get() {
        if (!this._prepaintPointer) this._prepaintPointer = new controls.EventDispatcher();
        return this._prepaintPointer;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
        * @type {EventDispatcher}
        * @property {ShapeDesigner} sender
        * @property {EventArgs} args
      */

    }, {
      key: "paintBackground",
      get: function get() {
        if (!this._paintBackground) this._paintBackground = new controls.EventDispatcher();
        return this._paintBackground;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "paintForeground",
      get: function get() {
        if (!this._paintForeground) this._paintForeground = new controls.EventDispatcher();
        return this._paintForeground;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "paintScale",
      get: function get() {
        if (!this._paintScale) this._paintScale = new controls.EventDispatcher();
        return this._paintScale;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "paintTick",
      get: function get() {
        if (!this._paintTick) this._paintTick = new controls.EventDispatcher();
        return this._paintTick;
      }
      /**
      * Raised when the shape has changed.
      * @event shapeChanged
      * @type {EventDispatcher}
      * @property {ShapeDesigner} sender
      * @property {EventArgs} args
      */

    }, {
      key: "paintPointer",
      get: function get() {
        if (!this._paintPointer) this._paintPointer = new controls.EventDispatcher();
        return this._paintPointer;
      }
    }], [{
      key: "tm",
      get: function get() {
        return [32, 102, 111, 114, 32, 74, 97, 118, 97, 83, 99, 114, 105, 112, 116, 44, 32, 116, 114, 105, 97, 108, 32, 118, 101, 114, 115, 105, 111, 110];
      }
    }, {
      key: "ns",
      get: function get() {
        return "MindFusion.Gauges";
      }
    }, {
      key: "pk",
      get: function get() {
        return "(jschart|jspack)";
      }
    }]);

    return BaseGauge;
  }(controls.Control);

  /**
   * @class Represents an ellipse visual.
  */

  var Ellipse = /*#__PURE__*/function (_PathFigure) {
    _inherits(Ellipse, _PathFigure);

    var _super = _createSuper(Ellipse);

    /**
    * Creates an instance of Ellipse class.
    * @constructor
    */
    function Ellipse() {
      _classCallCheck(this, Ellipse);

      return _super.call(this, "M0,0.5 A0.5, 0.5, 0, 0, 1, 1, 0.5 A0.5, 0.5, 0, 0, 1, 0, 0.5 Z");
    }

    return Ellipse;
  }(PathFigure);

  /**
  * @class Represents a rounded rectangle.
  */

  var RoundRectangle = /*#__PURE__*/function (_VisualElement) {
    _inherits(RoundRectangle, _VisualElement);

    var _super = _createSuper(RoundRectangle);

    /**
    * Creates an instance of RoundRectangle class.
    * @constructor
    */
    function RoundRectangle() {
      var _this;

      _classCallCheck(this, RoundRectangle);

      _this = _super.call(this);
      _this.roundness = 0.1;
      _this.stroke = 'transparent';
      _this.fill = 'transparent';
      return _this;
    }

    _createClass(RoundRectangle, [{
      key: "repaint",
      value: function repaint(context) {
        if (this.raisePrepaint(context)) {
          this.applyTransform(context, false);
          this.outline = this.createPath();

          if (this.outline) {
            if (this.stroke) this.outline.pen = this.stroke;
            if (this.fill) this.outline.brush = this.fill;
            if (this.strokeThickness) this.outline.strokeThickness = this.strokeThickness;
            this.outline.draw(context);
            this.raisePostpaint(context);
          }
        }
      }
    }, {
      key: "createPath",
      value: function createPath() {
        var path = new Drawing.Path();
        var size = this.renderSize;
        var bounds = new Drawing.Rect(0, 0, size.width, size.height);
        var xRoundness = Math.min(this.roundness, bounds.width / 2);
        var yRoundness = Math.min(this.roundness, bounds.height / 2);
        if (this.roundness == 0) path.addRect(bounds.x, bounds.y, bounds.width, bounds.height);else path.addRoundRect(bounds, xRoundness, yRoundness);
        return path;
      } // Properties

      /**
      * Gets or sets the relative roundness of this rectangle's corners.
      * @type {Number} 
      * @summary The relative roundness of this rectangle's corners.
      */

    }, {
      key: "roundness",
      get: function get() {
        return this._roundness;
      },
      set: function set(value) {
        this._roundness = value;
      }
    }]);

    return RoundRectangle;
  }(VisualElement);

  /**
  * @class Represents a linear gauge control.
  */

  var LinearGauge = /*#__PURE__*/function (_BaseGauge) {
    _inherits(LinearGauge, _BaseGauge);

    var _super = _createSuper(LinearGauge);

    /**
    * Creates an instance of LinearGauge.
    * @constructor
    * @param {Object} element The Div DOM Element this LinearGauge is associated with.
    */
    function LinearGauge(element, ignoreMouseEvents) {
      var _this;

      _classCallCheck(this, LinearGauge);

      _this = _super.call(this, element, ignoreMouseEvents, LinearGauge);
      _this.type = 'gauge';
      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(LinearGauge, [{
      key: "initialize",
      value: function initialize() {
        this.shortOffset = 70;
        this.longOffset = 8;
        this.orientation = Orientation.Horizontal;
        var weight1 = 0.2 / (0.2 + 0.2 + 1);
        var weight2 = 0.05 / (0.05 + 0.05 + 1);
        this.verticalMargin = new Drawing.Thickness(weight1, weight2, weight1, weight2);
        this.horizontalMargin = new Drawing.Thickness(weight2, weight1, weight2, weight1);

        _get(_getPrototypeOf(LinearGauge.prototype), "initialize", this).call(this);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "dispose",
      value: function dispose() {
        _get(_getPrototypeOf(LinearGauge.prototype), "dispose", this).call(this);
      }
    }, {
      key: "fromJson",
      value: function fromJson(json) {
        if (json > '') {
          var obj = _get(_getPrototypeOf(LinearGauge.prototype), "fromJson", this).call(this, json);

          this.setOrientation(obj.orientation);
        }
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(LinearGauge.prototype), "toJson", this).call(this);

        json.orientation = this.orientation;
        return controls.Control.toJson(json);
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        var root = _get(_getPrototypeOf(LinearGauge.prototype), "createVisuals", this).call(this);

        if (this.customDraw) {
          var m1 = this.orientation == Orientation.Horizontal ? 0.02 : 0.05;
          var m2 = this.orientation == Orientation.Horizontal ? 0.05 : 0.02;
          var innerMargin = this.getOrientationMargin().add(new Drawing.Thickness(m1, m2, m1, m2));
          var roundness = 25;
          var roundRectangle1 = new RoundRectangle();
          roundRectangle1.fill = "#CCCCCC";
          roundRectangle1.stroke = "#666666";
          roundRectangle1.roundness = roundness;
          var roundRectangle2 = new RoundRectangle();
          roundRectangle2.fill = Utils.createLinearGradient(-10, [0, "rgba(255,255,255,0)", 0.7, "rgba(255,255,255,0)", 0.71, "rgba(255,255,255,0.4)", 1, "rgba(255,255,255,0.003)"]);
          roundRectangle2.stroke = "#666666";
          roundRectangle2.margin = this.getOrientationMargin();
          roundRectangle2.relativeCoordinates = false;
          roundRectangle2.roundness = roundness;
          var roundRectangle3 = new RoundRectangle();
          roundRectangle3.stroke = Utils.createLinearGradient(10, [0, "#BBBBBB", 1, "#999999"]);
          roundRectangle3.relativeCoordinates = true;
          roundRectangle3.roundness = roundness;
          roundRectangle3.margin = innerMargin;
          var roundRectangle4 = new RoundRectangle();
          roundRectangle4.stroke = "gray";
          roundRectangle4.relativeCoordinates = true;
          roundRectangle4.roundness = roundness;
          roundRectangle4.margin = innerMargin;
          this.background.children.push(roundRectangle1);
          this.background.children.push(roundRectangle2);
          this.background.children.push(roundRectangle3);
          this.background.children.push(roundRectangle4);
          var roundRectangle5 = new RoundRectangle();
          roundRectangle5.roundness = 0;
          roundRectangle5.fill = Utils.createLinearGradient(-10, [0, "rgba(255,255,255,0)", 0.3, "rgba(255,255,255,0.6)", 0.7, "rgba(255,255,255,0)"]);
          roundRectangle5.relativeCoordinates = false;
          this.foreground.children.push(roundRectangle5);
          this.foreground.relativeCoordinates = true;
          this.background.relativeCoordinates = true;
          var newRoot = new VisualElementContainer();
          root.name = 'scales';
          newRoot.children.push(this.background);
          newRoot.children.push(root);
          newRoot.children.push(this.foreground);
          return newRoot;
        } else {
          var roundRectangle1 = new RoundRectangle();
          roundRectangle1.roundness = 0;
          roundRectangle1.fill = this.theme.gaugeBackground.toObject();
          roundRectangle1.stroke = this.theme.gaugeStroke.toObject();
          roundRectangle1.strokeThickness = this.theme.gaugeStrokeThickness;
          this.background.children.push(roundRectangle1);
          this.background.relativeCoordinates = true;
          var newRoot = new VisualElementContainer();
          root.name = 'scales';
          newRoot.children.push(this.background);
          newRoot.children.push(root);
          return newRoot;
        }
      }
    }, {
      key: "draw",
      value: function draw() {
        var theme = this.theme;

        for (var i = 0; i < this.scales.length; i++) {
          var scale = this.scales[i];
          scale.fill = theme.gaugeScaleBackground.toObject();
          scale.stroke = theme.gaugeScaleStroke.toObject();
          scale.strokeThickness = theme.gaugeScaleStrokeThickness; // Programmatically apply missing tick and label text styling from Theme!

          if (scale.majorTickSettings) {
            if (theme.gaugeTickBackground) scale.majorTickSettings.fill = theme.gaugeTickBackground.toObject();
            if (theme.gaugeTickStroke) scale.majorTickSettings.stroke = theme.gaugeTickStroke.toObject();
            if (theme.gaugeTickStrokeThickness !== undefined) scale.majorTickSettings.strokeThickness = theme.gaugeTickStrokeThickness;

            if (theme.gaugeTickBackground) {
              var c = theme.gaugeTickBackground.color;
              var colorStr = "#f8fafc";

              if (c) {
                if (typeof c === "string") colorStr = c;else if (typeof c.toHtml === "function") colorStr = c.toHtml();else if (typeof c.toString === "function") colorStr = c.toString();
              }

              scale.majorTickSettings.labelForeground = colorStr;
            }

            if (theme.gaugeFontName) scale.majorTickSettings.fontFamily = theme.gaugeFontName;
            if (theme.gaugeFontSize !== undefined) scale.majorTickSettings.fontSize = new Length(theme.gaugeFontSize, LengthType.Pixel);
            if (theme.gaugeFontStyle !== undefined) scale.majorTickSettings.fontStyle = theme.gaugeFontStyle;
          }

          if (scale.minorTickSettings) {
            if (theme.gaugeTickBackground) scale.minorTickSettings.fill = theme.gaugeTickBackground.toObject();
            if (theme.gaugeTickStroke) scale.minorTickSettings.stroke = theme.gaugeTickStroke.toObject();
            if (theme.gaugeTickStrokeThickness !== undefined) scale.minorTickSettings.strokeThickness = theme.gaugeTickStrokeThickness;
          }

          theme.gaugeFontSize;
          var pointers = scale.pointers;

          for (var j = 0; j < pointers.length; j++) {
            var pointer = pointers[j];
            pointer.fill = theme.gaugePointerBackground.toObject();
            pointer.stroke = theme.gaugePointerStroke.toObject();
            pointer.strokeThickness = theme.gaugePointerStrokeThickness;
          }
        }

        this.repaint();
      } // Properties

      /**
      * Gets or sets the orientation of the gauge.
      * @type {Orientation} 
      * @summary The orientation of the gauge.
      */

    }, {
      key: "orientation",
      get: function get() {
        return this._orientation;
      },
      set: function set(value) {
        this._orientation = value;
        this.invalidate();
      }
      /**
      * Gets or sets the margin between the border of the gauge and its contents.
      * @type {Thickness} 
      * @summary An instance of the Thickness class representing the margin.
      */

    }, {
      key: "margin",
      get: function get() {
        return this.orientation == Orientation.Vertical ? this.verticalMargin : this.horizontalMargin;
      },
      set: function set(value) {
        if (this.orientation == Orientation.Vertical) this.verticalMargin = value;else this.horizontalMargin = value;
      }
      /**
      * @private
      */

    }, {
      key: "getOrientationMargin",
      value: function getOrientationMargin() {
        return this.orientation == Orientation.Vertical ? this.verticalMargin : this.horizontalMargin;
      }
      /**
      * @private
      */

    }, {
      key: "left",
      get: function get() {
        return new Length(this.orientation == Orientation.Vertical ? this.shortOffset : this.longOffset, LengthType.Relative);
      }
      /**
      * @private
      */

    }, {
      key: "top",
      get: function get() {
        return new Length(this.orientation == Orientation.Vertical ? this.longOffset : this.shortOffset, LengthType.Relative);
      }
    }, {
      key: "cssClass",
      get: function get() {
        return "mfg-linear-gauge";
      }
      /**
      * Creates and initializes a new LinearGauge from the specified element. 
      * This method is static and can be called without creating an instance of the class.
      * @param {HTMLCanvasElement} element The DOM element that the LinearGauge should be attached to.
      * @param {Boolean} [ignoreMouseEvents] Optional.
      * @returns {LinearGauge} A LinearGauge object that represents 
      * the newly created gauge.
      */

    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var div = document.createElement('div');
        div.style.cssText = this.getAttribute('style');
        this.removeAttribute('style');
        var canvas = document.createElement('canvas');
        canvas.id = this.getAttribute("id");
        canvas.width = this.getAttribute("width");
        canvas.height = this.getAttribute("height");
        div.appendChild(canvas);
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = LinearGauge.create(canvas);
        view.shadowParent = shadow;
      }
    }], [{
      key: "create",
      value: function create(element, ignoreMouseEvents) {
        return controls.Control.createControl(LinearGauge, element, ignoreMouseEvents);
      }
      /**
      * Returns the specified LinearGauge object. This member is static and can be 
      * invoked without creating an instance of the class.
      * @param {String} id A string that contains the ID of the LinearGauge to find.
      * @returns {LinearGauge} A LinearGauge object that contains 
      * the gauge requested by id, if found; otherwise, null.
      */

    }, {
      key: "find",
      value: function find(id) {
        return controls.Control.findControl(id);
      }
    }]);

    return LinearGauge;
  }(BaseGauge);

  /**
  * @class Represents a circular gauge control.
  */

  var OvalGauge = /*#__PURE__*/function (_BaseGauge) {
    _inherits(OvalGauge, _BaseGauge);

    var _super = _createSuper(OvalGauge);

    /**
    * Creates an instance of OvalGauge.
    * @constructor
    * @param {Object} element The Div DOM Element this OvalGauge is associated with.
    */
    function OvalGauge(element, ignoreMouseEvents) {
      var _this;

      _classCallCheck(this, OvalGauge);

      _this = _super.call(this, element, ignoreMouseEvents, OvalGauge);
      _this.style = OvalGaugeStyle.Circular;
      _this._margin = new Drawing.Thickness(0.075);
      return _this;
    }

    _createClass(OvalGauge, [{
      key: "fromJson",
      value: function fromJson(json) {
        if (json > '') {
          _get(_getPrototypeOf(OvalGauge.prototype), "fromJson", this).call(this, json);

          this.setStyle(json.style);
        }
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var json = _get(_getPrototypeOf(OvalGauge.prototype), "toJson", this).call(this);

        json.style = this.style;
        return controls.Control.toJson(json);
      }
    }, {
      key: "createVisuals",
      value: function createVisuals() {
        var root = _get(_getPrototypeOf(OvalGauge.prototype), "createVisuals", this).call(this);

        if (this.customDraw) {
          this.foreground.relativeCoordinates = true;
          this.background.relativeCoordinates = true;
          this.foreground.isHitTestVisible = false;
          this.background.isHitTestVisible = false;

          switch (this.style) {
            case OvalGaugeStyle.Circular:
              var ellipse1 = new Ellipse();
              ellipse1.fill = 'rgba(204,204,204,1)';
              ellipse1.relativeCoordinates = false;
              var ellipse2 = new Ellipse();
              ellipse2.fill = Utils.createRadialGradient(null, null, [0.1, 'rgba(255,255,255,0)', 0.14, 'rgba(150,150,150,1)', 0.18, 'rgba(255,255,255,0)']);
              ellipse2.stroke = 'transparent';
              ellipse2.relativeCoordinates = true;
              var ellipse3 = new Ellipse();
              ellipse3.fill = Utils.createRadialGradient(new Drawing.Point(1, 1), null, [0, 'rgba(255,255,255,0)', 0.8, 'rgba(255,255,255,1)']);
              ellipse3.relativeCoordinates = true;
              var ellipse4 = new Ellipse();
              ellipse4.fill = Utils.createRadialGradient(null, null, [0, 'rgba(0,0,0,0.6)', 0.1, 'rgba(0,0,0,0.2)', 1, 'rgba(0,0,0,0)']);
              ellipse4.relativeCoordinates = true;
              var ellipse5 = new Ellipse();
              ellipse5.stroke = Utils.createLinearGradient(45, [0.3, 'black', 0.5, 'white', 0.7, 'black']);
              ellipse5.margin = new Drawing.Thickness(0.0075);
              ellipse5.relativeCoordinates = true;
              var ellipse6 = new Ellipse();
              ellipse6.stroke = Utils.createLinearGradient(45, [0.3, 'black', 0.5, 'white', 0.7, 'black']);
              ellipse6.margin = new Drawing.Thickness(0.03);
              ellipse6.relativeCoordinates = true;
              this.background.children.push(ellipse1);
              this.background.children.push(ellipse2);
              this.background.children.push(ellipse3);
              this.background.children.push(ellipse4);
              this.background.children.push(ellipse5);
              this.background.children.push(ellipse6);
              var ellipse7 = new Ellipse();
              ellipse7.fill = Utils.createRadialGradient(null, null, [0, 'rgba(0,0,0,0.6)', 0.15, 'rgba(0,0,0,0.2)', 1, 'transparent']);
              ellipse7.relativeCoordinates = true;
              var arcArea1 = new ArcArea();
              arcArea1.stroke = 'transparent';
              arcArea1.fill = Utils.createRadialGradient(null, null, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,0.6)']);
              arcArea1.startAngle = 160;
              arcArea1.endAngle = -20;
              arcArea1.margin = new Drawing.Thickness(0.03);
              var arcArea2 = new ArcArea();
              arcArea2.stroke = 'transparent';
              arcArea2.fill = Utils.createRadialGradient(new Drawing.Point(0.5, 0.5), null, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,0.1)']);
              arcArea2.startAngle = 140;
              arcArea2.endAngle = -40;
              arcArea2.margin = new Drawing.Thickness(0.03);
              arcArea2.relativeCoordinates = true;
              this.foreground.children.push(ellipse7);
              this.foreground.children.push(arcArea1);
              this.foreground.children.push(arcArea2);
              break;

            case OvalGaugeStyle.QuadraticNE:
            case OvalGaugeStyle.QuadraticNW:
            case OvalGaugeStyle.QuadraticSE:
            case OvalGaugeStyle.QuadraticSW:
            case OvalGaugeStyle.SemicircleN:
            case OvalGaugeStyle.SemicircleE:
            case OvalGaugeStyle.SemicircleS:
            case OvalGaugeStyle.SemicircleW:
              var pathData = "";

              switch (this.style) {
                case OvalGaugeStyle.QuadraticNE:
                  pathData = "M0.05,0 C0.65,0,1,0.35,1,0.95 C1,1,1,1,0.95,1 L0.05,1 C0,1,0,1,0,0.95 L0,0.05 C0,0,0,0,0.05,0 Z";
                  break;

                case OvalGaugeStyle.QuadraticNW:
                  pathData = "M0.95,0 C0.35,0,0,0.35,0,0.95 C0,1,0,1,0.05,1 L0.95,1 C1,1,1,1,1,0.95 L1,0.05 C1,0,1,0,0.95,0 Z";
                  break;

                case OvalGaugeStyle.QuadraticSE:
                  pathData = "M0.05,1 C0.65,1,1,0.65,1,0.05 C1,0,1,0,0.95,0 L0.05,0 C0,0,0,0,0,0.05 L0,0.95 C0,1,0,1,0.05,1 Z";
                  break;

                case OvalGaugeStyle.QuadraticSW:
                  pathData = "M0.95,1 C0.35,1,0,0.65,0,0.05 C0,0,0,0,0.05,0 L0.95,0 C1,0,1,0,1,0.05 L1,0.95 C1,1,1,1,0.95,1 Z";
                  break;

                case OvalGaugeStyle.SemicircleN:
                  pathData = "M0.05,0.8 C0,0.8,0,0.8,0,0.75 L0,0.7 A0.5,0.7,0.5,3.14,6.28,0 L1,0.75 C1,0.8,1,0.8,0.95,0.8 Z";
                  break;

                case OvalGaugeStyle.SemicircleE:
                  pathData = "M0.2,0.05 C0.2,0,0.2,0,0.25,0 L0.3,0 A0.3,0.5,0.5,4.71,1.57,0 L0.25,1 C0.2,1,0.2,1,0.2,0.95 Z";
                  break;

                case OvalGaugeStyle.SemicircleS:
                  pathData = "M0.05,0.2 C0,0.2,0,0.2,0,0.25 L0,0.3 A0.5,0.3,0.5,3.14,6.28,1 L1,0.25 C1,0.2,1,0.2,0.95,0.2 Z"; //pathData = "M0.05,0.2 C0,0.2,0,0.2,0,0.25 L0,0.3 A0.5,0.3,0.5,6.28,3.14,0 L1,0.30 C1,0.2,1,0.2,0.95,0.2 Z";

                  break;

                case OvalGaugeStyle.SemicircleW:
                  pathData = "M0.8,0.05 C0.8,0,0.8,0,0.75,0 L0.7,0 A0.7,0.5,0.5,4.71,1.57,1 L0.75,1 C0.8,1,0.8,1,0.8,0.95 Z"; //pathData = "M0.8,0.05 C0.8,0,0.8,0,0.75,0 L0.7,0 A0.7,0.5,0.5,1.57,4.71,0 L0.7,1 C0.8,1,0.8,1,0.8,0.95 Z";

                  break;
              }

              var pathFigure1 = new PathFigure(pathData);
              pathFigure1.fill = 'rgb(204, 204, 204)';
              var pathFigure2 = new PathFigure(pathData);
              pathFigure2.fill = Utils.createRadialGradient(new Drawing.Point(0.5, 0.5), null, [0, 'rgba(255,255,255, 0)', 1, 'rgba(255,255,255, 1)']);
              var pathFigure3 = new PathFigure(pathData);
              pathFigure3.stroke = Utils.createLinearGradient(-45, [0.3, 'black', 0.5, 'silver', 0.7, 'black']);
              pathFigure3.margin = new Drawing.Thickness(0.0075);
              var pathFigure4 = new PathFigure(pathData);
              pathFigure4.stroke = Utils.createLinearGradient(-45, [0.3, 'black', 0.5, 'silver', 0.7, 'black']);
              pathFigure4.margin = new Drawing.Thickness(0.03);
              this.background.children.push(pathFigure1);
              this.background.children.push(pathFigure2);
              this.background.children.push(pathFigure3);
              this.background.children.push(pathFigure4);
              var arcArea1 = new ArcArea();
              arcArea1.stroke = 'transparent';
              arcArea1.fill = Utils.createRadialGradient(null, null, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,0.6)']);
              arcArea1.startAngle = 160;
              arcArea1.endAngle = -20;
              arcArea1.margin = new Drawing.Thickness(0.03);
              var arcArea2 = new ArcArea();
              arcArea2.stroke = 'transparent';
              arcArea2.fill = Utils.createRadialGradient(new Drawing.Point(0.5, 0.5), null, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,0.1)']);
              arcArea2.startAngle = 140;
              arcArea2.endAngle = -40;
              arcArea2.margin = new Drawing.Thickness(0.03);
              arcArea2.relativeCoordinates = true;
              this.foreground.children.push(arcArea1);
              this.foreground.children.push(arcArea2);
          }

          var newRoot = new CenterPanel();
          newRoot.name = "Oval Gauge Root";
          newRoot.children.push(this.background);
          newRoot.children.push(root);
          newRoot.children.push(this.foreground);
          return newRoot;
        } else {
          var roundRectangle1 = new RoundRectangle();
          roundRectangle1.roundness = 0;
          roundRectangle1.fill = this.theme.gaugeBackground.toObject();
          roundRectangle1.stroke = this.theme.gaugeStroke.toObject();
          roundRectangle1.strokeThickness = this.theme.gaugeStrokeThickness;
          this.background.children.push(roundRectangle1);
          this.background.relativeCoordinates = true;
          var newRoot = new CenterPanel();
          newRoot.name = "Oval Gauge Root";
          newRoot.children.push(this.background);
          newRoot.children.push(root);
          return newRoot;
        }
      }
    }, {
      key: "draw",
      value: function draw() {
        var resetPointerFills = new Map();
        var resetPointerStrokes = new Map();
        var theme = this.theme;

        if (this.background && this.background.children) {
          for (var b = 0; b < this.background.children.length; b++) {
            var child = this.background.children[b];
            if (theme.gaugeBackground) child.fill = theme.gaugeBackground.toObject();
            if (theme.gaugeStroke) child.stroke = theme.gaugeStroke.toObject();
            if (theme.gaugeStrokeThickness !== undefined) child.strokeThickness = theme.gaugeStrokeThickness;
          }
        }

        for (var i = 0; i < this.scales.length; i++) {
          var scale = this.scales[i];
          scale.fill = theme.gaugeScaleBackground.toObject();
          scale.stroke = theme.gaugeScaleStroke.toObject();
          scale.strokeThickness = theme.gaugeScaleStrokeThickness; // Programmatically apply missing tick and label text styling from Theme!

          if (scale.majorTickSettings) {
            console.log("OVAL GAUGE DRAW DEBUG:", {
              scaleIndex: i,
              fontSize: theme.gaugeFontSize,
              tickBackground: theme.gaugeTickBackground ? theme.gaugeTickBackground.toString() : "NONE",
              fontName: theme.gaugeFontName
            });
            if (theme.gaugeTickBackground) scale.majorTickSettings.fill = theme.gaugeTickBackground.toObject();
            if (theme.gaugeTickStroke) scale.majorTickSettings.stroke = theme.gaugeTickStroke.toObject();
            if (theme.gaugeTickStrokeThickness !== undefined) scale.majorTickSettings.strokeThickness = theme.gaugeTickStrokeThickness;

            if (theme.gaugeTickBackground) {
              var c = theme.gaugeTickBackground.color;
              var colorStr = "#f8fafc";

              if (c) {
                if (typeof c === "string") colorStr = c;else if (typeof c.toHtml === "function") colorStr = c.toHtml();else if (typeof c.toString === "function") colorStr = c.toString();
              }

              scale.majorTickSettings.labelForeground = colorStr;
            }

            if (theme.gaugeFontName) scale.majorTickSettings.fontFamily = theme.gaugeFontName;
            if (theme.gaugeFontSize !== undefined) scale.majorTickSettings.fontSize = new Length(theme.gaugeFontSize, LengthType.Pixel);
            if (theme.gaugeFontStyle !== undefined) scale.majorTickSettings.fontStyle = theme.gaugeFontStyle;
          }

          if (scale.minorTickSettings) {
            if (theme.gaugeTickBackground) scale.minorTickSettings.fill = theme.gaugeTickBackground.toObject();
            if (theme.gaugeTickStroke) scale.minorTickSettings.stroke = theme.gaugeTickStroke.toObject();
            if (theme.gaugeTickStrokeThickness !== undefined) scale.minorTickSettings.strokeThickness = theme.gaugeTickStrokeThickness;
          }

          for (var _i = 0; _i < scale.pointers.length; _i++) {
            var pointer = scale.pointers[_i];

            if (pointer.fill == null) {
              resetPointerFills.set(pointer, Drawing.Brush.fromObject(pointer.fill));
              pointer.fill = theme.gaugePointerBackground.toObject();
            }

            if (pointer.stroke == null) {
              resetPointerStrokes.set(pointer, Drawing.Pen.fromObject(pointer.stroke));
              pointer.stroke = theme.gaugePointerStroke.toObject();
              pointer.strokeThickness = theme.gaugePointerStrokeThickness;
            }
          }
        }

        this.repaint();
        resetPointerFills.forEach(function (value, key) {
          var pointer = key;
          pointer.fill = value;
        });
        resetPointerStrokes.forEach(function (value, key) {
          var pointer = key;
          pointer.stroke = value;
        });
      }
    }, {
      key: "onPrepaintBackground",
      value: function onPrepaintBackground(sender, args) {
        _get(_getPrototypeOf(OvalGauge.prototype), "onPrepaintBackground", this).call(this, sender, args);

        if (!this.customDraw) {
          var background = args.element.children[0];
          var s = this.bounds.getSize();
          background.offsetX = -Math.abs(background.renderSize.width - s.width) / 2;
          background.offsetY = -Math.abs(background.renderSize.height - s.height) / 2;
          background.renderSize = this.bounds.getSize();
        }
      }
    }, {
      key: "scaleRelativeCenter",
      get: function get() {
        switch (this.style) {
          case OvalGaugeStyle.Circular:
          default:
            return new Drawing.Point(0.5, 0.5);

          case OvalGaugeStyle.QuadraticNE:
            return new Drawing.Point(0.1, 0.9);

          case OvalGaugeStyle.QuadraticNW:
            return new Drawing.Point(0.9, 0.9);

          case OvalGaugeStyle.QuadraticSE:
            return new Drawing.Point(0.1, 0.1);

          case OvalGaugeStyle.QuadraticSW:
            return new Drawing.Point(0.9, 0.1);

          case OvalGaugeStyle.SemicircleN:
            return new Drawing.Point(0.5, 0.9);

          case OvalGaugeStyle.SemicircleE:
            return new Drawing.Point(0.25, 0.5);

          case OvalGaugeStyle.SemicircleS:
            return new Drawing.Point(0.5, 0.25);

          case OvalGaugeStyle.SemicircleW:
            return new Drawing.Point(0.75, 0.5);
        }
      }
    }, {
      key: "scaleRelativeRadius",
      get: function get() {
        switch (this.style) {
          case OvalGaugeStyle.SemicircleN:
            return 0.6;

          /* Math-optimized: Shrink radius to 60% so 2*radius (120%) fits perfectly inside the card's width! */

          case OvalGaugeStyle.Circular:
          case OvalGaugeStyle.SemicircleE:
          case OvalGaugeStyle.SemicircleS:
          case OvalGaugeStyle.SemicircleW:
          default:
            return 0.5;

          case OvalGaugeStyle.QuadraticNE:
          case OvalGaugeStyle.QuadraticNW:
          case OvalGaugeStyle.QuadraticSE:
          case OvalGaugeStyle.QuadraticSW:
            return 0.9;
        }
      }
    }, {
      key: "startAngle",
      get: function get() {
        switch (this.style) {
          case OvalGaugeStyle.Circular:
          default:
            return 120;

          case OvalGaugeStyle.QuadraticNE:
          case OvalGaugeStyle.SemicircleE:
            return 270;

          case OvalGaugeStyle.QuadraticNW:
          case OvalGaugeStyle.SemicircleN:
            return 180;

          case OvalGaugeStyle.QuadraticSE:
          case OvalGaugeStyle.SemicircleS:
            return 0;

          case OvalGaugeStyle.QuadraticSW:
          case OvalGaugeStyle.SemicircleW:
            return 90;
        }
      }
    }, {
      key: "endAngle",
      get: function get() {
        switch (this.style) {
          case OvalGaugeStyle.Circular:
          default:
            return 420;

          case OvalGaugeStyle.QuadraticNE:
          case OvalGaugeStyle.SemicircleN:
            return 360;

          case OvalGaugeStyle.QuadraticNW:
          case OvalGaugeStyle.SemicircleW:
            return 270;

          case OvalGaugeStyle.QuadraticSE:
            return 90;

          case OvalGaugeStyle.QuadraticSW:
          case OvalGaugeStyle.SemicircleS:
            return 180;

          case OvalGaugeStyle.SemicircleE:
            return 450;
        }
      }
      /**
      * Gets or sets the margin between the border of the gauge and its contents.
      * @type {Thickness} 
      * @summary An instance of the Thickness class representing the margin.
      */

    }, {
      key: "margin",
      get: function get() {
        return this._margin;
      },
      set: function set(value) {
        this._margin = value;
      }
    }, {
      key: "getOrientationMargin",
      value: function getOrientationMargin() {
        return this._margin;
      }
      /**
      * Gets or sets the visual style of the gauge.
      * @type {OvalGaugeStyle} 
      * @summary The visual style of the gauge.
      */

    }, {
      key: "style",
      get: function get() {
        return this._style;
      },
      set: function set(value) {
        this._style = value;
        this.invalidate();
      }
    }, {
      key: "cssClass",
      get: function get() {
        return "mfg-oval-gauge";
      }
      /**
      * Creates and initializes a new OvalGauge from the specified element. 
      * This method is static and can be called without creating an instance of the class.
      * @param {HTMLCanvasElement} element The DOM element that the OvalGauge should be attached to.
      * @param {Boolean} [ignoreMouseEvents] Optional.
      * @returns {OvalGauge} A OvalGauge object that represents 
      * the newly created gauge.
      */

    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var div = document.createElement('div');
        div.style.cssText = this.getAttribute('style');
        this.removeAttribute('style');
        var canvas = document.createElement('canvas');
        canvas.id = this.getAttribute("id");
        canvas.width = this.getAttribute("width");
        canvas.height = this.getAttribute("height");
        div.appendChild(canvas);
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = OvalGauge.create(canvas);
        view.shadowParent = shadow;
      }
    }], [{
      key: "create",
      value: function create(element, ignoreMouseEvents) {
        return controls.Control.createControl(OvalGauge, element, ignoreMouseEvents);
      }
      /**
      * Returns the specified OvalGauge object. This member is static and can be 
      * invoked without creating an instance of the class.
      * @param {String} id A string that contains the ID of the OvalGauge to find.
      * @returns {OvalGauge} A OvalGauge object that contains 
      * the gauge requested by id, if found; otherwise, null.
      */

    }, {
      key: "find",
      value: function find(id) {
        return controls.Control.findControl(id);
      }
    }]);

    return OvalGauge;
  }(BaseGauge);

  /**
  * @namespace MindFusion.Gauges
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
        if (!controls.Control.mindfusionWebComponents) controls.WebComponents.register();

        if (g.customElements != undefined) {
          if (g.customElements.get('mindfusion-lineargauge') == undefined) g.customElements.define('mindfusion-lineargauge', LinearGauge);
          if (g.customElements.get('mindfusion-ovalgauge') == undefined) g.customElements.define('mindfusion-ovalgauge', OvalGauge);
        }
      }
    }]);

    return WebComponents;
  }();

  exports.Alignment = Alignment;
  exports.ArcArea = ArcArea;
  exports.BaseGauge = BaseGauge;
  exports.BaseScale = BaseScale;
  exports.CustomInterval = CustomInterval;
  exports.DisplayType = DisplayType;
  exports.Ellipse = Ellipse;
  exports.Events = Events;
  exports.FunctionType = FunctionType;
  exports.GeometryFactory = GeometryFactory;
  exports.LabelRotation = LabelRotation;
  exports.Length = Length;
  exports.LengthType = LengthType;
  exports.LinearGauge = LinearGauge;
  exports.LinearScale = LinearScale;
  exports.MouseAction = MouseAction;
  exports.MouseInfo = MouseInfo;
  exports.Orientation = Orientation;
  exports.OvalGauge = OvalGauge;
  exports.OvalGaugeStyle = OvalGaugeStyle;
  exports.OvalScale = OvalScale;
  exports.PaintEventArgs = PaintEventArgs;
  exports.PathFigure = PathFigure;
  exports.Pointer = Pointer;
  exports.PointerShape = PointerShape;
  exports.PrepaintEventArgs = PrepaintEventArgs;
  exports.Range = Range;
  exports.RoundRectangle = RoundRectangle;
  exports.Segment = Segment;
  exports.Theme = Theme;
  exports.Tick = Tick;
  exports.TickLabel = TickLabel;
  exports.TickSettings = TickSettings;
  exports.TickShape = TickShape;
  exports.TickType = TickType;
  exports.Utils = Utils;
  exports.ValueChangedEventArgs = ValueChangedEventArgs;
  exports.ValueChangingEventArgs = ValueChangingEventArgs;
  exports.VisualElement = VisualElement;
  exports.VisualElementContainer = VisualElementContainer;
  exports.WebComponents = WebComponents;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
