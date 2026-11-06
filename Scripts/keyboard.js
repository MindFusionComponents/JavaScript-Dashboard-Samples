(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/common')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/common'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Keyboard = {}), global.MindFusion.Controls, global.MindFusion.Common));
}(this, (function (exports, controls, common) { 'use strict';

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

  /** 
  * @namespace MindFusion.Keyboard
  */

  /**
   * Copyright (c) 2020-2022, MindFusion LLC - Bulgaria.
   *
   * This source code is provided to you as part of the MindFusion software components
   * package you have purchased. You may use the source code to trace and/or fix
   * problems or customize the library as needed for your application. To get permission
   * to use the source code in any other way, please contact us at support@mindfusion.eu.
   */

  /**
  * @class Specifies state of modifier keys.
  */
  var KeyboardState = /*#__PURE__*/function () {
    function KeyboardState() {
      _classCallCheck(this, KeyboardState);
    }

    _createClass(KeyboardState, null, [{
      key: "Shift",
      get:
      /**
      * Gets a boolean value specifying state of Shift modifier.
      */
      function get() {
        return KeyboardState.shift;
      }
      /**
      * Sets a boolean value specifying state of Shift modifier.
      */
      ,
      set: function set(value) {
        KeyboardState.shift = value;
      }
      /**
      * Gets a boolean value specifying state of Ctrl modifier.
      */

    }, {
      key: "Ctrl",
      get: function get() {
        return KeyboardState.ctrl;
      }
      /**
      * Sets a boolean value specifying state of Ctrl modifier.
      */
      ,
      set: function set(value) {
        KeyboardState.ctrl = value;
      }
      /**
      * Gets a boolean value specifying state of Alt modifier.
      */

    }, {
      key: "Alt",
      get: function get() {
        return KeyboardState.alt;
      }
      /**
      * Sets a boolean value specifying state of Alt modifier.
      */
      ,
      set: function set(value) {
        KeyboardState.alt = value;
      }
      /**
      * Gets a boolean value specifying state of AltGr modifier.
      */

    }, {
      key: "AltGr",
      get: function get() {
        return KeyboardState.altgr;
      }
      /**
      * Sets a boolean value specifying state of AltGr modifier.
      */
      ,
      set: function set(value) {
        KeyboardState.altgr = value;
      }
      /**
      * Gets a boolean value specifying state of Caps Lock.
      */

    }, {
      key: "CapsLock",
      get: function get() {
        return KeyboardState.capsLock;
      }
      /**
      * Sets a boolean value specifying state of Caps Lock.
      */
      ,
      set: function set(value) {
        KeyboardState.capsLock = value;
      }
      /**
      * Gets a boolean value specifying state of Num Lock.
      */

    }, {
      key: "NumLock",
      get: function get() {
        return KeyboardState.numLock;
      }
      /**
      * Sets a boolean value specifying state of Caps Lock.
      */
      ,
      set: function set(value) {
        KeyboardState.numLock = value;
      }
      /**
      * Gets a boolean value specifying state of the Insert key.
      */

    }, {
      key: "Insert",
      get: function get() {
        return KeyboardState.insert;
      }
      /**
      * Sets a boolean value specifying state of the Insert key.
      */
      ,
      set: function set(value) {
        KeyboardState.insert = value;
      }
    }]);

    return KeyboardState;
  }();
  KeyboardState.shift = false;
  KeyboardState.ctrl = false;
  KeyboardState.alt = false;
  KeyboardState.altgr = false;
  KeyboardState.capsLock = false;
  KeyboardState.numLock = false;
  KeyboardState.insert = false;

  /** 
  * @namespace MindFusion.Keyboard
  */

  /**
   * Copyright (c) 2020-2022, MindFusion LLC - Bulgaria.
   *
   * This source code is provided to you as part of the MindFusion software components
   * package you have purchased. You may use the source code to trace and/or fix
   * problems or customize the library as needed for your application. To get permission
   * to use the source code in any other way, please contact us at support@mindfusion.eu.
   */

  /**
  * Defines keyboard key codes.
  * @enum
  * @name Keys
  * @param [A] The A key.
  * @param [B] The B key.
  * @param [C] The C key.
  * @param [D] The D key.
  * @param [E] The E key.
  * @param [F] The F key.
  * @param [G] The G key.
  * @param [H] The H key.
  * @param [I] The I key.
  * @param [J] The J key.
  * @param [K] The K key.
  * @param [L] The L key.
  * @param [M] The M key.
  * @param [N] The N key.
  * @param [O] The O key.
  * @param [P] The P key.
  * @param [Q] The Q key.
  * @param [R] The R key.
  * @param [S] The S key.
  * @param [T] The T key.
  * @param [U] The U key.
  * @param [V] The V key.
  * @param [W] The W key.
  * @param [X] The X key.
  * @param [Y] The Y key.
  * @param [Z] The Z key.
  * @param [D0] The 0 key.
  * @param [D1] The 1 key.
  * @param [D2] The 2 key.
  * @param [D3] The 3 key.
  * @param [D4] The 4 key.
  * @param [D5] The 5 key.
  * @param [D6] The 6 key.
  * @param [D7] The 7 key.
  * @param [D8] The 8 key.
  * @param [D9] The 9 key.
  * @param [F1] The F1 key.
  * @param [F2] The F2 key.
  * @param [F3] The F3 key.
  * @param [F4] The F4 key.
  * @param [F5] The F5 key.
  * @param [F6] The F6 key.
  * @param [F7] The F7 key.
  * @param [F8] The F8 key.
  * @param [F9] The F9 key.
  * @param [F10] The F10 key.
  * @param [F11] The F11 key.
  * @param [F12] The F12 key.
  * @param [Add] The + key.
  * @param [Subtract] The - key.
  * @param [Multiply] The * key.
  * @param [Divide] The / key.
  * @param [Left] The left arrow key.
  * @param [Up] The up arrow key.
  * @param [Right] The right arrow key.
  * @param [Down] The down arrow key.
  * @param [Insert] The insert key.
  * @param [Delete] The delete key.
  * @param [Shift] The shift modifier key.
  * @param [Control] The ctrl modifier key.
  * @param [Alt] The alt modifier key.
  * @param [CapsLock] The caps lock key.
  * @param [NumLock] The num lock key.
  */
  var Keys = {
    A: 0x41,
    Add: 0x6b,
    Apps: 0x5d,
    Attn: 0xf6,
    B: 0x42,
    Back: 8,
    BrowserBack: 0xa6,
    BrowserFavorites: 0xab,
    BrowserForward: 0xa7,
    BrowserHome: 0xac,
    BrowserRefresh: 0xa8,
    BrowserSearch: 170,
    BrowserStop: 0xa9,
    C: 0x43,
    Cancel: 3,
    Capital: 20,
    CapsLock: 20,
    Clear: 12,
    Control: 0x11,
    Crsel: 0xf7,
    D: 0x44,
    D0: 0x30,
    D1: 0x31,
    D2: 50,
    D3: 0x33,
    D4: 0x34,
    D5: 0x35,
    D6: 0x36,
    D7: 0x37,
    D8: 0x38,
    D9: 0x39,
    Decimal: 110,
    Delete: 0x2e,
    Divide: 0x6f,
    Down: 40,
    E: 0x45,
    End: 0x23,
    Enter: 13,
    EraseEof: 0xf9,
    Escape: 0x1b,
    Execute: 0x2b,
    Exsel: 0xf8,
    F: 70,
    F1: 0x70,
    F10: 0x79,
    F11: 0x7a,
    F12: 0x7b,
    F13: 0x7c,
    F14: 0x7d,
    F15: 0x7e,
    F16: 0x7f,
    F17: 0x80,
    F18: 0x81,
    F19: 130,
    F2: 0x71,
    F20: 0x83,
    F21: 0x84,
    F22: 0x85,
    F23: 0x86,
    F24: 0x87,
    F3: 0x72,
    F4: 0x73,
    F5: 0x74,
    F6: 0x75,
    F7: 0x76,
    F8: 0x77,
    F9: 120,
    FinalMode: 0x18,
    G: 0x47,
    H: 0x48,
    HanguelMode: 0x15,
    HangulMode: 0x15,
    HanjaMode: 0x19,
    Help: 0x2f,
    Home: 0x24,
    I: 0x49,
    IMEAccept: 30,
    IMEAceept: 30,
    IMEConvert: 0x1c,
    IMEModeChange: 0x1f,
    IMENonconvert: 0x1d,
    Insert: 0x2d,
    J: 0x4a,
    JunjaMode: 0x17,
    K: 0x4b,
    KanaMode: 0x15,
    KanjiMode: 0x19,
    KeyCode: 0xffff,
    L: 0x4c,
    LaunchApplication1: 0xb6,
    LaunchApplication2: 0xb7,
    LaunchMail: 180,
    LButton: 1,
    Left: 0x25,
    LineFeed: 10,
    LWin: 0x5b,
    M: 0x4d,
    MButton: 4,
    MediaNextTrack: 0xb0,
    MediaPlayPause: 0xb3,
    MediaPreviousTrack: 0xb1,
    MediaStop: 0xb2,
    Alt: 0x12,
    AltGr: 0xA5,
    Modifiers: -65536,
    Multiply: 0x6a,
    N: 0x4e,
    Next: 0x22,
    NoName: 0xfc,
    None: 0,
    NumLock: 0x90,
    NumPad0: 0x60,
    NumPad1: 0x61,
    NumPad2: 0x62,
    NumPad3: 0x63,
    NumPad4: 100,
    NumPad5: 0x65,
    NumPad6: 0x66,
    NumPad7: 0x67,
    NumPad8: 0x68,
    NumPad9: 0x69,
    O: 0x4f,
    Oem1: 0xba,
    Oem102: 0xe2,
    Oem2: 0xbf,
    Oem3: 0xc0,
    Oem4: 0xdb,
    Oem5: 220,
    Oem6: 0xdd,
    Oem7: 0xde,
    Oem8: 0xdf,
    OemBackslash: 0xe2,
    OemClear: 0xfe,
    OemCloseBrackets: 0xdd,
    Oemcomma: 0xbc,
    OemMinus: 0xbd,
    OemOpenBrackets: 0xdb,
    OemPeriod: 190,
    OemPipe: 220,
    Oemplus: 0xbb,
    OemQuestion: 0xbf,
    OemQuotes: 0xde,
    OemSemicolon: 0xba,
    Oemtilde: 0xc0,
    P: 80,
    Pa1: 0xfd,
    Packet: 0xe7,
    PageDown: 0x22,
    PageUp: 0x21,
    Pause: 0x13,
    Play: 250,
    Print: 0x2a,
    PrintScreen: 0x2c,
    Prior: 0x21,
    ProcessKey: 0xe5,
    Q: 0x51,
    R: 0x52,
    RButton: 2,
    Return: 13,
    Right: 0x27,
    RWin: 0x5c,
    S: 0x53,
    Scroll: 0x91,
    Select: 0x29,
    SelectMedia: 0xb5,
    Separator: 0x6c,
    Shift: 0x10,
    Sleep: 0x5f,
    Snapshot: 0x2c,
    Space: 0x20,
    Subtract: 0x6d,
    T: 0x54,
    Tab: 9,
    U: 0x55,
    Up: 0x26,
    V: 0x56,
    VolumeDown: 0xae,
    VolumeMute: 0xad,
    VolumeUp: 0xaf,
    W: 0x57,
    X: 0x58,
    XButton1: 5,
    XButton2: 6,
    Y: 0x59,
    Z: 90,
    Zoom: 0xfb
  };

  /**
  * @class Defines layout of keyboard keys.
  */

  var KeyboardLayout = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the KeyboardLayout class.
    * @constructor
    */
    function KeyboardLayout() {
      _classCallCheck(this, KeyboardLayout);

      this.keyboardLayoutId = 56;
    }
    /**
    * Adds a new key with specified content and position to the layout.
    * @param {String} content A string containing the key's character.
    * @param {Number} left A number specifying key's horizontal position.
    * @param {Number} top A number specifying key's vertical position.
    * @param {Number} width A number specifying key's width.
    * @param {Number} height A number specifying key's height.
    */


    _createClass(KeyboardLayout, [{
      key: "addKey",
      value: function addKey(content, left, top, width, height) {
        var key = new Key({
          code: -1,
          type: "regular",
          content: content,
          left: left,
          top: top,
          width: width,
          height: height
        });
        this.keys.push(key);
        return key;
      }
    }, {
      key: "keyboardLayoutId",
      get: function get() {
        return this._keyboardLayoutId;
      },
      set: function set(value) {
        this._keyboardLayoutId = value;
      }
    }], [{
      key: "compactLayout",
      value: function compactLayout() {
        var layout = KeyboardLayout.createLayout(KeyboardLayout.compactLayoutConst, 0, -60);
        layout.width = 715;
        layout.height = 240;
        return layout;
      }
    }, {
      key: "defaultLayout",
      value: function defaultLayout() {
        var layout = KeyboardLayout.createLayout(KeyboardLayout.defaultLayoutConst);
        layout.width = 770;
        layout.height = 310;
        return layout;
      }
    }, {
      key: "extendedLayout",
      value: function extendedLayout() {
        var layout = KeyboardLayout.createLayout(KeyboardLayout.extendedLayoutConst);
        layout.width = 1070;
        layout.height = 310;
        return layout;
      }
    }, {
      key: "createLayout",
      value: function createLayout(extraKeys, xOffset, yOffset) {
        var id = KeyboardLayout.currentId;
        var keyboard = KeyboardLayout.createKeys(extraKeys);
        var characters = KeyboardLayout.createKeys(KeyboardLayout.charLayoutConst);
        keyboard.keyboardLayoutId = id;
        characters.keyboardLayoutId = id;

        if (KeyboardLayout.layouts[id]) {
          var vkeys = KeyboardLayout.layouts[id];

          for (var i = 0; i < characters.keys.length; i++) {
            if (vkeys.length > i) characters.keys[i].code = vkeys[i];
          }
        }

        keyboard.keys = keyboard.keys.concat(characters.keys);
        xOffset = xOffset || 0;
        yOffset = yOffset || 0;

        if (xOffset || yOffset) {
          for (var i = 0; i < keyboard.keys.length; i++) {
            var key = keyboard.keys[i];
            key.left += xOffset;
            key.top += yOffset;
          }
        }

        return keyboard;
      }
      /**
      * Creates and initializes a new KeyboardLayout from the specified definition object.
      * @param {Object} layoutDef A JavaScipt layout definition generated by Keyboard Creator tool.
      * @returns {KeyboardLayout} A KeyboardLayout object.
      */

    }, {
      key: "create",
      value: function create(layoutDef) {
        var layout = KeyboardLayout.createKeys(layoutDef.keys);
        layout.width = layoutDef.width;
        layout.height = layoutDef.height;
        layout.label = layoutDef.label;
        layout.image = layoutDef.image;
        return layout;
      }
    }, {
      key: "createKeys",
      value: function createKeys(layoutDef) {
        var layout = new KeyboardLayout();
        layout.keys = [];

        for (var i = 0; i < layoutDef.length; i++) {
          var keyDef = layoutDef[i];

          if (keyDef.type == "numpad") {
            var mixin = KeyboardLayout.numMixin(keyDef.code);
            if (!keyDef.content) keyDef.content = mixin.content;
            if (!keyDef.num) keyDef.num = mixin.num;
          }

          layout.keys[i] = new Key(keyDef);
        }

        return layout;
      }
    }, {
      key: "win32ToJavaCode",
      value: function win32ToJavaCode(keyCode) {
        switch (keyCode) {
          case 45:
            return 0x9B;
          // ins

          case 46:
            return 127;
          // del

          case 189:
            return 45;
          // -

          case 187:
            return 61;
          // =

          case 219:
            return 91;
          // [

          case 221:
            return 93;
          // ]

          case 13:
            return 10;
          // enter

          case 186:
            return 59;
          // ;

          case 220:
            return 92;
          // \

          case 226:
            return 92;
          // \

          case 188:
            return 44;
          // ,

          case 190:
            return 46;
          // .

          case 191:
            return 47;
          // /

          case 91:
            return 524;
          // win

          case 93:
            return 525;
          // menu

          case 223:
            return 517;
          // german sharp s?
        }

        return keyCode;
      }
    }, {
      key: "numMixin",
      value: function numMixin(code) {
        var numpadKeys = KeyboardLayout.numpadKeysConst;

        for (var i = 0; i < numpadKeys.length; i++) {
          if (numpadKeys[i].code == code) return numpadKeys[i];
        }

        return null;
      }
    }, {
      key: "charLayoutConst",
      get: function get() {
        return [{
          code: 192,
          type: "regular",
          content: "",
          left: 10,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 49,
          type: "regular",
          content: "",
          left: 55,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 50,
          type: "regular",
          content: "",
          left: 100,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 51,
          type: "regular",
          content: "",
          left: 145,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 52,
          type: "regular",
          content: "",
          left: 190,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 53,
          type: "regular",
          content: "",
          left: 235,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 54,
          type: "regular",
          content: "",
          left: 280,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 55,
          type: "regular",
          content: "",
          left: 325,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 56,
          type: "regular",
          content: "",
          left: 370,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 57,
          type: "regular",
          content: "",
          left: 415,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 48,
          type: "regular",
          content: "",
          left: 460,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 189,
          type: "regular",
          content: "",
          left: 505,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 187,
          type: "regular",
          content: "",
          left: 550,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 81,
          type: "regular",
          content: "",
          left: 95,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 87,
          type: "regular",
          content: "",
          left: 140,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 69,
          type: "regular",
          content: "",
          left: 185,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 82,
          type: "regular",
          content: "",
          left: 230,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 84,
          type: "regular",
          content: "",
          left: 275,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 89,
          type: "regular",
          content: "",
          left: 320,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 85,
          type: "regular",
          content: "",
          left: 365,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 73,
          type: "regular",
          content: "",
          left: 410,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 79,
          type: "regular",
          content: "",
          left: 455,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 80,
          type: "regular",
          content: "",
          left: 500,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 219,
          type: "regular",
          content: "",
          left: 545,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 221,
          type: "regular",
          content: "",
          left: 590,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 65,
          type: "regular",
          content: "",
          left: 105,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 83,
          type: "regular",
          content: "",
          left: 150,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 68,
          type: "regular",
          content: "",
          left: 195,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 70,
          type: "regular",
          content: "",
          left: 240,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 71,
          type: "regular",
          content: "",
          left: 285,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 72,
          type: "regular",
          content: "",
          left: 330,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 74,
          type: "regular",
          content: "",
          left: 375,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 75,
          type: "regular",
          content: "",
          left: 420,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 76,
          type: "regular",
          content: "",
          left: 465,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 186,
          type: "regular",
          content: "",
          left: 510,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 222,
          type: "regular",
          content: "",
          left: 555,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 220,
          type: "regular",
          content: "",
          left: 635,
          top: 115,
          width: 70,
          height: 40
        }, {
          code: 226,
          type: "regular",
          content: "",
          left: 75,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 90,
          type: "regular",
          content: "",
          left: 120,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 88,
          type: "regular",
          content: "",
          left: 165,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 67,
          type: "regular",
          content: "",
          left: 210,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 86,
          type: "regular",
          content: "",
          left: 255,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 66,
          type: "regular",
          content: "",
          left: 300,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 78,
          type: "regular",
          content: "",
          left: 345,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 77,
          type: "regular",
          content: "",
          left: 390,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 188,
          type: "regular",
          content: "",
          left: 435,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 190,
          type: "regular",
          content: "",
          left: 480,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 191,
          type: "regular",
          content: "",
          left: 525,
          top: 205,
          width: 40,
          height: 40
        }];
      }
    }, {
      key: "compactLayoutConst",
      get: function get() {
        return [{
          code: 8,
          type: "special",
          content: "Back",
          left: 595,
          top: 70,
          width: 110,
          height: 40
        }, {
          code: 9,
          type: "special",
          content: "Tab",
          left: 10,
          top: 115,
          width: 80,
          height: 40
        }, {
          code: 13,
          type: "special",
          content: "Enter",
          left: 600.474701534963,
          top: 160,
          width: 105,
          height: 40
        }, {
          code: 20,
          type: "special",
          content: "Caps Lock",
          left: 10,
          top: 160,
          width: 90,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 10,
          top: 205,
          width: 60,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 570,
          top: 205,
          width: 90.5059693007391,
          height: 40
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 540.76179647527,
          top: 250,
          width: 75,
          height: 40
        }, {
          code: 91,
          type: "special",
          content: "Win",
          left: 90,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 18,
          type: "special",
          content: "Alt",
          left: 135,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 32,
          type: "special",
          content: "Space",
          left: 180,
          top: 250,
          width: 264.644684479818,
          height: 40
        }, {
          code: 165,
          type: "special",
          content: "AltGr",
          left: 450,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 93,
          type: "special",
          content: "Menu",
          left: 495,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 46,
          type: "special",
          content: "Delete",
          left: 665,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 37,
          type: "special",
          content: "Left",
          left: 621,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 39,
          type: "special",
          content: "Right",
          left: 665,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 10,
          top: 250,
          width: 75,
          height: 40
        }];
      }
    }, {
      key: "defaultLayoutConst",
      get: function get() {
        return [{
          code: 27,
          type: "special",
          content: "Esc",
          left: 30,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 112,
          type: "special",
          content: "F1",
          left: 143,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 113,
          type: "special",
          content: "F2",
          left: 188,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 114,
          type: "special",
          content: "F3",
          left: 233,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 115,
          type: "special",
          content: "F4",
          left: 278,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 116,
          type: "special",
          content: "F5",
          left: 348,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 117,
          type: "special",
          content: "F6",
          left: 393,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 118,
          type: "special",
          content: "F7",
          left: 438,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 119,
          type: "special",
          content: "F8",
          left: 483,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 120,
          type: "special",
          content: "F9",
          left: 553,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 121,
          type: "special",
          content: "F10",
          left: 598,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 122,
          type: "special",
          content: "F11",
          left: 643,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 123,
          type: "special",
          content: "F12",
          left: 688,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 8,
          type: "special",
          content: "Back",
          left: 595,
          top: 70,
          width: 110,
          height: 40
        }, {
          code: 9,
          type: "special",
          content: "Tab",
          left: 10,
          top: 115,
          width: 80,
          height: 40
        }, {
          code: 13,
          type: "special",
          content: "Enter",
          left: 600.474701534963,
          top: 160,
          width: 105,
          height: 40
        }, {
          code: 20,
          type: "special",
          content: "Caps Lock",
          left: 10,
          top: 160,
          width: 90,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 10,
          top: 205,
          width: 60,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 570,
          top: 205,
          width: 90.5059693007391,
          height: 40
        }, {
          code: 0,
          type: "special",
          content: "Lang",
          left: 711,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 540.76179647527,
          top: 250,
          width: 75,
          height: 40
        }, {
          code: 91,
          type: "special",
          content: "Win",
          left: 90,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 18,
          type: "special",
          content: "Alt",
          left: 135,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 32,
          type: "special",
          content: "Space",
          left: 180,
          top: 250,
          width: 264.644684479818,
          height: 40
        }, {
          code: 165,
          type: "special",
          content: "AltGr",
          left: 450,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 93,
          type: "special",
          content: "Menu",
          left: 495,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 46,
          type: "special",
          content: "Delete",
          left: 711,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 37,
          type: "special",
          content: "Left",
          left: 621,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 39,
          type: "special",
          content: "Right",
          left: 711,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 38,
          type: "special",
          content: "Up",
          left: 666,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 40,
          type: "special",
          content: "Down",
          left: 666,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 10,
          top: 250,
          width: 75,
          height: 40
        }, {
          code: 33,
          type: "special",
          content: "Page Up",
          left: 711,
          top: 70.3080159181353,
          width: 40,
          height: 40
        }, {
          code: 34,
          type: "special",
          content: "Page Down",
          left: 711,
          top: 115,
          width: 40,
          height: 40
        }];
      }
    }, {
      key: "extendedLayoutConst",
      get: function get() {
        return [{
          code: 27,
          type: "special",
          content: "Esc",
          left: 30,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 112,
          type: "special",
          content: "F1",
          left: 120,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 113,
          type: "special",
          content: "F2",
          left: 165,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 114,
          type: "special",
          content: "F3",
          left: 210,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 115,
          type: "special",
          content: "F4",
          left: 255,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 116,
          type: "special",
          content: "F5",
          left: 325,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 117,
          type: "special",
          content: "F6",
          left: 370,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 118,
          type: "special",
          content: "F7",
          left: 415,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 119,
          type: "special",
          content: "F8",
          left: 460,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 120,
          type: "special",
          content: "F9",
          left: 530,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 121,
          type: "special",
          content: "F10",
          left: 575,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 122,
          type: "special",
          content: "F11",
          left: 620,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 123,
          type: "special",
          content: "F12",
          left: 665,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 145,
          type: "special",
          content: "Scroll Lock",
          left: 720,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 19,
          type: "special",
          content: "Pause Break",
          left: 765,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 44,
          type: "special",
          content: "Prt Scr",
          left: 810,
          top: 10,
          width: 40,
          height: 40
        }, {
          code: 8,
          type: "special",
          content: "Back",
          left: 595,
          top: 70,
          width: 110,
          height: 40
        }, {
          code: 45,
          type: "special",
          content: "Insert",
          left: 720,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 36,
          type: "special",
          content: "Home",
          left: 765,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 33,
          type: "special",
          content: "Page Up",
          left: 810,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 144,
          type: "special",
          content: "Num Lock",
          left: 865,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 111,
          type: "numpad",
          content: "/",
          left: 910,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 106,
          type: "numpad",
          content: "*",
          left: 955,
          top: 70,
          width: 40,
          height: 40
        }, {
          code: 109,
          type: "numpad",
          content: "-",
          left: 1000,
          top: 70,
          width: 50,
          height: 40
        }, {
          code: 9,
          type: "special",
          content: "Tab",
          left: 10,
          top: 115,
          width: 80,
          height: 40
        }, {
          code: 13,
          type: "special",
          content: "Enter",
          left: 600,
          top: 160,
          width: 105,
          height: 40
        }, {
          code: 46,
          type: "special",
          content: "Delete",
          left: 720,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 35,
          type: "special",
          content: "End",
          left: 765,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 34,
          type: "special",
          content: "Page Down",
          left: 810,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 36,
          type: "numpad",
          num: "7",
          content: "Home",
          left: 865,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 38,
          type: "numpad",
          num: "8",
          content: "Up",
          left: 910,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 33,
          type: "numpad",
          num: "9",
          content: "Pg Up",
          left: 955,
          top: 115,
          width: 40,
          height: 40
        }, {
          code: 107,
          type: "numpad",
          content: "+",
          left: 1000,
          top: 115,
          width: 50,
          height: 85
        }, {
          code: 20,
          type: "special",
          content: "Caps Lock",
          left: 10,
          top: 160,
          width: 90,
          height: 40
        }, {
          code: 37,
          type: "numpad",
          num: "4",
          content: "Left",
          left: 865,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 101,
          type: "numpad",
          num: "5",
          content: "",
          left: 910,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 39,
          type: "numpad",
          num: "6",
          content: "Right",
          left: 955,
          top: 160,
          width: 40,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 10,
          top: 205,
          width: 60,
          height: 40
        }, {
          code: 16,
          type: "special",
          content: "Shift",
          left: 570,
          top: 205,
          width: 90,
          height: 40
        }, {
          code: 0,
          type: "special",
          content: "Lang",
          left: 665,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 35,
          type: "numpad",
          num: "1",
          content: "End",
          left: 865,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 40,
          type: "numpad",
          num: "2",
          content: "Down",
          left: 910,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 34,
          type: "numpad",
          num: "3",
          content: "Pg Dn",
          left: 955,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 13,
          type: "special",
          content: "Enter",
          left: 1000,
          top: 205,
          width: 50,
          height: 85
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 10,
          top: 250,
          width: 75,
          height: 40
        }, {
          code: 91,
          type: "special",
          content: "Win",
          left: 90,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 18,
          type: "special",
          content: "Alt",
          left: 135,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 32,
          type: "special",
          content: "Space",
          left: 180,
          top: 250,
          width: 355,
          height: 40
        }, {
          code: 165,
          type: "special",
          content: "AltGr",
          left: 540,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 93,
          type: "special",
          content: "Menu",
          left: 585,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 17,
          type: "special",
          content: "Ctrl",
          left: 630,
          top: 250,
          width: 75,
          height: 40
        }, {
          code: 37,
          type: "special",
          content: "Left",
          left: 720,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 40,
          type: "special",
          content: "Down",
          left: 765,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 38,
          type: "special",
          content: "Up",
          left: 765,
          top: 205,
          width: 40,
          height: 40
        }, {
          code: 39,
          type: "special",
          content: "Right",
          left: 810,
          top: 250,
          width: 40,
          height: 40
        }, {
          code: 45,
          type: "numpad",
          num: "0",
          content: "Insert",
          left: 865,
          top: 250,
          width: 85,
          height: 40
        }, {
          code: 46,
          type: "numpad",
          num: ".",
          content: "Del",
          left: 955,
          top: 250,
          width: 40,
          height: 40
        }];
      }
    }, {
      key: "numpadKeysConst",
      get: function get() {
        return [{
          code: 111,
          content: "/"
        }, {
          code: 106,
          content: "*"
        }, {
          code: 109,
          content: "-"
        }, {
          code: 36,
          num: "7"
        }, {
          code: 38,
          num: "8"
        }, {
          code: 33,
          num: "9"
        }, {
          code: 107,
          content: "+"
        }, {
          code: 37,
          num: "4"
        }, {
          code: 101,
          num: "5"
        }, {
          code: 39,
          num: "6"
        }, {
          code: 35,
          num: "1"
        }, {
          code: 40,
          num: "2"
        }, {
          code: 34,
          num: "3"
        }, {
          code: 45,
          num: "0"
        }, {
          code: 46,
          num: "."
        }];
      }
    }]);

    return KeyboardLayout;
  }();

  for (var field in Keys) {
    Keys[field] = KeyboardLayout.win32ToJavaCode(Keys[field]);
  }

  function convert(layout) {
    var converted = [];

    for (var i = 0; i < layout.length; i++) {
      converted[i] = KeyboardLayout.win32ToJavaCode(layout[i]);
    }

    return converted;
  }

  KeyboardLayout.defLayout = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts = [];
  KeyboardLayout.layouts[-257030098] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-257031122] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-257293310] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 190, 188, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 223, 81, 191]);
  KeyboardLayout.layouts[-257686481] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-257752062] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-257883097] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-258013138] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-258014162] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-259652598] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 223]);
  KeyboardLayout.layouts[-265411525] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-265412549] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-265477061] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-265478085] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-265485301] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-265938935] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[-265943919] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[-266009557] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 191, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 187, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-266334199] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[-266335220] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[-266467316] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 189, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 187]);
  KeyboardLayout.layouts[-266861560] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-266927096] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 187, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-266992632] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 187, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-267123681] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 189, 70, 71, 186, 73, 79, 68, 82, 78, 72, 80, 81, 87, 88, 85, 219, 69, 65, 221, 84, 75, 77, 76, 89, 222, 226, 74, 220, 86, 67, 191, 90, 83, 66, 190, 188]);
  KeyboardLayout.layouts[-267254777] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-267320312] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-267975659] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 191, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-268041202] = convert([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 192, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[-268237808] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[-268365814] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[134677527] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134678535] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134680588] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134681607] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134808658] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[134809609] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[134874219] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134874234] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134874246] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134875146] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134877194] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134878218] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134879242] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134880266] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134881290] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134882314] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134884362] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134885386] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134886410] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134887434] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134888458] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134889482] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134890506] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134891530] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134892554] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134893578] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[134894602] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[135006220] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 189, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 187]);
  KeyboardLayout.layouts[135464979] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 189, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 187]);
  KeyboardLayout.layouts[135661590] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 187, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[135923738] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[135927834] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[135930906] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[138086429] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[138089531] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[138091579] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[140314717] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[202116108] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[269028364] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[269029385] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[269223943] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[269223952] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[269225996] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[269227020] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[403245116] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[403249161] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[67240962] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 190, 188, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 223, 81, 191]);
  KeyboardLayout.layouts[67437573] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 191, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67503110] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67503160] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67503215] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67568647] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67568686] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67569710] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67570695] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67571719] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67572743] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67699832] = convert([161, 192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[67765251] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67765258] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67765293] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67765334] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67767306] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67830795] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[67896332] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896424] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896426] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896432] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896446] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896450] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896451] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896452] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67896456] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67897439] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67900417] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67900428] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67901441] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67901452] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[67902465] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);
  KeyboardLayout.layouts[68027406] = convert([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 192, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68092943] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68158480] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68159504] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68355091] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 191, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 187, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68420628] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68421652] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68682776] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[68813850] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68816922] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68817946] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68879387] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 223, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[68944924] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[69011485] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[69141535] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 223, 189, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 188, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 191, 220, 190]);
  KeyboardLayout.layouts[69469220] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 191, 187, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 219, 221, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[69534757] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 192, 219, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 191, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 221]);
  KeyboardLayout.layouts[69600294] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 70, 81, 71, 74, 82, 77, 86, 78, 90, 87, 88, 89, 72, 220, 186, 85, 83, 73, 76, 68, 65, 84, 69, 67, 222, 226, 219, 66, 221, 75, 80, 79, 223, 188, 190, 191]);
  KeyboardLayout.layouts[69927979] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 191, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 65, 83, 68, 70, 71, 72, 74, 75, 76, 187, 192, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[69994540] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[70124590] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 187, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[70779960] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[70979643] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[70981691] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[71238719] = convert([192, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[72483922] = convert([223, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 189, 187, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 219, 221, 222, 65, 83, 68, 70, 71, 72, 74, 75, 76, 186, 192, 220, 90, 88, 67, 86, 66, 78, 77, 188, 190, 191]);
  KeyboardLayout.layouts[74318958] = convert([191, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 221, 81, 87, 69, 82, 84, 90, 85, 73, 79, 80, 186, 192, 223, 65, 83, 68, 70, 71, 72, 74, 75, 76, 222, 220, 226, 89, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[74384495] = convert([220, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 187, 219, 81, 87, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 191, 65, 83, 68, 70, 71, 72, 74, 75, 76, 192, 222, 226, 90, 88, 67, 86, 66, 78, 77, 188, 190, 189]);
  KeyboardLayout.layouts[76022920] = convert([222, 49, 50, 51, 52, 53, 54, 55, 56, 57, 48, 219, 187, 65, 90, 69, 82, 84, 89, 85, 73, 79, 80, 221, 186, 220, 81, 83, 68, 70, 71, 72, 74, 75, 76, 77, 192, 226, 87, 88, 67, 86, 66, 78, 188, 190, 191, 223]);

  /**
  * @class Represents a key in the keyboard.
  */

  var Key = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Key class.
    * @constructor
    * @param {Object} config An object literal whose fields are assigned to respective Key properties.
    */
    function Key(config) {
      _classCallCheck(this, Key);

      for (var field in config) {
        this[field] = config[field];
      }

      this.code = KeyboardLayout.win32ToJavaCode(this.code);
      if (this.type != "regular") switch (this.code) {
        case Keys.Enter:
          this.action = Key.onEnter;
          break;

        case Keys.Left:
          this.action = Key.onLeft;
          break;

        case Keys.Right:
          this.action = Key.onRight;
          break;

        case Keys.Up:
          this.action = Key.onUp;
          break;

        case Keys.Down:
          this.action = Key.onDown;
          break;

        case Keys.PageUp:
          this.action = Key.onPageUp;
          break;

        case Keys.PageDown:
          this.action = Key.onPageDown;
          break;

        case Keys.Home:
          this.action = Key.onHome;
          break;

        case Keys.End:
          this.action = Key.onEnd;
          break;

        case Keys.Space:
          this.character = " ";
          break;

        case Keys.Insert:
          this.action = Key.onInsert;
          break;

        case Keys.Shift:
          this.action = Key.onShift;
          break;

        case Keys.Control:
          this.action = Key.onCtrl;
          break;

        case Keys.Alt:
          this.action = Key.onAlt;
          break;

        case Keys.AltGr:
          this.action = Key.onAltGr;
          break;

        case Keys.CapsLock:
          this.action = Key.onCapsLock;
          break;

        case Keys.NumLock:
          this.action = Key.onNumLock;
          break;

        case Keys.Back:
          this.action = Key.onBack;
          break;

        case Keys.Delete:
          this.action = Key.onDelete;
          break;

        case Keys.Tab:
          this.action = Key.onTab;
          break;

        default:
          if (this.type != "numpad") this.action = function () {};
          break;
      }
    }

    _createClass(Key, [{
      key: "draw",
      value: function draw() {
        var button = document.createElement("input");
        button.type = "button";
        button.style.position = "absolute";
        button.style.left = this.left + "px";
        button.style.top = this.top + "px";
        button.style.width = this.width + "px";
        button.style.height = this.height + "px";
        button.classList.add("KeyboardKey");
        button.classList.add("mfk-key");
        button.tabIndex = 10000;
        button._mf_key = this;
        this.button = button;

        if (this.image) {
          button.style.backgroundImage = "url(".concat(this.image, ")");
          button.style.backgroundRepeat = "no-repeat";
          button.style.backgroundSize = "contain";
          button.style.backgroundPosition = "50% 50%";
          return button;
        }

        button.value = this.label;

        if (this.content && this.content.length > 6) {
          button.style.textAlign = "center";
          button.style.padding = "0px";
          button.style.fontSize = "7pt";
          button.style.whiteSpace = "normal";
        } else if (this.content && this.content.length > 1) {
          button.style.textAlign = "center";
          button.style.padding = "0px";
          button.style.fontSize = "8pt";
          button.style.whiteSpace = "normal";
        }

        return button;
      }
      /**
      * Sends this key as input to focused element.
      */

    }, {
      key: "send",
      value: function send() {
        if (this.type == "numpad") {
          if (KeyboardState.NumLock) {
            Key.insertChar(this.character);
          } else {
            if (typeof this.action === "function") return this.action.call();else if (this.character) Key.insertChar(this.character);
          }
        } else {
          if (typeof this.action === "function") return this.action.call();else if (typeof this.character !== "undefined") Key.insertChar(this.character);else if (typeof this.content !== "undefined") Key.insertChar(this.content);
        }
      }
    }, {
      key: "updateKey",
      value: function updateKey() {
        if (this.type == "regular") {
          var labels = Key.localeLabels[this.code];

          if (labels) {
            this.label = labels.lowerCase;
            if (KeyboardState.CapsLock) this.label = labels.capsCase;
            if (KeyboardState.Shift) this.label = labels.shiftCase;
            if (KeyboardState.AltGr) this.label = labels.altCase;
            this.character = this.label;
          } else if (this.content != "") {
            this.label = this.content;
            this.character = this.label;
          } else {
            var character = String.fromCharCode(this.code);
            this.label = character;
            this.character = this.label;
          }
        } else if (this.type == "numpad") {
          var labels = Key.localeLabels[this.code];

          if (KeyboardState.NumLock) {
            if (typeof this.num !== "undefined") this.label = this.num;else this.label = this.content;
            this.character = this.label;
          } else {
            this.label = this.content || "";
            this.character = this.label;
          }
        } else {
          if (this.content) this.label = this.content;
        }

        if (this.button) {
          this.button.value = this.label;
          if (this.code == Keys.CapsLock) this.button.style.background = KeyboardState.CapsLock ? "LightBlue" : "";
          if (this.code == Keys.NumLock) this.button.style.background = KeyboardState.NumLock ? "LightBlue" : "";
          if (this.code == Keys.Shift) this.button.style.background = KeyboardState.Shift ? "LightBlue" : "";
          if (this.code == Keys.Control) this.button.style.background = KeyboardState.Ctrl ? "LightBlue" : "";
          if (this.code == Keys.Alt) this.button.style.background = KeyboardState.Alt ? "LightBlue" : "";
          if (this.code == Keys.AltGr) this.button.style.background = KeyboardState.AltGr ? "LightBlue" : "";
          if (this.code == Keys.Insert) this.button.style.background = KeyboardState.Insert ? "LightBlue" : "";
        }
      }
    }], [{
      key: "findQuillEditor",
      value: function findQuillEditor(element) {
        if (typeof Quill !== 'undefined') {
          var quill = Quill.find(element);
          return quill instanceof Quill ? quill : undefined;
        }

        return undefined;
      }
    }, {
      key: "targetEditable",
      value: function targetEditable() {
        var target = document.activeElement;
        if (target.nodeName == "DIV" && Key.findQuillEditor(target.parentElement)) return true;
        if (target.nodeName == "TEXTAREA") return true;
        if (target.nodeName == "INPUT" && target.type.toUpperCase() == "TEXT") return true;
        if (target.nodeName == "INPUT" && target.type.toUpperCase() == "PASSWORD") return true;
        return false;
      }
    }, {
      key: "insertChar",
      value: function insertChar(character) {
        if (!Key.targetEditable()) return;
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();

          if (range) {
            if (KeyboardState.Insert && range.length == 0 && range.index < quill.getLength()) Key.onDelete();
            quill.deleteText(range.index, range.length);
            if (character.length > 0) quill.insertText(range.index, character);
          }

          return;
        }

        if (typeof target.selectionStart === "undefined") return;
        var selStart = target.selectionStart;
        var selEnd = target.selectionEnd;
        if (KeyboardState.Insert && selStart == selEnd && selStart < target.value.length) Key.onDelete();
        var value = target.value;
        var before = value.substr(0, selStart);
        var after = value.substr(selEnd);
        target.value = before + character + after;
        target.selectionStart = selEnd + character.length;
        target.selectionEnd = selEnd + character.length;
      }
    }, {
      key: "onChar",
      value: function onChar() {
        Key.insertChar("c");
      }
    }, {
      key: "onBack",
      value: function onBack() {
        if (!Key.targetEditable()) return;
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();

          if (range) {
            if (range.length == 0 && range.index < quill.getLength()) quill.deleteText(range.index - 1, range.length + 1);else Key.insertChar("");
          }

          return;
        }

        var selStart = target.selectionStart;
        var selEnd = target.selectionEnd;

        if (selStart == selEnd && selStart > 0) {
          var value = target.value;
          var before = value.substr(0, selStart - 1);
          var after = value.substr(selStart);
          target.value = before + after;
          target.selectionStart = selStart - 1;
          target.selectionEnd = selStart - 1;
        } else {
          Key.insertChar("");
          target.selectionStart = selStart;
          target.selectionEnd = selStart;
        }
      }
    }, {
      key: "onTab",
      value: function onTab() {
        var target = document.activeElement;
        var tabbables = document.querySelectorAll("input, textarea, button, select, a");
        tabbables = [].slice.call(tabbables);
        tabbables.sort(function (a, b) {
          if (a.tabIndex < b.tabIndex) return -1;
          if (a.tabIndex > b.tabIndex) return 1;
          return 0;
        });
        var curIndex = tabbables.indexOf(target);
        var found = false;

        for (var i = 0; i < tabbables.length; i++) {
          var element = tabbables[i];
          if (element.disabled || element == target) continue;
          if (element._mf_key) continue;

          if (i > curIndex) {
            element.focus();
            found = true;
            break;
          }
        }

        if (!found) tabbables[0].focus();
      }
    }, {
      key: "onDelete",
      value: function onDelete() {
        if (!Key.targetEditable()) return;
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();

          if (range) {
            if (range.length == 0 && range.index < quill.getLength()) quill.deleteText(range.index, range.length + 1);else Key.insertChar("");
          }

          return;
        }

        var selStart = target.selectionStart;
        var selEnd = target.selectionEnd;
        var value = target.value;

        if (selStart == selEnd && selStart < value.length) {
          var before = value.substr(0, selStart);
          var after = value.substr(selStart + 1);
          target.value = before + after;
          target.selectionStart = selStart;
          target.selectionEnd = selStart;
        } else {
          Key.insertChar("");
          target.selectionStart = selStart;
          target.selectionEnd = selStart;
        }
      }
    }, {
      key: "onLeft",
      value: function onLeft() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();
          if (range) quill.setSelection(range.index - 1 < 0 ? 0 : range.index - 1, 0);
          return;
        }

        var selStart = target.selectionStart; // var selEnd = target.selectionEnd;

        target.selectionStart = selStart - 1;
        target.selectionEnd = selStart - 1;
      }
    }, {
      key: "onRight",
      value: function onRight() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();
          if (range) quill.setSelection(range.index + 1, 0);
          return;
        }

        var selStart = target.selectionStart; // var selEnd = target.selectionEnd;

        target.selectionStart = selStart + 1;
        target.selectionEnd = selStart + 1;
      }
    }, {
      key: "caretLineUp",
      value: function caretLineUp(target, layout) {
        var currentStart = target.selectionStart;
        var charLayout = layout[currentStart];
        if (charLayout.line == 0) return;

        for (var i = currentStart; i >= 0; i--) {
          if (layout[i].line == charLayout.line - 1 && layout[i].x <= charLayout.x && layout[i + 1].x >= charLayout.x) {
            target.selectionStart = i;
            target.selectionEnd = i;
            break;
          } else if (layout[i].line == charLayout.line - 2) {
            target.selectionStart = i + 1;
            target.selectionEnd = i + 1;
            break;
          }
        }
      }
    }, {
      key: "quillCaretLineUp",
      value: function quillCaretLineUp(quill) {
        var range = quill.getSelection();

        if (range) {
          var index = range.index;
          var start = quill.getBounds(index).left;
          var lineStart = quill.getBounds(0).left;
          var lineUp = false;

          for (var i = index - 1; i >= 0; i--) {
            var current = quill.getBounds(i).left;

            if (lineUp && current <= start) {
              var last = quill.getBounds(i + 1).left;
              var closest = Math.abs(current - start) < Math.abs(last - start) ? current : last;
              quill.setSelection(closest == current ? i : i + 1, 0);
              return;
            }

            if (current == lineStart) {
              if (lineUp) {
                quill.setSelection(i + 1, 0);
                return;
              } else lineUp = true;
            }
          }

          quill.setSelection(0, 0);
        }
      }
    }, {
      key: "caretLineDown",
      value: function caretLineDown(target, layout) {
        var currentStart = target.selectionStart;
        var charLayout = layout[currentStart];
        if (charLayout.line == layout[layout.length - 1].line) return;

        for (var i = currentStart; i < target.value.length; i++) {
          if (layout[i].line == charLayout.line + 1 && layout[i - 1].x <= charLayout.x && layout[i].x >= charLayout.x) {
            target.selectionStart = i;
            target.selectionEnd = i;
            break;
          } else if (layout[i].line == charLayout.line + 2) {
            target.selectionStart = i - 1;
            target.selectionEnd = i - 1;
            break;
          }
        }
      }
    }, {
      key: "quillCaretLineDown",
      value: function quillCaretLineDown(quill) {
        var range = quill.getSelection();

        if (range) {
          var index = range.index;
          var start = quill.getBounds(index).left;
          var lineStart = quill.getBounds(0).left;
          var lineDown = false;
          var length = quill.getLength();

          for (var i = index + 1; i < length; i++) {
            var current = quill.getBounds(i).left;

            if (lineDown && current >= start) {
              var last = quill.getBounds(i - 1).left;
              var closest = Math.abs(current - start) < Math.abs(last - start) ? current : last;
              quill.setSelection(closest == current ? i : i - 1, 0);
              return;
            }

            if (current == lineStart) {
              if (lineDown) {
                quill.setSelection(i - 1, 0);
                return;
              } else lineDown = true;
            }
          }

          quill.setSelection(length, 0);
        }
      }
    }, {
      key: "caretLineStart",
      value: function caretLineStart(target, layout) {
        var currentStart = target.selectionStart;
        var charLayout = layout[currentStart];

        for (var i = currentStart; i >= 0; i--) {
          if (i == 0) {
            target.selectionStart = 0;
            target.selectionEnd = 0;
            break;
          } else if (layout[i].line == charLayout.line - 1) {
            target.selectionStart = i + 2;
            target.selectionEnd = i + 2;
            break;
          }
        }
      }
    }, {
      key: "caretLineEnd",
      value: function caretLineEnd(target, layout) {
        var currentStart = target.selectionStart;
        var charLayout = layout[currentStart];

        for (var i = 0; i < target.value.length; i++) {
          if (i == target.value.length - 1) {
            target.selectionStart = i;
            target.selectionEnd = i;
            break;
          } else if (layout[i].line == charLayout.line + 1) {
            target.selectionStart = i;
            target.selectionEnd = i;
            break;
          }
        }
      }
    }, {
      key: "quillVisibleLinesCount",
      value: function quillVisibleLinesCount(quill) {
        var visibleLinesCount = 0;
        var containerRect = quill.root.getBoundingClientRect();
        var containerTop = containerRect.top;
        var containerBottom = containerRect.bottom; // var quillLines = quill.root.childNodes;

        for (var line = quill.root.firstChild; line !== null; line = line.nextSibling) {
          var lineRect = line.getBoundingClientRect();
          var lineTop = lineRect.top;
          var lineBottom = lineRect.bottom;
          var isVisible = lineTop >= containerTop && lineBottom <= containerBottom;
          if (isVisible) visibleLinesCount++;
        }

        return visibleLinesCount;
      }
    }, {
      key: "onHome",
      value: function onHome() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();

          if (range) {
            var lineStart = quill.getBounds(0).left;

            for (var i = range.index; i >= 0; i--) {
              var x = quill.getBounds(i).left;

              if (x == lineStart) {
                quill.setSelection(i, 0);
                break;
              }
            }
          }
        } else if (target.nodeName == "SELECT") {
          target.selectedIndex = 0;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);
          Key.caretLineStart(target, layout);
        } else if (target.nodeName == "INPUT" && (target.type.toUpperCase() == "TEXT" || target.type.toUpperCase() == "PASSWORD")) {
          target.selectionStart = 0;
          target.selectionEnd = 0;
        }
      }
    }, {
      key: "onEnd",
      value: function onEnd() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var range = quill.getSelection();

          if (range) {
            var index = range.index;
            var lineStart = quill.getBounds(0).left;
            var x = quill.getBounds(index).left;
            if (x == lineStart) index++;

            for (var i = index; i < quill.getLength(); i++) {
              x = quill.getBounds(i).left;

              if (x == lineStart) {
                quill.setSelection(i - 1, 0);
                return;
              }
            }

            quill.setSelection(i, 0);
          }
        } else if (target.nodeName == "SELECT") {
          target.selectedIndex = target.length - 1;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);
          Key.caretLineEnd(target, layout);
        } else if (target.nodeName == "INPUT" && (target.type.toUpperCase() == "TEXT" || target.type.toUpperCase() == "PASSWORD")) {
          target.selectionStart = target.value.length;
          target.selectionEnd = target.value.length;
        }
      }
    }, {
      key: "onUp",
      value: function onUp() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          Key.quillCaretLineUp(quill);
        } else if (target.nodeName == "SELECT") {
          if (target.selectedIndex > 0) target.selectedIndex = target.selectedIndex - 1;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);
          Key.caretLineUp(target, layout);
        }
      }
    }, {
      key: "onDown",
      value: function onDown() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          Key.quillCaretLineDown(quill);
        } else if (target.nodeName == "SELECT") {
          if (target.selectedIndex < target.length - 1) target.selectedIndex = target.selectedIndex + 1;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);
          Key.caretLineDown(target, layout);
        }
      }
    }, {
      key: "onPageUp",
      value: function onPageUp() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var visibleLinesCount = Key.quillVisibleLinesCount(quill);

          for (var i = 0; i <= visibleLinesCount; i++) {
            Key.quillCaretLineUp(quill);
            if (quill.getSelection().index == 0) break;
          }
        } else if (target.nodeName == "SELECT") {
          target.selectedIndex = 0;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);

          for (var i = 0; i < target.rows; i++) {
            Key.caretLineUp(target, layout);
          }
        }
      }
    }, {
      key: "onPageDown",
      value: function onPageDown() {
        var target = document.activeElement;
        var quill = Key.findQuillEditor(target.parentElement);

        if (quill) {
          var visibleLinesCount = Key.quillVisibleLinesCount(quill);
          var length = quill.getLength() - 1;

          for (var i = 0; i <= visibleLinesCount; i++) {
            Key.quillCaretLineDown(quill);
            if (quill.getSelection().index == length) break;
          }
        } else if (target.nodeName == "SELECT") {
          target.selectedIndex = target.length - 1;
        } else if (target.nodeName == "TEXTAREA") {
          var layout = Key.getTextLayout(target);

          for (var i = 0; i < target.rows; i++) {
            Key.caretLineDown(target, layout);
          }
        }
      }
    }, {
      key: "onEnter",
      value: function onEnter() {
        var target = document.activeElement;

        if (target.nodeName == "TEXTAREA" || Key.findQuillEditor(target.parentElement)) {
          Key.insertChar("\n");
        } else if (target.click) {
          target.click();
        }
      }
    }, {
      key: "getTextLayout",
      value: function getTextLayout(textarea) {
        var style = window.getComputedStyle(textarea);
        var canvas = document.createElement("canvas");
        var context = canvas.getContext("2d");
        context.font = style.fontFamily + " " + style.fontSize;
        var width = textarea.clientWidth;
        var layout = [];
        var lastLineBegin = 0;
        var lineCounter = 0;
        layout.push({
          line: 0,
          index: 0,
          x: 0
        });

        for (var i = 1; i < textarea.value.length; i++) {
          var sub = textarea.value.substr(lastLineBegin, i - lastLineBegin);
          var newLine = textarea.value[i] == "\n";
          var size = context.measureText(sub);

          if (size.width < width && !newLine) {
            layout.push({
              line: lineCounter,
              index: i,
              x: size.width
            });
          } else {
            lineCounter++;
            lastLineBegin = i;
            layout.push({
              line: lineCounter,
              index: i,
              x: 0
            });
          }
        }

        layout.push({
          line: lineCounter,
          index: i,
          x: width
        });
        return layout;
      }
    }, {
      key: "onCapsLock",
      value: function onCapsLock() {
        KeyboardState.CapsLock = !KeyboardState.CapsLock;
        return true;
      }
    }, {
      key: "onInsert",
      value: function onInsert() {
        KeyboardState.Insert = !KeyboardState.Insert;
      }
    }, {
      key: "onShift",
      value: function onShift() {
        KeyboardState.Shift = !KeyboardState.Shift;
        return true;
      }
    }, {
      key: "onCtrl",
      value: function onCtrl() {
        KeyboardState.Ctrl = !KeyboardState.Ctrl;
      }
    }, {
      key: "onAlt",
      value: function onAlt() {
        KeyboardState.Alt = !KeyboardState.Alt;
      }
    }, {
      key: "onAltGr",
      value: function onAltGr() {
        KeyboardState.AltGr = !KeyboardState.AltGr;
      }
    }, {
      key: "onNumLock",
      value: function onNumLock() {
        KeyboardState.NumLock = !KeyboardState.NumLock;
        return true;
      }
    }]);

    return Key;
  }();

  /** 
  * @namespace MindFusion.Keyboard
  */

  /**
   * Copyright (c) 2020-2022, MindFusion LLC - Bulgaria.
   *
   * This source code is provided to you as part of the MindFusion software components
   * package you have purchased. You may use the source code to trace and/or fix
   * problems or customize the library as needed for your application. To get permission
   * to use the source code in any other way, please contact us at support@mindfusion.eu.
   */
  var KeyLabels = function KeyLabels(keyCode, lowerCase, shiftCase, capsCase, altCase) {
    _classCallCheck(this, KeyLabels);

    this.keyCode = keyCode;
    this.lowerCase = lowerCase;
    this.shiftCase = shiftCase;
    if (capsCase === undefined) this.capsCase = lowerCase.toUpperCase();else this.capsCase = capsCase;
    this.altCase = altCase;
  };
  var LocaleLabels = /*#__PURE__*/function () {
    function LocaleLabels() {
      _classCallCheck(this, LocaleLabels);
    }

    _createClass(LocaleLabels, null, [{
      key: "KEYMAP_FILES",
      value: function KEYMAP_FILES() {
        return ["keymap_bg_bg.txt", "keymap_cs_cz.txt", "keymap_da_dk.txt", "keymap_de_de.txt", "keymap_el_gr.txt", "keymap_en_gb.txt", "keymap_en_us.txt", "keymap_es_es.txt", "keymap_fi_fi.txt", "keymap_fr_fr.txt", "keymap_hu_hu.txt", "keymap_it_it.txt", "keymap_nb_no.txt", "keymap_nl_nl.txt", "keymap_pl_pl.txt", "keymap_pt_pt.txt", "keymap_ro_ro.txt", "keymap_sv_se.txt", "keymap_tr_tr.txt", "keymap_uk_ua.txt", "keymap_vi_vn.txt"];
      }
    }, {
      key: "fetchLabels",
      value: function () {
        var _fetchLabels = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee(fileName) {
          var response, keyLabels, lines, text;
          return regeneratorRuntime.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  keyLabels = [];
                  _context.prev = 1;
                  _context.next = 4;
                  return fetch(fileName);

                case 4:
                  response = _context.sent;

                  if (response.ok) {
                    _context.next = 7;
                    break;
                  }

                  return _context.abrupt("return", []);

                case 7:
                  _context.next = 9;
                  return response.text();

                case 9:
                  text = _context.sent;
                  lines = text.split("\n");
                  lines.forEach(function (line) {
                    if (line.indexOf(":") > -1) {
                      var keyCode = +line.split(":")[0];
                      var labels = line.split(":")[1];

                      var kl = _construct(KeyLabels, [keyCode].concat(_toConsumableArray(labels)));

                      keyLabels.push(kl);
                    }
                  });
                  return _context.abrupt("return", keyLabels);

                case 15:
                  _context.prev = 15;
                  _context.t0 = _context["catch"](1);
                  return _context.abrupt("return", []);

                case 18:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, null, [[1, 15]]);
        }));

        function fetchLabels(_x) {
          return _fetchLabels.apply(this, arguments);
        }

        return fetchLabels;
      }()
    }, {
      key: "getKeyLabels",
      value: function () {
        var _getKeyLabels = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee2(locale) {
          var language, country, dir, mapName, fileName, labels, fallbackFile, lang, map, kl;
          return regeneratorRuntime.wrap(function _callee2$(_context2) {
            while (1) {
              switch (_context2.prev = _context2.next) {
                case 0:
                  if (typeof locale == "string") {
                    if (locale.length == 2) {
                      language = locale.toLowerCase();
                      country = locale.toLowerCase();
                    } else {
                      language = locale.split("-")[0].toLowerCase();
                      country = locale.split("-")[1].toLowerCase();
                    }

                    locale = {
                      language: language,
                      country: country
                    };
                  }

                  dir = "keymaps/";
                  mapName = locale.language + "_" + locale.country;
                  fileName = "keymap_" + mapName + ".txt";
                  labels = [];

                  if (!(LocaleLabels.KEYMAP_FILES().indexOf(fileName) > -1)) {
                    _context2.next = 11;
                    break;
                  }

                  _context2.next = 8;
                  return LocaleLabels.fetchLabels(dir + fileName);

                case 8:
                  labels = _context2.sent;
                  _context2.next = 17;
                  break;

                case 11:
                  fallbackFile = LocaleLabels.KEYMAP_FILES().filter(function (f) {
                    return f.startsWith("keymap_" + locale.language.toLowerCase() + "_");
                  })[0];

                  if (!fallbackFile) {
                    _context2.next = 17;
                    break;
                  }

                  console.log("File " + fileName + " not found, loading from " + fallbackFile);
                  _context2.next = 16;
                  return LocaleLabels.fetchLabels(dir + fallbackFile);

                case 16:
                  labels = _context2.sent;

                case 17:
                  if (labels.length) {
                    _context2.next = 22;
                    break;
                  }

                  _context2.next = 20;
                  return LocaleLabels.fetchLabels(dir + "keymap_en_us.txt");

                case 20:
                  labels = _context2.sent;
                  console.log("File " + fileName + " not found, loading default labels");

                case 22:
                  if (labels.length) {
                    _context2.next = 25;
                    break;
                  }

                  lang = locale.language.toLowerCase();
                  return _context2.abrupt("return", LocaleLabels.getBuiltInKeyLabels(lang));

                case 25:
                  map = [];

                  for (kl = 0; kl < labels.length; kl++) {
                    map[labels[kl].keyCode] = labels[kl];
                  }

                  return _context2.abrupt("return", map);

                case 28:
                case "end":
                  return _context2.stop();
              }
            }
          }, _callee2);
        }));

        function getKeyLabels(_x2) {
          return _getKeyLabels.apply(this, arguments);
        }

        return getKeyLabels;
      }()
    }, {
      key: "getBuiltInKeyLabels",
      value: function getBuiltInKeyLabels(locale) {
        var labels = null;
        if (locale == "en") labels = LocaleLabels.enLabels;
        if (locale == "de") labels = LocaleLabels.deLabels;
        if (locale == "fr") labels = LocaleLabels.frLabels;
        if (locale == "es") labels = LocaleLabels.esLabels;
        if (locale == "pt") labels = LocaleLabels.ptLabels;
        if (locale == "ru") labels = LocaleLabels.ruLabels;
        if (locale == "bg") labels = LocaleLabels.bgLabels;
        if (labels == null) labels = LocaleLabels.enLabels;
        var map = [];

        for (var kl = 0; kl < labels.length; kl++) {
          map[labels[kl].keyCode] = labels[kl];
        }

        return map;
      }
    }, {
      key: "enLabels",
      get: function get() {
        return [new KeyLabels(92, "\\", "|"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "@"), new KeyLabels(51, "3", "#"), new KeyLabels(52, "4", "$"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", "^"), new KeyLabels(55, "7", "&"), new KeyLabels(56, "8", "*"), new KeyLabels(57, "9", "("), new KeyLabels(48, "0", ")"), new KeyLabels(91, "[", "{"), new KeyLabels(93, "]", "}"), new KeyLabels(81, "q", "Q"), new KeyLabels(87, "w", "W"), new KeyLabels(69, "e", "E"), new KeyLabels(82, "r", "R"), new KeyLabels(84, "t", "T"), new KeyLabels(89, "y", "Y"), new KeyLabels(85, "u", "U"), new KeyLabels(73, "i", "I"), new KeyLabels(79, "o", "O"), new KeyLabels(80, "p", "P"), new KeyLabels(59, ";", ":"), new KeyLabels(61, "=", "+"), new KeyLabels(47, "/", "?"), new KeyLabels(65, "a", "A"), new KeyLabels(83, "s", "S"), new KeyLabels(68, "d", "D"), new KeyLabels(70, "f", "F"), new KeyLabels(71, "g", "G"), new KeyLabels(72, "h", "H"), new KeyLabels(74, "j", "J"), new KeyLabels(75, "k", "K"), new KeyLabels(76, "l", "L"), new KeyLabels(192, "`", "~"), new KeyLabels(222, "'", "\""), new KeyLabels(92, "\\", "|"), new KeyLabels(90, "z", "Z"), new KeyLabels(88, "x", "X"), new KeyLabels(67, "c", "C"), new KeyLabels(86, "v", "V"), new KeyLabels(66, "b", "B"), new KeyLabels(78, "n", "N"), new KeyLabels(77, "m", "M"), new KeyLabels(44, ",", "<"), new KeyLabels(46, ".", ">"), new KeyLabels(45, "-", "_")];
      }
    }, {
      key: "deLabels",
      get: function get() {
        return [new KeyLabels(92, "^", "°"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "\""), new KeyLabels(51, "3", "§"), new KeyLabels(52, "4", "$"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", "&"), new KeyLabels(55, "7", "/"), new KeyLabels(56, "8", "("), new KeyLabels(57, "9", ")"), new KeyLabels(48, "0", "="), new KeyLabels(91, "ß", "?"), new KeyLabels(93, "´", "`"), new KeyLabels(81, "q", "Q"), new KeyLabels(87, "w", "W"), new KeyLabels(69, "e", "E"), new KeyLabels(82, "r", "R"), new KeyLabels(84, "t", "T"), new KeyLabels(89, "y", "Y"), new KeyLabels(85, "u", "U"), new KeyLabels(73, "i", "I"), new KeyLabels(79, "o", "O"), new KeyLabels(80, "p", "P"), new KeyLabels(59, "ü", "Ü"), new KeyLabels(61, "+", "*"), new KeyLabels(47, "#", "'"), new KeyLabels(65, "a", "A"), new KeyLabels(83, "s", "S"), new KeyLabels(68, "d", "D"), new KeyLabels(70, "f", "F"), new KeyLabels(71, "g", "G"), new KeyLabels(72, "h", "H"), new KeyLabels(74, "j", "J"), new KeyLabels(75, "k", "K"), new KeyLabels(76, "l", "L"), new KeyLabels(192, "ö", "Ö"), new KeyLabels(222, "ä", "Ä"), new KeyLabels(92, "^", "°"), new KeyLabels(90, "z", "Z"), new KeyLabels(88, "x", "X"), new KeyLabels(67, "c", "C"), new KeyLabels(86, "v", "V"), new KeyLabels(66, "b", "B"), new KeyLabels(78, "n", "N"), new KeyLabels(77, "m", "M"), new KeyLabels(44, ",", ";"), new KeyLabels(46, ".", ":"), new KeyLabels(45, "-", "_")];
      }
    }, {
      key: "frLabels",
      get: function get() {
        return [new KeyLabels(92, "*", "µ"), new KeyLabels(49, "&", "1"), new KeyLabels(50, "é", "2"), new KeyLabels(51, "\"", "3"), new KeyLabels(52, "'", "4"), new KeyLabels(53, "(", "5"), new KeyLabels(54, "-", "6"), new KeyLabels(55, "è", "7"), new KeyLabels(56, "_", "8"), new KeyLabels(57, "ç", "9"), new KeyLabels(48, "à", "0"), new KeyLabels(91, ")", "°"), new KeyLabels(93, "^", "¨"), new KeyLabels(81, "q", "Q"), new KeyLabels(87, "w", "W"), new KeyLabels(69, "e", "E"), new KeyLabels(82, "r", "R"), new KeyLabels(84, "t", "T"), new KeyLabels(89, "y", "Y"), new KeyLabels(85, "u", "U"), new KeyLabels(73, "i", "I"), new KeyLabels(79, "o", "O"), new KeyLabels(80, "p", "P"), new KeyLabels(59, "$", "£"), new KeyLabels(61, "=", "+"), new KeyLabels(47, ":", "/"), new KeyLabels(65, "a", "A"), new KeyLabels(83, "s", "S"), new KeyLabels(68, "d", "D"), new KeyLabels(70, "f", "F"), new KeyLabels(71, "g", "G"), new KeyLabels(72, "h", "H"), new KeyLabels(74, "j", "J"), new KeyLabels(75, "k", "K"), new KeyLabels(76, "l", "L"), new KeyLabels(192, "ù", "%"), new KeyLabels(222, "²", ""), new KeyLabels(92, "*", "µ"), new KeyLabels(90, "z", "Z"), new KeyLabels(88, "x", "X"), new KeyLabels(67, "c", "C"), new KeyLabels(86, "v", "V"), new KeyLabels(66, "b", "B"), new KeyLabels(78, "n", "N"), new KeyLabels(77, "m", "M"), new KeyLabels(44, ",", "?"), new KeyLabels(46, ";", "."), new KeyLabels(45, ")", "°"), new KeyLabels(517, "!", "§")];
      }
    }, {
      key: "esLabels",
      get: function get() {
        return [new KeyLabels(92, "º", "ª"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "\""), new KeyLabels(51, "3", "·"), new KeyLabels(52, "4", "$"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", "&"), new KeyLabels(55, "7", "/"), new KeyLabels(56, "8", "("), new KeyLabels(57, "9", ")"), new KeyLabels(48, "0", "="), new KeyLabels(91, "'", "?"), new KeyLabels(93, "¡", "¿"), new KeyLabels(81, "q", "Q"), new KeyLabels(87, "w", "W"), new KeyLabels(69, "e", "E"), new KeyLabels(82, "r", "R"), new KeyLabels(84, "t", "T"), new KeyLabels(89, "y", "Y"), new KeyLabels(85, "u", "U"), new KeyLabels(73, "i", "I"), new KeyLabels(79, "o", "O"), new KeyLabels(80, "p", "P"), new KeyLabels(59, "`", "^"), new KeyLabels(61, "+", "*"), new KeyLabels(47, "ç", "Ç"), new KeyLabels(65, "a", "A"), new KeyLabels(83, "s", "S"), new KeyLabels(68, "d", "D"), new KeyLabels(70, "f", "F"), new KeyLabels(71, "g", "G"), new KeyLabels(72, "h", "H"), new KeyLabels(74, "j", "J"), new KeyLabels(75, "k", "K"), new KeyLabels(76, "l", "L"), new KeyLabels(192, "ñ", "Ñ"), new KeyLabels(222, "´", "¨"), new KeyLabels(92, "º", "ª"), new KeyLabels(90, "z", "Z"), new KeyLabels(88, "x", "X"), new KeyLabels(67, "c", "C"), new KeyLabels(86, "v", "V"), new KeyLabels(66, "b", "B"), new KeyLabels(78, "n", "N"), new KeyLabels(77, "m", "M"), new KeyLabels(44, ",", ";"), new KeyLabels(46, ".", ":"), new KeyLabels(45, "-", "_")];
      }
    }, {
      key: "ptLabels",
      get: function get() {
        return [new KeyLabels(92, "\\", "|"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "\""), new KeyLabels(51, "3", "#"), new KeyLabels(52, "4", "$"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", "&"), new KeyLabels(55, "7", "/"), new KeyLabels(56, "8", "("), new KeyLabels(57, "9", ")"), new KeyLabels(48, "0", "="), new KeyLabels(91, "'", "?"), new KeyLabels(93, "«", "»"), new KeyLabels(81, "q", "Q"), new KeyLabels(87, "w", "W"), new KeyLabels(69, "e", "E"), new KeyLabels(82, "r", "R"), new KeyLabels(84, "t", "T"), new KeyLabels(89, "y", "Y"), new KeyLabels(85, "u", "U"), new KeyLabels(73, "i", "I"), new KeyLabels(79, "o", "O"), new KeyLabels(80, "p", "P"), new KeyLabels(59, "´", "`"), new KeyLabels(61, "+", "*"), new KeyLabels(47, "~", "^"), new KeyLabels(65, "a", "A"), new KeyLabels(83, "s", "S"), new KeyLabels(68, "d", "D"), new KeyLabels(70, "f", "F"), new KeyLabels(71, "g", "G"), new KeyLabels(72, "h", "H"), new KeyLabels(74, "j", "J"), new KeyLabels(75, "k", "K"), new KeyLabels(76, "l", "L"), new KeyLabels(192, "ç", "Ç"), new KeyLabels(222, "º", "ª"), new KeyLabels(92, "\\", "|"), new KeyLabels(90, "z", "Z"), new KeyLabels(88, "x", "X"), new KeyLabels(67, "c", "C"), new KeyLabels(86, "v", "V"), new KeyLabels(66, "b", "B"), new KeyLabels(78, "n", "N"), new KeyLabels(77, "m", "M"), new KeyLabels(44, ",", ";"), new KeyLabels(46, ".", ":"), new KeyLabels(45, "-", "_")];
      }
    }, {
      key: "ruLabels",
      get: function get() {
        return [new KeyLabels(92, "\\", "/"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "\""), new KeyLabels(51, "3", "№"), new KeyLabels(52, "4", ";"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", ":"), new KeyLabels(55, "7", "?"), new KeyLabels(56, "8", "*"), new KeyLabels(57, "9", "("), new KeyLabels(48, "0", ")"), new KeyLabels(91, "х", "Х"), new KeyLabels(93, "ъ", "Ъ"), new KeyLabels(81, "й", "Й"), new KeyLabels(87, "ц", "Ц"), new KeyLabels(69, "у", "У"), new KeyLabels(82, "к", "К"), new KeyLabels(84, "е", "Е"), new KeyLabels(89, "н", "Н"), new KeyLabels(85, "г", "Г"), new KeyLabels(73, "ш", "Ш"), new KeyLabels(79, "щ", "Щ"), new KeyLabels(80, "з", "З"), new KeyLabels(59, "ж", "Ж"), new KeyLabels(61, "=", "+"), new KeyLabels(47, ".", ","), new KeyLabels(65, "ф", "Ф"), new KeyLabels(83, "ы", "Ы"), new KeyLabels(68, "в", "В"), new KeyLabels(70, "а", "А"), new KeyLabels(71, "п", "П"), new KeyLabels(72, "р", "Р"), new KeyLabels(74, "о", "О"), new KeyLabels(75, "л", "Л"), new KeyLabels(76, "д", "Д"), new KeyLabels(192, "ё", "Ё"), new KeyLabels(222, "э", "Э"), new KeyLabels(92, "\\", "/"), new KeyLabels(90, "я", "Я"), new KeyLabels(88, "ч", "Ч"), new KeyLabels(67, "с", "С"), new KeyLabels(86, "м", "М"), new KeyLabels(66, "и", "И"), new KeyLabels(78, "т", "Т"), new KeyLabels(77, "ь", "Ь"), new KeyLabels(44, "б", "Б"), new KeyLabels(46, "ю", "Ю"), new KeyLabels(45, "-", "_")];
      }
    }, {
      key: "bgLabels",
      get: function get() {
        return [new KeyLabels(92, "ю", "Ю"), new KeyLabels(49, "1", "!"), new KeyLabels(50, "2", "@"), new KeyLabels(51, "3", "№"), new KeyLabels(52, "4", "$"), new KeyLabels(53, "5", "%"), new KeyLabels(54, "6", "€"), new KeyLabels(55, "7", "§"), new KeyLabels(56, "8", "*"), new KeyLabels(57, "9", "("), new KeyLabels(48, "0", ")"), new KeyLabels(91, "ш", "Ш"), new KeyLabels(93, "щ", "Щ"), new KeyLabels(81, "я", "Я"), new KeyLabels(87, "в", "В"), new KeyLabels(69, "е", "Е"), new KeyLabels(82, "р", "Р"), new KeyLabels(84, "т", "Т"), new KeyLabels(89, "ъ", "Ъ"), new KeyLabels(85, "у", "У"), new KeyLabels(73, "и", "И"), new KeyLabels(79, "о", "О"), new KeyLabels(80, "п", "П"), new KeyLabels(59, ";", ":"), new KeyLabels(61, "=", "+"), new KeyLabels(47, "/", "?"), new KeyLabels(65, "а", "А"), new KeyLabels(83, "с", "С"), new KeyLabels(68, "д", "Д"), new KeyLabels(70, "ф", "Ф"), new KeyLabels(71, "г", "Г"), new KeyLabels(72, "х", "Х"), new KeyLabels(74, "й", "Й"), new KeyLabels(75, "к", "К"), new KeyLabels(76, "л", "Л"), new KeyLabels(192, "ч", "Ч"), new KeyLabels(222, "'", "\""), new KeyLabels(92, "ю", "Ю"), new KeyLabels(90, "з", "З"), new KeyLabels(88, "ь", "ѝ"), new KeyLabels(67, "ц", "Ц"), new KeyLabels(86, "ж", "Ж"), new KeyLabels(66, "б", "Б"), new KeyLabels(78, "н", "Н"), new KeyLabels(77, "м", "М"), new KeyLabels(44, ",", "<"), new KeyLabels(46, ".", ">"), new KeyLabels(45, "-", "_")];
      }
    }]);

    return LocaleLabels;
  }();

  /**
  * @class A base class for UI controls.
  * @augments Control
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
        return "MindFusion.VirtualKeyboard";
      }
    }, {
      key: "pk",
      get: function get() {
        return "(jspack)";
      }
    }]);

    return UIControl;
  }(common.UIControl);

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

  var css_248z = ".mfk-keyboard\r\n{\r\n  position: relative;\r\n}\r\n.mfk-attribution2\r\n{\r\n  position: absolute;\r\n  bottom:0;\r\n  left:0;\r\n  font-size: smaller;\r\n  background-color: #fff;\r\n  color: red;\r\n  cursor: default;\r\n}\r\n.mfc-overlay-disabled\r\n{\r\n    position: absolute;\r\n    z-index:1;\r\n    top:0;\r\n    left:0;\r\n    width:100%;\r\n    height:100%;\r\n    background-color:rgba(0,0,0,0.1)\r\n}";
  styleInject(css_248z);

  /**
  * @class Implements a reusable Virtual Keyboard component.
  * @augments UIControl
  */

  var VirtualKeyboard = /*#__PURE__*/function (_UIControl) {
    _inherits(VirtualKeyboard, _UIControl);

    var _super = _createSuper(VirtualKeyboard);

    /**
    * Initializes a new instance of the VirtualKeyboard class.
    * @constructor
    * @param {HTMLDivElement} [element] The control's associated Dom element.
    */
    function VirtualKeyboard(element) {
      var _this;

      _classCallCheck(this, VirtualKeyboard);

      _this = _super.call(this, element, null, VirtualKeyboard);
      _this._scaleToFitParent = true;
      _this._currentKey = null;
      _this._autoRepeatTimer = 0;
      _this._autoReleaseModifierKeys = true;
      _this._autoRepeat = true;
      _this._layoutMode = VirtualKeyboard.KeyboardMode.Compact;

      _this.initLocale();

      _this._keyPressed = new controls.EventDispatcher();
      return _this;
    }
    /**
    * Control.detach override.
    */


    _createClass(VirtualKeyboard, [{
      key: "detach",
      value: function detach() {
        window.removeEventListener('resize', this.resizeHandler);

        _get(_getPrototypeOf(VirtualKeyboard.prototype), "detach", this).call(this);
      }
      /**
      * Control.attach override.
      */

    }, {
      key: "attach",
      value: function attach(element) {
        var _this2 = this;

        if (element) this._element = element;
        if (!this.container) return;
        this.container.addEventListener("mousedown", VirtualKeyboard.preventFocus);
        this.layout.keys.forEach(function (key) {
          _this2.attachKey(key);
        });

        this.resizeHandler = function (e) {
          return _this2.onResize(e);
        };

        window.addEventListener('resize', this.resizeHandler);
        this.onResize();

        _get(_getPrototypeOf(VirtualKeyboard.prototype), "attach", this).call(this);
      }
    }, {
      key: "attachKey",
      value: function attachKey(key) {
        var keyBtn = key.draw();
        keyBtn.addEventListener("mousedown", this.onMouseDown.bind(this));
        keyBtn.addEventListener("mouseleave", this.onMouseLeave.bind(this));
        keyBtn.addEventListener("click", this.onClick.bind(this));
        this.container.appendChild(keyBtn);
      }
      /**
      * Control.draw override.
      */

    }, {
      key: "draw",
      value: function draw() {
        if (!this.layout) return;

        var element = _get(_getPrototypeOf(VirtualKeyboard.prototype), "draw", this).call(this);

        var container = this.container = document.createElement("div");
        container.style.width = this.layout.width + "px";
        container.style.height = this.layout.height + "px";
        container._mf_keyboard = this;
        container.classList.add("Keyboard");
        container.classList.add("mfk-keyboard");

        if (this.theme) {
          element.classList.remove(this.theme);
          container.classList.add(this.theme);
        }

        element.appendChild(this.container);
        this.parentWidth = 0;
        this.parentHeight = 0;
      }
    }, {
      key: "addKey",
      value: function addKey(content, left, top, width, height) {
        var key = this.layout.addKey(content, left, top, width, height);
        this.attachKey(key);
        key.updateKey();
        return key;
      }
      /**
      * Sends the specified key as input to focused element.
      * @param {Key} key The virtual key that should be sent.
      */

    }, {
      key: "sendKey",
      value: function sendKey(key) {
        if (key.type == "LayoutRingKey") {
          if (this.layoutRing != null && this.layoutRing.length > 0) {
            this.layoutRingIndex = (this.layoutRingIndex + 1) % this.layoutRing.length;
            this.layout = this.layoutRing[this.layoutRingIndex];
          }

          return;
        }

        var repaint = false;
        if (document.activeElement) repaint = key.send();

        if (this.autoReleaseModifierKeys && key.code != Keys.Shift && key.code != Keys.Alt && key.code != Keys.AltGr && key.code != Keys.Control) {
          KeyboardState.Shift = false;
          KeyboardState.Alt = false;
          KeyboardState.AltGr = false;
          KeyboardState.Ctrl = false;
          repaint = true;
        }

        if (key.code == Keys.Control) key.button.style.background = KeyboardState.Ctrl ? "LightBlue" : "";
        if (key.code == Keys.Alt) key.button.style.background = KeyboardState.Alt ? "LightBlue" : "";
        if (key.code == Keys.AltGr) key.button.style.background = KeyboardState.AltGr ? "LightBlue" : "";
        if (key.code == Keys.Insert) key.button.style.background = KeyboardState.Insert ? "LightBlue" : "";
        if (repaint) this.updateKeys();

        this._keyPressed.raiseEvent(this, key);
      } // setLayout(layout) {
      // 	this.clearDOM();
      // 	this.layout = layout;
      // 	this.updateKeys();
      // }

    }, {
      key: "initLocale",
      value: function initLocale() {
        //await this.updateLabels("en-us");
        //this.render();
        this._inputLocale = "en";
        Key.localeLabels = LocaleLabels.getBuiltInKeyLabels(this._inputLocale);
        this.updateLanguage(this._inputLocale);
      }
    }, {
      key: "updateLabels",
      value: function () {
        var _updateLabels = _asyncToGenerator( /*#__PURE__*/regeneratorRuntime.mark(function _callee(locale) {
          return regeneratorRuntime.wrap(function _callee$(_context) {
            while (1) {
              switch (_context.prev = _context.next) {
                case 0:
                  _context.next = 2;
                  return LocaleLabels.getKeyLabels(locale);

                case 2:
                  Key.localeLabels = _context.sent;
                  this.updateLanguage(locale);

                case 4:
                case "end":
                  return _context.stop();
              }
            }
          }, _callee, this);
        }));

        function updateLabels(_x) {
          return _updateLabels.apply(this, arguments);
        }

        return updateLabels;
      }()
    }, {
      key: "updateLanguage",
      value: function updateLanguage(locale) {
        var kbLayoutId = VirtualKeyboard.layoutId(locale);
        KeyboardLayout.currentId = kbLayoutId;

        switch (this.layoutMode) {
          case VirtualKeyboard.KeyboardMode.Compact:
            this.layout = KeyboardLayout.compactLayout();
            break;

          case VirtualKeyboard.KeyboardMode.Default:
            this.layout = KeyboardLayout.defaultLayout();
            break;

          case VirtualKeyboard.KeyboardMode.Extended:
            this.layout = KeyboardLayout.extendedLayout();
            break;
        } //	this.updateKeys(true);

      }
    }, {
      key: "updateKeys",
      value: function updateKeys(repaint) {
        var _this3 = this;

        this.layout.keys.forEach(function (key) {
          if (key.type == "LayoutRingKey") _this3.updateLayoutRingKeyAppearance(key);else key.updateKey();
        });
        if (this.loaded && repaint) this.render();
      }
      /**
      * Updates the visual appearance of a layout ring key.
      */

    }, {
      key: "updateLayoutRingKeyAppearance",
      value: function updateLayoutRingKeyAppearance(layoutRingKey) {
        if (layoutRingKey == null || this.layoutRing == null || this.layoutRing.length == 0) return;
        var nextIndex = (this.layoutRingIndex + 1) % this.layoutRing.length;
        var nextLayout = this.layoutRing[nextIndex];

        if (nextLayout.image) {
          layoutRingKey.image = nextLayout.image;
          layoutRingKey.content = null;
        } else if (nextLayout.label) {
          layoutRingKey.content = nextLayout.label;
          layoutRingKey.image = null;
        } else {
          layoutRingKey.content = "\u2328";
          layoutRingKey.image = null;
        }

        layoutRingKey.label = layoutRingKey.content;
      }
      /**
      * Selects a layout from the layout ring at the specified index.
      */

    }, {
      key: "selectLayout",
      value: function selectLayout(index) {
        if (this.layoutRing != null && index >= 0 && index < this.layoutRing.length) {
          this.layoutRingIndex = index;
          this.layout = this.layoutRing[this.layoutRingIndex];
        }
      }
      /**
      * Control.resetOverlay override.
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
          this.container.appendChild(overlay);
          this.disabledOverlay = overlay;
        } else {
          this.container.removeChild(this.disabledOverlay);
          delete this.disabledOverlay;
        }
      }
    }, {
      key: "onMouseDown",
      value: function onMouseDown(e) {
        if (!this.enabled) return;
        e.preventDefault();
        this.stopAutoRepeat();
        this.currentKey = e.target._mf_key;
        this.autoRepeatTimer = window.setInterval(this.onAutoRepeatTimer.bind(this), 400);
        e.target.classList.add("KeyboardKeyDown");
        e.target.classList.add("mfk-key-down");

        _get(_getPrototypeOf(VirtualKeyboard.prototype), "onMouseDown", this).call(this, e);
      }
    }, {
      key: "onMouseLeave",
      value: function onMouseLeave(e) {
        this.stopAutoRepeat();
        e.target.classList.remove("KeyboardKeyDown");
        e.target.classList.remove("mfk-key-down");
      }
    }, {
      key: "stopAutoRepeat",
      value: function stopAutoRepeat() {
        if (this.autoRepeatTimer) window.clearInterval(this.autoRepeatTimer);
        this.autoRepeatTimer = 0;
        this.currentKey = null;
      }
    }, {
      key: "onAutoRepeatTimer",
      value: function onAutoRepeatTimer() {
        if (this.currentKey && this.currentKey.type == "regular") this.sendKey(this.currentKey);
      }
    }, {
      key: "onClick",
      value: function onClick(e) {
        if (!this.enabled) return;
        this.onMouseLeave(e);
        this.sendKey(e.target._mf_key);
      }
    }, {
      key: "onResize",
      value: function onResize() {
        var element = this.element;
        if (!element) return;

        if (this.parentWidth != element.clientWidth || this.parentHeight != element.clientHeight) {
          this.parentWidth = element.clientWidth;
          this.parentHeight = element.clientHeight;
          var xRatio = element.clientWidth / this.container.clientWidth;
          var yRatio = element.clientHeight / this.container.clientHeight;

          if (xRatio == 1 && yRatio == 1 || !this.scaleToFitParent) {
            this.container.style.transform = "";
          } else {
            this.container.style.transform = "scale(" + xRatio + ", " + yRatio + ")";
            this.container.style.transformOrigin = "top left";
          }
        }
      }
      /**
      * Gets or sets the current keyboard layout.
      * @type {KeyboardLayout} 
      * @summary An instance of the KeyboardLayout class.
      */

    }, {
      key: "layout",
      get: function get() {
        return this._layout;
      },
      set: function set(value) {
        if (this._layout != value) {
          this._layout = value;
          this.updateKeys(true);
        }
      }
      /**
      * Gets or sets a value indicating whether the keyboard scales to fit inside its parent element.
      * @type {Boolean} 
      * @summary true to scale the keyboard, or false otherwise.
      */

    }, {
      key: "scaleToFitParent",
      get: function get() {
        return this._scaleToFitParent;
      },
      set: function set(value) {
        this._scaleToFitParent = value;
        if (this.loaded) this.onResize();
      }
      /**
      * Gets or sets a value indicating whether pressing a regular key should automatically release 
      * modifier keys such as shift, alt, control etc. (except CapsLock).
      * @type {Boolean} 
      * @summary true to release modifier keys automatically, or false otherwise.
      */

    }, {
      key: "autoReleaseModifierKeys",
      get: function get() {
        return this._autoReleaseModifierKeys;
      },
      set: function set(value) {
        this._autoReleaseModifierKeys = value;
      }
      /**
      * Gets or sets a value indicating whether the component should synthesize keyboard events repeatedly 
      * when a virtual key is pressed down, until the key is released.
      * @type {Boolean} 
      * @summary true to enable automatic repeat, or false otherwise.
      */

    }, {
      key: "autoRepeat",
      get: function get() {
        return this._autoRepeat;
      },
      set: function set(value) {
        this._autoRepeat = value;
      }
      /**
      * Gets or sets the current keyboard layout mode.
      * @type {KeyboardMode} 
      * @summary A member of the KeyboardMode enumeration specifying current layout mode.
      */

    }, {
      key: "layoutMode",
      get: function get() {
        return this._layoutMode;
      },
      set: function set(value) {
        if (this._layoutMode != value) {
          this._layoutMode = value;
          this.updateLanguage(this.inputLocale);
        }
      }
      /**
      * Gets or sets a list of keyboard layouts that can be cycled through.
      * @type {Array}
      * @summary An array of KeyboardLayout objects.
      */

    }, {
      key: "layoutRing",
      get: function get() {
        return this._layoutRing;
      },
      set: function set(value) {
        this._layoutRing = value;
      }
      /**
       * Gets or sets the index of the current layout in the layoutRing.
      * @type {Number}
      * @summary An integer value specifying index of current layout.
       */

    }, {
      key: "layoutRingIndex",
      get: function get() {
        return this._layoutRingIndex;
      },
      set: function set(value) {
        if (this._layoutRingIndex != value) {
          this._layoutRingIndex = value;
        }
      }
      /**
      * Gets or sets the current input language.
      * @type {String} 
      * @summary A string specifying keyboard's locale.
      */

    }, {
      key: "inputLocale",
      get: function get() {
        return this._inputLocale;
      },
      set: function set(value) {
        this._inputLocale = value;
        this.updateLabels(value); // Key.localeLabels = LocaleLabels.getKeyLabels(value);
        // this.updateLanguage(value);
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
          this.container.classList.remove(oldValue);
          if (value) this.container.classList.add(value);
        }

        this.onPropertyChanged('theme', oldValue, value);
        this.themeChanged(oldValue, value);
      }
    }, {
      key: "targetElement",
      get: function get() {
        var el = this.container.querySelector(".mfk-attribution2");
        if (el) el.parentNode.removeChild(el);
        el = document.createElement("div");
        el.classList.add("mfk-attribution2");
        this.container.appendChild(el);
        return el;
      }
      /**
       * Raised when a key is pressed.
       * @event keyPressed
       * @type {EventDispatcher}
       * @property {VirtialKeyboard} sender
       * @property {Key} key
       */

    }, {
      key: "keyPressed",
      get: function get() {
        return this._keyPressed;
      }
      /**
      * Creates and initializes a new VirtualKeyboard on the specified DOM element. 
      * This method is static and can be called without creating an instance of the class.
      * @param {Object} element The DOM element that the keyboard should be attached to.
      * @returns {VirtualKeyboard} A VirtualKeyboard object that represents 
      * the newly created keyboard.
      */

    }, {
      key: "connectedCallback",
      value: function connectedCallback() {
        common.UIControl.isRegistering = false;
        var shadow = this.attachShadow({
          mode: 'open'
        });
        var keyboardsheet = new CSSStyleSheet();
        keyboardsheet.replace(css_248z);
        shadow.adoptedStyleSheets = [keyboardsheet];
        var div = document.createElement('div');
        div.style.cssText = this.style.cssText;
        this.style.cssText = "";
        div.id = this.getAttribute("id");
        shadow.appendChild(div);
        this.removeAttribute("id");
        var view = VirtualKeyboard.create(div);
        view.shadowParent = shadow;
      }
    }], [{
      key: "create",
      value: function create(element) {
        var keyboard = new VirtualKeyboard(element);
        keyboard.render();
        return keyboard;
      }
      /**
      * Identifies keyboard layout modes.
      * @enum
      * @name KeyboardMode
      * @param [Compact] A layout containing only the alpha-numeric block of keys.
      * @param [Default] Laptop-like layout containing alpha-numeric and functional keys.
      * @param [Extended] Desktop-like layout which also adds a num-pad block.
      */

    }, {
      key: "KeyboardMode",
      get: function get() {
        return {
          Compact: 0,
          Default: 1,
          Extended: 2
        };
      }
    }, {
      key: "preventFocus",
      value: function preventFocus(e) {
        e.preventDefault();
      }
    }, {
      key: "layoutId",
      value: function layoutId(locale) {
        if (locale == "en") return 67699721;
        if (locale == "de") return 67568647;
        if (locale == "fr") return 67896332;
        if (locale == "ko") return 68289554;
        if (locale == "es") return 67767306;
        if (locale == "pt") return 135661590;
        if (locale == "ru") return 68748313;
        if (locale == "bg") return -256965630;
        return 67699721;
      }
    }]);

    return VirtualKeyboard;
  }(UIControl);

  /**
  * @namespace MindFusion.Keyboard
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
          if (g.customElements.get('mindfusion-keyboard') == undefined) g.customElements.define('mindfusion-keyboard', VirtualKeyboard);
        }

        common.UIControl.isRegistering = false;
      }
    }]);

    return WebComponents;
  }();

  exports.Key = Key;
  exports.KeyLabels = KeyLabels;
  exports.KeyboardLayout = KeyboardLayout;
  exports.KeyboardState = KeyboardState;
  exports.Keys = Keys;
  exports.LocaleLabels = LocaleLabels;
  exports.VirtualKeyboard = VirtualKeyboard;
  exports.WebComponents = WebComponents;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
