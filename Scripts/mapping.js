(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/drawing'), require('@mindfusion/common'), require('@mindfusion/common-collections')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/drawing', '@mindfusion/common', '@mindfusion/common-collections'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Mapping = {}), global.MindFusion.Controls, global.MindFusion.Drawing, global.MindFusion.Common, global.MindFusion.Common.Collections));
}(this, (function (exports, controls, drawing, common, commonCollections) { 'use strict';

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

  /** 
  * @namespace MindFusion.Mapping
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
  * @class Specifies a location in a geographic coordinate system.
  */
  var LatLong = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the LatLong class.
    * @constructor
    * @param {Number} latitude The latitude of the location.
    * @param {Number} longitude The longitude of the location.
    */
    function LatLong(latitude, longitude) {
      _classCallCheck(this, LatLong);

      this._latitude = latitude;
      this._longitude = longitude;
    }
    /**
    * Gets the latitude of the location.
    * @type {Number} 
    * @summary The latitude in degrees.
    */


    _createClass(LatLong, [{
      key: "latitude",
      get: function get() {
        return this._latitude;
      }
      /**
      * Gets the longitude of the location.
      * @type {Number} 
      * @summary The longitude in degrees.
      */

    }, {
      key: "longitude",
      get: function get() {
        return this._longitude;
      }
    }, {
      key: "toObject",
      value: function toObject() {
        return {
          latitude: this.latitude,
          longitude: this.longitude
        };
      }
    }], [{
      key: "fromObject",
      value: function fromObject(obj) {
        return new LatLong(obj.latitude, obj.longitude);
      }
    }, {
      key: "parse",
      value: function parse(value) {
        if (value) {
          var lat = value.split(",")[0].trim();
          var long = value.split(",")[1].trim();
          return new LatLong(parseFloat(lat), parseFloat(long));
        }

        return null;
      }
    }]);

    return LatLong;
  }();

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

  var css_248z$5 = ".mfm-marker-container\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  left:0;\r\n  z-index: 100;\r\n}\r\n.mfm-marker\r\n{\r\n  position: absolute;\r\n  cursor: pointer;\r\n}\r\n.mfm-marker.mfm-hidden\r\n{\r\n  display: none;\r\n}\r\n/* .mfm-marker.mfm-css-marker\r\n{\r\n  height: 16px;\r\n  width: 16px;\r\n  border-radius:50%;\r\n  background-color:#000;\r\n} */\r\n.mfm-marker.mfm-css-marker\r\n{\r\n  height: 0;\r\n  width: 0;\r\n  border-left: 9px solid transparent;\r\n  border-right: 9px solid transparent;\r\n  border-top: 20px solid #000;\r\n}\r\n.mfm-marker.mfm-css-marker::before\r\n{\r\n  position: absolute;\r\n  top: -30px;\r\n  left: -9px;\r\n  content: \" \";\r\n  height: 6px;\r\n  width: 6px;\r\n  border-radius: 50%;\r\n  border: 6px solid #000;\r\n  background-color: #fff;\r\n}\r\n.mfm-circle-marker\r\n{\r\n  border-radius: 50%;\r\n  border: 1px solid #666;\r\n  background-color: rgba(100, 100, 100, 0.5);\r\n}";
  styleInject(css_248z$5);

  var css_248z$4 = ".mfm-bubble\r\n{\r\n  position: absolute;\r\n  background-color: #fff;\r\n  border: 1px solid;\r\n  text-align: center;\r\n  border-radius: 6px;\r\n  padding: 10px;\r\n  margin: 0px;\r\n  cursor: default;\r\n  white-space: nowrap;\r\n}\r\n.mfm-bubble.mfm-bubble-multiline \r\n{\r\n   white-space: pre;\r\n   text-align: left;\r\n }\r\n.mfm-bubble.mfm-hidden\r\n{\r\n  display: block !important;\r\n  visibility: hidden;\r\n  opacity: 0;\r\n}\r\n.mfm-bubble:not(.mfm-hidden)\r\n{\r\n  display: block !important;\r\n  visibility: visible;\r\n  opacity: 1;\r\n}\r\n.mfm-bubble-top::after {\r\n  position: absolute;\r\n  content: \" \";\r\n  margin-left: -5px;\r\n  border-width: 4px;\r\n  border-style: solid;\r\n  border-color: #fff transparent transparent transparent;\r\n  top: 100%;\r\n  left: 50%;\r\n}\r\n.mfm-bubble-top::before {\r\n  position: absolute;\r\n  content: \" \";\r\n  margin-left: -6px; \r\n  border-width: 5px;\r\n  border-style: solid;\r\n  border-color: #000 transparent transparent transparent;\r\n  top: 100%;\r\n  left: 50%;\r\n}\r\n.mfm-bubble > .mfm-button-close\r\n{\r\n   position: absolute;\r\n   top: 0;\r\n   right:0;\r\n   transform: scale(0.5);\r\n   cursor: pointer;\r\n}\r\n.mfm-bubble > .mfm-button-close:after\r\n{\r\n  content: \"\\274c\";\r\n}\r\n.mfm-bubble > span\r\n{\r\n  display: block;\r\n  margin-right: 10px;\r\n}\r\n";
  styleInject(css_248z$4);

  var css_248z$3 = ".mfm-hint-container\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  left:0;\r\n  z-index: 300;\r\n}\r\n.mfm-hint{\r\n  position: absolute;\r\n  background-color:rgba(0,0,0,0.5);\r\n  color: #fff;\r\n  text-align: center;\r\n  padding: 4px;\r\n  margin: 0px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  cursor: pointer;\r\n  pointer-events: none;\r\n}\r\n.mfm-hint.mfm-hidden\r\n{\r\n  display: block !important;\r\n  visibility: hidden;\r\n  opacity: 0;\r\n}\r\n.mfm-hint:not(.mfm-hidden)\r\n{\r\n  display: block !important;\r\n  visibility: visible;\r\n  opacity: 1;\r\n}";
  styleInject(css_248z$3);

  /**
  * @class Represents a decoration element drawn over the map.
  */

  var Decoration = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the Decoration class.
     * @constructor
     * @param {LatLong} [location] The location of this decoration in geographical coordinates.
     */
    function Decoration(location) {
      _classCallCheck(this, Decoration);

      if (location) this._location = location;
      this._offset = new drawing.Point(0, 0);
      this._visible = true;
      this.align = "top";
      this._propertyChanged = new controls.EventDispatcher();
    }
    /**
    * Returns a reference to the decoration DOM element.
    */


    _createClass(Decoration, [{
      key: "element",
      get: function get() {
        return this._element;
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        this.location = LatLong.fromObject(obj.location);
        if (obj.offset) this.offset = obj.offset;
        if (obj.visible != undefined) this.visible = obj.visible;
        this.cssClass = obj.cssClass;
        this.text = controls.DomUtils.unescapeHtml(obj.text);
        this.id = obj.id;
        this.data = obj.data;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          location: this.location.toObject(),
          offset: this.offset,
          visible: this.visible,
          cssClass: this.cssClass,
          text: controls.DomUtils.escapeHtml(this.text),
          id: this.id,
          data: this.data
        };
      }
    }, {
      key: "dispose",
      value: function dispose() {
        if (this.element) controls.DomUtils.removeNode(this.element, this.element.parentNode);
        delete this._element;
      }
    }, {
      key: "draw",
      value: function draw() {
        var element = document.createElement("div");
        this._element = element;
        if (this.cssClass) controls.DomUtils.addCssClass(this.element, this.cssClass);
        controls.DomUtils.setCssClass(this.element, "mfm-hidden", !this.visible);
        return element;
      }
    }, {
      key: "updatePos",
      value: function updatePos(position) {
        var l;

        if (this.align == "none") {
          l = position;
        } else {
          if (!this.bounds || this.bounds.isEmpty()) this.bounds = controls.DomUtils.getBounds(this.element);
          l = new drawing.Point(position.x - this.bounds.width / 2, position.y - this.bounds.height);
          if (this.align == "center") l = new drawing.Point(position.x - this.bounds.width / 2, position.y - this.bounds.height / 2);else if (this.align == "bottom") l = new drawing.Point(position.x - this.bounds.width / 2, position.y);
          this.bounds = new drawing.Rect(l.x, l.y, this.bounds.width, this.bounds.height);
        }

        this.element.style.left = l.x + this._offset.x + 'px';
        this.element.style.top = l.y + this._offset.y + 'px';
      }
    }, {
      key: "show",
      value: function show() {
        this.visible = true;
      }
    }, {
      key: "hide",
      value: function hide() {
        this.visible = false;
      }
      /**
      * Gets or sets the location of this decoration.
      * @type {LatLong} 
      * @summary LatLong instance representing the geographic coordinates of this decoration.
      */

    }, {
      key: "location",
      get: function get() {
        return this._location;
      },
      set: function set(value) {
        if (this._location != value) {
          var oldValue = this._location;
          this._location = value;
          this.onPropertyChanged('location', oldValue, value);
        }
      }
      /**
      * Gets or sets the offset of this decoration.
      * @type {Point} 
      * @summary A Point instance representing the client offset of this decoration.
      */

    }, {
      key: "offset",
      get: function get() {
        return this._offset;
      },
      set: function set(value) {
        if (this._offset != value) {
          var oldValue = this._offset;
          this._offset = value;
          this.onPropertyChanged('offset', oldValue, value);
        }
      }
      /**
      * Gets or sets the visibility of this decoration.
      * @type {Boolean} 
      * @summary True if the decoration is visible, otherwise false.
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

          if (this.element) {
            controls.DomUtils.setCssClass(this.element, "mfm-hidden", !this._visible);
          }

          this.onPropertyChanged('visible', oldValue, value);
        }
      }
      /**
      * Gets or sets the css class of the decoration.
      * @type {String} 
      * @summary The name of the css class of the decoration.
      */

    }, {
      key: "cssClass",
      get: function get() {
        return this._cssClass;
      },
      set: function set(value) {
        var oldValue = this._cssClass;
        this._cssClass = value;

        if (this.element) {
          controls.DomUtils.removeCssClass(this.element, oldValue);
          controls.DomUtils.addCssClass(this.element, value);
        }
      }
      /**
       * Gets or sets the display text of the decoration.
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
      * Gets or sets the string identificator of the decoration.
      * @type {String} 
      * @summary The string identificator.
      */

    }, {
      key: "id",
      get: function get() {
        return this._id;
      },
      set: function set(value) {
        this._id = value;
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
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        this._propertyChanged.raiseEvent(this, new common.PropertyEventArgs(name, oldValue, newValue));
      }
    }]);

    return Decoration;
  }();

  /**
  * @class Represents a text decoration.
  */

  var Bubble = /*#__PURE__*/function (_Decoration) {
    _inherits(Bubble, _Decoration);

    var _super = _createSuper(Bubble);

    /**
     * Initializes a new instance of the Bubble class.
     * @constructor
      * @param {LatLong} [location] The location of this bubble in geographical coordinates.
      * @param {String} [text] The text of this bubble.
     */
    function Bubble(location, text) {
      var _this;

      _classCallCheck(this, Bubble);

      _this = _super.call(this, location);
      if (text != undefined) _this._text = text;
      _this._multiline = true;

      _this.closeClickHandler = function (e) {
        return _this.onCloseClick(e);
      };

      return _this;
    }

    _createClass(Bubble, [{
      key: "dispose",
      value: function dispose() {
        if (this.element) {
          var b = this.element.querySelector(".mfm-button-close");
          if (b) b.removeEventListener("mouseup", this.closeClickHandler);
        }

        _get(_getPrototypeOf(Bubble.prototype), "dispose", this).call(this);
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Bubble.prototype), "fromJson", this).call(this, obj);

        this.multiline = obj.multiline;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = _get(_getPrototypeOf(Bubble.prototype), "toJson", this).call(this);

        obj.type = "Bubble";
        obj.multiline = this.multiline;
        return obj;
      }
    }, {
      key: "draw",
      value: function draw(pos) {
        if (this.element) return this.element;

        var element = _get(_getPrototypeOf(Bubble.prototype), "draw", this).call(this);

        element.classList.add("mfm-bubble");
        element.classList.add("mfm-bubble-top");
        controls.DomUtils.setCssClass(element, "mfm-bubble-multiline", this._multiline);
        element.style.left = pos.x + "px";
        element.style.top = pos.y + "px";
        var s = document.createElement("div");
        s.innerHTML = this.text;
        element.appendChild(s);
        var b = document.createElement("a");
        b.className = "mfm-button-close";
        b.addEventListener("mouseup", this.closeClickHandler);
        element.appendChild(b);
        return element;
      }
    }, {
      key: "onCloseClick",
      value: function onCloseClick(e) {
        this.visible = false;
        this._layer.parent.mouseDownPos = null;
        controls.DomUtils.eventHandled(e, true);
      }
      /**
      * Gets or sets a value indicating whether the bubble's text can be on more than one line.
      * @type {Boolean} 
      * @summary true if the text can be on more than one line, otherwise false.
      */

    }, {
      key: "multiline",
      get: function get() {
        return this._multiline;
      },
      set: function set(value) {
        this._multiline = value;

        if (this.element) {
          controls.DomUtils.setCssClass(this.element, "mfm-bubble-multiline", this._multiline);
        }
      }
    }]);

    return Bubble;
  }(Decoration);

  /**
  * @class Specifies a rectangular area in a geographic coordinate system.
  */

  var LatLongRect = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the LatLongRect class.
    * @constructor
    * @param {Number} minLatitude The minimum latitude of the area.
    * @param {Number} minLongitude The minimum longitude of the area.
    * @param {Number} maxLatitude The maximum latitude of the area.
    * @param {Number} maxLongitude The maximum longitude of the area.
    */
    function LatLongRect(minLatitude, minLongitude, maxLatitude, maxLongitude) {
      _classCallCheck(this, LatLongRect);

      this._minLatitude = minLatitude;
      this._minLongitude = minLongitude;
      this._maxLatitude = maxLatitude;
      this._maxLongitude = maxLongitude;
    }
    /**
    * Gets the minimum latitude of the area.
    * @type {Number} 
    * @summary The minimum latitude in degrees.
    */


    _createClass(LatLongRect, [{
      key: "minLatitude",
      get: function get() {
        return this._minLatitude;
      }
      /**
      * Gets the minimum longitude of the area.
      * @type {Number} 
      * @summary The minimum longitude in degrees.
      */

    }, {
      key: "minLongitude",
      get: function get() {
        return this._minLongitude;
      }
      /**
      * Gets the maximum latitude of the area.
      * @type {Number} 
      * @summary The maximum latitude in degrees.
      */

    }, {
      key: "maxLatitude",
      get: function get() {
        return this._maxLatitude;
      }
      /**
      * Gets the maximum longitude of the area.
      * @type {Number} 
      * @summary The maximum longitude in degrees.
      */

    }, {
      key: "maxLongitude",
      get: function get() {
        return this._maxLongitude;
      }
      /**
      * Gets the minimum coordinate of the area.
      * @type {LatLong} 
      * @summary The minimum coordinate of the area.
      */

    }, {
      key: "minLatLong",
      get: function get() {
        return new LatLong(this._minLatitude, this._minLongitude);
      }
      /**
      * Gets the maximum coordinate of the area.
      * @type {LatLong} 
      * @summary The maximum coordinate of the area.
      */

    }, {
      key: "maxLatLong",
      get: function get() {
        return new LatLong(this._maxLatitude, this._maxLongitude);
      }
      /**
      * Creates a LatLongRect instance from center coordinate and size.
      * @param {LatLong} location The center coordinate.
      * @param {Size} size The size in meters.
      * @returns {LatLongRect} A LatLongRect instance.
      */

    }, {
      key: "toObject",
      value: function toObject() {
        return {
          minLatitude: this.minLatitude,
          minLongitude: this.minLongitude,
          maxLatitude: this.maxLatitude,
          maxLongitude: this.maxLongitude
        };
      }
    }], [{
      key: "fromCenter",
      value: function fromCenter(location, size) {
        var r_earth = 6378137;
        var dy = size.height / 2;
        var dx = size.width / 2;
        var minLat = location.latitude + -dy / r_earth * (180 / Math.PI);
        var minLong = location.longitude + -dx / r_earth * (180 / Math.PI) / Math.cos(location.latitude * Math.PI / 180);
        var maxLat = location.latitude + dy / r_earth * (180 / Math.PI);
        var maxLong = location.longitude + dx / r_earth * (180 / Math.PI) / Math.cos(location.latitude * Math.PI / 180);
        return new LatLongRect(minLat, minLong, maxLat, maxLong);
      }
    }, {
      key: "fromObject",
      value: function fromObject(obj) {
        return new LatLongRect(obj.minLatitude, obj.minLongitude, obj.maxLatitude, obj.maxLongitude);
      }
    }]);

    return LatLongRect;
  }();

  /**
  * @class Represents a hint that shows the marker text when hovered.
  * @private
  */

  var Hint = /*#__PURE__*/function (_Decoration) {
    _inherits(Hint, _Decoration);

    var _super = _createSuper(Hint);

    /**
     * Initializes a new instance of the Hint class.
     * @constructor
     */
    function Hint(location, text) {
      var _this;

      _classCallCheck(this, Hint);

      _this = _super.call(this, location);
      _this.text = text;
      _this.visible = false;
      _this.align = "bottom";
      return _this;
    }
    /**
    * For internal use only.
    * @private
    */


    _createClass(Hint, [{
      key: "draw",
      value: function draw(pos) {
        var element = _get(_getPrototypeOf(Hint.prototype), "draw", this).call(this);

        element.classList.add("mfm-hint");
        if (this.align == "none") element.classList.add("mfm-cursorhint"); //element.style.left = pos.x + "px";
        //element.style.top = pos.y + "px";

        element.innerText = this.text;
        return element;
      }
    }, {
      key: "show",
      value: function show(pos) {
        if (this.align == "none") this.updatePos(pos);

        _get(_getPrototypeOf(Hint.prototype), "show", this).call(this);
      }
    }]);

    return Hint;
  }(Decoration);

  /**
  * @class Represents a decoration drawing.
  */

  var Drawing = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the Drawing class.
     * @constructor
     */
    function Drawing() {
      _classCallCheck(this, Drawing);

      this._visible = true;
      this._fill = null;
      this._stroke = "#000";
      this._strokeThickness = 1;
      this._strokeDashStyle = 0;
      this._pixelThickness = false;
      this._propertyChanged = new controls.EventDispatcher();
    }

    _createClass(Drawing, [{
      key: "fromJson",
      value: function fromJson(obj) {
        this.visible = obj.visible;
        this.fill = obj.fill;
        this.stroke = obj.stroke;
        this.strokeThickness = obj.strokeThickness;
        this.pixelThickness = obj.pixelThickness;
        this.strokeDashStyle = obj.strokeDashStyle;
        this.text = controls.DomUtils.unescapeHtml(obj.text);
        this.id = obj.id;
        this.data = obj.data;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          visible: this.visible,
          fill: this.fill,
          stroke: this.stroke,
          strokeThickness: this.strokeThickness,
          pixelThickness: this.pixelThickness,
          strokeDashStyle: this.strokeDashStyle,
          text: controls.DomUtils.escapeHtml(this.text),
          id: this.id,
          data: this.data
        };
      }
    }, {
      key: "draw",
      value: function draw(context) {
        var path = this.getPath();
        path.pen = this._stroke;
        path.strokeThickness = this.scaledThickness;
        path.strokeDashStyle = this._strokeDashStyle;
        path.brush = this._fill;
        path.lineJoin = "round";
        path.draw(context);
      }
    }, {
      key: "containsPoint",
      value: function containsPoint(point) {
        return this.path.getBounds().containsPoint(point);
      }
    }, {
      key: "getPoints",
      value: function getPoints() {
        return [];
      }
    }, {
      key: "getBounds",
      value: function getBounds() {
        return this.path.getBounds();
      }
    }, {
      key: "getPath",
      value: function getPath() {
        return this.path;
      }
    }, {
      key: "hintAnchor",
      get: function get() {
        return null; // if (this.path.splinePoints)
        //   return this.path.splinePoints[Math.floor((this.path.splinePoints.length - 1) / 2)];
        // return this.path.getBounds().center();
      }
    }, {
      key: "scaledThickness",
      get: function get() {
        if (this._pixelThickness) return this._strokeThickness;
        var llrect = LatLongRect.fromCenter(this.getPoints()[0], new drawing.Size(this._strokeThickness, this._strokeThickness));

        var rect = this._layer.parent.activeLayer.latLongRectToClient(llrect);

        this._scaledThickness = rect.width;
        return this._scaledThickness;
      }
      /**
      * Gets or sets the visibility of this drawing.
      * @type {Boolean} 
      * @summary True if the drawing is visible, otherwise false.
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
          this.onPropertyChanged('visible', oldValue, value);
        }
      }
      /**
      * Gets or sets the hint text of the drawing.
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
       * Gets or sets the fill of the drawing.
       * @type {Object} 
       * @summary An object specifying the fill of the drawing.
       */

    }, {
      key: "fill",
      get: function get() {
        return this._fill;
      },
      set: function set(value) {
        if (this._fill != value) {
          var oldValue = this._fill;
          this._fill = value;
          this.onPropertyChanged('fill', oldValue, value);
        }
      }
      /**
      * Gets or sets the stroke of the drawing.
      * @type {Object} 
      * @summary An object specifying the stroke of the drawing.
      */

    }, {
      key: "stroke",
      get: function get() {
        return this._stroke;
      },
      set: function set(value) {
        if (this._stroke != value) {
          var oldValue = this._stroke;
          this._stroke = value;
          this.onPropertyChanged('stroke', oldValue, value);
        }
      }
      /**
      * Gets or sets the stroke thickness of the drawing.
      * @type {Number} 
      * @summary The thickness in meters or pixels.
      * @remarks If the pixelThickness property is set to true, the value will be considered in pixels, otherwise in meters (the default).
      * Thicknesses defined in meters will be scaled according to the current zoom factor, while thicknesses defined in pixels stay static.
      */

    }, {
      key: "strokeThickness",
      get: function get() {
        return this._strokeThickness;
      },
      set: function set(value) {
        if (this._strokeThickness != value) {
          var oldValue = this._strokeThickness;
          this._strokeThickness = value;
          this.onPropertyChanged('strokeThickness', oldValue, value);
        }
      }
      /**
      * Gets or sets a value indicating whether the stroke thickness is set in pixels.
      * @type {Boolean} 
      * @summary True if the stroke thickness is in pixels, otherwise false.
      */

    }, {
      key: "pixelThickness",
      get: function get() {
        return this._pixelThickness;
      },
      set: function set(value) {
        if (this._pixelThickness != value) {
          var oldValue = this._pixelThickness;
          this._pixelThickness = value;
          this.onPropertyChanged('pixelThickness', oldValue, value);
        }
      }
      /**
      * Gets or sets the line dash pattern applied when stroking the drawing's frame.
      * @type {DashStyle} 
      * @summary A member of the DashStyle enumeration.
      */

    }, {
      key: "strokeDashStyle",
      get: function get() {
        return this._strokeDashStyle;
      },
      set: function set(value) {
        if (this._strokeDashStyle != value) {
          var oldValue = this._strokeDashStyle;
          this._strokeDashStyle = value;
          this.onPropertyChanged('strokeDashStyle', oldValue, value);
        }
      }
      /**
      * Gets or sets the string identificator of the decoration.
      * @type {String} 
      * @summary The string identificator.
      */

    }, {
      key: "id",
      get: function get() {
        return this._id;
      },
      set: function set(value) {
        this._id = value;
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
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name == "text") {
          if (newValue) {
            if (this.hint) this.hint.text = newValue;else {
              this.hint = new Hint(null, this._text);
              this.hint.align = "none";
            }
          } else if (this.hint) this.hint.dispose();
        }

        this._propertyChanged.raiseEvent(this, new common.PropertyEventArgs(name, oldValue, newValue));
      }
    }]);

    return Drawing;
  }();

  /**
  * @class Represents a circle drawing.
  */

  var Circle = /*#__PURE__*/function (_Drawing) {
    _inherits(Circle, _Drawing);

    var _super = _createSuper(Circle);

    /**
     * Initializes a new instance of the Circle class.
     * @constructor
      * @param {LatLong} [center] The center of this drawing in geographical coordinates.
      * @param {Number} [radius] The radius of this drawing.
     */
    function Circle(center, radius) {
      var _this;

      _classCallCheck(this, Circle);

      _this = _super.call(this);
      _this._center = center;
      _this._radius = radius;
      _this._pixelRadius = false;
      return _this;
    }

    _createClass(Circle, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Circle.prototype), "fromJson", this).call(this, obj);

        this._center = LatLong.fromObject(obj.center);
        this._radius = obj.radius;
        this._pixelRadius = obj.pixelRadius;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = _get(_getPrototypeOf(Circle.prototype), "toJson", this).call(this);

        obj.type = "Circle";
        obj.center = this.center.toObject();
        obj.radius = this.radius;
        obj.pixelRadius = this.pixelRadius;
        return obj;
      }
    }, {
      key: "resolvePath",
      value: function resolvePath() {
        this.path = new drawing.Path(); // var llrect = LatLongRect.fromCenter(this._center, new MindFusion.Drawing.Size(this._radius * 2, this._radius * 2));
        //  var rect = this._layer.parent.activeLayer.latLongRectToClient(llrect);

        var rect = this.scaledRect;
        this.path.arcTo(rect.center().x, rect.center().y, rect.width / 2, 0, 2 * Math.PI);
        this._clientRect = rect;
      }
    }, {
      key: "containsPoint",
      value: function containsPoint(point) {
        return drawing.DrawingUtils.pointInCircle(point, this._clientRect.center(), this._clientRect.width / 2);
      }
    }, {
      key: "getPoints",
      value: function getPoints() {
        return [this._center];
      }
    }, {
      key: "scaledRect",
      get: function get() {
        if (this._pixelRadius) return drawing.Rect.fromCenterAndSize(this._layer.parent.activeLayer.latLongToClient(this._center), new drawing.Size(this._radius * 2, this._radius * 2));
        var llrect = LatLongRect.fromCenter(this._center, new drawing.Size(this._radius * 2, this._radius * 2));
        return this._layer.parent.activeLayer.latLongRectToClient(llrect);
      }
      /**
      * Gets or sets the center point of this drawing.
      * @type {LatLong} 
      * @summary The center point in geographical coordinates.
      */

    }, {
      key: "center",
      get: function get() {
        return this._center;
      },
      set: function set(value) {
        if (this._center != value) {
          var oldValue = this._center;
          this._center = value;
          this.onPropertyChanged('center', oldValue, value);
        }
      }
      /**
      * Gets or sets the radius of this drawing.
      * @type {Number} 
      * @summary The radius in meters.
      */

    }, {
      key: "radius",
      get: function get() {
        return this._radius;
      },
      set: function set(value) {
        if (this._radius != value) {
          var oldValue = this._radius;
          this._radius = value;
          this.onPropertyChanged('radius', oldValue, value);
        }
      }
      /**
      * Gets or sets a value indicating whether the radius is set in pixels.
      * @type {Boolean} 
      * @summary True if the radius is in pixels, otherwise false.
      */

    }, {
      key: "pixelRadius",
      get: function get() {
        return this._pixelRadius;
      },
      set: function set(value) {
        if (this._pixelRadius != value) {
          var oldValue = this._pixelThickness;
          this._pixelRadius = value;
          this.onPropertyChanged('pixelRadius', oldValue, value);
        }
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        _get(_getPrototypeOf(Circle.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
    }]);

    return Circle;
  }(Drawing);

  /**
  * @class Represents a polyline drawing.
  */

  var Poly = /*#__PURE__*/function (_Drawing) {
    _inherits(Poly, _Drawing);

    var _super = _createSuper(Poly);

    /**
     * Initializes a new instance of the Poly class.
     * @constructor
      * @param {LatLong[]} [points] The array of points in geographical coordinates.
      * @param {Boolean} [closed] True if the drawing should be closed, otherwise false.
     */
    function Poly(points, closed) {
      var _this;

      _classCallCheck(this, Poly);

      _this = _super.call(this);
      _this._points = points;
      _this._closed = closed || false;
      _this._smooth = false;
      return _this;
    }

    _createClass(Poly, [{
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Poly.prototype), "fromJson", this).call(this, obj);

        this._points = [];

        for (var i = 0, l = obj.points.length; i < l; i++) {
          this._points.push(LatLong.fromObject(obj.points[i]));
        }

        this.closed = obj.closed;
        this.smooth = obj.smooth;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = _get(_getPrototypeOf(Poly.prototype), "toJson", this).call(this);

        obj.type = "Poly";
        var points = [];

        for (var i = 0, l = this.points.length; i < l; i++) {
          points.push(this.points[i].toObject());
        }

        obj.points = points;
        obj.closed = this.closed;
        obj.smooth = this.smooth;
        return obj;
      }
    }, {
      key: "resolvePath",
      value: function resolvePath() {
        this.path = new drawing.Path();
        this._clientPoints = [];

        for (var i = 0; i < this._points.length; i++) {
          var p = this._layer.parent.activeLayer.latLongToClient(this._points[i]);

          this._clientPoints.push(p);

          if (!this.smooth) {
            if (i == 0) this.path.moveTo(p.x, p.y);else this.path.lineTo(p.x, p.y);
          }
        }

        if (this.smooth) {
          //if (this.closed) this._clientPoints.push(this._clientPoints[0]);
          var spline = new drawing.CardinalSpline(this._clientPoints); //, null, this._clientPoints[0]);

          var points = spline.splinePoints;
          this.path.moveTo(points[0].x, points[0].y);

          for (var i = 0; i < points.length - 1; i += 3) {
            this.path.bezierTo(points[i + 1].x, points[i + 1].y, points[i + 2].x, points[i + 2].y, points[i + 3].x, points[i + 3].y);
          }
        }

        if (this.closed) this.path.close();
      }
    }, {
      key: "getPath",
      value: function getPath() {
        return this.path;
      }
    }, {
      key: "containsPoint",
      value: function containsPoint(point) {
        var points = this._clientPoints.map(function (p) {
          return p.clone();
        });

        if (this.closed) return drawing.DrawingUtils.pointInPolygon(point, points);
        var maxDist = 10;
        return drawing.DrawingUtils.distToPolyline(point, points, points.length) < maxDist;
      }
    }, {
      key: "getPoints",
      value: function getPoints() {
        return this.points;
      }
    }, {
      key: "getBounds",
      value: function getBounds() {
        if (this.closed) return _get(_getPrototypeOf(Poly.prototype), "getBounds", this).call(this);
        return drawing.DrawingUtils.getPointsBounds(this._clientPoints);
      }
      /**
      * Gets or sets the array of points in geographic coordinates.
      * @type {LatLong[]} 
      * @summary An array of LatLong instances.
      */

    }, {
      key: "points",
      get: function get() {
        return this._points;
      },
      set: function set(value) {
        if (this._points != value) {
          var oldValue = this._points;
          this._points = value;
          this.onPropertyChanged('points', oldValue, value);
        }
      }
      /**
       * Gets or sets a value indicating whether the drawing should be closed.
       * @type {Boolean} 
       * @summary True of the drawing should be closed, otherwise false.
       */

    }, {
      key: "closed",
      get: function get() {
        return this._closed;
      },
      set: function set(value) {
        if (this._closed != value) {
          var oldValue = this._closed;
          this._closed = value;
          this.onPropertyChanged('closed', oldValue, value);
        }
      }
      /**
      * Gets or sets a value indicating whether to smooth the drawing vertices.
      * @type {Boolean} 
      * @summary True to smooth the vertices, otherwise false.
      */

    }, {
      key: "smooth",
      get: function get() {
        return this._smooth;
      },
      set: function set(value) {
        if (this._smooth != value) {
          var oldValue = this._smooth;
          this._smooth = value;
          this.onPropertyChanged('smooth', oldValue, value);
        }
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        _get(_getPrototypeOf(Poly.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
    }]);

    return Poly;
  }(Drawing);

  /**
  * @class Represents a canvas layer, containing decoration drawings.
  */

  var CanvasLayer = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the CanvasLayer class.
     * @constructor
      * @param {String} [id] The id of this layer.
     */
    function CanvasLayer(id) {
      var _this = this;

      _classCallCheck(this, CanvasLayer);

      if (id != undefined) this._id = id;
      this._visible = true;
      this._decorations = new commonCollections.ObservableCollection();
      this.decorations.collectionChanged.addEventListener(function (sender, args) {
        _this.onDecorationsChanged(sender, args);
      });

      this._decorationPropertyChangedHandler = function (sender, args) {
        _this.onDecorationPropertyChanged(sender, args);
      };

      this.repaintDelegate = function () {
        _this.load();
      };
    }
    /**
     * Draws and attaches a decoration.
     * @private
    */


    _createClass(CanvasLayer, [{
      key: "addDecoration",
      value: function addDecoration(decoration, index) {
        decoration._propertyChanged.addEventListener(this._decorationPropertyChangedHandler);

        decoration._layer = this;

        if (this.parent.mapLoaded) {
          this.load();
        }
      }
      /**
      * Detaches and removes a decoration.
      * @private
      */

    }, {
      key: "removeDecoration",
      value: function removeDecoration(decoration, index) {
        decoration._layer = null;

        decoration._propertyChanged.removeEventListener(this._decorationPropertyChangedHandler);
      }
    }, {
      key: "onDecorationsChanged",
      value: function onDecorationsChanged(sender, args) {
        if (args.action == common.NotifyCollectionChangedAction.Add) {
          for (var i = 0, l = args.newItems.length; i < l; i++) {
            this.addDecoration(args.newItems[i], args.index);
          }
        } else {
          for (var i = 0, l = args.oldItems.length; i < l; i++) {
            this.removeDecoration(args.oldItems[i], args.index);
          }
        }
      }
      /**
      * Handles the propertyChanged event in a decoration.
      * @private
      */

    }, {
      key: "onDecorationPropertyChanged",
      value: function onDecorationPropertyChanged(sender, args) {
        if (this.parent.mapLoaded) {
          var lp = ["visible", "fill", "stroke", "strokeThickness", "pixelThickness", "strokeDashStyle"];
          if (lp.indexOf(args.propertyName) > -1) this.invalidate(); // var lp = ["text"];
          // if (lp.indexOf(args.propertyName) > -1) {
          //   var index = this.decorations.indexOfItem(sender);
          //   this.removeDecoration(sender, index);
          //   this.addDecoration(sender, index);
          // }
        }
      }
    }, {
      key: "detach",
      value: function detach() {
        this.parent.markerContainer.removeChild(this.container);
      }
    }, {
      key: "attach",
      value: function attach() {}
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        if (obj.decorations) {
          for (var i = 0, l = obj.decorations.length; i < l; i++) {
            var decorationObj = obj.decorations[i];

            if (decorationObj.type.toLowerCase().indexOf("circle") > -1) {
              var circle = new Circle();
              circle.fromJson(decorationObj);
              this.decorations.add(circle);
            } else if (decorationObj.type.toLowerCase().indexOf("poly") > -1) {
              var poly = new Poly();
              poly.fromJson(decorationObj);
              this.decorations.add(poly);
            }
          }
        }

        this.visible = obj.visible;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = {
          id: this.id,
          visible: this.visible,
          type: "CanvasLayer"
        };
        var decorations = [];

        for (var i = 0, l = this.decorations.count(); i < l; i++) {
          var decorationObj = this.decorations.items()[i].toJson();
          decorations.push(decorationObj);
        }

        obj.decorations = decorations;
        return obj;
      }
    }, {
      key: "draw",
      value: function draw() {
        var container = document.createElement("div");
        var container = document.createElement("div");
        container.className = "mfm-marker-container";
        this.container = container;
        this.container.style.display = this._visible ? "block" : "none";
        var canvas = document.createElement("canvas");
        canvas.width = this.parent.bounds.width;
        canvas.height = this.parent.bounds.height;
        container.appendChild(canvas);
        return this.container;
      }
    }, {
      key: "load",
      value: function load() {
        var canvas = this.container.querySelector('canvas');

        if (canvas.getContext) {
          var context = canvas.getContext('2d');
          context._mf_scale = 1;
          context._mf_strokeScale = 1;
          context.clearRect(0, 0, canvas.width, canvas.height);
          var parentRect = this.parent.rect;

          for (var i = 0; i < this.decorations.count(); i++) {
            var drawing = this.decorations.items()[i];

            if (drawing.visible) {
              drawing.resolvePath();

              if (parentRect.intersectsWith(drawing.getBounds())) {
                drawing.draw(context);

                if (drawing.hint) {
                  this.parent.hintContainer.appendChild(drawing.hint.draw());
                }
              }
            }
          }

          if (this.repaintId) {
            clearTimeout(this.repaintId);
            this.repaintId = null;
          }
        }
      }
    }, {
      key: "invalidate",
      value: function invalidate() {
        if (!this.repaintId) this.repaintId = setTimeout(this.repaintDelegate, 10);
      }
    }, {
      key: "getDecorationsAt",
      value: function getDecorationsAt(point) {
        var result = [];

        for (var i = 0; i < this.decorations.count(); i++) {
          var d = this.decorations.items()[i];

          if (d.visible) {
            if (d.containsPoint(point)) result.push(d);
          }
        }

        return result;
      }
    }, {
      key: "getMarkersAt",
      value: function getMarkersAt(point) {
        return this.getDecorationsAt(point);
      }
    }, {
      key: "setVisible",
      value: function setVisible(value) {
        this._visible = value;

        if (this.container) {
          this.container.style.display = value ? "block" : "none";
          if (value) this.load();
        }
      }
    }, {
      key: "onResize",
      value: function onResize() {
        var canvas = this.container.querySelector('canvas');
        canvas.width = this.parent.bounds.width;
        canvas.height = this.parent.bounds.height;
        this.invalidate();
      } // Properties

      /**
      * Gets the id of this layer.
      * @type {String} 
      * @summary The id of this layer.
      */

    }, {
      key: "id",
      get: function get() {
        return this._id;
      }
      /**
      * Gets the parent control of this layer.
      * @type {MapView} 
      * @summary The parent control of this layer.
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
      * Gets the collection of decorations, displayed by this layer.
      * @type {ObservableCollection} 
      * @summary A collection of Decoration instances.
      */

    }, {
      key: "decorations",
      get: function get() {
        return this._decorations;
      }
      /**
      * Gets or sets a value indicating whether the layer is visible.
      * @type {Boolean} 
      * @summary True if the layer is visible, otherwise false.
      */

    }, {
      key: "visible",
      get: function get() {
        return this._visible;
      },
      set: function set(value) {
        this.setVisible(value);
      }
    }]);

    return CanvasLayer;
  }();

  /**
  * @class Represents a circle decoration.
  */

  var CircleMarker = /*#__PURE__*/function (_Decoration) {
    _inherits(CircleMarker, _Decoration);

    var _super = _createSuper(CircleMarker);

    /**
     * Initializes a new instance of the CircleMarker class.
     * @constructor
     * @param {LatLong} [location] The location of this marker in geographical coordinates.
     * @param {Number} [radius] The radius of this marker in meters.
     */
    function CircleMarker(location, radius) {
      var _this;

      _classCallCheck(this, CircleMarker);

      _this = _super.call(this, location);
      _this._radius = radius || 0;
      _this.align = "none";
      return _this;
    }

    _createClass(CircleMarker, [{
      key: "dispose",
      value: function dispose() {
        _get(_getPrototypeOf(CircleMarker.prototype), "dispose", this).call(this);
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(CircleMarker.prototype), "fromJson", this).call(this, obj);

        this.radius = obj.radius;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = _get(_getPrototypeOf(CircleMarker.prototype), "toJson", this).call(this);

        obj.type = "Circle";
        obj.radius = this.radius;
        return obj;
      }
    }, {
      key: "draw",
      value: function draw(pos, rect) {
        // this.pos = pos;
        var element = this.element || _get(_getPrototypeOf(CircleMarker.prototype), "draw", this).call(this);

        element.classList.add("mfm-marker");
        element.classList.add("mfm-circle-marker");
        element.style.left = pos.x + "px";
        element.style.top = pos.y + "px";
        element.style.width = rect.width + "px";
        element.style.height = rect.height + "px";
        this.bounds = new drawing.Rect(pos.x, pos.y, rect.width, rect.height);
        return element;
      }
    }, {
      key: "hintAnchor",
      get: function get() {
        return this.bounds.center();
      }
      /**
      * Gets or sets the radius of this marker.
      * @type {Number} 
      * @summary The radius in meters.
      */

    }, {
      key: "radius",
      get: function get() {
        return this._radius;
      },
      set: function set(value) {
        if (this._radius != value) {
          var oldValue = this._radius;
          this._radius = value;
          this.onPropertyChanged('radius', oldValue, value);
        }
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name == "text") {
          if (newValue) {
            if (this.hint) this.hint.text = newValue;else this.hint = new Hint(null, this._text);
          } else if (this.hint) this.hint.dispose();
        }

        _get(_getPrototypeOf(CircleMarker.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
    }]);

    return CircleMarker;
  }(Decoration);

  /**
  * @class Represents an image decoration.
  */

  var Marker = /*#__PURE__*/function (_Decoration) {
    _inherits(Marker, _Decoration);

    var _super = _createSuper(Marker);

    /**
     * Initializes a new instance of the Marker class.
     * @constructor
      * @param {LatLong} [location] The location of this marker in geographical coordinates.
     */
    function Marker(location) {
      var _this;

      _classCallCheck(this, Marker);

      _this = _super.call(this, location);

      _this.loadHandler = function (e) {
        return _this.onLoad(e);
      };

      return _this;
    }

    _createClass(Marker, [{
      key: "dispose",
      value: function dispose() {
        if (this.hint) this.hint.dispose();

        if (this.element) {
          var img = this.element.querySelector("img");
          if (img) img.removeEventListener("load", this.loadHandler);
        }

        _get(_getPrototypeOf(Marker.prototype), "dispose", this).call(this);
      }
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        _get(_getPrototypeOf(Marker.prototype), "fromJson", this).call(this, obj);

        this.imageSrc = obj.imageSrc;
        this.text = obj.text;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = _get(_getPrototypeOf(Marker.prototype), "toJson", this).call(this);

        obj.type = "Marker";
        obj.imageSrc = this.imageSrc;
        obj.text = this.text;
        return obj;
      }
    }, {
      key: "onLoad",
      value: function onLoad() {
        this.updatePos(this.pos);
        if (this.hint) this.hint.updatePos(this.hintAnchor);
      }
    }, {
      key: "draw",
      value: function draw(pos) {
        this.pos = pos;
        if (this.element) return this.element;

        var element = _get(_getPrototypeOf(Marker.prototype), "draw", this).call(this);

        element.classList.add("mfm-marker");
        element.style.left = pos.x + "px";
        element.style.top = pos.y + "px";

        if (this.imageSrc) {
          var img = document.createElement("img");
          element.appendChild(img);
          img.addEventListener("load", this.loadHandler);
          img.src = this.imageSrc;
        } else if (!this.cssClass) element.classList.add("mfm-css-marker");

        return element;
      }
    }, {
      key: "hintAnchor",
      get: function get() {
        return new drawing.Point(this.bounds.center().x, this.bounds.bottom());
      }
      /**
      * Gets or sets the URL of the image displayed by this marker.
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
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name == "text") {
          if (newValue) {
            if (this.hint) this.hint.text = newValue;else this.hint = new Hint(null, this._text);
          } else if (this.hint) this.hint.dispose();
        }

        _get(_getPrototypeOf(Marker.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
    }]);

    return Marker;
  }(Decoration);

  /**
  * @class Represents a layer, containing decoration elements.
  */

  var DecorationLayer = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the DecorationLayer class.
     * @constructor
     * @param {String} [id] The id of this layer.
     */
    function DecorationLayer(id) {
      var _this = this;

      _classCallCheck(this, DecorationLayer);

      if (id != undefined) this._id = id;
      this._visible = true;
      this._decorations = new commonCollections.ObservableCollection();
      this.decorations.collectionChanged.addEventListener(function (sender, args) {
        _this.onDecorationsChanged(sender, args);
      });

      this._decorationPropertyChangedHandler = function (sender, args) {
        _this.onDecorationPropertyChanged(sender, args);
      };
    }
    /**
     * Draws and attaches a decoration.
     * @private
    */


    _createClass(DecorationLayer, [{
      key: "addDecoration",
      value: function addDecoration(decoration, index) {
        decoration._propertyChanged.addEventListener(this._decorationPropertyChangedHandler);

        decoration._layer = this;

        if (this.parent.mapLoaded) {
          this.load();
        }
      }
      /**
      * Detaches and removes a decoration.
      * @private
      */

    }, {
      key: "removeDecoration",
      value: function removeDecoration(decoration, index) {
        decoration._layer = null;

        decoration._propertyChanged.removeEventListener(this._decorationPropertyChangedHandler);

        decoration.dispose();
      }
    }, {
      key: "onDecorationsChanged",
      value: function onDecorationsChanged(sender, args) {
        if (args.action == common.NotifyCollectionChangedAction.Add) {
          for (var i = 0, l = args.newItems.length; i < l; i++) {
            this.addDecoration(args.newItems[i], args.index);
          }
        } else {
          for (var i = 0, l = args.oldItems.length; i < l; i++) {
            this.removeDecoration(args.oldItems[i], args.index);
          }
        }
      }
      /**
      * Handles the propertyChanged event in a decoration.
      * @private
      */

    }, {
      key: "onDecorationPropertyChanged",
      value: function onDecorationPropertyChanged(sender, args) {
        if (this.parent.mapLoaded) {
          var lp = ["location", "text", "imageSrc", "offset"];

          if (lp.indexOf(args.propertyName) > -1) {
            var index = this.decorations.indexOfItem(sender);
            this.removeDecoration(sender, index);
            this.addDecoration(sender, index);
          }
        }
      }
    }, {
      key: "detach",
      value: function detach() {
        this.clear();
        this.parent.markerContainer.removeChild(this.container);
      }
    }, {
      key: "attach",
      value: function attach() {}
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        if (obj.decorations) {
          for (var i = 0, l = obj.decorations.length; i < l; i++) {
            var decorationObj = obj.decorations[i];

            if (decorationObj.type.toLowerCase().indexOf("circle") > -1) {
              var circle = new CircleMarker();
              circle.fromJson(decorationObj);
              this.decorations.add(circle);
            } else if (decorationObj.type.toLowerCase().indexOf("marker") > -1) {
              var marker = new Marker();
              marker.fromJson(decorationObj);
              this.decorations.add(marker);
            } else if (decorationObj.type.toLowerCase().indexOf("bubble") > -1) {
              var bubble = new Bubble();
              bubble.fromJson(decorationObj);
              this.decorations.add(bubble);
            }
          }
        }

        this.visible = obj.visible;
      }
    }, {
      key: "toJson",
      value: function toJson() {
        var obj = {
          id: this.id,
          visible: this.visible,
          type: "DecorationLayer"
        };
        var decorations = [];

        for (var i = 0, l = this.decorations.count(); i < l; i++) {
          var decorationObj = this.decorations.items()[i].toJson();
          decorations.push(decorationObj);
        }

        obj.decorations = decorations;
        return obj;
      }
    }, {
      key: "draw",
      value: function draw() {
        var container = document.createElement("div");
        container.className = "mfm-marker-container";
        this.container = container;
        this.container.style.display = this._visible ? "block" : "none";
        return this.container;
      }
    }, {
      key: "clear",
      value: function clear() {
        for (var i = 0; i < this.decorations.count(); i++) {
          this.decorations.items()[i].dispose();
        }
      }
    }, {
      key: "load",
      value: function load() {
        var parentRect = this.parent.rect;

        for (var i = 0; i < this.circles.count(); i++) {
          var circle = this.circles.items()[i];

          if (circle.location) {
            var bounds = LatLongRect.fromCenter(circle.location, new drawing.Size(circle.radius * 2, circle.radius * 2));
            var clientRect = this.parent.activeLayer.latLongRectToClient(bounds);

            if (parentRect.intersectsWith(clientRect)) {
              var pos = clientRect.topLeft();
              this.container.appendChild(circle.draw(pos, clientRect));
              circle.updatePos(pos);

              if (circle.hint) {
                this.parent.hintContainer.appendChild(circle.hint.draw());
                circle.hint.updatePos(circle.hintAnchor
                /*clientRect.center()*/
                );
              }
            } else circle.dispose();
          }
        }

        for (var i = 0; i < this.markers.count(); i++) {
          var mark = this.markers.items()[i];

          if (mark.location) {
            var pos = this.parent.activeLayer.latLongToClient(mark.location);

            if (parentRect.contains(pos)) {
              this.container.appendChild(mark.draw(pos));
              mark.updatePos(pos);

              if (mark.hint) {
                this.parent.hintContainer.appendChild(mark.hint.draw());
                mark.hint.updatePos(mark.hintAnchor
                /*pos*/
                );
              }
            } else mark.dispose();
          }
        }

        for (var i = 0; i < this.bubbles.count(); i++) {
          var bubble = this.bubbles.items()[i];

          if (bubble.location) {
            var pos = this.parent.activeLayer.latLongToClient(bubble.location);

            if (parentRect.contains(pos)) {
              this.container.appendChild(bubble.draw(pos));
              bubble.updatePos(pos);
            } else bubble.dispose();
          }
        }
      }
    }, {
      key: "getDecorationsAt",
      value: function getDecorationsAt(point) {
        var result = [];

        for (var i = 0; i < this.decorations.count(); i++) {
          var d = this.decorations.items()[i];

          if (d.element && d.visible) {
            var b = controls.DomUtils.getBounds(d.element, this.parent.element);
            if (b.containsPoint(point)) result.push(d);
          }
        }

        return result;
      }
    }, {
      key: "getMarkersAt",
      value: function getMarkersAt(point) {
        var r = this.getDecorationsAt(point);
        return r.filter(function (x) {
          return x instanceof Marker || x instanceof CircleMarker;
        });
      }
    }, {
      key: "setVisible",
      value: function setVisible(value) {
        this._visible = value;

        if (this.container) {
          this.container.style.display = value ? "block" : "none";
          if (value) this.load();
        }
      } // Properties

      /**
      * Gets the id of this layer.
      * @type {String} 
      * @summary The id of this layer.
      */

    }, {
      key: "id",
      get: function get() {
        return this._id;
      }
      /**
      * Gets the parent control of this layer.
      * @type {MapView} 
      * @summary The parent control of this layer.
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
      * Gets the collection of decorations, displayed by this layer.
      * @type {ObservableCollection} 
      * @summary A collection of Decoration instances.
      */

    }, {
      key: "decorations",
      get: function get() {
        return this._decorations;
      }
      /**
      * Gets the collection of markers, displayed by this layer.
      * @type {ObservableCollection} 
      * @summary A collection of Marker instances.
      */

    }, {
      key: "markers",
      get: function get() {
        return this.decorations.where(function (l) {
          return l instanceof Marker;
        });
      }
      /**
      * Gets the collection of bubbles, displayed by this layer.
      * @type {ObservableCollection} 
      * @summary A collection of Bubble instances.
      */

    }, {
      key: "bubbles",
      get: function get() {
        return this.decorations.where(function (l) {
          return l instanceof Bubble;
        });
      }
      /**
      * Gets the collection of circle markers, displayed by this layer.
      * @type {ObservableCollection} 
      * @summary A collection of CircleMarker instances.
      */

    }, {
      key: "circles",
      get: function get() {
        return this.decorations.where(function (l) {
          return l instanceof CircleMarker;
        });
      }
      /**
      * Gets or sets a value indicating whether the layer is visible.
      * @type {Boolean} 
      * @summary True if the layer is visible, otherwise false.
      */

    }, {
      key: "visible",
      get: function get() {
        return this._visible;
      },
      set: function set(value) {
        this.setVisible(value);
      }
    }]);

    return DecorationLayer;
  }();

  /** 
  * @namespace MindFusion.Mapping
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
   * Specifies the pivot point of the mouse wheel zoom in a MapView control.
   * @enum {Number}
   */
  var ZoomPivot = {
    /**
     * The zoom pivot point is the current cursor position.
     */
    Cursor: 0,

    /**
     * The zoom pivot point is the center of the map.
     */
    Center: 1
  };

  /**
  * @class Specifies data for map related events.
  * @augments EventArgs
  */

  var MapEventArgs = /*#__PURE__*/function (_EventArgs) {
    _inherits(MapEventArgs, _EventArgs);

    var _super = _createSuper(MapEventArgs);

    /**
    * Initializes a new instance of the MapEventArgs class.
    * @constructor
    * @param {LatLong} location The geographic cooordinates related to the event.
    * @param {Point} position The client position related to the event.
    * @param {Object} rawEventArgs The Javascript event data.
    */
    function MapEventArgs(location, position, rawEventArgs) {
      var _this;

      _classCallCheck(this, MapEventArgs);

      _this = _super.call(this);
      _this._location = location;
      _this._position = position;
      _this._rawEventArgs = rawEventArgs;
      return _this;
    }
    /**
    * Gets the geographic cooordinates related to the event.
    * @type {LatLong} 
    * @summary A LatLong instance.
    */


    _createClass(MapEventArgs, [{
      key: "location",
      get: function get() {
        return this._location;
      }
      /**
      * Gets the client position related to the event.
      * @type {Point} 
      * @summary A point instance, containing the client coordinates.
      */

    }, {
      key: "position",
      get: function get() {
        return this._position;
      }
      /**
      * Gets the Javascript event data.
      * @type {Object} 
      * @summary The event data.
      */

    }, {
      key: "rawEventArgs",
      get: function get() {
        return this._rawEventArgs;
      }
    }, {
      key: "toObject",
      value: function toObject() {
        return {
          name: "MapEventArgs",
          location: this.location.toObject(),
          position: this.position,
          button: this.rawEventArgs.button
        };
      }
    }]);

    return MapEventArgs;
  }(controls.EventArgs);
  /**
  * @class Specifies data for map decoration related events.
  * @augments MapEventArgs
  */

  var DecorationEventArgs = /*#__PURE__*/function (_MapEventArgs) {
    _inherits(DecorationEventArgs, _MapEventArgs);

    var _super2 = _createSuper(DecorationEventArgs);

    /**
    * Initializes a new instance of the DecorationEventArgs class.
    * @constructor
    * @param {Decoration} decoration The the decoration related to the event.
    * @param {LatLong} location The geographic cooordinates related to the event.
    * @param {Point} position The client position related to the event.
    * @param {Object} rawEventArgs The Javascript event data.
    */
    function DecorationEventArgs(decoration, location, position, rawEventArgs) {
      var _this2;

      _classCallCheck(this, DecorationEventArgs);

      _this2 = _super2.call(this, location, position, rawEventArgs);
      _this2._decoration = decoration;
      return _this2;
    }
    /**
    * Gets the decoration related to the event.
    * @type {Decoration} 
    * @summary The Decoration instance related to the event.
    */


    _createClass(DecorationEventArgs, [{
      key: "decoration",
      get: function get() {
        return this._decoration;
      }
    }, {
      key: "toObject",
      value: function toObject() {
        return {
          name: "DecorationEventArgs",
          location: this.location.toObject(),
          position: this.position,
          decorationIndex: this.decoration._layer.decorations.indexOfItem(this.decoration),
          layerIndex: this.decoration._layer.parent.layers.indexOfItem(this.decoration._layer),
          button: this.rawEventArgs.button
        };
      }
    }]);

    return DecorationEventArgs;
  }(MapEventArgs);

  /**
   * @class Contains helper functions.
   * @private
   */

  var Utils = /*#__PURE__*/function () {
    function Utils() {
      _classCallCheck(this, Utils);
    }

    _createClass(Utils, null, [{
      key: "latLongToTile",
      value: function latLongToTile(latlong, zoom) {
        var y = Utils.lat2tile(latlong.latitude, zoom);
        var x = Utils.long2tile(latlong.longitude, zoom);
        var tile = new drawing.Point(Math.floor(x), Math.floor(y));
        var offset = {
          x: x - tile.x,
          y: y - tile.y
        };
        return {
          tile: tile,
          offset: offset
        };
      }
    }, {
      key: "tileToLatLong",
      value: function tileToLatLong(point, zoom) {
        var latitude = Utils.tile2lat(point.y, zoom);
        var longitude = Utils.tile2long(point.x, zoom);
        return new LatLong(latitude, longitude);
      }
      /**
      * The formulas are taken form: https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames#Implementations
      */

    }, {
      key: "long2tile",
      value: function long2tile(longitude, zoom) {
        return (longitude + 180) / 360 * Math.pow(2, zoom);
      }
    }, {
      key: "lat2tile",
      value: function lat2tile(latitude, zoom) {
        return (1 - Math.log(Math.tan(latitude * Math.PI / 180) + 1 / Math.cos(latitude * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom);
      }
    }, {
      key: "tile2long",
      value: function tile2long(x, z) {
        return x / Math.pow(2, z) * 360 - 180;
      }
    }, {
      key: "tile2lat",
      value: function tile2lat(y, z) {
        var n = Math.PI - 2 * Math.PI * y / Math.pow(2, z);
        return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
      }
    }]);

    return Utils;
  }();

  /**
  * @class Represents a layer containing map tiles.
  */

  var MapLayer = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the MapLayer class.
     * @constructor
     * @param {String} [id] The id of this layer.
     */
    function MapLayer(id) {
      _classCallCheck(this, MapLayer);

      if (id != undefined) this._id = id;
      this.tiles = new Map();
      this.loadExtras = true;
      this._layerLoad = new controls.EventDispatcher();
    }

    _createClass(MapLayer, [{
      key: "detach",
      value: function detach() {
        this.clearTiles();
        this.parent.tileContainer.removeChild(this.container);
      }
    }, {
      key: "attach",
      value: function attach() {}
    }, {
      key: "fromJson",
      value: function fromJson(obj) {
        this.urlTemplate = obj.urlTemplate;
        this.attribution = controls.DomUtils.unescapeHtml(obj.attribution);
      }
    }, {
      key: "toJson",
      value: function toJson() {
        return {
          id: this.id,
          urlTemplate: this.urlTemplate,
          attribution: controls.DomUtils.escapeHtml(this.attribution)
        };
      }
    }, {
      key: "draw",
      value: function draw() {
        var container = document.createElement("div");
        container.className = "mfm-tile-container";
        container.style.display = "none";
        this.parent.tileContainer.appendChild(container);
        this.container = container;
        return this.container;
      }
    }, {
      key: "getTile",
      value: function getTile(tileX, tileY) {
        var tileId = [tileX, tileY, this.getZoom()].toString();
        if (this.tiles.has(tileId)) return this.tiles.get(tileId);
        return null;
      }
    }, {
      key: "checkTileBounds",
      value: function checkTileBounds(tileX, tileY) {
        var tl = this.parent.mapBounds.minLatLong;
        var br = this.parent.mapBounds.maxLatLong;
        var ftile = Utils.latLongToTile(tl, this.getZoom()).tile;
        var ltile = Utils.latLongToTile(br, this.getZoom()).tile;
        var minX = Math.min(ftile.x, ltile.x);
        var maxX = Math.max(ftile.x, ltile.x);
        var minY = Math.min(ftile.y, ltile.y);
        var maxY = Math.max(ftile.y, ltile.y);
        return tileX >= minX && tileX <= maxX && tileY >= minY && tileY <= maxY;
      }
    }, {
      key: "loadTile",
      value: function loadTile(row, col) {
        var c = Math.pow(2, this.getZoom());
        var y = this.startTile.y + row;
        var x = this.startTile.x + col;

        if (y < 0 || y >= c) {
          this._total--;
          return;
        }

        if (x < 0 || x >= c) {
          if (x < 0) {
            x = c - Math.abs(x) % c;
          }

          if (x >= c) {
            x = x % c;
          }
        }

        if (this.parent.mapBounds) {
          if (!this.checkTileBounds(x, y)) {
            this._total--;
            return;
          }
        }

        var t = this.getTile(x, y);

        if (t) {
          if (!t.loaded) {
            t.loaded = true;
            t.img.style.top = this.parent.mapRect.y + row * 256 + "px";
            t.img.style.left = this.parent.mapRect.x + col * 256 + "px";
            return t.img;
          } else {
            var tile = t.img.cloneNode();
            tile.style.top = this.parent.mapRect.y + row * 256 + "px";
            tile.style.left = this.parent.mapRect.x + col * 256 + "px";
            tile.classList.add("mfm-extra");
            tile.removeAttribute('data-src');
            this._total--;
            return tile;
          }
        }

        var tile = document.createElement("img");
        tile.className = "mfm-tile";
        tile.style.top = this.parent.mapRect.y + row * 256 + "px";
        tile.style.left = this.parent.mapRect.x + col * 256 + "px"; //  tile.title = [(this.startTile.x + col), (this.startTile.y + row)];

        var url = this.urlTemplate.replace("{z}", this.getZoom()).replace("{x}", x).replace("{y}", y);
        tile.setAttribute('data-src', url);
        tile.setAttribute('src', url);

        tile.onload = function () {
          tile.removeAttribute('data-src');
          this.checkState();
        }.bind(this);

        tile.onerror = function () {
          tile.removeAttribute('data-src');
          tile.setAttribute('data-error', true);
          this.checkState();
        }.bind(this);

        var tileId = [x, y, this.getZoom()].toString();
        this.tiles.set(tileId, {
          img: tile,
          loaded: true
        });
        return tile;
      }
    }, {
      key: "unmarkTiles",
      value: function unmarkTiles() {
        this.tiles.forEach(function (tile) {
          tile.loaded = false;
        });
      }
    }, {
      key: "clearExtras",
      value: function clearExtras() {
        var el = this.container.querySelectorAll(".mfm-extra");
        controls.DomUtils.removeNodes(el, this.container);
      }
    }, {
      key: "loadTiles",
      value: function loadTiles(tile, pos) {
        this.unmarkTiles();
        this.clearExtras();
        var rect = new drawing.Rect(pos.x, pos.y, 256, 256);
        var diff = [rect.x, rect.y, this.parent.rect.width - rect.right(), this.parent.rect.height - rect.bottom()];
        var rowsTop = Math.ceil(diff[1] / 256);
        var colsLeft = Math.ceil(diff[0] / 256);
        var topLeft = new drawing.Point(rect.x + this.parent.scrollX - colsLeft * 256, rect.y + this.parent.scrollY - rowsTop * 256);
        this.startTile = new drawing.Point(tile.x - colsLeft, tile.y - rowsTop);
        var cols = Math.ceil((-topLeft.x + this.parent.scrollX + this.parent.rect.width) / 256);
        var rows = Math.ceil((-topLeft.y + this.parent.scrollY + this.parent.rect.height) / 256);
        this._total = cols * rows;
        this.parent.mapRect = new drawing.Rect(topLeft.x, topLeft.y, cols * 256, rows * 256);

        for (var j = 0; j < rows; j++) {
          for (var k = 0; k < cols; k++) {
            var t = this.loadTile(j, k);
            if (t) this.container.appendChild(t);
          }
        }

        this.clearTiles(true);
        this.setAttribution();
      }
    }, {
      key: "load",
      value: function load(latlong, offset) {
        this.clearTiles();
        var t = Utils.latLongToTile(latlong, this.getZoom());
        var refTile = t.tile;
        var c = new drawing.Point(this.parent.rect.center().x + offset.x, this.parent.rect.center().y + offset.y);
        var pixelOffset = {
          x: t.offset.x * 256,
          y: t.offset.y * 256
        };
        var refPos = new drawing.Point(c.x - pixelOffset.x, c.y - pixelOffset.y);
        this.startTile = refTile;
        this.loadTiles(refTile, refPos);
      }
    }, {
      key: "checkState",
      value: function checkState() {
        if (this.tiles.size < this._total) return;

        var unloaded = _toConsumableArray(this.tiles.values()).find(function (t) {
          return t.img.hasAttribute("data-src");
        });

        if (unloaded == undefined) {
          this._layerLoad.raiseEvent(this, controls.EventArgs.Empty);
        }
      }
    }, {
      key: "clientToTile",
      value: function clientToTile(cursor) {
        var y = cursor.y + this.parent.scrollY - this.parent.mapRect.y;
        var x = cursor.x + this.parent.scrollX - this.parent.mapRect.x;
        var row = Math.floor(y / 256);
        var col = Math.floor(x / 256);
        var ox = x % 256 / 256; // pixel offset

        var oy = y % 256 / 256;
        return {
          tile: new drawing.Point(col, row),
          offset: new drawing.Point(ox, oy)
        };
      }
      /**
       * 
       * @param {Point} cursor 
       * @returns {LatLong} 
       */

    }, {
      key: "clientToLatLong",
      value: function clientToLatLong(cursor) {
        var t = this.clientToTile(cursor);
        var refTile = new drawing.Point(this.startTile.x + t.tile.x, this.startTile.y + t.tile.y);
        return Utils.tileToLatLong(new drawing.Point(refTile.x + t.offset.x, refTile.y + t.offset.y), this.getZoom());
      }
    }, {
      key: "latLongToClient",
      value: function latLongToClient(latlong) {
        var t = Utils.latLongToTile(latlong, this.getZoom());
        var rows = t.tile.y - this.startTile.y;
        var cols = t.tile.x - this.startTile.x;
        var pixelOffset = {
          x: t.offset.x * 256,
          y: t.offset.y * 256
        };
        var p = new drawing.Point(this.parent.mapRect.x - this.parent.scrollX + cols * 256 + pixelOffset.x, this.parent.mapRect.y - this.parent.scrollY + rows * 256 + pixelOffset.y);
        return p;
      }
    }, {
      key: "latLongRectToClient",
      value: function latLongRectToClient(latlongRect) {
        var p1 = this.latLongToClient(latlongRect.minLatLong);
        var p2 = this.latLongToClient(latlongRect.maxLatLong);
        var r = drawing.Rect.fromLTRB(p1.x, p1.y, p2.x, p2.y);
        return r;
      }
    }, {
      key: "clearTiles",
      value: function clearTiles(unmarked) {
        if (unmarked) {
          this.tiles.forEach(function (tile, tileId) {
            if (tile) {
              if (!tile.loaded) {
                this.container.removeChild(tile.img);
                this.tiles.delete(tileId);
              }
            }
          }, this);
        } else {
          this.container.innerHTML = '';
          this.tiles = new Map();
        }
      }
    }, {
      key: "setVisible",
      value: function setVisible(value) {
        this.container.style.display = value ? "block" : "none";
        if (value) this.setAttribution();
      }
    }, {
      key: "setAttribution",
      value: function setAttribution() {
        var el = this.parent.controlContainer.querySelectorAll(".mfm-attribution");
        controls.DomUtils.removeNodes(el, this.parent.controlContainer);

        if (this.attribution) {
          var a = document.createElement("div");
          a.classList.add("mfm-attribution");
          a.innerHTML = this.attribution;
          this.parent.controlContainer.appendChild(a);
        }
      }
    }, {
      key: "getZoom",
      value: function getZoom() {
        // TODO 4N allow diff zoom levels for layers
        //if (this.zoomLevel != undefined) return this.zoomLevel;
        return this.parent.zoomLevel;
      } // Properties

      /**
      * Gets the id of this layer.
      * @type {String} 
      * @summary The id of this layer.
      */

    }, {
      key: "id",
      get: function get() {
        return this._id;
      }
      /**
      * Gets the parent control of this layer.
      * @type {MapView} 
      * @summary The parent control of this layer.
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
      * Gets or sets the template string of the tile server URL.
      * @type {String} 
      * @summary The template string of the tile server URL.
      */

    }, {
      key: "urlTemplate",
      get: function get() {
        return this._urlTemplate;
      },
      set: function set(value) {
        if (this._urlTemplate != value) {
          this._urlTemplate = value;
        }
      }
      /**
      * Gets or sets the attribution HTML of the layer.
      * @type {String} 
      * @summary The attribution HTML of the layer.
      */

    }, {
      key: "attribution",
      get: function get() {
        return this._attribution;
      },
      set: function set(value) {
        if (this._attribution != value) {
          this._attribution = value;
        }
      }
    }]);

    return MapLayer;
  }();

  /**
  * @class A base class for UI controls.
  */

  var UIControl = /*#__PURE__*/function (_Control) {
    _inherits(UIControl, _Control);

    var _super = _createSuper(UIControl);

    function UIControl() {
      _classCallCheck(this, UIControl);

      return _super.apply(this, arguments);
    }

    _createClass(UIControl, null, [{
      key: "tm",
      get: function get() {
        return [32, 102, 111, 114, 32, 74, 97, 118, 97, 83, 99, 114, 105, 112, 116, 44, 32, 116, 114, 105, 97, 108, 32, 118, 101, 114, 115, 105, 111, 110];
      }
    }, {
      key: "ns",
      get: function get() {
        return "MindFusion.Mapping";
      }
    }, {
      key: "pk",
      get: function get() {
        return "(jspack)";
      }
    }]);

    return UIControl;
  }(common.UIControl);

  /**
  * @class Represents a controller with zoom in and zoom out buttons.
  */

  var ZoomController = /*#__PURE__*/function (_Control) {
    _inherits(ZoomController, _Control);

    var _super = _createSuper(ZoomController);

    /**
     * Initializes a new instance of the ZoomController class.
     * @constructor
     */
    function ZoomController(target) {
      var _this;

      _classCallCheck(this, ZoomController);

      _this = _super.call(this, null, null, ZoomController);
      _this.top = common.Unit.empty();
      _this.left = common.Unit.empty();
      _this.target = target;

      _this.clickHandler = function (e) {
        return _this.onClick(e);
      };

      _this._changed = new controls.EventDispatcher();
      return _this;
    }
    /**
    * Control.detach override.
    */


    _createClass(ZoomController, [{
      key: "detach",
      value: function detach() {
        this.zoomInButton.removeEventListener('click', this.clickHandler);
        this.zoomOutButton.removeEventListener('click', this.clickHandler);

        _get(_getPrototypeOf(ZoomController.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach() {
        this.zoomInButton.addEventListener('click', this.clickHandler);
        this.zoomOutButton.addEventListener('click', this.clickHandler);

        _get(_getPrototypeOf(ZoomController.prototype), "attach", this).call(this);
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        var element = _get(_getPrototypeOf(ZoomController.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(element, "mfm-zoom-controller");
        this.zoomInButton = document.createElement("a");
        this.zoomInButton.innerText = "+";
        element.appendChild(this.zoomInButton);
        this.zoomOutButton = document.createElement("a");
        this.zoomOutButton.innerText = "-";
        element.appendChild(this.zoomOutButton);
        return element;
      }
    }, {
      key: "setEnabled",
      value: function setEnabled() {
        controls.DomUtils.setCssClass(this.zoomInButton, "mfm-disabled", this.target.zoomLevel >= this.target.maxZoomLevel);
        controls.DomUtils.setCssClass(this.zoomOutButton, "mfm-disabled", this.target.zoomLevel <= this.target.minZoomLevel);
        this.zoomInButton.title = "Zoom in (" + Math.min(this.target.zoomLevel + this.target.zoomStep, this.target.maxZoomLevel) + ")";
        this.zoomOutButton.title = "Zoom out (" + Math.max(this.target.zoomLevel - this.target.zoomStep, this.target.minZoomLevel) + ")";
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {}
    }, {
      key: "onClick",
      value: function onClick(e) {
        this._changed.raiseEvent(this, e.target === this.zoomInButton);
      }
    }, {
      key: "changed",
      get: function get() {
        return this._changed;
      }
    }, {
      key: "getElement",
      value: function getElement() {
        if (this.target.shadowParent) {
          return this.target.shadowParent.querySelector("#" + this._element.id);
        }

        return document.querySelector("#" + this._element.id);
      }
    }]);

    return ZoomController;
  }(common.UIControl);

  /**
  * @class Represents a layers list controller.
  */

  var LayerController = /*#__PURE__*/function (_Control) {
    _inherits(LayerController, _Control);

    var _super = _createSuper(LayerController);

    /**
     * Initializes a new instance of the LayerController class.
     * @constructor
     */
    function LayerController(target) {
      var _this;

      _classCallCheck(this, LayerController);

      _this = _super.call(this, null, null, LayerController);
      _this.top = common.Unit.empty();
      _this.left = common.Unit.empty();
      _this.target = target;

      _this.changeHandler = function (e) {
        return _this.onChange(e);
      };

      _this._changed = new controls.EventDispatcher();
      return _this;
    }
    /**
    * Control.detach override.
    */


    _createClass(LayerController, [{
      key: "detach",
      value: function detach() {
        var el = this.element.querySelectorAll("input");

        for (var i = 0; i < el.length; i++) {
          el[i].removeEventListener('change', this.changeHandler);
        }

        _get(_getPrototypeOf(LayerController.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach() {
        var el = this.element.querySelectorAll("input");

        for (var i = 0; i < el.length; i++) {
          el[i].addEventListener('change', this.changeHandler);
        }

        _get(_getPrototypeOf(LayerController.prototype), "attach", this).call(this);
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        var element = _get(_getPrototypeOf(LayerController.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(element, "mfm-layer-controller");

        for (var i = 0, l = this.target.mapLayers.count(); i < l; i++) {
          var layer = this.target.mapLayers.items()[i];

          if (layer instanceof MapLayer) {
            var d = document.createElement("div");
            var p = document.createElement("input");
            p.type = "radio";
            p.id = this.target.layers.indexOfItem(layer).toString();
            p.name = "layers";
            p.checked = layer == this.target.activeLayer;
            d.appendChild(p);
            var s = document.createElement("label");
            s.htmlFor = p.id;
            s.innerText = layer.id || "Layer" + i.toString();
            d.appendChild(s);
            element.appendChild(d);
          }
        }

        for (var i = 0, l = this.target.overlays.count(); i < l; i++) {
          var layer = this.target.overlays.items()[i]; //if (layer instanceof DecorationLayer) {

          if (layer.decorations.count() === 0) continue;
          var d = document.createElement("div");
          var p = document.createElement("input");
          p.type = "checkbox";
          p.id = this.target.layers.indexOfItem(layer).toString();
          p.name = "overlays";
          p.checked = layer.visible;
          d.appendChild(p);
          var s = document.createElement("label");
          s.htmlFor = p.id;
          s.innerText = layer.id || "Overlay" + i.toString();
          d.appendChild(s);
          element.appendChild(d); //}
        }

        return element;
      } // Event Handlers

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {}
    }, {
      key: "onChange",
      value: function onChange(e) {
        this._changed.raiseEvent(+e.target.id);
      }
    }, {
      key: "changed",
      get: function get() {
        return this._changed;
      }
    }, {
      key: "getElement",
      value: function getElement() {
        if (this.target.shadowParent) {
          return this.target.shadowParent.querySelector("#" + this._element.id);
        }

        return document.querySelector("#" + this._element.id);
      }
    }]);

    return LayerController;
  }(common.UIControl);

  var css_248z$2 = ".mfm-map-view \r\n{\r\n  padding: 0;\r\n  border: none;\r\n  overflow: hidden;\r\n  position: relative;\r\n  font-family: Arial, Helvetica, sans-serif;\r\n  color: #000;\r\n  cursor: move; /* fallback if grab cursor is unsupported */\r\n  cursor: grab;\r\n  cursor: -moz-grab;\r\n  cursor: -webkit-grab;\r\n}\r\n.mfm-tile-container\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  left:0;\r\n}\r\n.mfm-tile\r\n{\r\n  height: 256px;\r\n  width: 256px;\r\n  position: absolute;\r\n  opacity: 1;\r\n  transition: opacity 0.3s;\r\n}\r\n.mfm-tile[data-src] {\r\n\topacity: 0;\r\n}\r\n.mfm-attribution\r\n{\r\n  position: absolute;\r\n  right:0;\r\n  bottom:0;\r\n  font-size: smaller;\r\n  background-color: rgba(255, 255, 255, 0.3);\r\n  padding: 2px;\r\n  cursor: default;\r\n}\r\n.mfm-attribution2\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  left:0;\r\n  font-size: smaller;\r\n  background-color: #fff;\r\n  color: red;\r\n  cursor: default;\r\n}\r\n.mfc-overlay-disabled\r\n{\r\n    position: absolute;\r\n    z-index:1;\r\n    top:0;\r\n    left:0;\r\n    width:100%;\r\n    height:100%;\r\n    background-color:rgba(0,0,0,0.1)\r\n}";
  styleInject(css_248z$2);

  var css_248z$1 = ".mfm-map-view .mfm-control-container\r\n{\r\n  z-index: 200;\r\n}\r\n.mfm-map-view .mfm-control-container > div\r\n{\r\n  z-index: 200;\r\n}\r\n.mfm-map-view .mfm-zoom-controller\r\n{\r\n  position: absolute;\r\n  top: 10px;\r\n  left:10px;\r\n}\r\n.mfm-zoom-controller\r\n{\r\n  border:1px solid #000;\r\n  border-radius: 3px;\r\n}\r\n.mfm-zoom-controller a\r\n{\r\n  display: block;\r\n  height: 20px;\r\n  width: 20px;\r\n  background-color: #fff;\r\n  color: #000;\r\n  text-align: center;\r\n  font-size: 20px;\r\n  line-height: 20px;\r\n  cursor: pointer;\r\n}\r\n.mfm-zoom-controller a:first-child\r\n{\r\n  border-bottom :1px solid #000;\r\n}\r\n.mfm-zoom-controller a.mfm-disabled\r\n{\r\n  background-color: #efefef;\r\n  color: #aaa;\r\n  cursor: default;\r\n}\r\n.mfm-map-view .mfm-layer-controller\r\n{\r\n  position: absolute;\r\n  top:10px;\r\n  right:10px;\r\n}\r\n.mfm-layer-controller\r\n{\r\n  border:1px solid #000;\r\n  border-radius: 3px;\r\n  background-color: #fff;\r\n  font-size: smaller;\r\n  text-align: left;\r\n  cursor: default;\r\n}\r\n.mfm-layer-controller > div\r\n{\r\n  display: block;\r\n  padding: 5px 5px 5px 0px;\r\n}\r\n.mfm-layer-controller > div:not(:last-child)\r\n{\r\n  border-bottom :1px solid #000;\r\n}\r\n.mfm-layer-controller input[type=\"radio\"] \r\n{\r\n  margin-top: -1px;\r\n  vertical-align: middle;\r\n}\r\n.mfm-layer-controller input[type=\"checkbox\"] \r\n{\r\n  vertical-align: middle;\r\n}";
  styleInject(css_248z$1);

  var css_248z = ".mfc-container-horizontal\r\n{\r\n    position: relative;\r\n    height:100%;\r\n    display: flex;\r\n    flex-direction: row;\r\n    flex: 1 1 auto;\r\n}\r\n.mfc-container-vertical\r\n{\r\n    position: relative;\r\n    height:100%;\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 1 1 auto;\r\n}\r\n.mfc-hidden\r\n{\r\n    display: none !important;\r\n}\r\n.mfc-scrollable\r\n{\r\n    overflow:auto;\r\n}\r\n.mfc-window.mfc-dialog\r\n{\r\n    z-index: 1000;\r\n    text-align: center;\r\n}\r\n.mfc-dialog .mfc-dialog-message\r\n{\r\n    padding: 10px;\r\n    white-space: nowrap;\r\n}\r\n.mfc-dialog .mfc-dialog-message:nth-child(even)\r\n{\r\n    padding-top:0;\r\n}\r\n.mfc-dialog .mfc-dialog-button {\r\n    display: inline-block;\r\n    padding: 2px;\r\n    margin: 2px;\r\n    text-align: center;\r\n    width: 80px;\r\n    cursor: pointer;\r\n}\r\n.mfc-attr\r\n{\r\n    color: red;\r\n    background-color: #fff;\r\n    display: block;\r\n    position: fixed;\r\n    top:10px;\r\n    right:10px;\r\n}\r\n";
  styleInject(css_248z);

  /**
  * @class Represents a container for map layers.
  * @augments UIControl
  */

  var MapView = /*#__PURE__*/function (_UIControl) {
    _inherits(MapView, _UIControl);

    var _super = _createSuper(MapView);

    /**
     * Initializes a new instance of the MapView class.
     * @constructor
     * @param {HTMLElement} [element] The control's associated Dom element.
     */
    function MapView(element) {
      var _this;

      _classCallCheck(this, MapView);

      _this = _super.call(this, element, null, MapView);
      _this._defaultWidth = common.Unit.percentage(100);
      _this._defaultHeight = common.Unit.percentage(100);
      _this._layers = new commonCollections.ObservableCollection();

      _this.layers.collectionChanged.addEventListener(function (sender, args) {
        _this.onLayersChanged(sender, args);
      });

      _this.mapLoaded = false;
      _this._scrollX = _this._scrollY = 0;
      _this._minZoomLevel = 0;
      _this._maxZoomLevel = 18;
      _this._zoomStep = 1;
      _this._zoomLevel = 10;
      _this._zoomPivot = ZoomPivot.Cursor;
      _this._allowPan = true;
      _this._allowZoom = true;
      _this.zoomController = new ZoomController(_assertThisInitialized(_this));

      _this.zoomController.changed.addEventListener(function (sender, args) {
        _this.onZoomChanged(sender, args);
      });

      _this._showZoomController = true;
      _this.layerController = new LayerController(_assertThisInitialized(_this));

      _this.layerController.changed.addEventListener(function (sender, args) {
        _this.onLayerChanged(sender, args);
      });

      _this._showLayerController = true;
      _this.defaultOverlay = new DecorationLayer("Decorations");

      _this.layers.add(_this.defaultOverlay);

      _this.mouseDownHandler = function (e) {
        return _this.onMouseDown(e);
      };

      _this.mouseUpHandler = function (e) {
        return _this.onMouseUp(e);
      };

      _this.mouseMoveHandler = function (e) {
        return _this.onMouseMove(e);
      };

      _this.mouseWheelHandler = function (e) {
        return _this.onMouseWheel(e);
      };

      _this.resizeHandler = function (e) {
        return _this.onResize(e);
      };

      _this._viewLoad = new controls.EventDispatcher();
      _this._layerLoad = new controls.EventDispatcher();
      _this._click = new controls.EventDispatcher();
      _this._hover = new controls.EventDispatcher();
      _this._decorationClick = new controls.EventDispatcher();
      _this._decorationHover = new controls.EventDispatcher();

      _this.layerLoadHandler = function (sender, args) {
        _this.onLayerLoad(sender, args);
      };

      return _this;
    }

    _createClass(MapView, [{
      key: "maxIndex",
      get: function get() {
        return 300;
      }
      /**
      * Adds a new layer.
      * @param {Layer} layer The new layer.
      * @private
      */

    }, {
      key: "addLayer",
      value: function addLayer(layer) {
        layer.parent = this;

        if (layer instanceof MapLayer) {
          layer._layerLoad.addEventListener(this.layerLoadHandler);
        }

        if (this.loaded) {
          if (layer instanceof MapLayer) {
            this.tileContainer.appendChild(layer.draw());
          }
        }

        this.layerController.visible = this.showLayerController && (this.mapLayers.count() > 1 || this.overlays.count() > 1);
      }
      /**
      * Removes a layer.
      * @param {Layer} layer The layer.
      * @private
      */

    }, {
      key: "removeLayer",
      value: function removeLayer(layer) {
        if (layer instanceof MapLayer) layer._layerLoad.removeEventListener(this.layerLoadHandler);
        delete layer.parent;
        layer.detach();
      }
    }, {
      key: "onLayersChanged",
      value: function onLayersChanged(sender, args) {
        if (args.action == common.NotifyCollectionChangedAction.Add) {
          for (var i = 0, l = args.newItems.length; i < l; i++) {
            this.addLayer(args.newItems[i]);
          }
        } else {
          for (var i = 0, l = args.oldItems.length; i < l; i++) {
            this.removeLayer(args.oldItems[i]);
          }
        }
      }
      /**
      * Control.dispose override.
      */

    }, {
      key: "dispose",
      value: function dispose() {
        this.zoomController.dispose();
        this.layerController.dispose();

        _get(_getPrototypeOf(MapView.prototype), "dispose", this).call(this);
      }
      /**
      * Control.detach override.
      */

    }, {
      key: "detach",
      value: function detach() {
        if (this.zoomController.loaded) this.zoomController.detach();
        if (this.layerController.loaded) this.layerController.detach();

        for (var i = 0, l = this.layers.count(); i < l; i++) {
          this.layers.items()[i].detach();
        }

        this.element.removeEventListener('mousedown', this.mouseDownHandler);
        this.element.removeEventListener('mousemove', this.mouseMoveHandler);
        document.removeEventListener('mouseup', this.mouseUpHandler);
        document.removeEventListener('mousewheel', this.mouseWheelHandler);
        document.removeEventListener('DOMMouseScroll', this.mouseWheelHandler);
        document.removeEventListener('MozMousePixelScroll', this.mouseWheelHandler);
        window.removeEventListener('resize', this.resizeHandler);

        _get(_getPrototypeOf(MapView.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach() {
        this.mapRect = this.rect.clone();
        this.element.addEventListener('mousedown', this.mouseDownHandler);
        this.element.addEventListener('mousemove', this.mouseMoveHandler);
        document.addEventListener('mouseup', this.mouseUpHandler);
        document.addEventListener('mousewheel', this.mouseWheelHandler, {
          passive: false
        });
        document.addEventListener('DOMMouseScroll', this.mouseWheelHandler, {
          passive: false
        });
        document.addEventListener('MozMousePixelScroll', this.mouseWheelHandler, {
          passive: false
        });
        window.addEventListener('resize', this.resizeHandler);
        this.zoomController.attach();
        this.layerController.attach();

        _get(_getPrototypeOf(MapView.prototype), "attach", this).call(this);
      }
    }, {
      key: "fromJson",
      value: function fromJson(json) {
        if (json > '') {
          var obj = common.UIControl.fromJson(json);
          this.fromJsonObject(obj);
        }
      }
    }, {
      key: "fromJsonObject",
      value: function fromJsonObject(obj) {
        var center = LatLong.fromObject(obj.center);
        var zoomLevel = obj.zoomLevel;
        this.layers._items = [];

        if (obj.mapLayers) {
          for (var i = 0, l = obj.mapLayers.length; i < l; i++) {
            var layerObj = obj.mapLayers[i];
            var layer = new MapLayer(layerObj.id);
            this.layers.add(layer);
            layer.fromJson(layerObj);
          }
        }

        if (obj.decorationLayers) {
          for (var i = 0, l = obj.decorationLayers.length; i < l; i++) {
            var layerObj = obj.decorationLayers[i];
            var layer;
            if (layerObj.type.toLowerCase().indexOf("canvas") > -1) layer = new CanvasLayer(layerObj.id);else layer = new DecorationLayer(layerObj.id);
            this.layers.add(layer);
            layer.fromJson(layerObj);
          }
        }

        if (obj.activeLayerIndex != undefined) {
          var layer = this.mapLayers.items()[obj.activeLayerIndex];
          if (layer) this.setActiveLayer(layer);
        }

        this.minZoomLevel = obj.minZoomLevel;
        this.maxZoomLevel = obj.maxZoomLevel;
        if (obj.mapBounds) this.mapBounds = LatLongRect.fromObject(obj.mapBounds);
        if (obj.dashStops) this.dashStops = obj.dashStops;
        this.load(center, zoomLevel);
      }
    }, {
      key: "toJson",
      value: function toJson(json) {
        json.center = this.mapCenter.toObject();
        json.zoomLevel = this.zoomLevel;
        json.clientSideMode = "Slippy";
        json.activeLayerIndex = this.mapLayers.indexOfItem(this.activeLayer);
        var layers = [];

        for (var i = 0, l = this.mapLayers.count(); i < l; i++) {
          var layerObj = this.mapLayers.items()[i].toJson();
          layers.push(layerObj);
        }

        json.mapLayers = layers;
        var layers = [];

        for (var i = 0, l = this.overlays.count(); i < l; i++) {
          if (this.overlays.items()[i] != this.defaultOverlay) {
            var layerObj = this.overlays.items()[i].toJson();
            layers.push(layerObj);
          }
        }

        json.overlays = layers;
        json.minZoomLevel = this.minZoomLevel;
        json.maxZoomLevel = this.maxZoomLevel;
        if (this.mapBounds) json.mapBounds = this.mapBounds.toObject();
        if (this.eventData) json.event = this.eventData;
        this.eventData = null;
        return common.UIControl.toJson(json);
      }
      /**
      * For internal use only
      * @private
      */

    }, {
      key: "preparePostback",
      value: function preparePostback(sender, args) {
        var field = document.getElementById(args.id);
        if (field) field.value = this.toJson(args);
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        var element = _get(_getPrototypeOf(MapView.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(element, "mfm-map-view");
        this.tileContainer = document.createElement("div");
        this.tileContainer.className = "mfm-tile-container";
        element.appendChild(this.tileContainer);
        this.markerContainer = document.createElement("div");
        this.markerContainer.className = "mfm-marker-container";
        element.appendChild(this.markerContainer);
        this.hintContainer = document.createElement("div");
        this.hintContainer.className = "mfm-hint-container";
        element.appendChild(this.hintContainer);
        this.controlContainer = document.createElement("div");
        this.controlContainer.className = "mfm-control-container";
        element.appendChild(this.controlContainer);
        var a = document.createElement("div");
        a.classList.add("mfm-attribution2");
        this.controlContainer.appendChild(a);

        for (var i = 0, l = this.mapLayers.count(); i < l; i++) {
          this.tileContainer.appendChild(this.mapLayers.items()[i].draw());
        }

        for (var i = 0, l = this.overlays.count(); i < l; i++) {
          this.markerContainer.appendChild(this.overlays.items()[i].draw());
        }

        this.controlContainer.appendChild(this.zoomController.draw());
        this.controlContainer.appendChild(this.layerController.draw());
        return element;
      }
      /**
      * Loads all layers. 
      * @param {LatLong} center A LatLong instance representing the geographical center of the map.
      * @param {Number} [zoomLevel] The zoom level of the map.
      * @param {Point} [offset] Optional.
      */

    }, {
      key: "load",
      value: function load(center, zoomLevel, offset) {
        if (!this.loaded) this.render();
        this._lastCenter = center;
        if (zoomLevel != undefined) this._zoomLevel = zoomLevel;
        if (this.mapLayers.count() == 0) return;
        if (this._activeLayer == undefined) this.setActiveLayer(this.mapLayers.last());
        if (!offset) offset = new drawing.Point(0, 0);

        for (var i = 0; i < this.mapLayers.count(); i++) {
          this.mapLayers.items()[i].load(center, offset);
        }

        this.loadOverlays();
        this.mapLoaded = true;
        if (this._resetActiveLayer) this.setActiveLayer(this._activeLayer);
        this.activeLayer.setAttribution();
        this.zoomController.setEnabled();

        this._viewLoad.raiseEvent(this, controls.EventArgs.Empty);
      }
      /**
      * Loads decoration layers.
      */

    }, {
      key: "loadOverlays",
      value: function loadOverlays() {
        this.hintContainer.innerHTML = "";
        this.markerContainer.style.left = this.hintContainer.style.left = '0px';
        this.markerContainer.style.top = this.hintContainer.style.top = '0px';

        for (var i = 0; i < this.overlays.count(); i++) {
          this.overlays.items()[i].load();
        }
      }
      /**
      * Pans the map to a new center location.
      * @param {LatLong} center A LatLong instance representing the geographic location of the new map center.
      */

    }, {
      key: "panTo",
      value: function panTo(center) {
        if (this.mapLoaded) {
          for (var i = 0; i < this.mapLayers.count(); i++) {
            this.mapLayers.items()[i].load(center, new drawing.Point(0, 0));
          }

          this.loadOverlays();
        }
      }
      /**
      * Scrolls the map to a new center point.
      * @param {Point} center A Point instance representing the client position of the new map center.
      */

    }, {
      key: "scrollTo",
      value: function scrollTo(center) {
        if (this.mapLoaded) {
          this.setScroll(center.x - this.rect.center().x + this.scrollX, center.y - this.rect.center().y + this.scrollY);
          this.onMapMoved();
        }
      }
      /**
      * Scrolls the map by the specified amount.
      * @param {Number} x The number of pixels to scroll horizontally.
      * @param {Number} [y] The number of pixels to scroll vertically.
      */

    }, {
      key: "scrollBy",
      value: function scrollBy(x, y) {
        if (this.mapLoaded) {
          var sx = this._scrollX - (x || 0);
          var sy = this._scrollY - (y || 0);
          this.setScroll(sx, sy);
          this.onMapMoved();
        }
      }
      /**
      * Converts the specified client point to geographic coordinates.
      * @param {Point} point The client point to convert.
      * @returns {LatLong} A LatLong instance representing the geographic location.
      */

    }, {
      key: "clientToLatLong",
      value: function clientToLatLong(point) {
        if (this.mapLoaded) return this.activeLayer.clientToLatLong(point);
        return null;
      }
      /**
      * Converts the specified geographic coordinates to a client position.
      * @param {LatLong} location The location to convert.
      * @returns {Point} A Point instance representing The client point.
      */

    }, {
      key: "latLongToClient",
      value: function latLongToClient(location) {
        if (this.mapLoaded) return this.activeLayer.latLongToClient(location);
        return null;
      }
      /**
      * Gets the list of decoration at a specified client position.
      * @param {Point} point The point to test.
      * @returns {Array} An array of Decoration instances.
      */

    }, {
      key: "getDecorationsAt",
      value: function getDecorationsAt(point) {
        var result = [];

        for (var i = 0; i < this.overlays.count(); i++) {
          var decorations = this.overlays.items()[i].getDecorationsAt(point);
          result = result.concat(decorations);
        }

        return result;
      }
    }, {
      key: "getMarkersAt",
      value: function getMarkersAt(point) {
        var result = [];

        for (var i = 0; i < this.overlays.count(); i++) {
          if (this.overlays.items()[i].visible) {
            var markers = this.overlays.items()[i].getMarkersAt(point);
            result = result.concat(markers);
          }
        }

        return result;
      }
    }, {
      key: "getMarkerHintAt",
      value: function getMarkerHintAt(point) {
        var result = this.getMarkersAt(point);

        for (var i = result.length - 1; i >= 0; i--) {
          if (result[i].hint) return result[i].hint;
        }

        return null;
      }
    }, {
      key: "getControllerAt",
      value: function getControllerAt(point) {
        if (this.zoomController && this.zoomController.bounds.contains(point)) return this.zoomController;
        if (this.layerController && this.layerController.bounds.contains(point)) return this.layerController;
        return null;
      } // Properties

      /**
      * Gets the collection of all layers.
      * @type {ObservableCollection} 
      * @summary A collection of MapLayers and DecorationLayers instances.
      */

    }, {
      key: "layers",
      get: function get() {
        return this._layers;
      }
      /**
      * Gets the collection of map layers.
      * @type {ObservableCollection} 
      * @summary A collection of MapLayers instances.
      */

    }, {
      key: "mapLayers",
      get: function get() {
        return this.layers.where(function (l) {
          return l instanceof MapLayer;
        });
      }
      /**
      * Gets the collection of decoration layers.
      * @type {ObservableCollection} 
      * @summary A collection of DecorationLayers instances.
      */

    }, {
      key: "overlays",
      get: function get() {
        return this.layers.where(function (l) {
          return l instanceof DecorationLayer || l instanceof CanvasLayer;
        });
      }
      /**
      * Gets the default decorations collection.
      * @type {ObservableCollection} 
      * @summary The default decorations collection.
      */

    }, {
      key: "decorations",
      get: function get() {
        return this.defaultOverlay.decorations;
      }
      /**
      * Gets the geographical center of a loaded map.
      * @type {LatLong} 
      * @summary A LatLong instance, representing the geographical center of the map.
      */

    }, {
      key: "mapCenter",
      get: function get() {
        if (this.mapLoaded) return this.activeLayer.clientToLatLong(this.rect.center());
        return null;
      }
      /**
      * Gets or sets the geographical bounds of the map.
      * @type {LatLongRect} 
      * @summary A LatLongRect instance, representing the geographical bounds of the map.
      */

    }, {
      key: "mapBounds",
      get: function get() {
        return this._mapBounds;
      },
      set: function set(value) {
        this._mapBounds = value;
      }
      /**
      * Gets or sets the active map layer.
      * @type {MapLayer} 
      * @summary The active map layer.
      */

    }, {
      key: "activeLayer",
      get: function get() {
        return this._activeLayer;
      },
      set: function set(value) {
        if (value) {
          this.setActiveLayer(value);
        }
      }
    }, {
      key: "setActiveLayer",
      value: function setActiveLayer(value) {
        if (this.mapLoaded) {
          this.mapLayers.forEach(function (l) {
            l.setVisible(false);
          });
          this._activeLayer = value;
          this.activeLayer.setVisible(true);
          this.layerController.detach();
          this.controlContainer.removeChild(this.layerController.element);
          this.controlContainer.appendChild(this.layerController.draw());
          this.layerController.attach();
          this._resetActiveLayer = false;
        } else {
          this._activeLayer = value;
          this._resetActiveLayer = true;
        }
      }
      /**
      * Gets or sets a value indicating whether drag panning is enabled.
      * @type {Boolean} 
      * @summary True if drag panning is enabled, otherwise false. 
      */

    }, {
      key: "allowPan",
      get: function get() {
        return this._allowPan;
      },
      set: function set(value) {
        if (this._allowPan != value) {
          this._allowPan = value;
        }
      }
      /**
      * Gets or sets a value indicating whether mouse wheel zooming is enabled.
      * @type {Boolean} 
      * @summary True if mouse wheel zooming is enabled, otherwise false. 
      */

    }, {
      key: "allowZoom",
      get: function get() {
        return this._allowZoom;
      },
      set: function set(value) {
        if (this._allowZoom != value) {
          this._allowZoom = value;
        }
      }
      /**
      * Gets or sets the visibility of the built-in zoom controller.
      * @type {Boolean} 
      * @summary True if the controller is visible, otherwise false. 
      */

    }, {
      key: "showZoomController",
      get: function get() {
        return this._showZoomController;
      },
      set: function set(value) {
        if (this._showZoomController != value) {
          this._showZoomController = value;
        }
      }
      /**
      * Gets or sets the visibility of the built-in layer controller.
      * @type {Boolean} 
      * @summary True if the controller is visible, otherwise false. 
      */

    }, {
      key: "showLayerController",
      get: function get() {
        return this._showLayerController;
      },
      set: function set(value) {
        if (this._showLayerController != value) {
          this._showLayerController = value;
        }
      }
      /**
      * Gets or sets the zoom level of the map.
      * @type {Number} 
      * @summary The zoom level.
      */

    }, {
      key: "zoomLevel",
      get: function get() {
        return this._zoomLevel;
      },
      set: function set(value) {
        if (this._zoomLevel != value) {
          if (this.loaded) {
            var c = this.activeLayer.clientToLatLong(this.rect.center());
            this.setScroll(0, 0);
            this.load(c, value);
          } else this._zoomLevel = value;
        }
      }
      /**
      * Gets or sets the minimum zoom level of the map.
      * @type {Number} 
      * @summary The minimum zoom level.
      */

    }, {
      key: "minZoomLevel",
      get: function get() {
        return this._minZoomLevel;
      },
      set: function set(value) {
        if (this._minZoomLevel != value) {
          this._minZoomLevel = value;
        }
      }
      /**
      * Gets or sets the maxmimum zoom level of the map.
      * @type {Number} 
      * @summary The maxmimum zoom level.
      */

    }, {
      key: "maxZoomLevel",
      get: function get() {
        return this._maxZoomLevel;
      },
      set: function set(value) {
        if (this._maxZoomLevel != value) {
          this._maxZoomLevel = value;
        }
      }
      /**
      * Gets or sets the zoom step of the map.
      * @type {Number} 
      * @summary The zoom step.
      */

    }, {
      key: "zoomStep",
      get: function get() {
        return this._zoomStep;
      },
      set: function set(value) {
        if (this._zoomStep != value) {
          this._zoomStep = value;
        }
      }
      /**
      * Gets or sets the zoom pivot point of the mouse wheel zoom.
      * @type {ZoomPivot} 
      * @summary One of the ZoomPivot enumeration values.
      */

    }, {
      key: "zoomPivot",
      get: function get() {
        return this._zoomPivot;
      },
      set: function set(value) {
        if (this._zoomPivot != value) {
          this._zoomPivot = value;
        }
      }
      /**
      * Gets or sets the map's horizontal scroll position relative to the control bounds.
      * @type {Number} 
      * @summary A number specifying the horizontal scroll position.
      */

    }, {
      key: "scrollX",
      get: function get() {
        return this._scrollX;
      }
    }, {
      key: "scrollY",
      get: function get() {
        return this._scrollY;
      }
    }, {
      key: "targetElement",
      get: function get() {
        var el = this.controlContainer.querySelector(".mfm-attribution2");
        if (el) el.parentNode.removeChild(el);
        el = document.createElement("div");
        el.classList.add("mfm-attribution2");
        this.controlContainer.appendChild(el);
        return el;
      }
    }, {
      key: "setScroll",
      value: function setScroll(x, y) {
        this._scrollX = x;
        this._scrollY = y;
        this.tileContainer.style.left = -x + 'px';
        this.tileContainer.style.top = -y + 'px';
      } // Event handlers

    }, {
      key: "onMouseDown",
      value: function onMouseDown(e) {
        if (!this.enabled || !this.mapLoaded) return;

        _get(_getPrototypeOf(MapView.prototype), "onMouseDown", this).call(this, e);

        var currentPoint = new drawing.Point(e.clientX, e.clientY);
        if (this.getControllerAt(currentPoint)) return;
        e.preventDefault();
        this.mouseDownPos = currentPoint;

        if (this.allowPan) {
          this.panPoint = new drawing.Point(this.scrollX, this.scrollY);
        }
      }
    }, {
      key: "onMouseMove",
      value: function onMouseMove(e) {
        if (!this.enabled || !this.mapLoaded) return;
        e.preventDefault();

        if (this.mouseDownPos == null) {
          this.cursor = controls.DomUtils.getCursorPosition(e, this.element);

          if (!this._hoverTimeout) {
            this._hoverTimeout = setTimeout(function () {
              this.raiseHover(e);
            }.bind(this), 100);
          }

          var hint = this.getMarkerHintAt(this.cursor);

          if (hint) {
            if (this.currentHint != hint) {
              if (this.currentHint) this.currentHint.hide();
              this.currentHint = hint;
              this.currentHint.show(this.cursor);
            }
          } else {
            if (this.currentHint) this.currentHint.hide();
            this.currentHint = null;
          }
        } else {
          if (this.allowPan && this.panPoint) {
            var currentPoint = new drawing.Point(e.clientX, e.clientY);
            var sx = this.panPoint.x - (currentPoint.x - this.mouseDownPos.x);
            var sy = this.panPoint.y - (currentPoint.y - this.mouseDownPos.y);

            if (currentPoint.distance(this.mouseDownPos) > 5) {
              this.onMapMoved();
              this.markerContainer.style.left = this.hintContainer.style.left = currentPoint.x - this.mouseDownPos.x + 'px';
              this.markerContainer.style.top = this.hintContainer.style.top = currentPoint.y - this.mouseDownPos.y + 'px';
            }

            this.setScroll(sx, sy);
          }
        }
      }
    }, {
      key: "raiseHover",
      value: function raiseHover(e) {
        clearTimeout(this._hoverTimeout);
        delete this._hoverTimeout;
        var latlong = this.activeLayer.clientToLatLong(this.cursor);
        var decorations = this.getDecorationsAt(this.cursor).reverse(); // if (decorations.length > 0) {

        for (var i = 0; i < decorations.length; i++) {
          var args = new DecorationEventArgs(decorations[i], latlong, this.cursor, e);

          this._decorationHover.raiseEvent(this, args);
        } // }
        // else {


        var args = new MapEventArgs(latlong, this.cursor, e);

        this._hover.raiseEvent(this, args); // }

      }
    }, {
      key: "raiseClick",
      value: function raiseClick(e) {
        this.cursor = controls.DomUtils.getCursorPosition(e, this.element);
        var latlong = this.activeLayer.clientToLatLong(this.cursor);
        var decorations = this.getDecorationsAt(this.cursor).reverse();

        if (decorations.length > 0) {
          for (var i = 0; i < decorations.length; i++) {
            var args = new DecorationEventArgs(decorations[i], latlong, this.cursor, e);

            this._decorationClick.raiseEvent(this, args);
          }
        } else {
          var args = new MapEventArgs(latlong, this.cursor, e);

          this._click.raiseEvent(this, args);
        }
      }
    }, {
      key: "onMouseUp",
      value: function onMouseUp(e) {
        if (!this.enabled || !this.mapLoaded) return;
        if (this.mouseDownPos == null) return;
        var currentPoint = new drawing.Point(e.clientX, e.clientY);
        if (this.getControllerAt(currentPoint)) return;

        if (currentPoint.distance(this.mouseDownPos) < 5) {
          this.raiseClick(e);
        } else {
          this.loadOverlays();
        }

        this.mouseDownPos = null;
        this.panPoint = null;
      }
    }, {
      key: "onMapMoved",
      value: function onMapMoved() {
        var newBounds = new drawing.Rect(this.mapRect.x - this.scrollX, this.mapRect.y - this.scrollY, this.mapRect.width, this.mapRect.height);

        if (!newBounds.contains(this.rect)) {
          for (var i = 0; i < this.mapLayers.count(); i++) {
            this.mapLayers.items()[i].loadTiles(this.mapLayers.items()[i].startTile, newBounds.topLeft());
          }
        }
      }
    }, {
      key: "onMouseWheel",
      value: function onMouseWheel(e) {
        if (!this.enabled || !this.mapLoaded || !this.allowZoom) return;
        var currentPoint = controls.DomUtils.getCursorPosition(e);
        var bounds = this.bounds;

        if (bounds.containsPoint(currentPoint)) {
          var timeNow = new Date().getTime();
          e.preventDefault();
          var delta = parseInt(e.wheelDelta || -e.detail);

          if (timeNow - this.timeStamp < 100) {
            this.timeStamp = timeNow;
            return;
          } else {
            this.timeStamp = timeNow;
            var newZoom = delta > 0 ? this.zoomLevel + this.zoomStep : this.zoomLevel - this.zoomStep;
            newZoom = Math.min(this.maxZoomLevel, Math.max(this.minZoomLevel, newZoom));

            if (newZoom != this.zoomLevel) {
              if (this.zoomPivot == ZoomPivot.Cursor) {
                var offset = new drawing.Point(this.cursor.x - this.rect.center().x, this.cursor.y - this.rect.center().y);
                var c = this.activeLayer.clientToLatLong(this.cursor); //  document.title = [c[0], c[1]];

                this.setScroll(0, 0);
                this.load(c, newZoom, offset);
              } else {
                var c = this.activeLayer.clientToLatLong(this.rect.center());
                this.setScroll(0, 0);
                this.load(c, newZoom);
              }
            }
          }
        }
      }
    }, {
      key: "onResize",
      value: function onResize(e) {
        if (this.mapLoaded) {
          this.onMapMoved();

          for (var i = 0; i < this.overlays.count(); i++) {
            if (this.overlays.items()[i] instanceof CanvasLayer) this.overlays.items()[i].onResize();
          }
        }
      }
    }, {
      key: "onZoomChanged",
      value: function onZoomChanged(sender, delta) {
        if (!this.mapLoaded) return;
        var newZoom = delta > 0 ? this.zoomLevel + this.zoomStep : this.zoomLevel - this.zoomStep;
        newZoom = Math.min(this.maxZoomLevel, Math.max(this.minZoomLevel, newZoom));

        if (newZoom != this.zoomLevel) {
          var c = this.activeLayer.clientToLatLong(this.rect.center());
          this.setScroll(0, 0);
          this.load(c, newZoom);
        }
      }
    }, {
      key: "onLayerLoad",
      value: function onLayerLoad(sender, args) {
        this._layerLoad.raiseEvent(sender, controls.EventArgs.Empty);
      }
    }, {
      key: "onLayerChanged",
      value: function onLayerChanged(index) {
        var layer = this.layers.items()[index];
        if (layer instanceof MapLayer) this.activeLayer = layer;else layer.setVisible(!layer.visible);
      }
    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name == "themesPath") {
          if (this.zoomController) this.zoomController.themesPath = newValue;
          if (this.layerController) this.layerController.themesPath = newValue;
        }

        if (name == "theme") {
          if (this.zoomController) this.zoomController.theme = newValue;
          if (this.layerController) this.layerController.theme = newValue;
        }

        if (name == "visible") {
          if (this.mapLoaded && newValue) {
            this.load(this._lastCenter, this._zoomLevel);
          }
        }
      } // Events

      /**
       * Raised when map view layers are loaded.
       * @event MapView.viewLoad
       * @type {EventDispatcher}
       * @property {MapView} sender
       * @property {EventArgs} args
       */

    }, {
      key: "viewLoad",
      get: function get() {
        return this._viewLoad;
      }
      /**
       * Raised when all tiles in a map layer are loaded.
       * @event MapView.layerLoad
       * @type {EventDispatcher}
       * @property {MapLayer} sender
       * @property {EventArgs} args
       */

    }, {
      key: "layerLoad",
      get: function get() {
        return this._layerLoad;
      }
      /**
       * Raised when the user clicks on the map surface.
       * @event click
       * @type {EventDispatcher}
       * @property {MapView} sender
       * @property {MapEventArgs} args
       */

    }, {
      key: "click",
      get: function get() {
        return this._click;
      }
      /**
       * Raised when the user hovers over the map surface.
       * @event hover
       * @type {EventDispatcher}
       * @property {MapView} sender
       * @property {MapEventArgs} args
       */

    }, {
      key: "hover",
      get: function get() {
        return this._hover;
      }
      /**
       * Raised when the user clicks on a decoration element.
       * @event decorationClick
       * @type {EventDispatcher}
       * @property {MapView} sender
       * @property {DecorationEventArgs} args
       */

    }, {
      key: "decorationClick",
      get: function get() {
        return this._decorationClick;
      }
      /**
       * Raised when the user hovers over a decoration element.
       * @event MapView.decorationHover
       * @type {EventDispatcher}
       * @property {MapView} sender
       * @property {DecorationEventArgs} args
       */

    }, {
      key: "decorationHover",
      get: function get() {
        return this._decorationHover;
      }
    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        common.UIControl.isRegistering = false;
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var uisheet = new CSSStyleSheet();
        uisheet.replace(css_248z);
        var mapviewsheet = new CSSStyleSheet();
        mapviewsheet.replace(css_248z$2);
        var bubblesheet = new CSSStyleSheet();
        bubblesheet.replace(css_248z$4);
        var hintsheet = new CSSStyleSheet();
        hintsheet.replace(css_248z$3);
        var markersheet = new CSSStyleSheet();
        markersheet.replace(css_248z$5);
        var controllerssheet = new CSSStyleSheet();
        controllerssheet.replace(css_248z$1);
        shadow.adoptedStyleSheets = [uisheet, mapviewsheet, bubblesheet, hintsheet, markersheet, controllerssheet];
        var div = document.createElement('div');
        div.style.cssText = this.style.cssText;
        this.style.cssText = "";
        div.id = this.getAttribute("id");
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = new MapView(div);
        view.shadowParent = shadow;
      }
    }]);

    return MapView;
  }(UIControl);

  /**
  * @namespace MindFusion.Mapping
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
        if (!common.UIControl.mindfusionWebComponents) common.WebComponents.register();
        common.UIControl.isRegistering = true;

        if (g.customElements != undefined) {
          if (g.customElements.get('mindfusion-layercontroller') == undefined) g.customElements.define('mindfusion-layercontroller', LayerController);
          if (g.customElements.get('mindfusion-zoomcontroller') == undefined) g.customElements.define('mindfusion-zoomcontroller', ZoomController);
          if (g.customElements.get('mindfusion-mapview') == undefined) g.customElements.define('mindfusion-mapview', MapView);
        }

        common.UIControl.isRegistering = false;
      }
    }]);

    return WebComponents;
  }();

  exports.Bubble = Bubble;
  exports.CanvasLayer = CanvasLayer;
  exports.Circle = Circle;
  exports.CircleMarker = CircleMarker;
  exports.Decoration = Decoration;
  exports.DecorationEventArgs = DecorationEventArgs;
  exports.DecorationLayer = DecorationLayer;
  exports.Drawing = Drawing;
  exports.Hint = Hint;
  exports.LatLong = LatLong;
  exports.LatLongRect = LatLongRect;
  exports.MapEventArgs = MapEventArgs;
  exports.MapLayer = MapLayer;
  exports.MapView = MapView;
  exports.Marker = Marker;
  exports.Poly = Poly;
  exports.UIControl = UIControl;
  exports.WebComponents = WebComponents;
  exports.ZoomPivot = ZoomPivot;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
