(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Drawing = {})));
}(this, (function (exports) { 'use strict';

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

  function _slicedToArray(arr, i) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
  }

  function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
  }

  function _iterableToArrayLimit(arr, i) {
    var _i = arr && (typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]);

    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;

    var _s, _e;

    try {
      for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
        _arr.push(_s.value);

        if (i && _arr.length === i) break;
      }
    } catch (err) {
      _d = true;
      _e = err;
    } finally {
      try {
        if (!_n && _i["return"] != null) _i["return"]();
      } finally {
        if (_d) throw _e;
      }
    }

    return _arr;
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

  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }

  /**
  * @namespace MindFusion.Drawing
  */

  /**.
  * @class Represents a point.
  */
  var Point = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Point class with the specified X and Y coordinates.
    * @constructor
    * @param {Number} x The X-coordinate of the Point.
    * @param {Number} y The Y-coordinate of the Point.
    */
    function Point(x, y) {
      _classCallCheck(this, Point);

      this.x = x;
      this.y = y;
      this.type = this.constructor.__typeName;
    }
    /**
    * Gets or sets the x-coordinate of the point.
    * @type {Number}
    * @summary The x-coordinate of the point.
    */


    _createClass(Point, [{
      key: "x",
      get: function get() {
        return this._x;
      },
      set: function set(value) {
        this._x = value;
      }
      /**
      * Gets or sets the y-coordinate of the point.
      * @type {Number}
      * @summary The y-coordinate of the point.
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
      * For internal use only.
      * @private
      */

    }, {
      key: "getType",
      value:
      /**
      * For internal use only.
      * @private
      */
      function getType() {
        return this.type;
      }
      /**
      * Gets a value indicating whether this Point is empty.
      * @returns {Boolean} true if both x and y are 0; otherwise, false.
      */

    }, {
      key: "empty",
      value: function empty() {
        return this.x === 0 && this.y === 0;
      }
      /**
      * Calculate the distance from this point to another one. 
      * For internal use only.
      * @private
      */

    }, {
      key: "distance",
      value: function distance(point) {
        return Math.sqrt(Math.pow(this.x - point.x, 2) + Math.pow(this.y - point.y, 2));
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "angleBetween",
      value: function angleBetween(point) {
        var dy = point.y - this.y;
        var dx = point.x - this.x;
        return Math.atan2(dy, dx) / Math.PI * 180;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addVector",
      value: function addVector(vector) {
        this.x += vector.x;
        this.y += vector.y;
        return this;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "newWithOffset",
      value: function newWithOffset(dx, dy) {
        var p = this.clone();
        p.x += dx;
        p.y += dy;
        return p;
      }
    }, {
      key: "offset",
      value: function offset(x, y) {
        this.x += x;
        this.y += y;
      }
      /**
      * Specifies whether this Point contains the same coordinates as the specified point.
      * @param {Point} [point] The Point to test.
      * @returns {Boolean} true if point is a Point and has the same coordinates as this Point.
      */

    }, {
      key: "equals",
      value: function equals(point) {
        if (!point) return false;
        return this.x === point.x && this.y === point.y;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "clone",
      value: function clone() {
        var point = new Point(this.x, this.y);
        return point;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          x: this.x,
          y: this.y
        };
      }
    }, {
      key: "manhDistance",
      value: function manhDistance(p) {
        return Math.abs(this.x - p.x) + Math.abs(this.y - p.y);
      }
    }], [{
      key: "distance",
      value: function distance(point1, point2) {
        return Math.sqrt(Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2));
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "angleBetween",
      value: function angleBetween(point1, point2) {
        var dy = point2.y - point1.y;
        var dx = point2.x - point1.x;
        return Math.atan2(dy, dx) / Math.PI * 180;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addVector",
      value: function addVector(point, vector) {
        var p = point.clone();
        p.addVector(vector);
        return p;
      }
    }, {
      key: "middle",
      value: function middle(p1, p2) {
        var mx = (p1.x + p2.x) / 2;
        var my = (p1.y + p2.y) / 2;
        return new Point(mx, my);
      }
    }]);

    return Point;
  }();

  /**
  * @namespace MindFusion.Drawing
  */

  /**
  * Specifies visibility for components.
  * @enum {Number}
  */
  var Visibility = {
    /**
    * Specifies that the component is hidden, but the space it occupies in the layout is preserved.
    */
    Hidden: 0,

    /**
    * Specifies that the component is hidden, and the space it occupies in the layout is not preserved.
    */
    Collapsed: 1,

    /**
    * Specifies that the component is visible.
    */
    Visible: 2
  };
  /**
  * Specifies alignment of components.
  * @enum {Number}
  */

  var LayoutAlignment = {
    /**
    * Left or top alignment.
    */
    Near: 0,

    /**
    * Center alignment.
    */
    Center: 1,

    /**
    * Right ot bottom alignment
    */
    Far: 2,

    /**
    * Stretch the component.
    */
    Stretch: 3
  };
  /**
  * Specifies the dash pattern of lines.
  * @enum {Number}
  */

  var DashStyle = {
    /**
    * Draw solid line.
    */
    Solid: 0,

    /**
    * Draw dashed line.
    */
    Dash: 1,

    /**
    * Draw dotted line.
    */
    Dot: 2,

    /**
    * Draw dash-dot pattern.
    */
    DashDot: 3,

    /**
    * Draw dash-dot-dot pattern.
    */
    DashDotDot: 4,

    /**
    * Custom pattern.
    */
    Custom: 5,
    apply: function apply(context, dashStyle) {
      if (!context.setLineDash) return;
      var scale = 2 / context._mf_scale;

      if (dashStyle == 1) {
        context.setLineDash([4 * scale, scale]);
      } else if (dashStyle == 2) {
        context.setLineDash([scale, scale]);
      } else if (dashStyle == 3) {
        context.setLineDash([4 * scale, scale, scale, scale]);
      } else if (dashStyle == 4) {
        context.setLineDash([4 * scale, scale, scale, scale, scale, scale]);
      } else {
        context.setLineDash([]);
      }
    }
  };
  /**
  * Specifies the position and alignment of a picture in a node, or that of the background image.
  * @enum {Number}
  */

  var ImageAlign = {
    /**
    * The image is centered in the node or diagram.
    */
    Center: 0,

    /**
    * The image is resized to fit the size of the object or  the component's client area.
    */
    Fit: 1,

    /**
    * The image is stretched to fill the object or the component's client area.
    */
    Stretch: 2,

    /**
    * The image is tiled to cover the node or the diagram.
    */
    Tile: 3,

    /**
    * The image is aligned to the top left corner of the node or the diagram.
    */
    TopLeft: 4,

    /**
    * The image is aligned to the bottom left corner of the node or the diagram.
    */
    BottomLeft: 5,

    /**
    * The image is aligned to the top right corner of the node or the diagram.
    */
    TopRight: 6,

    /**
    * The image is aligned to the bottom right corner of the node or the diagram.
    */
    BottomRight: 7,

    /**
    * The image is centered horizontally and aligned to the top side.
    */
    TopCenter: 8,

    /**
    * The image is centered horizontally and aligned to the bottom side.
    */
    BottomCenter: 9,

    /**
    * The image is centered vertically and aligned to the left-hand side.
    */
    MiddleLeft: 10,

    /**
    * The image is centered vertically and aligned to the right-hand side.
    */
    MiddleRight: 11,

    /**
    * The image is resized to fit the size of the object and aligned to left side.
    */
    FitLeft: 12,

    /**
    * The image is resized to fit the size of the object and aligned to top side.
    */
    FitTop: 13,

    /**
    * The image is resized to fit the size of the object and aligned to right side.
    */
    FitRight: 14,

    /**
    * The image is resized to fit the size of the object and aligned to bottom side.
    */
    FitBottom: 15
  };
  /**
  * Specifies font style attributes.
  * @enum {Number}
  */

  var FontStyle = {
    /**
    * Normal text.
    */
    Regular: 0,

    /**
    * Bold text.
    */
    Bold: 1,

    /**
    * Italic text.
    */
    Italic: 2,

    /**
    * Underlined text.
    */
    Underline: 4,

    /**
    * Striked text.
    */
    Strikeout: 8
  };
  /**
  * Specifies how to join consecutive line or curve segments in a figure.
  * @enum {Number}
  */

  var LineJoin = {
    /**
    * Produces a sharp corner or a clipped corner, depending on whether the length of the miter exceeds the miter limit.
    */
    Miter: 0,

    /**
    * Produces a diagonal corner.
    */
    Bevel: 1,

    /**
    * Produces a smooth, circular arc between the lines.
    */
    Round: 2
  };
  /**
  * Specifies the alignment of a text string relative to its layout rectangle.
  * @enum {Number}
  */

  var StringAlignment = {
    /**
    * The text is drawn in the near corner of the layout rectangle.
    */
    Near: 0,

    /**
    * The text is drawn in the center of the layout rectangle.
    */
    Center: 1,

    /**
    * The text is drawn in the far corner of the layout rectangle.le.
    */
    Far: 2
  };
  /**
  * Specifies the alignment of a graphics element relative to its layout rectangle.
  * @enum {Number}
  */

  var Alignment = {
    /**
    * The element is drawn at the near edge of the layout rectangle (left or top).
    */
    Near: 0,

    /**
    * The element is drawn at the center of the layout rectangle.
    */
    Center: 1,

    /**
    * The element is drawn at the far edge of the layout rectangle (right or bottom).
    */
    Far: 2
  };
  /**
  * @class Encapsulates text layout information.
  * @property {StringAlignment} alignment Gets or sets the horizontal alignment of the text.
  * @property {StringAlignment} lineAlignment Gets or sets the vertical alignment of the text.
  */

  var StringFormat = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the StringFormat class.
    */
    function StringFormat() {
      _classCallCheck(this, StringFormat);
    }

    _createClass(StringFormat, [{
      key: "alignment",
      get: function get() {
        return this._alignment;
      },
      set: function set(value) {
        this._alignment = value;
      }
    }, {
      key: "lineAlignment",
      get: function get() {
        return this._lineAlignment;
      },
      set: function set(value) {
        this._lineAlignment = value;
      }
      /**StringAlignment 
      alignment;
      lineAlignment;*/

    }]);

    return StringFormat;
  }();

  /**
  * @class A base class for components in CompositeNode visual tree.
  */

  var ComponentBase = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the ComponentBase class.
    * @constructor.
    */
    function ComponentBase() {
      _classCallCheck(this, ComponentBase);

      this._visibility = Visibility.Visible;
    }
    /**
    * Gets or sets the visibility of this component.
    * @type {Visibility}
    * @summary A member of the Visibility enumeration.
    */


    _createClass(ComponentBase, [{
      key: "visibility",
      get: function get() {
        return this._visibility;
      },
      set: function set(value) {
        if (this._visibility != value) {
          this._visibility = value;
          if (this.parent && this.parent.invalidate) this.parent.invalidate();
        }
      }
      /**
      * Gets or sets the index of the grid row this component is contained in.
      * @type {Number}
      * @summary The grid row index.
      */

    }, {
      key: "gridRow",
      get: function get() {
        return this._gridRow;
      },
      set: function set(value) {
        if (this._gridRow != value) {
          this._gridRow = value;
          if (this.parent && this.parent.invalidate) this.parent.invalidate();
        }
      }
      /**
      * Gets or sets the index of the grid column this component is contained in.
      * @type {Number}
      * @summary The grid column index.
      */

    }, {
      key: "gridColumn",
      get: function get() {
        return this._gridColumn;
      },
      set: function set(value) {
        if (this._gridColumn != value) {
          this._gridColumn = value;
          if (this.parent && this.parent.invalidate) this.parent.invalidate();
        }
      }
      /**
      * Gets or sets the component's horizontal alignment.
      * @type {LayoutAlignment}
      * @summary A member of the LayoutAlignment enumeration.
      */

    }, {
      key: "horizontalAlignment",
      get: function get() {
        return this._horizontalAlignment;
      },
      set: function set(value) {
        if (this._horizontalAlignment != value) {
          this._horizontalAlignment = value;
          if (this.parent && this.parent.invalidate) this.parent.invalidate();
        }
      }
      /**
      * Gets or sets the component's vertical alignment.
      * @type {LayoutAlignment}
      * @summary A member of the LayoutAlignment enumeration.
      */

    }, {
      key: "verticalAlignment",
      get: function get() {
        return this._verticalAlignment;
      },
      set: function set(value) {
        if (this._verticalAlignment != value) {
          this._verticalAlignment = value;
          if (this.parent && this.parent.invalidate) this.parent.invalidate();
        }
      }
    }]);

    return ComponentBase;
  }();

  var Matrix = /*#__PURE__*/function () {
    function Matrix() {
      _classCallCheck(this, Matrix);

      this.elements = [];
      this.elements[0] = 1;
      this.elements[1] = 0;
      this.elements[2] = 0;
      this.elements[3] = 1;
      this.elements[4] = 0;
      this.elements[5] = 0;
    }

    _createClass(Matrix, [{
      key: "matrix",
      value: function matrix() {
        return this.elements;
      }
    }, {
      key: "isIdentity",
      value: function isIdentity() {
        if (this.elements[0] == 1 && this.elements[1] == 0 && this.elements[2] == 0 && this.elements[3] == 1 && this.elements[4] == 0 && this.elements[5] == 0) return true;
        return false;
      }
    }, {
      key: "clone",
      value: function clone() {
        var matrix = new Matrix();
        matrix.elements = this.elements.slice(0);
        return matrix;
      }
    }, {
      key: "translate",
      value: function translate(x, y) {
        this.elements[4] += this.elements[0] * x + this.elements[2] * y;
        this.elements[5] += this.elements[1] * x + this.elements[3] * y;
      }
    }, {
      key: "scale",
      value: function scale(sx, sy) {
        this.elements[0] *= sx;
        this.elements[1] *= sx;
        this.elements[2] *= sy;
        this.elements[3] *= sy;
      }
    }, {
      key: "scaleAtCenter",
      value: function scaleAtCenter(sx, sy, rect) {
        var x = rect.x + rect.width / 2;
        var y = rect.y + rect.height / 2;
        this.translate(x, y);
        this.scale(sx, sy);
        this.translate(-x, -y);
      }
    }, {
      key: "rotate",
      value: function rotate(angle) {
        angle = angle * Math.PI / 180;
        var sin = Math.sin(angle).toFixed(3);
        var cos = Math.cos(angle).toFixed(3);
        var a = this.elements[0];
        var b = this.elements[1];
        var c = this.elements[2];
        var d = this.elements[3];
        this.elements[0] = a * cos - b * sin;
        this.elements[1] = a * sin + b * cos;
        this.elements[2] = c * cos - d * sin;
        this.elements[3] = c * sin + d * cos;
      }
      /**
      * Applies a clockwise rotation about the specified pivot point.
      * @param {Number} angle The angle of rotation.
      * @param {Number|Point} x The Y-coordinate of the pivot point.
      * @param {Number} [y] The Y-coordinate of the pivot point.
      */

    }, {
      key: "rotateAt",
      value: function rotateAt(angle, x, y) {
        if (x instanceof Point) {
          y = x.y;
          x = x.x;
        }

        angle = angle * Math.PI / 180;
        this.translate(x, y);
        var sin = Math.sin(angle).toFixed(3);
        var cos = Math.cos(angle).toFixed(3);
        var a = this.elements[0];
        var b = this.elements[1];
        var c = this.elements[2];
        var d = this.elements[3];
        this.elements[0] = a * cos - b * sin;
        this.elements[1] = a * sin + b * cos;
        this.elements[2] = c * cos - d * sin;
        this.elements[3] = c * sin + d * cos;
        this.translate(-x, -y);
      }
    }, {
      key: "invert",
      value: function invert() {
        var det = this.elements[0] * (this.elements[3] * 1 - this.elements[5] * 0) - this.elements[1] * (this.elements[2] * 1 - 0 * this.elements[4]) + 0 * (this.elements[2] * this.elements[5] - this.elements[3] * this.elements[4]);
        var invdet = 1 / det;
        var result = new Matrix();
        result.elements[0] = (this.elements[3] * 1 - this.elements[5] * 0) * invdet;
        result.elements[1] = (this.elements[4] * this.elements[5] - this.elements[1] * 1) * invdet;
        result.elements[2] = (0 * this.elements[4] - this.elements[2] * 1) * invdet;
        result.elements[3] = (this.elements[0] * 1 - 0 * this.elements[4]) * invdet;
        result.elements[4] = (this.elements[2] * this.elements[5] - this.elements[4] * this.elements[3]) * invdet;
        result.elements[5] = (this.elements[4] * this.elements[1] - this.elements[0] * this.elements[5]) * invdet;
        return result;
      }
    }, {
      key: "transformPoint",
      value: function transformPoint(point) {
        var x = point.x;
        var y = point.y;
        point.x = this.elements[0] * x + this.elements[2] * y + this.elements[4];
        point.y = this.elements[1] * x + this.elements[3] * y + this.elements[5];
      }
    }, {
      key: "transformPoints",
      value: function transformPoints(points) {
        for (var i = 0; i < points.length; i++) {
          this.transformPoint(points[i]);
        }
      }
    }, {
      key: "transformRect",
      value: function transformRect(rect) {
        var points = rect.getCornerPoints();
        this.transformPoints(points);
        return Rect.boundingRect(points);
      }
    }, {
      key: "svgMatrix",
      value: function svgMatrix() {
        var transform = "matrix(";

        for (var i = 0; i < this.elements.length; i++) {
          transform += this.elements[i];
          if (i < this.elements.length - 1) transform += ",";else transform += ")";
        }

        return transform;
      }
    }], [{
      key: "fromValues",
      value: function fromValues(values) {
        var m = new Matrix();
        m.elements = values;
        return m;
      }
    }]);

    return Matrix;
  }();

  /**
  * @namespace MindFusion.Drawing
  */

  /**
  * @class Specifies the unit of measure for length and size properties.
  */
  var GraphicsUnit = /*#__PURE__*/function () {
    function GraphicsUnit() {
      _classCallCheck(this, GraphicsUnit);
    }

    _createClass(GraphicsUnit, null, [{
      key: "World",
      get:
      /**
      * Specifies the world coordinate system unit as the unit of measure.
      * @type {Number}
      * @summary For internal use.
      */
      function get() {
        return 0;
      }
      /**
      * Specifies the display unit as the unit of measure.
      * @type {Number}
      * @summary Defines 100 DPI resolution.
      */

    }, {
      key: "Display",
      get: function get() {
        return 1;
      }
      /**
      * Specifies the pixel unit as the unit of measure.
      * @type {Number}
      * @summary Defines 96 DPI resolution.
      */

    }, {
      key: "Pixel",
      get: function get() {
        return 2;
      }
      /**
      * Specifies a printer's point as the unit of measure.
      * @type {Number}
      * @summary Defines 72 DPI resolution.
      */

    }, {
      key: "Point",
      get: function get() {
        return 3;
      }
      /**
      * Specifies the inch as the unit of measure. 
      * @type {Number}
      * @summary Defines 1 DPI resolution.
      */

    }, {
      key: "Inch",
      get: function get() {
        return 4;
      }
      /**
      * Specifies the document unit as the unit of measure.
      * @type {Number}
      * @summary Defines 300 DPI resolution.
      */

    }, {
      key: "Document",
      get: function get() {
        return 5;
      }
      /**
      * Specifies the millimeter as the unit of measure.
      * @type {Number}
      * @summary Defines 25.4 DPI resolution.
      */

    }, {
      key: "Millimeter",
      get: function get() {
        return 6;
      }
      /**
      * Specifies the WpfPoint unit as the unit of measure.
      * @type {Number}
      * @summary Defines 96 DPI resolution.
      */

    }, {
      key: "WpfPoint",
      get: function get() {
        return 7;
      }
      /**
      * Specifies the world coordinate system unit as the unit of measure.
      * @type {Number}
      * @summary For internal use.
      */

    }, {
      key: "Percent",
      get: function get() {
        return 8;
      }
      /**
      * Specifies the centimeter as the unit of measure.
      * @type {Number}
      * @summary Defines 2.54 DPI resolution.
      */

    }, {
      key: "Centimeter",
      get: function get() {
        return 9;
      }
    }, {
      key: "unitsPerInch",
      value: function unitsPerInch(unit) {
        switch (unit) {
          case this.Display:
            return 100;

          case this.Document:
            return 300;

          case this.Inch:
            return 1;

          case this.Millimeter:
            return 25.4;

          case this.Point:
            return 72;

          case this.Pixel:
            return 96;

          case this.WpfPoint:
            return 96;

          case this.Centimeter:
            return 2.54;
        }

        return 1;
      }
    }, {
      key: "convert",
      value: function convert(amount, sourceUnit, targetUnit) {
        return amount * this.unitsPerInch(targetUnit) / this.unitsPerInch(sourceUnit);
      }
    }, {
      key: "getPixel",
      value: function getPixel(unit) {
        return this.convert(1, this.Pixel, unit);
      }
    }, {
      key: "getMillimeter",
      value: function getMillimeter(unit) {
        return this.convert(1, this.Millimeter, unit);
      }
    }, {
      key: "getStandardDivisions",
      value: function getStandardDivisions(unit) {
        if (unit == this.Inch) return 8;
        return 10;
      }
    }]);

    return GraphicsUnit;
  }();

  /**
  * @namespace MindFusion.Drawing
  */
  var DistanceToSegment = /*#__PURE__*/function () {
    function DistanceToSegment(p, a, b) {
      _classCallCheck(this, DistanceToSegment);

      this.p = p;
      this.a = a;
      this.b = b;
    } // Returns the distance from a point to a line segment.


    _createClass(DistanceToSegment, [{
      key: "distanceToSegment",
      value: function distanceToSegment() {
        return Math.sqrt(this.distanceToSegmentSquared());
      } // Returns the squared distance from a point to a line segment.

    }, {
      key: "distanceToSegmentSquared",
      value: function distanceToSegmentSquared() {
        if (this.a === this.b) return this.distanceSq(this.p, this.a);
        var dx = this.b.x - this.a.x;
        var dy = this.b.y - this.a.y;
        var dotProduct = (this.p.x - this.a.x) * dx + (this.p.y - this.a.y) * dy;
        if (dotProduct < 0) return this.distanceSq(this.a, this.p);
        dotProduct = (this.b.x - this.p.x) * dx + (this.b.y - this.p.y) * dy;
        if (dotProduct < 0) return this.distanceSq(this.b, this.p);
        return this.distanceToLineSquared(this.p, this.a, this.b);
      } // Calculates the square of the distance between the specified points.

    }, {
      key: "distanceSq",
      value: function distanceSq(pt1, pt2) {
        return (pt1.x - pt2.x) * (pt1.x - pt2.x) + (pt1.y - pt2.y) * (pt1.y - pt2.y);
      } // Returns the squared distance between the specified points.

    }, {
      key: "distanceToLineSquared",
      value: function distanceToLineSquared(p, a, b) {
        if (a === b) return this.distanceSq(p, a);
        var dx = b.x - a.x;
        var dy = b.y - a.y;
        var area = (p.y - a.y) * dx - (p.x - a.x) * dy;
        return area * area / (dx * dx + dy * dy);
      }
    }]);

    return DistanceToSegment;
  }();

  var Geometry = /*#__PURE__*/function () {
    function Geometry() {
      _classCallCheck(this, Geometry);
    }

    _createClass(Geometry, null, [{
      key: "cartesianToPolar",
      value:
      /**
      * Converts cartesian coordinates to the corresponding polar coordinates, 
      * using the specified point as a center of the coordinate system.
      * @param {Point} center The center of the coordinate system.
      * @param {Point} point The cartesian coordinate to convert.
      * @returns {PolarCoords} The converted coordinate.
      */
      function cartesianToPolar(center, point) {
        if (center == point) {
          return new PolarCoords(0, 0);
        }

        var dx = point.x - center.x;
        var dy = point.y - center.y;
        var r = Geometry.distance(center, point);
        var a = Math.atan(-dy / dx);
        if (dx < 0) a += Math.PI;
        return new PolarCoords(a, r);
      }
    }, {
      key: "cartesianToPolarDegrees",
      value: function cartesianToPolarDegrees(center, point) {
        var polar = Geometry.cartesianToPolar(center, point);
        polar.a = Geometry.radianToDegree(polar.a);
        return polar;
      }
      /**
      * Converts polar coordinates to the corresponding cartesian coordinates, 
      * using the specified point as a center of the coordinate system.
      * @param {Point} center The center of the coordinate system.
      * @param {PolarCoords | Number} polar The polar coordinate to convert.
      * @param {Number} [r] The polar coordinate to convert.
      * @returns {Point} The converted coordinate.
      */

    }, {
      key: "polarToCartesian",
      value: function polarToCartesian(center, polar, r) {
        if (!(polar instanceof PolarCoords)) {
          polar = new PolarCoords(polar, r);
        }

        if (polar.r == 0) return center;
        return {
          x: center.x + Math.cos(polar.a) * polar.r,
          y: center.y - Math.sin(polar.a) * polar.r
        };
      }
    }, {
      key: "polarToCartesianDegrees",
      value: function polarToCartesianDegrees(center, polar) {
        var polar2 = new PolarCoords(Geometry.degreeToRadian(polar.a), polar.r);
        return Geometry.polarToCartesian(center, polar2);
      }
    }, {
      key: "rotatePoint",
      value: function rotatePoint(point, pivot, angle) {
        var polar = Geometry.cartesianToPolar(pivot, point);
        polar.a += angle;
        return Geometry.polarToCartesian(pivot, polar);
      }
    }, {
      key: "distance",
      value: function distance(p1, p2) {
        var dx = p1.x - p2.x;
        var dy = p1.y - p2.y;
        return Math.sqrt(dx * dx + dy * dy);
      }
    }, {
      key: "radianToDegree",
      value: function radianToDegree(radian) {
        return radian * 180 / Math.PI;
      }
    }, {
      key: "degreeToRadian",
      value: function degreeToRadian(degree) {
        return degree * Math.PI / 180;
      }
    }, {
      key: "getBoundingBox",
      value: function getBoundingBox(points) {
        var xmin = Number.POSITIVE_INFINITY;
        var xmax = Number.NEGATIVE_INFINITY;
        var ymin = Number.POSITIVE_INFINITY;
        var ymax = Number.NEGATIVE_INFINITY;

        for (var i = 0; i < points.length; i++) {
          if (points[i].x < xmin) xmin = points[i].x;
          if (points[i].x > xmax) xmax = points[i].x;
          if (points[i].y < ymin) ymin = points[i].y;
          if (points[i].y > ymax) ymax = points[i].y;
        }

        return Rect.fromLTRB(xmin, ymin, xmax, ymax);
      }
    }, {
      key: "polylineIntersectsRect",
      value: function polylineIntersectsRect(points, rect) {
        // return true if any of the link points is contained within the rectangle
        for (var i = 0, l = points.length; i < l; i++) {
          if (rect.containsPoint(points[i])) {
            return true;
          }
        } // get the rect corners as an array of points


        var rectPoints = [];
        rectPoints.push(new Point(rect.x, rect.y));
        rectPoints.push(new Point(rect.right(), rect.y));
        rectPoints.push(new Point(rect.right(), rect.bottom()));
        rectPoints.push(new Point(rect.x, rect.bottom())); // check if a segment crosses any side of the rectangle

        for (var i = 0, n = points.length - 1; i < n; ++i) {
          for (var j = 0; j < 4; ++j) {
            var a1 = points[i];
            var a2 = points[i + 1];
            var r1 = rectPoints[j];
            var r2 = rectPoints[(j + 1) % 4];
            if (DrawingUtils.intersect(a1, a2, r1, r2)) return true;
          }
        }

        return false;
      }
    }, {
      key: "polylinesIntersect",
      value: function polylinesIntersect(points1, points2) {
        for (var i = 0; i < points1.length - 1; i++) {
          var a1 = points1[i];
          var a2 = points1[i + 1];

          for (var j = 0; j < points2.length - 1; j++) {
            var b1 = points2[j];
            var b2 = points2[j + 1];
            if (DrawingUtils.intersect(a1, a2, b1, b2)) return true;
          }
        }

        return false;
      }
    }, {
      key: "getEllipseIntr",
      value: function getEllipseIntr(rcBox, pt1, pt2) {
        var pt = pt2.clone();
        var rc = Rect.fromLTRB(pt1.x, pt1.y, pt2.x, pt2.y);
        var x1 = pt1.x;
        var y1 = pt1.y;
        var x2 = pt2.x;
        var y2 = pt2.y;

        if (Math.abs(x1 - x2) > 0.0001) {
          var cx = (rcBox.left() + rcBox.right()) / 2;
          var cy = (rcBox.top() + rcBox.bottom()) / 2;
          var ea = (rcBox.right() - rcBox.left()) / 2;
          var eb = (rcBox.bottom() - rcBox.top()) / 2;
          var a = (y1 - y2) / (x1 - x2);
          var b = (x1 * y2 - x2 * y1) / (x1 - x2);
          var A = eb * eb + a * a * ea * ea;
          var B = 2 * a * (b - cy) * ea * ea - 2 * cx * eb * eb;
          var C = eb * eb * cx * cx + ea * ea * (b - cy) * (b - cy) - ea * ea * eb * eb;
          var X1, X2, Y1, Y2;
          var D = Math.sqrt(B * B - 4 * A * C);
          X1 = (-B + D) / (2 * A);
          X2 = (-B - D) / (2 * A);
          Y1 = a * X1 + b;
          Y2 = a * X2 + b;
          if (y1 == y2) Y1 = Y2 = y1;
          pt.x = X1;
          pt.y = Y1;
          if (pt.x >= rc.left() && pt.x <= rc.right() && pt.y >= rc.top() && pt.y <= rc.bottom()) return pt;
          pt.x = X2;
          pt.y = Y2;
          if (pt.x >= rc.left() && pt.x <= rc.right() && pt.y >= rc.top() && pt.y <= rc.bottom()) return pt;
        } else {
          var cx = (rcBox.left() + rcBox.right()) / 2;
          var cy = (rcBox.top() + rcBox.bottom()) / 2;
          var ea = (rcBox.right() - rcBox.left()) / 2;
          var eb = (rcBox.bottom() - rcBox.top()) / 2;
          var X = x1;
          var Y1 = cy - Math.sqrt((1 - (X - cx) * (X - cx) / (ea * ea)) * eb * eb);
          var Y2 = cy + Math.sqrt((1 - (X - cx) * (X - cx) / (ea * ea)) * eb * eb);
          pt.x = X;
          pt.y = Y1;
          if (pt.x >= rc.left() && pt.x <= rc.right() && pt.y >= rc.top() && pt.y <= rc.bottom()) return pt;
          pt.x = X;
          pt.y = Y2;
          if (pt.x >= rc.left() && pt.x <= rc.right() && pt.y >= rc.top() && pt.y <= rc.bottom()) return pt;
        }

        return pt;
      }
    }, {
      key: "calcAngle",
      value: function calcAngle(s1p1, s1p2, s2p1, s2p2) {
        var theta1 = Math.atan2(s1p1.y - s1p2.y, s1p1.x - s1p2.x);
        var theta2 = Math.atan2(s2p1.y - s2p2.y, s2p1.x - s2p2.x);
        theta1 = 180 * theta1 / Math.PI;
        theta2 = 180 * theta2 / Math.PI;
        var angle = theta1 - theta2;
        if (angle < -180) angle = 360 + angle;
        if (angle > 180) angle = angle - 360;
        return angle;
      }
    }]);

    return Geometry;
  }();

  var PolarCoords = /*#__PURE__*/function () {
    function PolarCoords(a, r) {
      _classCallCheck(this, PolarCoords);

      this._a = a;
      this._r = r;
    }

    _createClass(PolarCoords, [{
      key: "a",
      get: function get() {
        return this._a;
      },
      set: function set(value) {
        this._a = value;
      }
    }, {
      key: "r",
      get: function get() {
        return this._r;
      },
      set: function set(value) {
        this._r = value;
      }
    }]);

    return PolarCoords;
  }();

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
  * @namespace MindFusion.Drawing
  */
  /**
  * @class Represents a color.
  */
  var Color = /** @class */ (function () {
      /**
       * Initializes a new instance of the Color class.
       * @param {String} value A string representation of the color.
       */
      function Color(value) {
          this.value = value;
          var rgb = Color.parse(value);
          this.R = rgb.red;
          this.G = rgb.green;
          this.B = rgb.blue;
          this.A = rgb.alpha;
          this.rgbValue = Color.rgbToString(rgb.red, rgb.green, rgb.blue, 1);
      }
      Color.prototype.toString = function () {
          return Color.rgbToString(this.R, this.G, this.B, this.A);
      };
      Color.fromArgb = function () {
          var params = [];
          for (var _i = 0; _i < arguments.length; _i++) {
              params[_i] = arguments[_i];
          }
          var r = params[0];
          var g = params[1];
          var b = params[2];
          var a = 1;
          if (params.length == 4) {
              r = params[1];
              g = params[2];
              b = params[3];
              a = params[0];
          }
          var value = Color.rgbToString(r, g, b, a);
          var color = new Color(value);
          return color;
      };
      Color.parse = function (value) {
          var colorRegEx = "^#{0,1}?[A-Fa-f0-9]{3,6}$";
          var colorString = value;
          var knownColor = Color.checkKnownColor(colorString);
          var rgb;
          if (knownColor)
              colorString = knownColor;
          if (colorString.match(colorRegEx)) {
              rgb = Color.hexToRgb(colorString);
              if (rgb) {
                  return rgb;
              }
          }
          else {
              var div = document.createElement('div');
              div.style.backgroundColor = colorString;
              var color = div.style.backgroundColor;
              rgb = Color.stringToRgb(color);
              if (rgb) {
                  return rgb;
              }
          }
          throw new Error("Unknown color code: " + value);
      };
      Color.checkKnownColor = function (value) {
          var colors = Color.knownColors;
          var v = value.toLowerCase();
          for (var key in colors) {
              if (v == key.toLowerCase()) {
                  return colors[key];
              }
          }
          return null;
      };
      Color.hexToRgb = function (value) {
          if (!value || value.length < 3 || value.length > 7)
              return;
          value = value.replace("#", "");
          // convert the hex values into rgb
          var r, g, b;
          var length = 2;
          //shorthand
          if (value.length == 3) {
              value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
          }
          // the allowed input string has length from 3 to 6 symbols
          // get the last 2 symbols, they form the blue color
          // and remove them from the hex-value.
          // get blue
          var v = value.substring(value.length - length);
          b = parseInt(v, 16);
          value = value.substring(0, value.length - length);
          // get green
          length = value.length == 1 ? 1 : 2;
          v = value.substring(value.length - length);
          value = value.substring(0, value.length - length);
          g = parseInt(v, 16);
          if (value.length == 0)
              r = 0;
          else
              r = parseInt(value, 16);
          return { red: r, green: g, blue: b, alpha: 1 };
      };
      Color.stringToRgb = function (value) {
          if (value.length == 0)
              return null;
          if (value.toLocaleLowerCase() == 'transparent')
              return { red: 0, green: 0, blue: 0, alpha: 0 };
          if (value.match(/(\d+(\.\d+)?%?)|(\.\d+)/g) == null)
              return null;
          var arr = value.match(/(\d+(\.\d+)?%?)|(\.\d+)/g) /*.split(", ")*/;
          if (arr.length != 3 && arr.length != 4)
              return null;
          var r = +arr[0];
          var g = +arr[1];
          var b = +arr[2];
          var a = (arr.length == 4) ? +arr[3] : 1;
          if ((r >= 0 && r <= 255) && (g >= 0 && g <= 255) && (b >= 0 && b <= 255) && (a >= 0 && a <= 1)) {
              return { red: r, green: g, blue: b, alpha: a };
          }
          return null;
      };
      Color.rgbToString = function (r, g, b, a) {
          if (r != undefined && g != undefined && b != undefined) {
              if (a == undefined) {
                  a = 1;
              }
              return DrawingUtils.formatString("rgba({0},{1},{2},{3})", r.toString(), g.toString(), b.toString(), a.toString());
          }
          return "rgba(0,0,0,1)";
      };
      Color.stringToHex = function (value) {
          var rgb = this.parse(value);
          if (rgb)
              return '#' + ("00" + rgb.red.toString(16)).slice(-2) +
                  ("00" + rgb.green.toString(16)).slice(-2) +
                  ("00" + rgb.blue.toString(16)).slice(-2);
          return null;
      };
      /**
       * The list of color names as defined by the CSS specification.
       */
      Color.knownColors = {
          AliceBlue: '#f0f8ff',
          AntiqueWhite: '#faebd7',
          Aqua: '#00ffff',
          Aquamarine: '#7fffd4',
          Azure: '#f0ffff',
          Beige: '#f5f5dc',
          Bisque: '#ffe4c4',
          Black: '#000000',
          BlanchedAlmond: '#ffebcd',
          Blue: '#0000ff',
          BlueViolet: '#8a2be2',
          Brown: '#a52a2a',
          BurlyWood: '#deb887',
          CadetBlue: '#5f9ea0',
          Chartreuse: '#7fff00',
          Chocolate: '#d2691e',
          Coral: '#ff7f50',
          CornflowerBlue: '#6495ed',
          Cornsilk: '#fff8dc',
          Crimson: '#dc143c',
          Cyan: '#00ffff',
          DarkBlue: '#00008b',
          DarkCyan: '#008b8b',
          DarkGoldenRod: '#b8860b',
          DarkGray: '#a9a9a9',
          DarkGrey: '#a9a9a9',
          DarkGreen: '#006400',
          DarkKhaki: '#bdb76b',
          DarkMagenta: '#8b008b',
          DarkOliveGreen: '#556b2f',
          DarkOrange: '#ff8c00',
          DarkOrchid: '#9932cc',
          DarkRed: '#8b0000',
          DarkSalmon: '#e9967a',
          DarkSeaGreen: '#8fbc8f',
          DarkSlateBlue: '#483d8b',
          DarkSlateGray: '#2f4f4f',
          DarkSlateGrey: '#2f4f4f',
          DarkTurquoise: '#00ced1',
          DarkViolet: '#9400d3',
          DeepPink: '#ff1493',
          DeepSkyBlue: '#00bfff',
          DimGray: '#696969',
          DimGrey: '#696969',
          DodgerBlue: '#1e90ff',
          Feldspar: '#d19275',
          FireBrick: '#b22222',
          FloralWhite: '#fffaf0',
          ForestGreen: '#228b22',
          Fuchsia: '#ff00ff',
          Gainsboro: '#dcdcdc',
          GhostWhite: '#f8f8ff',
          Gold: '#ffd700',
          GoldenRod: '#daa520',
          Gray: '#808080',
          Grey: '#808080',
          Green: '#008000',
          GreenYellow: '#adff2f',
          HoneyDew: '#f0fff0',
          HotPink: '#ff69b4',
          IndianRed: '#cd5c5c',
          Indigo: '#4b0082',
          Ivory: '#fffff0',
          Khaki: '#f0e68c',
          Lavender: '#e6e6fa',
          LavenderBlush: '#fff0f5',
          LawnGreen: '#7cfc00',
          LemonChiffon: '#fffacd',
          LightBlue: '#add8e6',
          LightCoral: '#f08080',
          LightCyan: '#e0ffff',
          LightGoldenRodYellow: '#fafad2',
          LightGray: '#d3d3d3',
          LightGrey: '#d3d3d3',
          LightGreen: '#90ee90',
          LightPink: '#ffb6c1',
          LightSalmon: '#ffa07a',
          LightSeaGreen: '#20b2aa',
          LightSkyBlue: '#87cefa',
          LightSlateBlue: '#8470ff',
          LightSlateGray: '#778899',
          LightSlateGrey: '#778899',
          LightSteelBlue: '#b0c4de',
          lightyellow: '#ffffe0',
          Lime: '#00ff00',
          LimeGreen: '#32cd32',
          Linen: '#faf0e6',
          Magenta: '#ff00ff',
          Maroon: '#800000',
          MediumAquaMarine: '#66cdaa',
          MediumBlue: '#0000cd',
          MediumOrchid: '#ba55d3',
          MediumPurple: '#9370d8',
          MediumSeaGreen: '#3cb371',
          MediumSlateBlue: '#7b68ee',
          MediumSpringGreen: '#00fa9a',
          MediumTurquoise: '#48d1cc',
          MediumVioletRed: '#c71585',
          MidnightBlue: '#191970',
          MintCream: '#f5fffa',
          MistyRose: '#ffe4e1',
          Moccasin: '#ffe4b5',
          NavajoWhite: '#ffdead',
          Navy: '#000080',
          OldLace: '#fdf5e6',
          Olive: '#808000',
          OliveDrab: '#6b8e23',
          Orange: '#ffa500',
          OrangeRed: '#ff4500',
          Orchid: '#da70d6',
          PaleGoldenRod: '#eee8aa',
          PaleGreen: '#98fb98',
          PaleTurquoise: '#afeeee',
          PaleVioletRed: '#d87093',
          PapayaWhip: '#ffefd5',
          PeachPuff: '#ffdab9',
          Peru: '#cd853f',
          Pink: '#ffc0cb',
          Plum: '#dda0dd',
          PowderBlue: '#b0e0e6',
          Purple: '#800080',
          Red: '#ff0000',
          RosyBrown: '#bc8f8f',
          RoyalBlue: '#4169e1',
          SaddleBrown: '#8b4513',
          Salmon: '#fa8072',
          SandyBrown: '#f4a460',
          SeaGreen: '#2e8b57',
          SeaShell: '#fff5ee',
          Sienna: '#a0522d',
          Silver: '#c0c0c0',
          SkyBlue: '#87ceeb',
          SlateBlue: '#6a5acd',
          SlateGray: '#708090',
          SlateGrey: '#708090',
          Snow: '#fffafa',
          SpringGreen: '#00ff7f',
          SteelBlue: '#4682b4',
          Tan: '#d2b48c',
          Teal: '#008080',
          Thistle: '#d8bfd8',
          Tomato: '#ff6347',
          Turquoise: '#40e0d0',
          Violet: '#ee82ee',
          VioletRed: '#d02090',
          Wheat: '#f5deb3',
          White: '#ffffff',
          WhiteSmoke: '#f5f5f5',
          Yellow: '#ffff00',
          YellowGreen: '#9acd32',
          Transparent: 'rgba(255,255,255,0.0)'
      };
      return Color;
  }());

  /**
  * @class Represents a brush.
  * @property {Color} color Gets or sets the color of this Brush object.
  */
  var Brush = /** @class */ (function () {
      /**
       * Initializes a new instance of the Brush class.
       * @param {Color | string} color The color of this brush.
       */
      function Brush(color) {
          if (color instanceof Color)
              this.m_color = color;
          else
              this.m_color = new Color(color);
      }
      /**
       * Creates a copy of this brush.
       * @returns {Brush} The copy of this brush.
       */
      Brush.prototype.clone = function () {
          return new Brush(this.color);
      };
      /**
       * Applies the brush properties to a CanvasRenderingContext2D drawing object.
       * @param {CanvasRenderingContext2D} context The CanvasRenderingContext2D drawing object.
       */
      Brush.prototype.apply = function (context, bounds) {
          context.fillStyle = this.color.value;
          //todo: investigate bounds
      };
      /**
       * Returns a JSON object describing this brush.
       * @returns {Object} The object describing this brush.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      Brush.prototype.toObject = function () {
          return { type: "SolidBrush", color: this.color.value };
      };
      /**
       * Returns a Brush from a JSON object or string describing this brush.
       * @returns {Brush} The brush object.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      Brush.fromObject = function (obj) {
          if (obj == null)
              return null;
          if (obj instanceof String)
              return new Brush(obj);
          if (obj.type) {
              if (obj.type == "SolidBrush")
                  return new Brush(obj.color);
              else if (obj.type == "LinearGradientBrush")
                  return new LinearGradientBrush(obj.color1, obj.color2, obj.angle);
          }
          return new Brush("black");
      };
      /**
      * Determines whether the specified object is equal to this Brush.
      * @param {Object} The object to compare with.
      * @returns {Boolean} true if the specified object is equal to this Brush; otherwise, false.
      */
      Brush.prototype.equals = function (obj) {
          if (obj instanceof Brush)
              return obj == this;
          if (obj.type && obj.type == "SolidBrush")
              return this.color == obj.color;
          return false;
      };
      Object.defineProperty(Brush.prototype, "color", {
          /**
           * Gets the color of this brush.
           * @returns {Color} The color of this brush.
           */
          get: function () { return this.m_color; },
          /**
           * Sets the color of this brush.
           * @param {Color} value The color of this brush.
           */
          set: function (value) { this.m_color = value; },
          enumerable: false,
          configurable: true
      });
      return Brush;
  }());
  /**
  * @class Represents a linear gradient brush.
  * @property {Color} startColor Gets or sets the start color of the gradient.
  * @property {Color} endColor Gets or sets the end color of the gradient.
  * @property {Number} angle Gets or sets angle of gradient rotation.
  */
  var LinearGradientBrush = /** @class */ (function (_super) {
      __extends(LinearGradientBrush, _super);
      /**
       * Initializes a new instance of the Brush class.
       * @param {Color | string} startColor The starting color of the gradient.
           * @param {Color | string} endColor The ending color of the gradient.
       * @param {Number} [angle] The angle of the gradient.
       * @param {Rect} [bounds] The bounds of the gradient.
       */
      function LinearGradientBrush(startColor, endColor, angle, bounds) {
          var _this = _super.call(this, startColor) || this;
          if (startColor instanceof Color)
              _this.m_startColor = startColor;
          else
              _this.m_startColor = new Color(startColor);
          if (endColor instanceof Color)
              _this.m_endColor = endColor;
          else
              _this.m_endColor = new Color(endColor);
          _this.m_angle = angle;
          _this.m_bounds = bounds;
          return _this;
          //ControlUtils.registerClass(this, "LinearGradientBrush");
      }
      /**
       * Creates a copy of this brush.
       * @returns {LinearGradientBrush} The copy of this brush.
       */
      LinearGradientBrush.prototype.clone = function () {
          return new LinearGradientBrush(this.startColor, this.endColor, this.angle, this.m_bounds);
      };
      /**
       * Applies the brush properties to a CanvasRenderingContext2D drawing object.
       * @param {CanvasRenderingContext2D} context The CanvasRenderingContext2D drawing object.
       * @param {Rect} bounds The bounds of the gradient.
       */
      LinearGradientBrush.prototype.apply = function (context, bounds) {
          if (this.m_bounds)
              bounds = this.m_bounds;
          var x1 = bounds.x;
          var y1 = bounds.y + bounds.height / 2;
          var x2 = bounds.x + bounds.width;
          var y2 = bounds.y + bounds.height / 2;
          if (this.m_angle) {
              // Recalculate start and end point to accommodate for the brush angle;
              // ignore the brush start/end points if they were specified
              if (this.m_angle === 180) {
                  x1 = bounds.x + bounds.width / 2;
                  y1 = bounds.y + bounds.height / 2;
                  x2 = bounds.x;
                  y2 = bounds.y + bounds.height / 2;
              }
              else if (this.m_angle === 90) {
                  x1 = bounds.x + bounds.width / 2;
                  y1 = bounds.y;
                  x2 = bounds.x + bounds.width / 2;
                  y2 = bounds.y + bounds.height;
              }
              else if (this.m_angle === 270) {
                  x1 = bounds.x + bounds.width / 2;
                  y1 = bounds.y + bounds.height;
                  x2 = bounds.x + bounds.width / 2;
                  y2 = bounds.y;
              }
              else {
                  // Normalize
                  var center = new Point(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
                  var angle = this.m_angle;
                  var diff;
                  angle = ((angle % 360) + 360) % 360;
                  if (angle >= 0 && angle < 90) {
                      var a1 = Geometry.cartesianToPolarDegrees(center, bounds.topRight()).a;
                      diff = angle - a1;
                  }
                  else if (angle >= 90 && angle < 180) {
                      var a1 = Geometry.cartesianToPolarDegrees(center, bounds.topLeft()).a;
                      diff = angle - a1;
                  }
                  else if (angle >= 180 && angle < 270) {
                      var a1 = Geometry.cartesianToPolarDegrees(center, bounds.bottomLeft()).a;
                      diff = angle - a1;
                  }
                  else {
                      var a1 = Geometry.cartesianToPolarDegrees(center, bounds.bottomRight()).a;
                      diff = angle - a1;
                  }
                  var r = Math.sqrt(bounds.width * bounds.width / 4 + bounds.height * bounds.height / 4);
                  if (diff !== 0) {
                      r = r * Math.sin(Geometry.degreeToRadian(90 - Math.abs(diff)));
                  }
                  var start = Geometry.polarToCartesian(center, angle, r);
                  var end = Geometry.polarToCartesian(center, angle - 180, r);
                  x1 = start.x;
                  y1 = start.y;
                  x2 = end.x;
                  y2 = end.y;
              }
          }
          var b = context.createLinearGradient(x1, y1, x2, y2);
          if (this.m_colorStops) ;
          else {
              b.addColorStop(0, this.startColor.value);
              b.addColorStop(1, this.endColor.value);
          }
          context.fillStyle = b;
      };
      /**
       * Returns a JSON object describing this brush.
       * @returns {Object} The object describing this brush.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      LinearGradientBrush.prototype.toObject = function () {
          return { type: "LinearGradientBrush", color1: this.startColor.value, color2: this.endColor.value, angle: this.angle };
      };
      /**
       * Returns a LinearGradientBrush from a JSON object or string describing this brush.
       * @returns {LinearGradientBrush} The brush object.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      LinearGradientBrush.fromObject = function (obj) {
          if (obj == null)
              return null;
          if (obj.type && obj.type == "LinearGradientBrush")
              return new LinearGradientBrush(obj.color1, obj.color2, obj.angle);
          return _super.fromObject.call(this, obj);
      };
      /**
      * Determines whether the specified object is equal to this LinearGradientBrush.
      * @param {Object} The object to compare with.
      * @returns {Boolean} true if the specified object is equal to this LinearGradientBrush; otherwise, false.
      */
      LinearGradientBrush.prototype.equals = function (obj) {
          if (obj instanceof LinearGradientBrush)
              return obj == this;
          if (obj.type && obj.type == "LinearGradientBrush")
              return this.startColor.value == obj.color1 && this.endColor.value == obj.color2 && this.angle == obj.angle;
          return false;
      };
      Object.defineProperty(LinearGradientBrush.prototype, "startColor", {
          /**
           * Gets the starting color of the gradient.
           * @returns {Color} The starting color of the gradient.
           */
          get: function () { return this.m_startColor; },
          /**
           * Sets the starting color of the gradient.
           * @param {Color} value The starting color of the gradient.
           */
          set: function (value) { this.m_startColor = value; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(LinearGradientBrush.prototype, "endColor", {
          /**
           * Gets the ending color of the gradient.
           * @returns {Color} The ending color of the gradient.
           */
          get: function () { return this.m_endColor; },
          /**
           * Sets the ending color of the gradient.
           * @param {Color} value The ending color of the gradient.
           */
          set: function (value) { this.m_endColor = value; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(LinearGradientBrush.prototype, "angle", {
          /**
           * Gets the angle of the gradient.
           * @returns {Color} The angle of the gradient.
           */
          get: function () { return this.m_angle; },
          /**
           * Sets the angle of the gradient.
           * @param {Color} value The angle of the gradient.
           */
          set: function (value) { this.m_angle = value; },
          enumerable: false,
          configurable: true
      });
      return LinearGradientBrush;
  }(Brush));

  /**
   * @class Contains drawing-related helper functions.
   */

  var DrawingUtils = /*#__PURE__*/function () {
    function DrawingUtils() {
      _classCallCheck(this, DrawingUtils);
    }

    _createClass(DrawingUtils, null, [{
      key: "getLineWidth",
      value: function getLineWidth(context, strokeThickness) {
        if (DrawingUtils.pixelThickness) {
          var unitScale = GraphicsUnit.getPixel(context._mf_measureUnit);
          var thickness = 1 / context._mf_scale;
          if (strokeThickness > 0) thickness = strokeThickness * unitScale;
        } else {
          var thickness = 1 / context._mf_scale;
          if (strokeThickness > 0) thickness = strokeThickness;
        }

        if (strokeThickness == 0 && context._mf_strokeScale != undefined) {
          return thickness * context._mf_strokeScale;
        }

        return thickness;
      }
    }, {
      key: "applyLineWidth",
      value: function applyLineWidth(context, strokeThickness) {
        var thickness = DrawingUtils.getLineWidth(context, strokeThickness);
        context.lineWidth = thickness;
      }
    }, {
      key: "applyLineDash",
      value: function applyLineDash(context, strokeThickness, strokeDashStyle, strokeDashArray, strokeDashOffset) {
        var thickness = DrawingUtils.getLineWidth(context, strokeThickness);

        if (strokeDashStyle == DashStyle.Custom) {
          var dashArray = strokeDashArray.map(function (p) {
            return p * thickness;
          });
          context.setLineDash(dashArray);
        } else DashStyle.apply(context, strokeDashStyle);

        context.lineDashOffset = strokeDashOffset * thickness;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getRectPtPercent",
      value: function getRectPtPercent(point, rect) {
        var p1 = new Point(50, 50);

        if (rect.width > 0 && rect.height > 0) {
          p1.x = (point.x - rect.x) * 100 / rect.width;
          p1.y = (point.y - rect.y) * 100 / rect.height;
        }

        return p1;
      }
      /**
      * Returns the smallest possible rectangle containing both of the specified rectangles.
      * @param {Rect} rect1 The first rectangle.
      * @param {Rect} rect2 The second rectangle.
      * @returns {Rect} A Rect instance that represents the union of the specified arguments.
      */

    }, {
      key: "unionRects",
      value: function unionRects(rect1, rect2) {
        if (rect1.width === 0 || rect1.height === 0) {
          return rect2;
        }

        return rect1.union(rect2);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "normalizeRect",
      value: function normalizeRect(rect) {
        var temp = new Rect(0, 0, 0, 0);
        temp.x = Math.min(rect.x, rect.right());
        temp.width = Math.abs(rect.width);
        temp.y = Math.min(rect.y, rect.bottom());
        temp.height = Math.abs(rect.height);
        return temp;
      }
      /**
      * Creates and returns an enlarged copy of a Rect instance.
      * @param {Rect} rect The Rect instance to inflate.
      * @param {Number} x The amount to inflate horizontally.
      * @param {Number} y The amount to inflate vertically.
      * @returns {Rect} The inflated Rect.
      */

    }, {
      key: "inflate",
      value: function inflate(rect, x, y) {
        if (rect.width + 2 * x < 0) {
          x = -rect.width / 2;
        }

        if (rect.height + 2 * y < 0) {
          y = -rect.height / 2;
        }

        return new Rect(rect.x - x, rect.y - y, rect.width + 2 * x, rect.height + 2 * y);
      }
      /**
      * Calculates the shortest distance from the specified point to the specified line. 
      */

    }, {
      key: "distToLine",
      value: function distToLine(point, p1, p2) {
        var d = new DistanceToSegment(point, p1, p2);
        return d.distanceToSegment();
      }
      /**
      * Calculates the shortest distance from the specified point to the specified polyline, 
      * also returning the index of the segment the point is closest to.
      */

    }, {
      key: "distToPolyline",
      value: function distToPolyline(point, ppoints, npoints, refSegment) {
        var minDistSquared = Number.MAX_VALUE;
        if (refSegment) refSegment.value = 0;

        for (var s = 0; s < npoints - 1; ++s) {
          var p1 = ppoints[s];
          var p2 = ppoints[s + 1];
          var d = new DistanceToSegment(point, p1, p2);
          var distSquared = d.distanceToSegmentSquared();

          if (distSquared < minDistSquared) {
            minDistSquared = distSquared;
            if (refSegment) refSegment.value = s;
          }
        }

        return Math.sqrt(minDistSquared);
      }
    }, {
      key: "distToBezier",
      value: function distToBezier(pt, bezier, refSegment) {
        var nPoints = bezier.length;
        var nSplineNum = Math.floor(nPoints / 3);
        var bestDistance = Number.MAX_VALUE;

        for (var nSpline = 0; nSpline < nSplineNum; ++nSpline) {
          var x0 = bezier[nSpline * 3 + 0].x;
          var y0 = bezier[nSpline * 3 + 0].y;
          var x1 = bezier[nSpline * 3 + 1].x;
          var y1 = bezier[nSpline * 3 + 1].y;
          var x2 = bezier[nSpline * 3 + 2].x;
          var y2 = bezier[nSpline * 3 + 2].y;
          var x3 = bezier[nSpline * 3 + 3].x;
          var y3 = bezier[nSpline * 3 + 3].y;
          var a3 = (x3 - x0 + 3 * (x1 - x2)) / 8;
          var b3 = (y3 - y0 + 3 * (y1 - y2)) / 8;
          var a2 = (x3 + x0 - x1 - x2) * 3 / 8;
          var b2 = (y3 + y0 - y1 - y2) * 3 / 8;
          var a1 = (x3 - x0) / 2 - a3;
          var b1 = (y3 - y0) / 2 - b3;
          var a0 = (x3 + x0) / 2 - a2;
          var b0 = (y3 + y0) / 2 - b2;
          var x4 = pt.x;
          var y4 = pt.y;
          var s1,
              s = 0,
              u1,
              u2,
              z = 0,
              z1,
              z2;
          s1 = 0;
          u2 = u1 = -1.0;
          z1 = z2 = 0;
          var stepsize = 2.0 / 9;
          var u = 0;

          for (u = -1.0; u < 1.0; u += stepsize) {
            var _DrawingUtils$calcBez = DrawingUtils.calcBezierCoef(a0, a1, a2, a3, b0, b1, b2, b3, u, s, z, x4, y4);

            var _DrawingUtils$calcBez2 = _slicedToArray(_DrawingUtils$calcBez, 13);

            a0 = _DrawingUtils$calcBez2[0];
            a1 = _DrawingUtils$calcBez2[1];
            a2 = _DrawingUtils$calcBez2[2];
            a3 = _DrawingUtils$calcBez2[3];
            b0 = _DrawingUtils$calcBez2[4];
            b1 = _DrawingUtils$calcBez2[5];
            b2 = _DrawingUtils$calcBez2[6];
            b3 = _DrawingUtils$calcBez2[7];
            u = _DrawingUtils$calcBez2[8];
            s = _DrawingUtils$calcBez2[9];
            z = _DrawingUtils$calcBez2[10];
            x4 = _DrawingUtils$calcBez2[11];
            y4 = _DrawingUtils$calcBez2[12];

            if (Math.abs(s) < 0.00001) {
              u1 = u;
              z1 = z;
              s1 = s;
              break;
            }

            if (Math.abs(u + 1.0) < 0.00001) {
              u1 = u;
              z1 = z;
              s1 = s;
            }

            if (s < s1) {
              u1 = u;
              z1 = z;
              s1 = s;
            }
          }

          if (Math.abs(s1) > 0.00001) {
            u = u1 + stepsize;
            if (u > 1.0) u = 1.0 - stepsize;

            for (var cnt = 0; cnt < 20; cnt++) {
              var _DrawingUtils$calcBez3 = DrawingUtils.calcBezierCoef(a0, a1, a2, a3, b0, b1, b2, b3, u, s, z, x4, y4);

              var _DrawingUtils$calcBez4 = _slicedToArray(_DrawingUtils$calcBez3, 13);

              a0 = _DrawingUtils$calcBez4[0];
              a1 = _DrawingUtils$calcBez4[1];
              a2 = _DrawingUtils$calcBez4[2];
              a3 = _DrawingUtils$calcBez4[3];
              b0 = _DrawingUtils$calcBez4[4];
              b1 = _DrawingUtils$calcBez4[5];
              b2 = _DrawingUtils$calcBez4[6];
              b3 = _DrawingUtils$calcBez4[7];
              u = _DrawingUtils$calcBez4[8];
              s = _DrawingUtils$calcBez4[9];
              z = _DrawingUtils$calcBez4[10];
              x4 = _DrawingUtils$calcBez4[11];
              y4 = _DrawingUtils$calcBez4[12];
              if (Math.abs(s) < 0.00001) break;
              if (Math.abs(z) < 0.00001) break;
              u2 = u;
              z2 = z;
              var temp = z2 - z1;
              if (Math.abs(temp) > 0.00001) u = (z2 * u1 - z1 * u2) / temp;else u = (u1 + u2) / 2;
              if (u > 1.0) u = 1.0;else if (u < -1.0) u = -1.0;
              if (Math.abs(u - u2) < 0.0001) break;
              u1 = u2;
              z1 = z2;
            }
          }

          var distance = Math.sqrt(s);

          if (bestDistance > distance) {
            bestDistance = distance;
            refSegment.value = nSpline;
            if (bestDistance == 0) return 0;
          }
        }

        return bestDistance;
      }
    }, {
      key: "calcBezierCoef",
      value: function calcBezierCoef(a0, a1, a2, a3, b0, b1, b2, b3, u, s, z, x4, y4) {
        var x = a0 + u * (a1 + u * (a2 + u * a3));
        var y = b0 + u * (b1 + u * (b2 + u * b3));
        var dx4 = x - x4;
        var dy4 = y - y4;
        var dx = a1 + u * (2 * a2 + 3 * u * a3);
        var dy = b1 + u * (2 * b2 + 3 * u * b3);
        z = dx * dx4 + dy * dy4;
        s = dx4 * dx4 + dy4 * dy4;
        return [a0, a1, a2, a3, b0, b1, b2, b3, u, s, z, x4, y4];
      }
      /**
       * Returns the middle point of the segment defined by the specified points.
      */

    }, {
      key: "midPoint",
      value: function midPoint(pt1, pt2) {
        return new Point((pt1.x + pt2.x) / 2, (pt1.y + pt2.y) / 2);
      }
      /**
      * Determines whether the specified line segments intersect.
      * @param {Point} p1 The start of the first line segment.
      * @param {Point} p2 The end of the first line segment.
      * @param {Point} p3 The start of the second line segment.
      * @param {Point} p4 The end of the second line segment.
      * @returns {Boolean} true if the segments intersect, false if not.
      */

    }, {
      key: "intersect",
      value: function intersect(p1, p2, p3, p4) {
        return this.ccw(p1, p2, p3) * this.ccw(p1, p2, p4) <= 0 && this.ccw(p3, p4, p1) * this.ccw(p3, p4, p2) <= 0;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "ccw",
      value: function ccw(p0, p1, p2) {
        var dx1, dx2;
        var dy1, dy2;
        dx1 = p1.x - p0.x;
        dx2 = p2.x - p0.x;
        dy1 = p1.y - p0.y;
        dy2 = p2.y - p0.y;
        return dx1 * dy2 > dy1 * dx2 ? 1 : -1;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getIntersectionPoint",
      value: function getIntersectionPoint(m1, m2, n1, n2) {
        if (m1.x == m2.x && n1.x == n2.x) return undefined; // check if the first line is vertical

        if (m1.x == m2.x) {
          var a = (n1.y - n2.y) / (n1.x - n2.x);
          var b = (n1.x * n2.y - n2.x * n1.y) / (n1.x - n2.x);
          return new Point(m1.x, a * m1.x + b);
        } // check if the second line is vertical


        if (n1.x == n2.x) {
          if (m1.y == m2.y) return new Point(n1.x, m1.y);
          var a = (m1.y - m2.y) / (m1.x - m2.x);
          var b = (m1.x * m2.y - m2.x * m1.y) / (m1.x - m2.x);
          return new Point(n1.x, a * n1.x + b);
        }

        var a1 = (m1.y - m2.y) / (m1.x - m2.x);
        var b1 = (m1.x * m2.y - m2.x * m1.y) / (m1.x - m2.x);
        var a2 = (n1.y - n2.y) / (n1.x - n2.x);
        var b2 = (n1.x * n2.y - n2.x * n1.y) / (n1.x - n2.x);
        if (a1 == a2) return undefined;
        var res = new Point((b2 - b1) / (a1 - a2), a1 * (b2 - b1) / (a1 - a2) + b1);
        if (m1.y == m2.y) res.y = m1.y;
        return res;
      }
      /**
      * Checks whether the segments defined by the specified point pairs intersect and returns the intersection point.
      * @param {Point} p1 The start of the first segment.
      * @param {Point} p2 The end of the first segment.
      * @param {Point} p3 The start of the second segment.
      * @param {Point} p4 The end of the second segment.
      * @returns {Boolean} true if the segments intersect, false if not.
      */

    }, {
      key: "getSegmentIntersection",
      value: function getSegmentIntersection(s1, s2, l1, l2) {
        var pt = DrawingUtils.getIntersectionPoint(s1, s2, l1, l2);
        if (!pt) return pt; // Do not compare to 0 but to a small Real number,
        // because what's 0 in debug builds seems to result
        // in 2.XXXXXE-5 in release builds

        var p1 = (pt.x - s1.x) * (pt.x - s2.x);
        var p2 = (pt.y - s1.y) * (pt.y - s2.y);
        if (p1 > 0.0001 || p2 > 0.0001) return undefined;
        var pl1 = (pt.x - l1.x) * (pt.x - l2.x);
        var pl2 = (pt.y - l1.y) * (pt.y - l2.y);
        if (pl1 > 0.0001 || pl2 > 0.0001) return undefined;
        return pt;
      }
      /**
      * Checks whether the specified rectangle contains the specified point.
      * @param {Point} point The point to check.
      * @param {Array} polygon An array with the points that define the polygon.
      * @returns {Boolean} true if the polygon contains the specified point, false if not.
      */

    }, {
      key: "pointInPolygon",
      value: function pointInPolygon(point, polygon) {
        var crossings = 0;
        polygon = polygon.slice(0); // make point the center of coordinate system

        for (var i = 0; i < polygon.length; ++i) {
          polygon[i].x -= point.x;
          polygon[i].y -= point.y;
        } // count the number of segments that cross x axis


        for (var i = 0; i < polygon.length; ++i) {
          var j = (i + 1) % polygon.length;

          if (polygon[i].y > 0 && polygon[j].y <= 0 || polygon[j].y > 0 && polygon[i].y <= 0) {
            var x = (polygon[i].x * polygon[j].y - polygon[j].x * polygon[i].y) / (polygon[j].y - polygon[i].y);
            if (x > 0) crossings++;
          }
        }

        return crossings % 2 == 1;
      }
      /**
      * Checks whether the specified ellipse contains the specified point.
      * @param {Point} point The point to check.
      * @param {Rect} rect The bounds of the ellipse.
      * @returns {Boolean} true if the ellipse contains the specified point, false if not.
      */

    }, {
      key: "pointInEllipse",
      value: function pointInEllipse(point, rect) {
        var rct = this.normalizeRect(rect); // Determine radii

        var a = (rct.right() - rct.left()) / 2;
        var b = (rct.bottom() - rct.top()) / 2; // Determine x, y

        var x = point.x - (rct.left() + rct.right()) / 2;
        var y = point.y - (rct.top() + rct.bottom()) / 2; // Apply ellipse formula

        return x * x / (a * a) + y * y / (b * b) <= 1;
      }
      /**
      * Checks whether the specified circle contains the specified point.
      * @param {Point} point The point to check.
      * @param {Point} center The center of the circle.
      * @param {Number} radius The radius of the circle.
      * @returns {Boolean} true if the circle contains the specified point, false if not.
      */

    }, {
      key: "pointInCircle",
      value: function pointInCircle(point, center, radius) {
        var dist_points = (point.x - center.x) * (point.x - center.x) + (point.y - center.y) * (point.y - center.y);
        radius *= radius;

        if (dist_points < radius) {
          return true;
        }

        return false;
      }
      /**
      * Calculates the bounding rect of the specified polyline.
      * @param {Array} points An array of points.
      * @returns {Rect} The bounding rect.
      */

    }, {
      key: "getPointsBounds",
      value: function getPointsBounds(points) {
        var p1 = points[0];
        var p2 = points[points.length - 1];
        var l = Math.min(p1.x, p2.x);
        var r = Math.max(p1.x, p2.x);
        var t = Math.min(p1.y, p2.y);
        var b = Math.max(p1.y, p2.y); // calculate the bounds of the bounding rect

        for (var i = 1; i < points.length - 1; ++i) {
          l = Math.min(l, points[i].x);
          t = Math.min(t, points[i].y);
          r = Math.max(r, points[i].x);
          b = Math.max(b, points[i].y);
        }

        return new Rect(l, t, r - l, b - t);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getPolygonIntersection",
      value: function getPolygonIntersection(points, org, end, result) {
        var currentDistanceSq,
            currentIntersection,
            nearestDistanceSq = Number.MAX_VALUE;

        for (var i = 0; i < points.length; i++) {
          currentIntersection = DrawingUtils.getSegmentIntersection(points[i], points[(i + 1) % points.length], org, end);

          if (currentIntersection) {
            currentDistanceSq = DrawingUtils.DistanceSq(currentIntersection, end);

            if (currentDistanceSq < nearestDistanceSq) {
              nearestDistanceSq = currentDistanceSq;
              result.x = currentIntersection.x;
              result.y = currentIntersection.y;
            }
          }
        }

        return nearestDistanceSq < Number.MAX_VALUE;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getClosestSegmentPoint",
      value: function getClosestSegmentPoint(p, a, b) {
        if (a.equals(b)) return a;
        var dx = b.x - a.x;
        var dy = b.y - a.y;
        var dotProduct = (p.x - a.x) * dx + (p.y - a.y) * dy;
        if (dotProduct < 0) return a;
        dotProduct = (b.x - p.x) * dx + (b.y - p.y) * dy;
        if (dotProduct < 0) return b;
        var lf = DrawingUtils.getLeftVector({
          x: a.x - b.x,
          y: a.y - b.y
        });
        var n = new Point(p.x + lf.x, p.y + lf.y);
        return DrawingUtils.getIntersectionPoint(a, b, p, n);
      }
    }, {
      key: "pointAlongLengthPos",
      value: function pointAlongLengthPos(lengthPos, segments) {
        var Epsilon = 0.00000001;
        var totalLength = 0;

        for (var i = 0; i < segments.length - 1; ++i) {
          var point1 = segments[i];
          var point2 = segments[i + 1];
          var segmentLength = point1.distance(point2);

          if (totalLength + segmentLength >= lengthPos) {
            if (segmentLength < Epsilon) return point1.clone(); // the wanted point is in current segment

            var normalX = (point2.x - point1.x) / segmentLength;
            var normalY = (point2.y - point1.y) / segmentLength;
            var pointOffset = lengthPos - totalLength;
            return new Point(point1.x + normalX * pointOffset, point1.y + normalY * pointOffset);
          }

          totalLength += segmentLength;
        }

        return segments[0];
      }
    }, {
      key: "pointAlongLength",
      value: function pointAlongLength(lengthFactor, segments) {
        var lengthPos = lengthFactor * DrawingUtils.getLength(segments);
        return this.pointAlongLengthPos(lengthPos, segments);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getLength",
      value: function getLength(segments) {
        var total = 0;

        for (var i = 0; i < segments.length - 1; ++i) {
          var point1 = segments[i];
          var point2 = segments[i + 1];
          total += point1.distance(point2);
        }

        return total;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getLeftVector",
      value: function getLeftVector(vector) {
        return {
          x: vector.y,
          y: -vector.x
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "symmetricPoint",
      value: function symmetricPoint(point, pivot) {
        var p = new Point(pivot.x - point.x, pivot.y - point.y);
        var pp = new Point(p.x + pivot.x, p.y + pivot.y);
        return pp;
      }
      /**
      * Checks if the specified rectangle and circle intersect.
      * @param {Point} point The center of the circle.
      * @param {Rect} rect The rectangle.
      * @param {Number} rad The radius of the circle.
      * @returns {Boolean} true if the rectangle and the circle intersect; otherwise, false.
      */

    }, {
      key: "checkIntersect",
      value: function checkIntersect(point, rect, rad) {
        var leftX = rect.x - point.x;
        var rightX = rect.right() - point.x;
        var topY = rect.y - point.y;
        var bottomY = rect.bottom() - point.y;

        if (rightX < 0) {
          if (topY > 0) //rect is SW from origin
            {
              return rightX * rightX + topY * topY < rad * rad;
            } else if (bottomY < 0) //rect is NW from origin
            {
              return rightX * rightX + bottomY * bottomY < rad * rad;
            } else //rect is W from circle
            {
              return Math.abs(rightX) < rad;
            }
        } else if (leftX > 0) {
          if (topY > 0) // rect is SE from origin
            {
              return leftX * leftX + topY * topY < rad * rad;
            } else if (bottomY < 0) //rect is NE from origin
            {
              return leftX * leftX + bottomY * bottomY < rad * rad;
            } else //rect is E from circle
            {
              return Math.abs(leftX) < rad;
            }
        } else {
          if (topY > 0) //rect is S from circle
            {
              return Math.abs(topY) < rad;
            } else if (bottomY < 0) // rect is N from circle
            {
              return Math.abs(bottomY) < rad;
            } else // rect contains origin
            {
              return true;
            }
        }
      }
      /**
      * Calculates the minimum distance between a given point and a given rectangle.
      * @param {Point} point The point.
      * @param {Rect} rect The rectangle.
      * @returns {Number} The minimum distance.
      */

    }, {
      key: "minDistToRect",
      value: function minDistToRect(point, rect) {
        var nearest = DrawingUtils.distToRectPoint(point, rect);
        return Point.distance(point, nearest);
      }
      /**
      * Returns the point that lies on the outline of a rectangle and is nearest to the given point.
      * @param {Point} point The point to consider.
      * @param {Rect} rect The rectangle to consider.
      * @returns {Number} The nearest point.
      */

    }, {
      key: "distToRectPoint",
      value: function distToRectPoint(point, rect) {
        return new Point(DrawingUtils.distToRectSelect(point.x, rect.x, rect.right()), DrawingUtils.distToRectSelect(point.y, rect.y, rect.bottom()));
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "distToRectSelect",
      value: function distToRectSelect(pointX, rectX1, rectX2) {
        var closer, farther;
        var r = DrawingUtils.closer(pointX, rectX1, rectX2, closer, farther);
        closer = r.a;
        farther = r.b;

        if (DrawingUtils.betweenOrEqual(pointX, closer, farther)) {
          return pointX; // the distance point dimension is inside the segment
        } else {
          return closer; // the distance point dimension is at the edge
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "equalEpsilon",
      value: function equalEpsilon(f1, f2) {
        return Math.abs(f1 - f2) < 0.00001;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "pointEqualEpsilon",
      value: function pointEqualEpsilon(p1, p2) {
        return DrawingUtils.equalEpsilon(p1.x, p2.x) && DrawingUtils.equalEpsilon(p1.y, p2.y);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "mid",
      value: function mid(point1, point2) {
        return new Point((point1.x + point2.x) / 2, (point1.y + point2.y) / 2);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "closer",
      value: function closer(pivot, choice1, choice2, _closer, farther) {
        var r = DrawingUtils.sort(choice1, choice2);
        choice1 = r.a;
        choice2 = r.b;
        var choice1Closer;

        if (pivot < choice1) {
          choice1Closer = true;
        } else if (pivot > choice2) {
          choice1Closer = false;
        } else {
          choice1Closer = pivot - choice1 < choice2 - pivot;
        }

        if (choice1Closer) {
          _closer = choice1;
          farther = choice2;
        } else {
          _closer = choice2;
          farther = choice1;
        }

        return {
          a: _closer,
          b: farther
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "swap",
      value: function swap(a, b) {
        var tmp = a;
        a = b;
        b = tmp;
        return {
          a: a,
          b: b
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "sort",
      value: function sort(a, b) {
        if (b < a) {
          var r = DrawingUtils.swap(a, b);
          a = r.a;
          b = r.b;
        }

        return {
          a: a,
          b: b
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "betweenOrEqual",
      value: function betweenOrEqual(n, boundary1, boundary2) {
        var r = DrawingUtils.sort(boundary1, boundary2);
        boundary1 = r.a;
        boundary2 = r.b;
        return DrawingUtils.betweenOrEqualSorted(n, boundary1, boundary2);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "betweenOrEqualSorted",
      value: function betweenOrEqualSorted(n, boundary1, boundary2) {
        return boundary1 <= n && n <= boundary2;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "subtract",
      value: function subtract(p1, p2) {
        return {
          x: p1.x - p2.x,
          y: p1.y - p2.y
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "offsetPointCollection",
      value: function offsetPointCollection(points, originalPoints, offset) {
        if (points.length !== originalPoints.length) {
          return;
        }

        for (var i = 0; i < points.length; ++i) {
          var p = originalPoints[i].clone();
          points[i] = p.addVector(offset);
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "rectPtFromPercent",
      value: function rectPtFromPercent(point, rect) {
        return new Point(rect.x + point.x / 100 * rect.width, rect.y + point.y / 100 * rect.height);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "setRect",
      value: function setRect(rect, rect1) {
        rect.width = rect1.width;
        rect.height = rect1.height;
        rect.setLocation(rect1.topLeft());
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getLineHitTest",
      value: function getLineHitTest(unit) {
        return 5 * GraphicsUnit.getMillimeter(unit);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "DistanceSq",
      value: function DistanceSq(point1, point2) {
        return (point1.x - point2.x) * (point1.x - point2.x) + (point1.y - point2.y) * (point1.y - point2.y);
      }
    }, {
      key: "distance",
      value: function distance(point1, point2) {
        return Math.sqrt(Math.pow(point2.x - point1.x, 2) - Math.pow(point2.y - point1.y, 2));
      }
      /**
      * Converts the specified value from degrees to radians.
      * @param {Number} degrees The degrees to convert.
      * @returns {Number} The converted angle.
      */

    }, {
      key: "radians",
      value: function radians(degrees) {
        return degrees / 180 * Math.PI;
      }
      /**
      * Converts the specified value from radians to degrees.
      * @param {Number} radians The radians to convert.
      * @returns {Number} The converted angle.
      */

    }, {
      key: "degrees",
      value: function degrees(radians) {
        return radians / Math.PI * 180;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "rotatePointAt",
      value: function rotatePointAt(point, pivot, angle) {
        var matrix = new Matrix();
        matrix.rotateAt(angle, pivot.x, pivot.y);
        point = point.clone();
        matrix.transformPoint(point);
        return point;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "rotatePointsAt",
      value: function rotatePointsAt(points, pivot, angle) {
        var matrix = new Matrix();
        matrix.rotateAt(angle, pivot.x, pivot.y);

        for (var i = 0, l = points.length; i < l; ++i) {
          matrix.transformPoint(points[i]);
        }
      }
      /**
      * Returns the center of the specified rectangle.
      * @param {Rect} rect The rectangle.
      * @returns {Point} The center.
      */

    }, {
      key: "getCenter",
      value: function getCenter(rect) {
        return new Point(rect.x + rect.width / 2, rect.y + rect.height / 2);
      }
    }, {
      key: "rotatePoint",
      value: function rotatePoint(pointToRotate, centerPoint, angleInDegrees) {
        var angleInRadians = angleInDegrees * (Math.PI / 180);
        var cosTheta = Math.cos(angleInRadians);
        var sinTheta = Math.sin(angleInRadians);
        return new Point(cosTheta * (pointToRotate.x - centerPoint.x) - sinTheta * (pointToRotate.y - centerPoint.y) + centerPoint.x, sinTheta * (pointToRotate.x - centerPoint.x) + cosTheta * (pointToRotate.y - centerPoint.y) + centerPoint.y);
      }
    }, {
      key: "rotateRect",
      value: function rotateRect(rect, pivot, angle) {
        if (angle == 0) return rect;
        var matrix = new Matrix();
        matrix.rotateAt(angle, pivot.x, pivot.y);
        return matrix.transformRect(rect);
      }
    }, {
      key: "rotateSize",
      value: function rotateSize(size, angle) {
        if (angle == 0) return size;
        var zeroPoint = new Point(0, 0);
        var rect = new Rect(zeroPoint, size);
        return DrawingUtils.rotateRect(rect, zeroPoint, angle).getSize();
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getBrush",
      value: function getBrush(context, brush, bounds, isPen) {
        if (!brush) return isPen ? "#000000" : "#FFFFFF";

        if (brush.type == "SolidBrush") {
          if (typeof brush.color == "string") return brush.color;else if (brush.color.value) return brush.color.value;
        } else if (brush.type == "LinearGradientBrush") {
          if (!context) return "#FFFFFF";
          var x1 = brush.x1 ? brush.x1 : bounds.x;
          var y1 = brush.y1 ? brush.y1 : bounds.y + bounds.height / 2;
          var x2 = brush.x2 ? brush.x2 : bounds.x + bounds.width;
          var y2 = brush.y2 ? brush.y2 : bounds.y + bounds.height / 2;

          if (brush.angle) {
            // Recalculate start and end point to accommodate for the brush angle;
            // ignore the brush start/end points if they were specified
            if (brush.angle === 180) {
              x1 = bounds.x + bounds.width / 2;
              y1 = bounds.y + bounds.height / 2;
              x2 = bounds.x;
              y2 = bounds.y + bounds.height / 2;
            } else if (brush.angle === 90) {
              x1 = bounds.x + bounds.width / 2;
              y1 = bounds.y;
              x2 = bounds.x + bounds.width / 2;
              y2 = bounds.y + bounds.height;
            } else if (brush.angle === 270) {
              x1 = bounds.x + bounds.width / 2;
              y1 = bounds.y + bounds.height;
              x2 = bounds.x + bounds.width / 2;
              y2 = bounds.y;
            } else {
              // Normalize
              var center = new Point(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
              var angle = brush.angle;
              var diff;
              angle = (angle % 360 + 360) % 360;

              if (angle >= 0 && angle < 90) {
                var a1 = Geometry.cartesianToPolarDegrees(center, bounds.topRight()).a;
                diff = angle - a1;
              } else if (angle >= 90 && angle < 180) {
                var a1 = Geometry.cartesianToPolarDegrees(center, bounds.topLeft()).a;
                diff = angle - a1;
              } else if (angle >= 180 && angle < 270) {
                var a1 = Geometry.cartesianToPolarDegrees(center, bounds.bottomLeft()).a;
                diff = angle - a1;
              } else {
                var a1 = Geometry.cartesianToPolarDegrees(center, bounds.bottomRight()).a;
                diff = angle - a1;
              }

              var r = Math.sqrt(bounds.width * bounds.width / 4 + bounds.height * bounds.height / 4);

              if (diff !== 0) {
                r = r * Math.sin(Geometry.degreeToRadian(90 - Math.abs(diff)));
              }

              var start = Geometry.polarToCartesianDegrees(center, {
                a: angle,
                r: r
              });
              var end = Geometry.polarToCartesianDegrees(center, {
                a: angle - 180,
                r: r
              });
              x1 = start.x;
              y1 = start.y;
              x2 = end.x;
              y2 = end.y;
            }
          }

          var b = context.createLinearGradient(x1, y1, x2, y2);

          if (brush.colorStops) {
            for (var i = 0, l = brush.colorStops.length; i < l; i++) {
              b.addColorStop(brush.colorStops[i].position, brush.colorStops[i].color);
            }
          } else {
            b.addColorStop(0, brush.color1);
            b.addColorStop(1, brush.color2);
          }

          return b;
        } else if (brush.type == "RadialGradientBrush") {
          if (!context) return "#FFFFFF";
          var x1 = brush.x1 != undefined ? brush.x1 : bounds.center().x;
          var y1 = brush.y1 != undefined ? brush.y1 : bounds.center().y;
          var x2 = brush.x2 != undefined ? brush.x2 : bounds.center().x;
          var y2 = brush.y2 != undefined ? brush.y2 : bounds.center().y;
          var radius1 = brush.radius1 != undefined ? brush.radius1 : 0;
          var radius2 = brush.radius2 != undefined ? brush.radius2 : Math.max(bounds.width, bounds.height) / 2;
          var b = context.createRadialGradient(x1, y1, radius1, x2, y2, radius2);

          if (brush.colorStops) {
            for (var i = 0, l = brush.colorStops.length; i < l; i++) {
              b.addColorStop(brush.colorStops[i].position, brush.colorStops[i].color);
            }
          } else {
            b.addColorStop(0, brush.color1);
            b.addColorStop(1, brush.color2);
          }

          return b;
        } else {
          return brush;
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getBrushColor",
      value: function getBrushColor(brush) {
        if (!brush) return "#FFFFFF";

        if (brush.type == "SolidBrush") {
          if (typeof brush.color == "string") return brush.color;else if (brush.color.value) return brush.color.value;
        } else if (brush.type == "LinearGradientBrush" || brush.type == "RadialGradientBrush") {
          if (brush.colorStops) return brush.colorStops[0].color;else return brush.color1;
        } else return brush;
      }
    }, {
      key: "opacityBrush",
      value: function opacityBrush(brush, opacity) {
        var opacityBrush = brush.clone();

        if (opacityBrush instanceof LinearGradientBrush) {
          var c1 = opacityBrush.startColor;
          var c2 = opacityBrush.endColor;
          opacityBrush.startColor = Color.fromArgb(opacity, c1.R, c1.G, c1.B);
          opacityBrush.endColor = Color.fromArgb(opacity, c2.R, c2.G, c2.B);
        } else if (opacityBrush instanceof Brush) {
          var _c = opacityBrush.color;
          opacityBrush.color = Color.fromArgb(opacity, _c.R, _c.G, _c.B);
        }

        return opacityBrush;
      }
    }, {
      key: "nearestPointBezierParam",
      value: function nearestPointBezierParam(bezier, target, steps) {
        var delta = 1 / steps;
        var best = Number.MAX_VALUE;
        var bestDist = Number.MAX_VALUE;

        for (var t = 0; t <= 1; t += delta) {
          var point = DrawingUtils.bezierPoint(bezier, t);
          var squaredDist = DrawingUtils.DistanceSq(target, point);

          if (squaredDist < bestDist) {
            bestDist = squaredDist;
            best = t;
          }
        }

        return best;
      }
    }, {
      key: "bezierPoint",
      value: function bezierPoint(points, t) {
        var x0 = points[0].x;
        var y0 = points[0].y;
        var x1 = points[1].x;
        var y1 = points[1].y;
        var x2 = points[2].x;
        var y2 = points[2].y;
        var x3 = points[3].x;
        var y3 = points[3].y;
        var tt = t;
        var q0 = (1 - tt) * (1 - tt) * (1 - tt);
        var q1 = 3 * tt * (1 - tt) * (1 - tt);
        var q2 = 3 * tt * tt * (1 - tt);
        var q3 = tt * tt * tt;
        var xt = q0 * x0 + q1 * x1 + q2 * x2 + q3 * x3;
        var yt = q0 * y0 + q1 * y1 + q2 * y2 + q3 * y3;
        return new Point(xt, yt);
      }
    }, {
      key: "symmetricPt",
      value: function symmetricPt(pt, ptCenter) {
        var ptRes = new Point(0, 0);
        var dx = pt.x - ptCenter.x;
        var dy = pt.y - ptCenter.y;
        ptRes.x = ptCenter.x - dx;
        ptRes.y = ptCenter.y - dy;
        return ptRes;
      }
    }, {
      key: "splitBezier",
      value: function splitBezier(bezier, t) {
        var parts = [];
        parts[0] = DrawingUtils.subBezier(bezier[0].clone(), bezier[1].clone(), bezier[2].clone(), bezier[3].clone(), t);
        parts[1] = DrawingUtils.subBezier(bezier[3].clone(), bezier[2].clone(), bezier[1].clone(), bezier[0].clone(), 1 - t);
        parts[1].reverse();
        return parts;
      }
    }, {
      key: "subBezier",
      value: function subBezier(p1, p2, p3, p4, t) {
        var x1 = p1.x;
        var y1 = p1.y;
        var x2 = p2.x;
        var y2 = p2.y;
        var x3 = p3.x;
        var y3 = p3.y;
        var x4 = p4.x;
        var y4 = p4.y;
        var x12 = (x2 - x1) * t + x1;
        var y12 = (y2 - y1) * t + y1;
        var x23 = (x3 - x2) * t + x2;
        var y23 = (y3 - y2) * t + y2;
        var x34 = (x4 - x3) * t + x3;
        var y34 = (y4 - y3) * t + y3;
        var x123 = (x23 - x12) * t + x12;
        var y123 = (y23 - y12) * t + y12;
        var x234 = (x34 - x23) * t + x23;
        var y234 = (y34 - y23) * t + y23;
        var x1234 = (x234 - x123) * t + x123;
        var y1234 = (y234 - y123) * t + y123;
        p2.x = x12;
        p2.y = y12;
        p3.x = x123;
        p3.y = y123;
        p4.x = x1234;
        p4.y = y1234;
        return [p1, p2, p3, p4];
      }
    }, {
      key: "getBezierPt",
      value: function getBezierPt(points, segment, t) {
        var x0 = points[segment * 3 + 0].x;
        var y0 = points[segment * 3 + 0].y;
        var x1 = points[segment * 3 + 1].x;
        var y1 = points[segment * 3 + 1].y;
        var x2 = points[segment * 3 + 2].x;
        var y2 = points[segment * 3 + 2].y;
        var x3 = points[segment * 3 + 3].x;
        var y3 = points[segment * 3 + 3].y;
        var tt = t;
        var q0 = (1 - tt) * (1 - tt) * (1 - tt);
        var q1 = 3 * tt * (1 - tt) * (1 - tt);
        var q2 = 3 * tt * tt * (1 - tt);
        var q3 = tt * tt * tt;
        var xt = q0 * x0 + q1 * x1 + q2 * x2 + q3 * x3;
        var yt = q0 * y0 + q1 * y1 + q2 * y2 + q3 * y3;
        return new Point(xt, yt);
      }
      /**
      * Approximates a Bezier curve with the given quality and by a series of line segments.
      * @param {Array} points A list of Bezier control points.
      * @param {Number} quality Specifies the approximation quality.
      * @param {Number} start Specifies the start point index.
      * @returns {Array} A list of points that approximate the curve as a series of straight line segments.
      */

    }, {
      key: "approximateBezier",
      value: function approximateBezier(points, quality, start) {
        if (start == undefined) {
          start = 0;
        }

        var approximation = [];

        for (var i = start; i < points.length - 3; i += 3) {
          var p0 = points[i];
          var p1 = points[i + 1];
          var p2 = points[i + 2];
          var p3 = points[i + 3];
          DrawingUtils.addCubicBezierPoints(approximation, quality, p0.x, p0.y, p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        }

        return approximation;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addCubicBezierPoints",
      value: function addCubicBezierPoints(points, quality, p1x, p1y, c1x, c1y, c2x, c2y, p2x, p2y) {
        var d = 1 / quality;

        for (var t = 0; t <= 1; t += d) //for (var t = d; t <= 1; t += d)
        {
          var q1 = Math.pow(1 - t, 3);
          var q2 = 3 * Math.pow(1 - t, 2) * t;
          var q3 = 3 * (1 - t) * t * t;
          var q4 = t * t * t;
          var x = q1 * p1x + q2 * c1x + q3 * c2x + q4 * p2x;
          var y = q1 * p1y + q2 * c1y + q3 * c2y + q4 * p2y;
          points.push(new Point(x, y));
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addQuadraticBezierPoints",
      value: function addQuadraticBezierPoints(points, quality, p1x, p1y, cx, cy, p2x, p2y) {
        var d = 1 / quality;

        for (var t = d; t <= 1; t += d) {
          var q1 = (1 - t) * (1 - t);
          var q2 = 2 * (1 - t) * t;
          var q3 = t * t;
          var x = q1 * p1x + q2 * cx + q3 * p2x;
          var y = q1 * p1y + q2 * cy + q3 * p2y;
          points.push(new Point(x, y));
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addArcPoints",
      value: function addArcPoints(points, quality, cx, cy, radius, startAngle, endAngle, anticlockwise) {
        if (!anticlockwise) {
          while (endAngle < startAngle) {
            endAngle += 2 * Math.PI;
          }
        } else {
          while (endAngle > startAngle) {
            endAngle -= 2 * Math.PI;
          }
        }

        var d = (endAngle - startAngle) / quality;
        var a = startAngle;

        for (var i = 0; i <= quality; i++) {
          var x = cx + radius * Math.cos(a);
          var y = cy + radius * Math.sin(a);
          points.push(new Point(x, y));
          a += d;
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getApproximatingContext",
      value: function getApproximatingContext() {
        return {
          points: [],
          beginPath: function beginPath() {},
          moveTo: function moveTo(x, y) {
            this.points.push(new Point(x, y));
          },
          lineTo: function lineTo(x, y) {
            this.ensureStart();
            this.points.push(new Point(x, y));
          },
          bezierCurveTo: function bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) {
            this.ensureStart();
            var p1 = this.lastPoint();
            DrawingUtils.addCubicBezierPoints(this.points, 20, p1.x, p1.y, cp1x, cp1y, cp2x, cp2y, x, y);
          },
          quadraticCurveTo: function quadraticCurveTo(cpx, cpy, x, y) {
            this.ensureStart();
            var p1 = this.lastPoint();
            DrawingUtils.addQuadraticBezierPoints(this.points, 20, p1.x, p1.y, cpx, cpy, x, y);
          },
          arc: function arc(x, y, radius, startAngle, endAngle, anticlockwise) {
            DrawingUtils.addArcPoints(this.points, 20, x, y, radius, startAngle, endAngle, anticlockwise);
          },
          ensureStart: function ensureStart() {
            if (this.points.length == 0) this.points.push(new Point(0, 0));
          },
          lastPoint: function lastPoint() {
            return this.points[this.points.length - 1];
          },
          transform: {
            apply: function apply(context, matrix) {
              this.matrix = Matrix.fromValues(matrix);
            }
          },
          transformAndGetPoints: function transformAndGetPoints() {
            if (this.transform.matrix) this.transform.matrix.transformPoints(this.points);
            return this.points;
          }
        };
      }
    }, {
      key: "arcToBezierCurves",
      value: function arcToBezierCurves(x, y, w, h, a, sw) {
        var points = [];
        var endAngle, startAngle, e;
        var clockwise = sw > 0;
        e = a + sw;
        a = this.radians(a);
        e = this.radians(e);
        startAngle = a;

        for (var i = 0; i < 4; i++) {
          if (clockwise) {
            if (startAngle >= e) break;
            endAngle = Math.min(startAngle + Math.PI / 2, e);
          } else {
            if (startAngle <= e) break;
            endAngle = Math.max(startAngle - Math.PI / 2, e);
          }

          var bezier = this.arcSegmentToBezier(x, y, w, h, startAngle, endAngle);

          for (var j = 0; j < bezier.length; j++) {
            points.push(bezier[j]);
          }

          startAngle += Math.PI / 2 * (clockwise ? 1.0 : -1.0);
        }

        return points;
      }
    }, {
      key: "arcSegmentToBezier",
      value: function arcSegmentToBezier(x, y, w, h, s, e) {
        var rx = w / 2,
            ry = h / 2;
        var cx = x + rx,
            cy = y + ry;
        var sCos = Math.cos(s),
            sSin = Math.sin(s);
        var eCos = Math.cos(e),
            eSin = Math.sin(e);
        var coef = 4 / 3 * (1 - Math.cos((e - s) / 2)) / Math.sin((e - s) / 2);
        var points = [new Point(sCos, sSin), new Point(sCos - coef * sSin, sSin + coef * sCos), new Point(eCos + coef * eSin, eSin - coef * eCos), new Point(eCos, eSin)];

        for (var i = 0; i < points.length; i++) {
          points[i].x *= rx;
          points[i].x += cx;
          points[i].y *= ry;
          points[i].y += cy;
        }

        return points;
      }
    }, {
      key: "newRect",
      value: function newRect(center, size) {
        var half = size / 2;
        return new Rect(center.x - half, center.y - half, size, size);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "offset1",
      value: function offset1(rect, x, y) {
        return new Rect(rect.x + x, rect.y + y, rect.width, rect.height);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "offset",
      value: function offset(rect, point) {
        return DrawingUtils.offset1(rect, point.x, point.y);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "sign",
      value: function sign(x) {
        if (+x === x) {
          return x === 0 ? x : x > 0 ? 1 : -1;
        }

        return NaN;
      }
    }, {
      key: "getFitTextStep",
      value: function getFitTextStep(currUnit) {
        return GraphicsUnit.convert(0.4, currUnit, GraphicsUnit.Millimeter);
      }
    }, {
      key: "formatString",
      value: function formatString() {
        var formatted = arguments[0];

        for (var i = 1; i < arguments.length; i++) {
          var regexp = new RegExp('\\{' + (i - 1) + '\\}', 'gi');
          formatted = formatted.replace(regexp, arguments[i]);
        }

        return formatted;
      }
    }, {
      key: "colorStringToHex",
      value: function colorStringToHex(string) {
        var rgb = DrawingUtils.parseColor(string);

        if (rgb) {
          var alpha = "FF";
          if (typeof rgb.alpha !== "undefined") alpha = ("00" + parseInt(rgb.alpha * 255).toString(16)).slice(-2);
          return '#' + alpha + ("00" + rgb.red.toString(16)).slice(-2) + ("00" + rgb.green.toString(16)).slice(-2) + ("00" + rgb.blue.toString(16)).slice(-2);
        }

        return "#FFFFFFFF";
      }
    }, {
      key: "readHexColor",
      value: function readHexColor(color) {
        var s = color;
        if (s.length != 9) return undefined;
        if (s[0] != '#') return undefined;
        var aHex = s.substring(1, 3);
        if (aHex == "FF") return "#" + s.substring(3);
        var a = parseInt(aHex, 16) / 256;
        var r = parseInt(s.substring(3, 5), 16);
        var g = parseInt(s.substring(5, 7), 16);
        var b = parseInt(s.substring(7, 9), 16);
        return DrawingUtils.rgbToString(r, g, b, a);
      }
    }, {
      key: "parseColor",
      value: function parseColor(value) {
        var colorRegEx = "^#{0,1}?[A-Fa-f0-9]{3,6}$";
        var colorString = value;
        var knownColor = DrawingUtils.checkKnownColor(colorString);
        if (knownColor) colorString = knownColor;

        if (colorString.match(colorRegEx)) {
          var rgb = DrawingUtils.hexToRgb(colorString);

          if (rgb) {
            return rgb;
          }
        } else {
          var div = document.createElement('div');
          div.style.backgroundColor = colorString;
          var color = div.style.backgroundColor;
          var rgb = DrawingUtils.stringToRgb(color);

          if (rgb) {
            return rgb;
          }
        }

        throw new Error("Unknown color code: " + value);
      }
    }, {
      key: "hexToRgb",
      value: function hexToRgb(value) {
        if (!value || value.length < 3 || value.length > 7) return;
        value = value.replace("#", ""); // convert the hex values into rgb

        var r, g, b;
        var length = 2; //shorthand

        if (value.length == 3) {
          value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
        } // the allowed input string has length from 3 to 6 symbols
        // get the last 2 symbols, they form the blue color
        // and remove them from the hex-value.
        // get blue


        var v = value.substring(value.length - length);
        b = parseInt(v, 16);
        value = value.substring(0, value.length - length); // get green

        length = value.length == 1 ? 1 : 2;
        v = value.substring(value.length - length);
        value = value.substring(0, value.length - length);
        g = parseInt(v, 16);
        if (value.length == 0) r = 0;else r = parseInt(value, 16);
        return {
          red: r,
          green: g,
          blue: b
        };
      }
    }, {
      key: "stringToRgb",
      value: function stringToRgb(string) {
        if (string.length == 0) return null;
        if (string == 'transparent') return {
          red: 255,
          green: 255,
          blue: 255,
          alpha: 0
        };
        if (string.match(/[0-9,\s]+/g) == null) return null;
        var arr = string.match(/(rgba?)|(\d+(\.\d+)?%?)|(\.\d+)/g);
        if (arr.length != 4 && arr.length != 5) return null;
        var r = +arr[1];
        var g = +arr[2];
        var b = +arr[3];
        var a = arr.length == 5 ? +arr[4] : 1;

        if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255 && a >= 0 && a <= 1) {
          return {
            red: r,
            green: g,
            blue: b,
            alpha: a
          };
        }

        return null;
      }
    }, {
      key: "rgbToString",
      value: function rgbToString(r, g, b, a) {
        if (r != undefined && g != undefined && b != undefined) {
          if (a == undefined) {
            a = 1;
          }

          return DrawingUtils.formatString("rgba({0},{1},{2},{3})", r, g, b, a);
        }

        return "rgba(0,0,0,1)";
      }
    }, {
      key: "checkKnownColor",
      value: function checkKnownColor(value) {
        var colors = DrawingUtils.knownColors;
        var v = value.toLowerCase();

        for (var key in colors) {
          if (v == key) {
            return colors[key];
          }
        }

        return null;
      }
    }, {
      key: "knownColors",
      get: function get() {
        return {
          aliceblue: '#f0f8ff',
          antiquewhite: '#faebd7',
          aqua: '#00ffff',
          aquamarine: '#7fffd4',
          azure: '#f0ffff',
          beige: '#f5f5dc',
          bisque: '#ffe4c4',
          black: '#000000',
          blanchedalmond: '#ffebcd',
          blue: '#0000ff',
          blueviolet: '#8a2be2',
          brown: '#a52a2a',
          burlywood: '#deb887',
          cadetblue: '#5f9ea0',
          chartreuse: '#7fff00',
          chocolate: '#d2691e',
          coral: '#ff7f50',
          cornflowerblue: '#6495ed',
          cornsilk: '#fff8dc',
          crimson: '#dc143c',
          cyan: '#00ffff',
          darkblue: '#00008b',
          darkcyan: '#008b8b',
          darkgoldenrod: '#b8860b',
          darkgray: '#a9a9a9',
          darkgreen: '#006400',
          darkkhaki: '#bdb76b',
          darkmagenta: '#8b008b',
          darkolivegreen: '#556b2f',
          darkorange: '#ff8c00',
          darkorchid: '#9932cc',
          darkred: '#8b0000',
          darksalmon: '#e9967a',
          darkseagreen: '#8fbc8f',
          darkslateblue: '#483d8b',
          darkslategray: '#2f4f4f',
          darkslategrey: '#2f4f4f',
          darkturquoise: '#00ced1',
          darkviolet: '#9400d3',
          deeppink: '#ff1493',
          deepskyblue: '#00bfff',
          dimgray: '#696969',
          dodgerblue: '#1e90ff',
          feldspar: '#d19275',
          firebrick: '#b22222',
          floralwhite: '#fffaf0',
          forestgreen: '#228b22',
          fuchsia: '#ff00ff',
          gainsboro: '#dcdcdc',
          ghostwhite: '#f8f8ff',
          gold: '#ffd700',
          goldenrod: '#daa520',
          gray: '#808080',
          grey: '#808080',
          green: '#008000',
          greenyellow: '#adff2f',
          honeydew: '#f0fff0',
          hotpink: '#ff69b4',
          indianred: '#cd5c5c',
          indigo: '#4b0082',
          ivory: '#fffff0',
          khaki: '#f0e68c',
          lavender: '#e6e6fa',
          lavenderblush: '#fff0f5',
          lawngreen: '#7cfc00',
          lemonchiffon: '#fffacd',
          lightblue: '#add8e6',
          lightcoral: '#f08080',
          lightcyan: '#e0ffff',
          lightgoldenrodyellow: '#fafad2',
          lightgray: '#d3d3d3',
          lightgrey: '#d3d3d3',
          lightgreen: '#90ee90',
          lightpink: '#ffb6c1',
          lightsalmon: '#ffa07a',
          lightseagreen: '#20b2aa',
          lightskyblue: '#87cefa',
          lightslateblue: '#8470ff',
          lightslategray: '#778899',
          lightslategrey: '#778899',
          lightsteelblue: '#b0c4de',
          lightyellow: '#ffffe0',
          lime: '#00ff00',
          limegreen: '#32cd32',
          linen: '#faf0e6',
          magenta: '#ff00ff',
          maroon: '#800000',
          mediumaquamarine: '#66cdaa',
          mediumblue: '#0000cd',
          mediumorchid: '#ba55d3',
          mediumpurple: '#9370d8',
          mediumseagreen: '#3cb371',
          mediumslateblue: '#7b68ee',
          mediumspringgreen: '#00fa9a',
          mediumturquoise: '#48d1cc',
          mediumvioletred: '#c71585',
          midnightblue: '#191970',
          mintcream: '#f5fffa',
          mistyrose: '#ffe4e1',
          moccasin: '#ffe4b5',
          navajowhite: '#ffdead',
          navy: '#000080',
          oldlace: '#fdf5e6',
          olive: '#808000',
          olivedrab: '#6b8e23',
          orange: '#ffa500',
          orangered: '#ff4500',
          orchid: '#da70d6',
          palegoldenrod: '#eee8aa',
          palegreen: '#98fb98',
          paleturquoise: '#afeeee',
          palevioletred: '#d87093',
          papayawhip: '#ffefd5',
          peachpuff: '#ffdab9',
          peru: '#cd853f',
          pink: '#ffc0cb',
          plum: '#dda0dd',
          powderblue: '#b0e0e6',
          purple: '#800080',
          red: '#ff0000',
          rosybrown: '#bc8f8f',
          royalblue: '#4169e1',
          saddlebrown: '#8b4513',
          salmon: '#fa8072',
          sandybrown: '#f4a460',
          seagreen: '#2e8b57',
          seashell: '#fff5ee',
          sienna: '#a0522d',
          silver: '#c0c0c0',
          skyblue: '#87ceeb',
          slateblue: '#6a5acd',
          slategray: '#708090',
          snow: '#fffafa',
          springgreen: '#00ff7f',
          steelblue: '#4682b4',
          tan: '#d2b48c',
          teal: '#008080',
          thistle: '#d8bfd8',
          tomato: '#ff6347',
          turquoise: '#40e0d0',
          violet: '#ee82ee',
          violetred: '#d02090',
          wheat: '#f5deb3',
          white: '#ffffff',
          whitesmoke: '#f5f5f5',
          yellow: '#ffff00',
          yellowgreen: '#9acd32'
        };
      }
    }]);

    return DrawingUtils;
  }();

  /**
  * @namespace MindFusion.Drawing
  */

  /**
  * @class Represents the size of 2D object.
  */
  var Size = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Size class with the specified width and height.
    * @constructor
    * @param {Number} width Specifies width.
    * @param {Number} height Specifies height.
    */
    function Size(width, height) {
      _classCallCheck(this, Size);

      this._width = width;
      this._height = height;
    }
    /**
    * Gets or sets the size width.
    * @type {Number}
    * @summary The size width.
    */


    _createClass(Size, [{
      key: "width",
      get: function get() {
        return this._width;
      },
      set: function set(value) {
        this._width = value;
      }
      /**
      * Gets or sets the size height.
      * @type {Number}
      * @summary The size height.
      */

    }, {
      key: "height",
      get: function get() {
        return this._height;
      },
      set: function set(value) {
        this._height = value;
      }
      /**
      * Gets a value indicating whether this Size is empty.
      * @returns {Boolean} true if both width and height are 0; otherwise, false.
      */

    }, {
      key: "empty",
      value: function empty() {
        return this.width === 0 && this.height === 0;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          width: this.width,
          height: this.height
        };
      }
    }], [{
      key: "copy",
      value: function copy(size) {
        return new Size(size.width, size.height);
      }
    }]);

    return Size;
  }();

  /**
  * @class  Represents a rectangle.
  * @augments ComponentBase
  */

  var Rect = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Rect, _ComponentBase);

    var _super = _createSuper(Rect);

    /**
    * Initializes a new instance of the Rect class.
    * @constructor
    * @param {Number|Point} x The X-coordinate of the top left corner of the rectangle.
    * @param {Number|Size} y The Y-coordinate of the top left corner of the rectangle.
    * @param {Number} [width] The width of the rectangle.
    * @param {Number} [height] The height of the rectangle.
    */
    function Rect(x, y, width, height) {
      var _this;

      _classCallCheck(this, Rect);

      _this = _super.call(this);

      if (y instanceof Size) {
        width = y.width;
        height = y.height;
      }

      if (x instanceof Point) {
        y = x.y;
        x = x.x;
      }

      _this._x = x;
      _this._y = y;
      _this._width = width;
      _this._height = height;
      _this.transform = new Matrix();
      _this.type = _this.constructor.__typeName;
      _this.pen = "black";
      _this.strokeThickness = 0;
      _this.brush = "transparent";
      return _this;
    }
    /**
    * Gets or sets the x-coordinate of the upper-left corner of the rectangle.
    * @type {Number}
    * @summary The x-coordinate of the upper-left corner of the rectangle.
    */


    _createClass(Rect, [{
      key: "x",
      get: function get() {
        return this._x;
      },
      set: function set(value) {
        this._x = value;
      }
      /**
      * Gets or sets the y-coordinate of the upper-left corner of the rectangle.
      * @type {Number}
      * @summary The y-coordinate of the upper-left corner of the rectangle.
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
      * Gets or sets the width of the rectangle.
      * @type {Number}
      * @summary The width of the rectangle.
      */

    }, {
      key: "width",
      get: function get() {
        return this._width;
      },
      set: function set(value) {
        this._width = value;
      }
      /**
      * Gets or sets the height of the rectangle.
      * @type {Number}
      * @summary The height of the rectangle.
      */

    }, {
      key: "height",
      get: function get() {
        return this._height;
      },
      set: function set(value) {
        this._height = value;
      }
      /**
      * Creates a Rect object with the specified edge locations.
      * @param {Number} l The x-coordinate of the upper-left corner of this Rect. 
      * @param {Number} t The y-coordinate of the upper-left corner of this Rect. 
      * @param {Number} r The x-coordinate of the lower-right corner of this Rect. 
      * @param {Number} b The y-coordinate of the lower-right corner of this Rect.
      * @returns {Rect} A rectangle with the specified coordinates.
      */

    }, {
      key: "getType",
      value:
      /**
      * For internal use only.
      * @private
      */
      function getType() {
        return this.type;
      }
      /**
      * Gets a value indicating whether this Rect is empty.
      * @returns {Boolean} true if both width and height are 0; otherwise, false.
      */

    }, {
      key: "isEmpty",
      value: function isEmpty() {
        return this.width === 0 && this.height === 0;
      }
      /**
      * Gets the x-coordinate that is the sum of x and width values of this Rect.
      * @returns {Number} The x-coordinate that is the sum of x and width of this rectangle.
      */

    }, {
      key: "right",
      value: function right() {
        return Math.max(this.x, this.x + this.width);
      }
      /**
      * Gets the x-coordinate of the left edge of this Rect object.
      * @returns {Number} The x-coordinate of the left edge of this Rect object.
      */

    }, {
      key: "left",
      value: function left() {
        return Math.min(this.x, this.x + this.width);
      }
      /**
      * Gets the y-coordinate that is the sum of the y and height property values of this Rect object.
      * @returns {Number} The y-coordinate that is the sum of y and height of this Rect.
      */

    }, {
      key: "bottom",
      value: function bottom() {
        return Math.max(this.y, this.y + this.height);
      }
      /**
      * Gets the y-coordinate of the top edge of this Rect object.
      * @return {Number} The y-coordinate of the top edge of this Rect object.
      */

    }, {
      key: "top",
      value: function top() {
        return Math.min(this.y, this.y + this.height);
      }
      /**
      * Gets the center of this Rect object.
      * @returns {Point} The center, which is a Point with x that is the sum of x 
      * and half of width and with y that is the sum of y and half of height.
      */

    }, {
      key: "center",
      value: function center() {
        return new Point(this.left() + this.width / 2, this.top() + this.height / 2);
      }
    }, {
      key: "centerX",
      value: function centerX() {
        return this.left() + this.width / 2;
      }
    }, {
      key: "centerY",
      value: function centerY() {
        return this.top() + this.height / 2;
      }
      /**
      * Gets the top-left edge of this Rect.
      * @returns {Point} The top-left edge of this Rect.
      */

    }, {
      key: "topLeft",
      value: function topLeft() {
        return new Point(this.left(), this.top());
      }
      /**
      * Gets the top-right edge of this Rect object.
      * @returns {Point} The top-right edge, which is a Point 
      * with x that is the sum of x and width and with y equal to y.
      */

    }, {
      key: "topRight",
      value: function topRight() {
        return new Point(this.right(), this.top());
      }
      /**
      * Gets the top-middle of this Rect object.
      * @returns {Point} The top-middle coordinate, which is a Point 
      * with x that is the sum of x and half of width and with y equal to y.
      */

    }, {
      key: "topMiddle",
      value: function topMiddle() {
        return new Point(this.x + this.width / 2, this.top());
      }
      /**
      * Gets the bottom-left edge of this Rect object.
      * @returns {Point} The bottom-left edge, which is a Point 
      * with x that is equal to x and with y that is the sum of y and height.
      */

    }, {
      key: "bottomLeft",
      value: function bottomLeft() {
        return new Point(this.left(), this.bottom());
      }
      /**
      * Gets the bottom-right edge of this Rect object.
      * @returns {Point} The bottom-right edge, which is a Point 
      * with x that is the sum of x and width and with y that is the sum of y and height.
      */

    }, {
      key: "bottomRight",
      value: function bottomRight() {
        return new Point(this.right(), this.bottom());
      }
    }, {
      key: "adjusted",
      value: function adjusted(l, t, r, b) {
        return Rect.fromLTRB(this.left() + l, this.top() + t, this.right() + r, this.bottom() + b);
      }
      /**
      * Checks if this Rect intersects with the specified rect.
      * @param {Rect} rect The other Rect.
      * @returns {Boolean} true if this Rect and the specified Rect intersect; otherwise, false.
      */

    }, {
      key: "intersectsWith",
      value: function intersectsWith(rect) {
        return !(this.intersect(rect) === Rect.empty);
      }
    }, {
      key: "intersectsInc",
      value: function intersectsInc(rect) {
        if (this.bottom() <= rect.top()) return false;
        if (this.top() >= rect.bottom()) return false;
        if (this.left() >= rect.right()) return false;
        if (this.right() <= rect.left()) return false;
        return true;
      }
      /**
      * Determines if the rectangular region represented by rect is entirely contained within this Rect object.
      * @param {Rect} rect The Rect to test. 
      * @returns {Boolean} true if the rectangular region represented by rect is entirely contained within this Rect; 
      * otherwise, false.
      */

    }, {
      key: "contains",
      value: function contains(rect) {
        if (rect) {
          if (rect instanceof Rect) {
            if (this.containsPoint(rect.bottomLeft()) && this.containsPoint(rect.bottomRight()) && this.containsPoint(rect.topLeft()) && this.containsPoint(rect.topRight())) return true;
          } else if (rect instanceof Point) {
            if (this.containsPoint(rect)) return true;
          }
        }

        return false;
      }
      /** 
      * Determines if the specified point is contained within this Rect object.
      * @param {Point} point The point to check.
      * @returns {Boolean} true if point is contained within the Rect; otherwise, false.
      */

    }, {
      key: "containsPoint",
      value: function containsPoint(point) {
        return this.left() <= point.x && this.right() >= point.x && this.top() <= point.y && this.bottom() >= point.y;
      }
      /**
      * Returns a Rect object representing the union of the current rectangle with 
      * the specified rectangle.
      * @param {Rect} rect The rectangle to union.
      * @returns {Rect} A Rect object that bounds the union of the two rectangles.
      */

    }, {
      key: "union",
      value: function union(rect) {
        if (!rect) return this;
        var left = Math.min(this.left(), rect.left());
        var right = Math.max(this.right(), rect.right());
        var top = Math.min(this.top(), rect.top());
        var bottom = Math.max(this.bottom(), rect.bottom());
        return new Rect(left, top, right - left, bottom - top);
      }
      /**
      * Returns a Rect object representing the intersection of the current rectangle 
      * with the specified rectangle.
      * @param {Rect} rect The rectangle to intersect.
      * @returns {Rect} A Rect object representing the intersection of the two rectangles.
      */

    }, {
      key: "intersect",
      value: function intersect(rect) {
        if (this.bottom() < rect.top()) return Rect.empty;
        if (this.top() > rect.bottom()) return Rect.empty;
        if (this.left() > rect.right()) return Rect.empty;
        if (this.right() < rect.left()) return Rect.empty;
        var left = Math.max(this.left(), rect.left());
        var right = Math.min(this.right(), rect.right());
        var bottom = Math.min(this.bottom(), rect.bottom());
        var top = Math.max(this.top(), rect.top());
        return new Rect(left, top, right - left, bottom - top);
      }
      /**
      * Creates a Rect object identical to the current object.
      * @returns {Rect} The newly created Rect object.
      */

    }, {
      key: "clone",
      value: function clone() {
        return new Rect(this.x, this.y, this.width, this.height);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          x: this.x,
          y: this.y,
          width: this.width,
          height: this.height
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context, drawShadow) {
        context.save();
        context.transform.apply(context, this.transform.matrix());
        context.beginPath();
        context.rect(this.x, this.y, this.width, this.height);
        context.save();
        if (this.shadow && drawShadow != false) this.shadow.apply(context);

        if (this.brush) {
          context.fillStyle = DrawingUtils.getBrush(context, this.brush, this.getBounds());
          context.fill();
        }

        context.restore();

        if (this.pen) {
          context.strokeStyle = this.pen;
          DrawingUtils.applyLineWidth(context, this.strokeThickness);
          DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
          context.stroke();
        }

        context.restore();
      }
    }, {
      key: "drawShadow",
      value: function drawShadow(context) {
        if (this.shadow) {
          context.save();
          this.shadow.apply(context);
          context.transform.apply(context, this.transform.matrix());
          context.beginPath();
          context.rect(this.x, this.y, this.width, this.height);
          context.fillStyle = this.shadow.color;
          context.fill();
          context.restore();
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "drawPath",
      value: function drawPath(context) {
        context.rect(this.x, this.y, this.width, this.height);
      }
    }, {
      key: "setClip",
      value: function setClip(context) {
        context.beginPath();
        context.rect(this.x, this.y, this.width, this.height);
        context.clip();
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getBounds",
      value: function getBounds() {
        return new Rect(this.x, this.y, this.width, this.height);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "setBounds",
      value: function setBounds(rect) {
        this.x = rect.x;
        this.y = rect.y;
        this.width = rect.width;
        this.height = rect.height;
      }
      /**
      * Sets the top-left edge of this Rect object.
      * @param {Point} point The top-left edge of the Rect.
      */

    }, {
      key: "setLocation",
      value: function setLocation(point) {
        this.x = point.x;
        this.y = point.y;
      }
      /**
      * Sets the center of this Rect object.
      * @param {Point} point The center of this Rect.
      */

    }, {
      key: "setCenter",
      value: function setCenter(point) {
        this.x = point.x - this.width / 2;
        this.y = point.y - this.height / 2;
      }
    }, {
      key: "inflate",
      value: function inflate(halfIncrement) {
        if (!halfIncrement) return this;
        var newRect = Rect.fromLTRB(this.x - halfIncrement, this.y - halfIncrement, this.right() + halfIncrement, this.bottom() + halfIncrement);
        return newRect;
      }
    }, {
      key: "offset",
      value: function offset(x, y) {
        this.x += x;
        this.y += y;
      }
    }, {
      key: "scale",
      value: function scale(sx, sy) {
        this.width *= sx;
        this.height *= sy;
      }
    }, {
      key: "scaleCentered",
      value: function scaleCentered(sx, sy) {
        var center = this.center();
        this.width *= sx;
        this.height *= sy;
        this.x = center.x - this.width / 2;
        this.y = center.y - this.height / 2;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getCornerPoints",
      value: function getCornerPoints() {
        return [this.topLeft(), this.topRight(), this.bottomRight(), this.bottomLeft()];
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getSizeRect",
      value: function getSizeRect() {
        return new Rect(0, 0, this.width, this.height);
      }
      /**
      * Specifies whether this Rect contains the same coordinates as the specified rectangle.
      * @param {Rect} rect The Rect to test.
      * @returns {Boolean} true if rect has the same coordinates as this Rect.
      */

    }, {
      key: "equals",
      value: function equals(rect) {
        if (!rect) return false;
        return this.x === rect.x && this.y === rect.y && this.width === rect.width && this.height === rect.height;
      }
    }, {
      key: "sameSize",
      value: function sameSize(rect) {
        return this.width == rect.width && this.height == rect.height;
      }
    }, {
      key: "toString",
      value: function toString() {
        return this.x + ", " + this.y + ", " + this.width + ", " + this.height;
      }
    }, {
      key: "getSize",
      value: function getSize() {
        return new Size(this.width, this.height);
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var rect = svgdoc.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", this.x);
        rect.setAttribute("y", this.y);
        rect.setAttribute("width", this.width);
        rect.setAttribute("height", this.height);
        rect.setAttribute("rx", 0);
        rect.setAttribute("ry", 0);
        var rectBrush = this.brush;
        var rectPen = this.pen;
        if (rectBrush) rect.setAttribute("fill", DrawingUtils.getBrush(null, rectBrush, this.getBounds()));else rect.setAttribute("fill", "none");
        if (rectPen) rect.setAttribute("stroke", rectPen);
        rect.setAttribute("stroke-width", this.strokeThickness ? this.strokeThickness / 4 : 1.0 / 4);
        if (this.transform) rect.setAttribute("transform", this.transform.svgMatrix());
        return rect;
      }
    }, {
      key: "expandToInt",
      value: function expandToInt() {
        var l = Math.floor(this.left());
        var t = Math.floor(this.top());
        var r = Math.ceil(this.right());
        var b = Math.ceil(this.bottom());
        this.x = l;
        this.y = t;
        this.width = r - l;
        this.height = b - t;
      }
    }], [{
      key: "fromLTRB",
      value: function fromLTRB(l, t, r, b) {
        return new Rect(Math.min(l, r), Math.min(t, b), Math.abs(r - l), Math.abs(b - t));
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromArgs",
      value: function fromArgs(args) {
        return new Rect(args[0], args[1], args[2], args[3]);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromPoints",
      value: function fromPoints(point1, point2) {
        return Rect.fromLTRB(point1.x, point1.y, point2.x, point2.y);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromCenterAndSize",
      value: function fromCenterAndSize(point, size) {
        var w = size.width;
        var h = size.height;
        return new Rect(point.x - w / 2, point.y - h / 2, w, h);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromPositionAndSize",
      value: function fromPositionAndSize(point, size) {
        return new Rect(point.x, point.y, size.width, size.height);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromVertex",
      value: function fromVertex(v) {
        var w = v.width;
        var h = v.height;
        return new Rect(v.x - w / 2, v.y - h / 2, w, h);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "boundingRect",
      value: function boundingRect(points) {
        var l = Number.MAX_VALUE;
        var t = Number.MAX_VALUE;
        var r = Number.MIN_VALUE;
        var b = Number.MIN_VALUE;
        points.forEach(function (point) {
          l = Math.min(l, point.x);
          t = Math.min(t, point.y);
          r = Math.max(r, point.x);
          b = Math.max(b, point.y);
        });
        return Rect.fromLTRB(l, t, r, b);
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        return new Rect(obj.x, obj.y, obj.width, obj.height);
      }
    }]);

    return Rect;
  }(ComponentBase);
  Rect.empty = new Rect(0, 0, 0, 0);

  var Arc = /*#__PURE__*/function () {
    function Arc(x, y, radius, startAngle, endAngle, anticlockwise) {
      _classCallCheck(this, Arc);

      this.x = x;
      this.y = y;
      this.radius = radius;
      this.startAngle = startAngle;
      this.endAngle = endAngle;
      this.anticlockwise = anticlockwise;
      this.center = new Point(x, y);
      this.pen = "black";
    }

    _createClass(Arc, [{
      key: "getType",
      value: function getType() {
        return this.constructor.__typeName;
      }
    }, {
      key: "draw",
      value: function draw(context) {
        context.strokeStyle = this.pen;
        DrawingUtils.applyLineWidth(context, this.strokeThickness);
        DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
        context.beginPath();
        context.arc(this.x, this.y, this.radius, this.startAngle, this.endAngle, this.anticlockwise);
        context.stroke();
      }
    }, {
      key: "containsPoint",
      value: function containsPoint(point) {
        var d = Point.distance(point, this.center);
        return d <= this.radius;
      }
    }, {
      key: "inflate",
      value: function inflate(halfIncrement) {
        if (!halfIncrement) return this;
        var newArc = new Arc(this.x, this.y, this.radius + halfIncrement, this.startAngle, this.endAngle, this.anticlockwise);
        return newArc;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var isCircle = this.endAngle - this.startAngle == 2 * Math.PI;
        var r = this.radius;
        this.x + r * Math.cos(this.startAngle);
        this.y + r * Math.sin(this.startAngle);
        var ex = this.x + r * Math.cos(this.endAngle);
        var ey = this.y + r * Math.sin(this.endAngle);
        var lasf = 0;
        var sf = 0;

        if (!isCircle) {
          if (this.anticlockwise && this.endAngle - this.startAngle < Math.PI) {
            lasf = 1;
            sf = 0;
          }

          if (this.anticlockwise && this.endAngle - this.startAngle >= Math.PI) lasf = sf = 0;

          if (!this.anticlockwise && this.endAngle - this.startAngle < Math.PI) {
            lasf = 0;
            sf = 1;
          }

          if (!this.anticlockwise && this.endAngle - this.startAngle >= Math.PI) lasf = sf = 1;
          var arcPath = svgdoc.createElementNS("http://www.w3.org/2000/svg", "path");
          var value = "A" + r + ", " + r + ", 0, " + lasf + ", " + sf + ", " + ex + ", " + ey;
          arcPath.setAttribute("d", value);
          return arcPath;
        } else {
          var mx = this.x + r * Math.cos(this.startAngle + Math.PI);
          var my = this.y + r * Math.sin(this.startAngle + Math.PI);
          var arcPath = svgdoc.createElementNS("http://www.w3.org/2000/svg", "path");
          sf = this.anticlockwise ? 0 : 1;
          var value = "A" + r + ", " + r + ", 0, " + lasf + ", " + sf + ", " + mx + ", " + my + " A" + r + ", " + r + ", 0, " + lasf + ", " + sf + ", " + ex + ", " + ey;
          arcPath.setAttribute("d", value);
          return arcPath;
        }
      }
    }, {
      key: "getRepaintBounds",
      value: function getRepaintBounds(rect) {
        return new Rect(this.x - this.radius, this.y - this.radius, 2 * this.radius, 2 * this.radius);
      }
    }]);

    return Arc;
  }();

  var Bezier = /*#__PURE__*/function () {
    function Bezier(x1, y1, x2, y2, x3, y3, x4, y4) {
      _classCallCheck(this, Bezier);

      this.x1 = x1;
      this.y1 = y1;
      this.x2 = x2;
      this.y2 = y2;
      this.x3 = x3;
      this.y3 = y3;
      this.x4 = x4;
      this.y4 = y4;
      this.pen = "black";
      this.strokeThickness = 0;
    }

    _createClass(Bezier, [{
      key: "draw",
      value:
      /**
      * For internal use only.
      * @private
      */
      function draw(context, drawShadow) {
        if (this.shadow && drawShadow != false) {
          context.save();
          this.shadow.apply(context);
        }

        context.strokeStyle = this.pen;
        DrawingUtils.applyLineWidth(context, this.strokeThickness);
        DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
        context.beginPath();
        context.moveTo(this.x1, this.y1);
        context.bezierCurveTo(this.x2, this.y2, this.x3, this.y3, this.x4, this.y4);
        context.stroke();
        if (this.shadow && drawShadow != false) context.restore();
      }
    }, {
      key: "drawShadow",
      value: function drawShadow(context) {
        if (this.shadow) {
          context.save();
          this.shadow.apply(context);
          DrawingUtils.applyLineWidth(context, this.strokeThickness);
          DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
          context.beginPath();
          context.moveTo(this.x1, this.y1);
          context.bezierCurveTo(this.x2, this.y2, this.x3, this.y3, this.x4, this.y4);
          context.strokeStyle = this.shadow.color;
          context.stroke();
          context.restore();
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addToContext",
      value: function addToContext(context) {
        context.beginPath();
        context.moveTo(this.x1, this.y1);
        context.bezierCurveTo(this.x2, this.y2, this.x3, this.y3, this.x4, this.y4);
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var element = svgdoc.createElementNS("http://www.w3.org/2000/svg", "path");
        var value = "M" + this.x1 + "," + this.y1;
        value += " C" + this.x2 + "," + this.y2 + "," + this.x3 + "," + this.y3 + "," + this.x4 + "," + this.y4;
        element.setAttribute("d", value);
        element.setAttribute("fill", "none");
        element.setAttribute("stroke", "black");
        element.setAttribute("stroke-width", this.strokeThickness ? this.strokeThickness / 4 : 1.0 / 4);
        return element;
      }
    }], [{
      key: "fromPoints",
      value: function fromPoints(points, start) {
        return new Bezier(points[start + 0].x, points[start + 0].y, points[start + 1].x, points[start + 1].y, points[start + 2].x, points[start + 2].y, points[start + 3].x, points[start + 3].y);
      }
    }]);

    return Bezier;
  }();

  /**
  * @class  Represents a 3D border.
  */

  var Border3D = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Border3D class.
    * @constructor
    * @param {Rect} rect A Rect instance containing the border coordinates.
    */
    function Border3D(rect) {
      _classCallCheck(this, Border3D);

      this.rect = rect;
      this.transform = new Matrix();
      this.type = this.constructor.__typeName;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Border3D, [{
      key: "getType",
      value: function getType() {
        return this.type;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context, drawShadow) {
        function drawLine(x1, y1, x2, y2) {
          function alignToPixel(val) {
            var aligned = Math.round(val * context._mf_scale) / context._mf_scale;

            return aligned;
          }

          context.beginPath();
          context.moveTo(alignToPixel(x1), alignToPixel(y1));
          context.lineTo(alignToPixel(x2), alignToPixel(y2));
          context.stroke();
        }

        var bounds = this.rect;
        var pixel = 1 / context._mf_scale;
        var px2 = pixel * 2;
        context.save();
        context.lineWidth = pixel;
        context.strokeStyle = "gray";
        drawLine(bounds.left(), bounds.top(), bounds.right(), bounds.top());
        drawLine(bounds.left(), bounds.top(), bounds.left(), bounds.bottom());
        context.strokeStyle = "darkGray";
        drawLine(bounds.left() + pixel, bounds.top() + pixel, bounds.right() - 2 * pixel, bounds.top() + pixel);
        drawLine(bounds.left() + pixel, bounds.top() + pixel, bounds.left() + pixel, bounds.bottom() - 2 * pixel);
        context.strokeStyle = "white"; //drawLine(bounds.left(), bounds.bottom(), bounds.right(), bounds.bottom());

        drawLine(bounds.left(), bounds.bottom() - pixel, bounds.right(), bounds.bottom() - pixel);
        drawLine(bounds.left() + pixel, bounds.bottom() - px2, bounds.right() - pixel, bounds.bottom() - px2); //drawLine(bounds.right(), bounds.top(), bounds.right(), bounds.bottom());

        drawLine(bounds.right() - pixel, bounds.top(), bounds.right() - pixel, bounds.bottom());
        drawLine(bounds.right() - px2, bounds.top() + pixel, bounds.right() - px2, bounds.bottom() - pixel);
        context.restore();
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        if (this.rect && this.rect.drawPdf) this.rect.drawPdf(context);else if (this.rect && this.rect.draw) this.rect.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        return this.rect.createSvgElement(svgdoc);
      }
    }]);

    return Border3D;
  }();

  /**
  * @class Represents displacement in 2D space.
  */

  var Vector = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Vector class with the specified X and Y coordinates.
    * @constructor
    * @param {Number} x The X-coordinate of the Vector.
    * @param {Number} y The Y-coordinate of the Vector.
    */
    function Vector(x, y) {
      _classCallCheck(this, Vector);

      /**
      * The x-coordinate of the vector.
      */
      this.x = x;
      /**
      * The y-coordinate of the vector.
      */

      this.y = y;
      this.type = this.constructor.__typeName;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Vector, [{
      key: "getType",
      value: function getType() {
        return this.type;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "clone",
      value: function clone() {
        return new Vector(this.x, this.y);
      }
    }, {
      key: "length",
      value: function length() {
        return Math.sqrt(Vector.dot(this, this));
      }
    }, {
      key: "lengthSquared",
      value: function lengthSquared() {
        return Vector.dot(this, this);
      }
    }, {
      key: "negate",
      value: function negate() {
        return new Vector(-this.x, -this.y);
      }
    }, {
      key: "normalize",
      value: function normalize() {
        return new Vector(this.x / this.length(), this.y / this.length());
      }
    }, {
      key: "toPoint",
      value: function toPoint() {
        return new Point(this.x, this.y);
      }
    }], [{
      key: "fromPoints",
      value: function fromPoints(point1, point2) {
        return new Vector(point2.x - point1.x, point2.y - point1.y);
      }
    }, {
      key: "dot",
      value: function dot(vector1, vector2) {
        return vector1.x * vector2.x + vector1.y * vector2.y;
      }
    }, {
      key: "multiplyScalar",
      value: function multiplyScalar(vector, value) {
        return new Vector(vector.x * value, vector.y * value);
      }
    }, {
      key: "divideScalar",
      value: function divideScalar(vector, value) {
        return new Vector(vector.x * (1 / value), vector.y * (1 / value));
      }
    }, {
      key: "add",
      value: function add(vector1, vector2) {
        return new Vector(vector1.x + vector2.x, vector1.y + vector2.y);
      }
    }, {
      key: "sub",
      value: function sub(vector1, vector2) {
        return new Vector(vector1.x - vector2.x, vector1.y - vector2.y);
      }
    }]);

    return Vector;
  }();

  var CardinalSpline = /*#__PURE__*/function () {
    function CardinalSpline(points, from, to) {
      _classCallCheck(this, CardinalSpline);

      if (from == null) from = this.symmetricPoint(points[1], points[0]);
      if (to == null) to = this.symmetricPoint(points[points.length - 2], points[points.length - 1]);
      this.splinePoints = points.slice();
      this.splinePoints.unshift(from);
      this.splinePoints.push(to);
      this.splinePoints = this.CatmullRomToBezier(this.splinePoints, 0.5);
      /**
      * A pen defining the stroke of the curve.
      */

      this.pen = "black", this.strokeThickness = 0;
    }

    _createClass(CardinalSpline, [{
      key: "symmetricPoint",
      value: function symmetricPoint(point, center) {
        var ptRes = new Point(0, 0);
        var dx = point.x - center.x;
        var dy = point.y - center.y;
        ptRes.x = center.x - dx;
        ptRes.y = center.y - dy;
        return ptRes;
      }
    }, {
      key: "CatmullRomToBezier",
      value: function CatmullRomToBezier(p, alpha) {
        var C = [];
        var epsilon = 1.0e-5;
        var startIndex = 1;
        var endIndex = p.length - 2;

        for (var i = startIndex; i < endIndex; ++i) {
          var nextii = (i + 1) % p.length;
          var nextnextii = (nextii + 1) % p.length;
          var previi = i - 1 < 0 ? p.length - 1 : i - 1;
          var p0 = p[previi];
          var p1 = p[i];
          var p2 = p[nextii];
          var p3 = p[nextnextii];
          var d1 = Vector.sub(p1, p0).length();
          var d2 = Vector.sub(p2, p1).length();
          var d3 = Vector.sub(p3, p2).length();
          var b1, b2;

          if (Math.abs(d1) < epsilon) {
            b1 = p1;
          } else {
            b1 = Vector.multiplyScalar(p2, Math.pow(d1, 2 * alpha));
            b1 = Vector.sub(b1, Vector.multiplyScalar(p0, Math.pow(d2, 2 * alpha)));
            b1 = Vector.add(b1, Vector.multiplyScalar(p1, 2 * Math.pow(d1, 2 * alpha) + 3 * Math.pow(d1, alpha) * Math.pow(d2, alpha) + Math.pow(d2, 2 * alpha)));
            b1 = Vector.multiplyScalar(b1, 1.0 / (3 * Math.pow(d1, alpha) * (Math.pow(d1, alpha) + Math.pow(d2, alpha)))).toPoint();
          }

          if (Math.abs(d3) < epsilon) {
            b2 = p2;
          } else {
            b2 = Vector.multiplyScalar(p1, Math.pow(d3, 2 * alpha));
            b2 = Vector.sub(b2, Vector.multiplyScalar(p3, Math.pow(d2, 2 * alpha)));
            b2 = Vector.add(b2, Vector.multiplyScalar(p2, 2 * Math.pow(d3, 2 * alpha) + 3 * Math.pow(d3, alpha) * Math.pow(d2, alpha) + Math.pow(d2, 2 * alpha)));
            b2 = Vector.multiplyScalar(b2, 1.0 / (3 * Math.pow(d3, alpha) * (Math.pow(d3, alpha) + Math.pow(d2, alpha)))).toPoint();
          }

          if (i == startIndex) C.push(p1);
          C.push(b1);
          C.push(b2);
          C.push(p2);
        }

        return C;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context, drawShadow) {
        if (this.shadow && drawShadow != false) {
          context.save();
          this.shadow.apply(context);
        }

        context.strokeStyle = this.pen;
        DrawingUtils.applyLineWidth(context, this.strokeThickness);
        DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
        context.beginPath();
        var points = this.splinePoints;
        context.moveTo(points[0].x, points[0].y);

        for (var i = 0; i < points.length - 1; i += 3) {
          context.bezierCurveTo(points[i + 1].x, points[i + 1].y, points[i + 2].x, points[i + 2].y, points[i + 3].x, points[i + 3].y);
        }

        context.stroke();
        if (this.shadow && drawShadow != false) context.restore();
      }
    }, {
      key: "drawShadow",
      value: function drawShadow(context) {
        if (this.shadow) {
          context.save();
          this.shadow.apply(context);
          DrawingUtils.applyLineWidth(context, this.strokeThickness);
          DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
          context.beginPath();
          var points = this.splinePoints;
          context.moveTo(points[0].x, points[0].y);

          for (var i = 0; i < points.length - 1; i += 3) {
            context.bezierCurveTo(points[i + 1].x, points[i + 1].y, points[i + 2].x, points[i + 2].y, points[i + 3].x, points[i + 3].y);
          }

          context.strokeStyle = this.shadow.color;
          context.stroke();
          context.restore();
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addToContext",
      value: function addToContext(context) {
        context.beginPath();
        var points = this.splinePoints;
        context.moveTo(points[0].x, points[0].y);

        for (var i = 0; i < points.length - 1; i += 3) {
          context.bezierCurveTo(points[i + 1].x, points[i + 1].y, points[i + 2].x, points[i + 2].y, points[i + 3].x, points[i + 3].y);
        }
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var element = svgdoc.createElementNS("http://www.w3.org/2000/svg", "path");
        var points = this.splinePoints;
        var value = "M" + points[0].x + "," + points[0].y;

        for (var i = 0; i < points.length - 1; i += 3) {
          value += " C" + points[i + 1].x + "," + points[i + 1].y + "," + points[i + 2].x + "," + points[i + 2].y + "," + points[i + 3].x + "," + points[i + 3].y;
        }

        element.setAttribute("d", value);
        element.setAttribute("fill", "none");
        element.setAttribute("stroke", "black");
        element.setAttribute("stroke-width", this.strokeThickness ? this.strokeThickness / 4 : 1.0 / 4);
        return element;
      }
    }]);

    return CardinalSpline;
  }();

  var Circle = /*#__PURE__*/function () {
    function Circle(x, y, r) {
      _classCallCheck(this, Circle);

      this.x = x;
      this.y = y;
      this.r = r;
    }

    _createClass(Circle, null, [{
      key: "fromPoints",
      value: function fromPoints(points) {
        if (points.length == 2) return Circle.fromTwoPoints(points[0], points[1]);
        if (points.length == 3) return Circle.fromThreePoints(points[0], points[1], points[2]); // find the point p with smallest y

        var p = {
          x: 0,
          y: Number.MAX_VALUE
        };
        points.forEach(function (point) {
          if (point.y < p.y) p = point;
        }); // find point q such that the angle between pq and the x axis is minimal

        var minAngle = Number.MAX_VALUE;
        var q = null;
        points.forEach(function (point) {
          if (p == point) return;
          var proj = {
            x: point.x,
            y: p.y
          };
          var angle = angleFromPoints(p, point, proj);

          if (angle < minAngle) {
            minAngle = angle;
            q = point;
          }
        });
        var testedPoints = new Set();

        while (true) {
          // find point r such that the angle <prq> is minimal
          minAngle = Number.MAX_VALUE;
          var r = null;
          points.forEach(function (point) {
            if (p == point || q == point || testedPoints.has(point)) return;
            var angle = angleFromPoints(point, p, q);

            if (angle < minAngle) {
              minAngle = angle;
              r = point;
            }
          });
          var rAngle = minAngle;
          var pAngle = angleFromPoints(p, q, r);
          var qAngle = Math.PI - rAngle - pAngle;
          if (rAngle < Math.PI / 2 && pAngle < Math.PI / 2 && qAngle < Math.PI / 2) return Circle.fromThreePoints(p, q, r);
          if (rAngle >= Math.PI / 2) return Circle.fromTwoPoints(p, q);

          if (pAngle >= Math.PI / 2) {
            testedPoints.add(p);
            p = r;
          } else if (qAngle >= Math.PI / 2) {
            testedPoints.add(q);
            q = r;
          } else return null;
        }
      } // the specified points should not be colinear

    }, {
      key: "fromThreePoints",
      value: function fromThreePoints(p1, p2, p3) {
        if (p1.x == p2.x) {
          var t = p3;
          p3 = p2;
          p2 = t;
        } else if (p3.x == p2.x) {
          var t = p1;
          p1 = p2;
          p2 = t;
        }

        var x1 = p1.x;
        var y1 = p1.y;
        var x2 = p2.x;
        var y2 = p2.y;
        var x3 = p3.x;
        var y3 = p3.y;
        var ma = (y2 - y1) / (x2 - x1);
        var mb = (y3 - y2) / (x3 - x2);
        if (mb == ma) return null;
        var x = (ma * mb * (y1 - y3) + mb * (x1 + x2) - ma * (x2 + x3)) / (2 * (mb - ma));
        var y = ma != 0 ? -(x - (x1 + x2) / 2) / ma + (y1 + y2) / 2 : -(x - (x2 + x3) / 2) / mb + (y2 + y3) / 2;
        var dx = x - x1;
        var dy = y - y1;
        var r = Math.sqrt(dx * dx + dy * dy);
        return new Circle(x, y, r);
      }
    }, {
      key: "fromTwoPoints",
      value: function fromTwoPoints(p1, p2) {
        var x = (p1.x + p2.x) / 2;
        var y = (p1.y + p2.y) / 2;
        var dx = x - p1.x;
        var dy = y - p1.y;
        var r = Math.sqrt(dx * dx + dy * dy);
        return new Circle(x, y, r);
      }
    }]);

    return Circle;
  }();

  function angleFromPoints(p1, p2, p3) {
    if (p2.x == p3.x && p2.y == p3.y) return 0;
    var d12 = Geometry.distance(p1, p2);
    var d13 = Geometry.distance(p1, p3);
    var d23 = Geometry.distance(p2, p3);
    return Math.acos((d12 * d12 + d13 * d13 - d23 * d23) / (2 * d12 * d13));
  }

  /**
  * @class Represents components in CompositeNode visual tree.
  * @augments ComponentBase
  */

  var Component = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Component, _ComponentBase);

    var _super = _createSuper(Component);

    /**
    * Initializes a new instance of the Component class.
    * @constructor
    */
    function Component() {
      _classCallCheck(this, Component);

      return _super.call(this);
    }

    _createClass(Component, [{
      key: "arrange",
      value: function arrange(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.actualWidth = w;
        this.actualHeight = h;
      }
    }, {
      key: "effectiveMeasuredWidth",
      value: function effectiveMeasuredWidth() {
        return this.width != null ? this.width : this.desiredWidth;
      }
    }, {
      key: "effectiveMeasuredHeight",
      value: function effectiveMeasuredHeight() {
        return this.height != null ? this.height : this.desiredHeight;
      }
    }, {
      key: "add",
      value: function add(value1, value2) {
        if (value1 == null) return value2;
        if (value2 == null) return value1;
        return value1 + value2;
      }
    }, {
      key: "max",
      value: function max(value1, value2) {
        if (value1 == null) return value2;
        if (value2 == null) return value1;
        return Math.max(value1, value2);
      }
    }, {
      key: "hitTest",
      value: function hitTest(point) {
        if (point.x < this.x || point.x > this.x + this.actualWidth || point.y < this.y || point.y > this.y + this.actualHeight) {
          return null;
        }

        return this;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        if (this.draw) this.draw(context);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        return null;
      }
    }]);

    return Component;
  }(ComponentBase);

  var PathParser = /*#__PURE__*/function () {
    function PathParser() {
      _classCallCheck(this, PathParser);
    }

    _createClass(PathParser, null, [{
      key: "parse",
      value: function parse(commands, renderer) {
        var currentX = 0;
        var currentY = 0;

        for (var i = 0; i < commands.length; i++) {
          var command = commands[i];
          var c = commands[i][0];

          switch (c) {
            case 'M':
              {
                command = command.substring(1, command.length);
                var x = +command.split(',')[0];
                var y = +command.split(',')[1];
                renderer.moveTo(x, y);
                currentX = x;
                currentY = y;
                break;
              }

            case 'L':
              {
                command = command.substring(1, command.length);
                var x = +command.split(',')[0];
                var y = +command.split(',')[1];
                renderer.lineTo(x, y);
                currentX = x;
                currentY = y;
                break;
              }

            case 'B':
              {
                command = command.substring(1, command.length);
                var x1 = +command.split(',')[0];
                var y1 = +command.split(',')[1];
                var x2 = +command.split(',')[2];
                var y2 = +command.split(',')[3];
                var x3 = +command.split(',')[4];
                var y3 = +command.split(',')[5];
                renderer.bezierTo(x2, y2, x3, y3, x1, y1);
                currentX = x1;
                currentY = y1;
                break;
              }

            case 'C':
              {
                command = command.substring(1, command.length);
                var x1 = +command.split(',')[0];
                var y1 = +command.split(',')[1];
                var x2 = +command.split(',')[2];
                var y2 = +command.split(',')[3];
                var x3 = +command.split(',')[4];
                var y3 = +command.split(',')[5];
                renderer.bezierTo(x1, y1, x2, y2, x3, y3);
                currentX = x3;
                currentY = y3;
                break;
              }

            case 'Q':
              {
                command = command.substring(1, command.length);
                var x1 = +command.split(',')[0];
                var y1 = +command.split(',')[1];
                var x = +command.split(',')[2];
                var y = +command.split(',')[3];
                renderer.quadraticCurveTo(x1, y1, x, y);
                currentX = x;
                currentY = y;
                break;
              }

            case 'A':
              {
                command = command.substring(1, command.length);
                /*var x = +command.split(',')[0];
                var y = +command.split(',')[1];
                var radius = +command.split(',')[2];
                var startAngle = +command.split(',')[3];
                var endAngle = +command.split(',')[4];
                var anticlockwise = (+command.split(',')[5] === 1);
                */

                var radiusX = +command.split(',')[0];
                var radiusY = +command.split(',')[1];
                var angleRotation = +command.split(',')[2];
                var isLargeArc = +command.split(',')[3];
                var isCounterclockwise = +command.split(',')[4];
                isCounterclockwise = isCounterclockwise == 0 ? 1 : 0;
                var x = +command.split(',')[5];
                var y = +command.split(',')[6];
                var pt1 = new Point(currentX, currentY);
                var pt2 = new Point(x, y);
                var matx = new Matrix();
                matx.rotate(-angleRotation);
                matx.scale(radiusY / radiusX, 1);
                matx.transformPoint(pt1);
                matx.transformPoint(pt2);
                var midPoint = new Point((pt1.x + pt2.x) / 2, (pt1.y + pt2.y) / 2);
                /*if (currentX == Math.round(x) && currentY == Math.round(y))
                {
                	midPoint.y -= radiusY;
                	midPoint.x -= radiusX;
                }*/

                var vect = new Vector(pt2.x - pt1.x, pt2.y - pt1.y);
                var halfChord = vect.length() / 2;
                var vectRotated; // (comparing two Booleans here!)

                if (isLargeArc == isCounterclockwise) vectRotated = new Vector(-vect.y, vect.x);else vectRotated = new Vector(vect.y, -vect.x);
                if (vectRotated.x != 0 || vectRotated.y != 0) vectRotated = vectRotated.normalize();
                var d2 = radiusY * radiusY - halfChord * halfChord;
                var centerDistance = d2 > 0 ? Math.sqrt(d2) : 0; // Calculate center point

                var center = new Point(midPoint.x + centerDistance * vectRotated.x, midPoint.y + centerDistance * vectRotated.y); // Get angles from center to the two points

                var angle1 = Math.atan2(pt1.y - center.y, pt1.x - center.x); //2

                var angle2 = Math.atan2(pt2.y - center.y, pt2.x - center.x); //2
                // (another comparison of two Booleans!)

                if (isLargeArc == Math.abs(angle2 - angle1) < Math.PI) {
                  if (angle1 < angle2) angle1 += 2 * Math.PI;else angle2 += 2 * Math.PI;
                }

                var startAngle = angle1 * 180 / Math.PI % 360;

                if (isCounterclockwise) {
                  angle1 = angle1 < 0 ? 2 * Math.PI - Math.abs(angle1) : angle1;
                  angle2 = angle2 < 0 ? 2 * Math.PI - Math.abs(angle2) : angle2;
                }

                var endAngle = angle2 * 180 / Math.PI % 360;
                startAngle = startAngle < 0 ? 360 - Math.abs(startAngle) : startAngle;

                matx = matx.invert();
                matx.transformPoint(center);
                startAngle = startAngle * Math.PI / 180;
                endAngle = endAngle * Math.PI / 180;
                if (startAngle == endAngle) endAngle += 2 * Math.PI; //console.debug(center.x + " " + center.y + " " + radiusX + " " + startAngle + " " + endAngle + " " + isCounterclockwise);

                renderer.arcTo(center.x, center.y, radiusX, startAngle, endAngle, isCounterclockwise);
                currentX = x;
                currentY = y;
                break;
              }

            case 'X':
              {
                command = command.substring(1, command.length);
                var x = +command.split(',')[0];
                var y = +command.split(',')[1];
                var radius = +command.split(',')[2];
                var startAngle = +command.split(',')[3];
                var endAngle = +command.split(',')[4];
                var anticlockwise = +command.split(',')[5] === 1;
                renderer.arcTo(x, y, radius, startAngle, endAngle, anticlockwise);
                currentX = x;
                currentY = y;
                break;
              }

            case 'U':
              {
                command = command.substring(1, command.length);
                var x1 = +command.split(',')[0];
                var y1 = +command.split(',')[1];
                var x2 = +command.split(',')[2];
                var y2 = +command.split(',')[3];
                var radius = +command.split(',')[4];
                renderer.roundRect(x1, y1, x2, y2, radius);
                currentX = x1;
                currentY = y1;
                break;
              }

            case 'O':
              {
                command = command.substring(1, command.length);
                var x1 = +command.split(',')[0];
                var y1 = +command.split(',')[1];
                var width = +command.split(',')[2];
                var height = +command.split(',')[3];
                renderer.ellipse(x1, y1, width, height);
                currentX = x1;
                currentY = y1;
                break;
              }

            case 'Z':
              {
                renderer.close();
                break;
              }
          }
        }
      }
    }]);

    return PathParser;
  }();

  /**
  * @class  Represents a path.
  * @augments ComponentBase
  */

  var Path = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Path, _ComponentBase);

    var _super = _createSuper(Path);

    /**
    * Initializes a new instance of the Path class.
    * @constructor
    * @param {String} [pathString] A string representing the path figures.
    */
    function Path(pathString) {
      var _this;

      _classCallCheck(this, Path);

      _this = _super.call(this);
      _this.shapeImpl = null;
      _this.builder = null;
      _this.path = null;
      _this._brush = null;
      _this._pen = null;
      _this._text = null;
      _this.positionX = null;
      _this.positionY = null;
      _this.minX = Number.MAX_VALUE;
      _this.minY = Number.MAX_VALUE;
      _this.maxX = 0;
      _this.maxY = 0;
      _this.strokeThickness = 0;
      _this.lineJoin = 'miter';
      _this.transform = new Matrix();
      _this.svgPath = pathString;

      _this.init();

      if (pathString != null) {
        var separators = ["M", "L", "B", "Q", "A", "Z", "C", "E", "O", "R", "U", "X"];
        var i = 0;

        while (i < separators.length) {
          var sep = separators[i];
          pathString = pathString.replace(new RegExp(sep, 'g'), ":" + sep);
          i++;
        }

        var cmdStrings = pathString.split(":");
        _this.commands = cmdStrings.filter(String);

        _this.parse();

        _this.done();
      }

      return _this;
    } // sets the shape position within the container

    /**
    * For internal use only.
    * @private
    */


    _createClass(Path, [{
      key: "setBounds",
      value: function setBounds(bounds) {
        this.bounds = bounds;
        this.updatePosition();
      } // start the path definition

      /**
      * Begins a path or resets the current path.
      */

    }, {
      key: "init",
      value: function init() {
        this.builder = [];
      }
      /**
      * Creates a Path object identical to the current object.
      * @returns {Path} The newly created Path object.
      */

    }, {
      key: "clone",
      value: function clone() {
        var path = new Path();
        path.minX = this.minX;
        path.minY = this.minY;
        path.maxX = this.maxX;
        path.maxY = this.maxY;
        path.builder = this.builder;
        path.pen = this.pen;
        path.brush = this.brush;
        path.transform = new Matrix();
        return path;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getType",
      value: function getType() {
        return this.constructor.__typeName;
      }
      /**
      * Gets a value indicating whether this Path is empty.
      * @returns {Boolean} true if the path does not contain any figures; otherwise, false.
      */

    }, {
      key: "empty",
      value: function empty() {
        if (this.builder.length === 0) return true;
        return false;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "parse",
      value: function parse() {
        PathParser.parse(this.commands, this);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "addToContext",
      value: function addToContext(context, addTransform) {
        if (addTransform == false) {
          context.save();
        }

        if (this.transform) {
          context.transform.apply(context, this.transform.matrix());
        }

        context.beginPath();
        var p = this.builder;
        var l = p.length;

        if (l > 0) {
          var i = 0;

          while (i < l) {
            switch (p[i]) {
              case 'M':
                {
                  context.moveTo(p[i + 1], p[i + 3]);
                  i += 4;
                  break;
                }

              case 'L':
                {
                  context.lineTo(p[i + 1], p[i + 3]);
                  i += 4;
                  break;
                }

              case 'C':
                {
                  context.bezierCurveTo(p[i + 1], p[i + 3], p[i + 5], p[i + 7], p[i + 9], p[i + 11]);
                  i += 12;
                  break;
                }

              case 'Q':
                {
                  context.quadraticCurveTo(p[i + 1], p[i + 3], p[i + 5], p[i + 7]);
                  i += 8;
                  break;
                }

              case 'A':
              case 'X':
                {
                  context.arc(p[i + 1], p[i + 3], p[i + 5], p[i + 7], p[i + 9], p[i + 11]);
                  i += 12;
                  break;
                }

              case 'R':
                {
                  context.rect(p[i + 1], p[i + 3], p[i + 5], p[i + 7]);
                  i += 8;
                  break;
                }

              case 'E':
                {
                  context.moveTo(p[i + 1], p[i + 3] - p[i + 7] / 2);
                  context.bezierCurveTo(p[i + 1] + p[i + 5] / 2, p[i + 3] - p[i + 7] / 2, p[i + 1] + p[i + 5] / 2, p[i + 3] + p[i + 7] / 2, p[i + 1], p[i + 3] + p[i + 7] / 2);
                  context.bezierCurveTo(p[i + 1] - p[i + 5] / 2, p[i + 3] + p[i + 7] / 2, p[i + 1] - p[i + 5] / 2, p[i + 3] - p[i + 7] / 2, p[i + 1], p[i + 3] - p[i + 7] / 2);
                  i += 8;
                  break;
                }

              case 'O':
                {
                  context.ellipse(p[i + 1], p[i + 3], p[i + 5], p[i + 7], Math.PI / 4, 0, 2 * Math.PI);
                  i += 8;
                  break;
                }

              case 'U':
                {
                  context.roundRect(p[i + 1], p[i + 3], p[i + 5], p[i + 7], p[i + 9]);
                  i += 10;
                  break;
                }

              case 'Z':
                {
                  if (context.closePath) {
                    context.closePath();
                  }
                }

              default:
                // eslint-disable-line no-fallthrough
                i += 1;
            }
          }
        }

        if (addTransform == false) {
          context.restore();
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context, drawShadow) {
        context.save();
        this.addToContext(context);
        if (this.shadow && drawShadow != false) this.shadow.apply(context);

        if (this.brush) {
          context.fillStyle = DrawingUtils.getBrush(context, this.brush, this.getBounds());
          context.fill();
        }

        context.restore();

        if (this.pen) {
          context.strokeStyle = DrawingUtils.getBrush(context, this.pen, this.getBounds(), true); //this.pen; 

          DrawingUtils.applyLineWidth(context, this.strokeThickness);
          DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
          context.lineJoin = this.lineJoin;
          context.stroke();
        }
      }
    }, {
      key: "drawShadow",
      value: function drawShadow(context) {
        if (this.shadow) {
          context.save();
          this.addToContext(context);
          this.shadow.apply(context);

          if (this.brush) {
            context.fillStyle = this.shadow.color;
            context.fill();
          } else if (this.pen) {
            context.strokeStyle = this.shadow.color;
            DrawingUtils.applyLineWidth(context, this.strokeThickness);
            context.lineJoin = this.lineJoin;
            context.stroke();
          }

          context.restore();
        }
      }
      /**
      * Ends the path definition.
      */

    }, {
      key: "done",
      value: function done() {
        if (this.builder) this.path = this.builder.join('');
        this.updatePathDefinition();
      }
      /**
      * Moves the path to the specified location.
      * @param {Number} x The x-coordinate of the point.
      * @param {Number} y The y-coordinate of the point.
      */

    }, {
      key: "moveTo",
      value: function moveTo(x, y) {
        this.builder.push("M");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.positionX = x;
        this.positionY = y;
        this.expandRect(x, y);
      }
      /**
      * Draws a line from the current point to the specified location.
      * @param {Number} x The x-coordinate of the point.
      * @param {Number} y The y-coordinate of the point.
      */

    }, {
      key: "lineTo",
      value: function lineTo(x, y) {
        this.builder.push("L");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.positionX = x;
        this.positionY = y;
        this.expandRect(x, y);
      }
      /**
      * Draws a cubic bezier curve.
      * @param {Number} x1 The x-coordinate of the first bezier control point.
      * @param {Number} y1 The y-coordinate of the first bezier control point.
      * @param {Number} x2 The x-coordinate of the second bezier control point.
      * @param {Number} y2 The y-coordinate of the second bezier control point.
      * @param {Number} x3 The x-coordinate of the ending point.
      * @param {Number} y3 The y-coordinate of the ending point.
      */

    }, {
      key: "bezierTo",
      value: function bezierTo(x1, y1, x2, y2, x3, y3) {
        this.builder.push("C");
        this.builder.push(x1);
        this.builder.push(",");
        this.builder.push(y1);
        this.builder.push(",");
        this.builder.push(x2);
        this.builder.push(",");
        this.builder.push(y2);
        this.builder.push(",");
        this.builder.push(x3);
        this.builder.push(",");
        this.builder.push(y3);
        this.positionX = x3;
        this.positionY = y3;
        this.expandRect(x1, y1);
        this.expandRect(x2, y2);
        this.expandRect(x3, y3);
      }
      /**
      * Draws an arc.
      * @param {Number} x The x-coordinate of the center of the circle.
      * @param {Number} y The y-coordinate of the center of the circle.
      * @param {Number} radius The radius of the circle
      * @param {Number} startAngle The starting angle in radians.
      * @param {Number} endAngle The ending angle in radians.
      * @param {Boolean} anticlockwise Specifies whether the drawing should be counterclockwise or clockwise.
      */

    }, {
      key: "arcTo",
      value: function arcTo(x, y, radius, startAngle, endAngle, anticlockwise) {
        this.builder.push("A");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.builder.push(",");
        this.builder.push(radius);
        this.builder.push(",");
        this.builder.push(startAngle);
        this.builder.push(",");
        this.builder.push(endAngle);
        this.builder.push(",");
        this.builder.push(anticlockwise);
        this.positionX = x;
        this.positionY = y;
        var r = +radius;
        this.expandRect(+x - r, +y - r);
        this.expandRect(+x + r, +y + r);
      }
      /**
      * Draws a quadratic bezier curve.
      * @param {Number} x1 The x-coordinate of the bezier control point.
      * @param {Number} y1 The y-coordinate of the bezier control point.
      * @param {Number} x The x-coordinate of the ending point.
      * @param {Number} y The y-coordinate of the ending point.
      */

    }, {
      key: "quadraticCurveTo",
      value: function quadraticCurveTo(x1, y1, x, y) {
        this.builder.push("Q");
        this.builder.push(x1);
        this.builder.push(",");
        this.builder.push(y1);
        this.builder.push(",");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.positionX = x;
        this.positionY = y;
        this.expandRect(x1, y1);
        this.expandRect(x, y);
      } // moved from gauges

    }, {
      key: "addLine",
      value: function addLine(p1, p2) {
        this.lineTo(p2.x, p2.y);
      }
      /**
      * Adds a rectangle figure to the path.
      * @param {Number} x The x-coordinate of the rectangle.
      * @param {Number} y The y-coordinate of the rectangle.
      * @param {Number} width The width of the rectangle.
      * @param {Number} height The height of the rectangle.
      */

    }, {
      key: "addRect",
      value: function addRect(x, y, width, height) {
        this.builder.push("R");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.builder.push(",");
        this.builder.push(width);
        this.builder.push(",");
        this.builder.push(height);
        this.positionX = x + width;
        this.positionY = y + height;
        this.expandRect(x, y);
        this.expandRect(x + width, y + height);
      }
      /**
      * Adds a round rectangle figure to the path.
      * For internal use only.
      * @private
      */

    }, {
      key: "addRoundRect",
      value: function addRoundRect(bounds, cornerRadius) {
        this.moveTo(bounds.x, bounds.y + cornerRadius);
        this.lineTo(bounds.x, bounds.y + bounds.height - cornerRadius);
        this.quadraticCurveTo(bounds.x, bounds.y + bounds.height, bounds.x + cornerRadius, bounds.y + bounds.height);
        this.lineTo(bounds.x + bounds.width - cornerRadius, bounds.y + bounds.height);
        this.quadraticCurveTo(bounds.x + bounds.width, bounds.y + bounds.height, bounds.x + bounds.width, bounds.y + bounds.height - cornerRadius);
        this.lineTo(bounds.x + bounds.width, bounds.y + cornerRadius);
        this.quadraticCurveTo(bounds.x + bounds.width, bounds.y, bounds.x + bounds.width - cornerRadius, bounds.y);
        this.lineTo(bounds.x + cornerRadius, bounds.y);
        this.quadraticCurveTo(bounds.x, bounds.y, bounds.x, bounds.y + cornerRadius);
      }
    }, {
      key: "roundRect",
      value: function roundRect(x1, y1, x2, y2, radius) {
        var bounds = Rect.fromPoints(new Point(x1, y1), new Point(x2, y2));
        this.addRoundRect(bounds, radius);
      }
      /**
      * Adds an ellipse figure to the path.
      * @param {Number} x The x-coordinate of the center of the ellipse.
      * @param {Number} y The y-coordinate of the center of the ellipse.
      * @param {Number} width The width of the ellipse.
      * @param {Number} height The height of the ellipse.
      */

    }, {
      key: "addEllipse",
      value: function addEllipse(x, y, width, height) {
        this.builder.push("E");
        this.builder.push(x);
        this.builder.push(",");
        this.builder.push(y);
        this.builder.push(",");
        this.builder.push(width);
        this.builder.push(",");
        this.builder.push(height);
        this.positionX = x;
        this.positionY = y;
        this.expandRect(x - width, y - height);
        this.expandRect(x + width, y + height);
      }
    }, {
      key: "ellipse",
      value: function ellipse(x, y, width, height) {
        this.addEllipse(x, y, width, height);
      }
      /**
      * Closes the path.
      */

    }, {
      key: "close",
      value: function close() {
        this.builder.push("Z");
      }
      /**
      * Gets or sets the brush used to fill a closed path.
      * @type {Object}
      * @summary A color string or an object literal specifying gradient.
      */

    }, {
      key: "brush",
      get: function get() {
        return this._brush;
      },
      set: function set(value) {
        this._brush = value;
        this.updatePathDefinition();
      }
      /**
      * Gets or sets the pen used to draw the path.
      * @type {Object}
      * @summary A color string.
      */

    }, {
      key: "pen",
      get: function get() {
        return this._pen;
      },
      set: function set(value) {
        this._pen = value;
        this.updatePathDefinition();
      }
      /**
      * Gets or sets the text displayed inside this path.
      * @type {String}
      * @summary A string containing path's text.
      */

    }, {
      key: "text",
      get: function get() {
        return this._text;
      },
      set: function set(value) {
        this._text = value;
        this.updatePathDefinition();
      } // creates a corresponding shape object in the page

      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "create",
      value: function create(container) {}
      /**
      * Gets the bounding rect of the path.
      * @returns {Rect} The bounding rect.
      */

    }, {
      key: "getBounds",
      value: function getBounds() {
        return new Rect(this.minX, this.minY, this.maxX - this.minX, this.maxY - this.minY);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "expandRect",
      value: function expandRect(x, y) {
        this.minX = Math.min(this.minX, x);
        this.minY = Math.min(this.minY, y);
        this.maxX = Math.max(this.maxX, x);
        this.maxY = Math.max(this.maxY, y);
      } // updates the position of the shape object in the page

    }, {
      key: "updatePosition",
      value: function updatePosition() {} // updates the path definition

    }, {
      key: "updatePathDefinition",
      value: function updatePathDefinition() {}
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var element = svgdoc.createElementNS("http://www.w3.org/2000/svg", "path");
        if (this.transform) element.setAttribute("transform", this.transform.svgMatrix());

        if (this.svgPath) {
          element.setAttribute("d", this.svgPath || this.path);
        } else {
          if (!this.path) this.done();
          element.setAttribute("d", this.path);
        }

        if (this.brush) element.setAttribute("fill", DrawingUtils.getBrush(null, this.brush, this.getBounds()));else element.setAttribute("fill", "none");
        if (this.pen) element.setAttribute("stroke", this.pen);
        element.setAttribute("stroke-width", this.strokeThickness ? this.strokeThickness / 4 : 1.0 / 4);
        return element;
      }
    }], [{
      key: "fromPoints",
      value: function fromPoints(points) {
        var path = new Path(null);

        for (var i = 0; i < points.length; i++) {
          path.moveTo(points[i].x, points[i].y);
        }

        return path;
      }
    }]);

    return Path;
  }(ComponentBase);

  /**
  * @class Represents container components in drawing tree.
  * @augments Component
  */

  var Container = /*#__PURE__*/function (_Component) {
    _inherits(Container, _Component);

    var _super = _createSuper(Container);

    function Container(x, y) {
      var _this;

      _classCallCheck(this, Container);

      _this = _super.call(this);
      _this.x = x;
      _this.y = y;
      _this.content = [];
      return _this;
    }

    _createClass(Container, [{
      key: "draw",
      value: function draw(context, drawShadows, shadowsOnly) {
        var itemRefStack = context._mf_itemRef;

        if (this.item) {
          context._mf_itemRef = this.item;

          if (this.item.template) {
            this.item.updateCanvasElements();
          }

          context.globalAlpha = this.item.effectiveOpacity;
        }

        if (this.invalidParent) {
          this.invalidParent.updateCanvasElements();
          this.invalidParent = null;
        }

        if (this.clipBeforeTransform) {
          if (drawShadows != false) {
            if (this.parentComponent && this.parentComponent.item && this.parentComponent.item.root && this.parentComponent.item.root.clipBeforeTransform) {
              this.parentComponent.item.outlineRenderer.brush = this.parentComponent.item.effectiveShadowColor;
              this.parentComponent.item.outlineRenderer.shadow = this.parentComponent.item.createShadow();
              this.parentComponent.item.outlineRenderer.drawShadow(context);
            }
          }

          context.save();

          if (this.clipBeforeTransform instanceof Rect) {
            context.beginPath();
            this.clipBeforeTransform.drawPath(context);
            if (this.clipToOutline) context.clip();
          } else if (this.clipBeforeTransform instanceof Path) {
            this.clipBeforeTransform.addToContext(context, false);
            if (this.clipToOutline) context.clip();
          }
        }

        if (this.x || this.y || this.clip || this.rotationAngle || this.scale) {
          context.save();
          var savedTransform;

          if (this.x !== undefined) {
            context.translate(this.x, this.y);
            savedTransform = context._mf_transform.clone();

            context._mf_transform.translate(this.x, this.y);
          }

          if (this.rotationAngle) {
            context.save();
            context.translate(this.pivot.x, this.pivot.y);
            context.rotate(this.rotationAngle * Math.PI / 180);
            context.translate(-this.pivot.x, -this.pivot.y);
          }

          if (this.scale) {
            context.save();
            context.translate(this.pivot.x, this.pivot.y);
            context.scale(this.scale, this.scale);
            context.translate(-this.pivot.x, -this.pivot.y);
          }

          if (this.clip) {
            if (this.clip instanceof Rect) {
              context.beginPath();
              this.clip.drawPath(context);
              context.clip();
            } else if (this.clip instanceof Path) {
              this.clip.addToContext(context, false);
              context.clip();
            }
          } // draw child elements


          this.drawChildren(context, drawShadows, shadowsOnly);
          if (this.rotationAngle || this.scale) context.restore();
          if (this.drawCallback) this.drawCallback(context, drawShadows, shadowsOnly);
          if (savedTransform) context._mf_transform = savedTransform;
          context.restore();
        } else {
          // draw child elements
          this.drawChildren(context, drawShadows, shadowsOnly);
          if (this.drawCallback) this.drawCallback(context, drawShadows, shadowsOnly);
        }

        if (this.clipBeforeTransform) context.restore();
        context.globalAlpha = 1;
        context._mf_itemRef = itemRefStack;
      }
    }, {
      key: "drawChildren",
      value: function drawChildren(context, drawShadows, shadowsOnly) {
        for (var i = 0; i < this.content.length; i++) {
          var child = this.content[i];
          if (child.setParentComponent) child.setParentComponent(this);
          var visibility = child.visibility;
          if (typeof visibility == "undefined") visibility = Visibility.Visible;

          if (visibility == Visibility.Visible) {
            if (shadowsOnly && child.drawShadow) child.drawShadow(context);else child.draw(context, drawShadows, shadowsOnly);
          }
        }
      }
    }, {
      key: "removedFromDiagram",
      value: function removedFromDiagram() {
        for (var i = 0; i < this.content.length; i++) {
          var child = this.content[i];
          if (child && child.removedFromDiagram) child.removedFromDiagram();
        }
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        if (this.invisible) return;

        if (this.invalidParent) {
          this.invalidParent.updateCanvasElements();
          this.invalidParent = null;
        }

        context.save();

        if (this.x || this.y) {
          context.translate(this.x, this.y);
        }

        if (this.rotationAngle) {
          context.translate(this.pivot.x, this.pivot.y);
          context.rotate(this.rotationAngle * Math.PI / 180);
          context.translate(-this.pivot.x, -this.pivot.y);
        }

        if (this.clip) {
          if (this.clip.drawPath) {
            context.beginPath();
            this.clip.drawPath(context);
            context.clip();
          }
        }

        for (var i = 0; i < this.content.length; i++) {
          var child = this.content[i];

          if (child.drawPdf) {
            child.drawPdf(context);
          } else if (child.draw) {
            child.draw(context, false, false);
          }
        }

        context.restore();
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var g = svgdoc.createElementNS("http://www.w3.org/2000/svg", "g");

        if (this.x || this.y || this.rotationAngle) {
          var transform = "";
          if (this.x || this.y) transform = "translate(" + this.x + " " + this.y + ")";
          if (this.rotationAngle) transform += " rotate(" + this.rotationAngle + " " + this.pivot.x + " " + this.pivot.y + ")";
          g.setAttribute("transform", transform);
        }

        if (this.clip) {
          var clipId = "clip" + ++svgdoc._mf_clipCounter;
          var clip = svgdoc.createElementNS("http://www.w3.org/2000/svg", "clipPath");
          clip.setAttribute("id", clipId);

          svgdoc._mf_defsElement.appendChild(clip);

          var clipShape = this.clip.createSvgElement(svgdoc);
          clip.appendChild(clipShape);
          g.setAttribute("clip-path", "url(#" + clipId + ")");
        }

        var empty = true;

        for (var i = 0; i < this.content.length; i++) {
          if (this.content[i].createSvgElement) {
            var element = this.content[i].createSvgElement(svgdoc);

            if (element != null) {
              g.appendChild(element);
              empty = false;
            }
          }
        }

        if (empty) return null;
        return g;
      }
    }, {
      key: "setParentComponent",
      value: function setParentComponent(value) {
        this.parentComponent = value;
      }
    }, {
      key: "invalidate",
      value: function invalidate(force) {
        if (this.item) this.item.invalidate(false, force);
        if (this.parentComponent && this.parentComponent.invalidate) this.parentComponent.invalidate(force);
      }
    }]);

    return Container;
  }(Component);

  /**
  * @class  Represents an Ellipse.
  * @augments ComponentBase
  */

  var Ellipse = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Ellipse, _ComponentBase);

    var _super = _createSuper(Ellipse);

    /**
    * Initializes a new instance of the Ellipse class.
    * @constructor
    * @param {Number} x The X-coordinate of the top left corner of the Ellipse.
    * @param {Number} y The Y-coordinate of the top left corner of the Ellipse.
    * @param {Number} width The width of the Ellipse.
    * @param {Number} height The height of the Ellipse.
    */
    function Ellipse(x, y, width, height) {
      var _this;

      _classCallCheck(this, Ellipse);

      _this = _super.call(this);

      if (arguments.length == 1) {
        var rect = x;
        x = rect.x;
        y = rect.y;
        width = rect.width;
        height = rect.height;
      }

      _this._x = x;
      _this._y = y;
      _this._width = width;
      _this._height = height;
      _this.transform = new Matrix();
      _this.pen = "black";
      _this.brush = "transparent";
      return _this;
    }
    /**
    * Gets or sets the x-coordinate of the upper-left corner of the ellipse.
    * @type {Number}
    * @summary The x-coordinate of the upper-left corner of the ellipse.
    */


    _createClass(Ellipse, [{
      key: "x",
      get: function get() {
        return this._x;
      },
      set: function set(value) {
        this._x = value;
      }
      /**
      * Gets or sets the y-coordinate of the upper-left corner of the ellipse.
      * @type {Number}
      * @summary The x-coordinate of the upper-left corner of the ellipse.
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
      * Gets or sets the width of the ellipse.
      * @type {Number}
      * @summary The width of the ellipse.
      */

    }, {
      key: "width",
      get: function get() {
        return this._width;
      },
      set: function set(value) {
        this._width = value;
      }
      /**
      * Gets or sets the height of the ellipse.
      * @type {Number}
      * @summary The height of the ellipse.
      */

    }, {
      key: "height",
      get: function get() {
        return this._height;
      },
      set: function set(value) {
        this._height = value;
      }
      /**
      * Creates a Ellipse object identical to the current object.
      * @returns {Ellipse} The newly created Ellipse object.
      */

    }, {
      key: "clone",
      value: function clone() {
        return new Ellipse(this.x, this.y, this.width, this.height);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          x: this.x,
          y: this.y,
          width: this.width,
          height: this.height
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context) {
        context.save();
        context.transform.apply(context, this.transform.matrix());
        context.fillStyle = DrawingUtils.getBrush(context, this.brush, this.getBounds());
        context.strokeStyle = this.pen;
        DrawingUtils.applyLineWidth(context, this.strokeThickness);
        DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
        var x = this.x;
        var y = this.y;
        var w = this.width;
        var h = this.height;
        var kappa = .5522848,
            ox = w / 2 * kappa,
            // control point offset horizontal
        oy = h / 2 * kappa,
            // control point offset vertical
        xe = x + w,
            // x-end
        ye = y + h,
            // y-end
        xm = x + w / 2,
            // x-middle
        ym = y + h / 2; // y-middle

        context.beginPath();
        context.moveTo(x, ym);
        context.bezierCurveTo(x, ym - oy, xm - ox, y, xm, y);
        context.bezierCurveTo(xm + ox, y, xe, ym - oy, xe, ym);
        context.bezierCurveTo(xe, ym + oy, xm + ox, ye, xm, ye);
        context.bezierCurveTo(xm - ox, ye, x, ym + oy, x, ym);
        context.closePath();
        context.fill();
        context.stroke();
        context.restore();
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getBounds",
      value: function getBounds(rect) {
        return new Rect(this.x, this.y, this.width, this.height);
      }
    }, {
      key: "toString",
      value: function toString() {
        return this.x + ", " + this.y + ", " + this.width + ", " + this.height;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var cx = this.x + this.width / 2;
        var cy = this.y + this.height / 2;
        var rx = this.width / 2;
        var ry = this.height / 2;
        var ellipse = svgdoc.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        if (this.transform) ellipse.setAttribute("transform", this.transform.svgMatrix());
        ellipse.setAttribute("cx", cx);
        ellipse.setAttribute("cy", cy);
        ellipse.setAttribute("rx", rx);
        ellipse.setAttribute("ry", ry);
        return ellipse;
      }
    }]);

    return Ellipse;
  }(ComponentBase);

  /**
  * @class Represents a font.
  */

  var Font = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Font class with the specified attributes.
    * @constructor
    * @param {String} name The font name.
    * @param {Number} [size] The font size.
    * @param {Boolean | FontStyle} [bold] true if this font is bold, or false otherwise.
    * @param {Boolean} [italic] true if this font is italic, or false otherwise.
    * @param {Boolean} [underline] true if this font is underlined, or false otherwise.
    */
    function Font(name, size, bold, italic, underline) {
      _classCallCheck(this, Font);

      this._name = name;
      this._size = size;
      this._fontStyle = FontStyle.Regular;

      if (bold != undefined) {
        if (bold in Object.values(FontStyle)) this._fontStyle = bold;else {
          if (bold) this.fontStyle = this.fontStyle | FontStyle.Bold;
          if (italic) this.fontStyle = this.fontStyle | FontStyle.Italic;
          if (underline) this.fontStyle = this.fontStyle | FontStyle.Underline;
        }
      }
    }
    /**
     * Gets or sets the name of this font.
     * @type {String}
        * @summary A string containing font name.
     */


    _createClass(Font, [{
      key: "name",
      get: function get() {
        return this._name;
      },
      set: function set(value) {
        this._name = value;
      }
      /**
       * Gets or sets the size of this font.
       * @type {Number}
          * @summary The font size.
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
       * Gets or sets the style of this font.
       * @type {FontStyle}
          * @summary A member of the FontStyle enumeration.
       */

    }, {
      key: "fontStyle",
      get: function get() {
        return this._fontStyle;
      },
      set: function set(value) {
        this._fontStyle = value;
      }
      /**
      * Gets whether the font is bold.
         * @type {Boolean}
         * @summary true if Bold flag is set in fontStyle, or false otherwise.
      */

    }, {
      key: "bold",
      get: function get() {
        return (this._fontStyle & FontStyle.Bold) != 0;
      }
      /**
      * Gets whether the font is italic.
         * @type {Boolean}
         * @summary true if Italic flag is set in fontStyle, or false otherwise.
      */

    }, {
      key: "italic",
      get: function get() {
        return (this._fontStyle & FontStyle.Italic) != 0;
      }
      /**
      * Gets whether the font is underlined.
         * @type {Boolean}
         * @summary true if Underline flag is set in fontStyle, or false otherwise.
      */

    }, {
      key: "underline",
      get: function get() {
        return (this._fontStyle & FontStyle.Underline) != 0;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          name: this.name,
          size: this.size,
          bold: this.bold,
          italic: this.italic,
          underline: this.underline
        };
      }
    }, {
      key: "toString",
      value: function toString(scale) {
        var size = this.size;
        if (scale) size *= scale;
        var font = "";
        if (this.bold) font += 'bold ';
        if (this.italic) font += 'italic ';
        font += size + 'px ' + this.name;
        return font;
      }
      /**
       * Returns a JSON object describing this font.
       * @returns {Object} The object describing this font.
       */

    }, {
      key: "toObject",
      value: function toObject() {
        return {
          name: this.name,
          size: this.size,
          fontStyle: this.fontStyle
        };
      }
      /**
       * Returns a Font from a JSON object or string describing this font.
       * @returns {Font} The font object.
       */

    }, {
      key: "apply",
      value:
      /**
       * Applies the font properties to a CanvasRenderingContext2D drawing object.
        * @param {CanvasRenderingContext2D} context The CanvasRenderingContext2D drawing object.
        */
      function apply(context) {
        context.font = this.toString(); // todo: investigate bounds param
      }
    }], [{
      key: "fromObject",
      value: function fromObject(obj) {
        if (obj == null) return null;
        var name = obj.fontFamily;
        var size = obj.fontSize;
        var style = obj.fontStyle;
        return new Font(name, size, style);
      }
      /**
      * @private
      */

    }, {
      key: "copy",
      value: function copy(font) {
        return new Font(font.name, font.size, font.bold, font.italic, font.underline);
      }
      /**
      * @private
      */

    }, {
      key: "defaultFont",
      get: function get() {
        return new Font("sans-serif", 3);
      }
    }]);

    return Font;
  }();

  /**
  * @namespace MindFusion.Drawing
  */
  var Gradient = function Gradient(col1, col2, ang) {
    _classCallCheck(this, Gradient);

    this.color1 = col1;
    this.color2 = col2;
    this.angle = ang;
  };

  /**
  * @class  Represents an image.
  * @augments ComponentBase
  */

  var Image = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Image, _ComponentBase);

    var _super = _createSuper(Image);

    /**
    * Initializes a new instance of the Image class.
    * @constructor
    * @param {Rect} bounds The bounds of the image.
    */
    function Image(bounds) {
      var _this;

      _classCallCheck(this, Image);

      _this = _super.call(this);
      _this.loaded = false;
      var g = typeof window !== "undefined" ? window : global;
      if (g.document)
        /**
        * The image to be displayed.
        */
        _this.image = g.document.createElement("img");
      /**
      * The object's bounds.
      */

      _this.bounds = bounds;
      _this.transform = new Matrix();
      _this.clipPath = new Path();
      _this.type = _this.constructor.__typeName;
      _this.imageAlign = ImageAlign.Fit;
      _this.horizontalAlignment = LayoutAlignment.Stretch;
      _this.verticalAlignment = LayoutAlignment.Stretch;
      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Image, [{
      key: "getType",
      value: function getType() {
        return this.type;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "setBounds",
      value: function setBounds(bounds, angle, pivot) {
        this.bounds = bounds;
        if (!pivot) pivot = new Point(this.bounds.x + this.bounds.width / 2, this.bounds.y + this.bounds.height / 2);
        var matrix = new Matrix();
        if (angle !== 0) matrix.rotateAt(angle, pivot);
        this.rotationAngle = angle;
        this.transform = matrix;
      }
    }, {
      key: "getBounds",
      value: function getBounds() {
        return this.bounds;
      } // draw on a canvas rendering context

      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context) {
        if (this.image == null) return;

        if (this.image.src !== '' && this.loaded) {
          if (!this.clipPath.empty()) {
            context.save();
            this.clipPath.addToContext(context);
            context.restore();
            context.save();
            context.clip();
          }

          var scale = GraphicsUnit.getPixel(context._mf_measureUnit);
          var imgDocSize = {
            x: this.image.width * scale,
            y: this.image.height * scale
          };
          var imgDocRect = this.getImageRect(this.bounds, imgDocSize);
          context.save();
          context.transform.apply(context, this.transform.matrix());
          context.drawImage(this.image, imgDocRect.x, imgDocRect.y, imgDocRect.width, imgDocRect.height);
          context.restore();
          if (!this.clipPath.empty()) context.restore();
        }
      }
    }, {
      key: "applyDiagramTransform",
      value: function applyDiagramTransform(context, imgDocRect) {
        var bounds = imgDocRect.clone();
        var matrix = context._mf_transform;
        var p = bounds.topLeft();
        matrix.transformPoint(p);
        bounds.x = p.x;
        bounds.y = p.y;
        bounds.width *= context._mf_scale;
        bounds.height *= context._mf_scale;
        return bounds;
      }
    }, {
      key: "measure",
      value: function measure(maxWidth, maxHeight) {
        var ctx = Component.context;
        this.desiredWidth = this.image.width ? GraphicsUnit.convert(this.image.width, GraphicsUnit.Pixel, ctx.measureUnit) : null;
        this.desiredHeight = this.image.height ? GraphicsUnit.convert(this.image.height, GraphicsUnit.Pixel, ctx.measureUnit) : null;
      }
    }, {
      key: "effectiveMeasuredWidth",
      value: function effectiveMeasuredWidth() {
        return this.desiredWidth;
      }
    }, {
      key: "effectiveMeasuredHeight",
      value: function effectiveMeasuredHeight() {
        return this.desiredHeight;
      }
    }, {
      key: "getImageRect",
      value: function getImageRect(parentRect, imgSize) {
        var imageAlign = this.imageAlign;
        var xoff = 0,
            yoff = 0,
            picw = imgSize.x,
            pich = imgSize.y,
            rect = parentRect;

        switch (imageAlign) {
          case ImageAlign.TopLeft:
            {
              xoff = rect.left();
              yoff = rect.top();
            }
            break;

          case ImageAlign.BottomLeft:
            {
              xoff = rect.left();
              yoff = rect.bottom() - pich;
            }
            break;

          case ImageAlign.TopRight:
            {
              xoff = rect.right() - picw;
              yoff = rect.top();
            }
            break;

          case ImageAlign.BottomRight:
            {
              xoff = rect.right() - picw;
              yoff = rect.bottom() - pich;
            }
            break;

          case ImageAlign.Center:
            {
              xoff = (rect.right() + rect.left() - picw) / 2;
              yoff = (rect.bottom() + rect.top() - pich) / 2;
            }
            break;

          case ImageAlign.TopCenter:
            {
              xoff = rect.x + rect.width / 2 - picw / 2;
              yoff = rect.y;
            }
            break;

          case ImageAlign.BottomCenter:
            {
              xoff = rect.x + rect.width / 2 - picw / 2;
              yoff = rect.bottom() - pich;
            }
            break;

          case ImageAlign.MiddleLeft:
            {
              xoff = rect.x;
              yoff = rect.y + rect.height / 2 - pich / 2;
            }
            break;

          case ImageAlign.MiddleRight:
            {
              xoff = rect.right() - picw;
              yoff = rect.y + rect.height / 2 - pich / 2;
            }
            break;

          case ImageAlign.Fit:
          case ImageAlign.FitLeft:
          case ImageAlign.FitTop:
          case ImageAlign.FitRight:
          case ImageAlign.FitBottom:
            {
              var h = rect.height;
              var w = rect.width;
              if (h == 0) break;
              var ratioCtrl = w / h;
              var ratioPic = picw / pich;

              if (ratioCtrl > ratioPic) {
                //stretch vertically
                pich = h;
                picw = ratioPic * pich;
                yoff = rect.top();
                xoff = (rect.right() + rect.left() - picw) / 2;
                if (imageAlign == ImageAlign.FitLeft) xoff = rect.left();
                if (imageAlign == ImageAlign.FitRight) xoff = rect.right() - picw;
              } else {
                //stretch horizontally
                picw = w;
                if (ratioPic == 0) break;
                pich = picw / ratioPic;
                xoff = rect.left();
                yoff = (rect.bottom() + rect.top() - pich) / 2;
                if (imageAlign == ImageAlign.FitTop) yoff = rect.top();
                if (imageAlign == ImageAlign.FitBottom) yoff = rect.bottom() - pich;
              }
            }
            break;

          case ImageAlign.Stretch:
            {
              picw = rect.right() - rect.left();
              pich = rect.bottom() - rect.top();
              xoff = rect.left();
              yoff = rect.top();
            }
            break;

          case ImageAlign.Tile:
            {
              xoff = rect.left();
              yoff = rect.top();
            }
            break;
        }

        return new Rect(xoff, yoff, picw, pich);
      }
    }, {
      key: "defaultProperty",
      get: function get() {
        return this.image.src;
      },
      set: function set(value) {
        this.image.src = value;
      }
    }, {
      key: "defaultValue",
      get: function get() {
        return "";
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        if (this.image == null || !this.loaded) return;
        context.save();

        if (!this.clipPath.empty()) {
          context.save();
          this.clipPath.addToContext(context);
          context.clip();
        }

        var scale = context._mf_measureUnit != null ? GraphicsUnit.getPixel(context._mf_measureUnit) : 1;
        var imgDocSize = {
          x: (this.image.naturalWidth || this.image.width) * scale,
          y: (this.image.naturalHeight || this.image.height) * scale
        };
        var imgDocRect = this.getImageRect(this.bounds, imgDocSize);
        context.save();
        context.transform.apply(context, this.transform.matrix());
        context.drawImage(this.image, imgDocRect.x, imgDocRect.y, imgDocRect.width, imgDocRect.height);
        context.restore();
        if (!this.clipPath.empty()) context.restore();
        context.restore();
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var element = svgdoc.createElementNS("http://www.w3.org/2000/svg", "image");
        element.setAttributeNS("http://www.w3.org/1999/xlink", "href", this.image.src);
        var imgSize = {
          x: this.image.width,
          y: this.image.height
        };
        var imgRect = this.getImageRect(this.bounds, imgSize);
        element.setAttribute("x", imgRect.x + "px");
        element.setAttribute("y", imgRect.y + "px");
        element.setAttribute("width", imgRect.width + "px");
        element.setAttribute("height", imgRect.height + "px");
        if (this.transform) element.setAttribute("transform", this.transform.svgMatrix());
        return element;
      }
    }]);

    return Image;
  }(ComponentBase);

  var Line = /*#__PURE__*/function () {
    function Line(x1, y1, x2, y2) {
      _classCallCheck(this, Line);

      this.x1 = x1;
      this.y1 = y1;
      this.x2 = x2;
      this.y2 = y2;
      this.transform = new Matrix();
      this._pen = 'black';
      this.strokeThickness = 0;
    } // draw on a canvas rendering context


    _createClass(Line, [{
      key: "draw",
      value: function draw(context, drawShadow) {
        if (this.clipPath && !this.clipPath.empty()) {
          this.clipPath.addToContext(context);
          context.save();
          context.clip();
        }

        if (this.shadow && drawShadow != false) {
          context.save();
          this.shadow.apply(context);
        }

        context.strokeStyle = this.pen;
        DrawingUtils.applyLineWidth(context, this.strokeThickness);
        DrawingUtils.applyLineDash(context, this.strokeThickness, this.strokeDashStyle, this.strokeDashArray, this.strokeDashOffset);
        context.beginPath();
        context.moveTo(this.x1, this.y1);
        context.lineTo(this.x2, this.y2);
        context.stroke();
        if (this.shadow && drawShadow != false) context.restore();
        if (this.clipPath && !this.clipPath.empty()) context.restore();
      }
    }, {
      key: "drawShadow",
      value: function drawShadow(context) {
        if (this.shadow) {
          context.save();
          this.shadow.apply(context);
          DrawingUtils.applyLineWidth(context, this.strokeThickness);
          context.beginPath();
          context.moveTo(this.x1, this.y1);
          context.lineTo(this.x2, this.y2);
          context.strokeStyle = this.shadow.color;
          context.stroke();
          context.restore();
        }
      } //copy the line coordinates from two points

    }, {
      key: "setBounds",
      value: function setBounds(point1, point2) {
        this.x1 = point1.x;
        this.y1 = point1.y;
        this.x2 = point2.x;
        this.y2 = point2.y;
      }
      /**
      * Gets or sets the stroke color used to draw this line.
      * @type {Object}
      * @summary A color string.
      */

    }, {
      key: "pen",
      get: function get() {
        return this._pen;
      },
      set: function set(value) {
        this._pen = value;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        this.draw(context, false);
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        var line = svgdoc.createElementNS("http://www.w3.org/2000/svg", "line");
        if (this.transform) line.setAttribute("transform", this.transform.svgMatrix());
        line.setAttribute("x1", this.x1);
        line.setAttribute("x2", this.x2);
        line.setAttribute("y1", this.y1);
        line.setAttribute("y2", this.y2);
        if (this.pen) line.setAttribute("stroke", this.pen);
        line.setAttribute("stroke-width", this.strokeThickness ? this.strokeThickness / 4 : 1.0 / 4);
        return line;
      }
    }]);

    return Line;
  }();

  /**
  * @namespace MindFusion.Drawing
  */
  var Shadow = /*#__PURE__*/function () {
    function Shadow(color, offsetX, offsetY) {
      _classCallCheck(this, Shadow);

      this.color = color;
      this.offsetX = offsetX;
      this.offsetY = offsetY;
    }

    _createClass(Shadow, [{
      key: "apply",
      value: function apply(context) {
        context.shadowOffsetX = this.offsetX;
        context.shadowOffsetY = this.offsetY;
        context.shadowBlur = 4;
        context.shadowColor = this.color;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {}
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        return null;
      }
    }]);

    return Shadow;
  }();

  /**
  * @class Describes the thickness of a rectangular frame.
  */

  var Thickness = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Thickness class with the specified widths.
    * @constructor
    * @param {Number} left Specifies the width of the left side of the frame.
    * @param {Number} [top] Specifies the width of the top side of the frame.
    * @param {Number} [right] Specifies the width of the right side of the frame.
    * @param {Number} [bottom] Specifies the width of the bottom side of the frame.
    * @param {Boolean} [isRelative] A flag indicating whether the thickness properties are expressed as relative or absolute quantities.
    */
    function Thickness(left, top, right, bottom, isRelative) {
      _classCallCheck(this, Thickness);

      this.left = left;
      this.top = top != undefined ? top : left;
      this.right = right != undefined ? right : left;
      this.bottom = bottom != undefined ? bottom : left;
      this.isRelative = isRelative != undefined ? isRelative : true;
    }
    /**
    * Applies the current thickness to the specified rectangle by deflating the rectangle.
    * @param {Rect} rect The rectangle to deflate.
    */


    _createClass(Thickness, [{
      key: "applyTo",
      value: function applyTo(rect) {
        var width = rect.width - this.width();

        if (width > 0) {
          rect.x += this.left;
          rect.width = width;
        }

        var height = rect.height - this.height();

        if (height > 0) {
          rect.y += this.top;
          rect.height = height;
        }
      }
      /**
      * Applies the current thickness to the specified rectangle by inflating the rectangle.
      * @param {Rect} rect The rectangle to inflate.
      */

    }, {
      key: "addToRect",
      value: function addToRect(rect) {
        rect.x -= this.left;
        rect.y -= this.top;
        rect.width += this.width();
        rect.height += this.height();
      }
    }, {
      key: "add",
      value: function add(thickness) {
        return new Thickness(this.left + thickness.left, this.top + thickness.top, this.right + thickness.right, this.bottom + thickness.bottom);
      }
      /**
      * Converts the current thickness to absolute value relative to the specified size.
      */

    }, {
      key: "toAbsolute",
      value: function toAbsolute(size) {
        return this.isRelative ? new Thickness(this.left * size.width, this.top * size.height, this.right * size.width, this.bottom * size.height) : new Thickness(this.left, this.top, this.right, this.bottom);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          left: this.left,
          top: this.top,
          right: this.right,
          bottom: this.bottom,
          isRelative: this.isRelative
        };
      }
    }, {
      key: "empty",
      value: function empty() {
        return this.left == 0 && this.top == 0 && this.right == 0 && this.bottom == 0;
      } // Properties

      /**
      * Gets or sets the width of the left side of the frame.
      * @type {Number}
         * @summary The width of the left side of the frame.
      */

    }, {
      key: "left",
      get: function get() {
        return this._left;
      },
      set: function set(value) {
        this._left = value;
      }
      /**
      * Gets or sets the width of the right side of the frame.
      * @type {Number}
         * @summary The width of the right side of the frame.
      */

    }, {
      key: "right",
      get: function get() {
        return this._right;
      },
      set: function set(value) {
        this._right = value;
      }
      /**
      * Gets or sets the width of the top side of the frame.
      * @type {Number}
         * @summary The width of the top side of the frame.
      */

    }, {
      key: "top",
      get: function get() {
        return this._top;
      },
      set: function set(value) {
        this._top = value;
      }
      /**
      * Gets or sets the width of the bottom side of the frame.
      * @type {Number}
         * @summary The width of the bottom side of the frame.
      */

    }, {
      key: "bottom",
      get: function get() {
        return this._bottom;
      },
      set: function set(value) {
        this._bottom = value;
      }
      /**
      * @private
      */

    }, {
      key: "width",
      value: function width() {
        return this.left + this.right;
      }
      /**
      * @private
      */

    }, {
      key: "height",
      value: function height() {
        return this.top + this.bottom;
      }
      /**
      * Gets or sets a flag indicating whether the thickness properties are expressed as relative or absolute quantities.
      * @type {Boolean}
         * @summary true if the thickness is relative, or false otherwise.
      */

    }, {
      key: "isRelative",
      get: function get() {
        return this._isRelative;
      },
      set: function set(value) {
        this._isRelative = value;
      }
    }], [{
      key: "copy",
      value: function copy(size) {
        return new Thickness(size.left, size.top, size.right, size.bottom);
      }
    }]);

    return Thickness;
  }();

  /**
  * @class Represents a text container.
  * @augments ComponentBase
  */

  var Text = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Text, _ComponentBase);

    var _super = _createSuper(Text);

    /**
    * Initializes a new instance of the Text class.
    * @constructor
    * @param {String} text The text to be displayed in the container.
    * @param {Rect} bounds The bounds of the container.
    */
    function Text(text, bounds) {
      var _this;

      _classCallCheck(this, Text);

      _this = _super.call(this);
      /**
      * The text to be displayed.
      */

      _this.text = text;

      if (typeof _this.text == "undefined") {
        _this.text = "";
      }

      if (!bounds) bounds = new Rect(0, 0, null, null);
      _this.bounds = bounds;
      _this.x = bounds.x;
      _this.y = bounds.y;
      _this.width = bounds.width;
      _this.height = bounds.height;
      _this.clipPath = new Path();
      _this.textAlignment = Alignment.Near;
      _this.lineAlignment = Alignment.Near;
      _this.baseline = 'middle';
      _this.padding = new Thickness(1, 1, 1, 1);
      _this.type = _this.constructor.__typeName;
      _this.polygonalTextLayout = false;
      _this.outlinePoints = null; // this.enableStyledText;
      // this.cachedText;
      // this.cachedSequences;
      // this.cachedWidth;
      // this.cachedLayout;

      _this.pen = "black";
      _this.lines = null;
      _this.font = new Font("sans-serif", 4);
      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Text, [{
      key: "getType",
      value: function getType() {
        return this.type;
      }
      /**
      * Creates a Text object identical to the current object.
      * @returns {Text} The newly created Text object.
      */

    }, {
      key: "clone",
      value: function clone() {
        var copy = new Text(this.text, this.bounds);
        copy._rotationAngle = this.rotationAngle;
        copy.clipPath = this.clipPath.clone();
        copy.textAlignment = this.textAlignment;
        copy.lineAlignment = this.lineAlignment;
        copy.padding = this.padding;
        copy.fitInBounds = this.fitInBounds;
        copy.enableStyledText = this.enableStyledText;
        copy.polygonalTextLayout = this.polygonalTextLayout;
        if (this.outlinePoints) copy.outlinePoints = this.outlinePoints.slice();
        copy.baseline = this.baseline;
        if (this.stroke) copy.stroke = this.stroke;
        if (this.strokeThickness) copy.strokeThickness = this.strokeThickness;
        return copy;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getLines",
      value: function getLines(context, rect) {
        this.lines = Text.wrapText(context, this.text, rect.width);
        return this.lines;
      } // draw on a canvas rendering context

    }, {
      key: "drawShadow",
      value: function drawShadow(context) {}
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context, drawShadow) {
        if (this.text === '') return;
        var scale = this.ignoreTransform ? 1 : context._mf_scale;
        if (context._mf_minVisibleFontSize != undefined && this.font.size * scale < context._mf_minVisibleFontSize) return;
        this.scale = scale;
        context.save();

        if (!this.clipPath.empty()) {
          this.clipPath.addToContext(context);
          context.clip();
        }

        context.textBaseline = this.baseline;
        context.fillStyle = this.pen;

        if (this.stroke && this.strokeThickness) {
          context.lineWidth = this.strokeThickness * scale;
          context.strokeStyle = DrawingUtils.getBrush(context, this.stroke, this.bounds, true);
        }

        this.lineHeight = this.font.size * scale;
        var layoutRect = this.bounds.clone();
        this.padding.applyTo(layoutRect);

        if (!this.ignoreTransform) {
          if (context._mf_transform) layoutRect = context._mf_transform.transformRect(layoutRect);
          context.setTransform(1, 0, 0, 1, 0, 0);
          context.lineWidth = context.lineWidth * scale;
        }

        if (this.rotationAngle) context.transform.apply(context, this.rotationTransform(layoutRect).matrix());

        if (this.enableStyledText) {
          var sequences = this.parseStyledText(this.text);

          if (this.polygonalTextLayout && this.outlinePoints) {
            var lines = this.getPolygonalStyledLines(context, sequences, layoutRect);
            this.drawPolygonalStyledLines(context, lines, layoutRect);
          } else {
            this.drawStyledText(context, sequences, layoutRect, this.textAlignment, this.lineAlignment);
          }
        } else {
          context.font = this.font.toString(scale);

          if (this.fitInBounds) {
            if (this.polygonalTextLayout && this.outlinePoints) {
              var runs = this.getPolygonalRuns(context, layoutRect);
              this.drawPolygonalRuns(context, runs);
            } else {
              this.getLines(context, layoutRect);
              this.drawLines(context, layoutRect);
            }
          } else {
            if (this.textAlignment == Alignment.Near) context.textAlign = "left";else if (this.textAlignment == Alignment.Center) context.textAlign = "center";else if (this.textAlignment == Alignment.Far) context.textAlign = "right";

            if (this.stroke && this.strokeThickness) {
              context.lineWidth = this.strokeThickness * scale;
              context.strokeText(this.text, layoutRect.x, layoutRect.y);
            }

            context.fillText(this.text, layoutRect.x, layoutRect.y);
          }
        }

        this.layoutRect = layoutRect;
        context.restore();
      }
    }, {
      key: "getIntersectRanges",
      value: function getIntersectRanges(y1, y2, points) {
        if (!points || points.length < 3) return [];
        var segments = [];

        for (var i = 0; i < points.length; i++) {
          var p1 = points[i];
          var p2 = points[(i + 1) % points.length];
          segments.push({
            p1: p1,
            p2: p2
          });
        }

        var getX = function getX(y, p1, p2) {
          var minY = Math.min(p1.y, p2.y);
          var maxY = Math.max(p1.y, p2.y);
          if (Math.abs(minY - maxY) < 0.0001) return null;
          if (y < minY || y >= maxY) return null;
          return p1.x + (y - p1.y) * (p2.x - p1.x) / (p2.y - p1.y);
        };

        var intersectY = function intersectY(y) {
          var intersections = [];

          for (var i = 0; i < segments.length; i++) {
            var x = getX(y, segments[i].p1, segments[i].p2);
            if (x !== null) intersections.push(x);
          }

          intersections.sort(function (a, b) {
            return a - b;
          });
          var ranges = [];

          for (var i = 0; i < intersections.length - 1; i += 2) {
            ranges.push({
              x1: intersections[i],
              x2: intersections[i + 1]
            });
          }

          return ranges;
        };

        var r1 = intersectY(y1);
        var r2 = intersectY(y2);
        var result = [];

        for (var i = 0; i < r1.length; i++) {
          for (var j = 0; j < r2.length; j++) {
            var xStart = Math.max(r1[i].x1, r2[j].x1);
            var xEnd = Math.min(r1[i].x2, r2[j].x2);

            if (xStart < xEnd) {
              result.push({
                x1: xStart,
                x2: xEnd
              });
            }
          }
        }

        return result;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getRunStats",
      value: function getRunStats(runs) {
        if (runs.length === 0) return {
          minY: 0,
          maxY: 0,
          height: 0
        };
        var minY = runs[0].y - this.lineHeight / 2;
        var maxY = runs[runs.length - 1].y + this.lineHeight / 2;
        return {
          minY: minY,
          maxY: maxY,
          height: maxY - minY
        };
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getPolygonalRuns",
      value: function getPolygonalRuns(context, rect) {
        var words = this.text.split(/\s+/).filter(function (w) {
          return w !== "";
        });
        var lineHeight = this.lineHeight;
        var points = this.outlinePoints.map(function (p) {
          return new Point(p.x, p.y);
        });

        if (!this.ignoreTransform && context._mf_transform) {
          context._mf_transform.transformPoints(points);
        }

        if (this.lineAlignment === Alignment.Near) {
          return this.calculateRuns(context, words, rect, points, lineHeight, rect.y);
        }

        if (this.lineAlignment === Alignment.Far) {
          return this.calculateRunsRev(context, words, rect, points, lineHeight, rect.y + rect.height - lineHeight);
        } // Center alignment - iterative approach


        var currentY = rect.y;
        var runs = this.calculateRuns(context, words, rect, points, lineHeight, currentY);
        if (runs.length === 0) return runs;
        var nodeCenter = rect.y + rect.height / 2;

        for (var i = 0; i < 2; i++) {
          var stats = this.getRunStats(runs);
          var blockCenter = (stats.minY + stats.maxY) / 2;
          currentY += nodeCenter - blockCenter;
          runs = this.calculateRuns(context, words, rect, points, lineHeight, currentY);
          if (runs.length === 0) break;
        }

        return runs;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "calculateRuns",
      value: function calculateRuns(context, words, rect, points, lineHeight, startY) {
        if (startY === undefined) startY = rect.y;
        var runs = [];
        var wordIdx = 0;
        var y = startY;

        while (wordIdx < words.length && y + lineHeight <= rect.y + rect.height) {
          var ranges = this.getIntersectRanges(y, y + lineHeight, points);
          var rangeIdx = 0;

          while (rangeIdx < ranges.length && wordIdx < words.length) {
            var range = ranges[rangeIdx];
            var x = range.x1;
            var maxX = range.x2;
            var lineText = "";
            var lineWidth = 0;

            while (wordIdx < words.length) {
              var word = words[wordIdx];

              if (word === "") {
                wordIdx++;
                continue;
              }

              var testText = lineText ? lineText + " " + word : word;
              var measure = context.measureText(testText);

              if (measure.width <= maxX - x) {
                lineText = testText;
                lineWidth = measure.width;
                wordIdx++;
              } else {
                break;
              }
            }

            if (lineText) {
              var runX = x;
              if (this.textAlignment === Alignment.Center) runX += (maxX - x - lineWidth) / 2;else if (this.textAlignment === Alignment.Far) runX += maxX - x - lineWidth;
              runs.push({
                text: lineText,
                x: runX,
                y: y + lineHeight / 2,
                width: lineWidth
              });
            }

            rangeIdx++;
          }

          y += lineHeight;
        }

        return runs;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "calculateRunsRev",
      value: function calculateRunsRev(context, words, rect, points, lineHeight, startY) {
        var runs = [];
        var wordIdx = words.length - 1;
        var y = startY;

        while (wordIdx >= 0 && y >= rect.y) {
          var ranges = this.getIntersectRanges(y, y + lineHeight, points);
          var lineRuns = [];

          for (var i = ranges.length - 1; i >= 0; i--) {
            var range = ranges[i];
            var x = range.x1;
            var maxX = range.x2;
            var lineText = "";
            var lineWidth = 0;
            var wordsInRun = [];

            while (wordIdx >= 0) {
              var word = words[wordIdx];

              if (word === "") {
                wordIdx--;
                continue;
              }

              var testText = wordsInRun.length > 0 ? word + " " + lineText : word;
              var measure = context.measureText(testText);

              if (measure.width <= maxX - x) {
                lineText = testText;
                lineWidth = measure.width;
                wordsInRun.unshift(word);
                wordIdx--;
              } else {
                break;
              }
            }

            if (lineText) {
              var runX = x;
              if (this.textAlignment === Alignment.Center) runX += (maxX - x - lineWidth) / 2;else if (this.textAlignment === Alignment.Far) runX += maxX - x - lineWidth;
              lineRuns.unshift({
                text: lineText,
                x: runX,
                y: y + lineHeight / 2,
                width: lineWidth
              });
            }
          }

          runs = lineRuns.concat(runs);
          y -= lineHeight;
        }

        return runs;
      }
    }, {
      key: "drawPolygonalRuns",
      value: function drawPolygonalRuns(context, runs) {
        for (var i = 0; i < runs.length; i++) {
          var run = runs[i];

          if (this.stroke && this.strokeThickness) {
            context.lineWidth = this.strokeThickness * context._mf_scale;
            context.strokeText(run.text, run.x, run.y);
          }

          context.fillText(run.text, run.x, run.y);

          if (this.font.underline) {
            this.drawUnderline(context, run.x, run.y + this.lineHeight / 2, run.width);
          }
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getPolygonalStyledLines",
      value: function getPolygonalStyledLines(context, sequences, rect) {
        if (sequences.length === 0) return [];
        var scale = this.ignoreTransform ? 1 : context._mf_scale;
        var maxFontSize = this.font.size;

        for (var i = 0; i < sequences.length; i++) {
          if (sequences[i].size > maxFontSize) maxFontSize = sequences[i].size;
        }

        var lineHeight = maxFontSize * scale;
        var points = this.outlinePoints.map(function (p) {
          return new Point(p.x, p.y);
        });

        if (!this.ignoreTransform && context._mf_transform) {
          context._mf_transform.transformPoints(points);
        }

        if (this.lineAlignment === Alignment.Near) {
          return this.calculateStyledLines(context, sequences, rect, points, lineHeight, rect.y);
        }

        var currentY = rect.y;
        var lines = this.calculateStyledLines(context, sequences, rect, points, lineHeight, currentY);
        if (lines.length === 0) return lines;

        if (this.lineAlignment === Alignment.Far) {
          for (var i = 0; i < 2; i++) {
            var h = lines[lines.length - 1].y + lines[lines.length - 1].height - lines[0].y;
            currentY = rect.y + rect.height - h;
            lines = this.calculateStyledLines(context, sequences, rect, points, lineHeight, currentY);
            if (lines.length === 0) break;
          }
        } else if (this.lineAlignment === Alignment.Center) {
          var nodeCenter = rect.y + rect.height / 2;

          for (var i = 0; i < 2; i++) {
            var minY = lines[0].y;
            var maxY = lines[lines.length - 1].y + lines[lines.length - 1].height;
            var blockCenter = (minY + maxY) / 2;
            currentY += nodeCenter - blockCenter;
            lines = this.calculateStyledLines(context, sequences, rect, points, lineHeight, currentY);
            if (lines.length === 0) break;
          }
        }

        return lines;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "calculateStyledLines",
      value: function calculateStyledLines(context, sequences, rect, points, lineHeight, startY) {
        if (startY === undefined) startY = rect.y;
        var lines = [];
        var seqIdx = 0;
        var charIdx = 0;
        var y = startY;

        while (seqIdx < sequences.length && y + lineHeight <= rect.y + rect.height) {
          var ranges = this.getIntersectRanges(y, y + lineHeight, points);
          var line = {
            y: y,
            height: lineHeight,
            ranges: []
          };
          var lineFinished = false;

          for (var i = 0; i < ranges.length && seqIdx < sequences.length; i++) {
            var range = ranges[i];
            var rangeObj = {
              x: range.x1,
              width: range.x2 - range.x1,
              parts: [],
              lineWidth: 0
            };
            var cx = 0;
            var rangeFinished = false;

            while (seqIdx < sequences.length && !rangeFinished) {
              var sequence = sequences[seqIdx];

              if (sequence === Text.LineBreak) {
                seqIdx++;
                charIdx = 0;
                lineFinished = true;
                rangeFinished = true;
                break;
              }

              this.applyFormat(context, sequence);
              var text = sequence.text.substring(charIdx);

              if (text.length === 0) {
                seqIdx++;
                charIdx = 0;
                continue;
              }

              var fittingPart = this.fitInLine(context, text, cx, 0, rangeObj.width, cx === 0);
              fittingPart.format = sequence;
              rangeObj.parts.push(fittingPart);
              cx += fittingPart.advance;

              if (fittingPart.remaining.length > 0) {
                charIdx += (fittingPart.skipped || 0) + fittingPart.text.length;
                rangeFinished = true;
              } else {
                seqIdx++;
                charIdx = 0;
              }
            }

            if (rangeObj.parts.length > 0) {
              rangeObj.lineWidth = cx;
              line.ranges.push(rangeObj);
            }

            if (lineFinished) break;
          }

          if (line.ranges.length > 0) lines.push(line);
          y += lineHeight;
        }

        return lines;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "drawPolygonalStyledLines",
      value: function drawPolygonalStyledLines(context, lines, layoutRect) {
        var lastFormat = null;
        context.textAlign = "left";

        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];

          for (var j = 0; j < line.ranges.length; j++) {
            var range = line.ranges[j];
            var rx = range.x;
            if (this.textAlignment === Alignment.Center) rx += (range.width - range.lineWidth) / 2;else if (this.textAlignment === Alignment.Far) rx += range.width - range.lineWidth;

            for (var k = 0; k < range.parts.length; k++) {
              var part = range.parts[k];
              var linkAdded = null;

              if (part.format !== lastFormat) {
                this.applyFormat(context, part.format);
                lastFormat = part.format;

                if (context._mf_links && part.format.link) {
                  linkAdded = {
                    link: part.format.link,
                    item: context._mf_itemRef
                  };

                  context._mf_links.push(linkAdded);
                }
              }

              var scriptOffset = part.format.scriptOffset;
              var yOffset = scriptOffset === 0 ? 0 : this.font.size * context._mf_scale * (scriptOffset > 0 ? -1 : 1) / 3;

              for (var h = 1; h < Math.abs(scriptOffset); h++) {
                yOffset += yOffset / 3;
              }

              var lineY = line.y + yOffset;
              if (context.textBaseline === 'middle') lineY += line.height / 2;
              var tx = rx + part.dx;

              if (this.stroke && this.strokeThickness) {
                context.lineWidth = this.strokeThickness * context._mf_scale;
                context.strokeText(part.text, tx, lineY);
              }

              context.fillText(part.text, tx, lineY);

              if (linkAdded) {
                var linkRect = new Rect(tx, line.y, part.advance, line.height);
                if (this.ignoreTransform) linkRect = context._mf_transform.transformRect(linkRect);
                linkAdded.rect = linkRect;
              }

              if (part.format.underline) this.drawUnderline(context, tx, lineY + line.height / 2, part.advance);
            }
          }
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "drawLines",
      value: function drawLines(context, rect) {
        if (this.lines.length === 0) return;
        var height = rect.height > 0 ? rect.height : this.lineHeight;
        var maxLines = Math.floor(height / this.lineHeight + 0.00001);
        if (maxLines == 0 && height > this.lineHeight * 0.9) maxLines = 1;
        maxLines = Math.min(maxLines, this.lines.length);
        var textHeight = maxLines * this.lineHeight;
        var y = rect.y;

        switch (this.lineAlignment) {
          case Alignment.Center:
            y += rect.height / 2 - textHeight / 2;
            break;

          case Alignment.Far:
            y += rect.height - textHeight;
            break;
        }

        var x = rect.x;

        switch (this.textAlignment) {
          case Alignment.Near:
            context.textAlign = "left";
            break;

          case Alignment.Center:
            x += rect.width / 2;
            context.textAlign = "center";
            break;

          case Alignment.Far:
            x += rect.width;
            context.textAlign = "right";
            break;
        }

        if (context.textBaseline == 'middle') y += this.lineHeight / 2;

        for (var i = 0; i < maxLines; i++) {
          var line = this.lines[i];
          if (!line) continue;
          var lineY = y + this.lineHeight * i;

          if (this.stroke && this.strokeThickness) {
            context.lineWidth = this.strokeThickness * context._mf_scale;
            context.strokeText(line, x, lineY);
          }

          context.fillText(line, x, lineY);

          if (this.font.underline) {
            lineY += this.lineHeight / 2;
            var measure = context.measureText(line);

            switch (this.textAlignment) {
              case Alignment.Near:
                this.drawUnderline(context, x, lineY, measure.width);
                break;

              case Alignment.Center:
                this.drawUnderline(context, x - measure.width / 2, lineY, measure.width);
                break;

              case Alignment.Far:
                this.drawUnderline(context, x - measure.width, lineY, measure.width);
                break;
            }
          }
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getRotatedBounds",
      value: function getRotatedBounds() {
        var a = new Point(this.x, this.y);
        var d = new Point(this.x + this.width, this.y + this.height);
        var p = [a, d];
        var matrix = this.rotationTransform(this.bounds);
        matrix.transformPoints(p);
        return Rect.fromLTRB(p[0].x, p[0].y, p[1].x, p[1].y);
      } // copy the text coordinates from the specified rect

      /**
      * Sets a value indicating the bounding rectangle of the text container.
      * @param {Rect} bounds The bounding rectangle.
      * @param {Number} [angle] The rotation angle to be applied to the bounding rectangle.
      * @param {Point} [pivot] The center point of the rotation.
      */

    }, {
      key: "setBounds",
      value: function setBounds(bounds, angle, pivot) {
        this.bounds = bounds;
        this.x = bounds.x;
        this.y = bounds.y;
        this.width = bounds.width;
        this.height = bounds.height;
        this._rotationAngle = angle || 0;
        this._rotationPivot = pivot;
      }
      /**
      * Gets a value indicating the bounding rectangle of the text container.
      * @returns {Rect} The bounding rectangle.
      */

    }, {
      key: "getBounds",
      value: function getBounds() {
        return this.bounds;
      }
      /**
      * Gets a value indicating the rotation of the text container.
      * @type {Number}
      * @summary The angle.
      */

    }, {
      key: "rotationAngle",
      get: function get() {
        return this._rotationAngle;
      }
      /**
      * Gets or sets the font used to render text.
      * @type {Font}
      * @summary The font of the text.
      */

    }, {
      key: "font",
      get: function get() {
        return this._font;
      },
      set: function set(value) {
        if (this._font == value) return;
        this._font = value;
      }
      /**
      * Gets or sets the text to render.
      * @type {String}
      * @summary The text.
      */

    }, {
      key: "text",
      get: function get() {
        return this._text;
      },
      set: function set(value) {
        if (this._text == value) return;
        this._text = value;

        if (typeof this._text == "undefined") {
          this._text = "";
        }
      }
    }, {
      key: "rotationTransform",
      value: function rotationTransform(rect) {
        var pivot = this._rotationPivot || new Point(rect.x + rect.width / 2, rect.y + rect.height / 2);
        var matrix = new Matrix();
        if (this.rotationAngle && this.rotationAngle !== 0) matrix.rotateAt(this.rotationAngle, pivot.x, pivot.y);
        return matrix;
      }
    }, {
      key: "drawStyledText",
      value: function drawStyledText(context, sequences, layoutRect, halign, valign) {
        var x = layoutRect.x;
        var y = layoutRect.y;
        var width = layoutRect.width;
        var height = layoutRect.height;
        var lines = this.getStyledLines(context, sequences, width);
        var lastFormat = null;
        var startY = lines[0].height;
        if (context.textBaseline == 'middle') startY /= 2;
        var linesSize = lines.reduce(function (p, c) {
          return p + c.height;
        }, 0);
        if (valign == Alignment.Center) startY += height / 2 - linesSize / 2;
        if (valign == Alignment.Far) startY += height - linesSize;
        startY += y;
        context.textAlign = "left";
        var clip = this.clipToBounds && lines.length > 1;

        if (clip) {
          context.save();
          context.beginPath();
          context.rect(layoutRect.x, layoutRect.y, layoutRect.width, layoutRect.height);
          context.clip();
        }

        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          var lx = 0;
          if (halign == Alignment.Center) lx = width / 2 - line.width / 2;
          if (halign == Alignment.Far) lx = width - line.width;

          for (var j = 0; j < line.length; j++) {
            var linkAdded = null;
            var part = line[j];

            if (part.format != lastFormat) {
              this.applyFormat(context, part.format);
              lastFormat = part.format;

              if (context._mf_links && part.format.link) {
                linkAdded = {
                  link: part.format.link,
                  item: context._mf_itemRef
                };

                context._mf_links.push(linkAdded);
              }
            }

            var scriptOffset = part.format.scriptOffset;
            var yOffset = scriptOffset === 0 ? 0 : this.font.size * context._mf_scale * (scriptOffset > 0 ? -1 : 1) / 3;

            for (var h = 1; h < Math.abs(scriptOffset); h++) {
              yOffset += yOffset / 3;
            }

            var lineY = startY + part.dy + yOffset;
            var lineSize = line.height;
            if (!clip && (lineY < y + lineSize / 4 || lineY > y + height - lineSize / 4)) continue;
            var tx = x + lx + part.dx;

            if (this.stroke && this.strokeThickness) {
              context.lineWidth = this.strokeThickness * context._mf_scale;
              context.strokeText(part.text, tx, lineY);
            }

            context.fillText(part.text, tx, lineY);

            if (linkAdded) {
              var rect = new Rect(tx, lineY, part.advance, lineSize);
              if (this.ignoreTransform) rect = context._mf_transform.transformRect(rect);
              linkAdded.rect = rect;
            }

            if (part.format.underline) this.drawUnderline(context, tx, lineY + lineSize / 2, part.advance);
          }
        }

        if (clip) context.restore();
      }
    }, {
      key: "parseStyledText",
      value: function parseStyledText(text) {
        if (this.cachedText == text && this.cachedSequences) return this.cachedSequences; //this.cachedLayout = null;

        this.cachedText = text;
        text = text.replace(/\r\n/g, "<br />").replace(/[\r\n]/g, "<br />");
        text = text.replace(/<color=/g, "<color value=");
        text = text.replace(/<a=/g, "<a href=");
        text = text.replace(/<size=/g, "<size value=");
        if (!Text.parser) Text.parser = document.createElement('div');
        var parser = Text.parser;
        parser.innerHTML = text;
        var sequences = [];
        this.collectSequences(parser, sequences, {});
        this.cachedSequences = sequences;
        return sequences;
      }
    }, {
      key: "collectSequences",
      value: function collectSequences(node, sequences, currentFormat) {
        var nodeName = node.nodeName.toLowerCase();

        if (nodeName == "#text") {
          var value = node.nodeValue;
          var sequence = this.createSequence(value, currentFormat);
          sequences.push(sequence);
        } else if (nodeName == "br") {
          sequences.push(Text.LineBreak);
        } else {
          if (nodeName == "color") nodeName += "=" + node.getAttribute("value");
          if (nodeName == "a") nodeName += "=" + node.getAttribute("href");
          if (nodeName == "size") nodeName += "=" + node.getAttribute("value");
          this.addToFormat(nodeName, currentFormat);

          for (var i = 0; i < node.childNodes.length; i++) {
            var childNode = node.childNodes[i];
            this.collectSequences(childNode, sequences, currentFormat);
          }

          this.removeFromFormat(nodeName, currentFormat);
        }
      }
    }, {
      key: "createSequence",
      value: function createSequence(text, format) {
        return {
          text: text,
          italic: format["i"] > 0,
          bold: format["b"] > 0,
          underline: format["u"] > 0 || format["a"],
          scriptOffset: format.sup ? format.sup : 0 - (format.sub ? format.sub : 0),
          link: format.a ? format.a : null,
          color: format.colors ? format.colors[format.colors.length - 1] : null,
          size: format.size ? format.size : this.font.size
        };
      }
    }, {
      key: "addToFormat",
      value: function addToFormat(specifier, format) {
        if (specifier.indexOf("color") == 0) {
          if (!format.colors) format.colors = [];
          var color = specifier.split('=')[1];
          format.colors.push(color);
          return;
        }

        if (specifier.indexOf("a=") == 0) {
          if (!format.colors) format.colors = [];
          format.colors.push("blue");
          var href = specifier.split('=')[1];
          format["a"] = href;
          return;
        }

        if (specifier.indexOf("size") == 0) {
          var size = specifier.split('=')[1];
          format.size = +size;
          return;
        }

        var value = format[specifier];
        if (!value) value = 0;
        value++;
        format[specifier] = value;
      }
    }, {
      key: "removeFromFormat",
      value: function removeFromFormat(specifier, format) {
        if (specifier.indexOf("color") == 0) {
          format.colors.pop();
          return;
        }

        if (specifier.indexOf("a") == 0) {
          format.colors.pop();
          format.a = null;
          return;
        }

        if (specifier.indexOf("size") == 0) {
          format.size = null;
          return;
        }

        format[specifier]--;
      }
    }, {
      key: "drawUnderline",
      value: function drawUnderline(context, x, y, length) {
        if (!this.stroke) {
          if (this.strokeThickness !== undefined) context.lineWidth = this.strokeThickness * context._mf_scale;
          context.strokeStyle = context.fillStyle;
        }

        if (context.setLineDash) context.setLineDash([]);
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + length, y);
        context.stroke();
      }
    }, {
      key: "getStyledLines",
      value: function getStyledLines(context, sequences, width) {
        /* todo: pixel width is different for overview
        if (this.cachedWidth == width && this.cachedLayout)
        return this.cachedLayout;
        this.cachedWidth = width;*/
        var lines = [];
        var line = [];
        line.width = 0;
        var lineStart = true;
        var cx = 0;
        var cy = 0;
        var lineHeight = 0;
        var scale = this.ignoreTransform ? 1 : context._mf_scale;

        function newLine(height) {
          line.height = height;
          lines.push(line);
          line = [];
          line.width = 0;
          cy += height;
          cx = 0;
          lineStart = true;
          lineHeight = 0;
        }

        for (var i = 0; i < sequences.length; i++) {
          var sequence = sequences[i];
          lineHeight = Math.max(sequence.size * scale, lineHeight);

          if (sequence === Text.LineBreak) {
            newLine(this.font.size * scale);
            continue;
          }

          this.applyFormat(context, sequence);
          var remaining = sequence.text;

          while (remaining.length > 0) {
            var fittingPart = this.fitInLine(context, remaining, cx, cy, width, lineStart);
            fittingPart.format = sequence;
            line.push(fittingPart);
            line.width += fittingPart.advance;
            if (lineHeight == 0) lineHeight = sequence.size * scale;
            remaining = fittingPart.remaining;

            if (remaining.length > 0) {
              newLine(lineHeight);
            } else {
              cx += fittingPart.advance;
              lineStart = false;
            }
          }
        }

        if (line.length > 0) {
          line.height = lineHeight;
          lines.push(line);
        } //this.cachedLayout = lines;


        return lines;
      }
    }, {
      key: "findWhitespace",
      value: function findWhitespace(text, start) {
        var index = text.substring(start).search(/\s+/);
        return index > -1 ? index + start : text.length;
      }
    }, {
      key: "fitInLine",
      value: function fitInLine(context, text, x, y, maxX, lineStart) {
        var skipped = 0;

        if (lineStart) {
          while (text.length > 0 && /\s/.test(text.charAt(0))) {
            text = text.substring(1);
            skipped++;
          }
        }

        var measure = context.measureText(text);

        if (x + measure.width > maxX) {
          var prevWspos = 0;
          var prevWidth = 0;

          for (var i = 0; i <= text.length;) {
            var wspos = this.findWhitespace(text, i);
            measure = context.measureText(text.substring(0, wspos));

            if (x + measure.width > maxX) {
              var fits = text.substring(0, prevWspos);
              if (fits.length == 0 && lineStart) return this.fitInLineWrapByChar(context, text, x, y, maxX, lineStart, skipped);
              return {
                remaining: text.substring(fits.length),
                advance: prevWidth,
                text: fits,
                dx: x,
                dy: y,
                skipped: skipped
              };
            }

            prevWspos = wspos;
            prevWidth = measure.width;
            i = wspos + 1;
          }
        }

        return {
          remaining: "",
          advance: measure.width,
          text: text,
          dx: x,
          dy: y,
          skipped: skipped
        };
      }
    }, {
      key: "fitInLineWrapByChar",
      value: function fitInLineWrapByChar(context, text, x, y, maxX, lineStart, skipped) {
        if (skipped === undefined) skipped = 0;

        if (lineStart && skipped === 0) {
          while (text.length > 0 && /\s/.test(text.charAt(0))) {
            text = text.substring(1);
            skipped++;
          }
        }

        var measure = context.measureText(text);

        if (x + measure.width > maxX) {
          var prevWidth = 0;

          for (var i = 1; i <= text.length; i++) {
            measure = context.measureText(text.substring(0, i));

            if (x + measure.width > maxX) {
              var fits = text.substring(0, i - 1);

              if (fits.length == 0 && lineStart) {
                fits = text.substring(0, 1);
                prevWidth = measure.width;
              }

              return {
                remaining: text.substring(fits.length),
                advance: prevWidth,
                text: fits,
                dx: x,
                dy: y,
                skipped: skipped
              };
            }

            prevWidth = measure.width;
          }
        }

        return {
          remaining: "",
          advance: measure.width,
          text: text,
          dx: x,
          dy: y,
          skipped: skipped
        };
      }
    }, {
      key: "applyFormat",
      value: function applyFormat(context, sequence) {
        var font = "";
        var scale = this.ignoreTransform ? 1 : context._mf_scale;

        for (var i = 0; i < Math.abs(sequence.scriptOffset); i++) {
          scale *= 66 / 100;
        }

        if (sequence.bold) font = "bold " + font;
        if (sequence.italic) font = "italic " + font;

        if (sequence.size) {
          var sizedFont = Font.copy(this.font);
          sizedFont.size = sequence.size;
          font += sizedFont.toString(scale);
        } else font += this.font.toString(scale);

        context.font = font;
        if (sequence.color) context.fillStyle = sequence.color;else context.fillStyle = this.pen;
        context._mf_currentLink = sequence.link;
      }
    }, {
      key: "measurePlainText",
      value: function measurePlainText(context, maxWidth) {
        var m = this.padding;
        if (this.text === '') return new Size(m.left + m.right, m.top + m.bottom);
        var scale = this.ignoreTransform ? 1 : context._mf_scale;
        context.save();
        this.lineHeight = this.font.size * scale;
        if (maxWidth != Number.MAX_VALUE) maxWidth *= scale;
        if (!this.ignoreTransform) context.setTransform(1, 0, 0, 1, 0, 0);
        context.font = this.font.toString(scale);
        var width = 0;
        var height = 0;

        if (this.polygonalTextLayout && this.outlinePoints) {
          var layoutRect = this.bounds.clone();
          this.padding.applyTo(layoutRect);
          if (!this.ignoreTransform && context._mf_transform) layoutRect = context._mf_transform.transformRect(layoutRect);
          var runs = this.getPolygonalRuns(context, layoutRect);
          var stats = this.getRunStats(runs);
          width = 0;

          for (var i = 0; i < runs.length; i++) {
            width = Math.max(width, runs[i].width);
          }

          height = stats.height;
        } else {
          var lines = Text.wrapText(context, this.text, maxWidth);
          var lw = 0;

          for (var i = 0; i < lines.length; i++) {
            lw = Math.max(lw, context.measureText(lines[i]).width);
          }

          width = lw;
          height = this.lineHeight * lines.length;
        }

        context.restore();
        return new Size(width / scale + m.left + m.right, height / scale + m.top + m.bottom);
      }
    }, {
      key: "measureStyledText",
      value: function measureStyledText(context, maxWidth) {
        var m = this.padding;
        if (this.text === '') return new Size(m.left + m.right, m.top + m.bottom);
        var scale = this.ignoreTransform ? 1 : context._mf_scale;
        context.save();
        this.lineHeight = this.font.size * scale;
        if (maxWidth != Number.MAX_VALUE) maxWidth *= scale;
        if (!this.ignoreTransform) context.setTransform(1, 0, 0, 1, 0, 0);
        var sequences = this.parseStyledText(this.text);
        var width = 0;
        var height = 0;

        if (this.polygonalTextLayout && this.outlinePoints) {
          var layoutRect = this.bounds.clone();
          this.padding.applyTo(layoutRect);
          if (!this.ignoreTransform && context._mf_transform) layoutRect = context._mf_transform.transformRect(layoutRect);
          var lines = this.getPolygonalStyledLines(context, sequences, layoutRect);

          for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            var lw = 0;

            for (var j = 0; j < line.ranges.length; j++) {
              lw += line.ranges[j].lineWidth;
            }

            width = Math.max(width, lw);
          }

          if (lines.length > 0) height = lines[lines.length - 1].y + lines[lines.length - 1].height - lines[0].y;
        } else {
          var lines = this.getStyledLines(context, sequences, maxWidth);
          height = lines.reduce(function (p, c) {
            return p + c.height;
          }, 0);
          width = 0;

          for (var i = 0; i < lines.length; i++) {
            width = Math.max(width, lines[i].width);
          }
        }

        context.restore();
        if (!this.ignoreTransform) width += 1;
        return new Size(width / scale + m.left + m.right, height / scale + m.top + m.bottom);
      }
      /**
      * Gets or sets the horizontal alignment of this text.
      * @type {Alignment}
      * @summary A member of the Alignment enumeration.
      */

    }, {
      key: "textAlignment",
      get: function get() {
        return this._textAlignment;
      },
      set: function set(value) {
        if (this._textAlignment != value) {
          this._textAlignment = value;
        }
      }
      /**
      * Gets or sets the vertical alignment of this text.
      * @type {Alignment}
      * @summary A member of the Alignment enumeration.
      */

    }, {
      key: "lineAlignment",
      get: function get() {
        return this._lineAlignment;
      },
      set: function set(value) {
        if (this._lineAlignment != value) {
          this._lineAlignment = value;
        }
      }
    }, {
      key: "defaultProperty",
      get: function get() {
        return this.text;
      },
      set: function set(value) {
        this.text = value;
      }
    }, {
      key: "defaultValue",
      get: function get() {
        return "";
      }
    }, {
      key: "measure",
      value: function measure(maxWidth, maxHeight) {
        var ctx = Component.context;
        if (!this.text) return new Size(this.padding.width(), this.padding.height());
        if (maxWidth) maxWidth -= this.padding.width();
        var size = ctx.measureString(this.text, this.font, null, this.enableStyledText);

        if (maxWidth && size.width > maxWidth) {
          var layoutWidth = maxWidth ? maxWidth : Number.MAX_VALUE;
          var layoutRect = new Rect(0, 0, layoutWidth, Number.MAX_VALUE);
          size = ctx.measureString(this.text, this.font, layoutRect, this.enableStyledText);
        }

        this.desiredWidth = size.width + this.padding.width();
        this.desiredHeight = size.height + this.padding.height();
      }
    }, {
      key: "effectiveMeasuredWidth",
      value: function effectiveMeasuredWidth() {
        return this.desiredWidth;
      }
    }, {
      key: "effectiveMeasuredHeight",
      value: function effectiveMeasuredHeight() {
        return this.desiredHeight;
      }
    }, {
      key: "drawPdf",
      value: function drawPdf(context) {
        var oldIgnore = this.ignoreTransform;
        this.ignoreTransform = true;

        try {
          this.draw(context, false);
        } finally {
          this.ignoreTransform = oldIgnore;
        }
      }
    }, {
      key: "createSvgElement",
      value: function createSvgElement(svgdoc) {
        if (this.text == "") return null;
        var context = svgdoc._mf_context;
        var fillText = context.fillText;
        var scale = context._mf_scale;
        var adjustX = 8;
        var adjustY = 4;

        if (this.ignoreTransform || this.enableStyledText) {
          adjustX = 0;
          adjustY = -1;
          if (this.ignoreTransform) scale = 1;
        }

        adjustX = 0;
        adjustY = 0;
        var g = svgdoc.createElementNS("http://www.w3.org/2000/svg", "g");
        var center = this.bounds.center();
        var transform = "";
        if (this.rotationAngle) transform += "rotate(" + this.rotationAngle + " " + center.x + " " + center.y + ")";
        transform += "scale(" + 1 / scale + ")";
        g.setAttribute("transform", transform);

        try {
          context.fillText = function (text, x, y) {
            var textElement = svgdoc.createElementNS("http://www.w3.org/2000/svg", "text");
            textElement.textContent = text;
            textElement.setAttribute("stroke", "none");
            textElement.setAttribute("fill", context.fillStyle);
            textElement.setAttribute("style", "font: " + context.font);
            textElement.setAttribute("x", x - adjustX);
            textElement.setAttribute("y", y - adjustY); // + fontSize

            textElement.setAttribute("dominant-baseline", "central");

            switch (context.textAlign) {
              case "left":
                textElement.setAttribute("text-anchor", "start");
                break;

              case "center":
                textElement.setAttribute("text-anchor", "middle");
                break;

              case "right":
                textElement.setAttribute("text-anchor", "end");
                break;
            } //textElement.setAttribute("transform",
            //	"rotate(" + angle + " " + x + " " + y + ")");


            g.appendChild(textElement);
          };

          this.draw(context, false);
        } catch (e) {}

        context.fillText = fillText;
        return g;
      }
      /**
      * For internal use only.
      * @private
      */

    }], [{
      key: "wrapText",
      value: function wrapText(context, text, maxWidth) {
        var lines = text.split("\n");
        if (maxWidth == Number.MAX_VALUE) return lines;
        var wrappedLines = [];
        lines.forEach(function (line) {
          Text.wrapLine(context, line, maxWidth, wrappedLines);
        });
        return wrappedLines;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "wrapLine",
      value: function wrapLine(context, text, maxWidth, lines) {
        var words = text.split(' ');
        var lastWord = '';

        for (var i = 0; i < words.length; i++) {
          var word = words[i];
          var m = context.measureText(lastWord + word).width;

          if (m < maxWidth) {
            if (i == 0) lastWord += word;else lastWord += ' ' + word;
          } else {
            if (lastWord != '') lines.push(lastWord);
            lastWord = word;
          }

          if (i == words.length - 1) {
            lines.push(lastWord);
            break;
          }
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getMinWidth",
      value: function getMinWidth(text, font, context, scale) {
        context.save();
        context.scale(scale, scale);
        context.font = font;
        var words = text.split(/\s{1,}/);
        var w = 0;
        var width = 0;

        for (var i = 0; i < words.length; i++) {
          w = context.measureText(words[i]).width;

          if (w > width) {
            width = w;
          }
        }

        context.restore();
        return width;
      }
    }]);

    return Text;
  }(ComponentBase);
  Text.LineBreak = {};

  /**
  * @class A component that displays video stream.
  * @augments ComponentBase
  */

  var Video = /*#__PURE__*/function (_ComponentBase) {
    _inherits(Video, _ComponentBase);

    var _super = _createSuper(Video);

    /**
    * Initializes a new instance of the Video class.
    * @constructor
    * @param {Rect} bounds The bounds of the Video.
    */
    function Video(bounds) {
      var _this;

      _classCallCheck(this, Video);

      _this = _super.call(this);
      _this.loaded = false;
      /*
      * The Video to be displayed.
      */

      _this.video = document.createElement("video");
      _this.video.controls = true;

      var that = _assertThisInitialized(_this);

      _this.video.onplaying = function () {
        that.invalidate();
      };
      /**
      * The object's bounds.
      */


      _this.bounds = bounds;

      _this.video.setAttribute("controls", "controls");

      _this.transform = new Matrix();
      _this.type = _this.constructor.__typeName;
      _this._mediaLocation = '';
      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Video, [{
      key: "getType",
      value: function getType() {
        return this.type;
      }
      /**
      * Creates a Video object identical to the current object.
      * @returns {Video}
      */

    }, {
      key: "clone",
      value: function clone() {
        return new Video(new Rect(this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height));
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "setBounds",
      value: function setBounds(bounds) {
        this.bounds = bounds;
      }
    }, {
      key: "getBounds",
      value: function getBounds() {
        return this.bounds;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "draw",
      value: function draw(context) {
        if (this.video == null) return;

        if (this.video.src !== '') {
          context.save();
          context.transform.apply(context, this.transform.matrix());
          context.drawImage(this.video, this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height);

          if (this.isPlaying()) {
            this.invalidate(true);
          }

          context.restore();
        }
      }
      /**
      * Gets or sets URL of the video stream displayed in this component.
      * @type {String}
      * @summary A URL string that identifies the video to play.
      */

    }, {
      key: "mediaLocation",
      get: function get() {
        return this._mediaLocation;
      },
      set: function set(value) {
        if (this._mediaLocation !== value) {
          this._mediaLocation = value;
          this.video.src = value;
        }
      }
      /**
       * Starts playing the video stream.
       */

    }, {
      key: "play",
      value: function play() {
        if (!this.isPlaying()) {
          this.video.play();
          this.invalidate();
          return true;
        }

        return false;
      }
      /**
       * Detects if video is playing.
       */

    }, {
      key: "isPlaying",
      value: function isPlaying() {
        var playing = !this.video.paused && !this.video.ended && this.video.readyState > 2;
        return playing;
      }
      /**
       * Pauses the video.
       */

    }, {
      key: "pause",
      value: function pause() {
        return this.video.pause();
      }
    }, {
      key: "defaultProperty",
      get: function get() {
        return this.video.src;
      },
      set: function set(value) {
        this.video.src = value;
      }
    }, {
      key: "defaultValue",
      get: function get() {
        return "";
      }
    }, {
      key: "setParentComponent",
      value: function setParentComponent(value) {
        this.parentComponent = value;
      }
    }, {
      key: "invalidate",
      value: function invalidate(force) {
        if (this.parentComponent && this.parentComponent.invalidate) {
          this.parentComponent.invalidate(force);
        }
      }
    }, {
      key: "removedFromDiagram",
      value: function removedFromDiagram() {
        this.video.currentTime = 0;
        this.pause();
      }
    }]);

    return Video;
  }(ComponentBase);

  /**
  * @namespace MindFusion.Drawing
  */
  /**
  * @class Represents a pen.
  * @property {Color} color Gets or sets the color of this Pen.
  * @property {Number} width Gets or sets the width of this Pen.
  * @property {DashStyle} dashStyle Gets or sets the dash style of this Pen.
  */
  var Pen = /** @class */ (function () {
      /**
       * Initializes a new instance of the Pen class.
       * @param {Brush | Color | string} brush The color of this pen.
       * @param {Number} [width] The width of this pen.
       */
      function Pen(brush, width) {
          if (brush instanceof Brush)
              this.m_color = brush.color;
          else if (brush instanceof Color)
              this.m_color = brush;
          else if (typeof brush === 'string')
              this.m_color = new Color(brush);
          this.m_width = width;
      }
      /**
       * Applies the pen properties to a CanvasRenderingContext2D drawing object.
       * @param {CanvasRenderingContext2D} context The CanvasRenderingContext2D drawing object.
       */
      Pen.prototype.apply = function (context) {
          context.strokeStyle = this.color.value;
          context.lineWidth = this.width;
          if (!context.setLineDash)
              return;
          var scale = 2;
          if (this.dashStyle == DashStyle.Dash) {
              context.setLineDash([4 * scale, scale]);
          }
          else if (this.dashStyle == DashStyle.Dot) {
              context.setLineDash([scale, scale]);
          }
          else if (this.dashStyle == DashStyle.DashDot) {
              context.setLineDash([4 * scale, scale, scale, scale]);
          }
          else if (this.dashStyle == DashStyle.DashDotDot) {
              context.setLineDash([4 * scale, scale, scale, scale, scale, scale]);
          }
          else {
              context.setLineDash([]);
          }
          if (this.m_lineJoin != undefined) {
              if (this.m_lineJoin == LineJoin.Miter)
                  context.lineJoin = "miter";
              if (this.m_lineJoin == LineJoin.Bevel)
                  context.lineJoin = "bevel";
              if (this.m_lineJoin == LineJoin.Round)
                  context.lineJoin = "round";
          }
      };
      /**
       * Returns a string representation of this pen.
       * @returns {String} The string representation of this pen.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      Pen.prototype.toString = function () {
          return this.color.value || this.color.rgbValue;
      };
      /**
       * Returns a Pen from a string describing this pen.
       * @returns {Pen} The pen object.
       * @remarks Used for backward compatibility with the JSLib class.
       */
      Pen.fromObject = function (obj) {
          if (obj == null)
              return null;
          if (obj instanceof String || typeof obj == "string")
              return new Pen(obj);
          return new Pen("black");
      };
      /**
      * Determines whether the specified object is equal to this LinearGradientBrush.
      * @param {Object} The object to compare with.
      * @returns {Boolean} true if the specified object is equal to this LinearGradientBrush; otherwise, false.
      */
      Pen.prototype.equals = function (obj) {
          if (obj instanceof Pen)
              return obj == this;
          if (obj instanceof String)
              return this.color.value == obj;
          return false;
      };
      Object.defineProperty(Pen.prototype, "color", {
          /**
           * Gets the color of this pen.
           * @returns {Color} The color of this pen.
           */
          get: function () { return this.m_color; },
          /**
           * Sets the  color of this pen.
           * @param {Color} value The color of this pen.
           */
          set: function (value) { this.m_color = value; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Pen.prototype, "width", {
          /**
           * Gets the width of this pen.
           * @returns {Number} The width of this pen.
           */
          get: function () { return this.m_width; },
          /**
           * Sets the width of this pen.
           * @param {Number} value The width of this pen.
           */
          set: function (value) { this.m_width = value; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Pen.prototype, "dashStyle", {
          /**
           * Gets the dash style of this pen.
           * @returns {DashStyle} The dash style of this pen.
           */
          get: function () { return this.m_dashStyle; },
          /**
           * Sets the line join of this pen.
           * @param {DashStyle} value The line join of this pen.
           */
          set: function (value) { this.m_dashStyle = value; },
          enumerable: false,
          configurable: true
      });
      Object.defineProperty(Pen.prototype, "lineJoin", {
          /**
           * Gets the line join of this pen.
           * @returns {LineJoin} The line join of this pen.
           */
          get: function () { return this.m_lineJoin; },
          /**
           * Sets the line join of this pen.
           * @param {LineJoin} value The line join of this pen.
           */
          set: function (value) { this.m_lineJoin = value; },
          enumerable: false,
          configurable: true
      });
      return Pen;
  }());

  /**
  * @namespace MindFusion.Drawing
  */
  /**
  * @class Contains helper functions for drawing on a Canvas element.
  * @property {CanvasRenderingContext2D} context Gets or sets the underlying CanvasRenderingContext2D drawing object.
  */
  var Graphics = /** @class */ (function () {
      /**
       * Initializes a new instance of the Graphics class.
       * @param {CanvasRenderingContext2D} context The CanvasRenderingContext2D drawing object.
       */
      function Graphics(context) {
          this.context = context;
          //ControlUtils.registerClass(this, "Graphics");
      }
      /**
       * Clears the canvas.
       */
      Graphics.prototype.clear = function () {
          this.context.clearRect(0, 0, this.context.canvas.width, this.context.canvas.height);
      };
      /**
       * Starts a new figure.
       * @param {Pen} [pen] The pen to stroke the figure with.
       * @param {Brush} [brush] The brush to fill the figure with.
       * @param {Rect} [bounds] The bounds to which the brush should be applied.
       */
      Graphics.prototype.beginFigure = function (pen, brush, bounds) {
          if (brush) {
              brush.apply(this.context, bounds);
          }
          if (pen) {
              pen.apply(this.context);
          }
          this.context.beginPath();
      };
      /**
       * Closes the current figure.
       * @param {Pen} [pen] The pen to stroke the figure with.
       * @param {Brush} [brush] The brush to fill the figure with.
       * @param {Rect} [bounds] The bounds to which the brush should be applied.
       */
      Graphics.prototype.closeFigure = function (pen, brush, bounds) {
          this.context.closePath();
          if (brush) {
              brush.apply(this.context, bounds);
              this.context.fill();
          }
          if (pen) {
              pen.apply(this.context);
              this.context.stroke();
          }
      };
      Graphics.prototype.drawLine = function (pen) {
          var params = [];
          for (var _i = 1; _i < arguments.length; _i++) {
              params[_i - 1] = arguments[_i];
          }
          this.context.beginPath();
          pen.apply(this.context);
          if (params[0] instanceof Point && params[1] instanceof Point) {
              var p1 = params[0];
              var p2 = params[1];
              this.context.moveTo(p1.x, p1.y);
              this.context.lineTo(p2.x, p2.y);
          }
          else {
              this.context.moveTo(params[0], params[1]);
              this.context.lineTo(params[2], params[3]);
          }
          this.context.stroke();
      };
      /**
       * Draws a series of straight lines.
       * @param {Pen} pen The pen to draw the lines with.
       * @param {Point[]} points The points of the lines to draw.
       */
      Graphics.prototype.drawLines = function (pen, points) {
          if (points.length < 2)
              return;
          this.context.beginPath();
          pen.apply(this.context);
          this.context.moveTo(points[0].x, points[0].y);
          for (var i = 1; i < points.length; i++) {
              this.context.lineTo(points[i].x, points[i].y);
          }
          this.context.stroke();
      };
      /**
       * Draws a polygon.
       * @param {Pen} pen The pen to draw the polygon with.
       * @param {Point[]} points The points describing the polygon.
       */
      Graphics.prototype.drawPolygon = function (pen, points) {
          if (points.length < 2)
              return;
          this.context.beginPath();
          if (pen)
              pen.apply(this.context);
          this.context.moveTo(points[0].x, points[0].y);
          for (var i = 1; i < points.length; i++) {
              this.context.lineTo(points[i].x, points[i].y);
          }
          this.context.closePath();
          if (pen)
              this.context.stroke();
      };
      /**
       * Fills a polygon.
       * @param {Brush} brush The brush to fill the polygon with.
       * @param {Point[]} points The points describing the polygon.
       */
      Graphics.prototype.fillPolygon = function (brush, points) {
          if (points.length < 2)
              return;
          this.context.beginPath();
          var bb = Geometry.getBoundingBox(points);
          brush.apply(this.context, bb);
          this.context.moveTo(points[0].x, points[0].y);
          for (var i = 1; i < points.length; i++) {
              this.context.lineTo(points[i].x, points[i].y);
          }
          this.context.closePath();
          this.context.fill();
      };
      /**
       * Draws a string.
       * @param {String} text The string to draw.
       * @param {Font} font The font to use.
       * @param {Brush} brush The brush to use.
       * @param {Point|Rect} location The position at which to draw.
       * @param {StringFormat} [format] The format to use.
       */
      Graphics.prototype.drawString = function (text, font, brush, location, format) {
          brush.apply(this.context);
          font.apply(this.context);
          this.context.textAlign = "start";
          this.context.textBaseline = "top";
          var rect;
          if (location instanceof Rect) {
              rect = location;
          }
          else if (location instanceof Point) {
              var size = this.measureString(text, font);
              rect = new Rect(location.x, location.y, size.width, size.height);
          }
          var p = rect.topLeft();
          if (format != undefined) {
              switch (format.alignment) {
                  case StringAlignment.Near:
                      p.x = location.x;
                      break;
                  case StringAlignment.Center:
                      p.x = location instanceof Point ? location.x : location.x + rect.width / 2;
                      this.context.textAlign = "center";
                      break;
                  case StringAlignment.Far:
                      p.x = location instanceof Point ? location.x : location.x + rect.width;
                      this.context.textAlign = "end";
                      break;
              }
              switch (format.lineAlignment) {
                  case StringAlignment.Near:
                      p.y = location.y;
                      break;
                  case StringAlignment.Center:
                      p.y = location instanceof Point ? location.y : location.y + rect.height / 2;
                      this.context.textBaseline = "middle";
                      break;
                  case StringAlignment.Far:
                      p.y = location instanceof Point ? location.y : location.y + rect.height;
                      this.context.textBaseline = "bottom";
                      break;
              }
          }
          this.context.fillText(text, p.x, p.y);
          if ((font.fontStyle & FontStyle.Underline) != 0) {
              this.drawUnderline(text, font, p, format);
          }
      };
      Graphics.prototype.drawUnderline = function (text, font, location, format) {
          this.context.save();
          var textSize = this.measureString(text, font);
          this.context.lineWidth = 1;
          this.context.strokeStyle = this.context.fillStyle;
          var locX = location.x;
          var locY = location.y + textSize.height + 2;
          if (format != undefined) {
              if (format.alignment && format.alignment == StringAlignment.Center)
                  locX -= textSize.width / 2;
              if (format.lineAlignment && format.lineAlignment == StringAlignment.Center)
                  locY -= textSize.height / 2;
          }
          this.context.beginPath();
          this.context.moveTo(locX, locY);
          this.context.lineTo(locX + textSize.width, locY);
          this.context.stroke();
          this.context.restore();
      };
      /**
      * Draws a spline curve.
       * @param {Pen} pen The pen to stroke the curve with.
       * @param {Point[]} points The points describing the curve.
      */
      Graphics.prototype.drawCurve = function (pen, points) {
          if (points.length < 2)
              return;
          this.context.beginPath();
          pen.apply(this.context);
          this.context.moveTo(points[0].x, points[0].y);
          var i;
          for (i = 1; i < points.length - 2; i++) {
              var xc = (points[i].x + points[i + 1].x) / 2;
              var yc = (points[i].y + points[i + 1].y) / 2;
              this.context.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
          }
          if (i < points.length - 1)
              this.context.quadraticCurveTo(points[i].x, points[i].y, points[i + 1].x, points[i + 1].y);
          this.context.stroke();
      };
      /**
       * Draws a rectangle.
       * @param {Pen} pen The pen to stroke the rectangle with.
       * @param {Rect} rect The rectangle to draw.
       */
      Graphics.prototype.drawRectangle = function (pen, rect) {
          pen.apply(this.context);
          this.context.strokeRect(rect.x, rect.y, rect.width, rect.height);
      };
      /**
       * Fills a rectangle.
       * @param {Brush} brush The pen to fill the rectangle with.
       * @param {Rect} rect The rectangle to fill.
       */
      Graphics.prototype.fillRectangle = function (brush, rect) {
          brush.apply(this.context, rect);
          this.context.fillRect(rect.x, rect.y, rect.width, rect.height);
      };
      /**
       * Draws an ellipse.
       * @param {Pen} pen The pen to stroke the ellipse with.
       * @param {Rect} rect The rectangle describing the ellipse.
       */
      Graphics.prototype.drawEllipse = function (pen, rect) {
          this.context.save();
          pen.apply(this.context);
          var x = rect.x;
          var y = rect.y;
          var w = rect.width;
          var h = rect.height;
          var kappa = .5522848;
          var ox = (w / 2) * kappa; // control point offset horizontal
          var oy = (h / 2) * kappa; // control point offset vertical
          var xe = x + w; // x-end
          var ye = y + h; // y-end
          var xm = x + w / 2; // x-middle
          var ym = y + h / 2; // y-middle
          this.context.beginPath();
          this.context.moveTo(x, ym);
          this.context.bezierCurveTo(x, ym - oy, xm - ox, y, xm, y);
          this.context.bezierCurveTo(xm + ox, y, xe, ym - oy, xe, ym);
          this.context.bezierCurveTo(xe, ym + oy, xm + ox, ye, xm, ye);
          this.context.bezierCurveTo(xm - ox, ye, x, ym + oy, x, ym);
          this.context.closePath();
          this.context.stroke();
          this.context.restore();
      };
      /**
       * Fills an ellipse.
       * @param {Brush} brush The brush to fill the ellipse with.
       * @param {Rect} rect The rectangle describing the ellipse.
       */
      Graphics.prototype.fillEllipse = function (brush, rect) {
          this.context.save();
          brush.apply(this.context, rect);
          var x = rect.x;
          var y = rect.y;
          var w = rect.width;
          var h = rect.height;
          var kappa = .5522848;
          var ox = (w / 2) * kappa; // control point offset horizontal
          var oy = (h / 2) * kappa; // control point offset vertical
          var xe = x + w; // x-end
          var ye = y + h; // y-end
          var xm = x + w / 2; // x-middle
          var ym = y + h / 2; // y-middle
          this.context.beginPath();
          this.context.moveTo(x, ym);
          this.context.bezierCurveTo(x, ym - oy, xm - ox, y, xm, y);
          this.context.bezierCurveTo(xm + ox, y, xe, ym - oy, xe, ym);
          this.context.bezierCurveTo(xe, ym + oy, xm + ox, ye, xm, ye);
          this.context.bezierCurveTo(xm - ox, ye, x, ym + oy, x, ym);
          this.context.closePath();
          this.context.fill();
          this.context.restore();
      };
      /**
       * Draws a pie.
       * @param {Pen} pen The pen to stroke the pie with.
       * @param {Rect} rect The bounds of the pie.
       * @param {Number} radius The radius of the pie.
       * @param {Number} startAngle The startAngle of the pie.
       * @param {Number} endAngle The endAngle of the pie.
       * @param {Boolean} [doughnut] True if the pie should be a doughnut, otherwise false.
       */
      Graphics.prototype.drawPie = function (pen, rect, radius, startAngle, endAngle, doughnut) {
          this.context.save();
          if (pen)
              pen.apply(this.context);
          var center = rect.center();
          this.context.beginPath();
          if (!doughnut)
              this.context.moveTo(center.x, center.y);
          this.context.arc(center.x, center.y, radius, startAngle, endAngle, false);
          if (doughnut)
              this.context.arc(center.x, center.y, radius / 2, endAngle, startAngle, true);
          this.context.closePath();
          if (pen)
              this.context.stroke();
          this.context.restore();
      };
      /**
       * Fills a pie.
       * @param {Brush} brush The brush to fill the pie with.
       * @param {Rect} rect The bounds of the pie.
       * @param {Number} radius The radius of the pie.
       * @param {Number} startAngle The startAngle of the pie.
       * @param {Number} endAngle The endAngle of the pie.
       * @param {Boolean} [doughnut] True if the pie should be a doughnut, otherwise false.
       */
      Graphics.prototype.fillPie = function (brush, rect, radius, startAngle, endAngle, doughnut) {
          this.context.save();
          brush.apply(this.context, rect);
          var center = rect.center();
          this.context.beginPath();
          this.context.moveTo(center.x, center.y);
          this.context.arc(center.x, center.y, radius, startAngle, endAngle, false);
          if (doughnut)
              this.context.arc(center.x, center.y, radius / 2, endAngle, startAngle, true);
          this.context.closePath();
          this.context.fill();
          this.context.restore();
      };
      /**
       * Draws an image.
       * @param {HTMLImageElement} image The image to draw.
       * @param {Rect} rect The bounds of the image.
       * @param {ImageAlign} align The align to use.
       */
      Graphics.prototype.drawImage = function (image, rect, align) {
          if (image) {
              switch (align) {
                  case ImageAlign.Center:
                      this.context.drawImage(image, (rect.right() + rect.x - image.width) / 2, (rect.bottom() + rect.y - image.height) / 2, image.width, image.height);
                      break;
                  case ImageAlign.Fit:
                      var rb = rect.width / rect.height;
                      var ri = image.width / image.height;
                      if (rb > ri)
                          this.context.drawImage(image, (rect.right() + rect.x - image.width * ri) / 2, rect.y, ri * image.height, rect.height);
                      else
                          this.context.drawImage(image, rect.x, (rect.bottom() + rect.y - image.width / ri) / 2, rect.width, ri * image.width);
                      break;
                  case ImageAlign.Stretch:
                      this.context.drawImage(image, rect.x, rect.y, rect.width, rect.height);
                      break;
                  case ImageAlign.Tile:
                      for (var w = 0; w < rect.width; w += image.width) {
                          for (var h = 0; h < rect.height; h += image.height) {
                              this.context.drawImage(image, w, h, image.width, image.height);
                          }
                      }
                      break;
                  case ImageAlign.TopLeft:
                      this.context.drawImage(image, rect.x, rect.y, image.width, image.height);
                      break;
                  case ImageAlign.BottomLeft:
                      this.context.drawImage(image, rect.x, rect.bottom() - image.height, image.width, image.height);
                      break;
                  case ImageAlign.TopRight:
                      this.context.drawImage(image, rect.right() - image.width, rect.y, image.width, image.height);
                      break;
                  case ImageAlign.BottomRight:
                      this.context.drawImage(image, rect.right() - image.width, rect.bottom() - image.height, image.width, image.height);
                      break;
                  case ImageAlign.TopCenter:
                      this.context.drawImage(image, rect.x + rect.width / 2 - image.width / 2, rect.y, image.width, image.height);
                      break;
                  case ImageAlign.BottomCenter:
                      this.context.drawImage(image, rect.x + rect.width / 2 - image.width / 2, rect.bottom() - image.height, image.width, image.height);
                      break;
                  case ImageAlign.MiddleLeft:
                      this.context.drawImage(image, rect.x, rect.y + rect.height / 2 - image.height / 2, image.width, image.height);
                      break;
                  case ImageAlign.MiddleRight:
                      this.context.drawImage(image, rect.right() - image.width, rect.y + rect.height / 2 - image.height / 2, image.width, image.height);
                      break;
              }
          }
      };
      /**
       * Checks if the given point is within the bounds of the given polygon.
       * @param {Point} point The point to check.
       * @param {Point[]} poly The points describing the polygon.
       * @returns {boolean] True if the point lies within polygon bounds, otherwise false.
       */
      Graphics.prototype.pointInPoly = function (point, poly) {
          this.save();
          this.drawPolygon(null, poly);
          var result = this.context.isPointInPath(point.x, point.y);
          this.restore();
          return result;
      };
      /**
       * Checks if the given point is within the bounds of the given pie.
       * @param {Point} point The point to check.
       * @param {Rect} rect The bounds of the pie.
       * @param {Number} radius The radius of the pie.
       * @param {Number} startAngle The startAngle of the pie.
       * @param {Number} endAngle The endAngle of the pie.
       * @param {Boolean} [doughnut] True if the pie is a doughnut, otherwise false.
       * @returns {Boolean} True if the point lies within pie bounds, otherwise false.
       */
      Graphics.prototype.pointInPie = function (point, rect, radius, startAngle, endAngle, doughnut) {
          this.save();
          this.drawPie(null, rect, radius, startAngle, endAngle, doughnut);
          var result = this.context.isPointInPath(point.x, point.y);
          this.restore();
          return result;
      };
      /**
       * Saves the current graphics state.
       */
      Graphics.prototype.save = function () {
          this.context.save();
      };
      /**
       * Restores to a previously saved graphics state.
       */
      Graphics.prototype.restore = function () {
          this.context.restore();
      };
      /**
       * Sets the clip rectangle.
       * @param {Rect} rect The clip rectangle
       */
      Graphics.prototype.clip = function (rect) {
          this.context.rect(rect.x, rect.y, rect.width, rect.height);
          this.context.clip();
      };
      /**
       * Sets a translate transform.
       * @param {Number} x The distance to translate along the x-axis.
       * @param {Number} y The distance to translate along the y-axis.
       */
      Graphics.prototype.translate = function (x, y) {
          this.context.translate(x, y);
      };
      /**
       * Sets a transform.
       * @param {Matrix} transform The transform matrix.
       */
      Graphics.prototype.setTransform = function (transform) {
          this.context.transform.apply(this.context, transform.matrix());
      };
      /**
       * Gets the size of the specified string.
       * @param {String} text The string to measure.
       * @param {Font} font The font to use.
       * @param {Number} [width] The maximum width.
       * @returns {Size} The size of the given string when drawn with the given font.
       */
      Graphics.prototype.measureString = function (text, font, width) {
          this.save();
          this.context.font = font.toString();
          var twidth = this.context.measureText(text).width;
          var size = new Size(twidth, font.size);
          this.restore();
          return size;
      };
      Object.defineProperty(Graphics.prototype, "context", {
          /**
           * Gets the underlying CanvasRenderingContext2D object.
           * @returns {CanvasRenderingContext2D} The underlying CanvasRenderingContext2D object.
           */
          get: function () { return this.m_context; },
          /**
           * Sets the underlying CanvasRenderingContext2D object.
           * @param {CanvasRenderingContext2D} value The underlying CanvasRenderingContext2D object.
           */
          set: function (value) { this.m_context = value; },
          enumerable: false,
          configurable: true
      });
      return Graphics;
  }());

  exports.Arc = Arc;
  exports.Bezier = Bezier;
  exports.Border3D = Border3D;
  exports.Brush = Brush;
  exports.CardinalSpline = CardinalSpline;
  exports.Circle = Circle;
  exports.Color = Color;
  exports.Component = Component;
  exports.ComponentBase = ComponentBase;
  exports.Container = Container;
  exports.DashStyle = DashStyle;
  exports.DistanceToSegment = DistanceToSegment;
  exports.DrawingUtils = DrawingUtils;
  exports.Ellipse = Ellipse;
  exports.Font = Font;
  exports.FontStyle = FontStyle;
  exports.Geometry = Geometry;
  exports.Gradient = Gradient;
  exports.Graphics = Graphics;
  exports.GraphicsUnit = GraphicsUnit;
  exports.Image = Image;
  exports.ImageAlign = ImageAlign;
  exports.LayoutAlignment = LayoutAlignment;
  exports.Line = Line;
  exports.LineJoin = LineJoin;
  exports.LinearGradientBrush = LinearGradientBrush;
  exports.Matrix = Matrix;
  exports.Path = Path;
  exports.PathParser = PathParser;
  exports.Pen = Pen;
  exports.Point = Point;
  exports.Rect = Rect;
  exports.Shadow = Shadow;
  exports.Size = Size;
  exports.StringAlignment = StringAlignment;
  exports.StringFormat = StringFormat;
  exports.Text = Text;
  exports.Thickness = Thickness;
  exports.Vector = Vector;
  exports.Video = Video;
  exports.Visibility = Visibility;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
