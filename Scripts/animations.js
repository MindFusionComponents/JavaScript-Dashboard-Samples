(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls')) :
  typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Animations = {}), global.MindFusion.Controls));
}(this, (function (exports, controls) { 'use strict';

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
  * @namespace MindFusion.Animations
  */

  /**
  * Specifies the animation function used by an Animation object.
  * @enum {Number}
  */
  var AnimationType = {
    /**
    * Represents an animation that accelerates/deccelerates using a linear function.
    */
    Linear: 0,

    /**
    * Represents an animation that accelerates/deccelerates through exponentiation formula - x^n where n 
    * can be set through the Animation's param property. The default exponent equals 2.
    */
    Power: 1,

    /**
    * Represents an animation that accelerates/deccelerates using an exponential function. 
    * The exponent can be set through the Animation's param property. The default exponent equals 10.
    */
    Exponential: 2,

    /**
    * Represents an animation that accelerates/deccelerates using a circular function.
    */
    Circular: 3,

    /**
    * Represents an effect that simulates a retraction in the motion of the animation. The amplitude 
    * of the retraction can be controlled through the Animation's param property. The default param value is 1.5;
    */
    BackBow: 4,

    /**
    * Represents a bouncing effect animation.
    */
    Bounce: 5,

    /**
    * Represents an oscillating effect animation. The oscillation frequency can be controlled 
    * through the Animation's param property. The default param value is 0.5;
    */
    Elastic: 6,

    /**
    * Specifies a user-set function. When this value is used the actual animation function must be 
    * set through the Animation's custom function callback.
    */
    Custom: 7
  };
  /**
  * Specifies the easing applied to an animation.
  * @enum {Number}
  */

  var EasingType = {
    /**
    * Follows the animation function associated with the Animation.
    */
    EaseIn: 0,

    /**
    * Inverses the animation function associated with the Animation.
    */
    EaseOut: 1,

    /**
    * Uses EaseIn for the first half the the Animation's duration and EaseOut for the second half.
    */
    EaseInOut: 2,

    /**
    * Uses EaseOut for the first half the the Animation's duration and EaseIn for the second half.
    */
    EaseOutIn: 3
  };

  /** 
  * @namespace MindFusion.Animations
  */

  /**
  * @class Defines all events raised in the Animations namespace.
  */
  var Events = /*#__PURE__*/function () {
    function Events() {
      _classCallCheck(this, Events);
    }

    _createClass(Events, null, [{
      key: "animationComplete",
      get:
      /**
      * Raised when an Animation is complete.
         * @type {String}
         * @summary A string containing the event name.
      */
      function get() {
        return "animationComplete";
      }
    }]);

    return Events;
  }();

  /**
  * @class Represents an object that is used to animate diagram items on the canvas.
  */

  var Animation = /*#__PURE__*/function (_Disposable) {
    _inherits(Animation, _Disposable);

    var _super = _createSuper(Animation);

    /**
    * Initializes a new instance of the Animation class.
    * @constructor
    * @param {DiagramItem} item The diagram item to animate.
    * @param {Object} [options] An object used to specify various property values for the animation.
    * @param {Function} [onUpdateCallback] A callback function called on every animation tick.
    * @param {Function} [onCustomFunctionCallback] A callback function called when the animation type is set to Custom.
    */

    /*
    * options param {Number} [duration] The duration of the animation function in milliseconds.
    * options param {Object} [fromValue] The initial value of the property that will be animated.
    * options param {Object} [toValue] The target value of the property that will be animated.
    * options param {AnimationType} [animationType] The type of the animation.
    * options param {Object} [param] An optional parameter to use in the animation function.
    * options param {EasingType} [easingType] The easing type of the animation.
    * options param {Boolean} [repeat] Indicates whether to restart the animation after it completes.
    * options param {Number} [repeatCount] Specifies how many times to repeat the animation.
    * options param {Boolean} [reverse] Indicates whether to swap the from and to values after the animation completes.
    */
    function Animation(item, options, onUpdateCallback, onCustomFunctionCallback) {
      var _this;

      _classCallCheck(this, Animation);

      _this = _super.call(this);
      /**
      * The DiagramItem associated with this animation.
      * @type {DiagramItem}
      */

      _this.item = item;
      _this.duration = 1000;
      _this.fromValue = null;
      _this.toValue = null;
      _this.animationType = AnimationType.Linear;
      _this.param = null;
      _this.easingType = EasingType.EaseIn;
      _this.repeat = false;
      _this.reverse = false;
      _this.loopCounter = 0;
      _this.onUpdateDelegate = onUpdateCallback ? function (animation, animationDelta) {
        return onUpdateCallback(animation, animationDelta);
      } : function (animation, animationDelta) {
        return _this.onUpdate(animation, animationDelta);
      };
      _this.onCustomFunctionDelegate = onCustomFunctionCallback ? function (progress, prm) {
        return onCustomFunctionCallback(progress, prm);
      } : function (progress, prm) {
        return _this.onCustomFunction(progress, prm);
      };

      if (options) {
        if (options.duration != null) _this.duration = options.duration;
        if (options.fromValue != null) _this.fromValue = options.fromValue;
        if (options.toValue != null) _this.toValue = options.toValue;
        if (options.animationType) _this.animationType = options.animationType;
        if (options.param != null) _this.param = options.param;else {
          if (_this.animationType == AnimationType.Power) _this.param = 2;else if (_this.animationType == AnimationType.BackBow) _this.param = 1.5;else if (_this.animationType == AnimationType.Elastic) _this.param = 0.5;else if (_this.animationType == AnimationType.Exponential) _this.param = 10;
        }
        if (options.easingType) _this.easingType = options.easingType;
        if (options.repeat != null) _this.repeat = options.repeat;
        if (options.repeatCount != null) _this.repeatCount = options.repeatCount;
        if (options.reverse != null) _this.reverse = options.reverse;
        if (options.keepLastValue) _this.keepLastValue = options.keepLastValue;
      }

      _this.elapsedTime = 0;
      _this._progress = 0;
      _this.animationId = null;

      if (controls.ControlUtils.propFunctions) {
        controls.ControlUtils.generatePropFunctions(Animation.prototype);
      }

      return _this;
    }

    _createClass(Animation, [{
      key: "dispose",
      value: function dispose() {
        this.stop();
        controls.Disposable.disposeInstance(this);
      }
      /**
      * Starts or resumes the animation.
      */

    }, {
      key: "start",
      value: function start() {
        this.startTimeStamp = new Date().getTime();
        this.animationId = Animation.requestAnimationFrame(this.update.bind(this));
      }
      /**
      * Stops the animation.
      */

    }, {
      key: "stop",
      value: function stop() {
        if (this.animationId != null) {
          this.onComplete();
          Animation.cancelAnimationFrame(this.animationId);
          this.animationId = null;
          this.raiseEvent(Events.animationComplete, controls.EventArgs.Empty);
        }
      }
      /**
      * Indicates whether the animation is currently running.
      * @type {Boolean}
      * @summary true if animation currently in progress, or false otherwise.
      */

    }, {
      key: "isRunning",
      get: function get() {
        return this.animationId != null;
      }
      /**
      * Gets the progress of the current animation iteration.
      * @type {Number}
      * @summary Animation progress in 0-1 range.
      */

    }, {
      key: "progress",
      get: function get() {
        if (this.isRunning) {
          return this._progress;
        }

        return 0;
      }
    }, {
      key: "animationProgress",
      value: function animationProgress(progress) {
        if (progress === 0) return 0;
        if (progress === 1) return 1;

        switch (this.animationType) {
          case AnimationType.Linear:
            {
              return progress;
            }

          case AnimationType.Power:
            {
              return Math.pow(progress, this.param);
            }

          case AnimationType.Exponential:
            {
              return (Math.pow(Math.E, this.param * progress) - 1) / (Math.pow(Math.E, this.param) - 1);
            }

          case AnimationType.Circular:
            {
              return 1 - Math.sin(Math.acos(progress));
            }

          case AnimationType.BackBow:
            {
              return Math.pow(progress, 2) * ((this.param + 1) * progress - this.param);
            }

          case AnimationType.Bounce:
            {
              var a = 0,
                  b = 1;

              while (true) {
                if (progress >= (7 - 4 * a) / 11) return -Math.pow((11 - 6 * a - 11 * progress) / 4, 2) + Math.pow(b, 2);
                a += b;
                b /= 2;
              }
            }

          case AnimationType.Elastic:
            {
              return Math.pow(2, 10 * (progress - 1)) * Math.cos(20 * Math.PI * this.param * progress);
            }

          case AnimationType.Custom:
            {
              return this.onCustomFunctionDelegate(progress, this.param);
            }
        }
      }
    }, {
      key: "onCustomFunction",
      value: function onCustomFunction(progress, prm) {
        return progress;
      }
    }, {
      key: "easeIn",
      value: function easeIn(progress) {
        return this.animationProgress(progress);
      }
    }, {
      key: "easeOut",
      value: function easeOut(progress) {
        return 1 - this.animationProgress(1 - progress);
      }
    }, {
      key: "easeInOut",
      value: function easeInOut(progress) {
        if (progress <= 0.5) {
          return this.easeIn(progress * 2) / 2;
        } else {
          return this.easeOut((progress - 0.5) * 2) / 2 + 0.5;
        }
      }
    }, {
      key: "easeOutIn",
      value: function easeOutIn(progress) {
        if (progress <= 0.5) {
          return this.easeOut(progress * 2) / 2;
        } else {
          return this.easeIn((progress - 0.5) * 2) / 2 + 0.5;
        }
      }
    }, {
      key: "update",
      value: function update() {
        this.animationId = Animation.requestAnimationFrame(this.update.bind(this));
        this.elapsedTime = new Date().getTime();
        this._progress = (this.elapsedTime - this.startTimeStamp) / this.duration;

        if (this.progress >= 1) {
          this._progress = 1;
        }

        switch (this.easingType) {
          case EasingType.EaseIn:
            {
              this.onUpdateDelegate(this, this.easeIn(this.progress));
              break;
            }

          case EasingType.EaseOut:
            {
              this.onUpdateDelegate(this, this.easeOut(this.progress));
              break;
            }

          case EasingType.EaseInOut:
            {
              this.onUpdateDelegate(this, this.easeInOut(this.progress));
              break;
            }

          case EasingType.EaseOutIn:
            {
              this.onUpdateDelegate(this, this.easeOutIn(this.progress));
              break;
            }
        }

        if (this.progress == 1) {
          //TODO: raise completed event
          this.loopCounter++;

          if (this.repeat && (this.repeatCount == null || this.repeatCount > this.loopCounter)) {
            this._progress = 0;
            this.startTimeStamp = new Date().getTime();
          } else this.stop();

          if (this.reverse) {
            var temp = this.toValue;
            this.toValue = this.fromValue;
            this.fromValue = temp;
          }
        }
      }
    }, {
      key: "onUpdate",
      value: function onUpdate(animation, animationDelta) {
        if (animation.item.updateAnimation) {
          animation.item.updateAnimation(animation, animationDelta);
        }
      }
    }, {
      key: "onComplete",
      value: function onComplete() {}
    }, {
      key: "floatValue",
      value: function floatValue(value) {
        if (this.fromValue != null && this.toValue != null) {
          value = this.fromValue + value * (this.toValue - this.fromValue);
        }

        return value;
      }
      /**
      * Gets or sets the duration of the animation function in milliseconds.
      * @type {Number}
      * @summary The duration of the animation. The default value is 1000.
      */

    }, {
      key: "duration",
      get: function get() {
        return this._duration;
      },
      set: function set(value) {
        if (this._duration != value) {
          this._duration = value;
        }
      }
      /**
      * Gets or sets the initial value of the property that will be animated.
      * @type {Object}
      * @summary The initial value.
      */

    }, {
      key: "fromValue",
      get: function get() {
        return this._fromValue;
      },
      set: function set(value) {
        if (this._fromValue != value) {
          this._fromValue = value;
        }
      }
      /**
      * Gets or sets the target value of the property that will be animated.
      * @type {Object}
      * @summary The target value.
      */

    }, {
      key: "toValue",
      get: function get() {
        return this._toValue;
      },
      set: function set(value) {
        if (this._toValue != value) {
          this._toValue = value;
        }
      }
      /**
      * Gets or sets the type of the animation.
      * @type {AnimationType}
      * @summary A member of the AnimationType enumeration.
      */

    }, {
      key: "animationType",
      get: function get() {
        return this._animationType;
      },
      set: function set(value) {
        if (this._animationType != value) {
          this._animationType = value;
        }
      }
      /**
      * Gets or sets an optional value passed to the animation function.
      * @type {Object}
      * @summary The optional parameter. The default value is null.
      */

    }, {
      key: "param",
      get: function get() {
        return this._param;
      },
      set: function set(value) {
        if (this._param != value) {
          this._param = value;
        }
      }
      /**
      * Gets or sets the easing type of the animation.
      * @type {EasingType}
      * @summary A member of the EasingType enumeration.
      */

    }, {
      key: "easingType",
      get: function get() {
        return this._easingType;
      },
      set: function set(value) {
        if (this._easingType != value) {
          this._easingType = value;
        }
      }
      /**
      * Gets or sets a value indicating whether to restart the animation after it completes.
      * @type {Boolean}
      * @summary true to loop the animation, or false otherwise. The default value is false.
      */

    }, {
      key: "repeat",
      get: function get() {
        return this._repeat;
      },
      set: function set(value) {
        if (this._repeat != value) {
          this._repeat = value;
        }
      }
      /**
      * Gets or sets a value indicating how many times to repeat the animation.
      * @type {Number}
      * @summary A number specifying the repeat count.
      */

    }, {
      key: "repeatCount",
      get: function get() {
        return this._repeatCount;
      },
      set: function set(value) {
        if (this._repeatCount != value) {
          this._repeatCount = value;
        }
      }
      /**
      * Gets or sets a value indicating whether to swap the from and to values after an animation loop completes.
      * @type {Boolean}
      * @summary true to reverse the animation, or false otherwise. The default value is false.
      */

    }, {
      key: "reverse",
      get: function get() {
        return this._reverse;
      },
      set: function set(value) {
        if (this._reverse != value) {
          this._reverse = value;
        }
      }
      /**
        * Raised when an Animation is complete.
        * @event animationComplete
        * @type {EventDispatcher}
        * @property {Animation} sender
        * @property {EventArgs} args
        */

    }, {
      key: "animationComplete",
      get: function get() {
        if (!this._animationComplete) this._animationComplete = new controls.EventDispatcher();
        return this._animationComplete;
      }
    }]);

    return Animation;
  }(controls.Disposable);

  Animation.requestAnimationFrame = function () {
    if (typeof window === 'undefined') return;

    var raf = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame || function (callback) {
      return window.setTimeout(callback, 1000 / 60);
    };

    return raf.bind(window);
  }();

  Animation.cancelAnimationFrame = function () {
    if (typeof window === 'undefined') return;

    var caf = window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.oCancelAnimationFrame || window.msCancelAnimationFrame || function (id) {
      window.clearTimeout(id);
    };

    return caf.bind(window);
  }();

  exports.Animation = Animation;
  exports.AnimationType = AnimationType;
  exports.EasingType = EasingType;
  exports.Events = Events;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
