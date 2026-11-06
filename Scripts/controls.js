(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/drawing')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/drawing'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Controls = {}), global.MindFusion.Drawing));
}(this, (function (exports, drawing) { 'use strict';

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
  * @namespace MindFusion.Controls
  */
  var g$3 = typeof window !== "undefined" ? window : global;
  g$3.regeneratorRuntime = undefined;
  var Base64 = /*#__PURE__*/function () {
    function Base64() {
      classCallCheck(this, Base64);
    }

    createClass(Base64, null, [{
      key: "_keyStr",
      get: function get() {
        return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
      }
    }, {
      key: "encode",
      value: function encode(input) {
        var output = "";
        var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
        var i = 0;
        input = Base64._utf8_encode(input);

        while (i < input.length) {
          chr1 = input.charCodeAt(i++);
          chr2 = input.charCodeAt(i++);
          chr3 = input.charCodeAt(i++);
          enc1 = chr1 >> 2;
          enc2 = (chr1 & 3) << 4 | chr2 >> 4;
          enc3 = (chr2 & 15) << 2 | chr3 >> 6;
          enc4 = chr3 & 63;

          if (isNaN(chr2)) {
            enc3 = enc4 = 64;
          } else if (isNaN(chr3)) {
            enc4 = 64;
          }

          output = output + Base64._keyStr.charAt(enc1) + Base64._keyStr.charAt(enc2) + Base64._keyStr.charAt(enc3) + Base64._keyStr.charAt(enc4);
        }

        return output;
      }
    }, {
      key: "decode",
      value: function decode(input) {
        var output = "";
        var chr1, chr2, chr3;
        var enc1, enc2, enc3, enc4;
        var i = 0;
        input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");

        while (i < input.length) {
          enc1 = Base64._keyStr.indexOf(input.charAt(i++));
          enc2 = Base64._keyStr.indexOf(input.charAt(i++));
          enc3 = Base64._keyStr.indexOf(input.charAt(i++));
          enc4 = Base64._keyStr.indexOf(input.charAt(i++));
          chr1 = enc1 << 2 | enc2 >> 4;
          chr2 = (enc2 & 15) << 4 | enc3 >> 2;
          chr3 = (enc3 & 3) << 6 | enc4;
          output = output + String.fromCharCode(chr1);

          if (enc3 != 64) {
            output = output + String.fromCharCode(chr2);
          }

          if (enc4 != 64) {
            output = output + String.fromCharCode(chr3);
          }
        }

        output = Base64._utf8_decode(output);
        return output;
      }
    }, {
      key: "_utf8_encode",
      value: function _utf8_encode(string) {
        string = string.replace(/\r\n/g, "\n");
        var utftext = "";

        for (var n = 0; n < string.length; n++) {
          var c = string.charCodeAt(n);

          if (c < 128) {
            utftext += String.fromCharCode(c);
          } else if (c > 127 && c < 2048) {
            utftext += String.fromCharCode(c >> 6 | 192);
            utftext += String.fromCharCode(c & 63 | 128);
          } else {
            utftext += String.fromCharCode(c >> 12 | 224);
            utftext += String.fromCharCode(c >> 6 & 63 | 128);
            utftext += String.fromCharCode(c & 63 | 128);
          }
        }

        return utftext;
      }
    }, {
      key: "_utf8_decode",
      value: function _utf8_decode(utftext) {
        var string = "";
        var i = 0;
        var c = 0,
            c2 = 0,
            c3 = 0;

        while (i < utftext.length) {
          c = utftext.charCodeAt(i);

          if (c < 128) {
            string += String.fromCharCode(c);
            i++;
          } else if (c > 191 && c < 224) {
            c2 = utftext.charCodeAt(i + 1);
            string += String.fromCharCode((c & 31) << 6 | c2 & 63);
            i += 2;
          } else {
            c2 = utftext.charCodeAt(i + 1);
            c3 = utftext.charCodeAt(i + 2);
            string += String.fromCharCode((c & 15) << 12 | (c2 & 63) << 6 | c3 & 63);
            i += 3;
          }
        }

        return string;
      }
    }]);

    return Base64;
  }();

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

  function _objectWithoutPropertiesLoose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;

    for (i = 0; i < sourceKeys.length; i++) {
      key = sourceKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      target[key] = source[key];
    }

    return target;
  }

  var objectWithoutPropertiesLoose$1 = _objectWithoutPropertiesLoose;

  var objectWithoutPropertiesLoose = objectWithoutPropertiesLoose$1;

  function _objectWithoutProperties(source, excluded) {
    if (source == null) return {};
    var target = objectWithoutPropertiesLoose(source, excluded);
    var key, i;

    if (Object.getOwnPropertySymbols) {
      var sourceSymbolKeys = Object.getOwnPropertySymbols(source);

      for (i = 0; i < sourceSymbolKeys.length; i++) {
        key = sourceSymbolKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
      }
    }

    return target;
  }

  var objectWithoutProperties = _objectWithoutProperties;

  /**
  * @namespace MindFusion.Controls
  */
  var g$2 = typeof window !== "undefined" ? window : global;
  if (typeof $skipLayout == "undefined") g$2.$skipLayout = {};
  if (typeof $break == "undefined") g$2.$break = {};
  /**
   * @class Contains helper functions.
   * @private
   */

  var ControlUtils = /*#__PURE__*/function () {
    function ControlUtils() {
      classCallCheck(this, ControlUtils);
    }

    createClass(ControlUtils, null, [{
      key: "generatePropFunctions",
      value:
      /**
      * Generates get/set function wrappers for properties.
      */
      function generatePropFunctions(proto) {
        function generate(prop, proto, setter) {
          var p = prop[0].toUpperCase() + prop.substring(1); //console.log(p);

          if (!proto["get" + p]) {
            proto["get" + p] = function () {
              return this[prop];
            };
          }

          if (setter && !proto["set" + p]) proto["set" + p] = function (val) {
            this[prop] = val;
          };
        }

        if (ControlUtils.generatedClasses.has(proto)) return;
        ControlUtils.generatedClasses.set(proto); //console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>" + proto.constructor.name);

        var props = Object.getOwnPropertyDescriptors(proto);
        Object.entries(props).map(function (d) {
          if (!d[0].startsWith("_") && d[1].get instanceof Function) generate(d[0], proto, d[1].set instanceof Function);
        });
      }
    }, {
      key: "isInstanceOfType",
      value: function isInstanceOfType(typeToCheck, instance) {
        return instance instanceof typeToCheck;
      }
      /**
      * Registers a type with the specifies name and base type.
      * @param {Object} type The type to register.
      * @param {String} typeName The class name.
      * @param {Object} [baseType] The base type.
      */

    }, {
      key: "registerClass",
      value: function registerClass(type, typeName, baseType) {
        if (baseType && !(type instanceof baseType)) {
          var proto = {};
          Object.getOwnPropertyNames(type.prototype).forEach(function (p) {
            proto[p] = type.prototype[p];
          }); //type.prototype = Object.create(baseType.prototype);

          Object.setPrototypeOf(type.prototype, baseType.prototype);
          type.prototype.constructor = type;
          type.__typeName = typeName;
          Object.getOwnPropertyNames(proto).forEach(function (p) {
            type.prototype[p] = proto[p];
          });
        } else {
          type.__typeName = typeName;
        }
      }
    }, {
      key: "mixin",
      value: function mixin(target, source) {
        // ignore the Function-properties
        var _Object$getOwnPropert = Object.getOwnPropertyDescriptors(source);
            _Object$getOwnPropert.name;
            _Object$getOwnPropert.length;
            _Object$getOwnPropert.prototype;
            var statics = objectWithoutProperties(_Object$getOwnPropert, ["name", "length", "prototype"]);

        Object.defineProperties(target, statics); // ignore the constructor

        var _Object$getOwnPropert2 = Object.getOwnPropertyDescriptors(source.prototype);
            _Object$getOwnPropert2.constructor;
            var proto = objectWithoutProperties(_Object$getOwnPropert2, ["constructor"]);

        Object.defineProperties(target.prototype, proto);
        return target;
      }
    }, {
      key: "writeObject",
      value: function writeObject(object) {
        if (object == null) return null; // roundtrip

        if (object.typeId != undefined) {
          if (+object.typeId == 0 && object.className) return object;
        }

        var typeId = 0;

        if (typeof object === "string") {
          typeId = 1; // string
        } else if (typeof object === "boolean") {
          typeId = 2; // bool
        } else if (typeof object === "number") {
          if (ControlUtils.isFloat(object)) {
            typeId = 6; // double
          } else {
            typeId = 8; // int64
          }
        }

        var obj = {
          typeId: typeId,
          value: object
        };
        return obj;
      }
    }, {
      key: "readObject",
      value: function readObject(json) {
        if (!json) return null;

        if (json.typeId != undefined) {
          // roundtrip
          if (+json.typeId == 0 && json.className) {
            return json;
          }

          return json.value;
        }

        return json;
      }
    }, {
      key: "writeTag",
      value: function writeTag(item, tagValue, propertyName, control) {
        if (tagValue == null) return null; // If the tag is not custom-serialized or the underlying
        // diagram is null, save it as an arbitrary object

        var serialized = false;

        if (control) {
          if (control.raiseSerializeTag) {
            var params = {
              item: item,
              tag: tagValue,
              propertyName: propertyName,
              jsonObject: {}
            };
            serialized = control.raiseSerializeTag(params);
            if (serialized) return params.jsonObject;
          }
        }

        return ControlUtils.writeObject(tagValue);
      }
    }, {
      key: "readTag",
      value: function readTag(json, item, propertyName, control) {
        if (json == null) return null;
        var params = {
          item: item,
          tag: null,
          propertyName: propertyName,
          jsonObject: json
        };
        var serialized = false;
        if (control.raiseDeserializeTag) serialized = control.raiseDeserializeTag(params);
        if (!serialized) return ControlUtils.readObject(json);
        return params.tag;
      }
    }, {
      key: "isNumber",
      value: function isNumber(num) {
        return !isNaN(num - 0);
      }
    }, {
      key: "isFloat",
      value: function isFloat(number) {
        return !/^-?\d+$/.test(String(number));
      }
    }]);

    return ControlUtils;
  }();
  ControlUtils.generatedClasses = new Map();

  function _createSuper$3(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$3(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$3() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /** 
  * @class The base type of classes that define arguments passed to event handler functions.
  */

  var EventArgs = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the EventArgs class.
    * @constructor
    */
    function EventArgs() {
      classCallCheck(this, EventArgs);
    }
    /**
    * Gets or sets a value indicating whether the event has been handled.
    * @type {Boolean}
       * @summary true to indicate that the event has been handled, or false otherwise.
    */


    createClass(EventArgs, [{
      key: "handled",
      get: function get() {
        return this._handled;
      },
      set: function set(value) {
        this._handled = value;
      }
    }], [{
      key: "Empty",
      get: function get() {
        return new EventArgs();
      }
    }]);

    return EventArgs;
  }();
  /**
  * @class Provides a value to use with cancellable events.
  * @augments EventArgs
  */

  var CancelEventArgs = /*#__PURE__*/function (_EventArgs) {
    inherits(CancelEventArgs, _EventArgs);

    var _super = _createSuper$3(CancelEventArgs);

    /**
    * Initializes a new instance of the CancelEventArgs class.
    * @constructor
    * @class Contains the arguments passed to handlers of cancellable events.
    */
    function CancelEventArgs() {
      var _this;

      classCallCheck(this, CancelEventArgs);

      _this = _super.call(this);

      if (ControlUtils.propFunctions) {
        ControlUtils.generatePropFunctions(CancelEventArgs.prototype);
      }

      return _this;
    }
    /**
    * Gets or sets a value indicating whether to allow the current operation.
    * @type {Boolean}
       * @summary true to cancel the operation, or false otherwise.
    */


    createClass(CancelEventArgs, [{
      key: "cancel",
      get: function get() {
        return this._cancel;
      },
      set: function set(value) {
        this._cancel = value;
      }
    }]);

    return CancelEventArgs;
  }(EventArgs);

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

  /**
  * @namespace MindFusion.Controls
  */

  /**
  * @class Defines all events raised in the Controls namespace.
  */
  var Events = /*#__PURE__*/function () {
    function Events() {
      classCallCheck(this, Events);
    }

    createClass(Events, null, [{
      key: "controlLoaded",
      get:
      /**
      * Raised when the control is loaded.
         * @type {String}
         * @summary A string containing the event name.
      */
      function get() {
        return "controlLoaded";
      }
      /**
      * Raised before the control is unloaded.
         * @type {String}
         * @summary A string containing the event name.
      */

    }, {
      key: "controlUnloading",
      get: function get() {
        return "controlUnloading";
      }
      /**
      * Raised when the control is unloaded.
         * @type {String}
         * @summary A string containing the event name.
      */

    }, {
      key: "controlUnloaded",
      get: function get() {
        return "controlUnloaded";
      }
    }]);

    return Events;
  }();
  /**
  * @class Represents a dispatcher for an event.
  */

  var EventDispatcher = /*#__PURE__*/function () {
    /**
     * Creates a new instance of the EventDispatcher class.
     */
    function EventDispatcher() {
      classCallCheck(this, EventDispatcher);

      this.handlers = [];
    }
    /**
    * Subcribes an event listener to this event.
    */


    createClass(EventDispatcher, [{
      key: "addEventListener",
      value: function addEventListener(handler) {
        var index = this.handlers.indexOf(handler);
        if (index == -1) this.handlers.push(handler);
      }
      /**
      * Removes an event listener from this event.
      */

    }, {
      key: "removeEventListener",
      value: function removeEventListener(handler) {
        var index = this.handlers.indexOf(handler);
        if (index > -1) this.handlers.splice(index);
      }
      /**
      * Raises the event.
      */

    }, {
      key: "raiseEvent",
      value: function raiseEvent(sender, args) {
        this.handlers.slice(0).forEach(function (h) {
          return h(sender, args);
        });
      }
      /**
      * Raises the event asynchronously.
      */

    }, {
      key: "raiseEventAsync",
      value: function () {
        var _raiseEventAsync = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee2(sender, args) {
          return regenerator.wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  this.handlers.slice(0).forEach( /*#__PURE__*/function () {
                    var _ref = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(h) {
                      return regenerator.wrap(function _callee$(_context) {
                        while (1) {
                          switch (_context.prev = _context.next) {
                            case 0:
                              _context.next = 2;
                              return h(sender, args);

                            case 2:
                            case "end":
                              return _context.stop();
                          }
                        }
                      }, _callee);
                    }));

                    return function (_x3) {
                      return _ref.apply(this, arguments);
                    };
                  }());

                case 1:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2, this);
        }));

        function raiseEventAsync(_x, _x2) {
          return _raiseEventAsync.apply(this, arguments);
        }

        return raiseEventAsync;
      }()
    }]);

    return EventDispatcher;
  }();

  /**
  * @class Disposable abstract class.
  */

  var Disposable = /*#__PURE__*/function () {
    function Disposable() {
      var _this = this;

      classCallCheck(this, Disposable);

      this._loaded = true; // web comps
      //		this.eventHandlers = Disposable.eventHandlerList();

      this.unloadDelegate = function () {
        _this.dispose();
      };
    } // dispose would be overriden in Control from mixin


    createClass(Disposable, [{
      key: "loaded",
      get: function get() {
        return this._loaded; //		return this.eventHandlers != null;
      }
    }, {
      key: "addEventListener",
      value:
      /**
      * Registers a single event listener on the instance.
      * @param {String | EventDispatcher} event The event to listen to.
      * @param {Function} handler Represents the method that will handle the event specified with eventName.
      * @param {Object} [element] For internal use.
      */
      function addEventListener(event, handler, element) {
        if (element == undefined) element = this;
        if (event instanceof EventDispatcher) event.addEventListener(handler);else element[event].addEventListener(handler); //Disposable.addHandler(element, name, handler);
      }
      /**
      * Removes a single event listener attached to the instance.
      * @param {String  | EventDispatcher} event The event.
      * @param {Function} handler Represents the method that handles the event specified with eventName.
      * @param {Object} [element] For internal use.
      */

    }, {
      key: "removeEventListener",
      value: function removeEventListener(event, handler, element) {
        if (element == undefined) element = this;
        if (event instanceof EventDispatcher) event.removeEventListener(handler);else element[event].removeEventListener(handler); //Disposable.removeHandler(element, name, handler);
      }
      /**
      * Raises an event.
      * @param {String | EventDispatcher} event The the event to raise.
      * @param {EventArgs} args An instance of type EventArgs that holds data for the event specified with eventName.
      * @param {Object} [element] For internal use.
      */

    }, {
      key: "raiseEvent",
      value: function raiseEvent(event, args, element) {
        if (element == undefined) element = this;
        if (event instanceof EventDispatcher) event.raiseEvent(element, args);else element[event].raiseEvent(element, args); // var handler = Disposable.getHandler(element, eventName);
        // if (handler != null)
        // 	handler(element, args);
      }
    }, {
      key: "raiseEventAsync",
      value: function () {
        var _raiseEventAsync = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee(event, args, element) {
          return regenerator.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  if (element == undefined) element = this;

                  if (!(event instanceof EventDispatcher)) {
                    _context.next = 6;
                    break;
                  }

                  _context.next = 4;
                  return event.raiseEventAsync(element, args);

                case 4:
                  _context.next = 8;
                  break;

                case 6:
                  _context.next = 8;
                  return element[event].raiseEventAsync(element, args);

                case 8:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function raiseEventAsync(_x, _x2, _x3) {
          return _raiseEventAsync.apply(this, arguments);
        }

        return raiseEventAsync;
      }()
    }, {
      key: "prepareScriptEvent",
      value:
      /**
      * For internal use only.
      * @private
      */
      function prepareScriptEvent(eventName, script) {
        if (!script || script == '') return;
        var fn = new Function('sender', 'args', 'return ' + script + '(sender, args)');
        this.addEventListener(eventName, fn);
      }
    }], [{
      key: "disposeInstance",
      value: function disposeInstance(instance) {
        //		instance.eventHandlers = null;
        var g = typeof window !== "undefined" ? window : global;
        g.removeEventListener("unload", instance.unloadDelegate);
      }
    }, {
      key: "eventHandlerList",
      value: function eventHandlerList() {
        return new Map();
      }
    }, {
      key: "registerDisposableObject",
      value: function registerDisposableObject(instance) {
        var g = typeof window !== "undefined" ? window : global;
        g.addEventListener("unload", instance.unloadDelegate);
      }
    }, {
      key: "addHandler",
      value: function addHandler(instance, eventName, handler) {
        if (!instance.eventHandlers) {
          instance.eventHandlers = Disposable.eventHandlerList();
        }

        var eventList = Disposable.getEvent(instance, eventName, true);
        eventList.push(handler);
      }
    }, {
      key: "getHandler",
      value: function getHandler(instance, eventName) {
        var event = Disposable.getEvent(instance, eventName);
        if (!event || event.length === 0) return null;
        return function (source, args) {
          var i = event.length;

          while (i--) {
            event[i](source, args);
          }
        };
      } // static getHandlerAsync(instance, eventName) {
      // 	var event = Disposable.getEvent(instance, eventName);
      // 	if (!event || (event.length === 0)) return null;
      // 	return ((async (source, args) => {
      // 		var i = event.length;
      // 		while (i--) {
      // 			await event[i](source, args);
      // 		}
      // 	}));
      // }

    }, {
      key: "removeHandler",
      value: function removeHandler(instance, eventName, handler) {
        if (!instance) return;

        if (instance.eventHandlers) {
          var event = Disposable.getEvent(instance, eventName);
          if (!event) return;
          var index = event.indexOf(handler);

          if (index > -1) {
            event.splice(index, 1);
          }
        }

        if (instance instanceof Element || instance instanceof Document || instance instanceof Window) instance.removeEventListener(eventName, handler);
      }
    }, {
      key: "getEvent",
      value: function getEvent(instance, eventName, create) {
        if (instance[eventName] instanceof EventDispatcher) return instance[eventName].handlers;
        if (!instance.eventHandlers) return null;

        if (!instance.eventHandlers.has(eventName)) {
          if (!create) return null;
          instance.eventHandlers.set(eventName, []);
        }

        return instance.eventHandlers.get(eventName);
      }
    }]);

    return Disposable;
  }();

  function _createSuper$2(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$2(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$2() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class Handles drawing on a CanvasRenderingContext2D.
  * @augments Disposable
  */

  var Canvas = /*#__PURE__*/function (_Disposable) {
    inherits(Canvas, _Disposable);

    var _super = _createSuper$2(Canvas);

    /**
    * Initializes a new instance of the Canvas class.	
    * @constructor
    */
    function Canvas() {
      var _this;

      classCallCheck(this, Canvas);

      _this = _super.call(this);
      _this.elements = [];
      _this.font = new drawing.Font("sans-serif", 4);
      /**
      * The unit of measure used for logical coordinates.
      * @type {GraphicsUnit} 
      */

      _this._measureUnit = drawing.GraphicsUnit.Pixel;
      /**
      * The object's bounds.
      * @type {Rect} 
      */

      _this._bounds = new drawing.Rect(0, 0, 0, 0);
      _this.invalidRect = null;
      _this.minVisibleFontSize = 0;

      _this.repaintDelegate = function () {
        return _this.repaint();
      };

      _this.sizeChanging = new EventDispatcher();
      _this.beforePaint = new EventDispatcher();

      if (ControlUtils.propFunctions) {
        ControlUtils.generatePropFunctions(Canvas.prototype);
        ControlUtils.generatePropFunctions(drawing.Text.prototype);
        ControlUtils.generatePropFunctions(drawing.Path.prototype);
      }

      return _this;
    }

    createClass(Canvas, [{
      key: "initialize",
      value: function initialize(context) {
        this.context = context;
      }
      /**
      * Overrides Disposable.dispose
      */

    }, {
      key: "dispose",
      value: function dispose() {
        this.context = null;
        Disposable.disposeInstance(this);
      }
      /**
      * Sets the underlying Canvas element's bounds.
      * @param {Rect} value A Rect instance.
      */

    }, {
      key: "bounds",
      get:
      /**
      * Gets the underlying Canvas element's bounds.
      * @type {Rect}
      * @summary A Rect instance.
      */
      function get() {
        return this._bounds;
      }
      /**
      * Gets the current scale of this Canvas.
      * @type {Number}
      * @summary The scale.
      * @private
      */
      ,
      set: function set(value) {
        if (!this._bounds.equals(value)) {
          this._bounds = value;

          if (this.context) {
            this.invalidRect = null;
            this.raiseEvent(this.sizeChanging, EventArgs.Empty);
          }
        }
      }
    }, {
      key: "scale",
      get: function get() {
        return this.context ? this.context._mf_scale : undefined;
      }
      /**
      * Gets or sets the unit of measure used for logical coordinates.
      * @type {GraphicsUnit}
      * @summary A member of the GraphicsUnit enumeration.
      */

    }, {
      key: "measureUnit",
      get: function get() {
        return this._measureUnit;
      },
      set: function set(value) {
        if (this._measureUnit !== value) {
          this._measureUnit = value;

          if (this.context) {
            //this.repaint();
            this.invalidRect = null;
            this.raiseEvent(this.sizeChanging, EventArgs.Empty);
          }
        }
      }
    }, {
      key: "backgroundImage",
      get: function get() {
        return null;
      }
    }, {
      key: "backgroundImageSize",
      get: function get() {
        return new drawing.Size(0, 0);
      }
    }, {
      key: "backgroundImageAlign",
      get: function get() {
        return drawing.ImageAlign.Center;
      }
    }, {
      key: "clear",
      value: function clear() {
        var b = this.bounds;

        if (this.context._mf_transform) {
          var sb = this.context._mf_transform.transformRect(b);

          this.context.clearRect(sb.x, sb.y, sb.width, sb.height);
        } else this.context.clearRect(0, 0, b.width, b.height);
      }
      /**
      * Repaints the canvas.
      * @param {Object} [printOptions] For internal use.
      */

    }, {
      key: "repaint",
      value: function repaint(printOptions) {
        if (!this.loaded) return;
        this.repainting = true;
        this.repaintId = null;
        var repaintArgs = new EventArgs();
        repaintArgs.printOptions = printOptions;
        this.raiseEvent(this.beforePaint, repaintArgs);
      }
    }, {
      key: "doRepaint",
      value: function doRepaint(repaintArgs) {
        var clipRect = this.invalidRect;
        if (clipRect == drawing.Rect.empty) clipRect = null;
        var matrix = repaintArgs.matrix;
        this.context = repaintArgs.context;
        var scale = repaintArgs.scale;
        if (!this.context) return;
        if (repaintArgs.printOptions) clipRect = repaintArgs.printOptions.clip;
        this.context._mf_transform = matrix;
        this.context._mf_scale = scale;
        this.context._mf_strokeScale = repaintArgs.strokeScale;
        this.context._mf_minVisibleFontSize = this.minVisibleFontSize;
        this.context._mf_measureUnit = this.measureUnit; // set clip rectangle, transformed to pixel coordinates or otherwise
        // there are various antialiasing glitches showing at clip borders

        this.context.save();

        if (clipRect != null) {
          var clip = this.context._mf_transform.transformRect(clipRect);

          clip.expandToInt();
          clip.setClip(this.context);
        }

        this.context.save(); // draw background color or image

        this.drawBackground(); // apply measure unit and zoom scale

        this.context.transform.apply(this.context, matrix.matrix()); // invalid area debug mode

        if (clipRect && this.debugShowInvalidArea) {
          this.context.strokeStyle = "red";
          this.context.strokeRect(clipRect.x, clipRect.y, clipRect.width, clipRect.height);
        }

        var drawShadows = false;

        if (clipRect == null) {
          clipRect = repaintArgs.viewport;
        } else {
          if (repaintArgs.viewport) clipRect = clipRect.intersect(repaintArgs.viewport);
        } // draw diagram elements


        var zOrder = this.getZOrder();

        for (var i = 0; i < zOrder.length; i++) {
          var element = zOrder[i];
          if (element.invisible) continue;
          var item = element.item;

          if (item) {
            if (item.topLevel == false) continue;

            if (clipRect != null) {
              var repaintRect = item.getRepaintBounds();
              if (!repaintRect.intersectsWith(clipRect)) continue;
            }
          }

          element.draw(this.context, drawShadows, false);
        }

        if (this.raiseEvent) {
          if (repaintArgs == null) repaintArgs = new EventArgs();
          repaintArgs.clipRect = clipRect;
          this.raiseEvent(this.repainted, repaintArgs);
        }

        this.context.restore();
        this.context.restore();
        this.invalidRect = drawing.Rect.empty;
        this.repainting = false;
      }
    }, {
      key: "isTransparent",
      value: function isTransparent(fillStyle) {
        if (!fillStyle) return false;
        if (fillStyle.toLowerCase && fillStyle.toLowerCase() == "transparent") return true;

        if (fillStyle.indexOf && fillStyle.split && fillStyle.indexOf("rgba") == 0) {
          var parts = fillStyle.split(",");
          if (parts.length > 3 && parts[3] == "0)") return true;
        }
        /*			var rgba = Utils.parseColor(fillStyle);
        			if (rgba == null)
        				return false;
        
        			if (typeof rgba.alpha == "undefined" || rgba.alpha === null)
        				return false;
        
        			return rgba.alpha < 255;*/


        return false;
      }
    }, {
      key: "drawBackground",
      value: function drawBackground(zoomFactor, disabled) {
        var b = this.bounds;

        var sb = this.context._mf_transform.transformRect(b);

        var scale = (zoomFactor != undefined ? zoomFactor : 100) / 100;
        var fillStyle;
        if (disabled) fillStyle = "#ececec";else fillStyle = drawing.DrawingUtils.getBrush(this.context, this.effectiveBackBrush != null ? this.effectiveBackBrush : this.backBrush, sb);
        this.context.save();
        if (this.isTransparent(fillStyle)) this.context.clearRect(sb.x, sb.y, sb.width, sb.height);
        this.context.beginPath();
        this.context.rect(sb.x, sb.y, sb.width, sb.height);
        this.context.fillStyle = fillStyle;
        this.context.fill();
        this.context.restore();
        var img = this.backgroundImage;
        var imgSize = new drawing.Size(this.backgroundImageSize.width * scale, this.backgroundImageSize.height * scale);
        var align = this.backgroundImageAlign;

        if (img && img.loaded) {
          var a = drawing.ImageAlign;

          switch (align) {
            case a.Center:
              this.context.drawImage(img, (sb.right() + sb.x - imgSize.width) / 2, (sb.bottom() + sb.y - imgSize.height) / 2, imgSize.width, imgSize.height);
              break;

            case a.Fit:
              var rb = sb.width / sb.height;
              var ri = imgSize.width / imgSize.height;
              if (rb > ri) this.context.drawImage(img, (sb.right() + sb.x - imgSize.width * ri) / 2, sb.y, ri * imgSize.height, sb.height);else this.context.drawImage(img, sb.x, (sb.bottom() + sb.y - imgSize.width / ri) / 2, sb.width, ri * imgSize.width);
              break;

            case a.Stretch:
              this.context.drawImage(img, sb.x, sb.y, sb.width, sb.height);
              break;

            case a.Tile:
              for (var w = 0; w < sb.width; w += imgSize.width) {
                for (var h = 0; h < sb.height; h += imgSize.height) {
                  this.context.drawImage(img, w, h, imgSize.width, imgSize.height);
                }
              }

              break;

            case a.TopLeft:
              this.context.drawImage(img, sb.x, sb.y, imgSize.width, imgSize.height);
              break;

            case a.BottomLeft:
              this.context.drawImage(img, sb.x, sb.bottom() - imgSize.height, imgSize.width, imgSize.height);
              break;

            case a.TopRight:
              this.context.drawImage(img, sb.right() - imgSize.width, sb.y, imgSize.width, imgSize.height);
              break;

            case a.BottomRight:
              this.context.drawImage(img, sb.right() - imgSize.width, sb.bottom() - imgSize.height, imgSize.width, imgSize.height);
              break;

            case a.TopCenter:
              this.context.drawImage(img, sb.x + sb.width / 2 - imgSize.width / 2, sb.y, imgSize.width, imgSize.height);
              break;

            case a.BottomCenter:
              this.context.drawImage(img, sb.x + sb.width / 2 - imgSize.width / 2, sb.bottom() - imgSize.height, imgSize.width, imgSize.height);
              break;

            case a.MiddleLeft:
              this.context.drawImage(img, sb.x, sb.y + sb.height / 2 - imgSize.height / 2, imgSize.width, imgSize.height);
              break;

            case a.MiddleRight:
              this.context.drawImage(img, sb.right() - imgSize.width, sb.y + sb.height / 2 - imgSize.height / 2, imgSize.width, imgSize.height);
              break;
          }
        }
      }
    }, {
      key: "drawShadows",
      value: function drawShadows(clipRect) {
        var zOrder = this.getZOrder();

        for (var i = 0; i < zOrder.length; i++) {
          var element = zOrder[i];
          if (element.invisible) continue;
          var item = element.item;

          if (item) {
            if (item.topLevel == false) continue;

            if (clipRect != null) {
              var repaintRect = item.getRepaintBounds();
              if (!repaintRect.intersectsWith(clipRect)) continue;
            }
          }

          element.draw(this.context, true, true);
        }
      } //Helpers

    }, {
      key: "measureString",
      value: function measureString(text, font, bounds, styled, ignoreTransform, polygonalTextLayout, outlinePoints) {
        if (!this.context) return new drawing.Rect(0, 0, 20, 10);
        if (!bounds) bounds = new drawing.Rect(0, 0, Number.MAX_VALUE, Number.MAX_VALUE);
        var t = new drawing.Text(text, bounds);
        t.font = font;
        t.padding = new drawing.Thickness(0, 0, 0, 0);
        t.enableStyledText = styled;
        t.ignoreTransform = ignoreTransform;
        t.polygonalTextLayout = polygonalTextLayout;
        t.outlinePoints = outlinePoints;
        this.context.save();
        this.context.font = font.toString();
        var size;

        if (styled) {
          size = t.measureStyledText(this.context, bounds.width);
        } else {
          size = t.measurePlainText(this.context, bounds.width);
        }

        this.context.restore();
        return size;
      }
    }, {
      key: "measureTextLines",
      value: function measureTextLines(text, bounds) {
        if (!this.context || !text) return new drawing.Rect(0, 0, 20, 10);
        if (!bounds) bounds = new drawing.Rect(0, 0, Number.MAX_VALUE, Number.MAX_VALUE);
        this.context.save();
        this.context.font = text.font.toString();
        this.context.scale(this.scale, this.scale);
        var lines = text.getLines(this.context, bounds);
        var lw = 0;

        for (var i = 0; i < lines.length; i++) {
          lw = Math.max(lw, this.context.measureText(lines[i]).width);
        }

        this.context.restore(); //if (this.scale)
        //	lw = lw / this.scale;

        return lw;
      }
    }, {
      key: "getRectIntersection",
      value: function getRectIntersection(rect, point1, point2, pt) {
        var rc = new drawing.Rect.fromLTRB(point1.x, point1.y, point2.x, point2.y);
        rc = drawing.DrawingUtils.normalizeRect(rc);
        var x1 = point1.x;
        var y1 = point1.y;
        var x2 = point2.x;
        var y2 = point2.y;

        if (x1 === x2) {
          pt.x = x1; // try with the top line

          pt.y = rect.y;
          if (pt.x >= rect.x && pt.x <= rect.right() && pt.y >= rc.y && pt.y <= rc.bottom()) return; // try with the bottom line

          pt.y = rect.bottom();
          if (pt.x >= rect.x && pt.x <= rect.right() && pt.y >= rc.y && pt.y <= rc.bottom()) return;
        } else if (y1 === y2) {
          pt.y = y1; // Try with the left line segment

          pt.x = rect.x;
          if (pt.y >= rect.y && pt.y <= rect.bottom() && pt.x >= rc.x && pt.x <= rc.right()) return; // Try with the right line segment

          pt.x = rect.right();
          if (pt.y >= rect.y && pt.y <= rect.bottom() && pt.x >= rc.x && pt.x <= rc.right()) return;
        } else {
          var a = (y1 - y2) / (x1 - x2);
          var b = (x1 * y2 - x2 * y1) / (x1 - x2); // Try with the top line

          pt.y = rect.y;
          pt.x = (pt.y - b) / a;
          if (pt.x >= rect.x && pt.x <= rect.right() && pt.y <= rect.bottom() && pt.y >= rc.y && pt.y <= rc.bottom()) return; // Try with the bottom line

          pt.y = rect.bottom();
          pt.x = (pt.y - b) / a;
          if (pt.x >= rect.x && pt.x <= rect.right() && pt.y >= rect.y && pt.y >= rc.y && pt.y <= rc.bottom()) return; // Try with the left line

          pt.x = rect.x;
          pt.y = a * pt.x + b;
          if (pt.y >= rect.y && pt.y <= rect.bottom() && pt.x <= rect.right() && pt.x >= rc.x && pt.x <= rc.right()) return; // Try with the right line

          pt.x = rect.right();
          pt.y = a * pt.x + b;
          if (pt.y >= rect.y && pt.y <= rect.bottom() && pt.x >= rect.x && pt.x >= rc.x && pt.x <= rc.right()) return;
        }
      }
    }, {
      key: "addElement",
      value: function addElement(element) {
        this.elements.push(element); // add element to cached z order if its zIndex is max value, otherwise invalidate cache

        if (this.cachedZOrder && (element.zIndex === Number.MAX_VALUE || element.zIndex === undefined)) this.cachedZOrder.push(element);else this.cachedZOrder = null; // deferred redraw

        if (element.item && element.item.invalidate) element.item.invalidate(false);else this.invalidate(getRepaintBounds(element, this.context));
      }
    }, {
      key: "removeElement",
      value: function removeElement(element) {
        this.elements.splice(this.elements.indexOf(element), 1);
        if (this.cachedZOrder) this.cachedZOrder.splice(this.cachedZOrder.indexOf(element), 1); // deferred redraw

        this.invalidate(getRepaintBounds(element, this.context));
      }
      /**
      * Invalidates the canvas or a region of the canvas, causing it to be repainted.
      * @param {Rect} [rect] A Rect instance specifying the region that 
      * should be repainted. If not specified, the whole diagram will be repainted.
      * @param {Boolean} [force] true to force redraw even if currently painting, or false otherwise.
      */

    }, {
      key: "invalidate",
      value: function invalidate(rect, force) {
        if (!this.context) return;

        if (rect == null) {
          this.invalidRect = null;
        } else if (this.invalidRect != null) {
          if (this.invalidRect == drawing.Rect.empty) this.invalidRect = rect.clone();else this.invalidRect = rect.union(this.invalidRect);
        }

        if (this.repainting && !force) return;

        if (typeof window !== "undefined") {
          if (!this.repaintId) {
            this.repaintId = window.requestAnimationFrame(this.repaintDelegate);
          }
        }
      }
    }, {
      key: "invalidateZOrder",
      value: function invalidateZOrder() {
        this.cachedZOrder = null;
        this.invalidate();
      }
    }, {
      key: "getZOrder",
      value: function getZOrder() {
        if (!this.cachedZOrder) {
          this.cachedZOrder = toConsumableArray(this.elements);
          this.cachedZOrder.sort(compareZ);
        }

        if (this.updateContainersZOrder) this.updateContainersZOrder();
        return this.cachedZOrder;
      }
    }, {
      key: "drawDashLine",
      value: function drawDashLine(fromX, fromY, toX, toY) {
        this.context.moveTo(fromX, fromY);
        this.context.lineTo(toX, toY);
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
        this._minVisibleFontSize = value;
      }
      /**
      * Raised when the canvas has been repainted.
      * @event repaint
        * @type {EventDispatcher}
        * @property {Canvas} sender
        * @property {EventArgs} args
      */

    }, {
      key: "repainted",
      get: function get() {
        if (!this._repainted) this._repainted = new EventDispatcher();
        return this._repainted;
      }
    }]);

    return Canvas;
  }(Disposable);

  function getRepaintBounds(element, context) {
    if (context && context._mf_scale) {
      var lw = (element.strokeThickness ? element.strokeThickness : 1) / context._mf_scale;
      lw += 1 / context._mf_scale;
    } else {
      var lw = 1;
    }

    if (element.getRepaintBounds) return element.getRepaintBounds().adjusted(-lw, -lw, lw, lw);else if (element.getBounds) return element.getBounds().adjusted(-lw, -lw, lw, lw);else return null;
  }

  function compareZ(e1, e2) {
    var i1 = e1.zIndex;
    if (i1 === undefined) i1 = Number.MAX_VALUE;
    var i2 = e2.zIndex;
    if (i2 === undefined) i2 = Number.MAX_VALUE;
    if (i1 < i2) return -1;
    if (i1 > i2) return 1;
    return 0;
  }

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

  /**
  * @namespace MindFusion.Controls
  */
  var g$1 = typeof window !== "undefined" ? window : global;
  /**
  * @class A base class for MindFusion controls.
  * @augments Disposable
  */

  var Control = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Control class.	
    * @constructor
    * @param {HTMLElement} element The DOM Element this Control is associated with.
    */
    function Control(element, componentType) {
      var _this = this;

      classCallCheck(this, Control);

      var result = this;
      if (Control.mindfusionWebComponents) result = Reflect.construct(g$1.HTMLElement, [], componentType || Control);
      result._element = element;
      result._enabled = true;

      if (ControlUtils.propFunctions) {
        ControlUtils.generatePropFunctions(Control.prototype);
      }

      result._licenseLocation = "";

      var Messenger = function () {
        var licenseKey = null;
        var licenseLink = null;
        var start, startXhr;
        var d = null,
            dm = null,
            ns;
        var rd = new Date(2026, 3, 28); // note: Month is zero-based

        var f,
            dt,
            checked = false,
            nowait = false,
            invld = true;
        var dec = String.fromCharCode;
        if (!start) start = new Date().getTime();

        function drawMessage(control) {
          if (!d && new Date().getTime() - start > 8000) {
            d = control;
          }

          if (!d) return;
          if (req(control)) return;
          dm = dec.apply(undefined, control.dashStops || control.constructor.tm);
          ns = dm == 0 ? "" : control.constructor.ns;
          var h = control.targetElement;

          if (h) {
            h.innerHTML = ns + dm;
            if (control.onTarget) control.onTarget();
          } else if (control.canvas || control.context) {
            var bounds = new drawing.Rect(10, 10, null, null);
            var text = new drawing.Text(ns + dm, bounds);
            text.pen = "#FC1010";
            text.font = new drawing.Font("sans-serif", 12);
            text.ignoreTransform = true;
            text.draw(control.context || control.canvas.context);
          }
        }

        function logMeInConsole() {
          return String.fromCharCode.apply(undefined, [32, 108, 105, 99, 101, 110, 115, 101, 100, 32, 116, 111, 32]);
        }

        function ab2str(buf) {
          return String.fromCharCode.apply(null, new Uint16Array(buf));
        }

        function str2ab(str) {
          var buf = new ArrayBuffer(str.length * 2);
          var bufView = new Uint16Array(buf);

          for (var i = 0, strLen = str.length; i < strLen; i++) {
            bufView[i] = str.charCodeAt(i);
          }

          return buf;
        }

        var isBase64 = function isBase64(value) {
          return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value);
        };

        function req(control) {
          var getLicenseKey = function getLicenseKey() {
            return licenseKey || Control.licenseKey;
          };

          var lc2 = function lc2() {
            var content = String.fromCharCode.apply(undefined, [90, 107, 89, 108, 77, 85, 90, 87, 87, 69, 81, 108, 77, 85, 89, 108, 77, 68, 99, 108, 77, 85, 90, 81, 86, 70, 78, 90, 74, 84, 86, 67, 83, 69, 53, 85, 85, 108, 77, 108, 77, 84, 78, 89, 83, 67, 85, 119, 78, 110, 66, 85, 85, 49, 107, 108, 78, 48, 74, 73, 84, 108, 82, 83, 85, 121, 85, 120, 82, 105, 85, 120, 77, 83, 85, 120, 82, 107, 115, 108, 78, 85, 78, 82, 83, 70, 103, 108, 77, 85, 89, 108, 77, 68, 99, 108, 77, 85, 89, 108, 77, 69, 89, 108, 77, 68, 81, 108, 77, 68, 81, 108, 77, 68, 81, 108, 77, 84, 65, 108, 77, 69, 77, 108, 77, 69, 89, 108, 77, 84, 65, 108, 77, 69, 85, 108, 77, 69, 78, 112, 74, 84, 66, 71, 74, 84, 66, 71, 74, 84, 65, 51, 74, 84, 66, 69, 74, 84, 66, 69, 74, 84, 65, 51, 74, 84, 66, 69, 74, 84, 66, 69, 74, 84, 69, 122, 74, 84, 66, 69, 74, 84, 66, 69, 74, 84, 66, 69, 90, 121, 85, 120, 82, 105, 85, 48, 77, 67, 85, 120, 77, 85, 89, 108, 77, 85, 90, 87, 87, 69, 81, 108, 77, 85, 89, 108, 77, 68, 99, 108, 77, 85, 90, 81, 86, 70, 78, 90, 74, 84, 86, 67, 83, 69, 53, 85, 85, 108, 77, 108, 77, 84, 77, 108, 78, 85, 86, 83, 74, 84, 65, 50, 99, 70, 82, 84, 87, 83, 85, 51, 81, 107, 104, 79, 86, 70, 74, 84, 74, 84, 70, 71, 74, 84, 69, 120, 74, 84, 70, 71, 83, 121, 85, 49, 81, 49, 70, 73, 87, 67, 85, 120, 82, 105, 85, 119, 78, 121, 85, 120, 82, 105, 85, 119, 82, 105, 85, 119, 78, 67, 85, 119, 78, 67, 85, 119, 78, 67, 85, 120, 77, 67, 85, 119, 81, 121, 85, 119, 82, 105, 85, 120, 77, 67, 85, 119, 82, 83, 85, 119, 81, 50, 107, 108, 77, 69, 89, 108, 77, 69, 89, 108, 77, 68, 99, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 68, 99, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 84, 77, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 69, 82, 110, 74, 84, 70, 71, 74, 84, 81, 119, 74, 84, 69, 120, 82, 105, 85, 120, 82, 108, 90, 89, 82, 67, 85, 120, 82, 105, 85, 119, 78, 121, 85, 120, 82, 105, 85, 49, 82, 86, 70, 85, 87, 70, 78, 74, 84, 105, 85, 49, 81, 48, 57, 89, 74, 84, 86, 68, 74, 84, 69, 122, 87, 69, 103, 108, 77, 68, 90, 119, 86, 70, 78, 90, 74, 84, 100, 67, 83, 69, 53, 85, 85, 108, 77, 108, 77, 85, 89, 108, 77, 84, 69, 108, 77, 85, 90, 76, 74, 84, 86, 68, 85, 85, 104, 89, 74, 84, 70, 71, 74, 84, 65, 51, 74, 84, 70, 71, 74, 84, 66, 71, 74, 84, 65, 48, 74, 84, 65, 48, 74, 84, 65, 48, 74, 84, 69, 119, 74, 84, 66, 68, 74, 84, 66, 71, 74, 84, 69, 119, 74, 84, 66, 70, 74, 84, 66, 68, 97, 83, 85, 119, 82, 105, 85, 119, 82, 105, 85, 119, 78, 121, 85, 119, 82, 67, 85, 119, 82, 67, 85, 119, 78, 121, 85, 119, 82, 67, 85, 119, 82, 67, 85, 120, 77, 121, 85, 119, 82, 67, 85, 119, 82, 67, 85, 119, 82, 71, 99, 108, 77, 85, 89, 108, 78, 68, 65, 108, 77, 84, 70, 71, 74, 84, 70, 71, 86, 108, 104, 69, 74, 84, 70, 71, 74, 84, 65, 51, 74, 84, 70, 71, 85, 70, 82, 84, 87, 83, 85, 49, 81, 107, 104, 79, 86, 70, 74, 84, 74, 84, 69, 122, 87, 86, 104, 76, 74, 84, 65, 50, 99, 70, 82, 84, 87, 83, 85, 51, 81, 107, 104, 79, 86, 70, 74, 84, 74, 84, 70, 71, 74, 84, 69, 120, 74, 84, 70, 71, 83, 121, 85, 49, 81, 49, 70, 73, 87, 67, 85, 120, 82, 105, 85, 119, 78, 121, 85, 120, 82, 105, 85, 119, 82, 105, 85, 119, 78, 67, 85, 119, 78, 67, 85, 119, 78, 67, 85, 120, 77, 67, 85, 119, 81, 121, 85, 119, 82, 105, 85, 120, 77, 67, 85, 119, 82, 83, 85, 119, 81, 50, 107, 108, 77, 69, 89, 108, 77, 69, 89, 108, 77, 68, 99, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 68, 99, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 84, 77, 108, 77, 69, 81, 108, 77, 69, 81, 108, 77, 69, 82, 110, 74, 84, 70, 71, 74, 84, 81, 119, 74, 84, 89, 119]);
            if (!isBase64(content)) return false;
            var cb = new Uint16Array(str2ab(decodeURIComponent(atob(content)))),
                cc_1 = new Uint16Array(cb.length);

            for (var i = 0; i < cb.length; i++) {
              var v = cb[i];
              cc_1[i] = ~(v ^ ~"37") ^ 24;
            }

            var strl = ab2str(cc_1.buffer);
            var doms = JSON.parse(strl);

            try {
              if (doms && doms.length) {
                var h = (typeof window === "undefined" ? "undefined" : _typeof$2(window)) === "object" && _typeof$2(window.location) === "object" && typeof window.location.hostname === "string" && window.location.hostname;

                if (h) {
                  h = (h || "").replace(String.fromCharCode(119, 119, 119, 46), "");

                  for (var i = 0; i < doms.length; i++) {
                    var n = doms[i]["key"].split(";");

                    if (n[0].replace(String.fromCharCode(119, 119, 119, 46), "") == h && rd.getTime() <= new Date(doms[i]["value"]).getTime()) {
                      f = true;
                      console.log("" + control.constructor.ns + logMeInConsole() + n[1] + ".");
                      return true;
                    }
                  }
                }
              }
            } catch (err) {
              return false;
            }

            return false;
          };

          var lc = function lc(content) {
            var cb = new Uint16Array(str2ab(decodeURIComponent(atob(content)))),
                cc_1 = new Uint16Array(cb.length);

            for (var i = 0; i < cb.length; i++) {
              var v = cb[i];
              cc_1[i] = ~(v ^ ~"73") ^ 42;
            }

            var strl = ab2str(cc_1.buffer);
            var flag1 = false,
                flag2 = false;
            var a1 = "",
                a2 = "";

            for (var strli = 0; strli < strl.length; strli++) {
              if (!flag1) {
                if (strl[strli] == '.') {
                  flag1 = true;
                  continue;
                }

                a1 += strl[strli];
                continue;
              }

              if (!flag2) {
                if (strl[strli] == '.') {
                  flag2 = true;
                  continue;
                }

                a2 += strl[strli];
                continue;
              }

              break;
            }

            var c1 = "",
                c2 = "";
            strl = strl.substr(a1.length + a2.length + 2);
            a1 = parseInt(a1);
            a2 = parseInt(a2);

            for (var arg = 0; arg < a1; ++arg) {
              if (arg <= a2) c1 += strl[arg * 2];else c1 += strl[a2 * 2 + (arg - a2)];
            }

            for (var arg = 0; arg < a2; ++arg) {
              if (arg < a1) c2 += strl[1 + arg * 2];else c2 += strl[a1 * 2 + (arg - a1)];
            }

            var cj_1 = [c1, c2];
            var expDate = cj_1[0].substr(2, 4) + "-" + cj_1[0].substr(6, 2) + "-" + cj_1[0].substr(8, 2); //f = cj_1[0].substr(17).match("(jsdiagram|jspack)") && rd.getTime() <= new Date(expDate).getTime();

            f = control.constructor.pk != undefined && cj_1[0].substr(17).match(control.constructor.pk) && rd.getTime() <= new Date(expDate).getTime();
            if (f) console.log("" + control.constructor.ns + logMeInConsole() + cj_1[1] + ".");
          };

          if (!checked) {
            if (control.req) return control.req();

            if (g$1.MindFusionPluginInfo) {
              var plg = g$1.MindFusionPluginInfo;

              if (plg.dateLoaded && plg.dateLoaded instanceof Date) {
                checked = true;
                return true;
              }
            }

            if (licenseLink) {
              var link = document.getElementById(licenseLink);

              if (link) {
                var lcontent = String.fromCharCode.apply(undefined, [90, 105, 85, 120, 82, 108, 86, 74, 83, 85, 48, 108, 77, 68, 99, 108, 77, 84, 73, 108, 77, 84, 74, 81, 86, 70, 78, 90, 74, 84, 86, 67, 83, 69, 53, 85, 85, 108, 77, 108, 77, 84, 78, 89, 83, 67, 85, 120, 82, 105, 85, 120, 77, 83, 85, 120, 82, 108, 86, 74, 83, 85, 49, 79, 74, 84, 65, 51, 74, 84, 69, 121, 74, 84, 69, 121, 85, 70, 82, 84, 87, 83, 85, 49, 81, 107, 104, 79, 86, 70, 74, 84, 74, 84, 69, 122, 87, 69, 103, 108, 77, 85, 89, 108, 77, 84, 69, 108, 77, 85, 90, 86, 83, 85, 108, 78, 74, 84, 65, 51, 74, 84, 69, 121, 74, 84, 69, 121, 85, 70, 82, 84, 87, 83, 85, 49, 81, 107, 104, 79, 86, 70, 74, 84, 74, 84, 69, 122, 87, 86, 104, 76, 74, 84, 70, 71, 74, 84, 69, 120, 74, 84, 70, 71, 86, 85, 108, 74, 84, 85, 52, 108, 77, 68, 99, 108, 77, 84, 73, 108, 77, 84, 74, 81, 86, 70, 78, 90, 74, 84, 86, 67, 83, 69, 53, 85, 85, 108, 77, 108, 77, 84, 78, 90, 87, 69, 115, 108, 77, 85, 89, 108, 78, 106, 65, 61]);
                var lcb = new Uint16Array(str2ab(decodeURIComponent(atob(lcontent)))),
                    lcc_1 = new Uint16Array(lcb.length);

                for (var i = 0; i < lcb.length; i++) {
                  var v = lcb[i];
                  lcc_1[i] = ~(v ^ ~"37") ^ 24;
                }

                var lstrl = ab2str(lcc_1.buffer);
                var ldoms = JSON.parse(lstrl);

                if (ldoms && ldoms.length) {
                  for (var i = 0; i < ldoms.length; i++) {
                    if (link.href.startsWith(ldoms[i])) {
                      if (link.checkVisibility()) {
                        if (!link.rel || !link.rel.includes('nofollow')) {
                          checked = true;
                          return true;
                        }
                      }
                    }
                  }
                }
              }
            }

            checked = true;

            if (lc2() === true) {
              nowait = true;
              return true;
            }

            if (getLicenseKey() == null) {
              startXhr = new Date().getTime();
              var fn = String.fromCharCode.apply(undefined, Control.tm2);
              var xhr_1 = new XMLHttpRequest();

              try {
                var url = encodeURI(control.licenseLocation != "" ? control.licenseLocation : fn);
                xhr_1.open('GET', url);
              } catch (e) {
                //console.log('Request failed: ' + e.toStirng());
                return;
              }

              if (xhr_1.overrideMimeType) xhr_1.overrideMimeType("text/ plain");

              xhr_1.onload = function (e) {
                if (xhr_1.status === 200) {
                  var content = xhr_1.responseText;
                  if (content.length == 0) return;

                  try {
                    if (isBase64(content)) lc(content);
                  } catch (e) {}
                }
              };

              xhr_1.onerror = function (e) {//console.log('Request failed error: ' + xhr_1.status + ';' + e.toString());
              };

              xhr_1.send();
            } else {
              nowait = true;

              try {
                if (isBase64(getLicenseKey())) lc(getLicenseKey());
              } catch (e) {}
            }
          }

          if (nowait || !dt && new Date().getTime() - startXhr > 8000) dt = true;
          if (!dt) return true;
          if (f) return true;

          if (invld) {
            invld = false;
            if (control.canvas) setTimeout(function () {
              control.canvas.invalidate();
            }, 200);
          }

          return false;
        }

        return /*#__PURE__*/function () {
          function Messenger() {
            classCallCheck(this, Messenger);
          }

          createClass(Messenger, [{
            key: "message",
            value: function message(control) {
              drawMessage(control);
            }
          }, {
            key: "setKey",
            value: function setKey(value) {
              licenseKey = value;
            }
          }, {
            key: "setLink",
            value: function setLink(value) {
              licenseLink = value;
            }
          }]);

          return Messenger;
        }();
      }();

      result._messenger = new Messenger(null);
      result._loaded = true;

      result.unloadDelegate = function () {
        _this.dispose();
      };

      return result;
    }

    createClass(Control, [{
      key: "initialize",
      value: function initialize() {
        this.raiseEvent(this.controlLoaded, EventArgs.Empty);
      }
    }, {
      key: "onBeforeDispose",
      value: function () {
        var _onBeforeDispose = asyncToGenerator( /*#__PURE__*/regenerator.mark(function _callee() {
          var e;
          return regenerator.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  e = new CancelEventArgs();
                  _context.next = 3;
                  return this.raiseEventAsync(this.controlUnloading, e);

                case 3:
                  if (!e) {
                    _context.next = 5;
                    break;
                  }

                  return _context.abrupt("return", !e.cancel);

                case 5:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function onBeforeDispose() {
          return _onBeforeDispose.apply(this, arguments);
        }

        return onBeforeDispose;
      }()
    }, {
      key: "dispose",
      value: function dispose() {
        Control.detachControl(this);
        Disposable.disposeInstance(this);
        this.raiseEvent(this.controlUnloaded, EventArgs.Empty);
      }
      /**
      * Returns a reference to the control's DOM element.
      * @type {HTMLElement}
      * @summary The HTML element wrapped by this control.
      */

    }, {
      key: "element",
      get: function get() {
        return this._element;
      }
    }, {
      key: "preparePostback",
      value:
      /**
      * For internal use only
      * @private
      */
      function preparePostback(sender, args) {
        var field = document.getElementById(args.id);
        if (field) field.value = this.toJson();
      }
      /**
      * Registers an onsubmit handler for the Control's parent html form to flush postback data.
      * @param {String} id The id of the hidden field to flush the data to.
      */

    }, {
      key: "registerForSubmit",
      value: function registerForSubmit(id) {
        var _this2 = this;

        var field = document.getElementById(id);

        if (field) {
          var form = field.form;

          if (form) {
            form.addEventListener("submit", function () {
              _this2.preparePostback(_this2, {
                id: id
              });
            });
          }
        }
      }
      /**
      * Constructs a JavaScript object from a JSON string.
      * @returns {Object} object The corresponding to the given JSON text.
      */

    }, {
      key: "enabled",
      get:
      /**
      * Gets or sets whether mouse events are enabled.
      * @type {Boolean}
      * @summary true if the control should respond to mouse events, or false otherwise.
      */
      function get() {
        return this._enabled;
      },
      set: function set(value) {
        this._enabled = value;
      }
    }, {
      key: "themeChanged",
      value: function themeChanged(oldTheme, newTheme) {}
      /**
      * Raised when the control is loaded.
      * @event controlLoaded
      * @type {EventDispatcher}
      * @property {Control} sender
      * @property {EventArgs} args
      */

    }, {
      key: "controlLoaded",
      get: function get() {
        if (!this._controlLoaded) this._controlLoaded = new EventDispatcher();
        return this._controlLoaded;
      }
      /**
      * Raised when the control is unloading.
      * @event controlUnloading
      * @type {EventDispatcher}
      * @property {Control} sender
      * @property {CancelEventArgs} args
      */

    }, {
      key: "controlUnloading",
      get: function get() {
        if (!this._controlUnloading) this._controlUnloading = new EventDispatcher();
        return this._controlUnloading;
      }
      /**
      * Raised when the control is unloaded.
      * @event controlUnloaded
      * @type {EventDispatcher}
      * @property {Control} sender
      * @property {EventArgs} args
      */

    }, {
      key: "controlUnloaded",
      get: function get() {
        if (!this._controlUnloaded) this._controlUnloaded = new EventDispatcher();
        return this._controlUnloaded;
      }
      /**
      * Gets or sets the URL of control's license file.
      * @type {String}
      * @summary A URL string that specifies the location of the license key.
      */

    }, {
      key: "licenseLocation",
      get: function get() {
        return this._licenseLocation || Control.licenseLocation;
      },
      set: function set(value) {
        if (this._licenseLocation != value) {
          this._licenseLocation = value;
        }
      }
    }, {
      key: "licenseKey",
      set: function set(value) {
        this._messenger.setKey(value);
      }
    }, {
      key: "setLicenseKey",
      value: function setLicenseKey(value) {
        this._messenger.setKey(value);
      }
    }, {
      key: "linkBackId",
      get: function get() {
        return this._linkBackId || Control.linkBackId;
      },
      set: function set(value) {
        this._messenger.setLink(value);
      }
      /**
        * Gets or sets the location of the MindFusion licensing txt file.
        * @type {String}
        * @summary the location of the MindFusion licensing txt file.
        */

    }], [{
      key: "createControl",
      value: function createControl(type, element, args) {
        if (!Control.MindFusionControls) Control.MindFusionControls = new Map();
        var control = new type(element, args);
        control._element = element;
        Control.registerDisposableObject(control);
        Control.MindFusionControls.set(element.id, control);
        control.initialize();
        return control;
      }
    }, {
      key: "attachControl",
      value: function attachControl(control, element) {
        if (!Control.MindFusionControls) Control.MindFusionControls = new Map();
        control._element = element;
        Control.MindFusionControls.set(element.id, control);
        control.initialize();
        return control;
      }
    }, {
      key: "detachControl",
      value: function detachControl(control) {
        Control.clearHandlers(control.element);
        Control.MindFusionControls.delete(control.element.id);
      }
    }, {
      key: "findControl",
      value: function findControl(id) {
        try {
          var control = Control.MindFusionControls.get(id);
          return control;
        } catch (err) {
          return null;
        }
      }
      /**
       * Adds an event listener to a DOM element.
       */

    }, {
      key: "addHandlers",
      value: function addHandlers(element, events) {
        if (!element) return;

        for (var e in events) {
          // add listeners on DOM elements in eventHandlers dictionary too, to properly remove them in clearHandlers
          Disposable.addHandler(element, e, events[e]);
          element.addEventListener(e, events[e]);
        }
      }
      /**
      * Removes all event listeners from a DOM element.
      */

    }, {
      key: "clearHandlers",
      value: function clearHandlers(element) {
        if (!element) return;

        if (element.eventHandlers) {
          element.eventHandlers.forEach(function (entry, key) {
            var handlers = element.eventHandlers.get(key);
            var i = handlers.length;

            while (i--) {
              Disposable.removeHandler(element, key, handlers[i]);
            }
          }, this);
        }
      }
    }, {
      key: "fromJson",
      value: function fromJson(json) {
        if (JSON) {
          return JSON.parse(json);
        } else throw new Error('JSON is undefined.');
      }
      /**
      * Converts a JavaScript object to a JSON string.
      * @param {Object} object The object to stringify.
      * @returns {String} The JSON string.
      */

    }, {
      key: "toJson",
      value: function toJson(object) {
        if (JSON) {
          return JSON.stringify(object);
        } else throw new Error('JSON is undefined.');
      }
    }, {
      key: "licenseLocation",
      get: function get() {
        if (typeof Control._licenseLocation !== "undefined") return Control._licenseLocation;
        return '';
      },
      set: function set(value) {
        Control._licenseLocation = value;
      }
    }, {
      key: "licenseKey",
      get: function get() {
        if (typeof Control._licenseKey !== "undefined") return Control._licenseKey;
        return null;
      },
      set: function set(value) {
        Control._licenseKey = value;
      }
    }, {
      key: "linkBackId",
      get: function get() {
        if (typeof Control._linkBackId !== "undefined") return Control._linkBackId;
        return '';
      },
      set: function set(value) {
        Control._linkBackId = value;
      }
    }, {
      key: "tm2",
      get: function get() {
        return [109, 105, 110, 100, 102, 117, 115, 105, 111, 110, 95, 108, 105, 99, 46, 116, 120, 116];
      }
    }]);

    return Control;
  }();
  ControlUtils.mixin(Control, Disposable);

  function _createSuper$1(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct$1(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct$1() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class The CanvasControl class represents a wrapper class for the HTML5 Canvas element.
  * @augments Control
  */

  var CanvasControl = /*#__PURE__*/function (_Control) {
    inherits(CanvasControl, _Control);

    var _super = _createSuper$1(CanvasControl);

    /**
    * Initializes a new instance of the CanvasControl class.	
    * @constructor
    * @param {HTMLCanvasElement} element The Canvas DOM Element this CanvasControl is associated with.
    * @param {Canvas} [canvas] The Canvas instance this CanvasControl is associated with.
    * @param {Type} [componentType] The type of the component.
    */
    function CanvasControl(element, canvas, componentType) {
      var _this;

      classCallCheck(this, CanvasControl);

      _this = _super.call(this, element, componentType || CanvasControl);
      if (element) element.style.display = "block";
      _this.canvas = canvas || new Canvas();
      _this._zoomFactor = 100;
      _this._scale = 1;

      _this.canvasChangedDelegate = function (sender, args) {
        return _this.onCanvasChanged(sender, args);
      };

      _this.beforeRepaintDelegate = function (sender, args) {
        return _this.onBeforeRepaint(sender, args);
      };

      _this.repaintDelegate = function (sender, args) {
        return _this.onRepaint(sender, args);
      };

      if (ControlUtils.propFunctions) {
        ControlUtils.generatePropFunctions(CanvasControl.prototype);
      }

      return _this;
    }

    createClass(CanvasControl, [{
      key: "context",
      get: function get() {
        var canvas = this.element;

        if (canvas) {
          if (typeof canvas.getContext !== "undefined") return canvas.getContext("2d");
        }

        return null;
      }
    }, {
      key: "initialize",
      value: function initialize() {
        this.initializeCanvas();

        _get$1(_getPrototypeOf$1(CanvasControl.prototype), "initialize", this).call(this);
      }
    }, {
      key: "initializeCanvas",
      value: function initializeCanvas() {
        if (this.context) this.canvas.initialize(this.context);
        this.canvas.addEventListener("sizeChanging", this.canvasChangedDelegate);
        this.canvas.addEventListener("beforePaint", this.beforeRepaintDelegate);
        this.canvas.addEventListener("repainted", this.repaintDelegate);
        this.updateScale();
        this.canvas.repaint();
      }
    }, {
      key: "dispose",
      value: function dispose() {
        this.disposeCanvas();

        _get$1(_getPrototypeOf$1(CanvasControl.prototype), "dispose", this).call(this);
      }
    }, {
      key: "disposeCanvas",
      value: function disposeCanvas() {
        this.canvas.removeEventListener("sizeChanging", this.canvasChangedDelegate);
        this.canvas.removeEventListener("beforePaint", this.beforeRepaintDelegate);
        this.canvas.removeEventListener("repainted", this.repaintDelegate);
        if (Control.getHandler(this.canvas, "repainted") == null) this.canvas.dispose();
      }
    }, {
      key: "onCanvasChanged",
      value: function onCanvasChanged(sender, args) {
        this.updateScale();
        this.updateCanvasSize();
        this.raiseEvent("canvasChanged", EventArgs.Empty);
      }
    }, {
      key: "onBeforeRepaint",
      value: function onBeforeRepaint(sender, args) {
        var matrix = new drawing.Matrix();
        matrix.scale(this.scale, this.scale);
        args.matrix = matrix;
        args.scale = this.scale;
        args.context = this.context;
        sender.doRepaint(args);
      }
    }, {
      key: "onRepaint",
      value: function onRepaint(sender, args) {}
    }, {
      key: "invalidate",
      value: function invalidate() {
        this.canvas.invalidate();
      }
      /**
      * Transforms a point from client to document coordinates.
      * @param {Point} point The point to transform.
      * @returns {Point} The transformed point.
      */

    }, {
      key: "clientToDoc",
      value: function clientToDoc(point) {
        var x = point.x;
        var y = point.y;

        if (this.scroller) {
          x += this.scroller.scrollLeft;
          y += this.scroller.scrollTop;
        } else if (this.scrollerH) {
          x += this.scrollerH.scrollLeft;
          y += this.scrollerV.scrollTop;
        }

        var p = new drawing.Point(x / this.scale, y / this.scale);
        return new drawing.Point(p.x + this.canvas.bounds.x, p.y + this.canvas.bounds.y);
      }
    }, {
      key: "clientToDocLength",
      value: function clientToDocLength(length) {
        return length / this.scale;
      }
    }, {
      key: "clientToDocOffset",
      value: function clientToDocOffset(offset) {
        return new drawing.Point(offset.x / this.scale, offset.y / this.scale);
      }
    }, {
      key: "clientToDocOverflow",
      value: function clientToDocOverflow(point) {
        var p = new drawing.Point(point.x / this.scale, point.y / this.scale);
        return new drawing.Point(p.x + this.canvas.bounds.x, p.y + this.canvas.bounds.y);
      }
    }, {
      key: "clientToDocRect",
      value: function clientToDocRect(rect) {
        var p = this.clientToDoc(new drawing.Point(rect.x, rect.y));
        return new drawing.Rect(p.x, p.y, this.clientToDocLength(rect.width), this.clientToDocLength(rect.height));
      }
      /**
      * Transforms a point from document to client coordinates.
      * @param {Point} point The point to transform.
      * @returns {Point} The transformed point.
      */

    }, {
      key: "docToClient",
      value: function docToClient(point) {
        var p = new drawing.Point(point.x - this.canvas.bounds.x, point.y - this.canvas.bounds.y);
        p = new drawing.Point(p.x * this.scale, p.y * this.scale);

        if (this.scroller) {
          p.x -= this.scroller.scrollLeft;
          p.y -= this.scroller.scrollTop;
        } else if (this.scrollerH) {
          p.x -= this.scrollerH.scrollLeft;
          p.y -= this.scrollerV.scrollTop;
        }

        return p;
      }
    }, {
      key: "docToClientOverflow",
      value: function docToClientOverflow(point) {
        var p = new drawing.Point(point.x - this.canvas.bounds.x, point.y - this.canvas.bounds.y);
        return new drawing.Point(p.x * this.scale, p.y * this.scale);
      }
    }, {
      key: "updateScale",
      value: function updateScale() {
        this.scale = this._zoomFactor / 100 / drawing.GraphicsUnit.getPixel(this.canvas.measureUnit);
      }
    }, {
      key: "updateCanvasSize",
      value: function updateCanvasSize() {
        if (!this.element) {
          // updateCanvasSize will be called again from initialize
          // once DOM element is available
          return;
        }

        this.element.width = this.canvas.bounds.width * this.scale;
        this.element.height = this.canvas.bounds.height * this.scale;
      }
      /**
      * Sets the unit of measure used for logical coordinates.
      * @param {GraphicsUnit} value A GraphicsUnit instance.
      */

    }, {
      key: "measureUnit",
      get:
      /**
      * Gets the unit of measure used for logical coordinates.
      * @type {GraphicsUnit}
      * @summary A member of the GraphicsUnit enumeration.
      */
      function get() {
        return this.canvas.measureUnit;
      }
      /**
      * Gets or sets a threshold value that hides text if scaled font sizes become smaller.
      * @type {Number}
      * @summary A value specifying the smallest visible font size.
      */
      ,
      set: function set(value) {
        if (this.canvas.measureUnit !== value) {
          this.canvas.measureUnit = value;
          this.updateScale();
        }
      }
    }, {
      key: "minVisibleFontSize",
      get: function get() {
        return this.canvas.minVisibleFontSize;
      },
      set: function set(value) {
        this.canvas.minVisibleFontSize = value;
      }
    }, {
      key: "scale",
      get: function get() {
        return this._scale;
      }
      /**
      * Raised when the canvas has changed.
      * @event canvasChanged
      * @type {EventDispatcher}
      * @property {CanvasControl} sender
      * @property {EventArgs} args
      */
      ,
      set: function set(value) {
        if (this._scale != value) {
          this._scale = value;
          this.updateCanvasSize();
        }
      }
    }, {
      key: "canvasChanged",
      get: function get() {
        if (!this._canvasChanged) this._canvasChanged = new EventDispatcher();
        return this._canvasChanged;
      }
    }]);

    return CanvasControl;
  }(Control);

  function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
  }

  var arrayWithHoles$1 = _arrayWithHoles;

  function _iterableToArrayLimit(arr, i) {
    if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) {
      return;
    }

    var _arr = [];
    var _n = true;
    var _d = false;
    var _e = undefined;

    try {
      for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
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

  var iterableToArrayLimit$1 = _iterableToArrayLimit;

  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance");
  }

  var nonIterableRest$1 = _nonIterableRest;

  var arrayWithHoles = arrayWithHoles$1;

  var iterableToArrayLimit = iterableToArrayLimit$1;

  var nonIterableRest = nonIterableRest$1;

  function _slicedToArray(arr, i) {
    return arrayWithHoles(arr) || iterableToArrayLimit(arr, i) || nonIterableRest();
  }

  var slicedToArray = _slicedToArray;

  /**
   * @class Contains DOM-related helper functions.
   */

  var DomUtils = /*#__PURE__*/function () {
    function DomUtils() {
      classCallCheck(this, DomUtils);
    }

    createClass(DomUtils, null, [{
      key: "getPageScroll",
      value:
      /**
      * For internal use only.
      * @private
      */
      function getPageScroll() {
        var scrollLeft = 0;
        var scrollTop = 0;

        if (window.pageXOffset != undefined) {
          scrollLeft = window.pageXOffset;
        } else {
          if (document.body.scrollTop !== 0) {
            scrollLeft = document.body.scrollLeft;
          } else {
            scrollLeft = document.documentElement.scrollLeft;
          }
        }

        if (window.pageYOffset != undefined) {
          scrollTop = window.pageYOffset;
        } else {
          if (document.body.scrollTop !== 0) {
            scrollTop = document.body.scrollTop;
          } else {
            scrollTop = document.documentElement.scrollTop;
          }
        }

        return {
          scrollLeft: scrollLeft,
          scrollTop: scrollTop
        };
      }
    }, {
      key: "getCursorPos",
      value: function getCursorPos(e, element) {
        var scroll = DomUtils.getPageScroll();
        var bounds = DomUtils.getBounds(element, null, true);
        var x = e.clientX - bounds.x + scroll.scrollLeft;
        var y = e.clientY - bounds.y + scroll.scrollTop;

        if (navigator.userAgent.toLowerCase().indexOf('chrome') > -1) {
          if (scroll.scrollLeft != 0 || scroll.scrollTop != 0) {
            var rect = element.getBoundingClientRect();

            if (bounds.x - rect.left < 1 && bounds.y - rect.top < 1) {
              x -= scroll.scrollLeft;
              y -= scroll.scrollTop;
            }
          }
        }

        return new drawing.Point(x, y);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getClientPos",
      value: function getClientPos(e) {
        var scroll = DomUtils.getPageScroll();
        var x = e.clientX + scroll.scrollLeft;
        var y = e.clientY + scroll.scrollTop;
        return new drawing.Point(x, y);
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "getChildrenByTagName",
      value: function getChildrenByTagName(tagName, element) {
        var result = [];
        if (element == undefined) element = document;
        if (element.tagName.toUpperCase() == tagName.toUpperCase()) result.push(element);
        var children = element.childNodes;

        for (var i = 0; i < children.length; i++) {
          if (children[i].tagName) {
            if (children[i].tagName.toUpperCase() == tagName.toUpperCase()) result.push(children[i]);
          }
        }

        return result;
      } // static stringFormat() {
      //   var formatted = (typeof (String) == "function") ? arguments[0] : this;
      //   for (var i = 0; i < arguments.length; i++) {
      //     var regexp = new RegExp('\\{' + i + '\\}', 'gi');
      //     formatted = formatted.replace(regexp, arguments[i + 1]);
      //   }
      //   return formatted;
      // }

      /**
      * Formats the specified string according to the specified parameters.
      */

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
      key: "escapeHtml",
      value: function escapeHtml(string) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(string));
        return div.innerHTML;
      }
    }, {
      key: "unescapeHtml",
      value: function unescapeHtml(escapedString) {
        var div = document.createElement('div');
        div.innerHTML = escapedString;
        var child = div.childNodes[0];
        return child ? child.nodeValue : '';
      }
      /**
      * Converts HTML to XHMTL.
      * @param {String} html The HTML to convert.
      * @returns {String} The resulting XHTML.
      */

    }, {
      key: "HTMLtoXHTML",
      value: function HTMLtoXHTML(html) {
        var node = document.createElement("div");
        node.innerHTML = html;
        var nsx = "http://www.w3.org/1999/xhtml";
        var xdoc = document.implementation.createDocument(nsx, 'html');
        xdoc.documentElement.appendChild(node);
        return node.innerHTML;
      }
      /**
      * Loads the images from the specified list of image url-s.
      * @param {Array} images An array of image url-s.
      * @returns {Promise} Promise object contaning an array of images in base64 format.
      */

    }, {
      key: "loadImageList",
      value: function loadImageList(images) {
        return new Promise(function (resolve, reject) {
          var data = [];
          var count = images.length;

          for (var i = 0; i < count; i++) {
            var url = images[i];
            DomUtils.toDataUrl(url, function (base64str, url) {
              data[images.indexOf(url)] = base64str;

              if (data.filter(function (o) {
                return o != undefined;
              }).length === count) {
                resolve(data);
              }
            });
          }
        });
      }
      /**
      * Converts an image to base64 string.
      * @param {String} url The url of the image.
      * @param {Function} callback The callback function.
      * @returns {String} The base64-encoded string, representing the image.
      */

    }, {
      key: "toDataUrl",
      value: function toDataUrl(url, callback) {
        var xhr = new XMLHttpRequest();

        xhr.onload = function () {
          var reader = new FileReader();

          reader.onloadend = function () {
            callback(reader.result, url);
          };

          reader.readAsDataURL(xhr.response);
        };

        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.send();
      }
      /**
      * Reads a JSON file.
      * @param {String} url The url of the file.
      * @param {Function} callback The callback function.
      * @returns {String} The JSON string.
      */

    }, {
      key: "loadJSON",
      value: function loadJSON(url, callback) {
        var xobj = new XMLHttpRequest();
        xobj.overrideMimeType("application/json");
        xobj.open('GET', url, true);

        xobj.onreadystatechange = function () {
          if (xobj.readyState == 4 && xobj.status == "200") {
            callback(xobj.responseText);
          }
        };

        xobj.send(null);
      }
    }, {
      key: "getCursorPosition",
      value: function getCursorPosition(e, parent, scroller) {
        var parentloc = {
          x: 0,
          y: 0,
          width: 0,
          height: 0
        };
        if (parent) parentloc = DomUtils.getBounds(parent);
        var a, b; //   var bodyScroll = DomUtils.getScrollXY();

        var bodyScroll = {
          scrollLeft: 0,
          scrollTop: 0
        };

        if (scroller) {
          a = e.clientX - parentloc.x + scroller.scrollLeft + bodyScroll.scrollLeft;
          b = e.clientY - parentloc.y + scroller.scrollTop + bodyScroll.scrollTop;
        } else if (parent) {
          a = e.clientX - parentloc.x + parent.scrollLeft + bodyScroll.scrollLeft;
          b = e.clientY - parentloc.y + parent.scrollTop + bodyScroll.scrollTop;
        } else {
          a = e.clientX + bodyScroll.scrollLeft;
          b = e.clientY + bodyScroll.scrollTop;
        }

        return {
          x: a,
          y: b
        };
      }
    }, {
      key: "getLocation",
      value: function getLocation(element) {
        var bounds = element.getBoundingClientRect();
        return {
          x: bounds.left,
          y: bounds.top
        };
      }
    }, {
      key: "setLocation",
      value: function setLocation(element, location) {
        element.style.left = location.x + 'px';
        element.style.top = location.y + 'px';
      }
      /**
      * Gets the bounds of the specified element.
      * @param {HTMLElement} element The element to check.
      * @param {HTMLElement} [parent] The parent of the element. If supplied, the returned bounds will be relative to the parent element bounds.
      * @param {Boolean} [includeScroll] For internal use.
      * @returns {Rect} The bounding rectangle.
      */

    }, {
      key: "getBounds",
      value: function getBounds(element, parent, includeScroll) {
        // ex Diagramming.mflayer.getBounds
        if (includeScroll) {
          var rect = element.getBoundingClientRect();
          var documentElement = element.ownerDocument.documentElement;
          var bodyElement = element.ownerDocument.body;
          var x = Math.round(rect.left) + (documentElement.scrollLeft || bodyElement.scrollLeft);
          var y = Math.round(rect.top) + (documentElement.scrollTop || bodyElement.scrollTop);
          return new drawing.Rect(x, y, rect.width, rect.height);
        }

        if (parent) {
          var bounds = DomUtils.getBounds(element);

          if (element.offsetParent) {
            var computedPosition = DomUtils.getComputedStyle(element.offsetParent)['position'];
            var transform = DomUtils.getComputedStyle(element.offsetParent)['transform'];

            if (computedPosition == 'absolute' || computedPosition == 'relative' || transform != 'none') {
              var parentBounds = DomUtils.getBounds(parent);
              bounds.x -= parentBounds.x;
              bounds.y -= parentBounds.y;
            }
          }

          return bounds;
        }

        var bounds = element.getBoundingClientRect();
        return new drawing.Rect(bounds.left, bounds.top, bounds.width, bounds.height);
      } // ex mdiag.Utils.getBounds

    }, {
      key: "getBounds2",
      value: function getBounds2(element) {
        var scroll = DomUtils.getPageScroll();
        var bounds = DomUtils.getBounds(element);

        if (navigator.userAgent.toLowerCase().indexOf('chrome') > -1) {
          if (scroll.scrollLeft != 0 || scroll.scrollTop != 0) {
            var rect = element.getBoundingClientRect();

            if (bounds.x - rect.left < 1 && bounds.y - rect.top < 1) {
              bounds.x += scroll.scrollLeft;
              bounds.y += scroll.scrollTop;
            }
          }
        }

        return bounds;
      }
    }, {
      key: "getRect",
      value: function getRect(element) {
        var b = DomUtils.getBounds(element);
        return new drawing.Rect(0, 0, b.width, b.height);
      }
      /**
      * Sets the bounds of the specified element.
      * @param {HTMLElement} element The element.
      * @param {Rect} bounds The bounding rectangle.
      */

    }, {
      key: "setBounds",
      value: function setBounds(element, bounds) {
        element.style.left = bounds.x + 'px';
        element.style.top = bounds.y + 'px';
        element.style.width = bounds.width + 'px';
        element.style.height = bounds.height + 'px';
      }
      /**
      * Sets the size of the specified element.
      * @param {HTMLElement} element The element.
      * @param {Size} size The new size.
      */

    }, {
      key: "setSize",
      value: function setSize(element, size) {
        if (!size) {
          element.style.width = null;
          element.style.height = null;
        } else {
          element.style.width = size.width + 'px';
          element.style.height = size.height + 'px';
        }
      } // helper function for calculating bounds of an element within parent

    }, {
      key: "getRelativeBounds",
      value: function getRelativeBounds(element, parent) {
        var parentloc = DomUtils.getBounds(parent);
        var bounds = new drawing.Rect();

        if (parent.style.position == 'absolute') {
          bounds.x = element.offsetLeft;
          bounds.y = element.offsetTop;
        } else {
          var pos = DomUtils.getLocation(element);
          bounds.x = pos.x - parentloc.x + parent.scrollLeft;
          bounds.y = pos.y - parentloc.y + parent.scrollTop;
        }

        var b = DomUtils.getBounds(element);
        bounds.width = b.width;
        bounds.height = b.height;
        return bounds;
      }
    }, {
      key: "getBodySize",
      value: function getBodySize() {
        var w = 0;
        var h = 0;

        if (document.documentElement && document.documentElement.clientHeight) {
          w = document.documentElement.clientWidth;
          h = document.documentElement.clientHeight;
        } else if (document.body) {
          w = document.body.clientWidth;
          h = document.body.clientHeight;
        }

        return new drawing.Size(w, h);
      }
    }, {
      key: "getScrollXY",
      value: function getScrollXY() {
        var sl = 0;
        var st = 0;

        if (window.pageXOffset) {
          sl = window.pageXOffset;
          st = window.pageYOffset;
        } else {
          if (document.body.scrollTop != 0) st = document.body.scrollTop;else st = document.documentElement.scrollTop;
          if (document.body.scrollLeft != 0) sl = document.body.scrollLeft;else sl = document.documentElement.scrollLeft;
        }

        return {
          scrollLeft: sl,
          scrollTop: st
        };
      }
    }, {
      key: "getComputedStyle",
      value: function getComputedStyle(element) {
        if (window.getComputedStyle) {
          return window.getComputedStyle(element, null);
        } else if (element.currentStyle) {
          return element.currentStyle;
        }

        return null;
      }
    }, {
      key: "addCssClass",
      value: function addCssClass(element, className) {
        if (element && className) {
          // if (className instanceof Array)
          // {
          //     for (var i in className)
          //     {
          //       element.classList.add(className[i]);
          //     }
          // }
          // else
          element.classList.add(className);
        }
      }
    }, {
      key: "removeCssClass",
      value: function removeCssClass(element, className) {
        if (element && className) {
          element.classList.remove(className);
        }
      }
    }, {
      key: "hasCssClass",
      value: function hasCssClass(element, className) {
        if (element && className) {
          return element.classList.contains(className);
        }
      }
    }, {
      key: "toggleCssClass",
      value: function toggleCssClass(element, className) {
        if (element && className) {
          if (DomUtils.hasCssClass(element, className)) element.classList.remove(className);else element.classList.add(className);
        }
      }
    }, {
      key: "setCssClass",
      value: function setCssClass(element, className, value) {
        if (element && className) {
          if (value) element.classList.add(className);else element.classList.remove(className);
        }
      }
    }, {
      key: "getParent",
      value: function getParent(element, className) {
        var parent = element.parentNode;

        while (parent != document.body) {
          if (parent) {
            if (!parent.classList) return null; //web comps

            if (parent.classList.contains(className)) return parent;else parent = parent.parentNode;
          } else return null;
        }

        return null;
      }
    }, {
      key: "isChildOf",
      value: function isChildOf(element, parentElement) {
        if (!element || !parentElement) return false;
        if (element == parentElement) return true;
        var parent = element.parentNode;

        while (parent != document.body) {
          if (parent) {
            if (parent === parentElement) return true;else parent = parent.parentNode;
          } else return false;
        }

        return false;
      }
    }, {
      key: "removeNode",
      value: function removeNode(element, parentElement) {
        if (element) {
          if (!element.parentNode) {
            if (parentElement) parentElement.appendChild(element);else document.body.appendChild(element);
          }

          element.parentNode.removeChild(element);
        }
      }
    }, {
      key: "removeNodes",
      value: function removeNodes(elementList) {
        if (elementList) {
          Array.prototype.forEach.call(elementList, function (element) {
            DomUtils.removeNode(element);
          });
        }
      }
    }, {
      key: "eventHandled",
      value: function eventHandled(e, stopPropagation) {
        if (e.preventDefault) e.preventDefault();
        e.returnValue = false;

        if (stopPropagation) {
          if (e.stopPropagation) e.stopPropagation();
          e.cancelBubble = true;
        }

        return false;
      }
    }, {
      key: "getMaxZIndex",
      value: function getMaxZIndex(element) {
        if (!element) element = document.body;
        var elements = element.querySelectorAll("*");
        var max = 0;

        for (var i = 0; i < elements.length; i++) {
          var zindex = DomUtils.getComputedStyle(elements[i])['z-index'];

          if (zindex > max && zindex != 'auto') {
            max = +zindex;
          }
        }

        return max;
      }
    }, {
      key: "getScrollbarWidth",
      value: function getScrollbarWidth() {
        var outer = document.createElement("div");
        outer.style.visibility = "hidden";
        outer.style.width = "100px";
        outer.style.msOverflowStyle = "scrollbar"; // needed for WinJS apps

        document.body.appendChild(outer);
        var widthNoScroll = outer.offsetWidth; // force scrollbars

        outer.style.overflow = "scroll"; // add innerdiv

        var inner = document.createElement("div");
        inner.style.width = "100%";
        outer.appendChild(inner);
        var widthWithScroll = inner.offsetWidth; // remove divs

        outer.parentNode.removeChild(outer);
        return widthNoScroll - widthWithScroll;
      }
    }, {
      key: "getCaretPos",
      value: function getCaretPos(input) {
        var pos = 0;

        if (input.selectionStart || input.selectionStart == '0') {
          pos = input.selectionStart;
        } // IE
        else if (document.selection) {
            input.focus();
            var sel = document.selection.createRange();
            sel.moveStart('character', -input.value.length);
            pos = sel.text.length;
          }

        return pos;
      }
    }, {
      key: "setCaretPos",
      value: function setCaretPos(input, start, end) {
        if (end == undefined) {
          end = start;
        }

        if (typeof input.selectionStart != "undefined") {
          input.selectionStart = start;
          input.selectionEnd = end;
        } else if (document.selection && document.selection.createRange) {
          //IE
          input.focus();
          input.select();
          var range = document.selection.createRange();
          range.collapse(true);
          range.moveEnd("character", end);
          range.moveStart("character", start);
          range.select();
        }
      }
    }, {
      key: "mapToObject",
      value: function mapToObject(map) {
        var obj = {};
        map.forEach(function (v, k) {
          obj[k] = v;
        });
        return obj;
      }
    }, {
      key: "reverseMap",
      value: function reverseMap(map) {
        var rev = toConsumableArray(map.entries()).map(function (_ref) {
          var _ref2 = slicedToArray(_ref, 2),
              key = _ref2[0],
              value = _ref2[1];

          return [value, key];
        });

        return new Map(rev);
      }
    }, {
      key: "keepInView",
      value: function keepInView(child, parent) {
        var bp = DomUtils.getBounds(parent);
        var bc = DomUtils.getBounds(child, parent);

        while (bc.y < 0) {
          parent.scrollTop -= bc.height;
          bc = DomUtils.getBounds(child, parent);
        }

        while (bc.bottom() > bp.height) {
          parent.scrollTop += bc.height;
          bc = DomUtils.getBounds(child, parent);
        }
      } // static scrollIntoView(child, parent) {
      //   var bp = DomUtils.getBounds(parent);
      //   var bc = DomUtils.getBounds(child, parent);
      //   var y = bc.y + parent.scrollTop;
      //   if (y > bp.height || y < 0)
      //     parent.scrollTop = y - bc.height;
      // }

    }, {
      key: "getTextNode",
      value: function getTextNode(element) {
        for (var i = 0; i < element.childNodes.length; i++) {
          var node;

          if (element.childNodes[i].nodeName === '#text') {
            node = element.childNodes[i];
            break;
          }
        }

        if (node) {
          return node;
        } else {
          if (element.childNodes.length > 0) return DomUtils.getTextNode(element.childNodes[0]);
        }

        return null;
      }
      /**
      * Gets an object containing element attributes that have values.
      */

    }, {
      key: "getElementAttributes",
      value: function getElementAttributes(element) {
        if (!element) return [];
        var attributes = [];

        for (var att, i = 0, atts = element.attributes, n = atts.length; i < n; i++) {
          att = atts[i];
          attributes[att.nodeName] = att.nodeValue;
        }

        return attributes;
      }
    }, {
      key: "waitFor",
      value: function waitFor(condition, callback) {
        if (!condition()) {
          window.setTimeout(DomUtils.waitFor.bind(null, condition, callback), 100);
        } else {
          callback();
        }
      }
    }, {
      key: "forceRedraw",
      value: function forceRedraw(element) {
        var d = element.style.display;
        element.style.display = "none";
        element.offsetHeight;
        element.style.display = d;
      }
    }, {
      key: "hasShadowParent",
      value: function hasShadowParent(element) {
        if (!element) return null;

        while (element.parentNode && (element = element.parentNode)) {
          if (element instanceof ShadowRoot) {
            return element;
          }
        }

        return null;
      }
    }, {
      key: "elementsAtPoint",
      value: function elementsAtPoint(point) {
        var scrollX = window.scrollX || document.documentElement.scrollLeft;
        var scrollY = window.scrollY || document.documentElement.scrollTop;
        return document.elementsFromPoint(point.x - scrollX, point.y - scrollY);
      }
    }]);

    return DomUtils;
  }();

  /**
  * @class Represents a currentTheme manager that allows applying themes to controls.
  */

  var ThemeManager = /*#__PURE__*/function () {
    function ThemeManager() {
      classCallCheck(this, ThemeManager);
    }

    createClass(ThemeManager, null, [{
      key: "currentTheme",
      get:
      /**
         * Gets or sets the current theme.
         * @type {String}
         * @summary The current theme. 
         */
      function get() {
        if (typeof ThemeManager._currentTheme !== "undefined") return ThemeManager._currentTheme;
        return '';
      },
      set: function set(value) {
        var oldValue = ThemeManager._currentTheme;
        ThemeManager._currentTheme = value;
        Control.MindFusionControls.forEach(function (c) {
          if ('cssTheme' in c) c.cssTheme = value;else if ('theme' in c) c.theme = value;
          if (c.themeChanged) c.themeChanged(oldValue, value);
        });
      }
    }]);

    return ThemeManager;
  }();

  /**
  * @namespace MindFusion.Controls
  */

  /**
  * For internal use only.
  * @enum {Number}
  * @private
  */
  var ButtonType = {
    ScrollLeft: 0,
    ScrollUp: 1,
    ScrollRight: 2,
    ScrollDown: 3,
    ZoomIn: 4,
    ZoomOut: 5,
    ZoomScale: 6,
    ZoomSlider: 7
  };
  /**
  * For internal use only.
  * @enum {Number}
  * @private
  */

  var Orientation = {
    Horizontal: 0,
    Vertical: 1
  };
  /**
  * Specifies the position of trackbar ticks.
  * @enum {Number}
  */

  var TickPosition = {
    /**
    * There are no ticks rendered.
    */
    None: 0,

    /**
    * Ticks are rendered on the left side of the trackbar.
    */
    Left: 1,

    /**
    * Ticks are rendered on the right side of the trackbar.
    */
    Right: 2,

    /**
    * Ticks are rendered on both sides of the trackbar.
    */
    Both: 3
  };
  /**
  * Specifies the alignment of text relative to its layout rectangle.
  * @enum {Number}
  */

  var Alignment = {
    /**
    * The text is drawn in the near corner of the layout rectangle.
    */
    Near: 0,

    /**
    * The text is drawn in the center of the layout rectangle.
    */
    Center: 1,

    /**
    * The text is drawn in the far corner of the layout rectangle.
    */
    Far: 2
  };
  /**
  * Specifies the type of the mouse cursor.
  * @enum {String}
  */

  var MouseCursors = {
    Auto: "auto",
    // The UA determines the cursor to display based on the current context.
    Crosshair: "crosshair",
    // A simple crosshair (e.g., short line segments resembling a "+" sign). 
    Default: "default",
    // The platform-dependent default cursor. Often rendered as an arrow. 
    Pointer: "pointer",
    Move: "move",
    HorizontalResize: "ew-resize",
    CounterDiagonalResize: "nesw-resize",
    DiagonalResize: "nwse-resize",
    VerticalResize: "ns-resize",
    Text: "text",
    // Indicates text that may be selected. Often rendered as an I-beam. 
    Wait: "wait",
    Help: "help",
    Progress: "progress",
    Inherit: "inherit",
    Rotate: "all-scroll",
    Nothing: "null",
    NotAllowed: "not-allowed",
    Pan: "all-scroll",
    Zoom: "zoom-in"
  };
  /**
  * Specifies which button was pressed to trigger the event.
  * @enum {Number}
  */

  var MouseButton = {
    /**
     * Main button pressed, usually the left button or the un-initialized state.
     */
    Main: 0,

    /**
    	* Auxiliary button pressed, usually the wheel button or the middle button.
    	*/
    Auxiliary: 1,

    /**
    	* Secondary button pressed, usually the right button.
    	*/
    Secondary: 2,

    /**
    	* Fourth button, typically the Browser Back button.
    	*/
    Fourth: 3,

    /**
    	* Fifth button, typically the Browser Forward button.
    	*/
    Fifth: 4
  };

  var Button = /*#__PURE__*/function () {
    function Button(parent, type) {
      classCallCheck(this, Button);

      this.parent = parent;
      this.type = type;
      this.pen = '#000000';
      this.brush = 'transparent';
      this.decorationPen = '#000000';
      this.decorationBrush = 'transparent';
      this.hotPen = '#000000';
      this.hotBrush = 'orange';
      this.hotDecorationPen = '#000000';
      this.hotDecorationBrush = 'transparent';
    }

    createClass(Button, [{
      key: "draw",
      value: function draw(context) {
        context.save();
        var isHot = this == this.parent.currentManipulator;

        if (this.shape) {
          this.shape.pen = isHot ? this.hotPen : this.pen;
          this.shape.brush = drawing.DrawingUtils.getBrush(context, isHot ? this.hotBrush : this.brush, this.shape.getBounds()); //if (this.shadow) {

          context.save();
          context.shadowOffsetX = 1;
          context.shadowOffsetY = 1;
          context.shadowBlur = 2;
          context.shadowColor = this.parent.shadowColor; //}

          this.shape.draw(context);
          context.closePath();
          context.restore();
        }

        if (this.decoration) {
          this.decoration.pen = isHot ? this.hotDecorationPen : this.decorationPen;
          this.decoration.brush = drawing.DrawingUtils.getBrush(context, isHot ? this.hotDecorationBrush : this.decorationBrush, this.decoration.getBounds());
          this.decoration.draw(context);
        }

        context.restore();
      }
    }, {
      key: "hitTest",
      value: function hitTest(mousePosition) {
        if (this.bounds.containsPoint(mousePosition)) {
          return this;
        }

        return null;
      }
    }, {
      key: "setBounds",
      value: function setBounds(bounds) {
        if (this.bounds != bounds) {
          this.bounds = bounds;
        }
      }
    }, {
      key: "setShape",
      value: function setShape(shape) {
        if (this.shape != shape) {
          this.shape = shape;
        }
      }
    }, {
      key: "setDecoration",
      value: function setDecoration(decoration) {
        if (this.decoration != decoration) {
          this.decoration = decoration;
        }
      }
    }]);

    return Button;
  }();

  function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf$1(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf$1(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return possibleConstructorReturn(this, result); }; }

  function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  /**
  * @class The ZoomControl lets users zoom and pan a target view control interactively.
  * @augments CanvasControl
  */

  var ZoomControl = /*#__PURE__*/function (_CanvasControl) {
    inherits(ZoomControl, _CanvasControl);

    var _super = _createSuper(ZoomControl);

    /**
    * Creates an instance of ZoomControl.
    * @constructor
    * @param {HTMLCanvasElement} element The Canvas DOM Element this ZoomControl is associated with.
    */
    function ZoomControl(element) {
      var _this;

      classCallCheck(this, ZoomControl);

      _this = _super.call(this, element, null, ZoomControl);
      _this.controls = {};
      _this.manipulators = [];
      _this._minZoomFactor = 0;
      _this._maxZoomFactor = 200;
      _this._zoomStep = 10;
      _this._snapToZoomStep = true;
      _this._scrollStep = 10;
      _this._showLabel = true;
      _this._padding = 2;
      _this._tickPosition = TickPosition.Left;
      _this._cornerRadius = 2;
      _this._fill = '#FFFFFF';
      _this._backColor = '#FFFFFF';
      _this._activeColor = 'skyBlue';
      _this._borderColor = 'rgba(77,83,94,1)';
      _this._innerColor = 'rgba(91,91,91,1)';
      _this._shadowColor = 'gray';
      _this._textColor = 'rgba(77,83,94,1)';

      if (ControlUtils.propFunctions) {
        ControlUtils.generatePropFunctions(ZoomControl.prototype);
      }

      return _this;
    }

    createClass(ZoomControl, [{
      key: "initialize",
      value: function initialize() {
        var _this2 = this;

        _get$1(_getPrototypeOf$1(ZoomControl.prototype), "initialize", this).call(this);

        this.postDataField = document.getElementById(this.element.id + '_PostData');
        Control.addHandlers(this._element, {
          mousedown: function mousedown(e) {
            return _this2.onMouseDown(e);
          }
        });
        Control.addHandlers(this._element, {
          mousemove: function mousemove(e) {
            return _this2.onMouseMove(e);
          }
        });

        this.mouseUpDelegate = function (e) {
          return _this2.onMouseUp(e);
        };

        Control.addHandlers(document, {
          mouseup: this.mouseUpDelegate
        });
        this.init();
        this.measureUnit = drawing.GraphicsUnit.Pixel;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "dispose",
      value: function dispose() {
        Control.removeHandler(document, "mouseup", this.mouseUpDelegate);

        _get$1(_getPrototypeOf$1(ZoomControl.prototype), "dispose", this).call(this);
      }
      /**
      * For internal use only
      * @private
      */

    }, {
      key: "postback",
      value: function postback() {
        if (this.element) {
          window.__doPostBack(this.element.id, this.postDataField);
        }
      }
    }, {
      key: "updateScale",
      value: function updateScale() {}
      /**
      * For internal use only
      * @private
      */

    }, {
      key: "init",
      value: function init() {
        var bounds = DomUtils.getBounds(this.element, null, true);
        var width = bounds.width;
        var height = bounds.height;
        this.canvas.bounds = new drawing.Rect(0, 0, width, height);
        this.orientation = width > height ? Orientation.Horizontal : Orientation.Vertical;
        this.minDim = this.orientation == Orientation.Vertical ? this.canvas.bounds.width : this.canvas.bounds.height;
        this.maxDim = this.orientation == Orientation.Vertical ? this.canvas.bounds.height : this.canvas.bounds.width;
        this.radius = (this.minDim - 2 * this.padding) / 2;
        this.center = this.minDim / 2;
        this.spacing = this.buttonSize = this.minDim / 5;
        this.decorationSize = this.minDim / 10;
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "createControls",
      value: function createControls() {
        // scroll controls
        var scroller = new Button(this, ButtonType.None);
        var path = new drawing.Path();
        path.arcTo(this.minDim / 2, this.minDim / 2, (this.minDim - this.padding * 2) / 2, 0, 2 * Math.PI, false);
        scroller.shape = path;
        scroller.pen = this.borderColor;
        scroller.brush = this.fill;
        var upButton = new Button(this, ButtonType.ScrollUp);
        upButton.bounds = new drawing.Rect(this.center - this.radius / 4, this.center - this.radius, this.radius / 2, this.radius);
        path = new drawing.Path();
        path.arcTo(this.minDim / 2, this.minDim / 2, (this.minDim - this.padding * 2) / 2, 5 * Math.PI / 4, 7 * Math.PI / 4, false);
        path.lineTo(this.center, this.minDim / 2);
        path.close();
        upButton.shape = path;
        path = new drawing.Path();
        path.moveTo(this.center - this.decorationSize, this.decorationSize * 3);
        path.lineTo(this.center, this.decorationSize * 2);
        path.lineTo(this.center + this.decorationSize, this.decorationSize * 3);
        upButton.decoration = path;
        var leftButton = new Button(this, ButtonType.ScrollLeft);
        leftButton.bounds = new drawing.Rect(this.center - this.radius, this.center - this.radius / 4, this.radius, this.radius / 2);
        path = new drawing.Path();
        path.arcTo(this.minDim / 2, this.minDim / 2, (this.minDim - this.padding * 2) / 2, 3 * Math.PI / 4, 5 * Math.PI / 4, false);
        path.lineTo(this.center, this.minDim / 2);
        path.close();
        leftButton.shape = path;
        path = new drawing.Path();
        path.moveTo(this.decorationSize * 3, this.center - this.decorationSize);
        path.lineTo(this.decorationSize * 2, this.center);
        path.lineTo(this.decorationSize * 3, this.center + this.decorationSize);
        leftButton.decoration = path;
        var downButton = new Button(this, ButtonType.ScrollDown);
        downButton.bounds = new drawing.Rect(this.center - this.radius / 4, this.center, this.radius / 2, this.radius);
        path = new drawing.Path();
        path.arcTo(this.minDim / 2, this.minDim / 2, (this.minDim - this.padding * 2) / 2, Math.PI / 4, 3 * Math.PI / 4, false);
        path.lineTo(this.center, this.minDim / 2);
        path.close();
        path.quadraticCurveTo(this.center, this.minDim, this.spacing, this.minDim - this.spacing);
        downButton.shape = path;
        path = new drawing.Path();
        path.moveTo(this.center - this.decorationSize, this.minDim - this.decorationSize * 3);
        path.lineTo(this.center, this.minDim - this.decorationSize * 2);
        path.lineTo(this.center + this.decorationSize, this.minDim - this.decorationSize * 3);
        downButton.decoration = path;
        var rightButton = new Button(this, ButtonType.ScrollRight);
        rightButton.bounds = new drawing.Rect(this.center, this.center - this.radius / 4, this.radius, this.radius / 2);
        path = new drawing.Path();
        path.arcTo(this.minDim / 2, this.minDim / 2, (this.minDim - this.padding * 2) / 2, 7 * Math.PI / 4, Math.PI / 4, false);
        path.lineTo(this.center, this.minDim / 2);
        path.close();
        rightButton.shape = path;
        path = new drawing.Path();
        path.moveTo(this.minDim - this.decorationSize * 3, this.center - this.decorationSize);
        path.lineTo(this.minDim - this.decorationSize * 2, this.center);
        path.lineTo(this.minDim - this.decorationSize * 3, this.center + this.decorationSize);
        rightButton.decoration = path;
        upButton.pen = upButton.hotPen = downButton.pen = downButton.hotPen = leftButton.pen = leftButton.hotPen = rightButton.pen = rightButton.hotPen = 'transparent';
        upButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 270
        };
        rightButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 0
        };
        leftButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 180
        };
        downButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 90
        };
        upButton.decorationBrush = upButton.hotDecorationBrush = leftButton.decorationBrush = leftButton.hotDecorationBrush = downButton.decorationBrush = downButton.hotDecorationBrush = rightButton.decorationBrush = rightButton.hotDecorationBrush = 'transparent';
        upButton.decorationPen = upButton.hotDecorationPen = leftButton.decorationPen = leftButton.hotDecorationPen = downButton.decorationPen = downButton.hotDecorationPen = rightButton.decorationPen = rightButton.hotDecorationPen = this.innerColor; // zoom controls

        var zoomInButton = new Button(this, ButtonType.ZoomIn);
        var bounds = new drawing.Rect(this.maxDim - this.minDim - this.spacing, this.center - this.spacing, this.spacing * 2, this.spacing * 2);
        if (this.orientation == Orientation.Vertical) bounds = new drawing.Rect(this.center - this.spacing, this.minDim + this.spacing, this.spacing * 2, this.spacing * 2);
        zoomInButton.bounds = bounds;
        path = new drawing.Path();
        path.addRoundRect(bounds, this.cornerRadius);
        zoomInButton.shape = path;
        path = new drawing.Path();

        if (this.orientation == Orientation.Vertical) {
          path.moveTo(this.center - this.buttonSize / 2, this.minDim + this.buttonSize * 2);
          path.lineTo(this.center + this.buttonSize / 2, this.minDim + this.buttonSize * 2);
          path.moveTo(this.center, this.minDim + this.buttonSize * 2 - this.buttonSize / 2);
          path.lineTo(this.center, this.minDim + this.buttonSize * 2 + this.buttonSize / 2);
        } else {
          path.moveTo(this.maxDim - this.minDim, this.center + this.buttonSize / 2);
          path.lineTo(this.maxDim - this.minDim, this.center - this.buttonSize / 2);
          path.moveTo(this.maxDim - this.minDim - this.buttonSize / 2, this.center);
          path.lineTo(this.maxDim - this.minDim + this.buttonSize / 2, this.center);
        }

        zoomInButton.decoration = path;
        zoomInButton.pen = zoomInButton.hotPen = this.borderColor;
        zoomInButton.brush = this.fill;
        zoomInButton.decorationPen = zoomInButton.hotDecorationPen = this.innerColor;
        zoomInButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 30
        };
        var zoomOutButton = new Button(this, ButtonType.ZoomOut);
        bounds = new drawing.Rect(this.minDim + this.spacing, this.center - this.spacing, this.spacing * 2, this.spacing * 2);
        if (this.orientation == Orientation.Vertical) bounds = new drawing.Rect(this.center - this.spacing, this.maxDim - this.minDim - this.spacing, this.spacing * 2, this.spacing * 2);
        zoomOutButton.bounds = bounds;
        path = new drawing.Path();
        path.addRoundRect(bounds, this.cornerRadius);
        zoomOutButton.shape = path;
        path = new drawing.Path();

        if (this.orientation == Orientation.Vertical) {
          path.moveTo(this.center - this.buttonSize / 2, this.maxDim - this.minDim);
          path.lineTo(this.center + this.buttonSize / 2, this.maxDim - this.minDim);
        } else {
          path.moveTo(this.minDim + this.buttonSize * 2 - this.buttonSize / 2, this.center);
          path.lineTo(this.minDim + this.buttonSize * 2 + this.buttonSize / 2, this.center);
        }

        zoomOutButton.decoration = path;
        zoomOutButton.pen = zoomOutButton.hotPen = this.borderColor;
        zoomOutButton.brush = this.fill;
        zoomOutButton.decorationPen = zoomOutButton.hotDecorationPen = this.innerColor;
        zoomOutButton.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 30
        };
        var scale = new Button(this, ButtonType.ZoomScale);
        var ticks = Math.round((this.maxZoomFactor - this.minZoomFactor) / this.zoomStep) + 2;
        var scaleLen = this.maxDim - this.minDim * 2 - this.spacing * 4;
        var tickLen = (scaleLen - this.spacing) / (ticks - 2);
        bounds = new drawing.Rect(this.minDim + this.spacing * 3, this.center - this.spacing, scaleLen, this.spacing * 2);
        if (this.orientation == Orientation.Vertical) bounds = new drawing.Rect(this.center - this.spacing, this.minDim + this.spacing * 3, this.spacing * 2, scaleLen);
        scale.bounds = bounds;
        path = new drawing.Path();

        if (this.orientation == Orientation.Vertical) {
          path.addRect(this.center - this.spacing / 4, this.minDim + this.spacing * 3, this.spacing / 2, scaleLen);

          if (this.tickPosition == TickPosition.Left || this.tickPosition == TickPosition.Both) {
            for (var i = 0; i < ticks - 1; i++) {
              path.moveTo(this.center - this.spacing / 2, this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i);
              path.lineTo(this.center - this.spacing, this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i);
            }
          }

          if (this.tickPosition == TickPosition.Right || this.tickPosition == TickPosition.Both) {
            for (var i = 0; i < ticks - 1; i++) {
              path.moveTo(this.center + this.spacing / 2, this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i);
              path.lineTo(this.center + this.spacing, this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i);
            }
          }
        } else {
          path.addRect(this.minDim + this.spacing * 3, this.center - this.spacing / 4, scaleLen, this.spacing / 2);

          if (this.tickPosition == TickPosition.Left || this.tickPosition == TickPosition.Both) {
            for (var i = 0; i < ticks - 1; i++) {
              path.moveTo(this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i, this.center - this.spacing / 2);
              path.lineTo(this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i, this.center - this.spacing);
            }
          }

          if (this.tickPosition == TickPosition.Right || this.tickPosition == TickPosition.Both) {
            for (var i = 0; i < ticks - 1; i++) {
              path.moveTo(this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i, this.center + this.spacing / 2);
              path.lineTo(this.minDim + this.spacing * 3 + this.spacing / 2 + tickLen * i, this.center + this.spacing);
            }
          }
        }

        scale.decoration = path;
        scale.pen = scale.hotPen = scale.hotBrush = 'transparent';
        scale.decorationBrush = scale.hotDecorationBrush = this.fill;
        scale.decorationPen = scale.hotDecorationPen = this.borderColor;
        var slider = new Button(this, ButtonType.ZoomSlider);
        slider.pen = slider.hotPen = this.borderColor;
        slider.brush = this.fill;
        slider.hotBrush = {
          type: "LinearGradientBrush",
          color1: this.activeColor,
          color2: "white",
          angle: 30
        };
        var label;

        if (this.showLabel) {
          var bounds = new drawing.Rect(this.maxDim - this.minDim / 2 + this.spacing / 2, this.center, this.minDim, this.minDim);
          if (this.orientation == Orientation.Vertical) bounds = new drawing.Rect(this.center, this.maxDim - this.minDim / 2 + this.spacing / 2, this.minDim, this.minDim);
          label = new drawing.Text(this.zoomFactor + '%', bounds);
          label.font = new drawing.Font("sans-serif", 10);
          label.textAlignment = Alignment.Center;
          label.lineAlignment = Alignment.Center;
          label.pen = this.textColor;
        }

        this.controls = {
          scroller: scroller,
          upButton: upButton,
          leftButton: leftButton,
          downButton: downButton,
          rightButton: rightButton,
          zoomInButton: zoomInButton,
          zoomOutButton: zoomOutButton,
          scale: scale,
          slider: slider
        };
        if (this.showLabel) this.controls.label = label;
        this.manipulators = [upButton, leftButton, downButton, rightButton, zoomInButton, zoomOutButton, slider, scale];
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "repaint",
      value: function repaint() {
        if (!this.canvas.context) return;
        this.canvas.clear();
        this.canvas.context.rect(this.canvas.bounds.x, this.canvas.bounds.y, this.canvas.bounds.width, this.canvas.bounds.height);
        this.canvas.context.fillStyle = this.backColor;
        this.canvas.context.fill();

        for (var c in this.controls) {
          if (this.controls[c].draw) this.controls[c].draw(this.canvas.context);
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "fromJson",
      value: function fromJson(json) {
        if (json > '') {
          var obj = Control.fromJson(json);
          this.targetId = obj.targetId;
          this.padding = obj.padding;
          this.minZoomFactor = obj.minZoomFactor;
          this.maxZoomFactor = obj.maxZoomFactor;
          this.zoomStep = obj.zoomStep;
          this.scrollStep = obj.scrollStep;
          this.snapToZoomStep = obj.snapToZoomStep;
          this.showLabel = obj.showLabel;
          this.tickPosition = obj.tickPosition;
          this.cornerRadius = obj.cornerRadius;
          this.fill = obj.fill;
          this.backColor = obj.backColor;
          this.activeColor = obj.activeColor;
          this.borderColor = obj.borderColor;
          this.innerColor = obj.innerColor;
          this.shadowColor = obj.shadowColor;
          this.textColor = obj.textColor;
          this.createControls();
          this.setZoomFactorInternal(obj.zoomFactor, true, false);
          this.enabled = obj.enabled;
          this.autoPostBack = obj.autoPostBack;
          var thisObj = this;
          setTimeout(function () {
            return thisObj.prepare();
          }, 100);
        }
      }
      /**
      * For internal use only.
      * @private
      */

    }, {
      key: "prepare",
      value: function prepare() {
        var _this3 = this;

        var target = Control.findControl(this.targetId);

        if (target) {
          this.target = target;
          if (target.addEventListener) target.addEventListener('zoomChanged', function (e) {
            return _this3.onZoomChanged(e);
          });
          this.repaint();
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
          targetId: this.targetId,
          padding: this.padding,
          minZoomFactor: this.minZoomFactor,
          maxZoomFactor: this.maxZoomFactor,
          zoomFactor: this.zoomFactor,
          zoomStep: this.zoomStep,
          scrollStep: this.scrollStep,
          snapToZoomStep: this.snapToZoomStep,
          showLabel: this.showLabel,
          tickPosition: this.tickPosition,
          cornerRadius: this.cornerRadius,
          fill: this.fill,
          backColor: this.backColor,
          activeColor: this.activeColor,
          borderColor: this.borderColor,
          innerColor: this.innerColor,
          shadowColor: this.shadowColor,
          textColor: this.textColor,
          enabled: this.enabled,
          autoPostBack: this.autoPostBack
        };
        return Control.toJson(json);
      }
      /**
      * Gets or sets the control modified by this ZoomControl.
      * @type {Control}
      * @summary The control modified by this ZoomControl.
      */

    }, {
      key: "target",
      get: function get() {
        return this._target;
      },
      set: function set(target) {
        var _this4 = this;

        this.createControls();
        this.setZoomFactorInternal(this.zoomFactor, true, false);
        this._target = target;

        if (target) {
          target.addEventListener('zoomChanged', function (e) {
            return _this4.onZoomChanged(e);
          });
        }

        this.repaint();
      }
    }, {
      key: "onZoomChanged",
      value: function onZoomChanged() {
        this.setZoomFactorInternal(this.target.zoomFactor, true, false);
      }
    }, {
      key: "onMouseDown",
      value: function onMouseDown(e) {
        if (!this.enabled) return;
        this.mouseDownPoint = DomUtils.getCursorPos(e, this.element);
        var mnp = this.hitTestManipulators(this.mouseDownPoint);

        if (mnp) {
          this.onButtonMouseDown(e, mnp);
        }

        this.currentManipulator = mnp;
        this.repaint();
      }
    }, {
      key: "onMouseMove",
      value: function onMouseMove(e) {
        if (!this.enabled) return;

        if (this.mouseDownPoint) {
          if (this.currentManipulator) {
            if (this.currentManipulator.type == ButtonType.ZoomSlider) {
              this.onSliderMove(e);
            }
          }
        }
      }
    }, {
      key: "onMouseUp",
      value: function onMouseUp(e) {
        if (!this.enabled) return;
        var currentPoint = DomUtils.getCursorPos(e, this.element);
        clearInterval(this.timer);

        if (this.mouseDownPoint != null) {
          if (currentPoint.distance(this.mouseDownPoint) < 2) {
            var mnp = this.hitTestManipulators(this.mouseDownPoint);

            if (mnp) {
              this.onButtonClick(e, mnp);
            }
          }
        }

        this.mouseDownPoint = null;
        this.currentManipulator = null;
        this.repaint();
      }
    }, {
      key: "onSliderMove",
      value: function onSliderMove(e) {
        var currentPoint = DomUtils.getCursorPos(e, this.element);
        var scaleStart = this.minDim + this.spacing * 3;
        var scaleLen = this.maxDim - this.minDim * 2 - this.spacing * 5;
        var point = currentPoint;
        point.x -= this.spacing / 2;
        point.y -= this.spacing / 2;

        if (this.orientation == Orientation.Vertical) {
          var pos = Math.min(scaleLen, Math.max(point.y - scaleStart, 0));
          var percent = pos / scaleLen;
          var value = Math.round(this.maxZoomFactor - this.minZoomFactor - (this.maxZoomFactor - this.minZoomFactor) * percent);
        } else {
          var pos = Math.min(scaleLen, Math.max(point.x - scaleStart, 0));
          var percent = pos / scaleLen;
          var value = Math.round((this.maxZoomFactor - this.minZoomFactor) * percent);
        }

        this.setZoomFactorInternal(this.minZoomFactor + value, true);
      }
    }, {
      key: "hitTestManipulators",
      value: function hitTestManipulators(mousePosition) {
        if (!this.manipulators) return false;

        for (var i = 0; i < this.manipulators.length; i++) {
          var mnp = this.manipulators[i];
          if (mnp.hitTest(mousePosition)) return mnp;
        }

        return null;
      }
    }, {
      key: "setZoomFactorInternal",
      value: function setZoomFactorInternal(value, applyConstraints, updateTarget) {
        if (!applyConstraints) this._zoomFactor = value;else if (this.snapToZoomStep && value > this.minZoomFactor && value < this.maxZoomFactor) {
          var result = this.minZoomFactor + Math.round((value - this.minZoomFactor) / this.zoomStep) * this.zoomStep;
          this._zoomFactor = Math.min(this.maxZoomFactor, Math.max(this.minZoomFactor, result));
        } else {
          this._zoomFactor = Math.min(this.maxZoomFactor, Math.max(this.minZoomFactor, value));
        }
        this.updateControls();
        this.repaint();

        if (updateTarget != false) {
          if (this.target != null) {
            if (this.target.loaded) {
              this.target.zoomLevel = this.zoomFactor;
            }
          }
        }
      }
    }, {
      key: "updateControls",
      value: function updateControls() {
        var scaleLen = this.maxDim - this.minDim * 2 - this.spacing * 5;
        var percent = (this.zoomFactor - this.minZoomFactor) / (this.maxZoomFactor - this.minZoomFactor);
        var position = scaleLen * percent + this.spacing / 2;
        var bounds = new drawing.Rect(this.minDim + this.spacing * 2 + this.spacing / 2 + position, this.center - this.spacing, this.spacing, this.spacing * 2);

        if (this.orientation == Orientation.Vertical) {
          position = scaleLen - scaleLen * percent + this.spacing / 2;
          bounds = new drawing.Rect(this.center - this.spacing, this.minDim + this.spacing * 2 + this.spacing / 2 + position, this.spacing * 2, this.spacing);
        }

        this.controls.slider.setBounds(bounds);
        var path = new drawing.Path();
        path.addRoundRect(bounds, this.cornerRadius);
        this.controls.slider.shape = path;
        if (this.showLabel) this.controls.label.text = this.zoomFactor + '%';
        this.repaint();
      }
    }, {
      key: "onButtonMouseDown",
      value: function onButtonMouseDown(e, button) {
        if (!this.target) return;
        var thisObj = this;

        switch (button.type) {
          case ButtonType.ScrollLeft:
            this.timer = setInterval(function () {
              thisObj.target.setScroll(thisObj.target.scrollX - thisObj.scrollStep, thisObj.target.scrollY);
            }, 100);
            break;

          case ButtonType.ScrollUp:
            this.timer = setInterval(function () {
              thisObj.target.setScroll(thisObj.target.scrollX, thisObj.target.scrollY - thisObj.scrollStep);
            }, 100);
            break;

          case ButtonType.ScrollRight:
            this.timer = setInterval(function () {
              thisObj.target.setScroll(thisObj.target.scrollX + thisObj.scrollStep, thisObj.target.scrollY);
            }, 100);
            break;

          case ButtonType.ScrollDown:
            this.timer = setInterval(function () {
              thisObj.target.setScroll(thisObj.target.scrollX, thisObj.target.scrollY + thisObj.scrollStep);
            }, 100);
            break;
        }
      }
    }, {
      key: "onButtonClick",
      value: function onButtonClick(e, button) {
        switch (button.type) {
          case ButtonType.ZoomIn:
            this.setZoomFactorInternal(this.zoomFactor + this.zoomStep, true);
            break;

          case ButtonType.ZoomOut:
            this.setZoomFactorInternal(this.zoomFactor - this.zoomStep, true);
            break;

          case ButtonType.ZoomScale:
            this.onSliderMove(e);
            break;

          case ButtonType.ScrollLeft:
            if (this.target) this.target.setScroll(this.target.scrollX - this.scrollStep, this.target.scrollY);
            break;

          case ButtonType.ScrollUp:
            if (this.target) this.target.setScroll(this.target.scrollX, this.target.scrollY - this.scrollStep);
            break;

          case ButtonType.ScrollRight:
            if (this.target) this.target.setScroll(this.target.scrollX + this.scrollStep, this.target.scrollY);
            break;

          case ButtonType.ScrollDown:
            if (this.target) this.target.setScroll(this.target.scrollX, this.target.scrollY + this.scrollStep);
            break;
        }

        if (this.postDataField) {
          this.preparePostback(this, this.postDataField.id);

          if (this.autoPostBack) {
            this.postback();
          }
        }
      }
      /**
      * Gets or sets whether mouse events are enabled.
      * @type {Boolean}
      * @summary true to respond to mouse events, or false otherwise.
      */

    }, {
      key: "enabled",
      get: function get() {
        return this._enabled;
      },
      set: function set(value) {
        this._enabled = value;
      }
      /**
      * Gets or sets a value indicating whether the control will post back to the server when the control's value has changed.
      * @type {Boolean}
      * @summary true if the control should post back, or false otherwise.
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
      * Gets or sets the zoom factor.
      * @type {Number}
      * @summary The current zoom factor.
      */

    }, {
      key: "zoomFactor",
      get: function get() {
        return this._zoomFactor;
      },
      set: function set(value) {
        if (this._zoomFactor !== value) {
          this.setZoomFactorInternal(value);
        }
      }
      /**
      * Gets or sets the minimum zoom level allowed to set through this control.
      * @type {Number}
      * @summary The minimum zoom level.
      */

    }, {
      key: "minZoomFactor",
      get: function get() {
        return this._minZoomFactor;
      },
      set: function set(value) {
        if (this._minZoomFactor !== value) {
          this._minZoomFactor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the maximum zoom level allowed to set through this control.
      * @type {Number}
      * @summary The maximum zoom level.
      */

    }, {
      key: "maxZoomFactor",
      get: function get() {
        return this._maxZoomFactor;
      },
      set: function set(value) {
        if (this._maxZoomFactor !== value) {
          this._maxZoomFactor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the amount by which to change zoom level when + and - buttons are clicked.
      * @type {Number}
      * @summary The zoom step.
      */

    }, {
      key: "zoomStep",
      get: function get() {
        return this._zoomStep;
      },
      set: function set(value) {
        if (this._zoomStep !== value) {
          this._zoomStep = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the scroll offset added when users click the pan arrows.
      * @type {Number}
      * @summary The scroll step.
      */

    }, {
      key: "scrollStep",
      get: function get() {
        return this._scrollStep;
      },
      set: function set(value) {
        if (this._scrollStep !== value) {
          this._scrollStep = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the background color of the control.
      * @type {String}
      * @summary The color of the control background.
      */

    }, {
      key: "backColor",
      get: function get() {
        return this._backColor;
      },
      set: function set(value) {
        if (this._backColor !== value) {
          this._backColor = value;
          this.repaint();
        }
      }
      /**
      * Gets or sets the color used to fill the ZoomControl elements.
      * @type {String}
      * @summary The color used to fill the ZoomControl elements.
      */

    }, {
      key: "fill",
      get: function get() {
        return this._fill;
      },
      set: function set(value) {
        if (this._fill !== value) {
          this._fill = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the color used to render depressed buttons.
      * @type {String}
      * @summary The color used to render depressed buttons.
      */

    }, {
      key: "activeColor",
      get: function get() {
        return this._activeColor;
      },
      set: function set(value) {
        if (this._activeColor !== value) {
          this._activeColor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the color of ZoomControl elements' borders.
      * @type {String}
      * @summary The color of ZoomControl elements' borders.
      */

    }, {
      key: "borderColor",
      get: function get() {
        return this._borderColor;
      },
      set: function set(value) {
        if (this._borderColor !== value) {
          this._borderColor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the color of plus, minus and arrow icons.
      * @type {String}
      * @summary The color of plus, minus and arrow icons.
      */

    }, {
      key: "innerColor",
      get: function get() {
        return this._innerColor;
      },
      set: function set(value) {
        if (this._innerColor !== value) {
          this._innerColor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the color of the control elements' shadow.
      * @type {String}
      * @summary The color of the control elements' shadow.
      */

    }, {
      key: "shadowColor",
      get: function get() {
        return this._shadowColor;
      },
      set: function set(value) {
        if (this._shadowColor !== value) {
          this._shadowColor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the color of the the label that shows the current zoom level.
      * @type {String}
      * @summary The color of the the label that shows the current zoom level.
      */

    }, {
      key: "textColor",
      get: function get() {
        return this._textColor;
      },
      set: function set(value) {
        if (this._textColor !== value) {
          this._textColor = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets a value indicating whether the label that shows the current zoom level should be visible.
      * @type {Boolean}
      * @summary True if the label is visible, or false otherwise.
      */

    }, {
      key: "showLabel",
      get: function get() {
        return this._showLabel;
      },
      set: function set(value) {
        if (this._showLabel !== value) {
          this._showLabel = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the current tick position of the trackbar.
      * @type {TickPosition}
      * @summary A member of the TickPosition enumeration.
      */

    }, {
      key: "tickPosition",
      get: function get() {
        return this._tickPosition;
      },
      set: function set(value) {
        if (this._tickPosition !== value) {
          this._tickPosition = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets a value indicating whether the trackbar should snap to ZoomStep values when dragged.
      * @type {Boolean}
      * @summary True if snapping is enabled, or false otherwise.
      */

    }, {
      key: "snapToZoomStep",
      get: function get() {
        return this._snapToZoomStep;
      },
      set: function set(value) {
        if (this._snapToZoomStep !== value) {
          this._snapToZoomStep = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the padding of the control's contents.
      * @type {Number}
      * @summary The padding of the control's contents.
      */

    }, {
      key: "padding",
      get: function get() {
        return this._padding;
      },
      set: function set(value) {
        if (this._padding !== value) {
          this._padding = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Gets or sets the corner radius of rounded child elements.
      * @type {Number}
      * @summary The corner radius of rounded child elements.
      */

    }, {
      key: "cornerRadius",
      get: function get() {
        return this._cornerRadius;
      },
      set: function set(value) {
        if (this._cornerRadius !== value) {
          this._cornerRadius = value;
          this.createControls();
          this.updateControls();
          this.repaint();
        }
      }
      /**
      * Raised when the zoom factor property changes.
      * @event zoomChanged
       * @type {EventDispatcher}
       * @property {ZoomControl} sender
       * @property {EventArgs} args
      */

    }, {
      key: "zoomChanged",
      get: function get() {
        if (!this._zoomChanged) this._zoomChanged = new EventDispatcher();
        return this._zoomChanged;
      }
      /**
      * Creates and initializes a new ZoomControl from the specified element. 
      * This method is static and can be called without creating an instance of the class.
      * @param {HTMLCanvasElement} element The DOM element that the zoomControl should be attached to.
      * @returns {ZoomControl} A ZoomControl object that represents 
      * the newly created zoomControl.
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
        canvas.width = this.getAttribute("width");
        canvas.height = this.getAttribute("height");
        div.appendChild(canvas);
        shadow.appendChild(div);
        this.removeAttribute("id");
        ZoomControl.create(canvas);
      }
    }], [{
      key: "create",
      value: function create(element) {
        return Control.createControl(ZoomControl, element);
      }
      /**
      * Returns the specified ZoomControl object. This member is static and can be 
      * invoked without creating an instance of the class.
      * @param {String} id The id of the ZoomControl's element.
      * @returns {ZoomControl} A ZoomControl object with the specified id, if found; otherwise, null.
      */

    }, {
      key: "find",
      value: function find(id) {
        return Control.findControl(id);
      }
    }]);

    return ZoomControl;
  }(CanvasControl);

  /**
  * @namespace MindFusion.Controls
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
        Control.mindfusionWebComponents = true;
        Object.setPrototypeOf(Control.prototype, g.HTMLElement.prototype);
        Object.setPrototypeOf(Control, g.HTMLElement);
        ControlUtils.mixin(Control, Disposable);

        if (g.customElements != undefined) {
          if (g.customElements.get('mindfusion-canvascontrol') == undefined) g.customElements.define('mindfusion-canvascontrol', CanvasControl);
          if (g.customElements.get('mindfusion-zoomcontrol') == undefined) g.customElements.define('mindfusion-zoomcontrol', ZoomControl);
        }
      }
    }]);

    return WebComponents;
  }();

  exports.Alignment = Alignment;
  exports.Base64 = Base64;
  exports.ButtonType = ButtonType;
  exports.CancelEventArgs = CancelEventArgs;
  exports.Canvas = Canvas;
  exports.CanvasControl = CanvasControl;
  exports.Control = Control;
  exports.ControlUtils = ControlUtils;
  exports.Disposable = Disposable;
  exports.DomUtils = DomUtils;
  exports.EventArgs = EventArgs;
  exports.EventDispatcher = EventDispatcher;
  exports.Events = Events;
  exports.MouseButton = MouseButton;
  exports.MouseCursors = MouseCursors;
  exports.Orientation = Orientation;
  exports.ThemeManager = ThemeManager;
  exports.TickPosition = TickPosition;
  exports.WebComponents = WebComponents;
  exports.ZoomControl = ZoomControl;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
