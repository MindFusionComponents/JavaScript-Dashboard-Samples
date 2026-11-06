(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/common'), require('@mindfusion/common-ui'), require('@mindfusion/controls')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/common', '@mindfusion/common-ui', '@mindfusion/controls'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.DataViews = {}), global.MindFusion.Common, global.MindFusion.Common.UI, global.MindFusion.Controls));
}(this, (function (exports, common, commonUi, controls) { 'use strict';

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

  var defineProperty = _defineProperty;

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

  var _typeof$2 = _typeof_1;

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
  * @namespace MindFusion.DataViews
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
  * @class A base class for data types.
  */
  var DataType = /*#__PURE__*/function () {
    function DataType() {
      classCallCheck(this, DataType);
    }

    createClass(DataType, null, [{
      key: "sortFunction",
      value:
      /**
      * Return the sort order of specified values.
      * @param {Object} value1 The first value to compare.
      * @param {Object} value2 The second value to compare.
      * @returns {Number} A negative number if value1 < value2, 0 if values are equal, 
      * or a positive number if value1 > value2.
      */
      function sortFunction(value1, value2) {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Creates an editor for specified value.
      * @param {DOMElement} element The parent DOM element where editor should be added.
      * @param {String} displayValue The label to display for value.
      * @param {Object} value The value to edit.
      * @param {Object} view The parent control.
      * @returns {DOMElement} The DOM element used to edit the value.
      */

    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Parses value from specified string.
      * @param {String} text Textual representation of the value.
      * @returns {Object} The parsed value.
      */

    }, {
      key: "parse",
      value: function parse(text) {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Determines if values are equal.
      * @param {Object} value1 The first value to compare.
      * @param {Object} value2 The second value to compare.
      * @returns {Boolean} true if values are equal, or false otherwise.
      */

    }, {
      key: "equals",
      value: function equals(value1, value2) {
        throw new Error("Cannot invoke abstract method.");
      }
    }]);

    return DataType;
  }();

  /** 
  * @namespace MindFusion.DataViews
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
   * Specifies a row action.
   * @enum {Number}
   */
  var RowAction = {
    /**
     * Indicates that a row is being selected.
     */
    Select: 0,

    /**
     * Indicates that a row is being created.
     */
    Create: 1,

    /**
     * Indicates that a row is being updated.
     */
    Update: 2,

    /**
     * Indicates that a row is being deleted.
     */
    Delete: 3,

    /**
     * Indicates that a row command is being executed.
     */
    Command: 4,

    /**
     * Indicates that a row is being rendered.
     */
    Render: 5,

    /**
     * Indicates that the data of the row is being loaded.
     */
    Load: 6,

    /**
    	* Indicates that a row is being expanded.
    	*/
    Expand: 7,

    /**
    	* Indicates that a row is being collapsed.
    	*/
    Collapse: 8
  };

  function _createSuper$k(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$k(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$k() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display string data.
  * @augments DataType
  */

  var StringType = /*#__PURE__*/function (_DataType) {
    inherits(StringType, _DataType);

    var _super = _createSuper$k(StringType);

    function StringType() {
      classCallCheck(this, StringType);

      return _super.apply(this, arguments);
    }

    createClass(StringType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = "";
        if (typeof value2 === "undefined" || value2 == null) value2 = "";
        return value1.toString().localeCompare(value2);
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var editor = document.createElement("input");
        editor.type = "text";
        editor.className = "mfdv-string-editor";
        var model = view.effectiveModel;

        if (model != null) {
          var meta = model.cellMetaData(parseInt(element.dataset.row), parseInt(element.dataset.column));
          if (meta.has("customType")) editor.type = meta.get("customType");

          if (meta.has("customAttributes")) {
            var atts = meta.get("customAttributes");

            for (var i in atts) {
              editor.setAttribute(i, atts[i]);
            }
          }
        }

        editor.value = value || "";
        editor.dataset.isEditing = false;
        var type = view.effectiveModel.cellDataType(parseInt(element.dataset.row), parseInt(element.dataset.column));
        editor.addEventListener("change", function (e) {
          if (editor.dataset.isEditing == false) return; //editor.dataset.isEditing = false;

          var newValue = type.parse(editor.value);
          StringType.updateValueFromInput(newValue, element, view);
        });
        editor.addEventListener("input", function (e) {
          editor.dataset.isEditing = true;
        });
        editor.addEventListener("focusin", function (e) {
          try {
            editor.setSelectionRange(0, editor.value.length);
          } catch (err) {}
        });
        editor.addEventListener("focusout", function (e) {
          if (editor.dataset.isEditing == false) return;
          editor.dataset.isEditing = false;
          var newValue = type.parse(editor.value);
          StringType.updateValueFromInput(newValue, element, view);
        });
        editor.addEventListener("click", function (e) {
          editor.dataset.isEditing = true;
        });
        editor.addEventListener("keydown", function (e) {
          if (e.key.length == 1 && e.ctrlKey == false) {
            var newValue = editor.value.substr(0, editor.selectionStart) + e.key + editor.value.substr(editor.selectionEnd);
            if (typeof type.parse(newValue) == "undefined") e.preventDefault();
          }

          if (editor.dataset.isEditing && !(editor.selectionStart == 0 && (e.keyCode == 37 || e.keyCode == 38) && e.shiftKey == false) && !(editor.selectionStart == editor.value.length && (e.keyCode == 39 || e.keyCode == 40) && e.shiftKey == false) && !(e.keyCode == 33 || e.keyCode == 34 || e.keyCode == 9)) {
            e.stopPropagation();
          }

          if (e.keyCode == 9) e.target.blur();
        });
        editor.addEventListener("paste", function (e) {
          var newValue = editor.value.substr(0, editor.selectionStart) + e.clipboardData.getData("Text") + editor.value.substr(editor.selectionEnd);
          if (typeof type.parse(newValue) == "undefined") e.preventDefault();
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "updateValueFromInput",
      value: function updateValueFromInput(newValue, element, view, row, column) {
        var model = view.effectiveModel;
        var r = element ? parseInt(element.dataset.row) : row;
        var c = element ? parseInt(element.dataset.column) : column;
        var dataType = model.cellDataType(r, c);

        if (r === model.rowCount) {
          var rowData = Object.assign({}, model.getRowData(r));
          rowData[model.columnName(c)] = newValue;
          view.addRow(rowData);
          return;
        }

        if (!dataType.equals(model.value(r, c), newValue)) {
          var rowData = Object.assign({}, model.getRowData(r));
          var oldValues = new Map([[model.columnName(c), rowData[model.columnName(c)]]]);
          var newValues = new Map([[model.columnName(c), newValue]]);

          if (view.onRowValidateAction(r, RowAction.Update, null, oldValues, newValues)) {
            model.setValue(r, c, newValues.get(model.columnName(c)));
            if (element) view.renderer.updateCell(r, c, element);
            view.onRowAction(r, RowAction.Update, null, oldValues, newValues);
          }
        }
      }
    }, {
      key: "updateCell",
      value: function updateCell(view, element, r, c, displayValue) {
        var valueText = controls.DomUtils.getTextNode(element);
        if (!valueText) valueText = document.createTextNode("");
        valueText.nodeValue = displayValue;
        var content = view.onCustomDrawCell(r, c, valueText);
        element.firstChild.innerHTML = "";
        element.firstChild.appendChild(content);
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return text;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (typeof value === "undefined") return "";
        return value;
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        if (typeof value1 === "undefined") value1 = "";
        if (typeof value2 === "undefined") value2 = "";
        return value1 === value2;
      }
    }, {
      key: "textAlign",
      get: function get() {
        return "left";
      }
    }]);

    return StringType;
  }(DataType);

  function ownKeys$2(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

  function _objectSpread$2(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys$2(Object(source), true).forEach(function (key) { defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys$2(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

  function _createSuper$j(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$j(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$j() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display dates.
  * @augments DataType
  */

  var DateType = /*#__PURE__*/function (_DataType) {
    inherits(DateType, _DataType);

    var _super = _createSuper$j(DateType);

    function DateType() {
      classCallCheck(this, DateType);

      return _super.apply(this, arguments);
    }

    createClass(DateType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
        return value1.valueOf() - value2.valueOf();
      }
    }, {
      key: "customEditor",
      get: function get() {
        return new commonUi.DateTimePicker();
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var meta = view.effectiveModel.columnMetaData(parseInt(element.dataset.column)) || new Map();

        if (!meta.has("customEditor")) {
          return DateType.createDefaultEditor(element, displayValue, value, view);
        } else {
          var editor = DateType.customEditor;
          DateType.createCustomEditor(editor, meta.get("customEditor"), element, displayValue, value, view);
          return editor;
        }
      }
    }, {
      key: "createDefaultEditor",
      value: function createDefaultEditor(element, displayValue, value, view) {
        var editor = document.createElement("input");
        editor.type = "date";
        editor.className = "mfdv-string-editor";
        editor.valueAsDate = value || null;
        editor.addEventListener("focusout", function (e) {
          var newValue = editor.valueAsDate;
          StringType.updateValueFromInput(newValue, element, view);
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "createCustomEditor",
      value: function createCustomEditor(editor, options, element, displayValue, value, view) {
        editor.cssClass = "mfdv-string-editor";
        editor.theme = view.theme;
        editor.autoComplete = false;
        editor.buttonStyle = 2;
        editor.createWrapper = false;
        editor.copySettings(options);
        if (options.locale) editor.calendar.locale = options.locale;
        editor._value = value || null;
        if (value != undefined && isNaN(value)) editor._state = 0;
        editor.valueChanged.addEventListener(function (sender, args) {
          var newValue = editor.value;
          StringType.updateValueFromInput(newValue, element, view);
        });
        element.appendChild(editor.draw());
        editor.shadowParent = view.shadowParent;
        editor.attach();
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return Date.parse(text);
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (value == null) return "";
        if (isNaN(value)) return "invalid";
        meta = meta || new Map();

        if (meta.has("customEditor")) {
          var options = meta.get("customEditor");
          if (options.locale) return common.DateUtils.formatDate(value, options.locale.dateSettings.dateFormats.shortDate, options.locale.dateSettings);
        }

        var format = _objectSpread$2(_objectSpread$2({}, {
          locales: "en-US",
          options: {}
        }), meta.has("format") ? meta.get("format") : {});

        return new Intl.DateTimeFormat(format.locales, format.options).format(value);
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
        return value1.valueOf() === value2.valueOf();
      }
    }]);

    return DateType;
  }(DataType);

  function _createSuper$i(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$i(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$i() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display date-time values.
  * @augments DataType
  */

  var DateTimeType = /*#__PURE__*/function (_DateType) {
    inherits(DateTimeType, _DateType);

    var _super = _createSuper$i(DateTimeType);

    function DateTimeType() {
      classCallCheck(this, DateTimeType);

      return _super.apply(this, arguments);
    }

    createClass(DateTimeType, null, [{
      key: "customEditor",
      get: function get() {
        var editor = new commonUi.DateTimePicker();
        editor.mode = 2;
        return editor;
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var meta = view.effectiveModel.columnMetaData(parseInt(element.dataset.column)) || new Map();

        if (!meta.has("customEditor")) {
          return DateTimeType.createDefaultEditor(element, displayValue, value, view);
        } else {
          var editor = DateTimeType.customEditor;
          DateType.createCustomEditor(editor, meta.get("customEditor"), element, displayValue, value, view);
          return editor;
        }
      }
    }, {
      key: "createDefaultEditor",
      value: function createDefaultEditor(element, displayValue, value, view) {
        var editor = document.createElement("input");
        editor.type = "datetime-local";
        editor.className = "mfdv-string-editor";

        try {
          editor.valueAsDate = value || null;
        } catch (err) {
          editor.value = displayValue;
        }

        editor.addEventListener("focusout", function (e) {
          var newValue = new Date(editor.valueAsNumber);
          StringType.updateValueFromInput(newValue, element, view);
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (value == null) return "";
        if (isNaN(value)) return "invalid";
        meta = meta || new Map();

        if (meta.has("customEditor")) {
          var options = meta.get("customEditor");
          if (options.locale) return common.DateUtils.formatDate(value, options.locale.dateSettings.dateFormats.shortDateTime, options.locale.dateSettings);
        }

        return new Intl.DateTimeFormat(meta.get("locales"), {
          dateStyle: "short",
          timeStyle: "short"
        }).format(value);
      }
    }]);

    return DateTimeType;
  }(DateType);

  function _createSuper$h(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$h(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$h() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display boolean data.
  * @augments StringType
  */

  var BooleanType = /*#__PURE__*/function (_StringType) {
    inherits(BooleanType, _StringType);

    var _super = _createSuper$h(BooleanType);

    function BooleanType() {
      classCallCheck(this, BooleanType);

      return _super.apply(this, arguments);
    }

    createClass(BooleanType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
        return value1 - value2;
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var editor = document.createElement("input");
        editor.type = "checkbox";
        editor.className = "mfdv-boolean-editor";
        editor.checked = value ? "checked" : "";
        editor.addEventListener("change", function (e) {
          var newValue = editor.checked;
          StringType.updateValueFromInput(newValue, element, view);
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "updateCell",
      value: function updateCell(view, element, r, c, displayValue) {
        var checkbox = element.firstChild.firstChild;
        var value = view.model.value(r, c).value;
        if (value) checkbox.setAttribute("checked", "checked");else checkbox.removeAttribute("checked");
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return !/^(false|0)$/i.test(text) && !!text;
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        if (typeof value1 === "undefined") value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined") value2 = Number.NEGATIVE_INFINITY;
        return value1 === value2;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.tabIndex = "-1";
        checkbox.className = "mfdv-boolean-editor-readonly";
        if (value) checkbox.setAttribute("checked", "checked");else checkbox.removeAttribute("checked");
        return checkbox.outerHTML;
      }
    }]);

    return BooleanType;
  }(StringType);

  function _createSuper$g(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$g(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$g() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid cells that display expandable objects.
  * @augments DataType
  */

  var ObjectType = /*#__PURE__*/function (_DataType) {
    inherits(ObjectType, _DataType);

    var _super = _createSuper$g(ObjectType);

    function ObjectType() {
      classCallCheck(this, ObjectType);

      return _super.apply(this, arguments);
    }

    createClass(ObjectType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
        return value1 - value2;
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var r = parseInt(element.dataset.row);
        var c = parseInt(element.dataset.column);
        var editor = document.createElement("button");
        editor.innerText = "...";
        editor.className = "mfdv-editor-expander";
        editor.addEventListener("click", function (e) {
          view.onCellAction(r, c, value, displayValue);
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return text;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (value === undefined) return "";
        return value;
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        if (typeof value1 === "undefined") value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined") value2 = Number.NEGATIVE_INFINITY;
        return value1 === value2;
      }
    }]);

    return ObjectType;
  }(DataType);

  function ownKeys$1(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

  function _objectSpread$1(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys$1(Object(source), true).forEach(function (key) { defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys$1(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

  function _createSuper$f(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$f(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$f() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display integer data.
  * @augments DataType
  */

  var IntegerType = /*#__PURE__*/function (_DataType) {
    inherits(IntegerType, _DataType);

    var _super = _createSuper$f(IntegerType);

    function IntegerType() {
      classCallCheck(this, IntegerType);

      return _super.apply(this, arguments);
    }

    createClass(IntegerType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        if (typeof value1 === "undefined" || value1 == null) value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined" || value2 == null) value2 = Number.NEGATIVE_INFINITY;
        return value1 - value2;
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        return StringType.createEditor(element, displayValue, value, view);
      }
    }, {
      key: "parse",
      value: function parse(text) {
        if (/^\s*[+-]?[\d\s]*$/.test(text) == false) return undefined;
        text = text.replace(/\s/g, "");
        if (/^[+-]$/.test(text) == true) return 0;
        var asInteger = parseInt(text);
        if (isNaN(asInteger)) return undefined;
        return asInteger;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (typeof value === "undefined") return "";
        meta = meta || new Map();

        var format = _objectSpread$1(_objectSpread$1({}, {
          locales: "en-US",
          options: {
            style: "decimal",
            useGrouping: false
          }
        }), meta.has("format") ? meta.get("format") : {});

        return new Intl.NumberFormat(format.locales, format.options).format(value);
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        if (typeof value1 === "undefined") value1 = Number.NEGATIVE_INFINITY;
        if (typeof value2 === "undefined") value2 = Number.NEGATIVE_INFINITY;
        return value1 === value2;
      }
    }, {
      key: "textAlign",
      get: function get() {
        return "right";
      }
    }]);

    return IntegerType;
  }(DataType);

  function _createForOfIteratorHelper$3(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray$3(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

  function _unsupportedIterableToArray$3(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray$3(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray$3(o, minLen); }

  function _arrayLikeToArray$3(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

  function _createSuper$e(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$e(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$e() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display lookup or value lists.
  * @augments DataType
  */

  var LookupType = /*#__PURE__*/function (_DataType) {
    inherits(LookupType, _DataType);

    var _super = _createSuper$e(LookupType);

    function LookupType() {
      classCallCheck(this, LookupType);

      return _super.apply(this, arguments);
    }

    createClass(LookupType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        var ctx = DataType.metaDataContext;

        if (typeof ctx !== "undefined" && ctx.keyValues instanceof Map) {
          value1 = ctx.keyValues.get(value1);
          value2 = ctx.keyValues.get(value2);
        }

        if (typeof value1 === "undefined" || value1 == null) value1 = "";
        if (typeof value2 === "undefined" || value2 == null) value2 = "";
        return value1.toString().localeCompare(value2);
      }
    }, {
      key: "customEditor",
      get: function get() {
        return new commonUi.CheckListPicker();
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var meta = view.effectiveModel.columnMetaData(parseInt(element.dataset.column)) || new Map();

        if (!meta.has("customEditor")) {
          return LookupType.createDefaultEditor(element, displayValue, value, view);
        } else {
          var editor = LookupType.customEditor;
          LookupType.createCustomEditor(editor, meta.get("customEditor"), element, displayValue, value, view);
          return editor;
        }
      }
    }, {
      key: "createDefaultEditor",
      value: function createDefaultEditor(element, displayValue, value, view) {
        var editor = document.createElement("select");
        editor.className = "mfdv-lookup-editor";
        var model = view.effectiveModel;

        if (model != null) {
          var meta = model.cellMetaData(parseInt(element.dataset.row), parseInt(element.dataset.column));
          if (typeof meta === "undefined") throw new Error("Meta data must be provided for the Lookup data type.");
          var values = [];
          if (meta.get("keyValues") instanceof Map) values = meta.get("keyValues").values();else if (meta.get("values") instanceof Array) values = meta.get("values");else throw new Error("Meta data must either have a 'keyValues' property of type Map or a 'values' property of type Array.");

          var _iterator = _createForOfIteratorHelper$3(values),
              _step;

          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _value = _step.value;
              var option = document.createElement("option");
              option.value = _value;
              option.innerText = _value;
              editor.appendChild(option);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }

        editor.value = displayValue;
        editor.addEventListener("change", function (e) {
          var model = view.effectiveModel;

          if (model != null) {
            if (meta.get("keyValues") instanceof Map) {
              var _iterator2 = _createForOfIteratorHelper$3(meta.get("keyValues").keys()),
                  _step2;

              try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                  var key = _step2.value;

                  if (meta.get("keyValues").get(key) === editor.value) {
                    StringType.updateValueFromInput(key, element, view);
                    break;
                  }
                }
              } catch (err) {
                _iterator2.e(err);
              } finally {
                _iterator2.f();
              }
            } else if (meta.get("values") instanceof Array) {
              StringType.updateValueFromInput(editor.value, element, view);
            }
          }
        });
        element.appendChild(editor);
        return editor;
      }
    }, {
      key: "createCustomEditor",
      value: function createCustomEditor(editor, options, element, displayValue, value, view) {
        var model = view.effectiveModel;

        if (model != null) {
          var meta = model.cellMetaData(parseInt(element.dataset.row), parseInt(element.dataset.column));
          editor.cssClass = "mfdv-string-editor";
          editor.theme = view.theme;
          editor.buttonStyle = 2;
          editor.createWrapper = false;
          editor.copySettings(options);
          editor.values = meta.get("keyValues") || new Map(meta.get("values").map(function (x) {
            return [x.toString(), x.toString()];
          }));
          editor.value = value;
          editor.valueChanged.addEventListener(function (sender, args) {
            var model = view.effectiveModel;

            if (model != null) {
              if (editor.multiple) StringType.updateValueFromInput(editor.value, element, view);else StringType.updateValueFromInput(_typeof$2(editor.value) != undefined && editor.value != null ? editor.value[0] : editor.value, element, view);
            }
          });
          element.appendChild(editor.draw());
          editor.shadowParent = view.shadowParent;
          editor.attach();
        }
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        meta = meta || new Map();

        if (meta.get("keyValues")) {
          if (meta.has("customEditor")) {
            var options = meta.get("customEditor");
            return commonUi.CheckListPicker.getStringValue(options.mode, value, meta.get("keyValues"));
          }

          return meta.get("keyValues").get(value);
        }

        return value == null || value == undefined ? "" : value;
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        var ctx = DataType.metaDataContext;

        if (typeof ctx !== "undefined" && ctx.keyValues instanceof Map) {
          value1 = ctx.keyValues.get(value1);
          value2 = ctx.keyValues.get(value2);
        }

        if (typeof value1 === "undefined") value1 = "";
        if (typeof value2 === "undefined") value2 = "";
        return value1 === value2;
      }
    }]);

    return LookupType;
  }(DataType);

  function _createSuper$d(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$d(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$d() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display real number data.
  * @augments IntegerType
  */

  var RealNumberType = /*#__PURE__*/function (_IntegerType) {
    inherits(RealNumberType, _IntegerType);

    var _super = _createSuper$d(RealNumberType);

    function RealNumberType() {
      classCallCheck(this, RealNumberType);

      return _super.apply(this, arguments);
    }

    createClass(RealNumberType, null, [{
      key: "parse",
      value: function parse(text) {
        if (/^\s*[+-]?[\d\s]*[\.,]?[\d\s]*$/.test(text) == false) return undefined;
        text = text.replace(/\s/g, "");
        text = text.replace(/,/g, ".");
        if (/^([+-\.])\.?$/.test(text) == true) return 0;
        var asReal = parseFloat(text);
        if (isNaN(asReal)) return undefined;
        return asReal;
      }
    }]);

    return RealNumberType;
  }(IntegerType);

  function _createSuper$c(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$c(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$c() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display data of different types.
  * @augments DataType
  */

  var DynamicType = /*#__PURE__*/function (_DataType) {
    inherits(DynamicType, _DataType);

    var _super = _createSuper$c(DynamicType);

    function DynamicType() {
      classCallCheck(this, DynamicType);

      return _super.apply(this, arguments);
    }

    createClass(DynamicType, null, [{
      key: "sortFunction",
      value: function sortFunction(valueObj1, valueObj2) {
        var value1 = valueObj1.value;
        var value2 = valueObj2.value;
        if (typeof value1 === "undefined" || value1 == null) value1 = "";
        if (typeof value2 === "undefined" || value2 == null) value2 = "";
        value1 = value1.toString();
        value2 = value2.toString();
        var ax = [],
            bx = [];
        value1.replace(/(\d+)|(\D+)/g, function (_, $1, $2) {
          ax.push([$1 || Infinity, $2 || ""]);
        });
        value2.replace(/(\d+)|(\D+)/g, function (_, $1, $2) {
          bx.push([$1 || Infinity, $2 || ""]);
        });

        while (ax.length && bx.length) {
          var an = ax.shift();
          var bn = bx.shift();
          var nn = an[0] - bn[0] || an[1].localeCompare(bn[1]);
          if (nn) return nn;
        }

        return ax.length - bx.length;
      }
    }, {
      key: "resolveValueType",
      value: function resolveValueType(value, meta) {
        if (meta.has("dataType")) return meta.get("dataType");

        if (value instanceof Array) {
          if (meta.has("keyValues") || meta.has("values")) return LookupType;
        }

        if (value instanceof Date) return DateType;
        if (Number.isInteger(value)) return IntegerType;
        if (typeof value === 'number' && !Number.isNaN(value)) return RealNumberType;
        if (typeof value === "boolean") return BooleanType;
        if (typeof value === "string") return StringType;
        return ObjectType;
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var editor = document.createElement("select");
        editor.className = "mfdv-lookup-editor";
        var model = view.effectiveModel;

        if (model != null) {
          var meta = value.meta;
          var dataType = DynamicType.resolveDataTypeCallback(value);
          if (!dataType) dataType = DynamicType.resolveValueType(value.value, meta);

          if (dataType) {
            var customEditor = meta.get("customEditor");

            if (customEditor && dataType.createCustomEditor) {
              var editor = dataType.customEditor;
              dataType.createCustomEditor(editor, customEditor, element, displayValue, value.value, view);
              return editor;
            } else if (dataType.createDefaultEditor) return dataType.createDefaultEditor(element, displayValue, value.value, view);else return dataType.createEditor(element, displayValue, value.value, view);
          }

          return StringType.createEditor(element, displayValue, value.value, view);
        }
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return text;
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        var dataType = DynamicType.resolveValueType(value, meta);
        return dataType.format(value, meta);
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        var dataType = DynamicType.resolveValueType(value1, value1.meta);
        return dataType.equals(value1.value, value2);
      }
    }, {
      key: "textAlign",
      get: function get() {
        return "";
      }
    }, {
      key: "resolveDataTypeCallback",
      value: function resolveDataTypeCallback() {
        return null;
      }
    }, {
      key: "getCellValueCallback",
      value: function getCellValueCallback() {
        return null;
      }
    }, {
      key: "resolveCellMetaDataCallback",
      value: function resolveCellMetaDataCallback() {
        return null;
      }
    }, {
      key: "formatCellValueCallback",
      value: function formatCellValueCallback(text) {
        return null;
      }
    }]);

    return DynamicType;
  }(DataType);

  /**
  * @class Represents a grid model, that uses an array of objects as a backing store.
  */

  var ArrayModel = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the ArrayModel class.
     * @constructor
     * @param {Array} values The array to use as a backing store.
     * @param {Array} columns The list of display columns.
     * @param {String} [keyField] The name of the unique key field. 
     */
    function ArrayModel(values, columns, keyField) {
      classCallCheck(this, ArrayModel);

      this._values = values;
      this._columns = columns;
      this._keyField = keyField;
      this._autoKey = common.IdGenerator.generate("__NEWROW");
    }
    /**
    * Gets the maximum value in the unique key column.
    * @returns {Object} The maximum value.
    */


    createClass(ArrayModel, [{
      key: "getMaxKey",
      value: function getMaxKey() {
        var _this = this;

        if (this._keyField == undefined || this._values.length == 0) return null;
        var keyType = this.columnType(this._columns.findIndex(function (c) {
          return c.name == _this._keyField;
        }));

        var values = this._values.map(function (row) {
          return row[this._keyField];
        }.bind(this));

        var sorted = values.sort(keyType.sortFunction);
        var key = sorted[sorted.length - 1];
        return key;
      }
      /**
      * Gets the key of the specified row.
      * @returns {Object} The key.
      */

    }, {
      key: "getRowKey",
      value: function getRowKey(row) {
        if (row < this.rowCount) {
          var key = this._values[row][this._keyField];
          if (key != undefined) return key;
          return row;
        }

        return this._autoKey;
      }
      /**
      * Gets the row with the specified key.
      * @returns {Number} The row index.
      */

    }, {
      key: "getKeyRow",
      value: function getKeyRow(key) {
        var _this2 = this;

        if (key == this._autoKey) return this.rowCount;
        if (this._keyField == undefined) return key;

        var row = this._values.findIndex(function (v) {
          return v[_this2._keyField] === key;
        });

        return row;
      }
      /**
      * Gets the type of the specified column.
      * @param {Number} column The column index.
      * @returns {DataType} The type.
      */

    }, {
      key: "columnType",
      value: function columnType(column) {
        return this._columns[column].dataType;
      }
      /**
      * Gets the name of the specified column.
      * @param {Number} column The column index.
      * @returns {String} The name of the field displayed in this column.
      */

    }, {
      key: "columnName",
      value: function columnName(column) {
        return this._columns[column].name;
      }
      /**
      * Gets the display text of the specified column.
      * @param {Number} column The column index.
      * @returns {String} The display text.
      */

    }, {
      key: "columnCaption",
      value: function columnCaption(column) {
        return this._columns[column].caption;
      }
      /**
      * Gets a value, indicating whether the cells in the specified column can be edited.
      * @param {Number} column The column index.
      * @returns {Boolean} True if the cells in this column can be edited, otherwise false.
      */

    }, {
      key: "columnEditable",
      value: function columnEditable(column) {
        return this._columns[column].editable;
      }
      /**
      * Gets a value, indicating whether the specified column can be sorted.
      * @param {Number} column The column index.
      * @returns {Boolean} True if the specified column can be sorted, otherwise false.
      */

    }, {
      key: "columnSortable",
      value: function columnSortable(column) {
        return this._columns[column].sortable;
      }
      /**
      * Gets a value, indicating whether the specified column is currently displayed.
      * @param {Number} column The column index.
      * @returns {Boolean} True if the specified column should not be displayed, otherwise false.
      */

    }, {
      key: "columnHidden",
      value: function columnHidden(column) {
        return this._columns[column].hidden;
      }
      /**
      * Gets the column meta data object.
      * @param {Number} column The column index.
      * @returns {Map} A Map instance containing the column meta data.
      */

    }, {
      key: "columnMetaData",
      value: function columnMetaData(column) {
        return this._columns[column].metaData;
      }
      /**
      * Gets the cell meta data object.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {Map} A Map instance containing the cell meta data.
      */

    }, {
      key: "cellMetaData",
      value: function cellMetaData(row, column) {
        if (this.columnType(column) == DynamicType) {
          if (row < this.rowCount) {
            var valueObj = this.value(row, column);
            var userMetaData = DynamicType.resolveCellMetaDataCallback(valueObj, row, column);
            if (userMetaData) return userMetaData;
            return valueObj.meta;
          }
        }

        return this._columns[column].metaData;
      }
      /**
      * Gets the cell data type.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {DataType} The data type of the cell.
      */

    }, {
      key: "cellDataType",
      value: function cellDataType(row, column) {
        if (this.columnType(column) == DynamicType) {
          if (row < this.rowCount) {
            var valueObj = this.value(row, column);
            var userDataType = DynamicType.resolveDataTypeCallback(valueObj, row, column);
            if (userDataType) return userDataType;
            return DynamicType.resolveValueType(valueObj.value, valueObj.meta);
          }
        }

        return this.columnType(column);
      }
      /**
      * Sets a value at the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @param {Object} value The value.
      */

    }, {
      key: "setValue",
      value: function setValue(row, column, value) {
        if (row < this.rowCount) {
          var columnName = this._columns[column].name;
          this._values[row][columnName] = value;
        } else throw new Error("Row index exceeds the number of array elements.");
      }
      /**
      * Gets the value at the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {Object} The value.
      */

    }, {
      key: "value",
      value: function value(row, column) {
        var columnName = this._columns[column].name;

        if (row < this.rowCount) {
          var value = this._values[row][columnName];

          if (this.columnType(column) == DynamicType) {
            var userValue = DynamicType.getCellValueCallback(value, row, column);
            if (userValue) return {
              value: userValue,
              meta: new Map()
            };
            return {
              value: value,
              meta: new Map()
            };
          }

          if (typeof this._values[row][columnName] !== "undefined") {
            if (this.columnType(column) === DateType || this.columnType(column) === DateTimeType) {
              if (isNaN(value)) return new Date(Date.parse(value));
            }

            return value;
          }
        }

        return undefined;
      }
      /**
      * Gets the display value of the cell in the the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {String} The display value.
      */

    }, {
      key: "displayValue",
      value: function displayValue(row, column) {
        var value = this.value(row, column);
        var meta = this.columnMetaData(column);

        if (this.columnType(column) == DynamicType) {
          var userFormat = DynamicType.formatCellValueCallback(value, row, column);
          if (userFormat) return userFormat;
          var userDataType = DynamicType.resolveDataTypeCallback(value, row, column);
          if (userDataType) return userDataType.format(value.value, meta);
          return DynamicType.format(value.value, meta);
        }

        var dataType = this.columnType(column);
        if (dataType.format) return dataType.format(value, meta);
        return "";
      }
      /**
      * Gets the values at the specified row index.
      * @param {Number} row The row index.
      * @returns {Object} An object containing the values at the specified row index.
      */

    }, {
      key: "getRowData",
      value: function getRowData(row) {
        if (row > -1 && row < this.rowCount) {
          return this._values[row];
        } else {
          var data = {};

          for (var c = 0; c < this._columns.length; c++) {
            data[this._columns[c].name] = undefined;
          }

          return data;
        }
      }
      /**
      * Adds a row to the backing array.
      * @param {Object} [rowData] The values to add.
      * @param {Number} [index] The index at which to insert the data. 
      * If not specified, the data will be appended to the end of the backing array.
      */

    }, {
      key: "addRow",
      value: function addRow(rowData, index) {
        if (rowData === undefined) rowData = this.getRowData(-1);
        if (index === undefined) index = this.rowCount;

        this._values.splice(index, 0, rowData);

        return index;
      }
      /**
      * Removes the row at the specified index from the backing array.
      * @param {Number} row The row index.
      */

    }, {
      key: "deleteRow",
      value: function deleteRow(row) {
        if (row > -1 && row < this.rowCount) this._values.splice(row, 1);
      }
      /**
      * Gets the number of array items.
      * @type {Number} 
      * @summary The row count.
      */

    }, {
      key: "rowCount",
      get: function get() {
        return this._values.length;
      }
      /**
      * Gets the number of display columns.
      * @type {Number} 
      * @summary The column count.
      */

    }, {
      key: "columnCount",
      get: function get() {
        return this._columns.length;
      }
    }]);

    return ArrayModel;
  }();

  /** 
  * @namespace MindFusion.DataViews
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
  * @class A base class for grid row commands.
  */
  var Command = /*#__PURE__*/function () {
    function Command() {
      classCallCheck(this, Command);
    }

    createClass(Command, null, [{
      key: "createControl",
      value:
      /**
      * Override this method in a derived class to customize the command controller.
      * @param {Object} [sender] Optional.
      * @param {Object} [args] Optional.
      * @returns {HTMLElement} The controller.
      */
      function createControl(sender, args) {
        var control = document.createElement("input");
        control.type = "button";
        control.value = this.name;
        control.className = "mfdv-command-control";
        return control;
      }
      /**
      * Gets the command string identifier.
      * @type {String} 
      * @summary Override this property in a derived class to set the command string identifier.
      */

    }, {
      key: "commandName",
      get: function get() {
        return "";
      }
      /**
      * Gets the event, that will trigger the command action.
      * @type {String} 
      * @summary Override this property in a derived class to change the trigger event for the command action.
      */

    }, {
      key: "eventName",
      get: function get() {
        return "click";
      }
      /**
      * Attaches the handler to the controller.
      * @private
      */

    }, {
      key: "attach",
      value: function attach(command, control, view, row) {
        control.addEventListener(command.eventName, function (e) {
          e.stopPropagation();
          view.onRowCommand(command.commandName, control, row);
        });
      }
    }]);

    return Command;
  }();

  function _createSuper$b(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$b(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$b() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Specifies data for row action validation events.
  * @augments CancelEventArgs
  */

  var RowModifyingEventArgs = /*#__PURE__*/function (_CancelEventArgs) {
    inherits(RowModifyingEventArgs, _CancelEventArgs);

    var _super = _createSuper$b(RowModifyingEventArgs);

    /**
    * Initializes a new instance of the RowModifyingEventArgs class.
    * @constructor
    * @param {Number} row The index of the row that is being modified.
    * @param {RowAction} action The row action.
    * @param {Object} rowData The row data.
    * @param {Map} oldValues The dictionary of the original field name/value pairs.
    * @param {Map} newValues The dictionary of the new field name/value pairs.
    */
    function RowModifyingEventArgs(row, action, rowData, oldValues, newValues) {
      var _this;

      classCallCheck(this, RowModifyingEventArgs);

      _this = _super.call(this);
      _this._row = row;
      _this._action = action;
      _this._rowData = rowData;
      _this._oldValues = oldValues || new Map();
      _this._newValues = newValues || new Map();
      return _this;
    }
    /**
    * Gets the row that is being modified.
    * @type {Number} 
    * @summary The index of the row that is being modified.
    */


    createClass(RowModifyingEventArgs, [{
      key: "row",
      get: function get() {
        return this._row;
      }
      /**
      * Gets the row data.
      * @type {Object} 
      * @summary An object containing the row data.
      */

    }, {
      key: "rowData",
      get: function get() {
        return this._rowData;
      }
      /**
      * Gets the row action.
      * @type {RowAction} 
      * @summary One of the RowAction enumeration values.
      */

    }, {
      key: "action",
      get: function get() {
        return this._action;
      }
      /**
      * Gets the dictionary of the original field name/value pairs.
      * @type {Map} 
      * @summary The dictionary of the original field name/value pairs.
      */

    }, {
      key: "oldValues",
      get: function get() {
        return this._oldValues;
      }
      /**
      * Gets the dictionary of the new field name/value pairs.
      * @type {Map} 
      * @summary The dictionary of the new field name/value pairs.
      */

    }, {
      key: "newValues",
      get: function get() {
        return this._newValues;
      }
    }]);

    return RowModifyingEventArgs;
  }(controls.CancelEventArgs);
  /**
  * @class Specifies data for row action notification events.
  * @augments EventArgs
  */

  var RowModifiedEventArgs = /*#__PURE__*/function (_EventArgs) {
    inherits(RowModifiedEventArgs, _EventArgs);

    var _super2 = _createSuper$b(RowModifiedEventArgs);

    /**
    * Initializes a new instance of the RowModifiedEventArgs class.
    * @constructor
    * @param {Number} row The index of the row that was modified.
    * @param {RowAction} action The row action.
    * @param {Object} rowData The row data.
    * @param {Map} oldValues The dictionary of the original field name/value pairs.
    * @param {Map} newValues The dictionary of the new field name/value pairs.
    */
    function RowModifiedEventArgs(row, action, rowData, oldValues, newValues) {
      var _this2;

      classCallCheck(this, RowModifiedEventArgs);

      _this2 = _super2.call(this);
      _this2._row = row;
      _this2._action = action;
      _this2._rowData = rowData;
      _this2._oldValues = oldValues || new Map();
      _this2._newValues = newValues || new Map();
      return _this2;
    }
    /**
    * Gets the row that was modified.
    * @type {Number} 
    * @summary The index of the row that was modified.
    */


    createClass(RowModifiedEventArgs, [{
      key: "row",
      get: function get() {
        return this._row;
      }
      /**
      * Gets the row data.
      * @type {Object} 
      * @summary An object containing the row data.
      */

    }, {
      key: "rowData",
      get: function get() {
        return this._rowData;
      }
      /**
      * Gets the row action.
      * @type {RowAction} 
      * @summary One of the RowAction enumeration values.
      */

    }, {
      key: "action",
      get: function get() {
        return this._action;
      }
      /**
      * Gets the dictionary of the original field name/value pairs.
      * @type {Map} 
      * @summary The dictionary of the original field name/value pairs.
      */

    }, {
      key: "oldValues",
      get: function get() {
        return this._oldValues;
      }
      /**
      * Gets the dictionary of the new field name/value pairs.
      * @type {Map} 
      * @summary The dictionary of the new field name/value pairs.
      */

    }, {
      key: "newValues",
      get: function get() {
        return this._newValues;
      }
    }]);

    return RowModifiedEventArgs;
  }(controls.EventArgs);
  /**
  * @class Specifies data for the rowCommand event.
  * @augments RowModifyingEventArgs
  */

  var CommandEventArgs = /*#__PURE__*/function (_RowModifyingEventArg) {
    inherits(CommandEventArgs, _RowModifyingEventArg);

    var _super3 = _createSuper$b(CommandEventArgs);

    /**
    * Initializes a new instance of the RowModifiedEventArgs class.
    * @constructor
    * @param {String} commandName The string identifier of the executed command.
    * @param {HTMLElement} control The controller that triggered the command.
    * @param {Number} row The index of the row, for which the command is executed.
    * @param {Object} rowData The row data.
    */
    function CommandEventArgs(commandName, control, row, rowData) {
      var _this3;

      classCallCheck(this, CommandEventArgs);

      _this3 = _super3.call(this, row, RowAction.Command, rowData);
      _this3._commandName = commandName;
      _this3._control = control;
      return _this3;
    }
    /**
    * Gets the string identifier of the executed command.
    * @type {String} 
    * @summary The command name.
    */


    createClass(CommandEventArgs, [{
      key: "commandName",
      get: function get() {
        return this._commandName;
      }
      /**
      * Gets the controller that triggered the command.
      * @type {HTMLElement} 
      * @summary The HTML control.
      */

    }, {
      key: "control",
      get: function get() {
        return this._control;
      }
    }]);

    return CommandEventArgs;
  }(RowModifyingEventArgs);
  /**
  * @class Provides data for the cell related validation events.
  * @augments CancelEventArgs
  */

  var CellValidateEventArgs = /*#__PURE__*/function (_CancelEventArgs2) {
    inherits(CellValidateEventArgs, _CancelEventArgs2);

    var _super4 = _createSuper$b(CellValidateEventArgs);

    /**
    * Initializes a new instance of the CellValidateEventArgs class.
    * @constructor
    * @param {Number} row The row index of the cell.
    * @param {Number} column The column index of the cell.
    */
    function CellValidateEventArgs(row, column, value, displayValue) {
      var _this4;

      classCallCheck(this, CellValidateEventArgs);

      _this4 = _super4.call(this);
      _this4._row = row;
      _this4._column = column;
      _this4._value = value;
      _this4._displayValue = displayValue;
      return _this4;
    }
    /**
    * Gets the row of the cell, associated with the event.
    * @type {Number} 
    * @summary The row index.
    */


    createClass(CellValidateEventArgs, [{
      key: "row",
      get: function get() {
        return this._row;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @type {Number} 
      * @summary The column index.
      */

    }, {
      key: "column",
      get: function get() {
        return this._column;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @type {Number} 
      * @summary The column index.
      */

    }, {
      key: "value",
      get: function get() {
        return this._value;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @returns {Number} The column index.
      */

    }, {
      key: "displayValuelu",
      get: function get() {
        return this._displayValue;
      }
    }]);

    return CellValidateEventArgs;
  }(controls.CancelEventArgs);
  /**
  * @class Provides data for the cell related notification events.
  * @augments EventArgs
  */

  var CellEventArgs = /*#__PURE__*/function (_EventArgs2) {
    inherits(CellEventArgs, _EventArgs2);

    var _super5 = _createSuper$b(CellEventArgs);

    /**
    * Initializes a new instance of the CellEventArgs class.
    * @constructor
    * @param {Number} row The row index of the cell.
    * @param {Number} column The column index of the cell.
    */
    function CellEventArgs(row, column, value, displayValue) {
      var _this5;

      classCallCheck(this, CellEventArgs);

      _this5 = _super5.call(this);
      _this5._row = row;
      _this5._column = column;
      _this5._value = value;
      _this5._displayValue = displayValue;
      return _this5;
    }
    /**
    * Gets the row of the cell, associated with the event.
    * @type {Number} 
    * @summary The row index.
    */


    createClass(CellEventArgs, [{
      key: "row",
      get: function get() {
        return this._row;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @type {Number} 
      * @summary The column index.
      */

    }, {
      key: "column",
      get: function get() {
        return this._column;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @returns {Number} The column index.
      */

    }, {
      key: "value",
      get: function get() {
        return this._value;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @returns {Number} The column index.
      */

    }, {
      key: "displayValuelu",
      get: function get() {
        return this._displayValue;
      }
    }]);

    return CellEventArgs;
  }(controls.EventArgs);
  /**
  * @class Provides data for custom draw events.
  * @augments CellEventArgs
  */

  var CellCustomDrawEventArgs = /*#__PURE__*/function (_CellEventArgs) {
    inherits(CellCustomDrawEventArgs, _CellEventArgs);

    var _super6 = _createSuper$b(CellCustomDrawEventArgs);

    /**
    * Initializes a new instance of the CellCustomDrawEventArgs class.
    * @constructor
    * @param {Number} row The row index of the cell.
    * @param {Number} column The column index of the cell.
    * @param {Node} defaultContent The default content displayed in the cell.
    */
    function CellCustomDrawEventArgs(row, column, defaultContent) {
      var _this6;

      classCallCheck(this, CellCustomDrawEventArgs);

      _this6 = _super6.call(this, row, column);
      _this6._defaultContent = defaultContent;
      return _this6;
    }
    /**
    * Gets the default content, displayed in the cell.
    * @type {Node} 
    * @summary The default content.
    */


    createClass(CellCustomDrawEventArgs, [{
      key: "defaultContent",
      get: function get() {
        return this._defaultContent;
      }
      /**
      * Gets or sets the new content to be displayed in the cell.
      * @type {Node} 
      * @summary The new content.
      */

    }, {
      key: "content",
      get: function get() {
        return this._content;
      },
      set: function set(value) {
        this._content = value;
      }
    }]);

    return CellCustomDrawEventArgs;
  }(CellEventArgs);
  /**
  * @class Provides data for events raised by dynamic columns.
  * @augments EventArgs
  */

  var CellResolveEventArgs = /*#__PURE__*/function (_EventArgs3) {
    inherits(CellResolveEventArgs, _EventArgs3);

    var _super7 = _createSuper$b(CellResolveEventArgs);

    /**
    * Initializes a new instance of the CellResolveEventArgs class.
    * @constructor
    * @param {Number} row The row index of the cell.
    * @param {Number} column The column index of the cell.
    * @param {Object} value The cell value.
    * @param {Object} result The data, passed back from the event.
    */
    function CellResolveEventArgs(row, column, value, result) {
      var _this7;

      classCallCheck(this, CellResolveEventArgs);

      _this7 = _super7.call(this);
      _this7._row = row;
      _this7._column = column;
      _this7._value = value;
      _this7._result = result;
      return _this7;
    }
    /**
    * Gets the row of the cell, associated with the event.
    * @type {Number} 
    * @summary The row index.
    */


    createClass(CellResolveEventArgs, [{
      key: "row",
      get: function get() {
        return this._row;
      }
      /**
      * Gets the column of the cell, associated with the event.
      * @type {Number} 
      * @summary The column index.
      */

    }, {
      key: "column",
      get: function get() {
        return this._column;
      }
      /**
      * Gets the value of the cell, associated with the event.
      * @returns {Object} The cell value.
      */

    }, {
      key: "value",
      get: function get() {
        return this._value;
      }
      /**
      * Gets or sets the data, passed from the event.
      * @returns {Object} The result.
      */

    }, {
      key: "result",
      get: function get() {
        return this._result;
      },
      set: function set(value) {
        this._result = value;
      }
    }]);

    return CellResolveEventArgs;
  }(controls.EventArgs);
  /**
  * @class Provides data for events raised by the PropertyGrid control.
  * @augments CancelEventArgs
  */

  var PropertyEventArgs = /*#__PURE__*/function (_CancelEventArgs3) {
    inherits(PropertyEventArgs, _CancelEventArgs3);

    var _super8 = _createSuper$b(PropertyEventArgs);

    /**
    * Initializes a new instance of the PropertyEventArgs class.
    * @constructor
    * @param {RowAction} action The action associated with the event.
    * @param {String} propertyName The name of the property.
    * @param {Object} propertyValue The value of the property.
    * @param {Object} oldValue The value of the property.
    * @param {Number} index The index of the object, associated with the event.
    * @param {Map} meta The metaData of the property.
    */
    function PropertyEventArgs(action, propertyName, index, propertyValue, oldValue, newValue, meta) {
      var _this8;

      classCallCheck(this, PropertyEventArgs);

      _this8 = _super8.call(this);
      _this8._action = action;
      _this8._propertyName = propertyName;
      _this8._index = index;
      _this8._propertyValue = propertyValue;
      _this8._oldValue = oldValue;
      _this8._newValue = newValue;
      _this8._meta = meta;
      return _this8;
    }
    /**
    * Gets the action associated with the event.
    * @type {RowAction} 
    * @summary One of the RowAction enumeration values.
    */


    createClass(PropertyEventArgs, [{
      key: "action",
      get: function get() {
        return this._action;
      }
      /**
      * Gets the name of the property.
      * @type {String} 
      * @summary The property name.
      */

    }, {
      key: "propertyName",
      get: function get() {
        return this._propertyName;
      }
      /**
      * Gets the index of the object associated with the event.
      * @type {Number} 
      * @summary The index.
      */

    }, {
      key: "index",
      get: function get() {
        return this._index;
      }
      /**
      * Gets the value of the property.
      * @type {Object} 
      * @summary The property value.
      */

    }, {
      key: "propertyValue",
      get: function get() {
        return this._propertyValue;
      }
      /**
      * Gets the old value of the property.
      * @type {Object} 
      * @summary The old property value.
      */

    }, {
      key: "oldValue",
      get: function get() {
        return this._oldValue;
      }
      /**
      * Gets or sets the new value of the property.
      * @type {Object} 
      * @summary The new property value.
      */

    }, {
      key: "newValue",
      get: function get() {
        return this._newValue;
      },
      set: function set(value) {
        this._newValue = value;
      }
      /**
      * Gets the metaData of the property.
      * @type {Map} 
      * @summary The metaData dictionary.
      */

    }, {
      key: "meta",
      get: function get() {
        return this._meta;
      }
    }]);

    return PropertyEventArgs;
  }(controls.CancelEventArgs);

  /**
  * @class Provides functionality for command columns.
  */

  var CommandType = /*#__PURE__*/function () {
    function CommandType() {
      classCallCheck(this, CommandType);
    }

    createClass(CommandType, null, [{
      key: "createContent",
      value: function createContent(element, view) {
        var row = parseInt(element.dataset.row);
        if (row == view.effectiveModel.rowCount) return;
        var meta = view.effectiveModel.columnMetaData(parseInt(element.dataset.column));
        var commands = meta.get("commands") || [];

        for (var i = 0; i < commands.length; i++) {
          var command = commands[i];
          var control = command.createControl(view, new RowModifiedEventArgs(row, RowAction.Render, view.effectiveModel.getRowData(row)));
          control.dataset.command = command.commandName;
          Command.attach(command, control, view, row);
          element.appendChild(control);
        }
      }
    }]);

    return CommandType;
  }();

  var getPrototypeOf = getPrototypeOf$1;

  function _superPropBase(object, property) {
    while (!Object.prototype.hasOwnProperty.call(object, property)) {
      object = getPrototypeOf(object);
      if (object === null) break;
    }

    return object;
  }

  var superPropBase$1 = _superPropBase;

  var superPropBase = superPropBase$1;

  function _get(target, property, receiver) {
    if (typeof Reflect !== "undefined" && Reflect.get) {
      get = _get = Reflect.get;
    } else {
      get = _get = function _get(target, property, receiver) {
        var base = superPropBase(target, property);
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

  function _createSuper$a(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$a(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$a() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display currency data.
  * @augments RealNumberType
  */

  var CurrencyType = /*#__PURE__*/function (_RealNumberType) {
    inherits(CurrencyType, _RealNumberType);

    var _super = _createSuper$a(CurrencyType);

    function CurrencyType() {
      classCallCheck(this, CurrencyType);

      return _super.apply(this, arguments);
    }

    createClass(CurrencyType, null, [{
      key: "parse",
      value: function parse(text) {
        var asReal = _get$1(_getPrototypeOf$1(CurrencyType), "parse", this).call(this, text);

        if (typeof asReal === "undefined") return undefined;
        var decimalFormatter = new Intl.NumberFormat("en-US", {
          style: "decimal",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: false
        });
        var rounded = decimalFormatter.format(asReal);
        if (isNaN(rounded)) return undefined;
        return parseFloat(rounded);
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (typeof value === "undefined") return "";
        meta = meta || new Map();
        var format = meta.has("format") ? meta.get("format") : {
          locales: "en-US",
          options: {
            currencyDisplay: "symbol",
            useGrouping: true
          }
        };
        format.options = format.options || {};
        format.options.style = "currency";
        format.options.currency = format.options.currency || "USD";
        return new Intl.NumberFormat(format.locales, format.options).format(value);
      }
    }]);

    return CurrencyType;
  }(RealNumberType);

  function _createSuper$9(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$9(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$9() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Handles row deletion, triggered by a command grid column.
  */

  var DeleteCommand = /*#__PURE__*/function (_Command) {
    inherits(DeleteCommand, _Command);

    var _super = _createSuper$9(DeleteCommand);

    function DeleteCommand() {
      classCallCheck(this, DeleteCommand);

      return _super.apply(this, arguments);
    }

    createClass(DeleteCommand, null, [{
      key: "commandName",
      get: function get() {
        return "Delete";
      }
    }, {
      key: "execute",
      value: function execute(sender, args) {
        sender.removeRowRange(args.row, 1);
      }
    }]);

    return DeleteCommand;
  }(Command);

  /** 
  * @namespace MindFusion.DataViews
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
  * @class A base class for grid renderers.
  */
  var DomRenderer = /*#__PURE__*/function () {
    function DomRenderer() {
      classCallCheck(this, DomRenderer);
    }

    createClass(DomRenderer, [{
      key: "grid",
      get:
      /**
      * Gets or sets the grid control this renderer is attached to.
      * @type {Grid} 
      * @summary The grid control.
      */
      function get() {
        return this._grid;
      },
      set: function set(value) {
        this._grid = value;
      }
      /**
      * Gets the array of DOM elements of the visible rows.
      * @type {HTMLCollection} 
      * @summary Implement this property in a derived class to provide access to the array of DOM elements of the visible rows.
      */

    }, {
      key: "visibleRows",
      get: function get() {} // eslint-disable-line getter-return

      /**
      * Gets the array of DOM elements of the visible cells.
      * @type {HTMLCollection} 
      * @ summary Implement this property in a derived class to provide access to the array of DOM elements of the visible cells.
      */

    }, {
      key: "visibleCells",
      get: function get() {} // eslint-disable-line getter-return

      /**
      * Implement this method in a derived class to handle the initial rendering of the grid control.
      */

    }, {
      key: "renderGrid",
      value: function renderGrid() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle re-rendering of the grid control.
      */

    }, {
      key: "invalidate",
      value: function invalidate() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle re-rendering of a row range.
      * @param {Number} index The start index of the range.
      * @param {Number} count The length of the range.
      */

    }, {
      key: "refreshRows",
      value: function refreshRows(index, count) {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle updates of grid cells after inplace-editing.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      */

    }, {
      key: "updateCell",
      value: function updateCell(row, column) {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle row creation.
      */

    }, {
      key: "onRowCreated",
      value: function onRowCreated() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle row deletion.
      */

    }, {
      key: "onRowDeleted",
      value: function onRowDeleted() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle scrolling.
      */

    }, {
      key: "onScroll",
      value: function onScroll() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle selection.
      */

    }, {
      key: "onSelect",
      value: function onSelect() {
        throw new Error("Cannot invoke abstract method.");
      }
      /**
      * Implement this method in a derived class to handle sorting.
      */

    }, {
      key: "onSort",
      value: function onSort() {
        throw new Error("Cannot invoke abstract method.");
      }
    }]);

    return DomRenderer;
  }();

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

  function _createSuper$8(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$8(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$8() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class A base class for UI controls.
  */

  var UIControl = /*#__PURE__*/function (_Control) {
    inherits(UIControl, _Control);

    var _super = _createSuper$8(UIControl);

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
        return "MindFusion.DataViews";
      }
    }, {
      key: "pk",
      get: function get() {
        return "(jspack)";
      }
    }]);

    return UIControl;
  }(common.UIControl);

  var ProxyModel = /*#__PURE__*/function () {
    function ProxyModel(sourceModel) {
      classCallCheck(this, ProxyModel);

      this.sourceModel = sourceModel;
      this._filter = null;
      this._sortedColumn = -1;
      this._sortAscending = true;
      this._groupColumn = -1;
      this.indexMap = null;
    }

    createClass(ProxyModel, [{
      key: "getMaxKey",
      value: function getMaxKey() {
        return this.sourceModel.getMaxKey();
      }
    }, {
      key: "getKeyRow",
      value: function getKeyRow(key) {
        this.ensureIndexMap();

        if (this.indexMap != null) {
          var index = this.sourceModel.getKeyRow(key);
          if (index == this.indexMap.length) return index;else return this.indexMap.indexOf(index);
        } else return this.sourceModel.getKeyRow(key); ///var row = this.sourceModel.getKeyRow(key);
        //return this.indexMap.indexOf(row);

      }
    }, {
      key: "getRowKey",
      value: function getRowKey(index) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (index == this.indexMap.length) return this.sourceModel.getRowKey(this.sourceModel.rowCount);else return this.sourceModel.getRowKey(this.indexMap[index]);
        } else return this.sourceModel.getRowKey(index);
      }
    }, {
      key: "columnType",
      value: function columnType(column) {
        return this.sourceModel.columnType(column);
      }
    }, {
      key: "columnName",
      value: function columnName(column) {
        return this.sourceModel.columnName(column);
      }
    }, {
      key: "columnCaption",
      value: function columnCaption(column) {
        return this.sourceModel.columnCaption(column);
      }
    }, {
      key: "columnEditable",
      value: function columnEditable(column) {
        return this.sourceModel.columnEditable(column);
      }
    }, {
      key: "columnSortable",
      value: function columnSortable(column) {
        return this.sourceModel.columnSortable(column);
      }
    }, {
      key: "columnHidden",
      value: function columnHidden(column) {
        return this.sourceModel.columnHidden(column);
      }
    }, {
      key: "columnMetaData",
      value: function columnMetaData(column) {
        return this.sourceModel.columnMetaData(column);
      }
    }, {
      key: "cellMetaData",
      value: function cellMetaData(row, column) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (row == this.indexMap.length) return this.sourceModel.cellMetaData(this.sourceModel.rowCount, column);else return this.sourceModel.cellMetaData(this.indexMap[row], column);
        } else return this.sourceModel.cellMetaData(row, column);
      }
    }, {
      key: "cellDataType",
      value: function cellDataType(row, column) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (row == this.indexMap.length) return this.sourceModel.cellDataType(this.sourceModel.rowCount, column);else return this.sourceModel.cellDataType(this.indexMap[row], column);
        } else return this.sourceModel.cellDataType(row, column);
      }
    }, {
      key: "setValue",
      value: function setValue(row, column, value) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (row == this.indexMap.length) this.sourceModel.setValue(this.sourceModel.rowCount, column, value);else this.sourceModel.setValue(this.indexMap[row], column, value);
        } else this.sourceModel.setValue(row, column, value);
      }
    }, {
      key: "value",
      value: function value(row, column) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (row == this.indexMap.length) return this.sourceModel.value(this.sourceModel.rowCount, column);else return this.sourceModel.value(this.indexMap[row], column);
        } else return this.sourceModel.value(row, column);
      }
    }, {
      key: "displayValue",
      value: function displayValue(row, column) {
        this.ensureIndexMap();
        if (this.indexMap != null) {
          if (row == this.indexMap.length) return this.sourceModel.displayValue(this.sourceModel.rowCount, column);else {
            if (this.isGroupRow(row)) {
              var value = this.indexMap[row].value;
              return value != undefined ? value : "";
            }

            return this.sourceModel.displayValue(this.indexMap[row], column);
          }
        } else return this.sourceModel.displayValue(row, column);
      }
    }, {
      key: "getRowData",
      value: function getRowData(row) {
        this.ensureIndexMap();
        if (this.indexMap != null) return this.sourceModel.getRowData(this.indexMap[row]);else return this.sourceModel.getRowData(row);
      }
    }, {
      key: "addRow",
      value: function addRow(rowData, index) {
        // TODO - rows can only be appended in proxy, todo insert row
        index = undefined;
        var row = this.sourceModel.addRow(rowData, index);
        this.invalidate();
        this.ensureIndexMap(); //this.indexMap.push(row);

        return this.indexMap.indexOf(row);
      }
    }, {
      key: "deleteRow",
      value: function deleteRow(row) {
        this.ensureIndexMap();
        if (this.indexMap != null) this.sourceModel.deleteRow(this.indexMap[row]);else this.sourceModel.deleteRow(row);
        this.invalidate();
      }
    }, {
      key: "rowCount",
      get: function get() {
        this.ensureIndexMap();
        if (this.indexMap != null) return this.indexMap.length;else return this.sourceModel.rowCount;
      }
    }, {
      key: "columnCount",
      get: function get() {
        return this.sourceModel.columnCount;
      }
    }, {
      key: "invalidate",
      value: function invalidate() {
        this.indexMap = null;
      }
    }, {
      key: "ensureIndexMap",
      value: function ensureIndexMap() {
        var _this = this;

        if (this.indexMap == null) {
          if (this._sortedColumn > -1 || this._groupColumn > -1 || this._filter != null) {
            this.indexMap = [];

            if (this._filter) {
              for (var i = 0; i < this.sourceModel.rowCount; i++) {
                if (this._filter(i, this.sourceModel)) this.indexMap.push(i);
              }
            } else {
              for (var i = 0; i < this.sourceModel.rowCount; i++) {
                this.indexMap[i] = i;
              }
            }

            if (this._sortedColumn > -1) {
              var col = this._sortedColumn;
              DataType.metaDataContext = this.sourceModel.columnMetaData(col);
              this.indexMap.sort(function (i1, i2) {
                var v1 = _this.sourceModel.value(i1, col);

                var v2 = _this.sourceModel.value(i2, col);

                if (_this._groupColumn > 1) {
                  var g1 = _this.sourceModel.value(i1, _this._groupColumn);

                  var g2 = _this.sourceModel.value(i2, _this._groupColumn);

                  if (_this._sortAscending) {
                    var gs = _this.sourceModel.columnType(_this._groupColumn).sortFunction(g1, g2);

                    var vs = _this.sourceModel.columnType(col).sortFunction(v1, v2);

                    return gs || vs;
                  } else {
                    var gs = -_this.sourceModel.columnType(_this._groupColumn).sortFunction(g1, g2);
                    var vs = -_this.sourceModel.columnType(col).sortFunction(v1, v2);
                    return gs || vs;
                  }
                }

                if (_this._sortAscending) return _this.sourceModel.columnType(col).sortFunction(v1, v2);else return -_this.sourceModel.columnType(col).sortFunction(v1, v2);
              });
            }

            if (this._groupColumn > -1) {
              var gv = Number.NEGATIVE_INFINITY;

              for (var i = 0; i < this.indexMap.length; i++) {
                var v1 = this.sourceModel.value(this.indexMap[i], this._groupColumn);
                if (v1 != gv) this.indexMap.splice(i, 0, {
                  groupRow: true,
                  value: v1
                });
                gv = v1;
              }
            }
          }
        }
      }
    }, {
      key: "filter",
      get: function get() {
        return this._filter;
      },
      set: function set(value) {
        if (this._filter != value) {
          this._filter = value;
          this.invalidate();
        }
      }
    }, {
      key: "sortedColumn",
      get: function get() {
        return this._sortedColumn;
      },
      set: function set(value) {
        if (this._sortedColumn != value) {
          this._sortedColumn = value;
          this.invalidate();
        }
      }
    }, {
      key: "sortAscending",
      get: function get() {
        return this._sortAscending;
      },
      set: function set(value) {
        if (this._sortAscending != value) {
          this._sortAscending = value;
          this.invalidate();
        }
      }
    }, {
      key: "groupColumn",
      get: function get() {
        return this._groupColumn;
      },
      set: function set(value) {
        if (this._groupColumn != value) {
          this._groupColumn = value;
          this.invalidate();
        }
      }
    }, {
      key: "isGroupRow",
      value: function isGroupRow(row) {
        this.ensureIndexMap();

        if (this.indexMap != null) {
          if (row == this.indexMap.length) return false;
          return this.indexMap[row].groupRow || false;
        }

        return false;
      }
    }]);

    return ProxyModel;
  }();

  function _createSuper$7(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$7(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$7() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid columns that display image data.
  * @augments DataType
  */

  var ImageType = /*#__PURE__*/function (_DataType) {
    inherits(ImageType, _DataType);

    var _super = _createSuper$7(ImageType);

    function ImageType() {
      classCallCheck(this, ImageType);

      return _super.apply(this, arguments);
    }

    createClass(ImageType, null, [{
      key: "sortFunction",
      value: function sortFunction(value1, value2) {
        return StringType.sortFunction(value1, value2);
      }
    }, {
      key: "createEditor",
      value: function createEditor(element, displayValue, value, view) {
        var meta = view.effectiveModel.columnMetaData(parseInt(element.dataset.column)) || new Map();

        if (!meta.has("customEditor")) {
          return ImageType.createDefaultEditor(element, displayValue, value, view);
        } else {
          var editor = new commonUi.ImagePicker();
          ImageType.createCustomEditor(editor, meta.get("customEditor"), element, displayValue, value, view);
          return editor;
        }
      }
    }, {
      key: "createDefaultEditor",
      value: function createDefaultEditor(element, displayValue, value, view) {
        var editor = document.createElement("input");
        editor.type = "file";
        editor.accept = "image/*";
        editor.className = "mfdv-string-editor";
        editor.addEventListener("change", function (e) {
          if (e.target.files && e.target.files[0]) {
            var reader = new FileReader();

            reader.onload = function (args) {
              StringType.updateValueFromInput(this.result, args[0], args[1]);
            }.bind(reader, [element, view]);

            reader.readAsDataURL(e.target.files[0]);
          } else StringType.updateValueFromInput(null, element, view);
        });
        element.appendChild(editor);
        return editor;
      } // static updateValueFromInput(newValue, element, view) {
      // 	var model = view.effectiveModel;
      // 	var r = parseInt(element.dataset.row);
      // 	var c = parseInt(element.dataset.column);
      // 	if (!ImageType.equals(model.value(r, c), newValue)) {
      // 		var rowData = model.getRowData(r);
      // 		rowData[model.columnName(c)] = newValue;
      // 		if (view.onRowValidateAction(r, RowAction.Update, rowData)) {
      // 			model.setValue(r, c, newValue);
      // 			element.firstChild.innerHTML = model.displayValue(r, c);
      // 			view.onRowAction(r, RowAction.Update);
      // 		}
      // 	}
      // }

    }, {
      key: "updateCell",
      value: function updateCell(view, element, r, c, displayValue) {
        element.firstChild.innerHTML = displayValue;
      }
    }, {
      key: "createCustomEditor",
      value: function createCustomEditor(editor, options, element, displayValue, value, view) {
        editor.cssClass = "mfdv-string-editor";
        editor.theme = view.theme;
        editor.buttonStyle = 2;
        editor.createWrapper = false;
        editor.copySettings(options);
        editor.value = value || null;
        editor.valueChanged.addEventListener(function (sender, args) {
          StringType.updateValueFromInput(editor.value, element, view);
        });
        element.appendChild(editor.draw());
        editor.shadowParent = view.shadowParent;
        editor.attach();
      }
    }, {
      key: "parse",
      value: function parse(text) {
        return text;
      }
    }, {
      key: "equals",
      value: function equals(value1, value2) {
        return StringType.equals(value1, value2);
      }
    }, {
      key: "format",
      value: function format(value, meta) {
        if (value == null) return "";
        if (!value) return "";
        var image = document.createElement("div");
        image.style.backgroundImage = "url(" + value + ")";
        image.className = "mfdv-inline-image";
        return image.outerHTML;
      }
    }, {
      key: "textAlign",
      get: function get() {
        return "";
      }
    }]);

    return ImageType;
  }(DataType);

  function _createForOfIteratorHelper$2(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray$2(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

  function _unsupportedIterableToArray$2(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray$2(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray$2(o, minLen); }

  function _arrayLikeToArray$2(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

  function _createSuper$6(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$6(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$6() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

  /**
  * @class Contains render methods for a grid control.
  */

  var GridRenderer = /*#__PURE__*/function (_DomRenderer) {
    inherits(GridRenderer, _DomRenderer);

    var _super = _createSuper$6(GridRenderer);

    function GridRenderer() {
      classCallCheck(this, GridRenderer);

      return _super.apply(this, arguments);
    }

    createClass(GridRenderer, [{
      key: "visibleRows",
      get:
      /**
      * Returns the array of DOM elements of the visible rows.
      * @type {Array} 
      * @summary An array of row DOM elements.
      * @private
      */
      function get() {
        return this.grid.dataTable.children;
      }
      /**
      * Returns the array of DOM elements of the visible cells.
      * @type {Array} 
      * @summary A two-dimensional array of cell DOM elements.
      * @private
      */

    }, {
      key: "visibleCells",
      get: function get() {
        var model = this.grid.effectiveModel;
        var cells = new Array(model.columnCount);

        for (var i = 0; i < model.columnCount; i++) {
          cells[i] = [].slice.call(this.grid.dataTable.querySelectorAll(".mfdv-grid-cell[data-column='" + i + "']"));
        }

        return cells;
      }
      /**
      * DomRenderer.invalidate override.
      */

    }, {
      key: "invalidate",
      value: function invalidate() {
        var _this = this;

        if (!this.repaintId) this.repaintId = setTimeout(function () {
          _this.renderGrid();
        }, 20);
      }
      /**
      * DomRenderer.renderGrid override.
      */

    }, {
      key: "renderGrid",
      value: function renderGrid() {
        this.draw();
        this.drawRows();

        if (this.repaintId) {
          clearTimeout(this.repaintId);
          this.repaintId = null;
        }

        this.grid.onAfterRender(); //	this.updateSelection();

        this.grid.isRepainting = false;
      }
    }, {
      key: "draw",
      value: function draw() {
        this.grid.onBeforeRender();
        var wrapper = this.grid.wrapper;
        if (!wrapper) return;
        wrapper.innerHTML = "";
        var header = this.drawHeader();
        var content = this.drawContent();
        wrapper.appendChild(content); // attach header after content to ensure correct z-index when applying transforms

        wrapper.appendChild(header);
      }
    }, {
      key: "drawHeader",
      value: function drawHeader() {
        var thead = document.createElement("div");
        thead.className = "mfdv-grid-header";
        var theadtr = document.createElement("div");
        var tableCorner = document.createElement("div");
        tableCorner.className = "mfdv-grid-table-corner";
        tableCorner.style.flex = "0 0 " + this.grid._rowHeaderWidth + "px";
        theadtr.appendChild(tableCorner);
        var model = this.grid.effectiveModel;

        if (model) {
          for (var c = 0; c < model.columnCount; c++) {
            var th = document.createElement("div");
            th.dataset.column = c;
            th.style.flex = "1 1 100%";
            if (model.columnHidden(c) || this.skipHeader) th.classList.add("mfc-hidden");
            if (c == this.grid.sortedColumn) th.classList.add("mfdv-sort-indicator-" + (this.grid.sortAscending ? "asc" : "desc"));
            var name = model.columnCaption(c);
            var nameText = document.createTextNode(name);
            var nameDiv = document.createElement("div");
            var content = this.grid.onCustomDrawHeader(-1, c, nameText);
            nameDiv.appendChild(content || nameText);
            th.appendChild(nameDiv);
            theadtr.appendChild(th);
          }
        }

        thead.appendChild(theadtr);
        return thead;
      }
    }, {
      key: "drawContent",
      value: function drawContent() {
        var c = document.createElement("div");
        c.className = "mfdv-grid-data-table";
        c.tabIndex = 0;
        return c;
      }
    }, {
      key: "drawRows",
      value: function drawRows() {
        var model = this.grid.effectiveModel;

        if (model) {
          var index = this.grid.scrollRow;
          var row = this.drawRow(model, index);
          this.grid.dataTable.appendChild(row);
          this.grid.onRowAction(index, RowAction.Render);
          this.rowHeight = controls.DomUtils.getBounds(row).height;
          var rowsHeight = this.rowHeight;

          while (rowsHeight < this.grid.contentClientHeight && index < model.rowCount) {
            this.grid.dataTable.appendChild(this.drawRow(model, ++index));
            this.grid.onRowAction(index, RowAction.Render);
            rowsHeight += this.rowHeight;
          }

          this.rowsHeight = rowsHeight;
        }
      }
    }, {
      key: "drawRow",
      value: function drawRow(model, r) {
        var _this2 = this;

        var isNewRow = r == model.rowCount;

        if (!isNewRow) {
          var isGroupRow = this.grid.isGroupRow(r);

          if (isGroupRow) {
            var tr = document.createElement("div");
            tr.className = "mfdv-grid-group-row";
            tr.dataset.group = model.displayValue(r);
            var trowhead = document.createElement("div");
            trowhead.className = "mfdv-grid-group-row-header";
            trowhead.style.width = this.grid._rowHeaderWidth + "px";
            tr.appendChild(trowhead);
            var title = document.createElement("div");
            title.innerHTML = model.displayValue(r) || "&nbsp;";
            tr.appendChild(title);
            return tr;
          }
        }

        var tr = document.createElement("div");
        controls.DomUtils.setCssClass(tr, "mfc-hidden", isNewRow && !this.grid.allowAppend);
        var selectedRow = isNewRow ? false : this.grid.selection.rows.includes(this.grid.getRowKey(r));
        var trowhead = document.createElement("div");
        trowhead.className = "mfdv-grid-row-header";
        trowhead.dataset.row = r;
        controls.DomUtils.setCssClass(trowhead, "mfdv-new-row", isNewRow);
        if (selectedRow) this.addSelectedFlag(trowhead);
        trowhead.style.width = this.grid._rowHeaderWidth + "px";
        tr.appendChild(trowhead);

        for (var c = 0; c < model.columnCount; c++) {
          var td = document.createElement("div");
          td.className = "mfdv-grid-cell";
          if (model.columnHidden(c)) td.classList.add("mfc-hidden");
          td.dataset.row = r;
          td.dataset.column = c;
          var cellDataType = model.cellDataType(r, c);
          td.style.textAlign = cellDataType.textAlign;
          tr.appendChild(td);
          var valueDiv = document.createElement("div");

          if (!isNewRow) {
            var selectedCell = selectedRow || this.grid.selection.cells.some(function (cell) {
              return cell.row == _this2.grid.getRowKey(r) && cell.column == c;
            });
            if (selectedCell) this.addSelectedFlag(td);
          }

          var value = isNewRow ? "" : model.displayValue(r, c);

          if (cellDataType == CommandType) {
            CommandType.createContent(td, this.grid);
            continue;
          } else if (cellDataType == ImageType || cellDataType == BooleanType) {
            valueDiv.innerHTML = value;
          } else {
            var valueText = document.createTextNode(value);
            var content = this.grid.onCustomDrawCell(r, c, valueText);
            valueDiv.appendChild(content || valueText);
          }

          td.appendChild(valueDiv);
        }

        return tr;
      }
    }, {
      key: "drawFooter",
      value: function drawFooter() {
        var model = this.grid.effectiveModel;

        if (model) {
          var thead = document.createElement("div");
          thead.className = "mfdv-grid-footer";
          var theadtr = document.createElement("div");
          var tableCorner = document.createElement("div");
          tableCorner.className = "mfdv-grid-table-corner";
          tableCorner.style.flex = "0 0 " + this.grid._rowHeaderWidth + "px"; //tableCorner.style.width = this.grid._rowHeaderWidth+"px";

          theadtr.appendChild(tableCorner);

          for (var c = 0; c < model.columnCount; c++) {
            var th = document.createElement("div");
            th.dataset.column = c;
            if (c == this.grid.sortedColumn) th.classList.add("mfdv-sort-indicator-" + (this.grid.sortAscending ? "asc" : "desc"));
            th.style.flex = "1 1 100%";
            var name = model.columnCaption(c);
            document.createTextNode(name);
            var nameDiv = document.createElement("div"); //var content = this.grid.onCustomDrawHeader(-1, c, nameText);
            //nameDiv.appendChild(content || nameText);
            //nameDiv.appendChild(nameText);

            th.appendChild(nameDiv);
            theadtr.appendChild(th);
          }

          thead.appendChild(theadtr);
        }

        return thead;
      }
      /**
      * DomRenderer.refreshRows override.
      */

    }, {
      key: "refreshRows",
      value: function refreshRows(index, count) {
        var model = this.grid.effectiveModel;

        if (model) {
          for (var i = index; i <= index + count; i++) {
            if (this.grid.isRowVisible(i)) this.refreshRow(model, i);
          }

          this.grid.isRepainting = false;
        }
      }
    }, {
      key: "refreshRow",
      value: function refreshRow(model, r) {
        var tr = this.visibleRows[r - this.grid.scrollRow];
        controls.DomUtils.setCssClass(tr, "mfc-hidden", r == model.rowCount && !this.grid.allowAppend);

        var cells = toConsumableArray(tr.querySelectorAll(".mfdv-grid-cell"));

        for (var c = 0; c < model.columnCount; c++) {
          var td = cells[c];
          var value = model.displayValue(r, c);

          if (this.grid.focusedCell && this.grid.focusedCell.element == td) {
            td.children[0].innerHTML = "";
          } else {
            td.innerHTML = "";
            td.appendChild(document.createElement("div"));
          }

          var valueDiv = td.children[0];

          if (model.cellDataType(r, c) == CommandType) {
            td.innerHTML = "";
            CommandType.createContent(td, this.grid);
            continue;
          } else if (model.cellDataType(r, c) == ImageType || model.cellDataType(r, c) == BooleanType) {
            valueDiv.innerHTML = value;
          } else {
            var valueText = document.createTextNode(value);
            var content = this.grid.onCustomDrawCell(r, c, valueText);
            valueDiv.appendChild(content || valueText);
          }
        }

        this.grid.onRowAction(r, RowAction.Render);
      }
      /**
      * DomRenderer.updateCell override.
      */

    }, {
      key: "updateCell",
      value: function updateCell(r, c, element) {
        var model = this.grid.effectiveModel;

        if (model) {
          var cellElement = element || this.grid.getCellElement(r, c);
          var dataType = model.cellDataType(r, c);
          if (dataType.updateCell) dataType.updateCell(this.grid, cellElement, r, c, model.displayValue(r, c));else StringType.updateCell(this.grid, cellElement, r, c, model.displayValue(r, c));
        }
      }
    }, {
      key: "addSelectedFlag",
      value: function addSelectedFlag(element) {
        if (element) element.dataset.selected = true;
      }
    }, {
      key: "removeSelectedFlag",
      value: function removeSelectedFlag(element) {
        if (element) delete element.dataset.selected;
      }
    }, {
      key: "clearSelection",
      value: function clearSelection() {
        if (!this.repaintId) {
          var _iterator = _createForOfIteratorHelper$2(this.grid.visibleCells),
              _step;

          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var column = _step.value;

              var _iterator3 = _createForOfIteratorHelper$2(column),
                  _step3;

              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  var cell = _step3.value;
                  this.removeSelectedFlag(cell);
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }

          var _iterator2 = _createForOfIteratorHelper$2(this.grid.dataTable.querySelectorAll(".mfdv-grid-row-header")),
              _step2;

          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var rowHeader = _step2.value;
              this.removeSelectedFlag(rowHeader);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
      }
    }, {
      key: "updateSelection",
      value: function updateSelection() {
        this.clearSelection();
        var cells = this.grid.selection.cells;
        var rows = this.grid.selection.rows;

        if (cells.length) {
          var _iterator4 = _createForOfIteratorHelper$2(cells),
              _step4;

          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var cell = _step4.value;
              var rowIndex = this.grid.getKeyRow(cell.row);
              if (this.grid.isCellVisible(rowIndex, cell.column)) this.addSelectedFlag(this.grid.getCellElement(rowIndex, cell.column));
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
        }

        if (rows.length) {
          var _iterator5 = _createForOfIteratorHelper$2(rows),
              _step5;

          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var row = _step5.value;
              var rowIndex = this.grid.getKeyRow(row);

              if (this.grid.isRowVisible(rowIndex)) {
                this.addSelectedFlag(this.grid.dataTable.querySelector(".mfdv-grid-row-header[data-row=\"".concat(rowIndex, "\"]")));
                var rowCells = this.grid.visibleCells.map(function (c) {
                  return c[rowIndex];
                });

                for (var column in rowCells) {
                  this.addSelectedFlag(this.grid.getCellElement(rowIndex, +column));
                }
              }
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
        }
      }
      /**
      * DomRenderer.onSelect override.
      */

    }, {
      key: "onSelect",
      value: function onSelect() {
        this.updateSelection();
      }
      /**
      * DomRenderer.onScroll override.
      */

    }, {
      key: "onScroll",
      value: function onScroll() {
        this.invalidate();
      }
      /**
      * DomRenderer.onSort override.
      */

    }, {
      key: "onSort",
      value: function onSort() {
        this.invalidate();
      }
      /**
      * DomRenderer.onRowCreated override.
      */

    }, {
      key: "onRowCreated",
      value: function onRowCreated() {
        this.invalidate();
      }
      /**
      * DomRenderer.onRowDeleted override.
      */

    }, {
      key: "onRowDeleted",
      value: function onRowDeleted() {
        this.invalidate();
      }
    }]);

    return GridRenderer;
  }(DomRenderer);

  /** 
  * @namespace MindFusion.DataViews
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
  * @class Represents a selection in a grid control.
  */
  var Selection = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the Selection class.
     * @constructor
        * @param {Grid} grid The associated grid control.
     */
    function Selection(grid) {
      classCallCheck(this, Selection);

      this._grid = grid;
      this._cells = [];
      this._rows = [];
    }
    /**
    * Gets or sets the array of selected cells.
    * @type {Array} 
    * @summary The array of selected cells.
    */


    createClass(Selection, [{
      key: "cells",
      get: function get() {
        return this._cells;
      },
      set: function set(value) {
        this._cells = value;

        if (value) {
          this._rows = [];
          this._columns = [];
        }

        this._grid.renderer.onSelect();
      }
      /**
      * Gets or sets the array of selected rows.
      * @type {Array} 
      * @summary The array of selected rows.
      */

    }, {
      key: "rows",
      get: function get() {
        return this._rows;
      },
      set: function set(value) {
        this._rows = value;

        if (value) {
          this._cells = [];
          this._columns = [];
        }

        this._grid.renderer.onSelect();
      }
    }]);

    return Selection;
  }();

  /** 
  * @namespace MindFusion.DataViews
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
  * @class The interface for grid models.
  */
  var GridModel = /*#__PURE__*/function () {
    function GridModel() {
      classCallCheck(this, GridModel);
    }

    createClass(GridModel, [{
      key: "getRowKey",
      value:
      /**
         * Gets the key of the specified row.
      * @returns {Object} The key.
      */
      function getRowKey(row) {
        return null;
      }
      /**
         * Gets the row with the specified key.
      * @returns {Number} The row index.
      */

    }, {
      key: "getKeyRow",
      value: function getKeyRow(key) {
        return -1;
      }
      /**
         * Gets the type of the specified column.
         * @param {Number} column The column index.
      * @returns {DataType} The type.
      */

    }, {
      key: "columnType",
      value: function columnType(column) {
        return "";
      }
      /**
         * Gets the name of the specified column.
         * @param {Number} column The column index.
      * @returns {String} The name of the field displayed in this column.
      */

    }, {
      key: "columnName",
      value: function columnName(column) {
        return "";
      }
      /**
      * Gets the display text of the specified column.
      * @param {Number} column The column index.
      * @returns {String} The display text.
      */

    }, {
      key: "columnCaption",
      value: function columnCaption(column) {
        return "";
      }
      /**
      * Gets a value, indicating whether the cells in the specified column can be edited.
      * @param {Number} column The column index.
      * @returns {Boolean} True if the cells in this column can be edited, otherwise false.
      */

    }, {
      key: "columnEditable",
      value: function columnEditable(column) {
        return true;
      }
      /**
      * Gets a value, indicating whether the specified column can be sorted.
      * @param {Number} column The column index.
      * @returns {Boolean} True if the specified column can be sorted, otherwise false.
      */

    }, {
      key: "columnSortable",
      value: function columnSortable(column) {
        return true;
      }
      /**
      * Gets the column meta data object.
      * @param {Number} column The column index.
      * @returns {Map} A Map instance containing the column meta data.
      */

    }, {
      key: "columnMetaData",
      value: function columnMetaData(column) {
        return null;
      }
    }, {
      key: "cellDataType",
      value: function cellDataType(row, column) {
        return this.columnType(column);
      }
      /**
      * Sets a value at the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @param {Object} value The value.
      */

    }, {
      key: "setValue",
      value: function setValue(row, column, value) {
        return;
      }
      /**
      * Gets the value at the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {Object} The value.
      */

    }, {
      key: "value",
      value: function value(row, column) {
        return "";
      }
      /**
      * Gets the display value of the cell in the the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {String} The display value.
      */

    }, {
      key: "displayValue",
      value: function displayValue(row, column) {
        return "";
      }
      /**
      * Gets the values at the specified row index.
      * @param {Number} row The row index.
      * @returns {Object} An object containing the values at the specified row index.
      */

    }, {
      key: "getRowData",
      value: function getRowData(row) {
        return {};
      }
      /**
         * Adds a row to the backing store.
      * @param {Object} [rowData] The values to add.
      * @param {Number} [index] The index at which to insert the data. 
      * @returns {Number} index The index of the new row.
      */

    }, {
      key: "addRow",
      value: function addRow(rowData, index) {}
      /**
      * Removes the row at the specified index from the backing store.
      * @param {Number} row The row index.
      */

    }, {
      key: "deleteRow",
      value: function deleteRow(row) {}
      /**
      * Gets the number of rows in the backing store.
      * @type {Number} 
      * @summary The row count.
      */

    }, {
      key: "rowCount",
      get: function get() {
        return 0;
      }
      /**
      * Gets the number of display columns.
      * @type {Number} 
      * @summary The column count.
      */

    }, {
      key: "columnCount",
      get: function get() {
        return 0;
      }
    }]);

    return GridModel;
  }();

  /** 
  * @namespace MindFusion.DataViews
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
  * @class Represents a data cell in a grid control.
  */
  var GridCell = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the GridCell class.
     * @constructor
     * @private
     */
    function GridCell(parent, row, column) {
      classCallCheck(this, GridCell);

      this._parent = parent;
      this._row = row;
      this._column = column;
      this._rowKey = this.parent.getRowKey(row);
    }
    /**
     * @private
     */


    createClass(GridCell, [{
      key: "focus",
      value: function focus() {
        this.parent.bringRowIntoView(this.row);

        if (this.parent.onCellSelecting(this)) {
          var model = this.parent.effectiveModel;
          this.parent.selectCell(this.row, this.column);
          this.parent.disposeActiveEditor();

          if (this.parent.allowEdit && model.columnEditable(this.column)) {
            var displayValue = model.displayValue(this.row, this.column);
            var value = model.value(this.row, this.column);

            if (this.element) {
              if (this.parent.onCellFocusing(this)) {
                this.parent.activeEditor = model.columnType(this.column).createEditor(this.element, displayValue, value, this.parent);
                this.parent.onCellFocused(this);
              }
            }
          }

          this.parent.onCellSelected(this);
        }
      }
      /**
       * @private
       */

    }, {
      key: "invalidateKey",
      value: function invalidateKey(row) {
        if (row != undefined) this._row = row;
        this._rowKey = this.parent.getRowKey(this._row);
      }
      /**
      * Gets the row index of this cell.
      * @type {Number} 
      * @summary The row index.
      */

    }, {
      key: "row",
      get: function get() {
        return this.parent.getKeyRow(this._rowKey);
      }
      /**
      * Gets the column index of this cell.
      * @type {Number} 
      * @summary The column index.
      */

    }, {
      key: "column",
      get: function get() {
        return this._column;
      }
      /**
      * Gets the DOM element of this cell.
      * @type {HTMLDivElement} 
      * @summary The DOM element,
      */

    }, {
      key: "element",
      get: function get() {
        var _this = this;

        var c = this._parent.visibleCells[this.column].find(function (c) {
          return +c.dataset.row == _this.row;
          /* - this.parent.scrollRow; */
        });

        return c; //return this._parent.visibleCells[this.column][this.row - this.parent.scrollRow];
      }
      /**
      * Gets the parent control] of this cell.
      * @type {Grid} 
      * @summary The parent control.
      */

    }, {
      key: "parent",
      get: function get() {
        return this._parent;
      }
    }]);

    return GridCell;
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

  var css_248z$1 = ".mfdv-grid\r\n{\r\n  padding: 0;\r\n  border: 1px solid;\r\n  overflow: hidden;\r\n  position: relative;\r\n  display: block;\r\n  font-family: Arial, Helvetica, sans-serif;\r\n  color: #000;\r\n  background-color: #fff;\r\n  box-sizing: border-box;\r\n}\r\n.mfdv-grid div\r\n{\r\n  box-sizing: border-box;\r\n}\r\n.mfdv-grid-scroll-wrapper\r\n{\r\n  float: right; \r\n  height: 0;\r\n  overflow-y: scroll;\r\n}\r\n.mfdv-grid-scroll-wrapper > div\r\n{\r\n  width: 1px; \r\n}\r\n.mfdv-grid-scroll-corner-top\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  right:0; \r\n}\r\n.mfdv-grid-scroll-corner-bottom\r\n{\r\n  position: absolute;\r\n  right:0; \r\n}\r\n.mfdv-grid-content-wrapper\r\n{\r\n  box-sizing: border-box;\r\n  display: flex;\r\n  flex-direction: column-reverse;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  position: absolute;\r\n  top:0;\r\n  bottom:0;\r\n  left:0;\r\n}\r\n.mfdv-grid-content-inner-wrapper\r\n{\r\n  display: flex;\r\n  flex-direction: column-reverse;\r\n  flex: 1 1 100%;\r\n  position: absolute;\r\n  top:0;\r\n  min-width: 100%;\r\n}\r\n.mfdv-grid-header,\r\n.mfdv-grid-footer\r\n{\r\n  display:flex;\r\n  /*flex: 1 1 100%;*/\r\n  flex-direction: column;\r\n  font-weight:bold;\r\n  transform: translate(0);\r\n}\r\n.mfdv-grid-footer\r\n{\r\n  position: absolute;\r\n  z-index: 1;\r\n}\r\n.mfdv-grid .mfdv-grid-header > div,\r\n.mfdv-grid .mfdv-grid-footer > div\r\n{\r\n  display:flex;\r\n}\r\n.mfdv-grid .mfdv-grid-header div[data-column],\r\n.mfdv-grid .mfdv-grid-footer div[data-column]\r\n{\r\n  position: relative;\r\n  flex: none;\r\n  text-align:center;\r\n  white-space: nowrap;\r\n  padding-right: 15px;\r\n  overflow: hidden;\r\n  min-height: 1em;\r\n  border-bottom: 1px solid;\r\n}\r\n.mfdv-sort-indicator-asc::before\r\n{\r\n    content: \"\\25b2\";\r\n    right: 2px;\r\n    position: absolute;\r\n}\r\n.mfdv-sort-indicator-desc::before\r\n{\r\n    content: \"\\25bc\";\r\n    right: 2px;\r\n    position: absolute;\r\n}\r\n.mfdv-grid-data-table\r\n{\r\n    display:flex;\r\n    flex-direction: column;\r\n    flex: 1 1 100%;\r\n    outline: none;\r\n   /* transform: translate(0);*/\r\n}\r\n.mfdv-grid .mfdv-grid-data-table > div\r\n{\r\n    display:flex;\r\n    box-sizing: border-box;\r\n}\r\n.mfdv-grid .mfdv-grid-group-row\r\n{\r\n    background-color: rgba(0, 0, 0, 0.1);\r\n}\r\n.mfdv-grid-cell\r\n{\r\n  position:relative;\r\n  flex: none;\r\n  overflow: hidden;\r\n  min-height: 1.125em;\r\n  white-space: nowrap;\r\n}\r\n.mfdv-grid-cell > div\r\n{\r\n  overflow: hidden;\r\n  white-space: nowrap;\r\n}\r\n.mfdv-grid-row-header, \r\n.mfdv-grid-table-corner\r\n{\r\n  /*flex: 0 0 17px;*/\r\n  /*width: 17px;*/\r\n  border-bottom: 1px solid;\r\n  border-right: 1px solid;\r\n}\r\n.mfdv-grid .mfdv-grid-header div[data-column],\r\n.mfdv-grid .mfdv-grid-data-table .mfdv-grid-cell\r\n{\r\n  padding: 1px;\r\n  border-right: 1px solid;\r\n}\r\n.mfdv-grid-row-header[data-selected=true], \r\n.mfdv-grid-cell[data-selected=true]\r\n{\r\n  background-color: rgba(0,0,0,0.1);\r\n}\r\n.mfdv-grid-row-header.mfdv-new-row::before\r\n{\r\n  content : '\\01F7B9';\r\n  vertical-align: -50%;\r\n}\r\n.mfdv-grid-row-header.mfdv-new-row::after\r\n{\r\n  content : '(New)';\r\n  position: absolute;\r\n /* vertical-align: -50%;*/\r\n  margin-left: 10px;\r\n}\r\n.mfdv-command-control\r\n{\r\n  margin: 0px 2px;\r\n  cursor: pointer;\r\n}\r\n.mfdv-grid-context-menu\r\n{\r\n  position: fixed;\r\n  background: #fff;\r\n  box-shadow: 4px 4px 4px rgba(0,0,0,0.1);\r\n  padding: 1px;\r\n  border: 1px solid;\r\n  cursor: pointer;\r\n}\r\n.mfdv-grid-context-menu > div\r\n{\r\n  text-align: justify;\r\n  font-size: small;\r\n  padding: 10px;\r\n}\r\n.mfdv-grid-context-menu > div:hover\r\n{\r\n  background-color: rgba(0,0,0,0.1);\r\n}\r\n.mfdv-grid-context-menu > hr\r\n{\r\n  border: 1px solid;\r\n  border-bottom: 0;\r\n}\r\n.mfdv-string-editor\r\n{\r\n  position: absolute !important; \r\n  top: 0px; \r\n  left: 0px; \r\n  width: 100% !important; \r\n  height: 100% !important; \r\n  box-sizing: border-box; \r\n  outline: 1px solid black; \r\n  outline-offset: 1px;\r\n  background-color: #fff;\r\n}\r\n.mfdv-lookup-editor\r\n{\r\n  position: absolute; \r\n  top: 0px; \r\n  left: 0px; \r\n  width: 100%; \r\n  height: 100%; \r\n  box-sizing: border-box; \r\n  outline: 1px solid black;\r\n}\r\n.mfdv-inline-image\r\n{\r\n  width:100%;\r\n  height:100%;\r\n  position: absolute;\r\n  top: 0px; \r\n  left: 0px; \r\n  background-position: 50% 50%;\r\n  background-repeat: no-repeat;\r\n  background-size: contain;\r\n}\r\n.mfdv-boolean-editor\r\n{\r\n  position: absolute !important; \r\n  box-sizing: border-box; \r\n}\r\n.mfdv-boolean-editor-readonly\r\n{\r\n  position: absolute !important; \r\n  box-sizing: border-box; \r\n  pointer-events: none;\r\n}\r\n.mfdv-editor-expander\r\n{\r\n  position: absolute !important; \r\n  box-sizing: border-box; \r\n  right: 0px; \r\n  top: 0px; \r\n  bottom: 0px; \r\n}\r\n.mfdv-attribution2\r\n{\r\n  position: absolute;\r\n  top:0;\r\n  left:0;\r\n  font-size: smaller;\r\n  background-color: #fff;\r\n  color: red;\r\n  cursor: default;\r\n}\r\n.mfc-overlay-disabled\r\n{\r\n    position: absolute;\r\n    z-index:1;\r\n    top:0;\r\n    left:0;\r\n    width:100%;\r\n    height:100%;\r\n    background-color:rgba(0,0,0,0.1)\r\n}\r\n.mfc-readonly \r\n{\r\n    opacity: 0.65; \r\n}";
  styleInject(css_248z$1);

  function _createForOfIteratorHelper$1(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray$1(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

  function _unsupportedIterableToArray$1(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray$1(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray$1(o, minLen); }

  function _arrayLikeToArray$1(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

  function _createSuper$5(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$5(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$5() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Represents a grid view control.
  * @augments UIControl
  */

  var Grid = /*#__PURE__*/function (_UIControl) {
    inherits(Grid, _UIControl);

    var _super = _createSuper$5(Grid);

    /**
     * Initializes a new instance of the Grid class.
     * @constructor
     * @param {HTMLDivElement} [element] The control's associated Dom element.
     * @param {Object} [renderer] Optional.
     */
    function Grid(element, renderer) {
      var _this;

      classCallCheck(this, Grid);

      _this = _super.call(this, element, null, Grid);
      _this._defaultWidth = common.Unit.percentage(100);
      _this._defaultHeight = common.Unit.percentage(100);
      _this._model = null;
      _this._proxyModel = null;
      _this._allowEdit = true;
      _this._allowAppend = true;
      _this._allowDelete = true;
      _this._allowCellSelect = true;
      _this._allowScroll = true;
      _this._filter = null;
      _this._sortedColumn = -1;
      _this._sortAscending = true;
      _this.renderer = renderer || new GridRenderer();
      _this.renderer.grid = assertThisInitialized$1(_this);
      _this._scrollRow = 0;
      _this._columnWidths = null;
      _this._rowHeaderWidth = 17;
      _this._focusedCell = null;
      _this._activeEditor = null;
      _this._tableShouldFocus = false;
      _this.selection = new Selection(assertThisInitialized$1(_this));
      _this.queuedEvents = [];

      DynamicType.resolveDataTypeCallback = function (value, row, column) {
        var args = new CellResolveEventArgs(row, column, value.value, null);

        _this.resolveCellDataType.raiseEvent(assertThisInitialized$1(_this), args);

        return args.result;
      };

      DynamicType.getCellValueCallback = function (value, row, column) {
        var args = new CellResolveEventArgs(row, column, value, null);

        _this.getCellValue.raiseEvent(assertThisInitialized$1(_this), args);

        return args.result;
      };

      DynamicType.resolveCellMetaDataCallback = function (value, row, column) {
        var args = new CellResolveEventArgs(row, column, value.value, null);

        _this.resolveCellMetaData.raiseEvent(assertThisInitialized$1(_this), args);

        return args.result;
      };

      DynamicType.formatCellValueCallback = function (value, row, column) {
        var args = new CellResolveEventArgs(row, column, value.value, null);

        _this.formatCellValue.raiseEvent(assertThisInitialized$1(_this), args);

        return args.result;
      };

      _this._rowLoading = new controls.EventDispatcher();
      _this._rowRendered = new controls.EventDispatcher();
      _this._rowCreating = new controls.EventDispatcher();
      _this._rowCreated = new controls.EventDispatcher();
      _this._rowDeleting = new controls.EventDispatcher();
      _this._rowDeleted = new controls.EventDispatcher();
      _this._rowUpdating = new controls.EventDispatcher();
      _this._rowUpdated = new controls.EventDispatcher();
      _this._rowSelecting = new controls.EventDispatcher();
      _this._rowSelected = new controls.EventDispatcher();
      _this._cellSelecting = new controls.EventDispatcher();
      _this._cellSelected = new controls.EventDispatcher();
      _this._cellFocusing = new controls.EventDispatcher();
      _this._cellFocused = new controls.EventDispatcher();
      _this._customDrawCell = new controls.EventDispatcher();
      _this._customDrawHeader = new controls.EventDispatcher();
      _this._rowCommand = new controls.EventDispatcher();
      _this._resolveCellDataType = new controls.EventDispatcher();
      _this._resolveCellMetaData = new controls.EventDispatcher();
      _this._getCellValue = new controls.EventDispatcher();
      _this._formatCellValue = new controls.EventDispatcher();
      _this._objectButtonClick = new controls.EventDispatcher();

      _this._scrollHandler = function (e) {
        return _this.onScroll(e);
      };

      _this.mouseWheelHandler = function (e) {
        return _this.onMouseWheel(e);
      };

      return _this;
    }

    createClass(Grid, [{
      key: "wrapper",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-content-inner-wrapper");
      }
      /**
      * Returns a reference to the grid header DOM element.
      * @type {HTMLDivElement} 
      * @summary The header element.
      */

    }, {
      key: "header",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-header");
      }
      /**
      * Returns a reference to the grid data table DOM element.
      * @type {HTMLDivElement} 
      * @summary The data table element.
      */

    }, {
      key: "dataTable",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-data-table");
      }
      /**
      * Returns the array of DOM elements of the visible rows.
      * @type {Array} 
      * @summary An array of row DOM elements.
      * @private
      */

    }, {
      key: "visibleRows",
      get: function get() {
        return this.renderer.visibleRows;
      }
      /**
      * Returns the array of DOM elements of the visible cells.
      * @type {Array} 
      * @summary A two-dimensional array of cell DOM elements.
      * @private
      */

    }, {
      key: "visibleCells",
      get: function get() {
        return this.renderer.visibleCells; // var model = this.effectiveModel;
        // var cells = new Array(model.columnCount);
        // for (var i = 0; i < model.columnCount; i++) {
        // 	cells[i] = [].slice.call(this.dataTable.querySelectorAll(".mfdv-grid-cell[data-column='" + i + "']"));
        // }
        // return cells;
      }
      /**
      * Control.detach override.
      */

    }, {
      key: "detach",
      value: function detach() {
        this.scroll.removeEventListener('scroll', this._scrollHandler);
        window.removeEventListener('resize', this.resizeHandler);
        document.removeEventListener('mousewheel', this.mouseWheelHandler);
        document.removeEventListener('DOMMouseScroll', this.mouseWheelHandler);
        document.removeEventListener('MozMousePixelScroll', this.mouseWheelHandler);

        _get$1(_getPrototypeOf$1(Grid.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach(element) {
        var _this2 = this;

        if (element) this._element = element;
        this.renderer.renderGrid();
        var headerHeight = controls.DomUtils.getBounds(this.header).height;
        var sbSize = controls.DomUtils.getScrollbarWidth();

        var wrapper = this._element.querySelector(".mfdv-grid-content-wrapper");

        wrapper.style.right = sbSize + "px";

        var ctop = this._element.querySelector(".mfdv-grid-scroll-corner-top");

        ctop.style.width = sbSize + "px";
        ctop.style.height = headerHeight + "px";
        this.scroll = this._element.querySelector(".mfdv-grid-scroll-wrapper");
        this.scroll.style.width = sbSize + "px";
        this.scroll.style.marginTop = headerHeight + "px";
        this.calcScrollFix();
        this.updateScrollRange();
        this.scroll.addEventListener('scroll', this._scrollHandler);
        this.initColumnWidths();
        if (!this._columnWidths) this.columnWidthsInterval = setInterval(this.initColumnWidths.bind(this), 100);

        this.resizeHandler = function (e) {
          return _this2.onResize(e);
        };

        window.addEventListener('resize', this.resizeHandler);
        document.addEventListener('mousewheel', this.mouseWheelHandler, {
          passive: false
        });
        document.addEventListener('DOMMouseScroll', this.mouseWheelHandler, {
          passive: false
        });
        document.addEventListener('MozMousePixelScroll', this.mouseWheelHandler, {
          passive: false
        });

        _get$1(_getPrototypeOf$1(Grid.prototype), "attach", this).call(this);
      }
      /**
      * Called before the grid contents are rendered by the current renderer.
      * @private
      */

    }, {
      key: "onBeforeRender",
      value: function onBeforeRender() {
        this.disposeContextMenu();
        this.disposeActiveEditor();
        this._tableShouldFocus = document.activeElement === this.dataTable || controls.DomUtils.isChildOf(document.activeElement, this.dataTable); // var model = this.effectiveModel;
        // if (model) {
        // 	if (this.scrollRangeInvalid) {
        // 		this.updateScrollRange();
        // 	}
        // }
        //	this.stopEvents = true;
      }
      /**
      * Called after the grid contents are rendered by the current renderer.
      * @private
      */

    }, {
      key: "onAfterRender",
      value: function onAfterRender() {
        var _this3 = this;

        var model = this.effectiveModel;

        if (model) {
          var header = this._element.querySelector(".mfdv-grid-header");

          header.addEventListener("mouseover", function (e) {
            _this3.headerMouseOver(e);
          });
          header.addEventListener("mouseleave", function (e) {
            _this3.headerMouseLeave(e);
          });

          var columnHeaders = toConsumableArray(header.querySelectorAll("div[data-column]"));

          for (var c = 0; c < model.columnCount; c++) {
            var th = columnHeaders[c];
            th.addEventListener("contextmenu", function (e) {
              _this3.columnHeaderContextMenu(e);
            });
            th.addEventListener("mousedown", function (e) {
              _this3.columnHeaderMouseDown(e);
            });
            th.addEventListener("click", function (e) {
              _this3.columnHeaderClicked(e);
            });

            var cells = toConsumableArray(this._element.querySelectorAll(".mfdv-grid-cell[data-column='" + c + "']"));

            cells.forEach(function (cell) {
              cell.addEventListener("click", function (e) {
                _this3.tableCellClicked(e);
              });
            });
            this.setColumnWidth(c, this.getColumnWidth(c));
          }

          var table = this._element.querySelector(".mfdv-grid-data-table");

          var rowHeaders = toConsumableArray(table.querySelectorAll(".mfdv-grid-row-header"));

          rowHeaders.forEach(function (r) {
            r.addEventListener("contextmenu", function (e) {
              _this3.rowHeaderContextMenu(e);
            });
            r.addEventListener("mousedown", function (e) {
              _this3.rowHeaderMouseDown(e);
            });
          });
          table.addEventListener("keydown", function (e) {
            _this3.tableKeyDown(e, model);
          });
          table.addEventListener("keyup", function (e) {
            _this3.tableKeyUp(e, model);
          });
        }

        if (this.dataTable) {
          this.rowHeight = controls.DomUtils.getBounds(this.dataTable.children[0]).height;
          this.rowsCount = this.dataTable.children.length;
          if (!this.allowAppend) this.rowsCount--;
          if (this.scrollRangeInvalid) this.updateScrollRange();
          if (this._tableShouldFocus) this.dataTable.focus();

          if (this.focusedCell != null && this.isRowVisible(this.focusedCell.row)) {
            this.scrollFix(this.focusedCell.row - this.scrollRow);
            if (this.allowCellSelect) this.focusedCell.focus();
          }
        }

        this.stopEvents = false;
        this.raiseQueuedEvents();
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        _get$1(_getPrototypeOf$1(Grid.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(this._element, "mfdv-grid");
        var grid = this._element;
        var scroll = document.createElement("div");
        scroll.className = "mfdv-grid-scroll-wrapper";
        grid.appendChild(scroll);
        var scrollSpacer = document.createElement("div");
        scroll.appendChild(scrollSpacer);
        var scrollCorner = document.createElement("div");
        scrollCorner.className = "mfdv-grid-scroll-corner-top";
        scroll.appendChild(scrollCorner);
        var scrollCorner = document.createElement("div");
        scrollCorner.className = "mfdv-grid-scroll-corner-bottom";
        scroll.appendChild(scrollCorner);
        var body = document.createElement("div");
        body.className = "mfdv-grid-content-wrapper";
        var wrap = document.createElement("div");
        wrap.className = "mfdv-grid-content-inner-wrapper";
        body.appendChild(wrap);
        grid.appendChild(body);
        return this._element;
      }
      /**
      * Repaints the grid contents.
      * @param {Boolean} [selected] True to repaint only the selected rows.
      */

    }, {
      key: "refresh",
      value: function () {
        var _refresh = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(selected) {
          return regenerator.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  return _context.abrupt("return", new Promise(function (resolve, reject) {
                    var _this4 = this;

                    this.isRepainting = true;
                    if (selected) this.renderer.refreshRows(this.selectedRowIndices[0], this.selectedRowIndices.length - 1);else this.invalidateDom();
                    controls.DomUtils.waitFor(function () {
                      return _this4.isRepainting == false;
                    }, function () {
                      resolve();
                    });
                  }.bind(this)));

                case 1:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function refresh(_x) {
          return _refresh.apply(this, arguments);
        }

        return refresh;
      }()
      /**
      * Sets the focus to the cell at the specified position.
      * @param {Number} row The cell row.
      * @param {Number} column The cell column.
      * @param {Boolean} [moveBackwards] True to move backwards.
      * @remarks If the cell at the specified position is not editable, the focus is set 
      * to the next editable cell, if such exists.
      */

    }, {
      key: "focusCell",
      value: function focusCell(row, column, moveBackwards) {
        this.moveFocusedCell(row, column, moveBackwards);
      }
      /**
      * Selects the cell at the specified position.
      * @param {Number} row The cell row.
      * @param {Number} column The cell column.
      */

    }, {
      key: "selectCell",
      value: function selectCell(row, column) {
        this.selection.cells = [{
          row: this.getRowKey(row),
          column: column
        }];
      }
      /**
      * Selects the rows in the specified range.
      * @param {Number} index The start index of the range to select.
      * @param {Number} [count] The length of the range.
      */

    }, {
      key: "selectRows",
      value: function selectRows(index, count) {
        if (index === undefined || index == null) return; //this.selection.rows = [];
        //	this.bringIntoView(index).then(() => {

        var selection = [];

        for (var i = index; i < index + (count || 1); i++) {
          selection.push(this.getRowKey(i));
        }

        this.setRowSelection(selection); //	});
      }
      /**
      * Gets the indices of selected rows.
      * @type {Array} 
      * @summary An array of indices.
      */

    }, {
      key: "selectedRowIndices",
      get: function get() {
        var _this5 = this;

        if (this.selection.cells.length) return [this.getKeyRow(this.selection.cells[0].row)];
        var indices = [];
        this.selection.rows.forEach(function (r) {
          indices.push(_this5.getKeyRow(r));
        });
        return indices;
      }
      /**
      * Gets the selected cells.
      * @type {Array} 
      * @summary An array of GridCell instances.
      */

    }, {
      key: "selectedCells",
      get: function get() {
        if (this.selection.cells.length) {
          var row = this.getKeyRow(this.selection.cells[0].row);
          return [new GridCell(this, row, this.selection.cells[0].column)];
        }

        return [];
      }
      /**
      * Invalidates the current renderer.
      * @private
      */

    }, {
      key: "invalidateDom",
      value: function invalidateDom() {
        this.renderer.invalidate();
      }
      /**
      * Repaints a range of rows.
      * @param {Number} index The start index of the row range to repaint.
      * @param {Number} [count] The length of the range.
      */

    }, {
      key: "refreshRows",
      value: function () {
        var _refreshRows = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee2(index, count) {
          return regenerator.wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  return _context2.abrupt("return", new Promise(function (resolve, reject) {
                    var _this6 = this;

                    var model = this.effectiveModel;

                    if (model) {
                      this.isRepainting = true;
                      this.renderer.refreshRows(index, count || 1);
                      controls.DomUtils.waitFor(function () {
                        return _this6.isRepainting == false;
                      }, function () {
                        resolve();
                      });
                    } else reject("Model is undefined.");
                  }.bind(this)));

                case 1:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2, this);
        }));

        function refreshRows(_x2, _x3) {
          return _refreshRows.apply(this, arguments);
        }

        return refreshRows;
      }()
      /**
      * Adds a row.
      * @param {Object} rowData The values to add.
      * @param {Number} [index] Optional.
      */

    }, {
      key: "addRow",
      value: function () {
        var _addRow = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee3(rowData, index) {
          return regenerator.wrap(function _callee3$(_context3) {
            while (1) {
              switch (_context3.prev = _context3.next) {
                case 0:
                  return _context3.abrupt("return", new Promise(function (resolve, reject) {
                    var _this7 = this;

                    var model = this.effectiveModel;

                    if (model) {
                      var newValues = new Map(Object.entries(rowData).filter(function (e) {
                        return e[1] != undefined;
                      }));

                      if (this.onRowValidateAction(model.rowCount, RowAction.Create, rowData, null, newValues)) {
                        this.isRepainting = true;
                        var newRow = model.addRow(rowData, index);
                        if (this.focusedCell) this.focusedCell.invalidateKey(newRow);
                        newValues = new Map(Object.entries(rowData).filter(function (e) {
                          return e[1] != undefined;
                        }));
                        this.onRowAction(newRow, RowAction.Create, null, null, newValues);
                        this.updateScrollRange();
                        this.bringRowIntoView(newRow); //this.scrollRangeInvalid = true;

                        //this.scrollRangeInvalid = true;
                        this.renderer.onRowCreated();
                        controls.DomUtils.waitFor(function () {
                          return _this7.isRepainting == false;
                        }, function () {
                          // external call to addRow
                          if (!_this7.focusedCell) {
                            _this7.moveFocusedCell(newRow, 0);
                          }

                          resolve(newRow);
                        });
                      } else resolve();
                    } else reject("Model is undefined.");
                  }.bind(this)));

                case 1:
                case "end":
                  return _context3.stop();
              }
            }
          }, _callee3, this);
        }));

        function addRow(_x4, _x5) {
          return _addRow.apply(this, arguments);
        }

        return addRow;
      }()
      /**
      * Removes a range of rows.
      * @param {Number} index The start index of the row range to remove.
      * @param {Number} [count] The length of the range.
      */

    }, {
      key: "removeRows",
      value: function () {
        var _removeRows = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee4(index, count) {
          return regenerator.wrap(function _callee4$(_context4) {
            while (1) {
              switch (_context4.prev = _context4.next) {
                case 0:
                  return _context4.abrupt("return", new Promise(function (resolve, reject) {
                    var _this8 = this;

                    var model = this.effectiveModel;

                    if (model) {
                      this.isRepainting = true;
                      this.removeRowRange(index, count || 1);
                      controls.DomUtils.waitFor(function () {
                        return _this8.isRepainting == false;
                      }, function () {
                        resolve();
                      });
                    } else reject("Model is undefined.");
                  }.bind(this)));

                case 1:
                case "end":
                  return _context4.stop();
              }
            }
          }, _callee4, this);
        }));

        function removeRows(_x6, _x7) {
          return _removeRows.apply(this, arguments);
        }

        return removeRows;
      }()
      /**
       * Removes a range of rows from the data table starting from the given index.
       * @param {Number} index The starting row index.
       * @param {Number} count The length of the range.
       * @private
       */

    }, {
      key: "removeRowRange",
      value: function removeRowRange(index, count) {
        var model = this.effectiveModel;

        if (model) {
          var i = index + count - 1;

          while (i >= index) {
            var rowData = this.effectiveModel.getRowData(i);

            if (this.onRowValidateAction(i, RowAction.Delete)) {
              var row = this.getRowKey(i);
              if (this.selection.rows.includes(row)) this.selection.rows.splice(this.selection.rows.indexOf(row), 1);
              model.deleteRow(i);
              var oldValues = new Map(Object.entries(rowData));
              this.onRowAction(-1, RowAction.Delete, null, oldValues);
            }

            i--;
          }

          this.scrollRangeInvalid = true;
          this.renderer.onRowDeleted();
        }
      }
      /**
      * Sorts by the specified column and sort direction.
      * @param {Number} index The index of the column to sort by, or null to clear the sorting.
      * @param {Boolean} [sortAscending] True to sort ascending, otherwise false.
      */

    }, {
      key: "sortByColumn",
      value: function sortByColumn(index, sortAscending) {
        if (index == null) {
          this.sortedColumn = -1;
          return;
        }

        if (this.sortedColumn == index) {
          this.sortAscending = sortAscending !== undefined ? sortAscending : !this.sortAscending;
        } else {
          this.sortedColumn = index;
          this.sortAscending = sortAscending !== undefined ? sortAscending : true;
        }
      }
      /**
      * Calculates the scroll fix amount.
      * @private
      */

    }, {
      key: "calcScrollFix",
      value: function calcScrollFix() {
        this.scroll.style.height = this.contentHeight + "px";
        this.scrollFixAmount = this.rowHeight - this.contentClientHeight % this.rowHeight;
      }
      /**
       * Updates the scroll range based on current rows count and height.
       * @private
       */

    }, {
      key: "updateScrollRange",
      value: function updateScrollRange() {
        var model = this.effectiveModel;

        if (model) {
          var scrollRange = this.rowHeight * (model.rowCount + 1);
          this.scroll.children[0].style.height = scrollRange + "px"; // var scrollTopMax = scrollRange - this.scroll.clientHeight;
          // var scrollCountMax = model.rowCount + 1 - this.rowsCount;
          // this.scrollIncrement = scrollTopMax / scrollCountMax;

          this.scrollIncrement = this.rowHeight;
          this.scrollRangeInvalid = false;
        }
      }
      /**
      * Sets equal column widths in pixels based on flex calculations.
      * @private
      */

    }, {
      key: "initColumnWidths",
      value: function initColumnWidths() {
        if (!this._columnWidths) {
          var columnHeaders = toConsumableArray(this.header.querySelectorAll("div[data-column]"));

          if (!columnHeaders || !columnHeaders.length) return;
          var w = controls.DomUtils.getBounds(columnHeaders[0]).width;
          var hw = controls.DomUtils.getBounds(this.header).width;
          if (w >= hw) return;
          var c = this.header.querySelector(".mfdv-grid-table-corner");
          c.style.flex = "none";
          c.style.width = this._rowHeaderWidth + "px";
          this._columnWidths = new Array(this.effectiveModel.columnCount);

          for (var i = 0; i < this._columnWidths.length; i++) {
            this.setColumnWidth(i, w);
          }

          if (this.columnWidthsInterval) {
            clearInterval(this.columnWidthsInterval);
            delete this.columnWidthsInterval;
          }
        }

        controls.DomUtils.forceRedraw(this.element);
      }
      /**
       * For internal use only.
       * @private
       */

    }, {
      key: "resizeColumn",
      value: function resizeColumn(clientX, column) {
        var columnHeaders = toConsumableArray(this.header.querySelectorAll("div[data-column]"));

        var dx = clientX - controls.DomUtils.getBounds(columnHeaders[column]).left();
        this.setColumnWidth(column, dx);
        this.onResize();
      } // Properties

      /**
       * Gets or sets the data model of this grid.
       * @type {GridModel} 
       * @summary The model.
       */

    }, {
      key: "model",
      get: function get() {
        return this.effectiveModel;
      },
      set: function set(value) {
        if (this._model != value) {
          if (this.focusedCell) {
            this.focusedCell.invalidateKey();
          }

          this._proxyModel = null;
          this._model = value;

          if (this.loaded) {
            this.scrollRangeInvalid = true;
            this.invalidateDom();
          }
        }
      }
      /**
       * Refreshes the grid after external modifications to the grid model.
       */

    }, {
      key: "rebind",
      value: function rebind() {
        this.scrollRow = 0;
        var model = this._model;
        this.model = null;
        this.model = model;
      }
    }, {
      key: "effectiveModel",
      get: function get() {
        this.ensureProxyModel();
        if (this._proxyModel != null) return this._proxyModel;
        return this._model;
      }
    }, {
      key: "ensureProxyModel",
      value: function ensureProxyModel() {
        if (this._proxyModel == null && this._model != null) {
          if (this._sortedColumn > -1 || this._filter != null) {
            this._proxyModel = new ProxyModel(this._model);
            this._proxyModel.filter = this._filter;
            this._proxyModel.sortedColumn = this._sortedColumn;
            this._proxyModel.sortAscending = this._sortAscending;
          }
        }
      }
      /**
       * Gets or sets a value, indicating whether inplace editing is enabled. 
       * @type {Boolean} 
       * @summary True if inplace editing is enabled, otherwise false.
       */

    }, {
      key: "allowEdit",
      get: function get() {
        return this._allowEdit;
      },
      set: function set(value) {
        if (this._allowEdit != value) {
          this._allowEdit = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether to show a new empty row at the bottom of the grid and a 'New row' option in the row context menu.
       * @type {Boolean} 
       * @summary True to show a new row, otherwise false.
       */

    }, {
      key: "allowAppend",
      get: function get() {
        return this._allowAppend;
      },
      set: function set(value) {
        if (this._allowAppend != value) {
          this._allowAppend = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether to show a 'Delete row' option in the row context menu.
       * @type {Boolean} 
       * @summary True to show the option, otherwise false.
       */

    }, {
      key: "allowDelete",
      get: function get() {
        return this._allowDelete;
      },
      set: function set(value) {
        if (this._allowDelete != value) {
          this._allowDelete = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether single cell selection is enabled.
       * @type {Boolean} 
       * @summary True if single cell selection is enabled, otherwise false.
       */

    }, {
      key: "allowCellSelect",
      get: function get() {
        return this._allowCellSelect;
      },
      set: function set(value) {
        if (this._allowCellSelect != value) {
          this._allowCellSelect = value; // if (value && this.selection.rows.length) {
          // 	this.focusCell(this.getKeyRow(this.selection.rows[0]), 0);
          // }
          // else if (this.selection.cells.length) {
          // 	this.selectRows(this.getKeyRow(this.selection.cells[0].row));
          // }
        }
      }
      /**
       * Gets or sets a value, indicating whether scrolling is enabled. 
       * @type {Boolean} 
       * @summary True if inplace scrolling is enabled, otherwise false.
       */

    }, {
      key: "allowScroll",
      get: function get() {
        return this._allowScroll;
      },
      set: function set(value) {
        if (this._allowScroll != value) {
          this._allowScroll = value;
        }
      }
    }, {
      key: "filter",
      get: function get() {
        return this._filter;
      },
      set: function set(value) {
        if (this._filter != value) {
          this._proxyModel = null;
          this._filter = value;
          this.scrollRangeInvalid = true;
          this.invalidateDom();
        }
      }
      /**
       * Gets or sets the index of the column, by which the data is sorted.
       * @type {Number} 
       * @summary The column index, or -1 if no sorting is applied to the grid.
       */

    }, {
      key: "sortedColumn",
      get: function get() {
        return this._sortedColumn;
      },
      set: function set(value) {
        if (this._sortedColumn != value) {
          this._proxyModel = null;
          this._sortedColumn = value;
          this.renderer.onSort();
        }
      }
      /**
       * Gets or sets a value, indicating whether the sorting is in Ascending order.
       * @type {Boolean} 
       * @summary True if the sorting is in Ascending order, otherwise false.
       */

    }, {
      key: "sortAscending",
      get: function get() {
        return this._sortAscending;
      },
      set: function set(value) {
        if (this._sortAscending != value) {
          this._proxyModel = null;
          this._sortAscending = value;
          if (this._sortedColumn > -1) this.renderer.onSort();
        }
      }
      /**
      * Gets or sets the index of the first visible row. 
      * @type {Number} 
      * @summary The row index.
      */

    }, {
      key: "scrollRow",
      get: function get() {
        return this._scrollRow;
      },
      set: function set(value) {
        if (this._scrollRow != value) {
          if (value > -1 && value < this.model.rowCount) this._scrollRow = value;

          if (this.loaded) {
            this.scrollToRow(this._scrollRow);
            this.renderer.onScroll();
          }
        }
      } // Event handlers

    }, {
      key: "onScroll",
      value: function onScroll(e) {
        if (!this.allowScroll) {
          e.preventDefault();
          return false;
        }

        var scrollPos = this.scroll.scrollTop;
        var row = Math.round(scrollPos / this.scrollIncrement);
        this.scrollRow = row;
      }
    }, {
      key: "headerMouseOver",
      value: function headerMouseOver(e) {
        if (typeof e.target.dataset.column !== "undefined" && e.clientX > controls.DomUtils.getBounds(e.target).right() - 20) e.target.style.cursor = "col-resize";else e.target.style.cursor = "auto";
      }
    }, {
      key: "headerMouseLeave",
      value: function headerMouseLeave(e) {
        e.target.style.cursor = "auto";
      }
    }, {
      key: "columnHeaderContextMenu",
      value: function columnHeaderContextMenu(e) {
        e.preventDefault();
        var c = parseInt(e.currentTarget.dataset.column);
        if (!this.effectiveModel.columnSortable(c)) return;
        var items = [{
          title: "Sort Ascending",
          data: c
        }, {
          title: "Sort Descending",
          data: c
        }, {
          title: "Clear Sorting",
          data: c
        }];
        this.disposeContextMenu();
        var b = controls.DomUtils.getRelativeBounds(e.currentTarget, this.header);
        this.contextMenu = commonUi.Dialogs.showContextMenu(items, b.bottomLeft(), this.contextMenuCallback.bind(this), this.element, this.theme);
      }
    }, {
      key: "columnHeaderMouseDown",
      value: function columnHeaderMouseDown(e) {
        var _this9 = this;

        var c = parseInt(e.currentTarget.dataset.column);

        if (e.clientX > controls.DomUtils.getBounds(e.currentTarget).right() - 20) {
          e.preventDefault();

          var resizeHandler = function resizeHandler(e) {
            return _this9.resizeColumn(e.clientX, c);
          };

          var resizeEndHandler = function resizeEndHandler() {
            window.removeEventListener("mousemove", resizeHandler);
            window.removeEventListener("mouseup", resizeEndHandler);
          };

          window.addEventListener("mousemove", resizeHandler);
          window.addEventListener("mouseup", resizeEndHandler);
        }
      }
    }, {
      key: "columnHeaderClicked",
      value: function columnHeaderClicked(e) {
        var c = parseInt(e.currentTarget.dataset.column);
        this.focusedCell = null;
        this.disposeActiveEditor();
        if (!this.effectiveModel.columnSortable(c)) return;
        this.sortByColumn(c);
      }
    }, {
      key: "rowHeaderMouseDown",
      value: function rowHeaderMouseDown(e) {
        if (e.button === 2) return;
        e.preventDefault();
        this.focusedCell = null;
        var index = parseInt(e.target.dataset["row"]);
        var selection = this.selection.rows;
        var row = this.getRowKey(index);

        if (e.shiftKey && selection.length) {
          var sindex = this.getKeyRow(selection[0]);
          var s = Math.min(sindex, index);
          var e = Math.max(sindex, index);
          selection = [];

          for (var i = s; i <= e; i++) {
            selection.push(this.getRowKey(i));
          }

          this.setRowSelection(selection);
        } else if (e.ctrlKey) {
          if (!selection.includes(row)) selection.push(row);else selection.splice(selection.indexOf(row), 1);
          this.setRowSelection(selection);
        } else {
          this.setRowSelection([row]);
        }
      }
    }, {
      key: "rowHeaderContextMenu",
      value: function rowHeaderContextMenu(e) {
        if (!this._allowAppend && !this._allowDelete) return;
        e.preventDefault();
        var items = [];
        var items = [{
          title: "New Row",
          enabled: this.allowAppend
        }, {
          title: this.selectedRowIndices.length > 1 ? "Delete Rows" : "Delete Row",
          enabled: this.allowDelete && this.selectedRowIndices.length
        }];
        this.disposeContextMenu();
        var b = controls.DomUtils.getBounds(e.currentTarget, this.element);
        this.contextMenu = commonUi.Dialogs.showContextMenu(items, b.topRight(), this.contextMenuCallback.bind(this), this.element, this.theme);
      }
    }, {
      key: "contextMenuCallback",
      value: function contextMenuCallback(item) {
        if (item) {
          var model = this.effectiveModel;

          if (model) {
            if (item.title == "New Row") {
              this.moveFocusedCell(model.rowCount, 0);
              this.scrollRangeInvalid = true;
              this.invalidateDom();
            } else if (item.title.indexOf("Delete Row") > -1) {
              var indices = this.selectedRowIndices;
              indices.sort(function (a, b) {
                return a - b;
              });
              var i = indices.length;

              while (i--) {
                this.removeRowRange(indices[i], 1);
              }
            } else if (item.title == "Sort Ascending") {
              this.sortByColumn(item.data, true);
            } else if (item.title == "Sort Descending") {
              this.sortByColumn(item.data, false);
            } else if (item.title == "Clear Sorting") {
              this.sortByColumn(null);
            }
          }

          this.contextMenu.dispose();
        }

        this.contextMenu = null;
      }
    }, {
      key: "tableKeyDown",
      value: function tableKeyDown(e) {
        var model = this.effectiveModel;
        var keys = [9, 33, 34, 35, 36, 37, 38, 39, 40];
        if (keys.includes(e.keyCode)) e.preventDefault();

        switch (e.keyCode) {
          //Tab
          case 9:
            {
              if (e.shiftKey == true) {
                if (this.focusedItem) {
                  if (this.allowCellSelect) this.moveFocusedCellLeft();else this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column);
                }
              } else {
                if (this.focusedItem) {
                  if (this.allowCellSelect) this.moveFocusedCellRight();else this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
                }
              }

              break;
            }
          //PgUp

          case 33:
            {
              if (this.focusedItem) {
                if (this.focusedItem.row - this.rowsCount <= 0) this.moveFocusedCell(0, this.focusedItem.column);else {
                  this.moveFocusedCell(this.focusedItem.row - this.rowsCount, this.focusedItem.column);
                  this.scrollToRow(this.focusedItem.row);
                }
              }

              break;
            }
          //PgDown

          case 34:
            {
              if (this.focusedItem) {
                if (this.focusedItem.row + this.rowsCount >= this.lastRowIndex) this.moveFocusedCell(this.lastRowIndex, this.focusedItem.column);else {
                  this.moveFocusedCell(this.focusedItem.row + this.rowsCount, this.focusedItem.column);
                  this.scrollToRow(this.focusedItem.row);
                }
              }

              break;
            }
          //End

          case 35:
            {
              if (e.ctrlKey == true) {
                this.moveFocusedCell(this.lastRowIndex, model.columnCount - 1);
                break;
              }

              if (this.focusedItem) {
                this.moveFocusedCell(this.focusedItem.row, model.columnCount - 1);
              }

              break;
            }
          //Home

          case 36:
            {
              if (e.ctrlKey == true) {
                this.moveFocusedCell(0, 0);
                break;
              }

              if (this.focusedCell) {
                this.moveFocusedCell(this.focusedItem.row, 0);
              }

              break;
            }
          //ArrowLeft

          case 37:
            {
              if (this.focusedItem) {
                if (this.allowCellSelect) this.moveFocusedCellLeft();else this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column);
              }

              break;
            }
          //ArrowRight

          case 39:
            {
              if (this.focusedItem) {
                if (this.allowCellSelect) this.moveFocusedCellRight();else {
                  if (this.focusedItem.row < this.lastRowIndex) this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
                }
              }

              break;
            }
          //ArrowUp

          case 38:
            {
              if (this.focusedItem) {
                if (e.ctrlKey == true) {
                  this.moveFocusedCell(0, this.focusedItem.column);
                  break;
                }

                if (this.focusedItem.row > 0) this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column);
              }

              break;
            }
          //ArrowDown

          case 40:
            {
              if (this.focusedItem) {
                if (e.ctrlKey == true) {
                  this.moveFocusedCell(this.lastRowIndex, this.focusedItem.column);
                  break;
                }

                if (this.focusedItem.row < this.lastRowIndex) this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
              }

              break;
            }
        }
      }
    }, {
      key: "tableKeyUp",
      value: function tableKeyUp(e) {
        var model = this.effectiveModel; //Ctrl + Pg

        if (e.ctrlKey == true && this.focusedCell) {
          //PgUp
          if (e.keyCode == 33) {
            e.preventDefault();
            this.moveFocusedCell(this.focusedCell.row, 0);
          } //PgDown
          else if (e.keyCode == 34) {
              e.preventDefault();
              this.moveFocusedCell(this.focusedCell.row, model.columnCount - 1);
            }
        }
      }
    }, {
      key: "tableCellClicked",
      value: function tableCellClicked(e) {
        var row = parseInt(e.currentTarget.dataset.row);

        if (!this.allowCellSelect) {
          this.focusedCell = null;
          this.selectRows(row);
          return;
        }

        if (this.focusedCell && e.currentTarget === this.focusedCell.element) return;
        this.focusedCell = new GridCell(this, row, parseInt(e.currentTarget.dataset.column));
        this.focusedCell.focus();
      }
      /**
       * Gets the cell at the provided coordinates, if it is focusable, or the nearest focusable cell in the specified direction.
       * @param {Number} row The cell row.
       * @param {Number} column The cell column.
       * @param {Boolean} back True to search backwards.
       * @private
       */

    }, {
      key: "getFocusableCell",
      value: function getFocusableCell(row, column, back) {
        var c;
        var count = this.effectiveModel.columnCount;

        while (true) {
          if (column >= count) {
            column = 0;
            back ? row-- : row++;
          }

          if (column < 0) {
            column = count - 1;
            back ? row-- : row++;
          }

          if (this.effectiveModel.columnEditable(column)) {
            c = column;
            break;
          }

          back ? column-- : column++;
        }

        if (c != null) {
          var nc = {
            row: row,
            column: c
          };
          if (row > -1 && row <= this.lastRowIndex) return nc;
        }

        return null;
      }
    }, {
      key: "moveFocusedCell",
      value: function moveFocusedCell(row, column, back) {
        var _this10 = this;

        if (this.allowCellSelect) {
          var newCell = this.getFocusableCell(row, column, back);

          if (newCell) {
            this.focusedCell = new GridCell(this, newCell.row, newCell.column);

            if (this.isRepainting) {
              return;
            }

            this.focusedCell.focus();
          }
        } else {
          if (this.isRepainting) this.selectRows(row);else this.bringIntoView(row).then(function () {
            _this10.selectRows(row);
          });
        }
      }
    }, {
      key: "moveFocusedCellLeft",
      value: function moveFocusedCellLeft() {
        if (this.focusedCell) this.moveFocusedCell(this.focusedCell.row, this.focusedCell.column - 1, true);
      }
    }, {
      key: "moveFocusedCellRight",
      value: function moveFocusedCellRight() {
        if (this.focusedCell) this.moveFocusedCell(this.focusedCell.row, this.focusedCell.column + 1);
      }
    }, {
      key: "focusedItem",
      get: function get() {
        if (this.focusedCell) return this.focusedCell;
        if (this.selectedRowIndices.length) return {
          row: this.selectedRowIndices[0],
          column: 0
        };
        return null;
      }
      /**
       * Gets the DOM element of the cell in the specified coordinates.
       * @param {Number} row The cell row.
       * @param {Number} column The cell column.
       * @returns {HTMLDivElement} the cell's DOM element.
       */

    }, {
      key: "getCellElement",
      value: function getCellElement(row, column) {
        return this.visibleCells[column][row - this.scrollRow];
      }
      /**
       * Gets the DOM element of the specified row.
       * @param {Number} row The row index.
       * @returns {HTMLDivElement} the row's DOM element.
       */

    }, {
      key: "getRowElement",
      value: function getRowElement(row) {
        return this.visibleRows[row - this.scrollRow];
      }
      /**
       * Checks if the row at the specified index is currently visible.
       * @param {Number} row The row index.
       * @returns {Boolean} True if the row is visible, otherwise false.
       */

    }, {
      key: "isRowVisible",
      value: function isRowVisible(row) {
        if (row >= this.scrollRow && row < this.scrollRow + this.rowsCount) return true;
        return false;
      }
    }, {
      key: "isCellVisible",
      value: function isCellVisible(row, column) {
        return this.isRowVisible(row); // TODO check column too
      }
      /**
      * Scrolls to the specified row.
      * @param {Number} row The row.
      * @private
      */

    }, {
      key: "bringRowIntoView",
      value: function bringRowIntoView(row) {
        var relRow = Math.abs(this.scrollRow - row);

        if (!this.isRowVisible(row)) {
          this.isRepainting = true;

          if (relRow == 1) {
            this.scrollToRow(row);
          } else {
            this.scrollToRow(row - this.rowsCount + 1);
          }
        }

        this.scrollFix(Math.abs(this.scrollRow - row));
      }
      /**
      * Ensures that the specified row is visible.
      * @param {Number} row The row.
      */

    }, {
      key: "bringIntoView",
      value: function () {
        var _bringIntoView = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee5(row) {
          return regenerator.wrap(function _callee5$(_context5) {
            while (1) {
              switch (_context5.prev = _context5.next) {
                case 0:
                  return _context5.abrupt("return", new Promise(function (resolve, reject) {
                    var _this11 = this;

                    var relRow = Math.abs(this.scrollRow - row);

                    if (!this.isRowVisible(row)) {
                      this.isRepainting = true;

                      if (relRow == 1) {
                        this.scrollToRow(row);
                      } else {
                        this.scrollToRow(row - this.rowsCount + 1);
                      }
                    }

                    if (this.isRepainting) {
                      controls.DomUtils.waitFor(function () {
                        return _this11.isRepainting == false;
                      }, function () {
                        _this11.scrollFix(Math.abs(_this11.scrollRow - row));

                        resolve();
                      });
                    } else {
                      resolve();
                    }
                  }.bind(this)));

                case 1:
                case "end":
                  return _context5.stop();
              }
            }
          }, _callee5, this);
        }));

        function bringIntoView(_x8) {
          return _bringIntoView.apply(this, arguments);
        }

        return bringIntoView;
      }()
      /**
      * Applies an additional translate transform to the data table when scrolling 
      * to the first or last row, if the row is partly visible.
      * @param {Number} row The relative row index.
      * @private
      */

    }, {
      key: "scrollFix",
      value: function scrollFix(row) {
        if (row != 0 && row != this.rowsCount - 1) return;
        if (row == 0) this.dataTable.style.transform = "";

        if (row == this.rowsCount - 1) {
          if (this.rowHeight * (row + 1) > this.contentClientHeight) {
            this.dataTable.style.transform = "translateY(-" + this.scrollFixAmount + "px)";
          } else this.dataTable.style.transform = "";
        }
      }
      /**
      * Checks if the row at the specified index is a group row.
      * @param {Number} row The row index.
      * @private
      */

    }, {
      key: "isGroupRow",
      value: function isGroupRow(row) {
        return false;
      }
      /**
      * Scrolls to the specified row.
      * @param {Number} row The row index.
      * @private
      */

    }, {
      key: "scrollToRow",
      value: function scrollToRow(row) {
        this.scroll.scrollTop = row * this.scrollIncrement;
      }
      /**
      * Gets the active grid cell.
      * @type {GridCell} 
      * @summary the cell.
      */

    }, {
      key: "focusedCell",
      get: function get() {
        return this._focusedCell;
      },
      set: function set(value) {
        if (this._focusedCell == value) return;
        this._focusedCell = value;
      }
      /**
      * Disposes the active grid cell editor.
      */

    }, {
      key: "disposeActiveEditor",
      value: function disposeActiveEditor() {
        if (this._activeEditor != null) {
          if (this._activeEditor.dispose) {
            if (this._activeEditor.onBlur) this._activeEditor.onBlur();

            this._activeEditor.dispose();
          } else {
            this._activeEditor.blur();

            controls.DomUtils.removeNode(this._activeEditor);
          }
        }

        this._activeEditor = null;
      }
      /**
      * Gets the active editor.
      * @type {Object} 
      * @summary The editor.
      */

    }, {
      key: "activeEditor",
      get: function get() {
        return this._activeEditor;
      },
      set: function set(value) {
        this.disposeActiveEditor();
        this._activeEditor = value;

        if (this._activeEditor) {
          if (this._activeEditor.element) this._activeEditor.element.focus();else this._activeEditor.focus();
        }
      }
      /**
      * Gets the index of the last grid row.
      * @private
      */

    }, {
      key: "lastRowIndex",
      get: function get() {
        var r = this.effectiveModel.rowCount;
        if (!this.allowAppend) r--;
        return r;
      }
      /**
      * Gets the height of rows viewport.
      * @type {Number} 
      * @summary The height.
      * @private
      */

    }, {
      key: "contentHeight",
      get: function get() {
        var header = this._element.querySelector(".mfdv-grid-header");

        var h = controls.DomUtils.getBounds(header);
        return this._element.querySelector(".mfdv-grid-content-wrapper").offsetHeight - h.height;
      }
      /**
      * Gets the height of rows viewport minus the horizontal scrollbar height.
      * @type {Number} 
      * @summary The height.
      * @private
      */

    }, {
      key: "contentClientHeight",
      get: function get() {
        var header = this._element.querySelector(".mfdv-grid-header");

        var h = controls.DomUtils.getBounds(header);
        return this._element.querySelector(".mfdv-grid-content-wrapper").clientHeight - h.height;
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
            var link = document.createElement("link");
            link.href = this.themesPath + this._theme + ".css";
            link.rel = "stylesheet";
            shadowParent.appendChild(link);
            var link = document.createElement("link");
            link.href = this.uiThemesPath + this._theme + ".css";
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
      key: "uiThemesPath",
      get: function get() {
        return this._uiThemesPath || this._themesPath;
      },
      set: function set(value) {
        this._uiThemesPath = value;
      }
      /**
       * Gets the width of the specified grid column.
       * @param {Number} column The column index.
       * @returns {Number} The width in pixels.
       */

    }, {
      key: "getColumnWidth",
      value: function getColumnWidth(column) {
        if (this._columnWidths) return this._columnWidths[column];
        return null;
      }
      /**
       * Sets the width of the specified grid column.
       * @param {Number} column The column index.
       * @param {Number} width The width in pixels.
       */

    }, {
      key: "setColumnWidth",
      value: function setColumnWidth(column, width) {
        if (!this.header || width == null) return;
        if (!this._columnWidths) this.initColumnWidths(); //if (this.getColumnWidth(column) === width) return;

        if (this._columnWidths) {
          width = Math.max(0, width);
          var header = this.header.querySelector("div[data-column=\"".concat(column, "\"]"));
          header.style.width = width + "px";
          header.style.flex = "none";

          var cells = toConsumableArray(this._element.querySelectorAll(".mfdv-grid-cell[data-column='" + column + "']"));

          var _iterator = _createForOfIteratorHelper$1(cells),
              _step;

          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var cell = _step.value;
              cell.style.width = width + "px";
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }

          this._columnWidths[column] = width;
        }
      }
      /**
       * Disposes the current context menu.
       */

    }, {
      key: "disposeContextMenu",
      value: function disposeContextMenu() {
        if (this.contextMenu) {
          this.contextMenu.dispose();
          this.contextMenu = null;
        }
      }
      /**
       * Sets selected rows after raising selection events.
       * @private
       */

    }, {
      key: "setRowSelection",
      value: function setRowSelection(value) {
        this.disposeActiveEditor();
        var s = [];

        for (var i = 0; i < value.length; i++) {
          var row = this.getKeyRow(value[i]);

          if (this.onRowValidateAction(row, RowAction.Select)) {
            s.push(value[i]);
            this.onRowAction(row, RowAction.Select);
          }
        }

        this.selection.rows = s;
      }
      /**
       * Gets the row with the specified key.
       * @param {Object} key The key.
       * @returns {Number} The row index.
       */

    }, {
      key: "getKeyRow",
      value: function getKeyRow(key) {
        if (this.effectiveModel) return this.effectiveModel.getKeyRow(key);
        return -1;
      }
      /**
       * Gets the key of the row at the specified index.
      * @param {Number} index The row index.
      * @returns {Object} The row key.
      */

    }, {
      key: "getRowKey",
      value: function getRowKey(index) {
        if (this.effectiveModel) return this.effectiveModel.getRowKey(index);
        return null;
      }
      /**
      * Recalculates grid's dimensions.
      * @remarks Use this method to recalculate the grid's dimensions after resizing.
      */

    }, {
      key: "adjust",
      value: function adjust() {
        this.onResize();
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "onResize",
      value: function onResize() {
        if (this.loaded) {
          if (this.effectiveModel) {
            this.calcScrollFix();
            this.refresh();
          }
        }
      }
    }, {
      key: "onMouseWheel",
      value: function onMouseWheel(e) {
        if (!this.enabled || !this.loaded || !this.allowScroll) return;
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
            var scrollDelta = this.scrollIncrement * (delta > 0 ? -1 : 1);
            this.scroll.scrollTop += scrollDelta;
          }
        }
      }
      /* Events */

      /**
      * Raises the corresponding validation event when a row action is performed.
      * @private
      */

    }, {
      key: "onRowValidateAction",
      value: function onRowValidateAction(row, action, rowData, oldValues, newValues) {
        if (this.effectiveModel) {
          var rowData = rowData || this.effectiveModel.getRowData(row);
          var args = new RowModifyingEventArgs(row, action, rowData, oldValues, newValues);

          switch (action) {
            case RowAction.Load:
              this._rowLoading.raiseEvent(this, args);

              break;

            case RowAction.Select:
              this._rowSelecting.raiseEvent(this, args);

              break;

            case RowAction.Create:
              this._rowCreating.raiseEvent(this, args);

              break;

            case RowAction.Update:
              this._rowUpdating.raiseEvent(this, args);

              break;

            case RowAction.Delete:
              this._rowDeleting.raiseEvent(this, args);

              break;
          }

          return !args.cancel;
        }
      }
      /**
      * Raises the corresponding notification event after a row action is performed.
      * @private
      */

    }, {
      key: "onRowAction",
      value: function onRowAction(row, action, rowData, oldValues, newValues) {
        var _this12 = this;

        if (this.effectiveModel) {
          if (rowData == null && action != RowAction.Delete) rowData = this.effectiveModel.getRowData(row);
          var args = new RowModifiedEventArgs(row, action, rowData, oldValues, newValues);

          switch (action) {
            case RowAction.Select:
              this._rowSelected.raiseEvent(this, args);

              break;

            case RowAction.Create:
              this.queueEvent(function () {
                return _this12._rowCreated.raiseEvent(_this12, args);
              });
              break;

            case RowAction.Update:
              this._rowUpdated.raiseEvent(this, args);

              break;

            case RowAction.Delete:
              this._rowDeleted.raiseEvent(this, args);

              break;

            case RowAction.Render:
              this._rowRendered.raiseEvent(this, args);

              break;
          }
        }
      }
    }, {
      key: "onCellAction",
      value: function onCellAction(row, column, value, displayValue) {
        this.objectButtonClick.raiseEvent(this, new CellEventArgs(row, column, value, displayValue));
      }
      /**
      * Adds an event to the queued events that will be raised after the grid finished repainting.
      * @private
      */

    }, {
      key: "queueEvent",
      value: function queueEvent(callback) {
        this.queuedEvents.push(callback);
      }
      /**
      * Raises all queued events.
      * @private
      */

    }, {
      key: "raiseQueuedEvents",
      value: function raiseQueuedEvents() {
        this.queuedEvents.forEach(function (e) {
          return e();
        });
        this.queuedEvents = [];
      }
      /**
      * Raises the rowCommand event.
      * @private
      */

    }, {
      key: "onRowCommand",
      value: function onRowCommand(commandName, control, row) {
        this.disposeActiveEditor();
        var rowData = this.effectiveModel.getRowData(row);
        var args = new CommandEventArgs(commandName, control, row, rowData);

        this._rowCommand.raiseEvent(this, args);

        if (!args.cancel) {
          if (commandName === "Delete") {
            DeleteCommand.execute(this, args);
          }
        }
      }
      /**
       * Raised when a row data is loading.
       * @event rowLoading
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowLoading",
      get: function get() {
        return this._rowLoading;
      }
      /**
       * Raised when a row is rendered.
       * @event rowRendered
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowRendered",
      get: function get() {
        return this._rowRendered;
      }
      /**
       * Raised before a row is selected.
       * @event rowSelecting
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowSelecting",
      get: function get() {
        return this._rowSelecting;
      }
      /**
       * Raised when a row is selected.
       * @event rowSelected
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowSelected",
      get: function get() {
        return this._rowSelected;
      }
      /**
       * Raised before a new row is created.
       * @event rowCreating
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowCreating",
      get: function get() {
        return this._rowCreating;
      }
      /**
       * Raised when a new row is created.
       * @event rowCreated
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowCreated",
      get: function get() {
        return this._rowCreated;
      }
      /**
       * Raised before a row is deleted.
       * @event rowDeleting
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowDeleting",
      get: function get() {
        return this._rowDeleting;
      }
      /**
       * Raised when a row is deleted.
       * @event rowDeleted
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowDeleted",
      get: function get() {
        return this._rowDeleted;
      }
      /**
       * Raised before a row is updated.
       * @event rowUpdating
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowUpdating",
      get: function get() {
        return this._rowUpdating;
      }
      /**
       * Raised when a row is updated.
       * @event rowUpdated
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowUpdated",
      get: function get() {
        return this._rowUpdated;
      }
      /**
       * Raised before a cell is selected.
       * @event cellSelecting
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellSelecting",
      get: function get() {
        return this._cellSelecting;
      }
      /**
      * Raises the onCellSelecting event.
      * @private
      */

    }, {
      key: "onCellSelecting",
      value: function onCellSelecting(cell) {
        var args = new CellValidateEventArgs(cell.row, cell.column);

        this._cellSelecting.raiseEvent(this, args);

        return !args.cancel;
      }
      /**
       * Raised when a cell is selected.
       * @event cellSelected
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellSelected",
      get: function get() {
        return this._cellSelected;
      }
      /**
      * Raises the cellSelected event.
      * @private
      */

    }, {
      key: "onCellSelected",
      value: function onCellSelected(cell) {
        var args = new CellEventArgs(cell.row, cell.column);

        this._cellSelected.raiseEvent(this, args);
      }
      /**
       * Raised before a cell is focused.
       * @event cellFocusing
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellFocusing",
      get: function get() {
        return this._cellFocusing;
      }
      /**
      * Raises the cellFocusing event.
      * @private
      */

    }, {
      key: "onCellFocusing",
      value: function onCellFocusing(cell) {
        if (this.stopEvents) return true;
        var args = new CellValidateEventArgs(cell.row, cell.column);

        this._cellFocusing.raiseEvent(this, args);

        return !args.cancel;
      }
      /**
       * Raised when a cell is focused.
       * @event cellFocused
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellFocused",
      get: function get() {
        return this._cellFocused;
      }
      /**
      * Raises the cellFocused event.
      * @private
      */

    }, {
      key: "onCellFocused",
      value: function onCellFocused(cell) {
        if (this.stopEvents) return true;
        var args = new CellEventArgs(cell.row, cell.column);

        this._cellFocused.raiseEvent(this, args);
      }
      /**
      * Raises the customDrawCell event.
      * @private
      */

    }, {
      key: "onCustomDrawCell",
      value: function onCustomDrawCell(row, column, defaultContent) {
        var args = new CellCustomDrawEventArgs(row, column, defaultContent);

        this._customDrawCell.raiseEvent(this, args);

        return args.content || args.defaultContent;
      }
      /**
       * Raised when a cell's contents are about to be rendered, to allow custom drawing.
       * @event customDrawCell
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellCustomDrawEventArgs} args
       */

    }, {
      key: "customDrawCell",
      get: function get() {
        return this._customDrawCell;
      }
      /**
      * Raises the customDrawHeader event.
      * @private
      */

    }, {
      key: "onCustomDrawHeader",
      value: function onCustomDrawHeader(row, column, defaultContent) {
        var args = new CellCustomDrawEventArgs(row, column, defaultContent);

        this._customDrawHeader.raiseEvent(this, args);

        return args.content || args.defaultContent;
      }
      /**
       * Raised when a header cell's contents are about to be rendered, to allow custom drawing.
       * @event customDrawHeader
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellCustomDrawEventArgs} args
       */

    }, {
      key: "customDrawHeader",
      get: function get() {
        return this._customDrawHeader;
      }
      /**
       * Raised when a command is executed on a row.
       * @event rowCommand
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowCommand",
      get: function get() {
        return this._rowCommand;
      }
      /**
       * Raised when the data type of a cell in a DynamicType column has to be resolved.
       * @event resolveCellDataType
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellResolveEventArgs} args
       */

    }, {
      key: "resolveCellDataType",
      get: function get() {
        return this._resolveCellDataType;
      }
      /**
      * Raised when the value of a cell in a DynamicType column is retrieved.
      * @event getCellValue
      * @type {EventDispatcher}
      * @property {Grid} sender
      * @property {CellResolveEventArgs} args
      */

    }, {
      key: "getCellValue",
      get: function get() {
        return this._getCellValue;
      }
      /**
        * Raised when the data type of a cell in a DynamicType column has to be resolved.
        * @event resolveCellDataType
        * @type {EventDispatcher}
        * @property {Grid} sender
        * @property {CellResolveEventArgs} args
        */

    }, {
      key: "resolveCellMetaData",
      get: function get() {
        return this._resolveCellMetaData;
      }
      /**
      * Raised when the value of a cell in a DynamicType column has to be formatted.
      * @event formatCellValue
      * @type {EventDispatcher}
      * @property {Grid} sender
      * @property {CellResolveEventArgs} args
      */

    }, {
      key: "formatCellValue",
      get: function get() {
        return this._formatCellValue;
      }
      /**
      * Raised when an expander button is clicked
      * @private
      */

    }, {
      key: "objectButtonClick",
      get: function get() {
        return this._objectButtonClick;
      }
    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var gridsheet = new CSSStyleSheet();
        gridsheet.replace(css_248z$1);
        shadow.adoptedStyleSheets = [gridsheet];
        commonUi.Picker.applyStyles(shadow);
        var div = document.createElement('div');
        div.style.cssText = this.style.cssText;
        this.style.cssText = "";
        div.id = this.getAttribute("id");
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = new Grid(div);
        view.shadowParent = shadow;
      }
    }]);

    return Grid;
  }(UIControl);

  /**
  * @class Represents a column in a grid control.
  */

  var GridColumn = /*#__PURE__*/function () {
    /**
     * Initializes a new instance of the GridColumn class.
     * @constructor
        * @param {String} [name] The name of the field, displayed in the column.
     * @param {DataType} [dataType] The type of the column.
     * @param {Boolean} [editable] A value indicating whether the cells in this column can be edited.
     */
    function GridColumn(name, dataType, editable) {
      classCallCheck(this, GridColumn);

      if (name) this._name = name;
      if (dataType) this._dataType = dataType;
      this._metaData = new Map();
      this._editable = editable != undefined ? editable : true;
      this._sortable = true;
      this._hidden = false;
    }
    /**
    * Gets or sets the name of the field, displayed in the column.
    * @type {String} 
    * @summary The field name.
    */


    createClass(GridColumn, [{
      key: "name",
      get: function get() {
        return this._name;
      },
      set: function set(value) {
        this._name = value;
      }
      /**
      * Gets or sets the type of this column.
      * @type {DataType} 
      * @summary The type.
      */

    }, {
      key: "dataType",
      get: function get() {
        return this._dataType;
      },
      set: function set(value) {
        this._dataType = value;
      }
      /**
      * Gets or sets the metadata, associated with this column.
      * @type {Map} 
      * @summary The metadata.
      */

    }, {
      key: "metaData",
      get: function get() {
        return this._metaData;
      },
      set: function set(value) {
        this._metaData = value;
      }
      /**
      * Gets or sets the text, diplayed in the header of this column.
      * @type {String} 
      * @summary The display text.
      */

    }, {
      key: "caption",
      get: function get() {
        if (this._dataType == CommandType) return "";
        return this._caption != undefined ? this._caption : this._name;
      },
      set: function set(value) {
        this._caption = value;
      }
      /**
      * Gets or sets a value, indicating whether the cells in this column can be edited.
      * @type {Boolean}
      * @summary True if the cells in this column can be edited, otherwise false.
      */

    }, {
      key: "editable",
      get: function get() {
        if (this._dataType == CommandType) return false;
        return this._editable;
      },
      set: function set(value) {
        this._editable = value;
      }
      /**
      * Gets or sets a value, indicating whether this column can be sorted.
      * @type {Boolean} 
      * @summary True if the column can be sorted, otherwise false.
      */

    }, {
      key: "sortable",
      get: function get() {
        if (this._dataType == CommandType) return false;
        return this._sortable;
      },
      set: function set(value) {
        this._sortable = value;
      }
      /**
      * Gets or sets a value, indicating whether this column is hidden.
      * @type {Boolean} 
      * @summary True if the column is hidden, otherwise false.
      */

    }, {
      key: "hidden",
      get: function get() {
        return this._hidden;
      },
      set: function set(value) {
        this._hidden = value;
      }
    }]);

    return GridColumn;
  }();

  function _createSuper$4(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$4(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$4() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Represents the grid model of the PropertyGrid control.
  * @private
  */

  var PropertyGridModel = /*#__PURE__*/function (_ArrayModel) {
    inherits(PropertyGridModel, _ArrayModel);

    var _super = _createSuper$4(PropertyGridModel);

    /**
     * Initializes a new instance of the PropertyGridModel class.
     * @constructor
     * @param {Array} values The array to use as a backing store.
     * @param {Map} meta The meta data dictionary.
     */
    function PropertyGridModel(values, meta) {
      classCallCheck(this, PropertyGridModel);

      var columns = [];
      var column1 = new GridColumn("name");
      column1.dataType = StringType;
      column1.metaData = meta;
      column1.editable = false;
      columns.push(column1);
      var column2 = new GridColumn("value");
      column2.dataType = DynamicType;
      column2.metaData = meta;
      columns.push(column2);
      var column3 = new GridColumn("category");
      column3.dataType = StringType;
      column3.metaData = meta;
      column3.hidden = true;
      columns.push(column3);
      return _super.call(this, values, columns, "name");
    }
    /**
    * Gets the cell meta data object.
    * @param {Number} row The row index.
    * @param {Number} column The column index.
    * @returns {Map} A Map instance containing the cell meta data.
    */


    createClass(PropertyGridModel, [{
      key: "cellMetaData",
      value: function cellMetaData(row, column) {
        if (row < this.rowCount) {
          return this.value(row, 1).meta;
        }

        return this._columns[column].metaData;
      }
      /**
      * Gets the cell data type.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {DataType} The data type of the cell.
      */

    }, {
      key: "cellDataType",
      value: function cellDataType(row, column) {
        if (this.columnType(column) == DynamicType) {
          if (row < this.rowCount) {
            var valueObj = this.value(row, column);
            return DynamicType.resolveValueType(valueObj.value, valueObj.meta);
          }
        }

        return this.columnType(column);
      }
      /**
      * Gets the value at the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {Object} The value.
      */

    }, {
      key: "value",
      value: function value(row, column) {
        var columnName = this._columns[column].name;

        if (row < this.rowCount) {
          if (this.columnType(column) == DynamicType) return this._values[row];
          return this._values[row][columnName];
        }

        return undefined;
      }
      /**
      * Gets the display value of the cell in the the specified position.
      * @param {Number} row The row index.
      * @param {Number} column The column index.
      * @returns {String} The display value.
      */

    }, {
      key: "displayValue",
      value: function displayValue(row, column) {
        var value = this.value(row, column);
        var meta = this.cellMetaData(row, column);

        if (this.columnType(column) == DynamicType) {
          return DynamicType.format(value.value, meta);
        } else if (this.columnType(column) == StringType) {
          if (meta.get("displayName") != undefined) return this.columnType(column).format(meta.get("displayName"), meta);
          return this.columnType(column).format(value, meta);
        }

        return this.columnType(column).format(value, meta);
      }
      /**
      * Adds a row to the backing array.
      * @param {Object} [rowData] The values to add.
      * @param {Number} [index] The index at which to insert the data. 
      * If not specified, the data will be appended to the end of the backing array.
      * @remarks Not supported.
      */

    }, {
      key: "addRow",
      value: function addRow(rowData, index) {
        throw new Error("Method not supported.");
      }
      /**
      * Removes the row at the specified index from the backing array.
      * @param {Number} row The row index.
      * @remarks Not supported.
      */

    }, {
      key: "deleteRow",
      value: function deleteRow(row) {
        throw new Error("Method not supported.");
      }
    }]);

    return PropertyGridModel;
  }(ArrayModel);

  function _createSuper$3(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$3(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$3() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides functionality for grid cells that display collection objects.
  * @augments ObjectType
  */

  var CollectionType = /*#__PURE__*/function (_ObjectType) {
    inherits(CollectionType, _ObjectType);

    var _super = _createSuper$3(CollectionType);

    function CollectionType() {
      classCallCheck(this, CollectionType);

      return _super.apply(this, arguments);
    }

    createClass(CollectionType, null, [{
      key: "format",
      value: function format(value, meta) {
        return "[Collection]";
      }
    }]);

    return CollectionType;
  }(ObjectType);

  function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

  function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

  function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

  function _createSuper$2(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$2(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$2() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Represents a content grid in a PropertyGrid control.
  * @augments UIControl
  */

  var PropertyGridContent = /*#__PURE__*/function (_UIControl) {
    inherits(PropertyGridContent, _UIControl);

    var _super = _createSuper$2(PropertyGridContent);

    /**
     * Initializes a new instance of the PropertyGridContent class.
     * @constructor
     * @param {Object} obj The object whose properties will be shown in the grid.
     */
    function PropertyGridContent(obj) {
      var _this;

      classCallCheck(this, PropertyGridContent);

      _this = _super.call(this, null, null, PropertyGridContent);
      _this._defaultWidth = common.Unit.percentage(100);
      _this._defaultHeight = common.Unit.percentage(100);
      _this._selectedObject = obj;
      _this._model = null;
      _this._proxyModel = null;
      _this._metaData = new Map();
      _this._excludedProperties = ["__proto__"];
      _this._allowEdit = true;
      _this._allowCellSelect = true;
      _this._allowScroll = true;
      _this._filter = null;
      _this._sortedColumn = -1;
      _this._sortAscending = true;
      _this.renderer = new GridRenderer();
      _this.renderer.skipHeader = true;
      _this.renderer.grid = assertThisInitialized$1(_this);
      _this._scrollRow = 0;
      _this._columnWidths = null;
      _this._rowHeaderWidth = 17;
      _this._focusedCell = null;
      _this._activeEditor = null;
      _this._tableShouldFocus = false;
      _this._searchString = "";
      _this._scrollBarSize = 16;
      _this.selection = new Selection(assertThisInitialized$1(_this));
      _this.queuedEvents = [];
      _this._expandObject = new controls.EventDispatcher();
      _this._columnSorted = new controls.EventDispatcher();
      _this._groupingChanged = new controls.EventDispatcher();
      _this._rowLoading = new controls.EventDispatcher();
      _this._rowRendered = new controls.EventDispatcher();
      _this._rowExpanding = new controls.EventDispatcher();
      _this._rowExpanded = new controls.EventDispatcher();
      _this._rowCreating = new controls.EventDispatcher();
      _this._rowCreated = new controls.EventDispatcher();
      _this._rowDeleting = new controls.EventDispatcher();
      _this._rowDeleted = new controls.EventDispatcher();
      _this._rowUpdating = new controls.EventDispatcher();
      _this._rowUpdated = new controls.EventDispatcher();
      _this._rowSelecting = new controls.EventDispatcher();
      _this._rowSelected = new controls.EventDispatcher();
      _this._cellSelecting = new controls.EventDispatcher();
      _this._cellSelected = new controls.EventDispatcher();
      _this._cellFocusing = new controls.EventDispatcher();
      _this._cellFocused = new controls.EventDispatcher();

      _this.scrollHandler = function (e) {
        return _this.onScroll(e);
      };

      _this.mouseWheelHandler = function (e) {
        return _this.onMouseWheel(e);
      };

      return _this;
    }

    createClass(PropertyGridContent, [{
      key: "wrapper",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-content-inner-wrapper");
      }
      /**
      * Returns a reference to the grid header DOM element.
      * @type {HTMLDivElement} The header element.
      */

    }, {
      key: "header",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-header");
      }
      /**
      * Returns a reference to the grid data table DOM element.
      * @returns {HTMLDivElement} The data table element.
      */

    }, {
      key: "dataTable",
      get: function get() {
        return this._element.querySelector(".mfdv-grid-data-table");
      }
      /**
      * Returns the array of DOM elements of the visible rows.
      * @returns {Array} An array of row DOM elements.
      * @private
      */

    }, {
      key: "visibleRows",
      get: function get() {
        return this.renderer.visibleRows;
      }
      /**
      * Returns the array of DOM elements of the visible cells.
      * @returns {Array} A two-dimensional array of cell DOM elements.
      * @private
      */

    }, {
      key: "visibleCells",
      get: function get() {
        return this.renderer.visibleCells;
      }
      /**
      * Control.detach override.
      */

    }, {
      key: "detach",
      value: function detach() {
        this.scroll.removeEventListener('scroll', this.scrollHandler);
        window.removeEventListener('resize', this.resizeHandler);
        document.removeEventListener('mousewheel', this.mouseWheelHandler);
        document.removeEventListener('DOMMouseScroll', this.mouseWheelHandler);
        document.removeEventListener('MozMousePixelScroll', this.mouseWheelHandler);

        _get$1(_getPrototypeOf$1(PropertyGridContent.prototype), "detach", this).call(this);
      }
    }, {
      key: "rowHeaderMouseDown",
      value: function rowHeaderMouseDown(e) {
        if (e.button === 2) return;
        e.preventDefault();
        this.focusedCell = null;
        var index = parseInt(e.target.dataset["row"]);
        var selection = this.selection.rows;
        var row = this.getRowKey(index);

        if (e.shiftKey && selection.length) {
          var sindex = this.getKeyRow(selection[0]);
          var s = Math.min(sindex, index);
          var e = Math.max(sindex, index);
          selection = [];

          for (var i = s; i <= e; i++) {
            selection.push(this.getRowKey(i));
          }

          this.setRowSelection(selection);
        } else if (e.ctrlKey) {
          if (!selection.includes(row)) selection.push(row);else selection.splice(selection.indexOf(row), 1);
          this.setRowSelection(selection);
        } else {
          this.setRowSelection([row]);
        }
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach(element) {
        var _this2 = this;

        this.generateData();
        if (element) this._element = element;
        this.renderer.renderGrid();
        var headerHeight = controls.DomUtils.getBounds(this.header).height;
        var sbSize = controls.DomUtils.getScrollbarWidth();

        var wrapper = this._element.querySelector(".mfdv-grid-content-wrapper");

        wrapper.style.right = sbSize + "px";

        var ctop = this._element.querySelector(".mfdv-grid-scroll-corner-top");

        ctop.style.width = sbSize + "px";
        ctop.style.height = headerHeight + "px";
        this.scroll = this._element.querySelector(".mfdv-grid-scroll-wrapper");
        this.scroll.style.width = sbSize + "px";
        this.scroll.style.marginTop = headerHeight + "px";
        this.calcScrollFix();
        this.updateScrollRange();
        this.scroll.addEventListener('scroll', this.scrollHandler);
        this.initColumnWidths();

        this.resizeHandler = function (e) {
          return _this2.onResize(e);
        };

        window.addEventListener('resize', this.resizeHandler);

        this._element.addEventListener('wheel', this.mouseWheelHandler);

        _get$1(_getPrototypeOf$1(PropertyGridContent.prototype), "attach", this).call(this);
      }
      /**
      * Called before the grid contents are rendered by the current renderer.
      * @private
      */

    }, {
      key: "onBeforeRender",
      value: function onBeforeRender() {
        this.disposeContextMenu();
        this.disposeActiveEditor();
        this._tableShouldFocus = document.activeElement === this.dataTable || controls.DomUtils.isChildOf(document.activeElement, this.dataTable);
      }
      /**
      * Called after the grid contents are rendered by the current renderer.
      * @private
      */

    }, {
      key: "onAfterRender",
      value: function onAfterRender() {
        var _this3 = this;

        var model = this.effectiveModel;

        if (model) {
          var _loop = function _loop(c) {
            cells = toConsumableArray(_this3._element.querySelectorAll(".mfdv-grid-cell[data-column='" + c + "']"));
            cells.forEach(function (cell) {
              cell.addEventListener("click", function (e) {
                _this3.tableCellClicked(e);
              });

              if (c == 0) {
                cell.addEventListener("mouseover", function (e) {
                  _this3.headerMouseOver(e);
                });
                cell.addEventListener("mouseleave", function (e) {
                  _this3.headerMouseLeave(e);
                });
                cell.addEventListener("mousedown", function (e) {
                  _this3.columnHeaderMouseDown(e);
                });
                cell.addEventListener("contextmenu", function (e) {
                  _this3.rowHeaderContextMenu(e);
                });
              }
            });
          };

          for (var c = 0; c < model.columnCount; c++) {
            var cells;

            _loop(c);
          }

          this.setColumnWidth(this.getColumnWidth(0));

          var table = this._element.querySelector(".mfdv-grid-data-table");

          var rowHeaders = toConsumableArray(table.querySelectorAll(".mfdv-grid-row-header"));

          rowHeaders.forEach(function (r) {
            r.addEventListener("mousedown", function (e) {
              _this3.rowHeaderMouseDown(e);
            });
            r.addEventListener("contextmenu", function (e) {
              _this3.rowHeaderContextMenu(e, true);
            });
          });

          var table = this._element.querySelector(".mfdv-grid-data-table");

          table.addEventListener("keydown", function (e) {
            _this3.tableKeyDown(e, model);
          });
          table.addEventListener("keyup", function (e) {
            _this3.tableKeyUp(e, model);
          });
        }

        this.rowsCount = this.visibleRows.length;
        this.rowHeight = this.rowsCount ? controls.DomUtils.getBounds(this.dataTable.children[0]).height : 0;
        if (this.scrollRangeInvalid) this.updateScrollRange();
        if (this._tableShouldFocus) this.dataTable.focus();

        if (this.focusedCell != null && this.isRowVisible(this.focusedCell.row)) {
          this.scrollFix(this.focusedCell.row - this.scrollRow);
          if (this.allowCellSelect) this.focusedCell.focus();
        }
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        _get$1(_getPrototypeOf$1(PropertyGridContent.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(this._element, "mfdv-grid");
        var grid = this._element;
        var scroll = document.createElement("div");
        scroll.className = "mfdv-grid-scroll-wrapper";
        grid.appendChild(scroll);
        var scrollSpacer = document.createElement("div");
        scroll.appendChild(scrollSpacer);
        var scrollCorner = document.createElement("div");
        scrollCorner.className = "mfdv-grid-scroll-corner-top";
        scroll.appendChild(scrollCorner);
        var scrollCorner = document.createElement("div");
        scrollCorner.className = "mfdv-grid-scroll-corner-bottom";
        scroll.appendChild(scrollCorner);
        var body = document.createElement("div");
        body.className = "mfdv-grid-content-wrapper";
        var wrap = document.createElement("div");
        wrap.className = "mfdv-grid-content-inner-wrapper";
        body.appendChild(wrap);
        grid.appendChild(body);
        return this._element;
      }
      /**
      * Repaints the grid contents.
      * @param {Boolean} [selected] True to repaint only the selected rows.
      */

    }, {
      key: "refresh",
      value: function () {
        var _refresh = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(selected) {
          return regenerator.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  return _context.abrupt("return", new Promise(function (resolve, reject) {
                    var _this4 = this;

                    this.isRepainting = true;
                    if (selected) this.renderer.refreshRows(this.selectedRowIndices[0], this.selectedRowIndices.length - 1);else this.invalidateDom();
                    controls.DomUtils.waitFor(function () {
                      return _this4.isRepainting == false;
                    }, function () {
                      resolve();
                    });
                  }.bind(this)));

                case 1:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function refresh(_x) {
          return _refresh.apply(this, arguments);
        }

        return refresh;
      }()
      /**
      * Sets the focus to the cell at the specified position.
      * @param {Number} row The cell row.
      * @param {Number} column The cell column.
      * @param {Boolean} [moveBackwards] True to move backwards.
      * @remarks If the cell at the specified position is not editable, the focus is set 
      * to the next editable cell, if such exists.
      */

    }, {
      key: "focusCell",
      value: function focusCell(row, column, moveBackwards) {
        this.moveFocusedCell(row, column, moveBackwards);
      }
      /**
      * Selects the cell at the specified position.
      * @param {Number} row The cell row.
      * @param {Number} column The cell column.
      */

    }, {
      key: "selectCell",
      value: function selectCell(row, column) {
        this.selection.cells = [{
          row: this.getRowKey(row),
          column: column
        }];
      }
      /**
      * Selects the rows in the specified range.
      * @param {Number} index The start index of the range to select.
      * @param {Number} [count] The length of the range.
      */

    }, {
      key: "selectRows",
      value: function selectRows(index, count) {
        if (index === undefined || index == null) return; //this.selection.rows = [];
        //	this.bringIntoView(index).then(() => {

        var selection = [];

        for (var i = index; i < index + (count || 1); i++) {
          selection.push(this.getRowKey(i));
        }

        this.setRowSelection(selection); //	});
      }
      /**
      * Gets the indices of selected rows.
      * @returns {Array} An array of indices.
      */

    }, {
      key: "selectedRowIndices",
      get: function get() {
        var _this5 = this;

        if (this.selection.cells.length) return [this.getKeyRow(this.selection.cells[0].row)];
        var indices = [];
        this.selection.rows.forEach(function (r) {
          indices.push(_this5.getKeyRow(r));
        });
        return indices;
      }
      /**
      * Gets the selected cells.
      * @type {Array} 
      * @summary An array of GridCell instances.	
      */

    }, {
      key: "selectedCells",
      get: function get() {
        if (this.selection.cells.length) {
          var row = this.getKeyRow(this.selection.cells[0].row);
          return [new GridCell(this, row, this.selection.cells[0].column)];
        }

        return [];
      }
      /**
      * Invalidates the current renderer.
      * @private
      */

    }, {
      key: "invalidateDom",
      value: function invalidateDom() {
        this.renderer.invalidate();
      }
      /**
      * Repaints a range of rows.
      * @param {Number} index The start index of the row range to repaint.
      * @param {Number} [count] The length of the range.
      */

    }, {
      key: "refreshRows",
      value: function () {
        var _refreshRows = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee2(index, count) {
          return regenerator.wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  return _context2.abrupt("return", new Promise(function (resolve, reject) {
                    var _this6 = this;

                    var model = this.effectiveModel;

                    if (model) {
                      this.isRepainting = true;
                      this.renderer.refreshRows(index, count || 1);
                      controls.DomUtils.waitFor(function () {
                        return _this6.isRepainting == false;
                      }, function () {
                        resolve();
                      });
                    } else reject("Model is undefined.");
                  }.bind(this)));

                case 1:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2, this);
        }));

        function refreshRows(_x2, _x3) {
          return _refreshRows.apply(this, arguments);
        }

        return refreshRows;
      }()
    }, {
      key: "addRow",
      value: function addRow() {
        if (this.onRowValidateAction(this.model.rowCount, RowAction.Create)) {
          this.onRowAction(this.model.rowCount, RowAction.Create);
        }
      }
    }, {
      key: "removeRowRange",
      value: function removeRowRange(index, count) {
        var model = this.effectiveModel;

        if (model) {
          var i = index + count - 1;

          while (i >= index) {
            if (this.onRowValidateAction(i, RowAction.Delete)) {
              this.generateData();
              this.onRowAction(-1, RowAction.Delete, null, null);
            }

            i--;
          }

          this.scrollRangeInvalid = true;
        }
      }
      /**
      * Sorts by the specified column and sort direction.
      * @param {Number} index The index of the column to sort by, or null to clear the sorting.
      * @param {Boolean} [sortAscending] True to sort ascending, otherwise false.
      */

    }, {
      key: "sortByColumn",
      value: function sortByColumn(index, sortAscending) {
        if (index == null) {
          this.sortedColumn = -1;
          return;
        }

        if (this.sortedColumn == index) {
          this.sortAscending = sortAscending !== undefined ? sortAscending : !this.sortAscending;
        } else {
          this.sortedColumn = index;
          this.sortAscending = sortAscending !== undefined ? sortAscending : true;
        }
      }
      /**
      * Groups by the specified column.
      * @param {Number} index The index of the column to group by, or null to clear the grouping.
      */

    }, {
      key: "groupByColumn",
      value: function groupByColumn(index) {
        if (index == null) {
          this.groupColumn = -1;
          return;
        }

        if (this.groupColumn != index) {
          this.groupColumn = index;
        }
      }
      /**
      * Calculates the scroll fix amount.
      * @private
      */

    }, {
      key: "calcScrollFix",
      value: function calcScrollFix() {
        this.scroll.style.height = this.contentHeight + "px";
        this.scrollFixAmount = this.rowHeight - this.contentClientHeight % this.rowHeight;
      }
      /**
       * Updates the scroll range based on current rows count and height.
       * @private
       */

    }, {
      key: "updateScrollRange",
      value: function updateScrollRange() {
        var model = this.effectiveModel;

        if (model) {
          var scrollRange = this.rowHeight * model.rowCount - this._scrollBarSize;
          this.scroll.children[0].style.height = scrollRange + "px";
          this.scrollIncrement = this.rowHeight;
          this.scrollRangeInvalid = false;
        }
      }
      /**
      * Sets equal column widths in pixels based on flex calculations.
      * @private
      */

    }, {
      key: "initColumnWidths",
      value: function initColumnWidths() {
        if (!this._columnWidths) {
          var w = this._element.parentNode.parentNode.parentNode.offsetWidth - 40;
          this._columnWidths = new Array(2);
          if (this._collectionObject) this.setColumnWidth(30);else this.setColumnWidth(w / 2);
        }

        controls.DomUtils.forceRedraw(this.element);
      }
      /**
       * For internal use only.
       * @private
       */

    }, {
      key: "resizeColumn",
      value: function resizeColumn(clientX, column) {
        var dx = clientX - controls.DomUtils.getBounds(this.visibleCells[0][0]).left();
        this.setColumnWidth(dx);
      } // Properties

      /**
       * Gets or sets the effective data model of this grid.
       * @type {GridModel} 
       * @summary The model.
       */

    }, {
      key: "model",
      get: function get() {
        return this.effectiveModel;
      },
      set: function set(value) {
        if (this._model != value) {
          if (this.focusedCell) {
            this.focusedCell.invalidateKey();
          }

          this._proxyModel = null;
          this._model = value;

          if (this.loaded) {
            this.scrollRangeInvalid = true;
            this.invalidateDom();
          }
        }
      }
    }, {
      key: "getAllPropertyDescriptors",
      value: function getAllPropertyDescriptors(obj) {
        if (!obj) {
          return Object.create(null);
        } else {
          var proto = Object.getPrototypeOf(obj);
          return _objectSpread(_objectSpread({}, this.getAllPropertyDescriptors(proto)), Object.getOwnPropertyDescriptors(obj));
        }
      }
    }, {
      key: "selectedObject",
      get: function get() {
        return this._selectedObject;
      },
      set: function set(value) {
        this._selectedObject = value;
        this.generateData();
      }
    }, {
      key: "generateData",
      value: function generateData(values) {
        var _this7 = this;

        var values = [];
        var props = this.getAllPropertyDescriptors(this.selectedObject);
        Object.entries(props).map(function (d) {
          var propName = d[0].toString();
          var valueObj = d[1].value;
          if (valueObj instanceof Function) return;
          if (_this7._excludedProperties.indexOf(propName) > -1) return;
          if (!_this7.showAllProperties && !_this7.parent.metaData.has(propName)) return;
          var meta = new Map(Object.entries(_this7.parent.metaData.get(propName) || {}));

          if (!_this7.editReadonlyProperties) {
            if (!(d[1].set instanceof Function) && meta.get("dataType") != CollectionType) {
              if (_this7.showReadonlyProperties) {
                if (!_this7._collectionObject) meta.set("readonly", true);
              } else return;
            }
          }

          if (meta.get("exclude") == true) return;
          var rowData = {
            id: values.length,
            name: propName,
            value: _this7.selectedObject[propName],
            category: meta.get("category"),
            meta: meta
          };

          var valid = _this7.onRowValidateAction(values.length, RowAction.Load, rowData, null, null);

          if (valid) {
            values.push(rowData);
          }
        });
        this.model = new PropertyGridModel(values, this._metaData);
      }
      /**
      * Gets the metadata, associated with this grid.
      * @returns {Map} The metadata.
      */

    }, {
      key: "metaData",
      get: function get() {
        return this._metaData;
      }
      /**
      * Sets the metadata, associated with this grid.
      * @param {Map} value The metadata.
      */
      ,
      set: function set(value) {
        this._metaData = value;
      }
      /**
      * Gets a value indicating whether to enumerate the properties that don't have setters.
      * @type {Boolean} 
      * @summary True to enumerate read-only properties, otherwise false.
      */

    }, {
      key: "showAllProperties",
      get: function get() {
        return this._collectionObject || this.parent.showAllProperties;
      }
      /**
      * Gets a value indicating whether to enumerate the properties that don't have setters.
      * @type {Boolean} 
      * @summary True to enumerate read-only properties, otherwise false.
      */

    }, {
      key: "showReadonlyProperties",
      get: function get() {
        return this._collectionObject || this.parent.showReadonlyProperties;
      }
      /**
      * Gets a value indicating whether properties that don't have setters can be edited.
      * @type {Boolean} 
      * @summary True if read-only properties can be edited, otherwise false.
      */

    }, {
      key: "editReadonlyProperties",
      get: function get() {
        return this.parent.editReadonlyProperties;
      }
      /**
       * Refreshes the grid after external modifications to the grid model.
       */

    }, {
      key: "rebind",
      value: function rebind() {
        this.scrollRow = 0;
        var model = this._model;
        this.model = null;
        this.model = model;
      }
    }, {
      key: "effectiveModel",
      get: function get() {
        this.ensureProxyModel();
        if (this._proxyModel != null) return this._proxyModel;
        return this._model;
      }
    }, {
      key: "ensureProxyModel",
      value: function ensureProxyModel() {
        if (this._proxyModel == null && this._model != null) {
          if (this._sortedColumn > -1 || this._groupColumn > -1 || this._filter != null) {
            this._proxyModel = new ProxyModel(this._model);
            this._proxyModel.filter = this._filter;
            this._proxyModel.sortedColumn = this._sortedColumn;
            this._proxyModel.sortAscending = this._sortAscending;
            this._proxyModel.groupColumn = this._groupColumn;
          }
        }
      }
      /**
       * Gets or sets a value, indicating whether inplace editing is enabled. 
       * @type {Boolean} 
       * @summary True if inplace editing is enabled, otherwise false.
       */

    }, {
      key: "allowEdit",
      get: function get() {
        return this._allowEdit;
      },
      set: function set(value) {
        if (this._allowEdit != value) {
          this._allowEdit = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether single cell selection is enabled.
       * @type {Boolean} 
       * @summary True if single cell selection is enabled, otherwise false.
       */

    }, {
      key: "allowCellSelect",
      get: function get() {
        return this._allowCellSelect;
      },
      set: function set(value) {
        if (this._allowCellSelect != value) {
          this._allowCellSelect = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether scrolling is enabled. 
       * @type {Boolean} 
       * @summary True if inplace scrolling is enabled, otherwise false.
       */

    }, {
      key: "allowScroll",
      get: function get() {
        return this._allowScroll;
      },
      set: function set(value) {
        if (this._allowScroll != value) {
          this._allowScroll = value;
        }
      }
    }, {
      key: "filter",
      get: function get() {
        return this._filter;
      },
      set: function set(value) {
        if (this._filter != value) {
          this._proxyModel = null;
          this._filter = value;
          this.scrollRangeInvalid = true;
          this.invalidateDom();
        }
      }
      /**
       * Gets or sets the index of the column, by which the data is sorted.
       * @type {Number} 
       * @summary The column index, or -1 if no sorting is applied to the grid.
       */

    }, {
      key: "sortedColumn",
      get: function get() {
        return this._sortedColumn;
      },
      set: function set(value) {
        if (this._sortedColumn != value) {
          this._proxyModel = null;
          this._sortedColumn = value;
          this.renderer.onSort();
          this.columnSorted.raiseEvent(this, {
            column: this._sortedColumn,
            sortAscending: this._sortAscending
          });
        }
      }
      /**
       * Gets or sets a value, indicating whether the sorting is in Ascending order.
       * @type {Boolean} 
       * @summary True if the sorting is in Ascending order, otherwise false.
       */

    }, {
      key: "sortAscending",
      get: function get() {
        return this._sortAscending;
      },
      set: function set(value) {
        if (this._sortAscending != value) {
          this._proxyModel = null;
          this._sortAscending = value;

          if (this._sortedColumn > -1) {
            this.renderer.onSort();
            this.columnSorted.raiseEvent(this, {
              column: this._sortedColumn,
              sortAscending: this._sortAscending
            });
          }
        }
      }
      /**
       * Gets the index of the column, by which the data is grouped.
       * @returns {Number} The column index, or -1 if no grouping is applied to the grid.
       * @private
       */

    }, {
      key: "groupColumn",
      get: function get() {
        return this._groupColumn;
      },
      set: function set(value) {
        if (this._groupColumn != value) {
          this._proxyModel = null;
          var oldGrouping = this._groupColumn;
          this._groupColumn = value;
          this.scrollRangeInvalid = true;
          this.renderer.onSort();
          this.groupingChanged.raiseEvent(this, {
            newValue: this._groupColumn,
            oldValue: oldGrouping
          });
        }
      }
      /**
      * Gets or sets the index of the first visible row. 
      * @type {Number} 
      * @summary The row index.
      */

    }, {
      key: "scrollRow",
      get: function get() {
        return this._scrollRow;
      },
      set: function set(value) {
        if (this._scrollRow != value) {
          if (value > -1 && value < this.model.rowCount) this._scrollRow = value;

          if (this.loaded) {
            this.scrollToRow(this._scrollRow);
            this.renderer.onScroll();
          }
        }
      } // Event handlers

    }, {
      key: "onScroll",
      value: function onScroll(e) {
        if (!this.allowScroll) {
          e.preventDefault();
          return false;
        }

        var scrollPos = this.scroll.scrollTop;
        var row = Math.round(scrollPos / this.scrollIncrement);
        this.scrollRow = row;
      }
    }, {
      key: "headerMouseOver",
      value: function headerMouseOver(e) {
        if (typeof e.target.dataset.column !== "undefined" && e.clientX > controls.DomUtils.getBounds(e.target).right() - 20) e.target.style.cursor = "col-resize";else e.target.style.cursor = "auto";
      }
    }, {
      key: "headerMouseLeave",
      value: function headerMouseLeave(e) {
        e.target.style.cursor = "auto";
      }
    }, {
      key: "columnHeaderMouseDown",
      value: function columnHeaderMouseDown(e) {
        var _this8 = this;

        var c = parseInt(e.currentTarget.dataset.column);

        if (e.clientX > controls.DomUtils.getBounds(e.currentTarget).right() - 20) {
          e.preventDefault();

          var resizeHandler = function resizeHandler(e) {
            return _this8.resizeColumn(e.clientX, c);
          };

          var resizeEndHandler = function resizeEndHandler() {
            window.removeEventListener("mousemove", resizeHandler);
            window.removeEventListener("mouseup", resizeEndHandler);
          };

          window.addEventListener("mousemove", resizeHandler);
          window.addEventListener("mouseup", resizeEndHandler);
        }
      }
    }, {
      key: "rowHeaderContextMenu",
      value: function rowHeaderContextMenu(e, selection) {
        e.preventDefault();
        var items = [];
        var items = [{
          title: "Clear Property Value" + (selection && this.selectedRowIndices.length > 1 ? "s" : ""),
          dataIndex: selection ? 1 : 0
        }];
        this.disposeContextMenu();
        var b = controls.DomUtils.getBounds(e.currentTarget, this.element);
        this.contextMenu = commonUi.Dialogs.showContextMenu(items, b.topRight(), this.contextMenuCallback.bind(this), this.element, this.theme);
      }
    }, {
      key: "contextMenuCallback",
      value: function contextMenuCallback(item) {
        var _this9 = this;

        if (item) {
          var model = this.effectiveModel;

          if (model) {
            if (item.dataIndex == 0) {
              var row = this.focusedCell.row;
              var meta = this.model.cellMetaData(row, 1);
              if (meta.get("nullable") == false) return;
              var nullValue = meta.has("nullValue") ? meta.get("nullValue") : null;
              StringType.updateValueFromInput(nullValue, this.getCellElement(row, 1), this);
            }

            if (item.dataIndex == 1) {
              var indices = this.selectedRowIndices;
              indices.forEach(function (row) {
                var meta = _this9.model.cellMetaData(row, 1);

                if (meta.get("nullable") == false) return;
                var nullValue = meta.has("nullValue") ? meta.get("nullValue") : null;
                var element = null;
                if (_this9.isRowVisible(row)) element = _this9.getCellElement(row, 1);
                StringType.updateValueFromInput(nullValue, element, _this9, row, 1);
              });
            }
          }

          this.contextMenu.dispose();
        }

        this.contextMenu = null;
      }
      /**
        * Disposes the current context menu.
        */

    }, {
      key: "disposeContextMenu",
      value: function disposeContextMenu() {
        if (this.contextMenu) {
          this.contextMenu.dispose();
          this.contextMenu = null;
        }
      }
    }, {
      key: "tableKeyDown",
      value: function tableKeyDown(e) {
        var keys = [9, 33, 34, 35, 36, 37, 38, 39, 40];
        if (keys.includes(e.keyCode)) e.preventDefault();

        switch (e.keyCode) {
          //Tab
          case 9:
            {
              if (e.shiftKey == true) {
                if (this.focusedItem) {
                  if (this.allowCellSelect) this.moveFocusedCellLeft();else this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column);
                }
              } else {
                if (this.focusedItem) {
                  if (this.allowCellSelect) this.moveFocusedCellRight();else this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
                }
              }

              break;
            }
          //PgUp

          case 33:
            {
              if (this.focusedItem) {
                if (this.focusedItem.row - this.rowsCount <= 0) this.moveFocusedCell(0, this.focusedItem.column);else {
                  this.moveFocusedCell(this.focusedItem.row - this.rowsCount, this.focusedItem.column);
                  this.scrollToRow(this.focusedItem.row);
                }
              }

              break;
            }
          //PgDown

          case 34:
            {
              if (this.focusedItem) {
                if (this.focusedItem.row + this.rowsCount >= this.lastRowIndex) this.moveFocusedCell(this.lastRowIndex, this.focusedItem.column);else {
                  this.moveFocusedCell(this.focusedItem.row + this.rowsCount, this.focusedItem.column);
                  this.scrollToRow(this.focusedItem.row);
                }
              }

              break;
            }
          //End

          case 35:
            {
              if (e.ctrlKey == true) {
                this.moveFocusedCell(this.lastRowIndex, this.lastFocusableColumn);
                break;
              }

              if (this.focusedItem) {
                this.moveFocusedCell(this.focusedItem.row, this.lastFocusableColumn);
              }

              break;
            }
          //Home

          case 36:
            {
              if (e.ctrlKey == true) {
                this.moveFocusedCell(0, this.firstFocusableColumn);
                break;
              }

              if (this.focusedCell) {
                this.moveFocusedCell(this.focusedItem.row, this.firstFocusableColumn);
              }

              break;
            }
          //ArrowLeft

          case 37:
            {
              if (this.focusedItem) {
                if (this.allowCellSelect) this.moveFocusedCellLeft();else this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column);
              }

              break;
            }
          //ArrowRight

          case 39:
            {
              if (this.focusedItem) {
                if (this.allowCellSelect) this.moveFocusedCellRight();else {
                  if (this.focusedItem.row < this.lastRowIndex) this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
                }
              }

              break;
            }
          //ArrowUp

          case 38:
            {
              if (this.focusedItem) {
                if (e.ctrlKey == true) {
                  this.moveFocusedCell(0, this.focusedItem.column, true);
                  break;
                }

                if (this.focusedItem.row > 0) this.moveFocusedCell(this.focusedItem.row - 1, this.focusedItem.column, true);
              }

              break;
            }
          //ArrowDown

          case 40:
            {
              if (this.focusedItem) {
                if (e.ctrlKey == true) {
                  this.moveFocusedCell(this.lastRowIndex, this.focusedItem.column);
                  break;
                }

                if (this.focusedItem.row < this.lastRowIndex) this.moveFocusedCell(this.focusedItem.row + 1, this.focusedItem.column);
              }

              break;
            }
        }

        if (this.focusedCell) {
          if (this.focusedCell.column == 0) {
            if (e.key.match(/^[\d\w]$/i)) {
              this._searchString += e.key;
              if (this._clearSearchTimeout) clearTimeout(this._clearSearchTimeout);
              this._clearSearchTimeout = setTimeout(function () {
                this._searchString = "";
              }.bind(this), 200);
              this.autoSearch(this._searchString);
            }
          }
        }
      }
    }, {
      key: "autoSearch",
      value: function autoSearch(searchString) {
        var i = 0;
        var row = 0;

        if (this.focusedCell) {
          var d = this.model.displayValue(this.focusedCell.row, 0).toLowerCase();
          if (d.startsWith(searchString)) row = this.focusedCell.row + 1;else row = this.focusedCell.row;
        }

        while (i < this.model.rowCount) {
          if (row == this.model.rowCount) {
            row = 0;
          }

          if (!this.isGroupRow(row)) {
            var d = this.model.displayValue(row, 0).toLowerCase();

            if (d.startsWith(searchString)) {
              this.focusedCell = new GridCell(this, row, 0);
              if (this.isRepainting) return;
              this.focusedCell.focus();
              return;
            }
          }

          i += 1;
          row += 1;
        }
      }
    }, {
      key: "tableKeyUp",
      value: function tableKeyUp(e) {
        var model = this.effectiveModel; //Ctrl + Pg

        if (e.ctrlKey == true && this.focusedCell) {
          //PgUp
          if (e.keyCode == 33) {
            e.preventDefault();
            this.moveFocusedCell(this.focusedCell.row, 0);
          } //PgDown
          else if (e.keyCode == 34) {
              e.preventDefault();
              this.moveFocusedCell(this.focusedCell.row, model.columnCount - 1);
            }
        }
      }
    }, {
      key: "tableCellClicked",
      value: function tableCellClicked(e) {
        var row = parseInt(e.currentTarget.dataset.row);

        if (!this.allowCellSelect) {
          this.focusedCell = null;
          this.selectRows(row);
          return;
        }

        if (this.focusedCell && e.currentTarget === this.focusedCell.element) return;
        this.focusedCell = new GridCell(this, row, parseInt(e.currentTarget.dataset.column));
        this.focusedCell.focus();
      }
    }, {
      key: "getNextFocusableRow",
      value: function getNextFocusableRow(row, back) {
        if (!this.isGroupRow(row)) {
          if (back) {
            if (row > 0) row--;else return null;
          } else {
            if (row < this.lastRowIndex) row++;else return null;
          }
        }

        while (this.isGroupRow(row)) {
          if (back) {
            if (row > 0) return --row;else return null;
          } else {
            if (row < this.lastRowIndex) return ++row;else return null;
          }
        }

        return row;
      }
      /**
       * Gets the cell at the provided coordinates, if it is focusable, or the nearest focusable cell in the specified direction.
       * @param {Number} row The cell row.
       * @param {Number} column The cell column.
       * @param {Boolean} back True to search backwards.
       * @private
       */

    }, {
      key: "getFocusableCell",
      value: function getFocusableCell(row, column, back) {
        if (!this.effectiveModel) return null;
        var c;
        var count = this.effectiveModel.columnCount;
        if (this.isGroupRow(row)) row = this.getNextFocusableRow(row, back);

        while (true) {
          if (column >= count) {
            column = 0;
            row = this.getNextFocusableRow(row, back);
          }

          if (column < 0) {
            column = count - 1;
            row = this.getNextFocusableRow(row, back);
          }

          if (this.effectiveModel.columnEditable(column) && !this.effectiveModel.columnHidden(column) && !this.cellReadonly(row, column)) {
            c = column;
            break;
          }

          back ? column-- : column++;
        }

        if (row != null && c != null) {
          var nc = {
            row: row,
            column: c
          };
          if (row > -1 && row <= this.lastRowIndex) return nc;
        }

        return null;
      }
    }, {
      key: "moveFocusedCell",
      value: function moveFocusedCell(row, column, back) {
        var _this10 = this;

        if (this.allowCellSelect) {
          var newCell = this.getFocusableCell(row, column, back);

          if (newCell) {
            this.focusedCell = new GridCell(this, newCell.row, newCell.column);

            if (this.isRepainting) {
              return;
            }

            this.focusedCell.focus();
          }
        } else {
          if (this.isRepainting) this.selectRows(row);else this.bringIntoView(row).then(function () {
            _this10.selectRows(row);
          });
        }
      }
    }, {
      key: "moveFocusedCellLeft",
      value: function moveFocusedCellLeft() {
        if (this.focusedCell) this.moveFocusedCell(this.focusedCell.row, this.focusedCell.column - 1, true);
      }
    }, {
      key: "moveFocusedCellRight",
      value: function moveFocusedCellRight() {
        if (this.focusedCell) this.moveFocusedCell(this.focusedCell.row, this.focusedCell.column + 1);
      }
    }, {
      key: "focusedItem",
      get: function get() {
        if (this.focusedCell) return this.focusedCell;
        if (this.selectedRowIndices.length) return {
          row: this.selectedRowIndices[0],
          column: 0
        };
        return null;
      }
    }, {
      key: "firstFocusableColumn",
      get: function get() {
        return 1;
      }
    }, {
      key: "lastFocusableColumn",
      get: function get() {
        return 1;
      }
      /**
       * Gets the DOM element of the cell in the specified coordinates.
       * @param {Number} row The cell row.
       * @param {Number} column The cell column.
       * @returns {HTMLDivElement} the cell's DOM element.
       */

    }, {
      key: "getCellElement",
      value: function getCellElement(row, column) {
        var c = this.visibleCells[column].find(function (c) {
          return +c.dataset.row == row;
          /* - this.scrollRow;*/
        });
        return c;
      }
      /**
       * Gets the DOM element of the specified row.
       * @param {Number} row The row index.
       * @returns {HTMLDivElement} the row's DOM element.
       */

    }, {
      key: "getRowElement",
      value: function getRowElement(row) {
        return this.visibleRows[row - this.scrollRow];
      }
      /**
       * Checks if the row at the specified index is currently visible.
       * @param {Number} row The row index.
       * @returns {Boolean} True if the row is visible, otherwise false.
       */

    }, {
      key: "isRowVisible",
      value: function isRowVisible(row) {
        return this.getCellElement(row, 1) != undefined;
      }
    }, {
      key: "isCellVisible",
      value: function isCellVisible(row, column) {
        return this.isRowVisible(row); // TODO check column too
      }
      /**
      * Scrolls to the specified row.
      * @param {Number} row The row.
      * @private
      */

    }, {
      key: "bringRowIntoView",
      value: function bringRowIntoView(row) {
        var relRow = Math.abs(this.scrollRow - row);

        if (!this.isRowVisible(row)) {
          this.isRepainting = true;

          if (relRow == 1) {
            this.scrollToRow(row);
          } else {
            this.scrollToRow(row - this.rowsCount + 1);
          }
        }

        this.scrollFix(Math.abs(this.scrollRow - row));
      }
      /**
      * Ensures that the specified row is visible.
      * @param {Number} row The row.
      */

    }, {
      key: "bringIntoView",
      value: function () {
        var _bringIntoView = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee3(row) {
          return regenerator.wrap(function _callee3$(_context3) {
            while (1) {
              switch (_context3.prev = _context3.next) {
                case 0:
                  return _context3.abrupt("return", new Promise(function (resolve, reject) {
                    var _this11 = this;

                    var relRow = Math.abs(this.scrollRow - row);

                    if (!this.isRowVisible(row)) {
                      this.isRepainting = true;

                      if (relRow == 1) {
                        this.scrollToRow(row);
                      } else {
                        this.scrollToRow(row - this.rowsCount + 1);
                      }
                    }

                    if (this.isRepainting) {
                      controls.DomUtils.waitFor(function () {
                        return _this11.isRepainting == false;
                      }, function () {
                        _this11.scrollFix(Math.abs(_this11.scrollRow - row));

                        resolve();
                      });
                    } else {
                      resolve();
                    }
                  }.bind(this)));

                case 1:
                case "end":
                  return _context3.stop();
              }
            }
          }, _callee3, this);
        }));

        function bringIntoView(_x4) {
          return _bringIntoView.apply(this, arguments);
        }

        return bringIntoView;
      }()
      /**
      * Applies an additional translate transform to the data table when scrolling 
      * to the first or last row, if the row is partly visible.
      * @param {Number} row The relative row index.
      * @private
      */

    }, {
      key: "scrollFix",
      value: function scrollFix(row) {
        if (row != 0 && row != this.rowsCount - 1) return;
        if (row == 0) this.dataTable.style.transform = "";

        if (row == this.rowsCount - 1) {
          var b = controls.DomUtils.getBounds(this.visibleRows[row]);

          if (b.bottom() > this.contentClientHeight) {
            //if ((this.rowHeight * (row + 1)) > this.contentClientHeight) {
            this.dataTable.style.transform = "translateY(-" + this.scrollFixAmount + "px)";
          } else this.dataTable.style.transform = "";
        }
      }
      /**
      * Checks if the row at the specified index is a group row.
      * @param {Number} row The row index.
      * @private
      */

    }, {
      key: "isGroupRow",
      value: function isGroupRow(row) {
        if (this.effectiveModel instanceof ProxyModel) return this.effectiveModel.isGroupRow(row);
        return false;
      }
      /**
      * Scrolls to the specified row.
      * @param {Number} row The row index.
      * @private
      */

    }, {
      key: "scrollToRow",
      value: function scrollToRow(row) {
        this.scroll.scrollTop = row * this.scrollIncrement;
      }
      /**
      * Gets the active grid cell.
      * @type {GridCell} 
      * @summary the cell.
      */

    }, {
      key: "focusedCell",
      get: function get() {
        return this._focusedCell;
      },
      set: function set(value) {
        if (this._focusedCell == value) return;
        this._focusedCell = value;
      }
      /**
      * Disposes the active grid cell editor.
      */

    }, {
      key: "disposeActiveEditor",
      value: function disposeActiveEditor() {
        if (this._activeEditor != null) {
          var element = this._activeEditor.element || this._activeEditor;
          controls.DomUtils.setCssClass(element.parentNode.firstChild, "mfc-hidden", false);

          if (this._activeEditor.dispose) {
            if (this._activeEditor.onBlur) this._activeEditor.onBlur();

            this._activeEditor.dispose();
          } else {
            this._activeEditor.blur();

            controls.DomUtils.removeNode(this._activeEditor);
          }
        }

        this._activeEditor = null;
      }
      /**
      * Gets the active editor.
      * @type {Object} 
      * @summary The editor.
      */

    }, {
      key: "activeEditor",
      get: function get() {
        return this._activeEditor;
      },
      set: function set(value) {
        this.disposeActiveEditor();
        this._activeEditor = value;

        if (this._activeEditor) {
          var element = this._activeEditor.element || this._activeEditor;
          if (element.nodeName != "BUTTON") controls.DomUtils.setCssClass(element.parentNode.firstChild, "mfc-hidden", true);
          element.focus();
        }
      }
      /**
      * Gets the index of the last grid row.
      * @private
      */

    }, {
      key: "lastRowIndex",
      get: function get() {
        return this.effectiveModel.rowCount - 1;
      }
      /**
      * Gets the height of rows viewport.
      * @type {Number} 
      * @summary The height.
      * @private
      */

    }, {
      key: "contentHeight",
      get: function get() {
        var header = this._element.querySelector(".mfdv-grid-header");

        var h = controls.DomUtils.getBounds(header);
        return this._element.querySelector(".mfdv-grid-content-wrapper").offsetHeight - h.height;
      }
      /**
      * Gets the height of rows viewport minus the horizontal scrollbar height.
      * @type {Number} 
      * @summary The height.
      * @private
      */

    }, {
      key: "contentClientHeight",
      get: function get() {
        var header = this._element.querySelector(".mfdv-grid-header");

        var h = controls.DomUtils.getBounds(header);
        return this._element.querySelector(".mfdv-grid-content-wrapper").clientHeight - h.height;
      }
    }, {
      key: "parent",
      get: function get() {
        return this._parent;
      }
      /**
       * Gets the width of the specified grid column.
       * @param {Number} column The column index.
       * @returns {Number} The width in pixels.
       */

    }, {
      key: "getColumnWidth",
      value: function getColumnWidth(column) {
        if (this._columnWidths) return this._columnWidths[column];
        return null;
      }
      /**
       * Sets the width of the first grid column.
       * @param {Number} width The width in pixels.
       */

    }, {
      key: "setColumnWidth",
      value: function setColumnWidth(width) {
        if (!this.header || width == null) return;
        var w = this._element.parentNode.parentNode.parentNode.offsetWidth - this._rowHeaderWidth * 2 - 2;
        width = Math.max(0, width);
        width = Math.min(w - this._rowHeaderWidth, width);

        var cells = toConsumableArray(this._element.querySelectorAll(".mfdv-grid-cell[data-column='0']"));

        var _iterator = _createForOfIteratorHelper(cells),
            _step;

        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var cell = _step.value;
            cell.style.width = width + "px";
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }

        var cells = toConsumableArray(this._element.querySelectorAll(".mfdv-grid-cell[data-column='1']"));

        var _iterator2 = _createForOfIteratorHelper(cells),
            _step2;

        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var cell = _step2.value;
            cell.style.width = w - width + "px";
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }

        this._columnWidths[0] = width;
        this._columnWidths[1] = w - width;
      }
      /**
       * Sets selected rows after raising selection events.
       * @private
       */

    }, {
      key: "setRowSelection",
      value: function setRowSelection(value) {
        this.disposeActiveEditor();
        var s = [];

        for (var i = 0; i < value.length; i++) {
          var row = this.getKeyRow(value[i]);

          if (this.onRowValidateAction(row, RowAction.Select)) {
            s.push(value[i]);
            this.onRowAction(row, RowAction.Select);
          }
        }

        this.selection.rows = s;
      }
      /**
       * Gets the row with the specified key.
       * @param {Object} key The key.
       * @returns {Number} The row index.
       */

    }, {
      key: "getKeyRow",
      value: function getKeyRow(key) {
        if (this.effectiveModel) return this.effectiveModel.getKeyRow(key);
        return -1;
      }
      /**
       * Gets the key of the row at the specified index.
      * @param {Number} index The row index.
      * @returns {Object} The row key.
      */

    }, {
      key: "getRowKey",
      value: function getRowKey(index) {
        if (this.effectiveModel) return this.effectiveModel.getRowKey(index);
        return null;
      }
      /**
      * Recalculates grid's dimensions.
      * @remarks Use this method to recalculate the grid's dimensions after resizing.
      */

    }, {
      key: "adjust",
      value: function adjust() {
        this.onResize();
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "onResize",
      value: function onResize() {
        if (this.loaded) {
          if (this.effectiveModel) {
            this.calcScrollFix();
            this.refresh();
          }
        }
      }
    }, {
      key: "onMouseWheel",
      value: function onMouseWheel(e) {
        if (!this.enabled || !this.loaded || !this.allowScroll) return;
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
            var scrollDelta = this.scrollIncrement * (delta > 0 ? -1 : 1);
            this.scroll.scrollTop += scrollDelta;
          }
        }
      }
      /* Events */

      /**
      * Raises the corresponding validation event when a row action is performed.
      * @private
      */

    }, {
      key: "onRowValidateAction",
      value: function onRowValidateAction(row, action, rowData, oldValues, newValues) {
        var rowData = rowData || this.model.getRowData(row);
        var args = new RowModifyingEventArgs(row, action, rowData, oldValues, newValues);

        switch (action) {
          case RowAction.Load:
            this._rowLoading.raiseEvent(this, args);

            break;

          case RowAction.Select:
            this._rowSelecting.raiseEvent(this, args);

            break;

          case RowAction.Expand:
            this._rowExpanding.raiseEvent(this, args);

            break;

          case RowAction.Create:
            this._rowCreating.raiseEvent(this, args);

            break;

          case RowAction.Update:
            this._rowUpdating.raiseEvent(this, args);

            break;

          case RowAction.Delete:
            this._rowDeleting.raiseEvent(this, args);

            break;
        }

        return !args.cancel;
      }
      /**
      * Raises the corresponding notification event after a row action is performed.
      * @private
      */

    }, {
      key: "onRowAction",
      value: function onRowAction(row, action, rowData, oldValues, newValues) {
        if (this.effectiveModel) {
          if (rowData == null && action != RowAction.Delete) rowData = this.effectiveModel.getRowData(row);
          var args = new RowModifiedEventArgs(row, action, rowData, oldValues, newValues);

          switch (action) {
            case RowAction.Render:
              this.onRowRender(row);
              break;

            case RowAction.Select:
              this._rowSelected.raiseEvent(this, args);

              break;

            case RowAction.Expand:
              this._rowExpanded.raiseEvent(this, args);

              break;

            case RowAction.Create:
              this._rowCreated.raiseEvent(this, args);

              break;

            case RowAction.Update:
              this.selectedObject[rowData.name] = newValues.get("value");

              this._rowUpdated.raiseEvent(this, args);

              break;

            case RowAction.Delete:
              this._rowDeleted.raiseEvent(this, args);

              break;
          }
        }
      }
    }, {
      key: "onCellAction",
      value: function onCellAction(row, column) {
        if (this.onRowValidateAction(row, RowAction.Expand)) {
          this.onRowAction(row, RowAction.Expand);
        }
      }
      /**
        * Raised when a column is sorted.
        * @event columnSorted
        * @type {EventDispatcher}
        * @property {PropertyGridContent} sender
        * @property {Object} args
        */

    }, {
      key: "columnSorted",
      get: function get() {
        return this._columnSorted;
      }
      /**
        * Raised when a column is sorted.
        * @event groupingChanged
        * @type {EventDispatcher}
        * @property {PropertyGridContent} sender
        * @property {Object} args
        */

    }, {
      key: "groupingChanged",
      get: function get() {
        return this._groupingChanged;
      }
      /**
       * Raised when a row data is loading.
       * @event rowLoading
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowLoading",
      get: function get() {
        return this._rowLoading;
      }
      /**
       * Raised when a row is rendered.
       * @event rowRendered
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowRendered",
      get: function get() {
        return this._rowRendered;
      }
      /**
       * Raised before a row is selected.
       * @event rowSelecting
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowSelecting",
      get: function get() {
        return this._rowSelecting;
      }
      /**
       * Raised when a row is selected.
       * @event rowSelected
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowSelected",
      get: function get() {
        return this._rowSelected;
      }
      /**
       * Raised before a row is expanded.
       * @event rowExpanding
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowExpanding",
      get: function get() {
        return this._rowExpanding;
      }
      /**
       * Raised when a row is expanded.
       * @event rowExpanded
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowExpanded",
      get: function get() {
        return this._rowExpanded;
      }
      /**
       * Raised before a new row is created.
       * @event rowCreating
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowCreating",
      get: function get() {
        return this._rowCreating;
      }
      /**
       * Raised when a new row is created.
       * @event rowCreated
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowCreated",
      get: function get() {
        return this._rowCreated;
      }
      /**
       * Raised before a row is deleted.
       * @event rowDeleting
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowDeleting",
      get: function get() {
        return this._rowDeleting;
      }
      /**
       * Raised when a row is deleted.
       * @event rowDeleted
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowDeleted",
      get: function get() {
        return this._rowDeleted;
      }
      /**
       * Raised before a row is updated.
       * @event rowUpdating
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifyingEventArgs} args
       */

    }, {
      key: "rowUpdating",
      get: function get() {
        return this._rowUpdating;
      }
      /**
       * Raised when a row is updated.
       * @event rowUpdated
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {RowModifiedEventArgs} args
       */

    }, {
      key: "rowUpdated",
      get: function get() {
        return this._rowUpdated;
      }
      /**
       * Raised before a cell is selected.
       * @event cellSelecting
       * @type {EventDispatcher}
       * @property {PropertyGridContent} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellSelecting",
      get: function get() {
        return this._cellSelecting;
      }
      /**
      * Raises the onCellSelecting event.
      * @private
      */

    }, {
      key: "onCellSelecting",
      value: function onCellSelecting(cell) {
        var args = new CellValidateEventArgs(cell.row, cell.column);

        this._cellSelecting.raiseEvent(this, args);

        return !args.cancel;
      }
      /**
       * Raised when a cell is selected.
       * @event cellSelected
       * @type {EventDispatcher}
       * @property {Grid} sender
       * @property {CellEventArgs} args
       */

    }, {
      key: "cellSelected",
      get: function get() {
        return this._cellSelected;
      }
      /**
      * Raises the cellSelected event.
      * @private
      */

    }, {
      key: "onCellSelected",
      value: function onCellSelected(cell) {
        var args = new CellEventArgs(cell.row, cell.column);

        this._cellSelected.raiseEvent(this, args);
      }
    }, {
      key: "onCellFocusing",
      value: function onCellFocusing(cell) {
        var meta = this.model.cellMetaData(cell.row, cell.column);
        if (meta.get("readonly")) return false;
        return true;
      }
    }, {
      key: "onCellFocused",
      value: function onCellFocused() {}
    }, {
      key: "onRowRender",
      value: function onRowRender(row) {
        if (this.cellReadonly(row, 1)) {
          this.getRowElement(row).classList.add("mfc-readonly");
        }
      }
    }, {
      key: "cellReadonly",
      value: function cellReadonly(row, column) {
        var meta = this.model.cellMetaData(row, column);
        return meta.get("readonly") == true;
      }
    }, {
      key: "onCustomDrawHeader",
      value: function onCustomDrawHeader(row, column, defaultContent) {
        return defaultContent;
      }
    }, {
      key: "onCustomDrawCell",
      value: function onCustomDrawCell(row, column, defaultContent) {
        return defaultContent;
      }
    }]);

    return PropertyGridContent;
  }(UIControl);

  function _createSuper$1(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$1(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$1() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Represents a page in a PropertyGrid control.
  * @augments ListItem
  * @private
  */

  var PropertyGridPage = /*#__PURE__*/function (_ListItem) {
    inherits(PropertyGridPage, _ListItem);

    var _super = _createSuper$1(PropertyGridPage);

    /**
     * Initializes a new instance of the PropertyGridPage class.
     * @constructor
     * @param {String} propertyName The property name.
     * @param {Number} index The index of the oject within its collection.
     * @param {Object} obj The object which properties will be shown in the page.
     * @param {Map} meta The meta data dictionary, associated with this object.
     * @param {Boolean} main Indicates whether this page is the control's main page.
     */
    function PropertyGridPage(propertyName, index, obj, meta, main) {
      var _this;

      classCallCheck(this, PropertyGridPage);

      _this = _super.call(this);
      _this._visible = false;
      _this._propertyName = propertyName;
      _this._propertyIndex = index;
      _this._selectedObject = obj;
      var content = new PropertyGridContent(obj);
      var headers = [];
      var footers = [];
      _this._mainPage = main;
      _this._collectionPage = meta.get("dataType") == CollectionType;

      if (main) {
        var h = new commonUi.ToolStripItem(commonUi.ToolStripItemType.Default);
        h.size = new common.Unit(10);
        h.tooltip = "Group By Category";
        h.dataIndex = -1;
        h.cssClass = "mfdv-group-indicator-icon-on";
        headers.push(h);
        var h = new commonUi.ToolStripItem(commonUi.ToolStripItemType.Default);
        h.size = new common.Unit(10);
        h.tooltip = "Sort By Name";
        h.dataIndex = 0;
        h.cssClass = "mfdv-sort-indicator-icon-asc";
        headers.push(h);
      } else {
        footers.push(new commonUi.ToolStripItem(commonUi.ToolStripItemType.Label));
      }

      if (_this._collectionPage) {
        content.allowDelete = true;

        content._excludedProperties.push("length");

        content._collectionObject = _this._collectionPage;

        if (meta.get("allowAdd") != false) {
          var item = new commonUi.ToolStripItem(commonUi.ToolStripItemType.Label, "Add");
          item.dataIndex = 1;
          headers.push(item);
        }

        if (meta.get("allowRemove") != false) {
          item = new commonUi.ToolStripItem(commonUi.ToolStripItemType.Label, "Remove");
          item.dataIndex = 2;
          headers.push(item);
        }
      }

      _this.content = content;
      _this.headers = headers;
      _this.footers = footers;
      return _this;
    }
    /**
    * ListItem.attach override.
    * @private
    */


    createClass(PropertyGridPage, [{
      key: "detach",
      value: function detach() {
        this.content.detach();

        _get$1(_getPrototypeOf$1(PropertyGridPage.prototype), "detach", this).call(this);
      }
      /**
      * ListItem.attach override.
      * @private
      */

    }, {
      key: "attach",
      value: function attach() {
        this.content.attach();

        _get$1(_getPrototypeOf$1(PropertyGridPage.prototype), "attach", this).call(this);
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
      } // Event Handlers

      /**
      * onPropertyChanged override.
      * @protected
      */

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name === "visible") {
          if (!this._mainPage) this.headers.forEach(function (h) {
            return h.visible = newValue;
          });

          if (newValue) {
            if (this.content.loaded) {
              this.content.scrollRangeInvalid = true;
              this.content.onAfterRender();
              this.content.onResize();
            }
          }
        }

        _get$1(_getPrototypeOf$1(PropertyGridPage.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
    }]);

    return PropertyGridPage;
  }(commonUi.ListItem);

  var css_248z = ".mfdv-propertygrid\r\n{\r\n  padding: 0;\r\n  border: 1px solid;\r\n  position: relative;\r\n  font-family: Arial, Helvetica, sans-serif;\r\n  color: #000;\r\n  background-color: #fff;\r\n  box-sizing: border-box;  \r\n}\r\n.mfdv-propertygrid .mfc-toolstrip\r\n{\r\n  font-family: Arial, Helvetica, sans-serif;\r\n  font-size: small;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-scrollable > div\r\n{\r\n  left:17px;\r\n  right:17px;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item\r\n{\r\n    border:none !important;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfc-selected\r\n{\r\n    background-color: rgba(0, 0, 0, 0.6);\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfc-toolbutton-default\r\n{\r\n    padding:10px;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfdv-sort-indicator-icon-asc\r\n{\r\n    background: url(\"icons/b_sort-az.png\") no-repeat;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfdv-sort-indicator-icon-desc\r\n{\r\n    background: url(\"icons/b_sort-za.png\") no-repeat;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfdv-group-indicator-icon-on\r\n{\r\n    background: url(\"icons/b_ungroup.png\") no-repeat;\r\n}\r\n.mfdv-propertygrid .mfc-toolstrip-item.mfdv-group-indicator-icon-off\r\n{\r\n    background: url(\"icons/b_group.png\") no-repeat;\r\n}\r\n.mfdv-propertygrid .mfdv-propertygrid-footer .mfc-toolstrip-item a::after\r\n{\r\n    content: \"\\00d7\";\r\n    margin-left: 4px;\r\n}\r\n.mfdv-propertygrid.mfc-tabcontrol > ul\r\n{\r\n    border:none;\r\n    border-top:1px solid;\r\n}\r\n.mfdv-propertygrid .mfc-tabpage-content\r\n{\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\n.mfdv-propertygrid .mfdv-grid\r\n{\r\n   border:none;\r\n}\r\n.mfdv-propertygrid .mfdv-grid .mfdv-grid-header\r\n{\r\n   height: 0;\r\n}\r\n.mfdv-propertygrid .mfdv-grid-table-corner\r\n{\r\n    border-bottom: none;\r\n}\r\n/*.mfdv-propertygrid .mfdv-grid .mfdv-grid-group-row:not(:first-child)\r\n{\r\n    border-top: 1px solid;\r\n}*/\r\n.mfdv-propertygrid .mfdv-grid .mfdv-grid-row-header\r\n{\r\n    border:none;\r\n}/*\r\n.mfdv-propertygrid .mfdv-grid .mfdv-grid-data-table > div\r\n{\r\n    border-bottom:1px solid;\r\n}*/";
  styleInject(css_248z);

  function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Provides a user interface for browsing and editing the properties of an object.
  * @augments UIControl
  */

  var PropertyGrid = /*#__PURE__*/function (_ListContainer) {
    inherits(PropertyGrid, _ListContainer);

    var _super = _createSuper(PropertyGrid);

    /**
     * Initializes a new instance of the PropertyGrid class.
     * @constructor
     * @param {HTMLDivElement} [element] The control's associated Dom element.
     */
    function PropertyGrid(element) {
      var _this;

      classCallCheck(this, PropertyGrid);

      _this = _super.call(this, element, null, PropertyGrid);
      _this._defaultWidth = common.Unit.pixel(400);
      _this._defaultHeight = common.Unit.percentage(100);
      _this.header = new commonUi.ToolStrip();
      _this.header.parent = assertThisInitialized$1(_this);
      _this.header.allowDrag = false;
      _this.header.height = new common.Unit(30);
      _this.header.width = common.Unit.empty();
      _this.header.tabMaxSize = common.Unit.empty();
      _this.header.cssClass = "mfdv-propertygrid-header";
      _this.footer = new commonUi.ToolStrip();
      _this.footer.parent = assertThisInitialized$1(_this);
      _this.footer.allowDrag = false;
      _this.footer.allowMultipleSelection = false;
      _this.footer.height = new common.Unit(30);
      _this.footer.width = common.Unit.empty();
      _this.footer.tabMaxSize = common.Unit.empty();
      _this.footer.cssClass = "mfdv-propertygrid-footer";
      _this._metaData = new Map();
      _this._allowSort = true;
      _this._sortAscending = true;
      _this._grouped = true;
      _this._showAllProperties = true;
      _this._showReadonlyProperties = true;
      _this._editReadonlyProperties = false;
      _this._defaultCategoryName = "Miscellaneous";
      _this._currentProperty = "";
      _this._currentIndex = -1;
      _this._rowLoading = new controls.EventDispatcher();
      _this._rowRendered = new controls.EventDispatcher();
      _this._currentObjectChanging = new controls.EventDispatcher();
      _this._currentObjectChanged = new controls.EventDispatcher();
      _this._propertyValueChanging = new controls.EventDispatcher();
      _this._propertyValueChanged = new controls.EventDispatcher();
      _this._resolveCellDataType = new controls.EventDispatcher();
      _this._formatCellValue = new controls.EventDispatcher();

      _this._headerButtonClick = function (sender, args) {
        _this.onHeaderButtonClick(sender, args);
      };

      _this._footerButtonClick = function (sender, args) {
        _this.onFooterButtonClick(sender, args);
      };

      _this._rowValidateActionHandler = function (sender, args) {
        _this.onRowValidateAction(sender, args);
      };

      _this._rowActionHandler = function (sender, args) {
        _this.onRowAction(sender, args);
      };

      _this._cellSelectHandler = function (sender, args) {
        _this.onCellSelect(sender, args);
      };

      _this._sortedHandler = function (sender, args) {
        _this.onSort(sender, args);
      };

      return _this;
    }

    createClass(PropertyGrid, [{
      key: "getContent",
      value: function getContent() {
        if (!this.Dom.content) {
          this.Dom.content = this.getElement().querySelector("ul.mfc-content");
        }

        return this.Dom.content;
      }
    }, {
      key: "beforeAddItem",
      value: function beforeAddItem(item, index) {
        if (!item) return;
        item.content.themesPath = this.themesPath;
        item.content.theme = this.theme;
        item.content._parent = this;

        item.content._columnSorted.addEventListener(this._sortedHandler);

        item.content._groupingChanged.addEventListener(this._sortedHandler);

        item.content._rowExpanding.addEventListener(this._rowValidateActionHandler);

        item.content._rowExpanded.addEventListener(this._rowActionHandler);

        item.content._rowLoading.addEventListener(this._rowValidateActionHandler);

        item.content._rowRendered.addEventListener(this._rowActionHandler);

        item.content._rowCreating.addEventListener(this._rowValidateActionHandler);

        item.content._rowCreated.addEventListener(this._rowActionHandler);

        item.content._rowUpdating.addEventListener(this._rowValidateActionHandler);

        item.content._rowUpdated.addEventListener(this._rowActionHandler);

        item.content._rowDeleting.addEventListener(this._rowValidateActionHandler);

        item.content._rowDeleted.addEventListener(this._rowActionHandler);

        item.content._cellSelected.addEventListener(this._cellSelectHandler);
      }
      /**
        * ListContainer.detachItem override.
        * @private
        */

    }, {
      key: "detachItem",
      value: function detachItem(item) {
        item.content._columnSorted.removeEventListener(this._sortedHandler);

        item.content._groupingChanged.removeEventListener(this._sortedHandler);

        item.content._rowExpanding.removeEventListener(this._rowValidateActionHandler);

        item.content._rowExpanded.removeEventListener(this._rowActionHandler);

        item.content._rowLoading.removeEventListener(this._rowValidateActionHandler);

        item.content._rowRendered.removeEventListener(this._rowActionHandler);

        item.content._rowCreating.removeEventListener(this._rowValidateActionHandler);

        item.content._rowCreated.removeEventListener(this._rowActionHandler);

        item.content._rowUpdating.removeEventListener(this._rowValidateActionHandler);

        item.content._rowUpdated.removeEventListener(this._rowActionHandler);

        item.content._rowDeleting.removeEventListener(this._rowValidateActionHandler);

        item.content._rowDeleted.removeEventListener(this._rowActionHandler);

        item.content._cellSelected.removeEventListener(this._cellSelectHandler);

        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "detachItem", this).call(this, item);
      }
      /**
      * ListContainer.attachItem override.
      * @private
      */

    }, {
      key: "attachItem",
      value: function attachItem(item) {
        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "attachItem", this).call(this, item);

        if (this._allowSort) item.content.sortByColumn(0, this._sortAscending);
        if (this._grouped) item.content.groupByColumn(2);
      }
      /**
      * Control.detach override.
      */

    }, {
      key: "detach",
      value: function detach() {
        this.header.itemClick.removeEventListener(this._headerButtonClick);
        this.header.detach();
        this.footer.itemClick.removeEventListener(this._footerButtonClick);
        this.footer.detach();

        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach() {
        this.header.itemClick.addEventListener(this._headerButtonClick);
        this.header.attach();
        this.footer.itemClick.addEventListener(this._footerButtonClick);
        this.footer.attach();
        this.beforeAddItem(this.selectedItem);

        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "attach", this).call(this);
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "draw", this).call(this);

        controls.DomUtils.addCssClass(this._element, "mfdv-propertygrid");
        controls.DomUtils.addCssClass(this._element, "mfc-tabcontrol");
        controls.DomUtils.addCssClass(this._element, "mfc-tabcontrol-vertical");

        this._element.appendChild(this.header.draw());

        var content = document.createElement("ul");
        controls.DomUtils.addCssClass(content, "mfc-content");

        this._element.appendChild(content);

        for (var i = 0, l = this.items.count(); i < l; i++) {
          content.appendChild(this.items.items()[i].draw());
        }

        this._element.appendChild(this.footer.draw());

        return this._element;
      }
      /**
      * ListContainer._addItem override.
      * @private
      */

    }, {
      key: "_addItem",
      value: function _addItem(item, index) {
        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "_addItem", this).call(this, item, index);

        if (item.headers) this.header.items.insertRange(index, item.headers);
        if (item.footers) this.footer.items.insertRange(index, item.footers);
        this.selectedItem = item;
        this.selectedItem.content.focusCell(0, 0);
      }
      /**
      * ListContainer._removeItem override.
      * @private
      */

    }, {
      key: "_removeItem",
      value: function _removeItem(item, index) {
        // header items might not be ordered as expected due to hidden group button in collection page.
        if (item.headers.length) {
          for (var i = 0; i < item.headers.length; i++) {
            this.header.items.remove(item.headers[i]);
          }
        } //this.header.items.removeRange(this.header.items.indexOfItem(item.headers[0]), item.headers.length);


        if (item.footers.length) this.footer.items.removeRange(this.footer.items.indexOfItem(item.footers[0]), item.footers.length);

        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "_removeItem", this).call(this, item, index);

        this.selectedItem = this.getTabToSelect(index);
        this.selectedItem.content.focusCell(0, 0);
      }
      /**
      * @private
      */

    }, {
      key: "getTabToSelect",
      value: function getTabToSelect(index) {
        var _this2 = this;

        if (index == undefined) index = this.items.count() - 1;
        var tab = this.items.where(function (t) {
          return t.enabled && _this2.items.indexOfItem(t) <= index;
        }).last();
        return tab;
      }
      /**
      * Refreshes the grid after external modifications to the selected object.
      */

    }, {
      key: "rebind",
      value: function rebind() {
        this.selectedItem.content.selectedObject = this.selectedItem.content._selectedObject;
      }
      /**
      * Refreshes the grid after external modifications to its metaData object.
      */

    }, {
      key: "refreshMetaData",
      value: function refreshMetaData(metaData) {
        this.metaData = metaData;
        if (this.selectedItem) this.selectedItem.content.generateData();
      }
      /**
      * Expands the specified property.
      * @param {String} propertyName The name of the property to expand.
      * @param {Number} [index] The index of the object, if that object is within a collection property.
      * @remarks Expands a property of the currently selected object.
      */

    }, {
      key: "expandProperty",
      value: function () {
        var _expandProperty = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(propertyName, index) {
          return regenerator.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  if (!(index != undefined)) {
                    _context.next = 5;
                    break;
                  }

                  index = index.toString();
                  return _context.abrupt("return", new Promise(function (resolve, reject) {
                    var row = this.selectedItem.content.model.getKeyRow(index);

                    if (row != -1) {
                      this._currentIndex = index;
                      this.selectedItem.content.onCellAction(row, 1);
                      resolve(row);
                    } else reject(new Error('Specified index not found within the current object.'));
                  }.bind(this)));

                case 5:
                  if (!propertyName) {
                    _context.next = 7;
                    break;
                  }

                  return _context.abrupt("return", new Promise(function (resolve, reject) {
                    var row = this.selectedItem.content.model.getKeyRow(propertyName);

                    if (row != -1) {
                      this._currentProperty = propertyName;
                      this.selectedItem.content.onCellAction(row, 1);
                      resolve(row);
                    } else reject(new Error('Specified property not found within the current object.'));
                  }.bind(this)));

                case 7:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function expandProperty(_x, _x2) {
          return _expandProperty.apply(this, arguments);
        }

        return expandProperty;
      }()
      /**
      * Collapses the specified property.
      * @param {String} propertyName The name of the property to collapse.
      * @param {Number} [index] The index of the object, if that object is within a collection property.
      * @remarks Collapses a property of the currently selected object.
      */

    }, {
      key: "collapseProperty",
      value: function collapseProperty(propertyName, index) {
        var item;
        if (index != undefined) item = this.items.where(function (x) {
          return x._propertyName == propertyName && x._propertyIndex == index;
        }).first();else item = this.items.where(function (x) {
          return x._propertyName == propertyName;
        }).first();

        if (item) {
          this.closeItem(item);
        }
      }
      /**
      * Closes the specified page.
      * @private
      */

    }, {
      key: "closeItem",
      value: function closeItem(item) {
        var a = new PropertyEventArgs(RowAction.Collapse, this.currentProperty, this.currentIndex, item._selectedObject, undefined, undefined, this.metaData.get(item._propertyName));
        this.currentObjectChanging.raiseEvent(this, a);

        if (!a.cancel) {
          this.items.removeRange(this.items.indexOfItem(item), this.items.count() - this.items.indexOfItem(item)); // TODO must work with 1 param	

          var item = this.selectedItem;
          var a = new PropertyEventArgs(RowAction.Expand, this.currentProperty, this.currentIndex, item._selectedObject, undefined, undefined, item._propertyName == "__selectedObject__" ? this.metaData : this.metaData.get(item._propertyName));
          this.currentObjectChanged.raiseEvent(this, a);
        }
      } // Properties

      /**
      * Gets or sets the object whose properties can be edited by this control.
      * @type {Object} 
      * @summary The object to edit.
      */

    }, {
      key: "selectedObject",
      get: function get() {
        return this._selectedObject;
      },
      set: function set(value) {
        this.items.clear();
        this._selectedObject = value;

        if (value) {
          var item = new PropertyGridPage("__selectedObject__", -1, value, new Map(Object.entries(this.metaData.get("__selectedObject__") || {})), true);
          this.items.add(item);
          this.selectedItem = item;
        }
      }
      /**
      * Gets the object whose properties are currently displayed by this control.
      * @type {Object} 
      * @summary The object whose properties are currently displayed.
      */

    }, {
      key: "currentObject",
      get: function get() {
        return this.selectedItem._selectedObject;
      }
      /**
      * Gets the name of the selected property.
      * @type {String} 
      * @summary The selected property name.
      */

    }, {
      key: "currentProperty",
      get: function get() {
        return this._currentProperty;
      }
      /**
      * Gets the index of the currently selected object, if that object is within a collection property.
      * @type {Number} 
      * @summary The index of the current object within the collection, or -1.
      */

    }, {
      key: "currentIndex",
      get: function get() {
        return this._currentIndex;
      }
      /**
      * Gets or sets the meta data dictionary, associated with this control.
      * @type {Map} 
      * @summary The meta data dictionary.
      */

    }, {
      key: "metaData",
      get: function get() {
        return this._metaData;
      },
      set: function set(value) {
        this._metaData = value;
      }
      /**
      * Gets or sets a value indicating whether to enumerate the properties, that are not included in the meta data dictionary.
      * @type {Boolean} 
      * @summary True to enumerate all properties, otherwise false.
      */

    }, {
      key: "showAllProperties",
      get: function get() {
        return this._showAllProperties;
      },
      set: function set(value) {
        this._showAllProperties = value;
      }
      /**
      * Gets or sets a value indicating whether to enumerate the properties that don't have setters.
      * @type {Boolean} 
      * @summary True to enumerate read-only properties, otherwise false.
      */

    }, {
      key: "showReadonlyProperties",
      get: function get() {
        return this._showReadonlyProperties;
      },
      set: function set(value) {
        this._showReadonlyProperties = value;
      }
      /**
      * Gets or sets a value indicating whether properties that don't have setters can be edited.
      * @type {Boolean} 
      * @summary True if read-only properties can be edited, otherwise false.
      */

    }, {
      key: "editReadonlyProperties",
      get: function get() {
        return this._editReadonlyProperties;
      },
      set: function set(value) {
        this._editReadonlyProperties = value;
      }
      /**
       * Gets or sets a value, indicating whether inplace editing is enabled. 
       * @type {Boolean} 
       * @summary True if inplace editing is enabled, otherwise false.
       */

    }, {
      key: "allowEdit",
      get: function get() {
        return this._allowEdit;
      },
      set: function set(value) {
        if (this._allowEdit != value) {
          this._allowEdit = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether single cell selection is enabled.
       * @type {Boolean} 
       * @summary True if single cell selection is enabled, otherwise false.
       */

    }, {
      key: "allowCellSelect",
      get: function get() {
        return this._allowCellSelect;
      },
      set: function set(value) {
        if (this._allowCellSelect != value) {
          this._allowCellSelect = value;
        }
      }
      /**
       * Gets or sets a value, indicating whether scrolling is enabled. 
       * @type {Boolean} 
       * @summary True if scrolling is enabled, otherwise false.
       */

    }, {
      key: "allowScroll",
      get: function get() {
        return this._allowScroll;
      },
      set: function set(value) {
        if (this._allowScroll != value) {
          this._allowScroll = value;
        }
      }
      /**
      * Gets or sets the current PropertyGridPage.
      * @type {PropertyGridPage} 
      * @private
      */

    }, {
      key: "selectedItem",
      get: function get() {
        return this._selectedItem;
      },
      set: function set(value) {
        if (value) {
          if (!value.enabled) return;

          for (var i = 0, l = this.items.count(); i < l; i++) {
            this.items._items[i].visible = false;
          }

          this._selectedItem = value;
          this._selectedItem.visible = true;
          this.items.first().headers[0].visible = !this._selectedItem._collectionPage;

          if (this._selectedItem.footers.length) {
            this.footer.bringIntoView(this._selectedItem.footers[0]);
            this.footer.selectItem(this._selectedItem.footers[0]);
          }
        }
      }
      /**
      * Gets or sets the path to the control's css themes.
      * @type {String}
      * @summary A string specifying the path.
      * @remarks Only applies to web components.
      */

    }, {
      key: "uiThemesPath",
      get: function get() {
        return this._uiThemesPath || this._themesPath;
      },
      set: function set(value) {
        this._uiThemesPath = value;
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
       * Raised when a row data is loading.
       * @event rowLoading
       * @type {EventDispatcher}
       * @property {PropertyGrid} sender
       * @property {PropertyEventArgs} args
       */

    }, {
      key: "rowLoading",
      get: function get() {
        return this._rowLoading;
      }
      /**
       * Raised when a row is rendered.
       * @event rowRendered
       * @type {EventDispatcher}
       * @property {PropertyGrid} sender
       * @property {PropertyEventArgs} args
       */

    }, {
      key: "rowRendered",
      get: function get() {
        return this._rowRendered;
      }
      /**
       * Raised when the current object is changing.
       * @event currentObjectChanging
       * @type {EventDispatcher}
       * @property {PropertyGrid} sender
       * @property {PropertyEventArgs} args
       */

    }, {
      key: "currentObjectChanging",
      get: function get() {
        return this._currentObjectChanging;
      }
      /**
        * Raised when the current object is changed.
       * @event currentObjectChanged
       * @type {EventDispatcher}
       * @property {PropertyGrid} sender
       * @property {PropertyEventArgs} args
       */

    }, {
      key: "currentObjectChanged",
      get: function get() {
        return this._currentObjectChanged;
      }
      /**
        * Raised when a property value is changing.
        * @event propertyValueChanging
        * @type {EventDispatcher}
        * @property {PropertyGrid} sender
        * @property {PropertyEventArgs} args
        */

    }, {
      key: "propertyValueChanging",
      get: function get() {
        return this._propertyValueChanging;
      }
      /**
       * Raised when a property value is changed.
       * @event propertyValueChanged
       * @type {EventDispatcher}
       * @property {PropertyGrid} sender
       * @property {PropertyEventArgs} args
       */

    }, {
      key: "propertyValueChanged",
      get: function get() {
        return this._propertyValueChanged;
      }
      /**
      * Handles the click event in the header toolstrip.
      * @private
      */

    }, {
      key: "onHeaderButtonClick",
      value: function onHeaderButtonClick(sender, args) {
        var _this3 = this;

        if (!args.item.enabled) return;

        if (args.item.dataIndex == -1) //group
          {
            this.items.forEach(function (item) {
              item.content.groupByColumn(_this3._grouped ? null : 2);
            });
            this._grouped = !this._grouped;
          } else if (args.item.dataIndex == 0) //sort
          {
            this._sortAscending = !this._sortAscending;
            this.items.forEach(function (item) {
              item.content.sortByColumn(0, _this3._sortAscending);
            });
          } else if (args.item.dataIndex == 1) //new
          {
            this.selectedItem.content.addRow([]);
          } else if (args.item.dataIndex == 2) //delete
          {
            var indices = this.selectedItem.content.selectedRowIndices;
            indices.sort(function (a, b) {
              return a - b;
            });
            var i = indices.length;

            while (i--) {
              this.selectedItem.content.removeRowRange(indices[i], 1);
            }
          }
      }
      /**
      * Handles the click event in the footer toolstrip.
      * @private
      */

    }, {
      key: "onFooterButtonClick",
      value: function onFooterButtonClick(sender, args) {
        if (!args.item.enabled) return;

        if (args.item.type == commonUi.ToolStripItemType.Label) {
          var item = this.items.where(function (x) {
            return x.footers[0] == args.item;
          }).first();
          this.closeItem(item);
        }
      }
      /**
      * Handles a validating row action event in the grid.
      * @private
      */

    }, {
      key: "onRowValidateAction",
      value: function onRowValidateAction(sender, args) {
        switch (args.action) {
          case RowAction.Load:
            var a = new PropertyEventArgs(RowAction.Load, args.rowData.name, args.rowData.id, args.rowData.value, undefined, undefined, args.rowData.meta);
            this.rowLoading.raiseEvent(this, a);
            args.cancel = a.cancel;
            break;

          case RowAction.Create:
            var valueObj = this.currentObject;
            var a = new PropertyEventArgs(RowAction.Create, this.currentProperty, args.rowData.id, undefined, undefined, undefined, args.rowData.meta);
            this.propertyValueChanging.raiseEvent(this, a);
            sender.selectedObject = valueObj;
            args.cancel = a.cancel;
            break;

          case RowAction.Update:
            var a = new PropertyEventArgs(RowAction.Update, this.currentProperty, args.rowData.id, args.newValues.get("value"), args.oldValues.get("value"), args.newValues.get("value"), args.rowData.meta);
            this.propertyValueChanging.raiseEvent(this, a);
            args.cancel = a.cancel;
            break;

          case RowAction.Delete:
            var valueObj = this.currentObject[this.currentIndex];
            var a = new PropertyEventArgs(RowAction.Delete, this.currentProperty, args.rowData.id, undefined, valueObj, undefined, args.rowData.meta);
            this.propertyValueChanging.raiseEvent(this, a);
            args.cancel = a.cancel;
            break;

          case RowAction.Expand:
            var a = new PropertyEventArgs(RowAction.Select, this.currentProperty, args.rowData.id, args.rowData.value, undefined, undefined, args.rowData.meta);
            this.currentObjectChanging.raiseEvent(this, a);
            args.cancel = a.cancel;
            var propValue = a.newValue || a.propertyValue;
            if (a.cancel || typeof propValue === "undefined" || propValue == null) break;
            this.selectedItem.content.model.setValue(args.row, 1, propValue);
            var item = new PropertyGridPage(a.propertyName, this.currentIndex, propValue, a.meta, false);
            item.content.theme = this.theme;
            if (args.rowData.meta && args.rowData.meta.get("displayName") != undefined) item.footers[0].title = args.rowData.meta.get("displayName");else item.footers[0].title = args.rowData.name;
            this.items.add(item);
            break;
        }
      }
      /**
      * Handles a row action event in the grid.
      * @private
      */

    }, {
      key: "onRowAction",
      value: function onRowAction(sender, args) {
        switch (args.action) {
          case RowAction.Render:
            var a = new PropertyEventArgs(RowAction.Load, args.rowData.name, args.rowData.id, args.rowData.value, undefined, undefined, args.row, args.rowData.meta);
            this.rowRendered.raiseEvent(this, a);
            break;

          case RowAction.Create:
            var valueObj = this.currentObject[this.currentProperty];
            var a = new PropertyEventArgs(RowAction.Create, this.currentProperty, args.rowData.id, valueObj, undefined, undefined, args.rowData.meta);
            this.propertyValueChanged.raiseEvent(this, a);
            break;

          case RowAction.Update:
            var a = new PropertyEventArgs(RowAction.Update, this.currentProperty, args.rowData.id, args.newValues.get("value"), args.oldValues.get("value"), args.newValues.get("value"), args.rowData.meta);
            this.propertyValueChanged.raiseEvent(this, a);
            break;

          case RowAction.Delete:
            var valueObj = this.currentObject[this.currentIndex];
            var a = new PropertyEventArgs(RowAction.Delete, this.currentProperty, -1, undefined, valueObj, undefined, undefined);
            this.propertyValueChanged.raiseEvent(this, a);
            break;

          case RowAction.Expand:
            var valueObj = this.currentObject[this.currentProperty];
            var a = new PropertyEventArgs(RowAction.Select, this.currentProperty, args.rowData.id, valueObj, undefined, undefined, args.rowData.meta);
            this.currentObjectChanged.raiseEvent(this, a);
            break;
        }
      }
      /**
      * Handles a cell select event in the grid.
      * @private
      */

    }, {
      key: "onCellSelect",
      value: function onCellSelect(sender, args) {
        var item = this.items.where(function (item) {
          return item.content == sender;
        }).first();
        if (!item) return;

        if (item._collectionPage) {
          this._currentProperty = item._propertyName;
          this._currentIndex = +sender.model.getRowData(args.row).name;
        } else {
          this._currentProperty = sender.model.getRowData(args.row).name;
          this._currentIndex = -1;
        }
      }
    }, {
      key: "onSort",
      value: function onSort(sender, args) {
        if (args.newValue) {
          this.items.first().headers[0].cssClass = "mfdv-group-indicator-icon-" + (args.newValue == 2 ? "on" : "off");
        }

        if (args.column == 0) {
          this.items.first().headers[1].cssClass = "mfdv-sort-indicator-icon-" + (args.sortAscending ? "asc" : "desc");
          this._sortAscending = args.sortAscending;
        }
      }
      /**
      * onPropertyChanged override.
      * @protected
      */

    }, {
      key: "onPropertyChanged",
      value: function onPropertyChanged(name, oldValue, newValue) {
        if (name === "theme") {
          this.header.themesPath = this.uiThemesPath;
          this.footer.themesPath = this.uiThemesPath;
          this.header.theme = newValue;
          this.footer.theme = newValue;
          this.items.forEach(function (item) {
            return item.content.theme = newValue;
          });
        }

        if (name === "themesPath") {
          this.header.themesPath = this.uiThemesPath;
          this.footer.themesPath = this.uiThemesPath;
          this.items.forEach(function (item) {
            return item.content.themesPath = newValue;
          });
        }

        _get$1(_getPrototypeOf$1(PropertyGrid.prototype), "onPropertyChanged", this).call(this, name, oldValue, newValue);
      }
      /**
      * onItemsChanging override.
      * @protected
      */

    }, {
      key: "onItemsChanging",
      value: function onItemsChanging(sender, args) {
        if (args.action == common.NotifyCollectionChangedAction.Add) {
          for (var i = 0, l = args.newItems.length; i < l; i++) {
            this.beforeAddItem(args.newItems[i], args.index);
          }
        }

        this._itemsChanging.raiseEvent(this, args);
      }
    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        common.UIControl.isRegistering = false;
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var uisheet = new CSSStyleSheet();
        uisheet.replace(commonUi.uicss);
        var controlsheet = new CSSStyleSheet();
        controlsheet.replace(css_248z);
        var gridsheet = new CSSStyleSheet();
        gridsheet.replace(css_248z$1);
        var toolstripsheet = new CSSStyleSheet();
        toolstripsheet.replace(commonUi.toolstripcss);
        var tabcontrolsheet = new CSSStyleSheet();
        tabcontrolsheet.replace(commonUi.tabcontrolcss);
        var pickersheet = new CSSStyleSheet();
        pickersheet.replace(commonUi.pickercss);
        shadow.adoptedStyleSheets = [uisheet, controlsheet, gridsheet, toolstripsheet, tabcontrolsheet, pickersheet];
        var div = document.createElement('div');
        div.style.cssText = this.getAttribute('style');
        this.removeAttribute('style');
        div.id = this.getAttribute("id");
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = new PropertyGrid(div);
        view.shadowParent = shadow;
      }
    }]);

    return PropertyGrid;
  }(commonUi.ListContainer);

  /**
  * @namespace MindFusion.DataViews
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
        if (!common.UIControl.mindfusionWebComponents) commonUi.WebComponents.register();
        common.UIControl.isRegistering = true;

        if (g.customElements != undefined) {
          if (g.customElements.get('mindfusion-grid') == undefined) g.customElements.define('mindfusion-grid', Grid);
          if (g.customElements.get('mindfusion-propertygrid') == undefined) g.customElements.define('mindfusion-propertygrid', PropertyGrid);
          if (g.customElements.get('mindfusion-propertygridcontent') == undefined) g.customElements.define('mindfusion-propertygridcontent', PropertyGridContent);
        }

        common.UIControl.isRegistering = false;
      }
    }]);

    return WebComponents;
  }();

  exports.ArrayModel = ArrayModel;
  exports.BooleanType = BooleanType;
  exports.CellCustomDrawEventArgs = CellCustomDrawEventArgs;
  exports.CellEventArgs = CellEventArgs;
  exports.CellValidateEventArgs = CellValidateEventArgs;
  exports.CollectionType = CollectionType;
  exports.Command = Command;
  exports.CommandEventArgs = CommandEventArgs;
  exports.CommandType = CommandType;
  exports.CurrencyType = CurrencyType;
  exports.DateTimeType = DateTimeType;
  exports.DateType = DateType;
  exports.DeleteCommand = DeleteCommand;
  exports.DomRenderer = DomRenderer;
  exports.DynamicType = DynamicType;
  exports.Grid = Grid;
  exports.GridCell = GridCell;
  exports.GridColumn = GridColumn;
  exports.GridModel = GridModel;
  exports.ImageType = ImageType;
  exports.IntegerType = IntegerType;
  exports.LookupType = LookupType;
  exports.ObjectType = ObjectType;
  exports.PropertyGrid = PropertyGrid;
  exports.RealNumberType = RealNumberType;
  exports.RowAction = RowAction;
  exports.RowModifiedEventArgs = RowModifiedEventArgs;
  exports.RowModifyingEventArgs = RowModifyingEventArgs;
  exports.StringType = StringType;
  exports.UIControl = UIControl;
  exports.WebComponents = WebComponents;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
