(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Collections = {})));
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
  * @namespace MindFusion.Collections
  */

  /**
  * @class Represents a collection of tabular data.
  */
  var Grid = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Grid class.
    * @constructor
    */
    function Grid(columns, rows) {
      _classCallCheck(this, Grid);

      this.clear();
      if (columns > 0 && rows > 0) this.resize(columns, rows);
    } // interface


    _createClass(Grid, [{
      key: "clone",
      value: function clone() {
        var copy = new Grid(this.columns, this.rows);

        for (var c = 0; c < this.columns; c++) {
          for (var r = 0; r < this.rows; r++) {
            var cell = this.get(c, r);

            if (cell) {
              if (cell.clone) copy.set(c, r, cell.clone());else copy.set(c, r, cell);
            }
          }
        }

        return copy;
      }
    }, {
      key: "shallowCopy",
      value: function shallowCopy() {
        var copy = new Grid(this.columns, this.rows);

        for (var c = 0; c < this.columns; c++) {
          for (var r = 0; r < this.rows; r++) {
            var cell = this.get(c, r);

            if (cell) {
              copy.set(c, r, cell);
            }
          }
        }

        return copy;
      }
    }, {
      key: "get",
      value: function get(col, row) {
        return this.data[col][row];
      }
    }, {
      key: "set",
      value: function set(col, row, value) {
        this.data[col][row] = value;
      }
    }, {
      key: "clear",
      value: function clear() {
        this.data = [];
        this.columns = 0;
        this.rows = 0;
      }
    }, {
      key: "resize",
      value: function resize(columns, rows) {
        this.columns = columns;
        this.rows = rows;
        this.data.length = columns;

        for (var i = 0; i < columns; i++) {
          if (!this.data[i]) this.data[i] = [];
          this.data[i].length = rows;
        }
      }
    }, {
      key: "deleteColumn",
      value: function deleteColumn(col) {
        this.data.splice(col, 1);
        this.columns--;
      }
    }, {
      key: "insertColumn",
      value: function insertColumn(col) {
        this.data.splice(col, 0, []);
        this.columns++;
        this.data[col].length = this.rows;
      }
    }, {
      key: "deleteRow",
      value: function deleteRow(row) {
        for (var i = 0; i < this.columns; i++) {
          this.data[i].splice(row, 1);
        }

        this.rows--;
      }
    }, {
      key: "insertRow",
      value: function insertRow(row) {
        for (var i = 0; i < this.columns; i++) {
          this.data[i].splice(row, 0, null);
        }

        this.rows++;
      }
    }]);

    return Grid;
  }();

  /**
  * @namespace MindFusion.Collections
  */
  var PriorityQueue = /*#__PURE__*/function () {
    function PriorityQueue(compareFunction) {
      _classCallCheck(this, PriorityQueue);

      this.heap = [null];
      this.size = 0;
      this.compareFunction = compareFunction;
    }

    _createClass(PriorityQueue, [{
      key: "add",
      value: function add(v) {
        this.heap.push(null);
        this.heap[++this.size] = v;
        this.fixUp(this.size);
      }
    }, {
      key: "popMin",
      value: function popMin() {
        this.swap(1, this.size);
        this.fixDown(1, this.size - 1);
        return this.heap[this.size--];
      }
    }, {
      key: "changePriority",
      value: function changePriority(v) {
        var k = this.heap.indexOf(v);
        this.fixUp(k);
        this.fixDown(k, this.size);
      }
    }, {
      key: "swap",
      value: function swap(i, j) {
        var t = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = t;
      }
    }, {
      key: "fixUp",
      value: function fixUp(k) {
        while (k > 1 && this.more(Math.floor(k / 2), k)) {
          this.swap(k, Math.floor(k / 2));
          k = Math.floor(k / 2);
        }
      }
    }, {
      key: "fixDown",
      value: function fixDown(k, N) {
        while (2 * k <= N) {
          var j = 2 * k;
          if (j < N && this.more(j, j + 1)) j++;
          if (!this.more(k, j)) break;
          this.swap(k, j);
          k = j;
        }
      }
    }, {
      key: "empty",
      value: function empty() {
        return this.size == 0;
      }
    }, {
      key: "more",
      value: function more(i, j) {
        if (this.compareFunction) return this.compareFunction(this.heap[i], this.heap[j]) > 0;
        return this.heap[i] > this.heap[j];
      }
    }]);

    return PriorityQueue;
  }();

  /**
  * @namespace MindFusion.Collections
  */
  // note: Array.push and Array.shift are faster with up to ~10000 items

  /**
  * @class Represents a first-in, first-out collection of objects.
  */
  var Queue = /*#__PURE__*/function () {
    /**
    * Initializes a new instance of the Queue class.
    * @constructor
    */
    function Queue() {
      _classCallCheck(this, Queue);

      /**
      * @private
      */
      this.head = null;
      /**
      * @private
      */

      this.tail = null;
      /**
      * @private
      */

      this.size = 0;
    } // interface

    /**
    * Adds an object to the end of the queue.
    * @param {Object} value The object to add.
    */


    _createClass(Queue, [{
      key: "enqueue",
      value: function enqueue(value) {
        var entry = {
          value: value,
          next: null
        };

        if (this.head == null) {
          this.head = entry;
          this.tail = this.head;
        } else {
          this.tail.next = entry;
          this.tail = this.tail.next;
        }

        this.size++;
      }
      /**
      * Removes and returns the object at the beginning of the queue.
      * @returns {Object} The object that is removed from the beginning of the queue.
      * @remarks If the queue is empty this method will throw an exception.
      */

    }, {
      key: "dequeue",
      value: function dequeue() {
        if (this.size < 1) throw new Error("Queue is empty.");
        var value = this.head.value;
        this.head = this.head.next;
        this.size--;
        return value;
      }
      /**
      * Gets the number of elements in the queue.
      * @returns {Number}
      */

    }, {
      key: "getSize",
      value: function getSize() {
        return this.size;
      }
    }, {
      key: "count",
      get: function get() {
        return this.getSize();
      }
    }]);

    return Queue;
  }();

  /**
  * @namespace MindFusion.Collections
  */
  var Utils = /*#__PURE__*/function () {
    function Utils() {
      _classCallCheck(this, Utils);
    }

    _createClass(Utils, null, [{
      key: "remove",
      value: function remove(array, element) {
        array.splice(array.indexOf(element), 1);
      }
    }, {
      key: "last",
      value: function last(array) {
        return array[array.length - 1];
      }
    }, {
      key: "containsAll",
      value: function containsAll(set, elements) {
        var _iterator = _createForOfIteratorHelper(elements),
            _step;

        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var element = _step.value;
            if (!set.has(element)) return false;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }

        return true;
      }
    }, {
      key: "addAll",
      value: function addAll(set, elements) {
        var _iterator2 = _createForOfIteratorHelper(elements),
            _step2;

        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var element = _step2.value;
            set.add(element);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
    }, {
      key: "first",
      value: function first(set) {
        var _iterator3 = _createForOfIteratorHelper(set),
            _step3;

        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var element = _step3.value;
            return element;
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }

        return null;
      }
    }]);

    return Utils;
  }();

  exports.Grid = Grid;
  exports.PriorityQueue = PriorityQueue;
  exports.Queue = Queue;
  exports.Utils = Utils;

  Object.defineProperty(exports, '__esModule', { value: true });

})));
