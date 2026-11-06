(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/collections'), require('@mindfusion/drawing')) :
	typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/collections', '@mindfusion/drawing'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Graphs = {}), global.MindFusion.Collections, global.MindFusion.Drawing));
}(this, (function (exports, collections, drawing) { 'use strict';

	/**
	* @namespace MindFusion.Graphs
	*/

	/**
	* Specifies the final position of an assistant node. Assistants with type left 
	* or right are always positioned to the left or right respectively. The position 
	* of the "normal" assistants depends on their index in the children list.
	* @enum {Number}
	*/
	var AssistantPosition = {
	  /**
	  * The node is distributed to the left of its parent.
	  */
	  Left: 1,

	  /**
	  * The node is distributed to the right of its parent.
	  */
	  Right: 2
	};
	/**
	* Indicates the type of an assistant node in a tree.
	* @enum {Number}
	*/

	var AssistantType = {
	  /**
	  * The node is an assistant and its relative position is determined
	  * automatically by the layout.
	  */
	  Normal: 1,

	  /**
	  * The node is an assistant and it is always positioned to the left of its parent.
	  */
	  Left: 2,

	  /**
	  * The node is an assistant and it is always positioned to the right of its parent.
	  */
	  Right: 3
	};
	/**
	* Defines values that specify how automatic layout algorithms align links to anchor points.
	* @enum {Number}
	*/

	var Anchoring = {
	  /**
	  * Anchor points are ignored.
	  */
	  Ignore: 0,

	  /**
	  * Links are aligned to their original anchor points.
	  */
	  Keep: 1,

	  /**
	  * Links are aligned to new anchor points, depending on the positions of graph nodes after a layout is applied.
	  */
	  Reassign: 2,

	  /**
	  * Custom alignment logic.
	  */
	  Custom: 3
	};
	/**
	* Specifies in what direction to place nodes processed by a layout algorithm.
	* @enum {Number}
	*/

	var LayoutDirection = {
	  /**
	  * Indicates a top-to-bottom layout direction.
	  */
	  TopToBottom: 0,

	  /**
	  * Indicates a left-to-right layout direction.
	  */
	  LeftToRight: 1,

	  /**
	  * Indicates a bottom-to-top layout direction.
	  */
	  BottomToTop: 2,

	  /**
	  * Indicates a right-to-left layout direction.
	  */
	  RightToLeft: 3
	};
	/**
	* Specifies the shape of the diagram links after they are laid out.
	* @enum {Number}
	*/

	var TreeLayoutLinkType = {
	  /**
	  * Indicates that links will be arranged to point to the centers of the related nodes.
	  */
	  Default: 0,

	  /**
	  * Indicates that links will be attached to the middles of the adjoining node sides.
	  */
	  Straight: 1,

	  /**
	  * Indicates that links will be arranged as cascading and attached to the middles of the adjoining node sides.
	  */
	  Cascading: 2
	};
	/**
	* Specifies placement of graph connected components relatively to each other.
	* @enum {Number}
	*/

	var MultipleGraphsPlacement = {
	  /**
	  * Indicates that subgraphs should be placed in a column.
	  */
	  Vertical: 0,

	  /**
	  * Indicates that subgraphs should be placed in a row.
	  */
	  Horizontal: 1,

	  /**
	  * Indicates that subgraphs should be packed in a square-like area.
	  */
	  MinimalArea: 2
	};
	/**
	* Specifies general layout orientation.
	* @enum {Number}
	*/

	var Orientation = {
	  /**
	  * Specifies vertical orientation.
	  */
	  Vertical: 0,

	  /**
	  * Specifies horizonal orientation.
	  */
	  Horizontal: 1
	};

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

	function _isNativeFunction(fn) {
	  return Function.toString.call(fn).indexOf("[native code]") !== -1;
	}

	function _wrapNativeSuper(Class) {
	  var _cache = typeof Map === "function" ? new Map() : undefined;

	  _wrapNativeSuper = function _wrapNativeSuper(Class) {
	    if (Class === null || !_isNativeFunction(Class)) return Class;

	    if (typeof Class !== "function") {
	      throw new TypeError("Super expression must either be null or a function");
	    }

	    if (typeof _cache !== "undefined") {
	      if (_cache.has(Class)) return _cache.get(Class);

	      _cache.set(Class, Wrapper);
	    }

	    function Wrapper() {
	      return _construct(Class, arguments, _getPrototypeOf(this).constructor);
	    }

	    Wrapper.prototype = Object.create(Class.prototype, {
	      constructor: {
	        value: Wrapper,
	        enumerable: false,
	        writable: true,
	        configurable: true
	      }
	    });
	    return _setPrototypeOf(Wrapper, Class);
	  };

	  return _wrapNativeSuper(Class);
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

	function _slicedToArray(arr, i) {
	  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
	}

	function _toConsumableArray(arr) {
	  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
	}

	function _arrayWithoutHoles(arr) {
	  if (Array.isArray(arr)) return _arrayLikeToArray(arr);
	}

	function _arrayWithHoles(arr) {
	  if (Array.isArray(arr)) return arr;
	}

	function _iterableToArray(iter) {
	  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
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

	function _nonIterableSpread() {
	  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}

	function _nonIterableRest() {
	  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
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
	* @class Represents a vertex in a graph.
	*/

	var Vertex = /*#__PURE__*/function () {
	  /**
	  * Initializes a new instance of the Vertex class.
	  * @constructor
	  */
	  function Vertex() {
	    _classCallCheck(this, Vertex);

	    /**
	    * A list containing all edges incident with this vertex.
	    * returns {Array}
	    */
	    this.edges = [];
	    /**
	    * A list containing all outgoing edges.
	    */

	    this.outEdges = [];
	    /**
	    * A list containing all incoming edges.
	    */

	    this.inEdges = [];
	    /**
	    * The relative weight of this vertex.
	    */

	    this.weight = 1;
	  } // interface

	  /**
	  * For internal use only.
	  * @private
	  */


	  _createClass(Vertex, [{
	    key: "clone",
	    value: function clone() {
	      var copy = new Vertex();
	      if (this.layer !== undefined) copy.layer = this.layer;
	      if (this.weight !== undefined) copy.weight = this.weight;
	      if (this.balance !== undefined) copy.balance = this.balance;
	      if (this.owner !== undefined) copy.owner = this.owner;
	      return copy;
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "removeEdge",
	    value: function removeEdge(edge) {
	      if (edge.origin == this) {
	        collections.Utils.remove(this.edges, edge);
	        collections.Utils.remove(this.outEdges, edge);
	        edge.origin = null;
	      }

	      if (edge.destination == this) {
	        collections.Utils.remove(this.edges, edge);
	        collections.Utils.remove(this.inEdges, edge);
	        edge.destination = null;
	      }
	    }
	    /**
	    * Checks if the current vertex is incident with the specified edge.
	    * @param {Edge} edge The edge to check.
	    * @returns {Boolean} true if the vertex is incident with the edge; otherwise, false.
	    */

	  }, {
	    key: "incidentWith",
	    value: function incidentWith(edge) {
	      return this.edges.includes(edge);
	    }
	    /**
	    * Checks if there is an edge connecting this vertex with the specified vertex.
	    * @param {Vertex} vertex The vertex to check.
	    * @returns {Boolean} true if the vertices are connected; otherwise, false.
	    */

	  }, {
	    key: "adjacentTo",
	    value: function adjacentTo(vertex) {
	      return this.getCommonEdge(vertex) != null;
	    }
	    /**
	    * Finds the edge connecting the current vertex with the specified vertex.
	    * @param {Vertex} vertex The vertex to find an edge for.
	    * @returns {Edge} The edge connecting the vertices or null.
	    */

	  }, {
	    key: "getCommonEdge",
	    value: function getCommonEdge(vertex) {
	      var _this = this;

	      return this.edges.find(function (edge) {
	        return edge.getOtherEnd(_this) === vertex;
	      });
	    }
	  }, {
	    key: "getCommonEdges",
	    value: function getCommonEdges(vertex) {
	      return this.edges.every(function (edge) {
	        return edge.getOtherEnd(this) === vertex;
	      }, this);
	    }
	    /**
	    * For internal use only.
	    * @private
	    */

	  }, {
	    key: "edgeTo",
	    value: function edgeTo(vertex) {
	      return this.outEdges.find(function (edge) {
	        return edge.destination == vertex;
	      });
	    }
	    /**
	    * Returns an array containing all vertices adjacent to the current vertex.
	    * @returns {Array} A list with all neighbors.
	    */

	  }, {
	    key: "getNeighbors",
	    value: function getNeighbors() {
	      var neighbors = [];
	      this.inEdges.forEach(function (e) {
	        neighbors.push(e.getOtherEnd(this));
	      }, this);
	      this.outEdges.forEach(function (e) {
	        neighbors.push(e.getOtherEnd(this));
	      }, this);
	      return neighbors;
	    }
	    /**
	    * Returns the number of incident edges.
	    * @returns {Number} The number of incident edges.
	    */

	  }, {
	    key: "degree",
	    value: function degree() {
	      return this.edges.length;
	    }
	  }, {
	    key: "inDegree",
	    value: function inDegree() {
	      return this.inEdges.length;
	    }
	  }, {
	    key: "outDegree",
	    value: function outDegree() {
	      return this.outEdges.length;
	    }
	  }, {
	    key: "toString",
	    value: function toString() {
	      return this.index.toString();
	    }
	  }]);

	  return Vertex;
	}();

	/**
	* @class Represents an edge connecting two vertices in a graph.
	*/

	var Edge = /*#__PURE__*/function () {
	  /**
	  * Initializes a new instance of the Edge class.
	  * @constructor
	  * @param {Vertex} origin The origin vertex.
	  * @param {Vertex} destination The destination vertex.
	  */
	  function Edge(origin, destination, prototype) {
	    _classCallCheck(this, Edge);

	    /**
	    * The origin vertex.
	    */
	    this.origin = origin;
	    /**
	    * The destination vertex.
	    */

	    this.destination = destination;
	    this.weight = 1;

	    if (prototype) {
	      this.weight = prototype.weight;
	    }
	  }
	  /**
	  * Returns the vertex connected by this edge that is not the specified vertex.
	  * @param {Vertex} vertex One of the vertices connected by this edge.
	  * @returns {Vertex} The other vertex connected by this edge.
	  */


	  _createClass(Edge, [{
	    key: "getOtherEnd",
	    value: function getOtherEnd(vertex) {
	      return this.origin == vertex ? this.destination : this.origin;
	    }
	    /**
	    * Returns a common vertex for the current edge and the specified edge.
	    * @param {Edge} edge The edge for which to find common vertex.
	    * @returns {Vertex} The common vertex if it exists, otherwise null.
	    */

	  }, {
	    key: "getCommonVertex",
	    value: function getCommonVertex(edge) {
	      if (this.origin == edge.origin || this.origin == edge.destination) return this.origin;
	      if (this.destination == edge.origin || this.destination == edge.destination) return this.destination;
	      return null;
	    }
	    /**
	    * Checks if the current edge connects the specified vertices.
	    * @param {Vertex} v1 The first vertex.
	    * @param {Vertex} v2 The second vertex.
	    * @returns {Boolean} true if the current edge connects the specified vertices; otherwise, false.
	    */

	  }, {
	    key: "joins",
	    value: function joins(v1, v2) {
	      if (this.origin == v1 && this.destination == v2 || this.origin == v2 && this.destination == v1) return true;
	      return false;
	    }
	    /**
	    * Returns an array containing the origin and destination vertices of this edge.
	    * @returns {Array} An array containing the related vertices.
	    */

	  }, {
	    key: "getEnds",
	    value: function getEnds() {
	      return [this.origin, this.destination];
	    }
	    /**
	    * Checks if the current edge is incident with the specified vertex.
	    * @param {Vertex} vertex The vertex to check.
	    * @returns {Boolean} true if the edge is incident with the vertex; otherwise, false.
	    */

	  }, {
	    key: "incidentWith",
	    value: function incidentWith(vertex) {
	      return this.origin == vertex || this.destination == vertex;
	    }
	    /**
	    * Checks if the current edge is adjacent to the specified edge, that is, 
	    * they have common vertex.
	    * @param {Edge} edge The edge to check.
	    * @returns {Boolean} true if the current edge is adjacent to the specified edge; otherwise, false.
	    */

	  }, {
	    key: "adjacentTo",
	    value: function adjacentTo(edge) {
	      return this.origin.edges.includes(edge) || this.destination.edges.includes(edge);
	    }
	    /**
	    * Changes the origin of the current edge to the specified vertex.
	    * @param {Vertex} vertex The new origin of the edge.
	    */

	  }, {
	    key: "changeOrigin",
	    value: function changeOrigin(v) {
	      collections.Utils.remove(this.origin.edges, this);
	      collections.Utils.remove(this.origin.outEdges, this);
	      v.edges.push(this);
	      v.outEdges.push(this);
	      this.origin = v;
	    }
	    /**
	    * Changes the destination of the current edge to the specified vertex.
	    * @param {Vertex} vertex The new destination of the edge.
	    */

	  }, {
	    key: "changeDestination",
	    value: function changeDestination(v) {
	      collections.Utils.remove(this.destination.edges, this);
	      collections.Utils.remove(this.destination.inEdges, this);
	      v.edges.push(this);
	      v.inEdges.push(this);
	      this.destination = v;
	    }
	  }, {
	    key: "changeVertex",
	    value: function changeVertex(v, w) {
	      if (this.origin == v) this.changeOrigin(w);else if (this.destination == v) this.changeDestination(w);
	    }
	    /**
	    * Reverses this edge.
	    */

	  }, {
	    key: "reverse",
	    value: function reverse() {
	      var oldOrigin = this.origin;
	      var oldDest = this.destination;
	      this.origin = oldDest;
	      collections.Utils.remove(oldOrigin.outEdges, this);
	      this.origin.outEdges.push(this);
	      this.destination = oldOrigin;
	      collections.Utils.remove(oldDest.inEdges, this);
	      this.destination.inEdges.push(this);
	    }
	  }, {
	    key: "directTo",
	    value: function directTo(destination) {
	      if (this.destination != destination) this.reverse();
	    }
	    /**
	    * Creates a new edge similar to the current edge but with reversed direction.
	    * @returns {Edge}
	    */

	  }, {
	    key: "createReverseEdge",
	    value: function createReverseEdge() {
	      var r = new Edge(this.destination, this.origin, this);
	      r.reversed = true;
	      return r;
	    }
	  }, {
	    key: "toString",
	    value: function toString() {
	      return this.origin.index.toString() + "-" + this.destination.index.toString();
	    }
	  }]);

	  return Edge;
	}();

	var PQTree = /*#__PURE__*/function () {
	  function PQTree() {
	    _classCallCheck(this, PQTree);

	    this.init();
	  }

	  _createClass(PQTree, [{
	    key: "init",
	    value: function init() {
	      if (this.consecutiveNodes != null) {
	        this.reinit();
	        this.consecutiveNodes = null;
	      }

	      this.modifiedNodes = [];
	      this.root = new PQTree.Node();
	    }
	  }, {
	    key: "reinit",
	    value: function reinit() {
	      var _iterator = _createForOfIteratorHelper(this.modifiedNodes),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var _node = _step.value;

	          _node.reinit();
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      if (this.consecutiveNodes != null) {
	        var _iterator2 = _createForOfIteratorHelper(this.consecutiveNodes),
	            _step2;

	        try {
	          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	            var node = _step2.value;
	            node.reinit();
	          }
	        } catch (err) {
	          _iterator2.e(err);
	        } finally {
	          _iterator2.f();
	        }
	      }
	    }
	  }, {
	    key: "reduction",
	    value: function reduction(s) {
	      this.consecutiveNodes = s;
	      this.reinit();
	      var proot = null;
	      if (this.bubble(s)) proot = this.reduce(s);
	      if (proot == null) this.init();
	      return proot;
	    }
	  }, {
	    key: "bubble",
	    value: function bubble(s) {
	      var queue = new collections.Queue();
	      var blockCount = 0;
	      var blockedNodes = 0;
	      var offTheTop = 0;

	      var _iterator3 = _createForOfIteratorHelper(s),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var node = _step3.value;
	          queue.enqueue(node);
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      var blockedList = [];

	      while (queue.count + blockCount + offTheTop > 1) {
	        if (queue.count == 0) return false;
	        var x = queue.dequeue();
	        if (!x.queued) x.pertinentLeafCount = 1;
	        x.markBlocked();
	        var bs = x.getBlockedSiblings();
	        var us = x.getUnblockedSiblings();

	        if (us.length > 0) {
	          var y = us[0];
	          x.parent = y.parent;
	          x.markUnblocked();
	        } else if (x.immediateSiblings == null || x.immediateSiblings.count < 2) {
	          x.markUnblocked();
	        }

	        if (!x.blocked) {
	          var _y = x.parent;
	          var list = [];

	          if (bs.length > 0) {
	            list = x.getMaximalConsecutiveBlockedSiblings();

	            var _iterator4 = _createForOfIteratorHelper(list),
	                _step4;

	            try {
	              for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	                var z = _step4.value;
	                z.markUnblocked();
	                z.parent = _y;
	                _y.pertinentChildCount = _y.pertinentChildCount + 1;
	              }
	            } catch (err) {
	              _iterator4.e(err);
	            } finally {
	              _iterator4.f();
	            }
	          }

	          if (_y == null) {
	            offTheTop = 1;
	          } else {
	            _y.pertinentChildCount = _y.pertinentChildCount + 1;

	            if (_y.unmarked) {
	              queue.enqueue(_y);

	              _y.markQueued();
	            }
	          }

	          blockCount -= bs.length;
	          blockedNodes -= list.length;
	        } else {
	          blockedList.push(x);
	          blockCount = blockCount + 1 - bs.length;
	          blockedNodes++;
	        }
	      }

	      if (blockCount > 1) return false;

	      if (blockCount == 1 && blockedNodes > 1) {
	        // a pseudonode of type QNode should be created
	        var _z = new PQTree.Node();

	        _z.pertinentChildCount = blockedNodes;

	        _z.setPseudoRoot(blockedList);
	      }

	      return true;
	    }
	  }, {
	    key: "reduce",
	    value: function reduce(s) {
	      var queue = new collections.Queue();

	      var _iterator5 = _createForOfIteratorHelper(s),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var _x = _step5.value;
	          queue.enqueue(_x);
	          _x.pertinentLeafCount = 1;
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      while (queue.count > 0) {
	        var x = queue.dequeue();
	        this.modifiedNodes.push(x);

	        if (x.pertinentLeafCount < s.length && s.length != 1) {
	          // X is not ROOT(T, S)
	          var y = x.parent;
	          y.pertinentLeafCount = y.pertinentLeafCount + x.pertinentLeafCount;
	          y.pertinentChildCount = y.pertinentChildCount - 1;
	          if (y.pertinentChildCount == 0) queue.enqueue(y);

	          if (!(this.templateL1(x) || this.templateP1(x) || this.templateP3(x) || this.templateP5(x) || this.templateQ1(x) || this.templateQ2(x))) {
	            return null;
	          }
	        } else {
	          // X is ROOT(T, S)
	          this.pertinentRoot = x;

	          if (!(this.templateL1(x) || this.templateP1(x) || this.templateP2(x) || this.templateP4(x) || this.templateP6(x) || this.templateQ1(x) || this.templateQ2(x) || this.templateQ3(x))) {
	            return null;
	          }
	        }
	      }

	      return this.pertinentRoot;
	    } //
	    // A leaf node; just mark it as full.
	    //

	  }, {
	    key: "templateL1",
	    value: function templateL1(lNode) {
	      if (lNode.hasChildren()) return false;
	      lNode.label = NodeLabel.full;
	      return true;
	    } //
	    // P-node containing only full children; just mark it as full.
	    //

	  }, {
	    key: "templateP1",
	    value: function templateP1(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.children != pNode.fullChildren) return false;
	      pNode.label = NodeLabel.full;
	      return true;
	    } //
	    // P-node containing full and empty children that is the root of the pertinent subtree.
	    // Gather all of the full children under a new P-node which is made a child of the root.
	    //

	  }, {
	    key: "templateP2",
	    value: function templateP2(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.partialChildren > 0) return false;
	      if (pNode.fullChildren == 0) return false;

	      if (pNode.fullChildren > 1 && pNode.emptyChildren > 0) {
	        var fullSubTree = new PQTree.Node();
	        fullSubTree.label = NodeLabel.full;
	        pNode.moveFullChildrenTo(fullSubTree);
	        pNode.addChild(fullSubTree);
	        this.pertinentRoot = fullSubTree;
	      } else {
	        this.pertinentRoot = pNode.getFirstFullChild();
	      }

	      return true;
	    } //
	    // A P-node that contains full and empty children and is not the root of the pertinent subtree.
	    // Replace it with a Q-node with two subtrees to contain its empty and full children.
	    //

	  }, {
	    key: "templateP3",
	    value: function templateP3(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.partialChildren > 0) return false;
	      if (pNode.fullChildren == 0) return false;
	      var parent = pNode.parent;
	      var qNode = new PQTree.Node();
	      qNode.type = NodeType.qNode;
	      qNode.label = NodeLabel.partial;

	      if (pNode.fullChildren > 1) {
	        var fullSubTree = new PQTree.Node();
	        fullSubTree.label = NodeLabel.full;
	        pNode.moveFullChildrenTo(fullSubTree);
	        qNode.addChild(fullSubTree);
	      } else {
	        var fullChild = pNode.getFirstFullChild();
	        pNode.removeChild(fullChild);
	        qNode.addChild(fullChild);
	      }

	      parent.replaceChild(pNode, qNode);

	      if (pNode.emptyChildren > 1) {
	        var emptySubTree = pNode;
	        pNode.reinit(false);
	        qNode.addChild(emptySubTree);
	      } else {
	        var emptyChild = pNode.getFirstEmptyChild();
	        pNode.removeChild(emptyChild);
	        qNode.addChild(emptyChild);
	      }

	      return true;
	    } //
	    // A singly partial P-node containing full and empty children and one partial Q-node child.
	    // Case for when the P-node is the root of the pertinent subtree.
	    // Move the full children of the P-node to a subtree under the Q-node.
	    //

	  }, {
	    key: "templateP4",
	    value: function templateP4(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.partialChildren != 1) return false;
	      var qNode = pNode.getPartialChild(0);

	      if (pNode.fullChildren > 0) {
	        if (pNode.fullChildren > 1) {
	          var fullSubTree = new PQTree.Node();
	          fullSubTree.label = NodeLabel.full;
	          pNode.moveFullChildrenTo(fullSubTree);
	          qNode.addChild(fullSubTree);
	        } else {
	          var fullChild = pNode.getFirstFullChild();
	          pNode.removeChild(fullChild);
	          qNode.addChild(fullChild);
	        }
	      }

	      if (pNode.children == 1) {
	        if (pNode.parent != null) {
	          if (pNode.parent.destroyed) {
	            pNode.becomeChild(qNode);
	          } else {
	            pNode.parent.replaceChild(pNode, qNode);
	            pNode.destroy();
	            this.pertinentRoot = qNode;
	          }
	        } else {
	          qNode.parent = null;
	          this.root = qNode;
	          this.pertinentRoot = qNode;
	        }
	      } else {
	        this.pertinentRoot = qNode;
	      }

	      return true;
	    } //
	    // P-node containing full and empty children and exactly one partial Q-node child.
	    // Case for when the P-node isn't the root of the pertinent subtree.
	    // Move the empty / full children to subtrees under the Q-node, which replaces the P-node.
	    //

	  }, {
	    key: "templateP5",
	    value: function templateP5(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.partialChildren != 1) return false;
	      var parent = pNode.parent;
	      var qNode = pNode.getPartialChild(0);
	      pNode.removeChild(qNode);

	      if (pNode.fullChildren > 0) {
	        if (pNode.fullChildren > 1) {
	          var fullSubTree = new PQTree.Node();
	          fullSubTree.label = NodeLabel.full;
	          pNode.moveFullChildrenTo(fullSubTree);
	          qNode.addChild(fullSubTree);
	        } else {
	          var fullChild = pNode.getFirstFullChild();
	          pNode.removeChild(fullChild);
	          qNode.addChild(fullChild);
	        }
	      }

	      parent.replaceChild(pNode, qNode);

	      switch (pNode.emptyChildren) {
	        case 0:
	          pNode.destroy();
	          break;

	        case 1:
	          {
	            var emptyChild = pNode.getFirstEmptyChild();
	            pNode.removeChild(emptyChild);
	            qNode.addChild(emptyChild);
	            pNode.destroy();
	          }
	          break;

	        default:
	          pNode.reinit(false);
	          qNode.addChild(pNode);
	          break;
	      }

	      return true;
	    } //
	    // A doubly partial P-node with full, empty and exactly two partial Q-node children.
	    // The P-node must be the root of the pertinent subtree.
	    // Merge the Q-nodes and move the P-node's full children into a sub-tree of the new Q-node.
	    //

	  }, {
	    key: "templateP6",
	    value: function templateP6(pNode) {
	      if (pNode.type != NodeType.pNode) return false;
	      if (pNode.partialChildren != 2) return false;
	      var qNode1 = pNode.getPartialChild(0);
	      var qNode2 = pNode.getPartialChild(1);
	      if (!qNode1.fullChildrenAreEndMost() || !qNode2.fullChildrenAreEndMost()) return false;
	      qNode1.pertinentLeafCount = pNode.pertinentLeafCount;

	      if (pNode.fullChildren > 0) {
	        if (pNode.fullChildren > 1) {
	          var fullSubTree = new PQTree.Node();
	          fullSubTree.label = NodeLabel.full;
	          pNode.moveFullChildrenTo(fullSubTree);
	          qNode1.addChild(fullSubTree);
	        } else {
	          var fullChild = pNode.getFirstFullChild();
	          pNode.removeChild(fullChild);
	          qNode1.addChild(fullChild);
	        }
	      }

	      if (qNode1.label == NodeLabel.partial && qNode2.label == NodeLabel.partial) {
	        var endMostChildren1 = qNode2.endMostChildren;
	        var endMostChildren2 = qNode1.endMostChildren;

	        if (endMostChildren1.count == 2 && endMostChildren2.count == 2) {
	          var tempNode = null;
	          var fullEndMostNode1 = null;
	          var emptyEndMostNode1 = null;

	          for (var i = 0; i < endMostChildren1.count; i++) {
	            tempNode = endMostChildren1.get(i);
	            if (tempNode.checkLabelDirected(null, NodeLabel.full)) fullEndMostNode1 = tempNode;else if (tempNode.checkLabelDirected(null, NodeLabel.empty)) emptyEndMostNode1 = tempNode;
	          }

	          var fullEndMostNode2 = null;
	          var emptyEndMostNode2 = null;

	          for (var _i = 0; _i < endMostChildren2.count; _i++) {
	            tempNode = endMostChildren2.get(_i);
	            if (tempNode.checkLabelDirected(null, NodeLabel.full)) fullEndMostNode2 = tempNode;else if (tempNode.checkLabelDirected(null, NodeLabel.empty)) emptyEndMostNode2 = tempNode;
	          }

	          if (fullEndMostNode1 != null && emptyEndMostNode1 != null && fullEndMostNode2 != null && emptyEndMostNode2 != null) {
	            fullEndMostNode1.parent = qNode1;
	            emptyEndMostNode1.parent = qNode1;
	            fullEndMostNode1.immediateSiblings.add(fullEndMostNode2);
	            fullEndMostNode2.immediateSiblings.add(fullEndMostNode1);
	            endMostChildren2.remove(fullEndMostNode2);
	            endMostChildren2.add(emptyEndMostNode1);
	            endMostChildren1.remove(fullEndMostNode1);
	            endMostChildren1.remove(emptyEndMostNode1);
	            qNode2.moveFullChildrenTo(qNode1);
	            pNode.removeChild(qNode2);
	          }
	        }
	      }

	      qNode2.destroy();

	      if (pNode.children == 1) {
	        if (pNode.parent != null) {
	          if (pNode.parent.destroyed) {
	            pNode.becomeChild(qNode1);
	          } else {
	            pNode.parent.replaceChild(pNode, qNode1);
	            pNode.destroy();
	            this.pertinentRoot = qNode1;
	          }
	        } else {
	          qNode1.parent = null;
	          this.root = qNode1;
	          this.pertinentRoot = qNode1;
	        }
	      } else {
	        this.pertinentRoot = qNode1;
	      }

	      return true;
	    } //
	    // Q-node containing only full children; just mark it as full.
	    //

	  }, {
	    key: "templateQ1",
	    value: function templateQ1(qNode) {
	      if (qNode.type != NodeType.qNode) return false;
	      if (qNode.pseudoRoot) return false;
	      if (!qNode.childrenAreFull()) return false;
	      qNode.label = NodeLabel.full;
	      return true;
	    } //
	    // A singly partial Q-node, contains pertinent sequence of children on one side of a partial Q-node.
	    // Move the children of the partial child to this node, with a potential reversal.
	    //

	  }, {
	    key: "templateQ2",
	    value: function templateQ2(qNode) {
	      if (qNode.type != NodeType.qNode) return false;
	      if (qNode.pseudoRoot) return false;
	      if (qNode.partialChildren > 1) return false;
	      if (!qNode.fullChildrenAreAdjacent()) return false;
	      if (qNode.endMostChildrenAreEmptyOrPartial() && qNode.fullChildren != 0) return false;
	      qNode.label = NodeLabel.partial;

	      if (qNode.partialChildren == 1) {
	        var partialChild = qNode.getPartialChild(0);
	        if (!qNode.fullChildrenAreAdjacentTo(partialChild)) return false;
	        var endMostChildren = qNode.endMostChildren;
	        if (qNode.fullChildren == 0 && !endMostChildren.contains(partialChild)) return false;
	        if (!partialChild.fullChildrenAreEndMost()) return false;
	        qNode.absorbPartialChild(partialChild);
	      }

	      return true;
	    } //
	    // A doubly partial Q-node with empty and/or partial children
	    // at both ends and a sequence of full and/or partial children in the middle.
	    // The Q-node must be the root of the pertinent subtree.
	    // Replace with a Q-node where the full-node children are in a sequence.
	    //

	  }, {
	    key: "templateQ3",
	    value: function templateQ3(qNode) {
	      if (qNode.type != NodeType.qNode) return false;
	      if (qNode.partialChildren > 2) return false;
	      if (!qNode.pseudoRoot && !qNode.endMostChildrenAreEmptyOrPartial()) return false;
	      qNode.label = NodeLabel.partial;

	      if (qNode.partialChildren == 1) {
	        var partialChild = qNode.getPartialChild(0);
	        if (!qNode.fullChildrenAreAdjacentTo(partialChild)) return false;
	        if (!partialChild.fullChildrenAreEndMost()) return false;
	        if (qNode.pseudoRoot && !qNode.partialChildrenAtEnds()) return false;
	        qNode.absorbPartialChild(partialChild);
	      } else if (qNode.partialChildren == 2) {
	        var partialChild1 = qNode.getPartialChild(0);
	        var partialChild2 = qNode.getPartialChild(1);
	        if (qNode.fullChildren == 0 && !partialChild1.siblingOf(partialChild2)) return false;
	        if (!partialChild1.fullChildrenAreEndMost() || !partialChild2.fullChildrenAreEndMost()) return false;
	        if (!(qNode.fullChildrenAreAdjacentTo(partialChild1) && qNode.fullChildrenAreAdjacentTo(partialChild2))) return false;
	        if (qNode.pseudoRoot && !qNode.partialChildrenAtEnds()) return false;
	        qNode.absorbPartialChild(partialChild1);
	        qNode.absorbPartialChild(partialChild2);
	      }

	      if (qNode.pseudoRoot) qNode.destroy();
	      return true;
	    }
	  }]);

	  return PQTree;
	}();

	PQTree.Node = /*#__PURE__*/function () {
	  function _class(type, data) {
	    _classCallCheck(this, _class);

	    if (type == null) type = NodeType.pNode;
	    this.init(type);
	    if (data) this.data = data;

	    if (type == NodeType.directionIndicator) {
	      this.immediateSiblings = new PQTree.NodePair(-1);
	      this.readInReverseDirection = false;
	    }
	  }

	  _createClass(_class, [{
	    key: "init",
	    value: function init(nodeType) {
	      this._type = nodeType;
	      this.data = null;
	      this.parent = null; // one or two siblings of a child of Q-node

	      this.immediateSiblings = null; // the two endmost children of a Q-node

	      this.endMostChildren = null; // a doubly-linked list of the children of a P-node

	      this.circularLink = null;
	      this.left = null;
	      this.right = null;
	      this.childCount = 0; // a doubly-linked list of the children of a node currently known to be full

	      this.fullChildrenList = null;
	      this.fullLeft = null;
	      this.fullRight = null;
	      this.fullChildren = 0; // a doubly-linked list of the children of a node currently known to be partial

	      this.partialChildrenList = null;
	      this.partialLeft = null;
	      this.partialRight = null;
	      this.partialChildren = 0;
	      this.pertinentChildCount = 0;
	      this.pertinentLeafCount = 0;
	      this._label = NodeLabel.empty;
	      this.blocked = false;
	      this.queued = false;
	      this.pseudoRoot = false;
	      this.destroyed = false;
	    }
	  }, {
	    key: "destroy",
	    value: function destroy() {
	      if (this.pseudoRoot) {
	        this.parent = null;
	        this.immediateSiblings = null;
	        this.left = null;
	        this.right = null;
	        this.fullLeft = null;
	        this.fullRight = null;
	        this.partialLeft = null;
	        this.partialRight = null;
	        this.childCount = 0;
	        this.partialChildren = 0;
	        this.pertinentChildCount = 0;
	        this.pertinentLeafCount = 0;
	        this.circularLink = null;
	        this.partialChildrenList = null;
	        this.queued = false;
	      } else {
	        this.init(NodeType.qNode);
	      }

	      this.destroyed = true;
	    }
	  }, {
	    key: "reinit",
	    value: function reinit(reinitParent) {
	      if (typeof reinitParent == "undefined") reinitParent = true;
	      this.label = NodeLabel.empty;
	      this.queued = false;
	      this.blocked = false;
	      this.pertinentChildCount = 0;
	      this.pertinentLeafCount = 0;
	      var parent = this.parent;

	      if (reinitParent && parent != null && (parent.label != NodeLabel.empty || parent.queued || parent.blocked || parent.pertinentChildCount != 0 || parent.pertinentLeafCount != 0 || parent.fullChildren != 0 || parent.partialChildren != 0)) {
	        parent.reinit();
	      }
	    }
	  }, {
	    key: "getBlockedSiblings",
	    value: function getBlockedSiblings() {
	      var blockedSiblings = [];

	      if (this.immediateSiblings != null) {
	        var node = this.getNonDirectedSibling(this.immediateSiblings.get(1));
	        if (node != null && node.blocked) blockedSiblings.push(node);
	        node = this.getNonDirectedSibling(this.immediateSiblings.get(0));
	        if (node != null && node.blocked) blockedSiblings.push(node);
	      }

	      return blockedSiblings;
	    }
	  }, {
	    key: "getUnblockedSiblings",
	    value: function getUnblockedSiblings() {
	      var unblockedSiblings = [];

	      if (this.immediateSiblings != null) {
	        var node = this.getNonDirectedSibling(this.immediateSiblings.get(1));

	        if (node == null) {
	          node = this.getEndMostDirectedSibling(this.immediateSiblings.get(1));
	          if (node != null) unblockedSiblings.push(node);
	        } else if (!node.blocked && node.parent != null && !node.parent.destroyed) {
	          unblockedSiblings.push(node);
	        }

	        node = this.getNonDirectedSibling(this.immediateSiblings.get(0));

	        if (node == null) {
	          node = this.getEndMostDirectedSibling(this.immediateSiblings.get(0));
	          if (node != null) unblockedSiblings.push(node);
	        } else if (!node.blocked && node.parent != null && !node.parent.destroyed) {
	          unblockedSiblings.push(node);
	        }
	      }

	      return unblockedSiblings;
	    }
	  }, {
	    key: "getEndMostDirectedSibling",
	    value: function getEndMostDirectedSibling(otherSide) {
	      var endmost = null;
	      if (this.immediateSiblings.getOther(otherSide) != null) endmost = this.immediateSiblings.getOther(otherSide).getEndMostDirectedSibling(this);else if (this.type == NodeType.directionIndicator) endmost = this;
	      return endmost;
	    }
	  }, {
	    key: "getNonDirectedSibling",
	    value: function getNonDirectedSibling(otherSide) {
	      var sibling = null;

	      if (this.immediateSiblings.getOther(otherSide) != null) {
	        sibling = !(this.immediateSiblings.getOther(otherSide).type == NodeType.directionIndicator) ? this.immediateSiblings.getOther(otherSide) : this.immediateSiblings.getOther(otherSide).getNonDirectedSibling(this);
	      }

	      return sibling;
	    }
	  }, {
	    key: "setPseudoRoot",
	    value: function setPseudoRoot(blockedList) {
	      this.type = NodeType.qNode;
	      this.pseudoRoot = true;
	      var endmostChildren = [];
	      var prevNode = null; // the endmost children of the pseudoroot are those nodes in blockedList
	      // which have fewer than two blocked siblings

	      var _iterator6 = _createForOfIteratorHelper(blockedList),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var node = _step6.value;
	          if (!node.blocked) continue;
	          node.parent = this;

	          for (var i = 0; i <= 1; ++i) {
	            if (!node.getNonDirectedSibling(node.immediateSiblings.get(i)).blocked) {
	              if (endmostChildren.length == 0) prevNode = node.immediateSiblings.get(1 - i);
	              endmostChildren.push(node);
	              break;
	            }
	          }
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      var prchildren = [];
	      var prchild = endmostChildren[0];
	      prchildren.push(prchild);
	      prchild.parent = this;

	      while (prchild != endmostChildren[1]) {
	        var swap = prchild;
	        prchild = prchild.immediateSiblings.getOther(prevNode);
	        prevNode = swap;
	        prchildren.push(prchild);
	        prchild.parent = this;
	      }

	      for (var _i2 = 0, _prchildren = prchildren; _i2 < _prchildren.length; _i2++) {
	        var child = _prchildren[_i2];
	        this.addChild(child, false);
	      }

	      this.endMostChildren.add(prchildren[0]);
	      this.endMostChildren.add(prchildren[prchildren.length - 1]);
	    }
	  }, {
	    key: "getMaximalConsecutiveBlockedSiblings",
	    value: function getMaximalConsecutiveBlockedSiblings() {
	      var blockedSiblings = [];

	      for (var i = 0; i < this.immediateSiblings.count; i++) {
	        var previousNode = this;
	        var currentNode = this.immediateSiblings.get(i);

	        while (currentNode != null && (currentNode.blocked || currentNode.type == NodeType.directionIndicator)) {
	          if (!(currentNode.type == NodeType.directionIndicator)) blockedSiblings.push(currentNode);
	          var nextNode = currentNode.immediateSiblings.getOther(previousNode);
	          previousNode = currentNode;
	          currentNode = nextNode;
	        }
	      }

	      return blockedSiblings;
	    }
	  }, {
	    key: "markBlocked",
	    value: function markBlocked() {
	      this.blocked = true;
	    }
	  }, {
	    key: "markUnblocked",
	    value: function markUnblocked() {
	      this.blocked = false;
	    }
	  }, {
	    key: "markQueued",
	    value: function markQueued() {
	      this.queued = true;
	    }
	  }, {
	    key: "fullChildrenAreAdjacent",
	    value: function fullChildrenAreAdjacent() {
	      if (this.fullChildren == 0) return true;
	      var currentChild = null;
	      var fullCount = 1;

	      for (var i = 0; i < this.fullChildrenList.immediateSiblings.count; i++) {
	        currentChild = this.fullChildrenList.immediateSiblings.get(i);
	        var previousChild = this.fullChildrenList;

	        while (fullCount < this.fullChildren && currentChild != null && (currentChild.label == NodeLabel.full || currentChild.type == NodeType.directionIndicator)) {
	          if (!(currentChild.type == NodeType.directionIndicator)) fullCount++;
	          var nextChild = currentChild.immediateSiblings.getOther(previousChild);
	          previousChild = currentChild;
	          currentChild = nextChild;
	        }
	      }

	      return fullCount == this.fullChildren;
	    }
	  }, {
	    key: "fullChildrenAreAdjacentTo",
	    value: function fullChildrenAreAdjacentTo(node) {
	      if (this.fullChildren == 0) return true;
	      return this.fullChildrenAreAdjacent() && (node.immediateSiblings.get(0) != null && node.immediateSiblings.get(0).checkLabelDirected(node, NodeLabel.full) || node.immediateSiblings.get(1) != null && node.immediateSiblings.get(1).checkLabelDirected(node, NodeLabel.full));
	    }
	  }, {
	    key: "fullChildrenAreEndMost",
	    value: function fullChildrenAreEndMost() {
	      if (this.fullChildren == 0) return true;
	      if (!this.fullChildrenAreAdjacent()) return false;

	      for (var i = 0; i < this.endMostChildren.count; i++) {
	        if (this.pseudoRoot) {
	          var endNode = this.endMostChildren.get(i);

	          if (endNode.immediateSiblings.get(0) != null && endNode.immediateSiblings.get(0).parent != this) {
	            endNode = endNode.immediateSiblings.get(0);
	          } else if (endNode.immediateSiblings.get(1) != null && endNode.immediateSiblings.get(1).parent != this) {
	            endNode = endNode.immediateSiblings.get(1);
	          }

	          if (this.endMostChildren.get(i).checkLabelDirected(endNode, NodeLabel.full)) return true;
	        } else {
	          if (this.endMostChildren.get(i).checkLabelDirected(null, NodeLabel.full)) return true;
	        }
	      }

	      return false;
	    }
	  }, {
	    key: "partialChildrenAtEnds",
	    value: function partialChildrenAtEnds() {
	      if (this.partialChildren == 0) return true;

	      if (this.partialChildren == 1) {
	        for (var i = 0; i < this.endMostChildren.count; i++) {
	          if (this.pseudoRoot) {
	            var endNode = this.endMostChildren.get(i);

	            if (endNode.immediateSiblings.get(0) != null && endNode.immediateSiblings.get(0).parent != this) {
	              endNode = endNode.immediateSiblings.get(0);
	            } else if (endNode.immediateSiblings.get(1) != null && endNode.immediateSiblings.get(1).parent != this) {
	              endNode = endNode.immediateSiblings.get(1);
	            }

	            if (this.endMostChildren.get(i).checkLabelDirected(endNode, NodeLabel.partial)) return true;
	          } else {
	            if (this.endMostChildren.get(i).checkLabelDirected(null, NodeLabel.partial)) return true;
	          }
	        }

	        return false;
	      }

	      for (var _i3 = 0; _i3 < this.endMostChildren.count; _i3++) {
	        if (this.pseudoRoot) {
	          var _endNode = this.endMostChildren.get(_i3);

	          if (_endNode.immediateSiblings.get(0) != null && _endNode.immediateSiblings.get(0).parent != this) {
	            _endNode = _endNode.immediateSiblings.get(0);
	          } else if (_endNode.immediateSiblings.get(1) != null && _endNode.immediateSiblings.get(1).parent != this) {
	            _endNode = _endNode.immediateSiblings.get(1);
	          }

	          if (!this.endMostChildren.get(_i3).checkLabelDirected(_endNode, NodeLabel.partial)) return false;
	        } else {
	          if (!this.endMostChildren.get(_i3).checkLabelDirected(null, NodeLabel.partial)) return false;
	        }
	      }

	      return true;
	    }
	  }, {
	    key: "endMostChildrenAreEmptyOrPartial",
	    value: function endMostChildrenAreEmptyOrPartial() {
	      for (var i = 0; i < this.endMostChildren.count; i++) {
	        if (this.endMostChildren.get(i).checkLabelDirected(null, NodeLabel.full)) return false;
	      }

	      return true;
	    }
	  }, {
	    key: "childrenAreFull",
	    value: function childrenAreFull() {
	      if (this.type == NodeType.qNode) {
	        var countFullEndMost = 0;

	        for (var i = 0; i < this.endMostChildren.count; i++) {
	          if (this.endMostChildren.get(i).checkLabelDirected(null, NodeLabel.full)) countFullEndMost++;
	        }

	        return countFullEndMost == this.endMostChildren.count && this.fullChildrenAreAdjacent();
	      }

	      return this.fullChildren == this.childCount;
	    }
	  }, {
	    key: "twoChildrenLeft",
	    value: function twoChildrenLeft() {
	      if (this.endMostChildren.count == 2) return this.endMostChildren.get(0).immediateSiblings.get(0) == this.endMostChildren.get(1);
	      return false;
	    }
	  }, {
	    key: "getPartialChild",
	    value: function getPartialChild(index) {
	      if (index == 0) return this.partialChildrenList;
	      if (index == 1) return this.partialChildrenList.partialRight;
	      return null;
	    }
	  }, {
	    key: "getFirstFullChild",
	    value: function getFirstFullChild() {
	      return this.fullChildrenList;
	    }
	  }, {
	    key: "getFirstEmptyChild",
	    value: function getFirstEmptyChild() {
	      var child = this.circularLink;

	      do {
	        if (child.label == NodeLabel.empty) break;
	        child = child.right;
	      } while (child != this.circularLink);

	      return child;
	    }
	  }, {
	    key: "addToFullList",
	    value: function addToFullList(node) {
	      this.fullChildren++;
	      node.fullLeft = null;
	      node.fullRight = null;

	      if (this.fullChildrenList == null) {
	        this.fullChildrenList = node;
	        this.fullChildrenList.fullLeft = this.fullChildrenList;
	        this.fullChildrenList.fullRight = this.fullChildrenList;
	      } else {
	        node.fullLeft = this.fullChildrenList.fullLeft;
	        node.fullLeft.fullRight = node;
	        this.fullChildrenList.fullLeft = node;
	        node.fullRight = this.fullChildrenList;
	        this.fullChildrenList = node;
	      }
	    }
	  }, {
	    key: "removeFromFullList",
	    value: function removeFromFullList(node) {
	      this.fullChildren--;

	      if (node.fullRight == node) {
	        node.fullRight = null;
	        node.fullLeft = null;
	        this.fullChildrenList = null;
	      } else {
	        if (node == this.fullChildrenList) {
	          this.fullChildrenList = this.fullChildrenList.fullRight;
	        }

	        node.fullRight.fullLeft = node.fullLeft;
	        node.fullLeft.fullRight = node.fullRight;
	        node.fullLeft = null;
	        node.fullRight = null;
	      }
	    }
	  }, {
	    key: "addToPartialList",
	    value: function addToPartialList(node) {
	      this.partialChildren++;
	      node.partialLeft = null;
	      node.partialRight = null;

	      if (this.partialChildrenList == null) {
	        this.partialChildrenList = node;
	        this.partialChildrenList.partialLeft = this.partialChildrenList;
	        this.partialChildrenList.partialRight = this.partialChildrenList;
	      } else {
	        node.partialLeft = this.partialChildrenList.partialLeft;
	        node.partialLeft.partialRight = node;
	        this.partialChildrenList.partialLeft = node;
	        node.partialRight = this.partialChildrenList;
	        this.partialChildrenList = node;
	      }
	    }
	  }, {
	    key: "removeFromPartialList",
	    value: function removeFromPartialList(node) {
	      this.partialChildren--;

	      if (node.partialRight == node) {
	        node.partialRight = null;
	        node.partialLeft = null;
	        this.partialChildrenList = null;
	      } else {
	        if (node == this.partialChildrenList) {
	          this.partialChildrenList = this.partialChildrenList.partialRight;
	        }

	        node.partialRight.partialLeft = node.partialLeft;
	        node.partialLeft.partialRight = node.partialRight;
	        node.partialLeft = null;
	        node.partialRight = null;
	      }
	    }
	  }, {
	    key: "addChildToPNode",
	    value: function addChildToPNode(node) {
	      node.parent = this;
	      this.childCount++;
	      node.left = null;
	      node.right = null;
	      node.immediateSiblings = null;

	      if (this.circularLink == null) {
	        this.circularLink = node;
	        this.circularLink.left = this.circularLink;
	        this.circularLink.right = this.circularLink;
	      } else {
	        node.left = this.circularLink.left;
	        node.left.right = node;
	        this.circularLink.left = node;
	        node.right = this.circularLink;
	        this.circularLink = node;
	      }
	    }
	  }, {
	    key: "removeChildFromPNode",
	    value: function removeChildFromPNode(node) {
	      node.parent = null;
	      this.childCount--;

	      if (node == this.circularLink) {
	        if (node.right == node) {
	          node.right = null;
	          node.left = null;
	          this.circularLink = null;
	        } else {
	          this.circularLink = this.circularLink.right;
	          node.right.left = node.left;
	          node.left.right = node.right;
	          node.left = null;
	          node.right = null;
	        }
	      } else {
	        node.right.left = node.left;
	        node.left.right = node.right;
	        node.left = null;
	        node.right = null;
	      }
	    }
	  }, {
	    key: "addChildToQNode",
	    value: function addChildToQNode(node) {
	      node.parent = this;
	      var sibling = null;

	      if (node.immediateSiblings != null) {
	        if (node.immediateSiblings.get(0) != null && this.endMostChildren.contains(node.immediateSiblings.get(0))) {
	          sibling = node.immediateSiblings.get(0);
	        } else if (node.immediateSiblings.get(1) != null && this.endMostChildren.contains(node.immediateSiblings.get(1))) {
	          sibling = node.immediateSiblings.get(1);
	        }
	      } else {
	        node.immediateSiblings = new PQTree.NodePair();
	      }

	      if (sibling == null) {
	        for (var i = 0; i < this.endMostChildren.count; i++) {
	          if (this.endMostChildren.get(i).label == node.label) {
	            sibling = this.endMostChildren.get(i);
	            break;
	          }

	          if (this.endMostChildren.get(i).label == NodeLabel.full && node.label == NodeLabel.partial) {
	            sibling = this.endMostChildren.get(i);
	            break;
	          }

	          if (this.endMostChildren.get(i).label == NodeLabel.partial && node.label == NodeLabel.full) {
	            sibling = this.endMostChildren.get(i);
	            break;
	          }
	        }
	      }

	      if (sibling == null && this.endMostChildren.count > 0) {
	        sibling = this.endMostChildren.get(0);
	      }

	      if (sibling != null) {
	        if (this.endMostChildren.count > 1) {
	          this.endMostChildren.remove(sibling);
	        }

	        this.endMostChildren.add(node);
	        sibling.immediateSiblings.add(node);
	        node.immediateSiblings.add(sibling);
	      } else {
	        this.endMostChildren.add(node);
	      }
	    }
	  }, {
	    key: "removeChildFromQNode",
	    value: function removeChildFromQNode(node) {
	      node.parent = null;

	      if (node.immediateSiblings.get(1) == null) {
	        this.endMostChildren.remove(node);

	        if (node.immediateSiblings.get(0) != null) {
	          if (!this.endMostChildren.contains(node.immediateSiblings.get(0))) {
	            this.endMostChildren.add(node.immediateSiblings.get(0));
	          }

	          node.immediateSiblings.get(0).immediateSiblings.remove(node);
	          node.immediateSiblings = null;
	        }
	      } else {
	        node.immediateSiblings.get(0).immediateSiblings.remove(node);
	        node.immediateSiblings.get(1).immediateSiblings.remove(node);
	        node.immediateSiblings = null;
	      }
	    }
	  }, {
	    key: "addChildToPseudoRoot",
	    value: function addChildToPseudoRoot(node) {
	      node.parent = this;

	      if (this.circularLink == null) {
	        this.circularLink = node;
	      }

	      if (node.immediateSiblings != null && node.immediateSiblings.count == 2) {
	        if (!(node.immediateSiblings.get(0).parent == this && node.immediateSiblings.get(1).parent == this)) {
	          this.endMostChildren.add(node);
	        }
	      }
	    }
	  }, {
	    key: "addChild",
	    value: function addChild(node, updateTree) {
	      if (typeof updateTree == "undefined") updateTree = true;
	      if (node.label == NodeLabel.full) this.addToFullList(node);else if (node.label == NodeLabel.partial) this.addToPartialList(node);
	      if (!updateTree) return;
	      if (this.type == NodeType.pNode) this.addChildToPNode(node);else if (this.type == NodeType.qNode && !this.pseudoRoot) this.addChildToQNode(node);else if (this.type == NodeType.qNode && this.pseudoRoot) this.addChildToPseudoRoot(node);
	    }
	  }, {
	    key: "removeChild",
	    value: function removeChild(node, updateTree) {
	      if (typeof updateTree == "undefined") updateTree = true;
	      if (node.label == NodeLabel.full) this.removeFromFullList(node);else if (node.label == NodeLabel.partial) this.removeFromPartialList(node);
	      if (!updateTree) return;
	      if (this.type == NodeType.pNode) this.removeChildFromPNode(node);else if (this.type == NodeType.qNode) this.removeChildFromQNode(node);
	    }
	  }, {
	    key: "replaceChild",
	    value: function replaceChild(node, newNode) {
	      if (this.type == NodeType.qNode) {
	        newNode.immediateSiblings = node.immediateSiblings;
	        if (node.immediateSiblings.get(0) != null) node.immediateSiblings.get(0).immediateSiblings.replace(node, newNode);
	        if (node.immediateSiblings.get(1) != null) node.immediateSiblings.get(1).immediateSiblings.replace(node, newNode);
	        if (this.endMostChildren.remove(node)) this.endMostChildren.add(newNode);
	      } else {
	        newNode.left = node.left;
	        if (node.left != null) node.left.right = newNode;
	        newNode.right = node.right;
	        if (node.right != null) node.right.left = newNode;
	      }

	      newNode.parent = this;
	      this.removeChild(node, false);
	      this.addChild(newNode, false);
	      if (this.circularLink == node) this.circularLink = newNode;
	      node.parent = null;
	      node.immediateSiblings = null;
	      node.left = null;
	      node.right = null;
	      node.fullLeft = null;
	      node.fullRight = null;
	      node.partialLeft = null;
	      node.partialRight = null;
	    } //
	    // Should be called on a Q node.
	    //

	  }, {
	    key: "getPertinentNeighbor",
	    value: function getPertinentNeighbor(si) {
	      var node = this.immediateSiblings.get(si);
	      if (node == null) return null;
	      if (node.checkLabelDirected(this, NodeLabel.full) || node.checkLabelDirected(this, NodeLabel.partial)) return node;
	      return null;
	    } //
	    // Should be called on a Q node.
	    //

	  }, {
	    key: "getEmptyNeighbor",
	    value: function getEmptyNeighbor(si) {
	      var node = this.immediateSiblings.get(si);
	      if (node == null) return null;
	      if (node.checkLabelDirected(this, NodeLabel.empty)) return node;
	      return null;
	    } //
	    // Should be called on a Q node.
	    //

	  }, {
	    key: "getEndMostChild",
	    value: function getEndMostChild(nodeLabel) {
	      var child = this.endMostChildren.get(0);
	      if (child.checkLabelDirected(null, nodeLabel)) return child;

	      if (this.endMostChildren.count > 1) {
	        child = this.endMostChildren.get(1);
	        if (child.checkLabelDirected(null, nodeLabel)) return child;
	      }

	      return null;
	    } //
	    // Should be called on a Q node with a partial Q node as argument.
	    //

	  }, {
	    key: "absorbPartialChild",
	    value: function absorbPartialChild(qNode) {
	      if (qNode.type != NodeType.qNode) return;
	      if (qNode.label != NodeLabel.partial) return;
	      var fullConnectChild = qNode.getPertinentNeighbor(0) || qNode.getPertinentNeighbor(1);
	      var emptyConnectChild = qNode.getEmptyNeighbor(0) || qNode.getEmptyNeighbor(1);
	      var fullJoinChild = qNode.getEndMostChild(NodeLabel.full);
	      var emptyJoinChild = qNode.getEndMostChild(NodeLabel.empty);

	      if (fullConnectChild == null) {
	        this.endMostChildren.remove(qNode);
	        fullJoinChild.parent = this;
	        this.endMostChildren.add(fullJoinChild);
	      } else {
	        fullJoinChild.immediateSiblings.add(fullConnectChild);
	        fullConnectChild.immediateSiblings.replace(qNode, fullJoinChild);
	      }

	      if (emptyConnectChild == null) {
	        this.endMostChildren.remove(qNode);
	        emptyJoinChild.parent = this;
	        this.endMostChildren.add(emptyJoinChild);
	      } else {
	        emptyJoinChild.immediateSiblings.add(emptyConnectChild);
	        emptyConnectChild.immediateSiblings.replace(qNode, emptyJoinChild);
	      }

	      if (qNode.fullChildren > 0) {
	        var node = qNode.fullChildrenList;

	        do {
	          var nextFull = node.fullRight;
	          qNode.removeChild(node, false);
	          this.addChild(node, false);
	          node.parent = this;
	          if (nextFull == node) break;
	          node = nextFull;
	        } while (qNode.fullChildrenList != null);
	      }

	      this.removeChild(qNode, false);
	      qNode.destroy();
	    } //
	    // Should be called on a Q-node.
	    //

	  }, {
	    key: "replaceFullChildrenWith",
	    value: function replaceFullChildrenWith(node) {
	      if (this.fullChildren == 0) return;
	      var newSiblings = [];
	      var fullLeavesStart = this.getFullLeavesFrom();
	      if (fullLeavesStart != null) newSiblings.push(fullLeavesStart);
	      var fullLeavesEnd = this.getFullLeavesTo();
	      if (fullLeavesEnd != null) newSiblings.push(fullLeavesEnd);

	      if (newSiblings.length == 0) {
	        this.endMostChildren = new PQTree.NodePair();
	        this.endMostChildren.add(node);
	      } else if (newSiblings.length == 1) {
	        for (var i = 0; i < this.endMostChildren.count; i++) {
	          var endNode = null;

	          if (this.pseudoRoot) {
	            endNode = this.endMostChildren.get(i);
	            var siblings = endNode.immediateSiblings;
	            if (siblings.get(0) != null && siblings.get(0).parent != this) endNode = siblings.get(0);else if (siblings.get(1) != null && siblings.get(1).parent != this) endNode = siblings.get(1);
	          }

	          if (this.endMostChildren.get(i).checkLabelDirected(endNode, NodeLabel.full)) {
	            this.endMostChildren.removeAt(i);
	            break;
	          }
	        }

	        this.endMostChildren.add(node);
	      }

	      node.immediateSiblings = newSiblings.length > 0 ? new PQTree.NodePair() : null;

	      for (var _i4 = 0; _i4 < newSiblings.length; _i4++) {
	        var current = newSiblings[_i4];
	        var _siblings = current.immediateSiblings;

	        for (var j = 0; j <= 1; ++j) {
	          if (_siblings.get(j) != null && _siblings.get(j).checkLabelDirected(current, NodeLabel.full)) {
	            _siblings.replace(_siblings.get(j), node);

	            node.immediateSiblings.add(current);
	            break;
	          }
	        }
	      }

	      node.parent = this;

	      while (this.fullChildrenList != null) {
	        var exFull = this.fullChildrenList;
	        this.removeChild(exFull, false);
	        exFull._label = NodeLabel.empty;
	      }
	    }
	  }, {
	    key: "becomeChild",
	    value: function becomeChild(theChild) {
	      this.circularLink = theChild.circularLink;
	      this.fullChildrenList = theChild.fullChildrenList;
	      this.partialChildrenList = theChild.partialChildrenList;
	      this.endMostChildren = theChild.endMostChildren;
	      this.childCount = theChild.childCount;
	      this.fullChildren = theChild.fullChildren;
	      this.partialChildren = theChild.partialChildren;
	      this.pertinentChildCount = theChild.pertinentChildCount;
	      this.pertinentLeafCount = theChild.pertinentLeafCount;
	      this._type = theChild.type;
	      this.data = theChild.data;
	      this.destroyed = theChild.destroyed;
	      this.pseudoRoot = theChild.pseudoRoot;

	      if (this.type == NodeType.qNode) {
	        for (var i = 0; i < this.endMostChildren.count; i++) {
	          this.endMostChildren.get(i).parent = this;
	        }

	        if (this.fullChildren > 0) {
	          var currentNode = this.fullChildrenList;

	          do {
	            var nextNode = currentNode.fullRight;
	            currentNode.parent = this;
	            if (nextNode != currentNode) currentNode = nextNode;else break;
	          } while (currentNode != this.fullChildrenList);
	        }
	      }

	      theChild.destroy();
	    }
	  }, {
	    key: "moveFullChildrenTo",
	    value: function moveFullChildrenTo(newParent) {
	      if (this.fullChildren > 0) {
	        if (this.type == NodeType.pNode) {
	          var currentNode = this.fullChildrenList;

	          do {
	            var nextNode = currentNode.fullRight;
	            this.removeChild(currentNode);
	            newParent.addChild(currentNode);
	            currentNode = nextNode;
	          } while (this.fullChildrenList != null);
	        }

	        if (this.type == NodeType.qNode) {
	          var _currentNode = this.fullChildrenList;

	          do {
	            var _nextNode = _currentNode.fullRight;
	            this.removeChild(_currentNode, false);
	            newParent.addChild(_currentNode, false);
	            _currentNode.parent = newParent;
	            if (_nextNode != _currentNode) _currentNode = _nextNode;else break;
	          } while (this.fullChildrenList != null);
	        }
	      }
	    }
	  }, {
	    key: "checkLabelDirected",
	    value: function checkLabelDirected(node, nodeLabel) {
	      if (this.type != NodeType.directionIndicator) return this.label == nodeLabel;
	      var sibling = this.immediateSiblings.getOther(node);
	      return sibling != null && sibling.checkLabelDirected(this, nodeLabel);
	    }
	  }, {
	    key: "hasChildren",
	    value: function hasChildren() {
	      if (this.type == NodeType.pNode) return this.childCount > 0;
	      if (this.type == NodeType.qNode) return this.endMostChildren.count > 0;
	      return false;
	    } // must be called on a Q node

	  }, {
	    key: "getEndmostLeaves",
	    value: function getEndmostLeaves() {
	      return [this.endMostChildren.get(0).getLeaf(), this.endMostChildren.get(1).getLeaf()];
	    }
	  }, {
	    key: "getAllNodes",
	    value: function getAllNodes(list, nodeType) {
	      if (this.type == nodeType) list.push(this);

	      if (this.type == NodeType.pNode) {
	        if (this.hasChildren()) {
	          var child = this.circularLink;

	          do {
	            child.getAllNodes(list, nodeType);
	            child = child.right;
	          } while (child != this.circularLink);
	        }
	      }

	      if (this.type == NodeType.qNode) {
	        var _iterator7 = _createForOfIteratorHelper(this.getQChildren()),
	            _step7;

	        try {
	          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	            var _child = _step7.value;

	            _child.getAllNodes(list, nodeType);
	          }
	        } catch (err) {
	          _iterator7.e(err);
	        } finally {
	          _iterator7.f();
	        }
	      }
	    }
	  }, {
	    key: "getQChildren",
	    value: function getQChildren() {
	      var list = [];

	      if (this.hasChildren()) {
	        var previousNode = null;
	        var child = this.endMostChildren.get(0);
	        var lastNode = null;

	        if (this.pseudoRoot) {
	          if (child.immediateSiblings.get(0) != null && child.immediateSiblings.get(0).parent != this) {
	            previousNode = child.immediateSiblings.get(0);
	          } else if (child.immediateSiblings.get(1) != null && child.immediateSiblings.get(1).parent != this) {
	            previousNode = child.immediateSiblings.get(1);
	          }

	          if (this.endMostChildren.count > 1) {
	            var tempNode = this.endMostChildren.get(1);

	            if (tempNode.immediateSiblings.get(0) != null && tempNode.immediateSiblings.get(0).parent != this) {
	              lastNode = tempNode.immediateSiblings.get(0);
	            } else if (tempNode.immediateSiblings.get(1) != null && tempNode.immediateSiblings.get(1).parent != this) {
	              lastNode = tempNode.immediateSiblings.get(1);
	            }
	          }
	        }

	        do {
	          list.push(child);
	          var nextNode = child.immediateSiblings.getOther(previousNode);
	          previousNode = child;
	          child = nextNode;
	        } while (child != lastNode);
	      }

	      return list;
	    }
	  }, {
	    key: "getLeaf",
	    value: function getLeaf() {
	      if (this.children == 0) return this;
	      if (this.type == NodeType.pNode) return this.circularLink.getLeaf();
	      if (this.type == NodeType.qNode) return this.endMostChildren.get(0);
	      return null;
	    }
	  }, {
	    key: "siblingOf",
	    value: function siblingOf(node) {
	      if (this.immediateSiblings.contains(node) && node.immediateSiblings.contains(this)) return true;
	      if (this.immediateSiblings.get(0) != null && this.immediateSiblings.get(0).type == NodeType.directionIndicator && this.immediateSiblings.get(0).immediateSiblings.getOther(this) == node) return true;
	      if (this.immediateSiblings.get(1) != null && this.immediateSiblings.get(1).Type == NodeType.directionIndicator && this.immediateSiblings.get(1).immediateSiblings.getOther(this) == node) return true;
	      return false;
	    }
	  }, {
	    key: "getFullLeavesFrom",
	    value: function getFullLeavesFrom() {
	      var fullChild = this.fullChildrenList;
	      var prevFullChild = null;
	      var firstFullChild = null;

	      do {
	        if (fullChild.immediateSiblings.get(0) == null || fullChild.immediateSiblings.get(0) != null && !fullChild.immediateSiblings.get(0).checkLabelDirected(fullChild, NodeLabel.full)) {
	          prevFullChild = fullChild.immediateSiblings.get(0);
	          firstFullChild = fullChild;
	          break;
	        }

	        if (fullChild.immediateSiblings.get(1) == null || fullChild.immediateSiblings.get(1) != null && !fullChild.immediateSiblings.get(1).checkLabelDirected(fullChild, NodeLabel.full)) {
	          prevFullChild = fullChild.immediateSiblings.get(1);
	          firstFullChild = fullChild;
	          break;
	        }

	        fullChild = fullChild.fullRight;
	      } while (fullChild != this.fullChildrenList);

	      if (prevFullChild != null && prevFullChild.type == NodeType.directionIndicator) {
	        var nextNode = prevFullChild;
	        var prevNode = firstFullChild;

	        while (nextNode != null && nextNode.type == NodeType.directionIndicator) {
	          var tempNode = nextNode;
	          nextNode = nextNode.immediateSiblings.getOther(prevNode);
	          prevNode = tempNode;
	        }

	        prevFullChild = nextNode;
	      }

	      return prevFullChild;
	    }
	  }, {
	    key: "getFullLeavesTo",
	    value: function getFullLeavesTo() {
	      var prevFullChild = this.getFullLeavesFrom();
	      var nextFullChild = null;
	      var fullChild = null;
	      var tempFullChild = null;

	      if (prevFullChild != null) {
	        if (prevFullChild.immediateSiblings.get(0) != null && prevFullChild.immediateSiblings.get(0).checkLabelDirected(prevFullChild, NodeLabel.full)) {
	          fullChild = prevFullChild.immediateSiblings.get(0);
	        } else if (prevFullChild.immediateSiblings.get(1) != null && prevFullChild.immediateSiblings.get(1).checkLabelDirected(prevFullChild, NodeLabel.full)) {
	          fullChild = prevFullChild.immediateSiblings.get(1);
	        }

	        nextFullChild = fullChild;
	        var aPrevFullChild = prevFullChild;

	        do {
	          tempFullChild = nextFullChild;
	          nextFullChild = nextFullChild.immediateSiblings.getOther(aPrevFullChild);
	          aPrevFullChild = tempFullChild;
	        } while (nextFullChild != null && (nextFullChild.checkLabelDirected(aPrevFullChild, NodeLabel.full) || nextFullChild.type == NodeType.directionIndicator));
	      } else {
	        fullChild = this.fullChildrenList;

	        do {
	          if (fullChild.immediateSiblings.get(0) != null && !fullChild.immediateSiblings.get(0).checkLabelDirected(fullChild, NodeLabel.full)) {
	            nextFullChild = fullChild.immediateSiblings.get(0);
	            prevFullChild = fullChild;
	            break;
	          }

	          if (fullChild.immediateSiblings.get(1) != null && !fullChild.immediateSiblings.get(1).checkLabelDirected(fullChild, NodeLabel.full)) {
	            nextFullChild = fullChild.immediateSiblings.get(1);
	            prevFullChild = fullChild;
	            break;
	          }

	          fullChild = fullChild.fullRight;
	        } while (fullChild != this.fullChildrenList);

	        if (nextFullChild != null && nextFullChild.type == NodeType.directionIndicator) {
	          do {
	            tempFullChild = nextFullChild;
	            nextFullChild = nextFullChild.immediateSiblings.getOther(prevFullChild);
	            prevFullChild = tempFullChild;
	          } while (nextFullChild != null && nextFullChild.type == NodeType.directionIndicator);
	        }
	      }

	      return nextFullChild;
	    }
	  }, {
	    key: "getFullLeaves",
	    value: function getFullLeaves() {
	      var fullLeaves = [];
	      var subLeaves = null;

	      if (this.type == NodeType.qNode) {
	        if (this.hasChildren()) {
	          var firstFullChild = null;
	          var fullChild = this.fullChildrenList;
	          var prevFullChild = null;

	          do {
	            if (fullChild.immediateSiblings.get(0) == null || fullChild.immediateSiblings.get(0) != null && !fullChild.immediateSiblings.get(0).checkLabelDirected(fullChild, NodeLabel.full)) {
	              prevFullChild = fullChild.immediateSiblings.get(0);
	              firstFullChild = fullChild;
	              break;
	            }

	            if (fullChild.immediateSiblings.get(1) == null || fullChild.immediateSiblings.get(1) != null && !fullChild.immediateSiblings.get(1).checkLabelDirected(fullChild, NodeLabel.full)) {
	              prevFullChild = fullChild.immediateSiblings.get(1);
	              firstFullChild = fullChild;
	              break;
	            }

	            fullChild = fullChild.fullRight;
	          } while (fullChild != this.fullChildrenList);

	          if (prevFullChild != null && prevFullChild.type == NodeType.directionIndicator) {
	            var directedNodes = [];
	            var nextNode = prevFullChild;
	            var prevNode = firstFullChild;

	            while (nextNode != null && nextNode.type == NodeType.directionIndicator) {
	              if (prevNode == nextNode.direction) nextNode.readInReverseDirection = false;else if (nextNode.immediateSiblings.getOther(prevNode) == nextNode.direction) nextNode.readInReverseDirection = true;
	              directedNodes.push(nextNode);
	              var tempNode = nextNode;
	              nextNode = nextNode.immediateSiblings.getOther(prevNode);
	              prevNode = tempNode;
	            }

	            for (var i = directedNodes.length; i > 0; i--) {
	              fullLeaves.push(directedNodes[i - 1]);
	            }
	          }

	          fullChild = firstFullChild;

	          do {
	            if (fullChild.type == NodeType.directionIndicator) {
	              if (prevFullChild == fullChild.direction) fullChild.readInReverseDirection = true;else if (fullChild.immediateSiblings.getOther(prevFullChild) == fullChild.direction) fullChild.readInReverseDirection = false;
	            }

	            subLeaves = fullChild.getFullLeaves();
	            fullLeaves.push.apply(fullLeaves, _toConsumableArray(subLeaves));
	            var tempFullChild = fullChild;
	            fullChild = fullChild.immediateSiblings.getOther(prevFullChild);
	            prevFullChild = tempFullChild;
	          } while (fullChild != null && (fullChild.checkLabelDirected(prevFullChild, NodeLabel.full) || fullChild.type == NodeType.directionIndicator));
	        }
	      } else {
	        if (this.hasChildren()) {
	          var _fullChild = this.fullChildrenList;

	          do {
	            subLeaves = _fullChild.getFullLeaves();
	            fullLeaves.push.apply(fullLeaves, _toConsumableArray(subLeaves));
	            _fullChild = _fullChild.fullRight;
	          } while (_fullChild != this.fullChildrenList);
	        } else {
	          fullLeaves.push(this);
	        }
	      }

	      return fullLeaves;
	    }
	  }, {
	    key: "type",
	    get: function get() {
	      return this._type;
	    },
	    set: function set(value) {
	      if (this._type != value) {
	        if (value == NodeType.qNode) {
	          this.endMostChildren = new PQTree.NodePair();
	        }

	        if (value == NodeType.pNode) {
	          var endMost1 = this.endMostChildren.get(0);
	          var endMost2 = this.endMostChildren.get(1);
	          this._type = NodeType.pNode;
	          this.circularLink = endMost1;
	          this.childCount = 2;
	          endMost1.immediateSiblings = null;
	          endMost1.left = endMost2;
	          endMost1.right = endMost2;
	          endMost2.immediateSiblings = null;
	          endMost2.left = endMost1;
	          endMost2.right = endMost1;
	          this.endMostChildren = null;
	        }

	        this._type = value;
	      }
	    }
	  }, {
	    key: "nextPSibling",
	    get: function get() {
	      return this.right;
	    }
	  }, {
	    key: "childLink",
	    get: function get() {
	      return this.circularLink;
	    }
	  }, {
	    key: "children",
	    get: function get() {
	      return this.childCount;
	    }
	  }, {
	    key: "emptyChildren",
	    get: function get() {
	      return this.childCount - this.fullChildren - this.partialChildren;
	    }
	  }, {
	    key: "label",
	    get: function get() {
	      return this._label;
	    },
	    set: function set(value) {
	      if (this._label != value) {
	        if (this.parent != null) this.parent.removeChild(this, false);
	        this._label = value;
	        if (this.parent != null) this.parent.addChild(this, false);
	      }
	    }
	  }, {
	    key: "unmarked",
	    get: function get() {
	      return !this.blocked && !this.queued;
	    }
	  }, {
	    key: "direction",
	    get: function get() {
	      return this.immediateSiblings.direction;
	    },
	    set: function set(value) {
	      if (this.immediateSiblings.contains(value)) this.immediateSiblings.direction = value;
	    }
	  }]);

	  return _class;
	}();

	PQTree.NodePair = /*#__PURE__*/function () {
	  function _class2(directionIndex) {
	    _classCallCheck(this, _class2);

	    this.nodes = [];
	    this.trackDirection = false;

	    if (typeof directionIndex != "undefined") {
	      this.trackDirection = true;
	      this.directedTowardsIndex = directionIndex;
	    }
	  }

	  _createClass(_class2, [{
	    key: "add",
	    value: function add(node) {
	      if (this.nodes.length < 2) this.nodes.push(node);
	      if (this.trackDirection && this.directedTowardsIndex == -1) this.directedTowardsIndex = this.indexOf(node);
	    }
	  }, {
	    key: "remove",
	    value: function remove(node) {
	      if (this.trackDirection) {
	        if (this.directedTowardsIndex == 1 && this.indexOf(node) == 0) this.directedTowardsIndex = 0;else if (this.indexOf(node) == this.directedTowardsIndex) this.directedTowardsIndex = -1;
	      }

	      var index = this.nodes.indexOf(node);

	      if (index > -1) {
	        this.nodes.splice(index, 1);
	        return true;
	      } else {
	        return false;
	      }
	    }
	  }, {
	    key: "removeAt",
	    value: function removeAt(index) {
	      if (index >= this.nodes.length) return false;
	      this.nodes.splice(index, 1);
	      return true;
	    }
	  }, {
	    key: "getOther",
	    value: function getOther(node) {
	      if (this.nodes.length == 1) {
	        if (node == null) return this.nodes[0];
	        if (node == this.nodes[0]) return null;
	      }

	      if (this.nodes.length == 2) {
	        if (node == this.nodes[0]) return this.nodes[1];
	        if (node == this.nodes[1]) return this.nodes[0];
	      }

	      return null;
	    }
	  }, {
	    key: "replace",
	    value: function replace(oldNode, newNode) {
	      for (var i = 0; i < this.nodes.length; ++i) {
	        if (this.nodes[i] == oldNode) {
	          this.nodes[i] = newNode;
	          break;
	        }
	      }
	    }
	  }, {
	    key: "indexOf",
	    value: function indexOf(node) {
	      return this.nodes.indexOf(node);
	    }
	  }, {
	    key: "contains",
	    value: function contains(node) {
	      return this.nodes.includes(node);
	    }
	  }, {
	    key: "get",
	    value: function get(index) {
	      if (index < this.nodes.length) return this.nodes[index];
	      return null;
	    }
	  }, {
	    key: "count",
	    get: function get() {
	      return this.nodes.length;
	    }
	  }, {
	    key: "direction",
	    get: function get() {
	      if (this.directedTowardsIndex == -1) return null;
	      return this.get(this.directedTowardsIndex);
	    },
	    set: function set(value) {
	      if (value == null) this.directedTowardsIndex = -1;else if (this.contains(value)) this.directedTowardsIndex = this.indexOf(value);else this.directedTowardsIndex = -1;
	    }
	  }]);

	  return _class2;
	}();

	var NodeType = {
	  pNode: 0,
	  qNode: 1,
	  directionIndicator: 2
	};
	var NodeLabel = {
	  empty: 0,
	  partial: 1,
	  full: 2
	};

	/**
	* @namespace MindFusion.Graphs
	*/
	var Face = /*#__PURE__*/function () {
	  function Face(prototype) {
	    _classCallCheck(this, Face);

	    if (prototype == null) this.edges = [];else this.edges = prototype.edges.slice();
	  }

	  _createClass(Face, [{
	    key: "incidentWith",
	    value: function incidentWith(v) {
	      var _iterator = _createForOfIteratorHelper(this.edges),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var e = _step.value;
	          if (e.incidentWith(v)) return true;
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      return false;
	    }
	  }, {
	    key: "adjacentTo",
	    value: function adjacentTo(face) {
	      var _iterator2 = _createForOfIteratorHelper(this.edges),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var e1 = _step2.value;

	          var _iterator3 = _createForOfIteratorHelper(face.edges),
	              _step3;

	          try {
	            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	              var e2 = _step3.value;
	              if (e1 == e2) return true;
	            }
	          } catch (err) {
	            _iterator3.e(err);
	          } finally {
	            _iterator3.f();
	          }
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      return false;
	    }
	  }, {
	    key: "getCommonEdge",
	    value: function getCommonEdge(face) {
	      var _iterator4 = _createForOfIteratorHelper(this.edges),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var e1 = _step4.value;

	          var _iterator5 = _createForOfIteratorHelper(face.edges),
	              _step5;

	          try {
	            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	              var e2 = _step5.value;
	              if (e1 == e2) return e1;
	            }
	          } catch (err) {
	            _iterator5.e(err);
	          } finally {
	            _iterator5.f();
	          }
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return null;
	    }
	  }, {
	    key: "degree",
	    get: function get() {
	      return this.edges.length;
	    }
	  }, {
	    key: "getVertices",
	    value: function getVertices() {
	      var vertices = new Set();

	      var _iterator6 = _createForOfIteratorHelper(this.edges),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var edge = _step6.value;
	          vertices.add(edge.origin);
	          vertices.add(edge.destination);
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      return vertices;
	    }
	  }, {
	    key: "enumVertices",
	    value: function enumVertices() {
	      var vertices = [];

	      for (var i = 0; i < this.edges.length; i++) {
	        var edge1 = this.edges[i];
	        var edge2 = this.edges[(i + 1) % this.edges.length];
	        var v = edge1.getCommonVertex(edge2);
	        vertices.push(v);
	      }

	      return vertices;
	    }
	  }, {
	    key: "isCycle",
	    value: function isCycle() {
	      for (var i = 0; i < this.edges.length; i++) {
	        var e1 = this.edges[i];
	        var e2 = this.edges[(i + 1) % this.edges.length];
	        if (e1.destination == e2.destination || e1.origin == e2.origin) return false;
	      }

	      return true;
	    }
	  }, {
	    key: "edgeFromVertex",
	    value: function edgeFromVertex(vertex) {
	      for (var i = 0; i < this.edges.length; i++) {
	        var e1 = this.edges[i];
	        var e2 = this.edges[(i + 1) % this.edges.length];
	        if (e1.incidentWith(vertex) && e2.incidentWith(vertex)) return e2;
	      }

	      return null;
	    }
	  }, {
	    key: "replaceEdge",
	    value: function replaceEdge(edge, replacement) {
	      var _this$edges;

	      var edgeIndex = this.edges.indexOf(edge);
	      if (edgeIndex == -1) return;
	      var nextIndex = (edgeIndex + 1) % this.edges.length;
	      var reverse = replacement[0].adjacentTo(this.edges[nextIndex]);

	      if (reverse) {
	        replacement = replacement.slice();
	        replacement.reverse();
	      }

	      (_this$edges = this.edges).splice.apply(_this$edges, [edgeIndex, 1].concat(_toConsumableArray(replacement)));
	    }
	  }, {
	    key: "bigAngles",
	    get: function get() {
	      if (this._bigAngles == null) this._bigAngles = [];
	      return this._bigAngles;
	    }
	  }]);

	  return Face;
	}();

	var Embedding = /*#__PURE__*/function () {
	  function Embedding(graph, copy, vertexCopyToOrigMap, edgeCopyToOrigMap) {
	    _classCallCheck(this, Embedding);

	    if (graph) {
	      this.graph = graph;
	      this.embedding = new Map();
	    }

	    if (copy) {
	      this.graph = copy.graph;
	      this.embedding = copy.embedding;
	    }

	    if (vertexCopyToOrigMap) {
	      this.embedding = new Map();

	      var _iterator = _createForOfIteratorHelper(copy.embedding.entries()),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var _step$value = _slicedToArray(_step.value, 2),
	              vertex = _step$value[0],
	              edges = _step$value[1];

	          var originalEdges = [];

	          var _iterator2 = _createForOfIteratorHelper(edges),
	              _step2;

	          try {
	            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	              var edge = _step2.value;
	              originalEdges.push(edgeCopyToOrigMap.get(edge));
	            }
	          } catch (err) {
	            _iterator2.e(err);
	          } finally {
	            _iterator2.f();
	          }

	          this.embedding.set(vertexCopyToOrigMap.get(vertex), originalEdges);
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }
	    }
	  }

	  _createClass(Embedding, [{
	    key: "addBlockEmbedding",
	    value: function addBlockEmbedding(block, blockEmbedding) {
	      var _iterator3 = _createForOfIteratorHelper(blockEmbedding.entries()),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var _step3$value = _slicedToArray(_step3.value, 2),
	              vertex = _step3$value[0],
	              edges = _step3$value[1];

	          var v = block.vertexCopyToOrigMap.get(vertex);
	          this.add(v);

	          var _iterator4 = _createForOfIteratorHelper(edges),
	              _step4;

	          try {
	            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	              var edgeCopy = _step4.value;
	              var e = block.edgeCopyToOrigMap.get(edgeCopy);
	              this.embedding.get(v).push(e);
	            }
	          } catch (err) {
	            _iterator4.e(err);
	          } finally {
	            _iterator4.f();
	          }
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }
	    }
	  }, {
	    key: "add",
	    value: function add(v) {
	      if (!this.embedding.has(v)) this.embedding.set(v, []);
	    }
	  }, {
	    key: "remove",
	    value: function remove(v) {
	      if (this.embedding.has(v)) {
	        var _iterator5 = _createForOfIteratorHelper(this.embedding.get(v)),
	            _step5;

	        try {
	          for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	            var e = _step5.value;
	            var w = e.getOtherEnd(v);
	            collections.Utils.remove(this.embedding.get(w), e);
	          }
	        } catch (err) {
	          _iterator5.e(err);
	        } finally {
	          _iterator5.f();
	        }

	        this.embedding.delete(v);
	      }
	    }
	  }, {
	    key: "getNextRightFaceEdge",
	    value: function getNextRightFaceEdge(e) {
	      var r = this.reverseEdges.get(e);
	      var adjacentEdges = this.embedding.get(r.origin);
	      var position = adjacentEdges.indexOf(r);
	      return adjacentEdges[(position + 1) % adjacentEdges.length];
	    }
	  }, {
	    key: "createDirectedEdges",
	    value: function createDirectedEdges() {
	      this.reverseEdges = new Map();

	      var _iterator6 = _createForOfIteratorHelper(this.embedding.entries()),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var _step6$value = _slicedToArray(_step6.value, 2),
	              v = _step6$value[0],
	              edges = _step6$value[1];

	          for (var i = 0; i < edges.length; ++i) {
	            var e = edges[i];

	            if (e.origin != v) {
	              var r = e.createReverseEdge();
	              this.reverseEdges.set(e, r);
	              this.reverseEdges.set(r, e);
	              edges[i] = r;
	            }
	          }
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }
	    }
	  }, {
	    key: "replaceEdges",
	    value: function replaceEdges(e, e1, e2, r, r1, r2, newVertex) {
	      var originEm = this.embedding.get(e.origin);
	      var destEm = this.embedding.get(e.destination);
	      var ei = originEm.indexOf(e);
	      var ri = destEm.indexOf(r);
	      originEm[ei] = e1;
	      destEm[ri] = r1;
	      this.reverseEdges.delete(e);
	      this.reverseEdges.delete(r);
	      this.reverseEdges.set(e1, r2);
	      this.reverseEdges.set(e2, r1);
	      this.reverseEdges.set(r2, e1);
	      this.reverseEdges.set(r1, e2);
	      this.embedding.set(newVertex, [e2, r2]);
	    }
	  }, {
	    key: "addEdge",
	    value: function addEdge(e, r, fromEdge, toEdge) {
	      this.reverseEdges.set(e, r);
	      this.reverseEdges.set(r, e);
	      var v1 = e.origin;
	      toEdge = this.reverseEdges.get(toEdge);
	      var em1 = this.embedding.get(v1);
	      var pos1 = em1.indexOf(toEdge);
	      em1.splice(pos1 + 1, 0, e);
	      var v2 = e.destination;
	      var em2 = this.embedding.get(v2);
	      var pos2 = em2.indexOf(fromEdge);
	      em2.splice(pos2, 0, r);
	    }
	  }, {
	    key: "getNext",
	    value: function getNext(v, e) {
	      var vem = this.embedding.get(v);
	      var next = null;

	      if (e.origin == v) {
	        var i = vem.indexOf(e);
	        next = vem[(i + 1) % vem.length];
	      }

	      if (e.destination == v) {
	        var _i = vem.indexOf(this.reverseEdges.get(e));

	        next = vem[(_i + 1) % vem.length];
	      }

	      if (next != null) return next.reversed ? this.reverseEdges.get(next) : next;
	      return null;
	    }
	  }, {
	    key: "getPrevious",
	    value: function getPrevious(v, e) {
	      var vem = this.embedding.get(v);
	      var prev = null;

	      if (e.origin == v) {
	        var i = vem.indexOf(e);
	        i--;
	        if (i < 0) i = vem.length - 1;
	        prev = vem[i];
	      }

	      if (e.destination == v) {
	        var _i2 = vem.indexOf(this.reverseEdges.get(e));

	        _i2--;
	        if (_i2 < 0) _i2 = vem.length - 1;
	        prev = vem[_i2];
	      }

	      if (prev != null) return prev.reversed ? this.reverseEdges.get(prev) : prev;
	      return null;
	    }
	  }, {
	    key: "setReverseEdges",
	    value: function setReverseEdges(e, r) {
	      this.reverseEdges.set(e, r);
	      this.reverseEdges.set(r, e);
	    }
	  }, {
	    key: "isVertexBimodal",
	    value: function isVertexBimodal(v) {
	      var edges = this.embedding.get(v);
	      if (edges.length < 4) return true;
	      var directionChanges = 0;

	      for (var i = 0; i < edges.length; i++) {
	        var e1 = edges[i];
	        var e2 = edges[(i + 1) % edges.length];
	        if (e1.origin == v && e2.destination == v || e1.destination == v && e2.origin == v) directionChanges++;
	      }

	      return directionChanges <= 2;
	    }
	  }, {
	    key: "isBimodal",
	    value: function isBimodal() {
	      var _iterator7 = _createForOfIteratorHelper(this.embedding.keys()),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var v = _step7.value;
	          if (!this.isVertexBimodal(v)) return false;
	        }
	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }

	      return true;
	    }
	  }, {
	    key: "contractEdge",
	    value: function contractEdge(edge, vertex) {
	      this.add(vertex);
	      var oem = this.get(edge.origin);
	      var oi = oem.indexOf(edge);

	      for (var i = 0; i < oem.length; i++) {
	        var ei = (i + oi) % oem.length;
	        var e = oem[ei];
	        if (e != edge) this.get(vertex).push(e);
	      }

	      var dem = this.get(edge.destination);
	      var di = dem.indexOf(edge);

	      for (var _i3 = 0; _i3 < dem.length; _i3++) {
	        var _ei = (_i3 + di) % dem.length;

	        var _e = dem[_ei];
	        if (_e != edge) this.get(vertex).push(_e);
	      }

	      this.embedding.delete(edge.origin);
	      this.embedding.delete(edge.destination);
	    }
	  }, {
	    key: "replaceEdge",
	    value: function replaceEdge(edge, vertex) {
	      var _this$embedding$get;

	      this.add(vertex);

	      (_this$embedding$get = this.embedding.get(vertex)).push.apply(_this$embedding$get, _toConsumableArray(vertex.edges));

	      var oem = this.get(edge.origin);
	      var oi = oem.indexOf(edge);
	      oem[oi] = vertex.edges[0];
	      var dem = this.get(edge.destination);
	      var di = dem.indexOf(edge);
	      dem[di] = vertex.edges[1];
	    }
	  }, {
	    key: "quasiCapacity",
	    value: function quasiCapacity(face) {
	      return face != this.externalFace ? this.countSourceSwitches(face) - 1 : this.countSourceSwitches(face) + 1;
	    }
	  }, {
	    key: "countSourceSwitches",
	    value: function countSourceSwitches(face) {
	      var count = 0;

	      for (var i = 0; i < face.edges.length; i++) {
	        var e1 = face.edges[i];
	        var e2 = face.edges[(i + 1) % face.edges.length];
	        if (e1.origin == e2.origin) count++;
	      }

	      return count;
	    }
	  }, {
	    key: "enumerateFaces",
	    value: function enumerateFaces() {
	      this._faces = [];
	      this.faceOnLeftMap = new Map();
	      this.faceOnRightMap = new Map();

	      var _iterator8 = _createForOfIteratorHelper(this.graph.edges),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var edge = _step8.value;
	          if (!this.faceOnRightMap.has(edge)) this._faces.push(this.enumerateFaceEdges(edge, edge.origin));
	          if (!this.faceOnLeftMap.has(edge)) this._faces.push(this.enumerateFaceEdges(edge, edge.destination));
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }

	      if (this._faces.length > 0) this.externalFace = this._faces[0];
	    }
	  }, {
	    key: "enumerateFaceEdges",
	    value: function enumerateFaceEdges(startEdge, startVertex) {
	      var face = new Face();
	      var currentEdge = startEdge;
	      var currentVertex = startVertex;

	      do {
	        face.edges.push(currentEdge);
	        if (currentVertex == currentEdge.origin) this.faceOnRightMap.set(currentEdge, face);else this.faceOnLeftMap.set(currentEdge, face);
	        currentVertex = currentEdge.getOtherEnd(currentVertex);
	        currentEdge = this.prevInEmbedding(currentEdge, currentVertex);
	      } while (currentEdge != startEdge);

	      return face;
	    }
	  }, {
	    key: "prevInEmbedding",
	    value: function prevInEmbedding(edge, vertex) {
	      var vem = this.embedding.get(vertex);
	      var index = vem.indexOf(edge) - 1;
	      if (index < 0) index = vem.length - 1;
	      return vem[index];
	    }
	  }, {
	    key: "insertEdge",
	    value: function insertEdge(edge, vertex, face) {
	      for (var i = 0; i < face.edges.length; i++) {
	        var e1 = face.edges[i];
	        var e2 = face.edges[(i + 1) % face.edges.length];
	        var v = e1.getCommonVertex(e2);

	        if (v == vertex) {
	          var idx = this.embedding.get(v).indexOf(e2);
	          this.embedding.get(v).splice(idx + 1, 0, edge);
	          return;
	        }
	      }
	    }
	  }, {
	    key: "edgesBetween",
	    value: function edgesBetween(edge1, edge2, vertex) {
	      var edges = [];
	      var vem = this.get(vertex);
	      var si = vem.indexOf(edge1);
	      var ei = vem.indexOf(edge2);

	      for (var i = 1; i < vem.length; i++) {
	        var ci = (i + si) % vem.length;
	        if (ci == ei) break;
	        var e = vem[ci];
	        edges.push(e);
	      }

	      return edges;
	    }
	  }, {
	    key: "getReverse",
	    value: function getReverse(e) {
	      return this.reverseEdges.get(e);
	    }
	  }, {
	    key: "get",
	    value: function get(v) {
	      return this.embedding.get(v);
	    }
	  }, {
	    key: "vertices",
	    get: function get() {
	      return this.embedding.keys();
	    }
	  }, {
	    key: "faces",
	    get: function get() {
	      if (this._faces == null) this.enumerateFaces();
	      return this._faces;
	    }
	  }]);

	  return Embedding;
	}();

	/**
	* @namespace MindFusion.Graphs
	*/
	var Interval = /*#__PURE__*/function () {
	  function Interval(min, max) {
	    _classCallCheck(this, Interval);

	    this.min = min;
	    this.max = max;
	  }

	  _createClass(Interval, [{
	    key: "contains",
	    value: function contains(interval) {
	      return this.min <= interval.min && interval.max <= this.max;
	    }
	  }, {
	    key: "intersects",
	    value: function intersects(interval) {
	      if (this.min >= interval.max) return false;
	      if (interval.min >= this.max) return false;
	      return true;
	    }
	  }, {
	    key: "overlaps",
	    value: function overlaps(interval) {
	      if (interval.contains(this) || this.contains(interval)) return false;
	      return this.intersects(interval);
	    }
	  }]);

	  return Interval;
	}();

	/**
	* @namespace MindFusion.Graphs
	*/
	var BinaryTree = /*#__PURE__*/function () {
	  function BinaryTree(item) {
	    _classCallCheck(this, BinaryTree);

	    this.root = new BinaryTree.Node(item);
	  }

	  _createClass(BinaryTree, [{
	    key: "getLeaves",
	    value: function getLeaves() {
	      return this.root.getLeaves();
	    }
	  }]);

	  return BinaryTree;
	}();

	BinaryTree.Node = /*#__PURE__*/function () {
	  function _class(item) {
	    _classCallCheck(this, _class);

	    this.item = item;
	  }

	  _createClass(_class, [{
	    key: "addChildren",
	    value: function addChildren(left, right) {
	      this.left = new BinaryTree.Node(left);
	      this.right = new BinaryTree.Node(right);
	    }
	  }, {
	    key: "getLeaves",
	    value: function getLeaves() {
	      var leaves = [];
	      this.collectLeaves(leaves);
	      return leaves;
	    }
	  }, {
	    key: "collectLeaves",
	    value: function collectLeaves(leaves) {
	      if (this.left == null && this.right == null) leaves.push(this.item);
	      if (this.left != null) this.left.collectLeaves(leaves);
	      if (this.right != null) this.right.collectLeaves(leaves);
	    }
	  }]);

	  return _class;
	}();

	/**
	* @namespace MindFusion.Graphs
	*/
	var PriorityQueue = /*#__PURE__*/function () {
	  function PriorityQueue(maxN, array) {
	    _classCallCheck(this, PriorityQueue);

	    this.a = array;
	    this.N = 0;
	    this.d = 3;
	    this.pq = [];
	    this.qp = [];

	    for (var i = 0; i <= maxN; i++) {
	      this.pq[i] = 0;
	      this.qp[i] = 0;
	    }
	  }

	  _createClass(PriorityQueue, [{
	    key: "empty",
	    value: function empty() {
	      return this.N == 0;
	    }
	  }, {
	    key: "insert",
	    value: function insert(v) {
	      this.pq[++this.N] = v;
	      this.qp[v] = this.N;
	      this.swim(this.N);
	    }
	  }, {
	    key: "getMin",
	    value: function getMin() {
	      this.exchange(1, this.N);
	      this.sink(1, this.N - 1);
	      return this.pq[this.N--];
	    }
	  }, {
	    key: "lower",
	    value: function lower(k) {
	      this.swim(this.qp[k]);
	    }
	  }, {
	    key: "less",
	    value: function less(i, j) {
	      return this.a[this.pq[i]] < this.a[this.pq[j]];
	    }
	  }, {
	    key: "exchange",
	    value: function exchange(i, j) {
	      var t = this.pq[i];
	      this.pq[i] = this.pq[j];
	      this.pq[j] = t;
	      this.qp[this.pq[i]] = i;
	      this.qp[this.pq[j]] = j;
	    }
	  }, {
	    key: "swim",
	    value: function swim(k) {
	      while (k > 1 && this.kess(k, Math.floor((k + this.d - 2) / this.d))) {
	        this.exchange(k, Math.floor((k + this.d - 2) / this.d));
	        k = Math.floor((k + this.d - 2) / this.d);
	      }
	    }
	  }, {
	    key: "sink",
	    value: function sink(k, N) {
	      var j = 0;

	      while ((j = this.d * (k - 1) + 2) <= N) {
	        for (var i = j + 1; i < j + this.d && i <= N; i++) {
	          if (this.less(i, j)) j = i;
	        }

	        if (!this.less(j, k)) break;
	        this.exchange(k, j);
	        k = j;
	      }
	    }
	  }]);

	  return PriorityQueue;
	}();

	/**
	* @namespace MindFusion.Graphs
	*/
	var Factory = function Factory() {
	  _classCallCheck(this, Factory);
	};

	var TreeHelper = /*#__PURE__*/function () {
	  function TreeHelper(reversedLinks) {
	    _classCallCheck(this, TreeHelper);

	    this.reversedLinks = reversedLinks;
	  }

	  _createClass(TreeHelper, [{
	    key: "parentNode",
	    value: function parentNode(edge) {
	      return this.reversedLinks ? edge.destination : edge.origin;
	    }
	  }, {
	    key: "childNode",
	    value: function childNode(edge) {
	      return this.reversedLinks ? edge.origin : edge.destination;
	    }
	  }, {
	    key: "parentEdges",
	    value: function parentEdges(vertex) {
	      return this.reversedLinks ? vertex.outEdges : vertex.inEdges;
	    }
	  }, {
	    key: "childEdges",
	    value: function childEdges(vertex) {
	      return this.reversedLinks ? vertex.inEdges : vertex.outEdges;
	    }
	  }, {
	    key: "assignPoints",
	    value: function assignPoints(edge, points) {
	      if (this.reversedLinks) points = points.toReversed();
	      edge.points = points;
	    }
	  }]);

	  return TreeHelper;
	}();

	/**
	* @class Represents a graph.
	*/

	var Graph = /*#__PURE__*/function () {
	  /**
	  * Initializes a new instance of the Graph class.
	  * @constructor
	  */
	  function Graph() {
	    _classCallCheck(this, Graph);

	    /**
	    * A list containing all vertices in the graph.
	    */
	    this.vertices = [];
	    /**
	    * A list containing all edges in the graph.
	    */

	    this.edges = [];
	  } // interface

	  /**
	  * Creates an exact copy of the current graph.
	  * @param {Boolean} [saveMapping] Indicates whether to store vertex and edge mapping information in the copy.
	  * @returns {Graph} The newly created copy.
	  */


	  _createClass(Graph, [{
	    key: "clone",
	    value: function clone(saveMapping) {
	      return this.cloneSubset(this.vertices, saveMapping);
	    }
	  }, {
	    key: "cloneSubset",
	    value: function cloneSubset(vertexSubset, saveMapping) {
	      var copy = new Graph();

	      if (saveMapping) {
	        copy.vertexCopyToOrigMap = new Map();
	        copy.edgeCopyToOrigMap = new Map();
	      }

	      var map = new Map();

	      var _iterator = _createForOfIteratorHelper(vertexSubset),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var v = _step.value;
	          var vcopy = v.clone();
	          map.set(v, vcopy);
	          copy.vertices.push(vcopy);
	          if (saveMapping) copy.vertexCopyToOrigMap.set(vcopy, v);
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      var _iterator2 = _createForOfIteratorHelper(this.edges),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var e = _step2.value;

	          if (map.has(e.origin) && map.has(e.destination)) {
	            var ecopy = copy.createEdgeP(map.get(e.origin), map.get(e.destination), e);
	            if (saveMapping) copy.edgeCopyToOrigMap.set(ecopy, e);
	          }
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      return copy;
	    }
	  }, {
	    key: "createReverseMaps",
	    value: function createReverseMaps() {
	      if (this.vertexCopyToOrigMap != null) {
	        this.vertexOrigToCopyMap = new Map();

	        var _iterator3 = _createForOfIteratorHelper(this.vertexCopyToOrigMap.entries()),
	            _step3;

	        try {
	          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	            var _step3$value = _slicedToArray(_step3.value, 2),
	                c = _step3$value[0],
	                v = _step3$value[1];

	            this.vertexOrigToCopyMap.set(v, c);
	          }
	        } catch (err) {
	          _iterator3.e(err);
	        } finally {
	          _iterator3.f();
	        }
	      }

	      if (this.edgeCopyToOrigMap != null) {
	        this.edgeOrigToCopyMap = new Map();

	        var _iterator4 = _createForOfIteratorHelper(this.edgeCopyToOrigMap.entries()),
	            _step4;

	        try {
	          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	            var _step4$value = _slicedToArray(_step4.value, 2),
	                _c = _step4$value[0],
	                _v = _step4$value[1];

	            this.edgeOrigToCopyMap.set(_v, _c);
	          }
	        } catch (err) {
	          _iterator4.e(err);
	        } finally {
	          _iterator4.f();
	        }
	      }
	    }
	    /**
	    * Returns a new graph object containing a subset of the vertices and edges 
	    * of the original graph, such that the new graph is a tree.
	    * @param {Vertex} root The desired root vertex of the tree.
	    * @param {Boolean} enableAssistants
	    * @param {Boolean} compactAssistants
	    * @returns {Graph} The newly created tree.
	    */

	  }, {
	    key: "tree",
	    value: function tree(root, reversedLinks, enableAssistants, compactAssistants) {
	      var tree = new Graph();
	      root.level = 0;
	      tree.root = root;
	      var visited = [];
	      var remaining = [];
	      tree.vertices.push(root);
	      visited.push(root);
	      remaining.push(root);
	      var th = new TreeHelper(reversedLinks);
	      var levelCount = 1;

	      while (remaining.length > 0) {
	        var next = remaining.pop();
	        var childEdges = th.childEdges(next);
	        childEdges.forEach(function (e) {
	          var childNode = th.childNode(e);
	          if (visited.includes(childNode)) return;
	          var parentNode = th.parentNode(e);
	          childNode.level = parentNode.level + 1;
	          childNode.parent = parentNode;
	          if (levelCount < childNode.level + 1) levelCount = childNode.level + 1;
	          remaining.push(childNode);
	          visited.push(childNode);
	          tree.vertices.push(childNode);
	          tree.edges.push(e);
	        });
	      }

	      if (enableAssistants) {
	        remaining.push(root);
	        visited = [];
	        visited.push(root);

	        while (remaining.length > 0) {
	          var next = remaining.pop();
	          var lastPosition = AssistantPosition.Right;
	          var childEdges = th.childEdges(next);

	          for (var i = 0; i < childEdges.length; i++) {
	            var child = th.childNode(childEdges[i]);
	            if (visited.includes(child)) continue;
	            remaining.push(child);
	            visited.push(child);

	            switch (child.owner.layoutTraits.treeLayoutAssistant) {
	              case AssistantType.Left:
	                // Left assistants always go to the left
	                child.assistantPosition = AssistantPosition.Left;
	                break;

	              case AssistantType.Right:
	                // Right assistants always go to the right
	                child.assistantPosition = AssistantPosition.Right;
	                break;

	              case AssistantType.Normal:
	                // Normal assistants go to the left if the last assistant was
	                // right and vice versa
	                if (lastPosition === AssistantPosition.Left) child.assistantPosition = AssistantPosition.Right;else child.assistantPosition = AssistantPosition.Left;
	                break;

	              default:
	                continue;
	            }

	            lastPosition = child.assistantPosition;
	          }
	        }

	        visited = [];
	        levelCount = this.reassignLevels(visited, root, compactAssistants, th) + 1;
	      }

	      var treeLevels = [];

	      for (var i = 0; i < levelCount; i++) {
	        treeLevels.push([]);
	      }

	      tree.reversedLinks = reversedLinks;
	      tree.treeLevels = treeLevels;
	      tree.collectLevels(tree.root);
	      return tree;
	    }
	  }, {
	    key: "collectLevels",
	    value: function collectLevels(parent) {
	      this.treeLevels[parent.level].push(parent);
	      var children = this.childrenOf(parent);

	      var _iterator5 = _createForOfIteratorHelper(children),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var child = _step5.value;
	          this.collectLevels(child);
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "childrenOf",
	    value: function childrenOf(node) {
	      var children = [];

	      if (this.reversedLinks) {
	        var _iterator6 = _createForOfIteratorHelper(node.inEdges),
	            _step6;

	        try {
	          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	            var e = _step6.value;
	            if (this.edges.includes(e)) children.push(e.origin);
	          }
	        } catch (err) {
	          _iterator6.e(err);
	        } finally {
	          _iterator6.f();
	        }
	      } else {
	        var _iterator7 = _createForOfIteratorHelper(node.outEdges),
	            _step7;

	        try {
	          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	            var e = _step7.value;
	            if (this.edges.includes(e)) children.push(e.destination);
	          }
	        } catch (err) {
	          _iterator7.e(err);
	        } finally {
	          _iterator7.f();
	        }
	      }

	      return children;
	    }
	    /**
	    * Reassigns tree levels when "assistants" are enabled.
	    * @private
	    */

	  }, {
	    key: "reassignLevels",
	    value: function reassignLevels(visited, parent, compactAssistants, treeHelper) {
	      var th = treeHelper;
	      var maxLeftLevel = parent.level;
	      var maxRightLevel = parent.level;
	      var maxLevel = parent.level; // The level where all non-assistant items will be placed

	      var bottomLevel = -1;
	      var sorted = [];
	      var childEdges = th.childEdges(parent);

	      for (var i = 0; i < childEdges.length; i++) {
	        sorted.push(th.childNode(childEdges[i]));
	      }

	      sorted.sort(function (a, b) {
	        var aAssistantType = a.owner.layoutTraits.treeLayoutAssistant;
	        var bAssistantType = b.owner.layoutTraits.treeLayoutAssistant;
	        if (aAssistantType && !bAssistantType) return -1;
	        if (!aAssistantType && bAssistantType) return 1;
	        return a.index - b.index;
	      });

	      for (var i = 0; i < sorted.length; i++) {
	        var child = sorted[i];
	        if (visited.includes(child)) continue;
	        visited.push(child);

	        if (child.owner.layoutTraits.treeLayoutAssistant) {
	          if (child.assistantPosition === AssistantPosition.Left) {
	            // Set the child level to the next available level
	            if (compactAssistants) child.level = maxLeftLevel + 1;else child.level = Math.max(maxLeftLevel, maxRightLevel) + 1;
	          } else if (child.assistantPosition === AssistantPosition.Right) {
	            // Set the child level to the next available level
	            if (compactAssistants) child.level = maxRightLevel + 1;else child.level = maxLevel + 1;
	          }
	        } else {
	          // If the child is not assistant, assign (BottomLevel + 1)
	          if (bottomLevel === -1) bottomLevel = Math.max(maxLeftLevel, maxRightLevel) + 1;
	          child.level = bottomLevel;
	        } // Recursively assign levels


	        var newMaxLevel = this.reassignLevels(visited, child, compactAssistants, th); // Update the value of maxLevel

	        if (child.owner.layoutTraits.treeLayoutAssistant) {
	          if (child.assistantPosition === AssistantPosition.Left) {
	            maxLeftLevel = Math.max(maxLeftLevel, newMaxLevel);
	          } else {
	            maxRightLevel = Math.max(maxRightLevel, newMaxLevel);
	            maxLevel = Math.max(maxLeftLevel, maxRightLevel);
	          }
	        } else {
	          maxLevel = Math.max(maxLevel, newMaxLevel);
	        }
	      }

	      return Math.max(maxLevel, maxLeftLevel);
	    }
	    /**
	    * Creates a new edge connecting the specified vertices and adds it to the graph.
	    * @param {Vertex} origin The origin vertex.
	    * @param {Vertex} destination The destination vertex.
	    * @param {Object} [owner] The owner of the new edge.
	    * @returns {Edge} The newly created edge.
	    */

	  }, {
	    key: "createEdge",
	    value: function createEdge(origin, destination, owner) {
	      var edge = this.createEdgeP(origin, destination, null);
	      if (owner) edge.owner = owner;
	      return edge;
	    }
	  }, {
	    key: "createEdgeP",
	    value: function createEdgeP(origin, destination, prototype) {
	      var edge = new Edge(origin, destination, prototype);
	      this.edges.push(edge);
	      edge.origin.outEdges.push(edge);
	      edge.origin.edges.push(edge);
	      edge.destination.inEdges.push(edge);
	      edge.destination.edges.push(edge);
	      return edge;
	    }
	    /**
	    * Adds an existing edge to the graph.
	    * @param {Edge} edge The edge to add.
	    */

	  }, {
	    key: "addEdge",
	    value: function addEdge(edge) {
	      this.edges.push(edge);
	      edge.origin.outEdges.push(edge);
	      edge.origin.edges.push(edge);
	      edge.destination.inEdges.push(edge);
	      edge.destination.edges.push(edge);
	    }
	    /**
	    * Removes an edge from the graph.
	    * @param {Edge} edge The edge to remove.
	    */

	  }, {
	    key: "removeEdge",
	    value: function removeEdge(edge) {
	      collections.Utils.remove(this.edges, edge);
	      collections.Utils.remove(edge.origin.outEdges, edge);
	      collections.Utils.remove(edge.origin.edges, edge);
	      collections.Utils.remove(edge.destination.inEdges, edge);
	      collections.Utils.remove(edge.destination.edges, edge);
	    }
	  }, {
	    key: "removeAllEdges",
	    value: function removeAllEdges() {
	      var _iterator8 = _createForOfIteratorHelper(this.vertices),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var v = _step8.value;
	          v.edges.length = 0;
	          v.inEdges.length = 0;
	          v.outEdges.length = 0;
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }

	      this.edges.length = 0;
	    }
	    /**
	    * Creates a new vertex with the specified position and size and adds it to the graph.
	    * @param {Rect} layoutRect A rectangle specifying the position and size of the vertex.
	    * @param {Object} [owner] The owner of the new vertex.
	    * @returns {Vertex} The newly created vertex.
	    */

	  }, {
	    key: "createVertex",
	    value: function createVertex(layoutRect, owner) {
	      var vertex = new Vertex();
	      this.vertices.push(vertex);

	      if (layoutRect) {
	        vertex.x = layoutRect.x;
	        vertex.y = layoutRect.y;
	        vertex.width = layoutRect.width;
	        vertex.height = layoutRect.height;
	      }

	      if (owner) vertex.owner = owner;
	      return vertex;
	    }
	  }, {
	    key: "removeVertex",
	    value: function removeVertex(vertex) {
	      var index = this.vertices.indexOf(vertex);
	      if (index > -1) this.vertices.splice(index, 1);
	    }
	    /**
	    * Adds an existing vertex and its related edges to the graph.
	    * @param {Vertex} vertex The vertex to add.
	    * @private
	    */

	  }, {
	    key: "addVertexAndOutEdges",
	    value: function addVertexAndOutEdges(vertex) {
	      this.vertices.push(vertex);
	      vertex.outEdges.forEach(function (edge) {
	        this.edges.push(edge);
	      }, this);
	    }
	  }, {
	    key: "addVertex",
	    value: function addVertex(debugId) {
	      var vertex = new Vertex();
	      this.vertices.push(vertex);
	      if (debugId) vertex.debugId = debugId;
	      return vertex;
	    }
	    /**
	    * Assigns unique indices to the items in the graph.
	    * @private
	    */

	  }, {
	    key: "setItemIndices",
	    value: function setItemIndices() {
	      for (var i = 0; i < this.vertices.length; ++i) {
	        var vertex = this.vertices[i];
	        vertex.index = i;
	      }

	      for (var i = 0; i < this.edges.length; ++i) {
	        var edge = this.edges[i];
	        edge.index = i;
	      }
	    }
	  }, {
	    key: "splitEdge",
	    value: function splitEdge(e) {
	      var v1 = e.origin;
	      var v2 = e.destination;
	      this.removeEdge(e);
	      var v = new Vertex();
	      this.vertices.push(v); //v.debugId = "(s:" + e.debugId + ")";

	      var e1 = this.createEdge(v1, v);
	      e1.temporary = true; //e1.debugId = v1.debugId + ":" + v.debugId;

	      var e2 = this.createEdge(v, v2);
	      e2.temporary = true; //e2.debugId = v.debugId + ":" + v2.debugId;

	      v.index = this.vertices.length - 1;
	      return v;
	    }
	  }, {
	    key: "findShortestPathVS",
	    value: function findShortestPathVS(v1, destSet) {
	      var path = [];
	      var mark = createBoolArray(this.vertices.length);
	      var searchTree = createIdArray(this.vertices.length, -1);
	      this.setItemIndices();

	      for (var i = 0; i < this.vertices.length; ++i) {
	        if (!mark[i]) this.findShortestPathBfs(new Edge(v1, v1), destSet, mark, searchTree, path);
	      }

	      path.reverse();
	      return path;
	    }
	  }, {
	    key: "findShortestPathSS",
	    value: function findShortestPathSS(originSet, destSet) {
	      var minPath = null;

	      var _iterator9 = _createForOfIteratorHelper(originSet),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var v = _step9.value;
	          var path = this.findShortestPathVS(v, destSet);
	          if (minPath == null) minPath = path;
	          minPath = minPath.length > path.length ? path : minPath;
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }

	      return minPath;
	    }
	  }, {
	    key: "findShortestPathBfs",
	    value: function findShortestPathBfs(e, destSet, mark, searchTree, path) {
	      var queue = new collections.Queue();
	      queue.enqueue(e);
	      mark[e.destination.index] = true;

	      while (queue.count > 0) {
	        e = queue.dequeue();
	        var v = e.origin;
	        var w = e.destination;
	        searchTree[w.index] = v.index;

	        if (destSet.has(w)) {
	          var t = w.index;

	          while (true) {
	            path.push(this.vertices[t]);
	            var p = searchTree[t];
	            if (t == p) break;
	            t = p;
	          }

	          return;
	        }

	        var _iterator10 = _createForOfIteratorHelper(e.destination.edges),
	            _step10;

	        try {
	          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	            var edge = _step10.value;

	            var _t = edge.getOtherEnd(w);

	            if (!mark[_t.index]) {
	              queue.enqueue(new Edge(w, _t));
	              mark[_t.index] = true;
	            }
	          }
	        } catch (err) {
	          _iterator10.e(err);
	        } finally {
	          _iterator10.f();
	        }
	      }
	    }
	  }, {
	    key: "findShortestWeightedPathVS",
	    value: function findShortestWeightedPathVS(origin, destSet, outMinWeigth) {
	      this.setItemIndices();
	      var V = this.vertices.length;
	      var weights = [];
	      var shortestPaths = [];

	      for (var v = 0; v < V; v++) {
	        weights[v] = Number.MAX_VALUE;
	      }

	      var queue = new PriorityQueue(V, weights);

	      for (var _v2 = 0; _v2 < V; _v2++) {
	        queue.insert(_v2);
	      } // calculate path weights to origin for all vertices


	      weights[origin.index] = 0.0;
	      queue.lower(origin.index);

	      while (!queue.empty()) {
	        var _v3 = queue.getMin();

	        if (_v3 != origin.index && shortestPaths[_v3] == null) break;

	        var _iterator11 = _createForOfIteratorHelper(this.vertices[_v3].edges),
	            _step11;

	        try {
	          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	            var e = _step11.value;
	            var w = e.getOtherEnd(this.vertices[_v3]).index;
	            var P = weights[_v3] + e.weight;

	            if (P < weights[w]) {
	              weights[w] = P;
	              queue.lower(w);
	              shortestPaths[w] = e;
	            }
	          }
	        } catch (err) {
	          _iterator11.e(err);
	        } finally {
	          _iterator11.f();
	        }
	      } // find the vertex from the destination set with lowest-weight path to origin


	      outMinWeigth.value = Number.MAX_VALUE;
	      var minDest = null;

	      var _iterator12 = _createForOfIteratorHelper(destSet),
	          _step12;

	      try {
	        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
	          var vertex = _step12.value;

	          if (weights[vertex.index] < outMinWeigth.value) {
	            minDest = vertex;
	            outMinWeigth.value = weights[vertex.index];
	          }
	        } // trace back the path to the origin

	      } catch (err) {
	        _iterator12.e(err);
	      } finally {
	        _iterator12.f();
	      }

	      var shortestPath = [];
	      shortestPath.push(minDest);

	      do {
	        minDest = shortestPaths[minDest.index].getOtherEnd(minDest);
	        shortestPath.push(minDest);
	      } while (minDest != origin);

	      shortestPath.reverse();
	      return shortestPath;
	    }
	  }, {
	    key: "findShortestWeightedPathSS",
	    value: function findShortestWeightedPathSS(originSet, destSet) {
	      var minPath = null;
	      var minWeight = Number.MAX_VALUE;

	      var _iterator13 = _createForOfIteratorHelper(originSet),
	          _step13;

	      try {
	        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
	          var v = _step13.value;
	          var weight = {
	            value: 0
	          };
	          var path = this.findShortestWeightedPathVS(v, destSet, weight);

	          if (weight.value < minWeight) {
	            minPath = path;
	            minWeight = weight;
	          }
	        }
	      } catch (err) {
	        _iterator13.e(err);
	      } finally {
	        _iterator13.f();
	      }

	      return minPath;
	    }
	    /**
	    * Returns a list with the connected subgraphs in the current graph.
	    * @returns {Array} An array with connected Graph objects.
	    */

	  }, {
	    key: "getConnectedComponents",
	    value: function getConnectedComponents() {
	      this.searchCounter = 0;
	      this.setItemIndices();
	      var setIds = createIdArray(this.vertices.length, -1);

	      for (var v = 0; v < this.vertices.length; v++) {
	        if (setIds[v] == -1) {
	          this.dfsConnectivity(setIds, v);
	          this.searchCounter++;
	        }
	      }

	      var components = [];

	      for (var i = 0; i < this.searchCounter; ++i) {
	        components[i] = new Graph();
	      }

	      for (var i = 0; i < setIds.length; ++i) {
	        var graph = components[setIds[i]];
	        graph.addVertexAndOutEdges(this.vertices[i]);
	      }

	      return components;
	    }
	    /**
	    * Performs a depth-first search for connected components.
	    * @private
	    */

	  }, {
	    key: "dfsConnectivity",
	    value: function dfsConnectivity(setIds, vertexId) {
	      setIds[vertexId] = this.searchCounter;
	      var vertex = this.vertices[vertexId];
	      vertex.edges.forEach(function (edge) {
	        var next = edge.getOtherEnd(vertex);
	        var nextId = next.index;
	        if (setIds[nextId] == -1) this.dfsConnectivity(setIds, nextId);
	      }, this);
	    }
	  }, {
	    key: "getBiconnectedComponents",
	    value: function getBiconnectedComponents(saveMapping, blocksHandler) {
	      var allComponents = [];
	      var connectedSubgraphs = this.getConnectedComponents();

	      var _iterator14 = _createForOfIteratorHelper(connectedSubgraphs),
	          _step14;

	      try {
	        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
	          var connectedSubgraph = _step14.value;
	          var componentBlocks = null;
	          if (blocksHandler != null) componentBlocks = [];
	          var biconnectedComponents = connectedSubgraph.getBiconnectedComponentsOfConnectedGraph();

	          var _iterator15 = _createForOfIteratorHelper(biconnectedComponents),
	              _step15;

	          try {
	            for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
	              var biconnectedComponent = _step15.value;
	              var block = biconnectedComponent.clone(saveMapping);
	              allComponents.push(block);
	              if (componentBlocks != null) componentBlocks.push(block);
	            }
	          } catch (err) {
	            _iterator15.e(err);
	          } finally {
	            _iterator15.f();
	          }

	          if (blocksHandler) blocksHandler(componentBlocks, connectedSubgraph.cutVertices);
	        }
	      } catch (err) {
	        _iterator14.e(err);
	      } finally {
	        _iterator14.f();
	      }

	      this.setItemIndices();
	      return allComponents;
	    }
	  }, {
	    key: "getBiconnectedComponentsOfConnectedGraph",
	    value: function getBiconnectedComponentsOfConnectedGraph() {
	      if (this.vertices.length == 1) {
	        var g = new Graph();
	        g.vertices.push(this.vertices[0]);
	        return [g];
	      }

	      this.setItemIndices();
	      this.searchCounter = 0;
	      this.visitedEdges = [];
	      this.cutVertices = [];
	      this.foundComponents = [];
	      this.secondLevel = [];
	      this.searchOrder = createIdArray(this.vertices.length, -1);
	      this.backMostEdges = createIdArray(this.vertices.length, -1);

	      for (var v = 0; v < this.vertices.length; v++) {
	        if (this.searchOrder[v] == -1) this.biconnectivityDfs(v, v);
	      }

	      if (this.secondLevel.length >= 2 && !this.cutVertices.includes(this.vertices[0])) this.cutVertices.push(this.vertices[0]);

	      while (this.secondLevel.length > 0) {
	        this.stackToComponent2(this.secondLevel.pop());
	      }

	      return this.foundComponents; //return cutVertices.ToArray();
	    }
	  }, {
	    key: "biconnectivityDfs",
	    value: function biconnectivityDfs(parent, vertexId) {
	      var destVertex = this.vertices[vertexId];
	      this.searchOrder[vertexId] = this.searchCounter++;
	      this.backMostEdges[vertexId] = this.searchOrder[vertexId];

	      var _iterator16 = _createForOfIteratorHelper(destVertex.edges),
	          _step16;

	      try {
	        for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
	          var edge = _step16.value;
	          var child = edge.getOtherEnd(destVertex).index;

	          if (this.searchOrder[child] < this.searchOrder[vertexId] && child != parent) {
	            this.visitedEdges.push(child);
	            this.visitedEdges.push(vertexId);
	          }

	          if (this.searchOrder[child] == -1) {
	            if (vertexId == 0) this.secondLevel.push(child);
	            this.biconnectivityDfs(vertexId, child);
	            if (this.backMostEdges[vertexId] > this.backMostEdges[child]) this.backMostEdges[vertexId] = this.backMostEdges[child];

	            if (vertexId != parent && child != parent && this.backMostEdges[child] >= this.searchOrder[vertexId]) {
	              if (!this.cutVertices.includes(this.vertices[vertexId])) this.cutVertices.push(this.vertices[vertexId]);
	              this.stackToComponent2(child);
	            }
	          } else if (child != parent) {
	            if (this.backMostEdges[vertexId] > this.searchOrder[child]) this.backMostEdges[vertexId] = this.searchOrder[child];
	          }
	        }
	      } catch (err) {
	        _iterator16.e(err);
	      } finally {
	        _iterator16.f();
	      }
	    }
	  }, {
	    key: "stackToComponent2",
	    value: function stackToComponent2(child) {
	      var ids = createIdArray(this.vertices.length, 0);
	      var component = new Graph();

	      while (this.visitedEdges.length > 0 && this.searchOrder[collections.Utils.last(this.visitedEdges)] >= this.searchOrder[child]) {
	        var org = this.visitedEdges.pop();
	        var dest = this.visitedEdges.pop();
	        ids[org] = 1;
	        ids[dest] = 1;
	      }

	      if (this.visitedEdges.length > 0) {
	        var _org = this.visitedEdges.pop();

	        var _dest = this.visitedEdges.pop();

	        ids[_org] = 1;
	        ids[_dest] = 1;
	      }

	      for (var i = 0; i < ids.length; ++i) {
	        if (ids[i] > 0) component.addVertexAndOutEdges(this.vertices[i]);
	      }

	      this.foundComponents.push(component);
	    }
	  }, {
	    key: "getBiconnectedComponents2",
	    value: function getBiconnectedComponents2() {
	      var blocks = [];
	      this.setItemIndices();
	      this.edges.forEach(function (edge) {
	        delete edge.processed;
	      });
	      var searchCounter = 0;
	      var searchOrder = [];
	      var componentStack = [];
	      var lowPoint = [];

	      for (var v = 0; v < this.vertices.length; v++) {
	        var vertex = this.vertices[v];
	        if (searchOrder[vertex.index] !== undefined) continue; // create blocks for separate unconnected vertices

	        if (vertex.edges.length == 0) {
	          var component = new Graph();
	          component.addVertexAndOutEdges(vertex);
	          blocks.push(component.clone(true));
	          continue;
	        } // stacks storing vertices and edges that can be reached from vertex


	        var vertexStack = [];
	        var edgeStack = []; // start depth-first search from vertex

	        searchOrder[vertex.index] = searchCounter++;
	        lowPoint[vertex.index] = searchOrder[vertex.index];
	        vertexStack.push(vertex);
	        edgeStack.push(vertex.edges.slice(0));

	        while (true) {
	          // while there are unprocessed edges at the stack top
	          while (edgeStack[edgeStack.length - 1].length > 0) {
	            var tail = vertexStack[vertexStack.length - 1];
	            var edge = edgeStack[edgeStack.length - 1].shift();
	            var head = edge.getOtherEnd(tail);
	            if (edge.processed) continue;
	            componentStack.push(edge);
	            edge.processed = true; // is this point visited for first time

	            if (searchOrder[head.index] === undefined) {
	              // number the new node and continue search from it
	              searchOrder[head.index] = searchCounter++;
	              vertexStack.push(head);
	              edgeStack.push(head.edges.slice(0));
	              lowPoint[head.index] = searchOrder[tail.index];
	            } else {
	              // a back link: update lowPoint of origin
	              if (searchOrder[head.index] < lowPoint[tail.index]) lowPoint[tail.index] = searchOrder[head.index];
	            }
	          }

	          if (vertexStack.length > 1) {
	            var top = vertexStack[vertexStack.length - 1];
	            var next = vertexStack[vertexStack.length - 2]; // next is a cut-point if it is the low point of stack top
	            // since there aren't any back-edges going around it

	            if (lowPoint[top.index] == searchOrder[next.index]) {
	              var component = new Graph();
	              var topEdge = componentStack[componentStack.length - 1]; // add vertices to this block until a link pointing below the cutpoint is found

	              while (searchOrder[topEdge.origin.index] >= searchOrder[next.index] && searchOrder[topEdge.destination.index] >= searchOrder[next.index]) {
	                componentStack.pop();
	                if (!component.vertices.includes(topEdge.origin)) component.addVertexAndOutEdges(topEdge.origin);
	                if (!component.vertices.includes(topEdge.destination)) component.addVertexAndOutEdges(topEdge.destination);
	                if (componentStack.length == 0) break;
	                topEdge = componentStack[componentStack.length - 1];
	              }

	              blocks.push(component.clone(true));
	            } else {
	              // otherwise, update low point of next point
	              if (lowPoint[next.index] > lowPoint[top.index]) lowPoint[next.index] = lowPoint[top.index];
	            }

	            vertexStack.pop();
	            edgeStack.pop();
	          } else {
	            break;
	          }
	        }
	      }

	      return blocks;
	    }
	  }, {
	    key: "planarMakeBiconnected",
	    value: function planarMakeBiconnected() {
	      var augmentation = [];
	      var bcGraph = new Factory.BlockCutpointGraph(this);
	      bcGraph.directFromRoot();

	      while (bcGraph.vertices.length > 1) {
	        var c = bcGraph.findPendantCut();
	        var pendants = [];

	        var _iterator17 = _createForOfIteratorHelper(c.outEdges),
	            _step17;

	        try {
	          for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
	            var edge = _step17.value;
	            pendants.push(edge.destination);
	          }
	        } catch (err) {
	          _iterator17.e(err);
	        } finally {
	          _iterator17.f();
	        }

	        var bnodesToMerge = new Set();
	        collections.Utils.addAll(bnodesToMerge, pendants);
	        var v = null,
	            c1 = c,
	            c2 = c;

	        if (pendants.length > 1) {
	          for (var i = 0; i < pendants.length - 1; ++i) {
	            var out1 = bcGraph.getOutsideVertex(pendants[i]);
	            var out2 = bcGraph.getOutsideVertex(pendants[i + 1]);
	            var newEdge = this.createEdge(out1, out2);
	            augmentation.push(newEdge);
	            if (i == 0) v = out1;
	          }
	        } else {
	          v = bcGraph.getOutsideVertex(pendants[0]);
	        }

	        var cnodesOnPath = new Set();

	        while (bcGraph.father(c1) != bcGraph.root && this.stillPlanar(v, bcGraph.getCutvertex(c1))) {
	          c2 = c1;
	          var bNode = bcGraph.father(c2);
	          bnodesToMerge.add(bNode);
	          c1 = bcGraph.father(bNode);
	          cnodesOnPath.add(c2);
	        }

	        if (this.stillPlanar(v, bcGraph.getCutvertex(c1))) {
	          c2 = c1;
	          cnodesOnPath.add(c2);
	        }

	        var bx = bcGraph.father(c2);
	        bnodesToMerge.add(bx);
	        var newEdge2 = this.createEdge(v, bcGraph.getOutsideVertexN(bx, c2));
	        augmentation.push(newEdge2);
	        bcGraph.mergeBlocks(bnodesToMerge, bx);

	        var _iterator18 = _createForOfIteratorHelper(cnodesOnPath),
	            _step18;

	        try {
	          for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
	            var cNode = _step18.value;
	            if (cNode != c && cNode.degree() > 2) bcGraph.setNewParent(cNode, bx);else bcGraph.removeCnode(cNode);
	          }
	        } catch (err) {
	          _iterator18.e(err);
	        } finally {
	          _iterator18.f();
	        }

	        var _iterator19 = _createForOfIteratorHelper(bnodesToMerge),
	            _step19;

	        try {
	          for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
	            var _bNode = _step19.value;
	            if (_bNode != bx) bcGraph.removeBnode(_bNode);
	          }
	        } catch (err) {
	          _iterator19.e(err);
	        } finally {
	          _iterator19.f();
	        }
	      }

	      return augmentation;
	    }
	  }, {
	    key: "stillPlanar",
	    value: function stillPlanar(v1, v2) {
	      var temp = this.createEdge(v1, v2);
	      var planar = this.isPlanar();
	      this.removeEdge(temp);
	      return planar;
	    }
	  }, {
	    key: "father",
	    value: function father(vertex) {
	      return vertex.inEdges[0].origin;
	    }
	  }, {
	    key: "getOutsideVertexCP",
	    value: function getOutsideVertexCP(cutpoints) {
	      var embedding = this.embedOnSameFace(cutpoints);
	      var dualGraph = new Factory.DualGraph(this, embedding);

	      var _iterator20 = _createForOfIteratorHelper(dualGraph.faces),
	          _step20;

	      try {
	        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
	          var face = _step20.value;
	          var faceVertices = dualGraph.getVertices(face);

	          if (collections.Utils.containsAll(faceVertices, cutpoints)) {
	            var _iterator21 = _createForOfIteratorHelper(faceVertices),
	                _step21;

	            try {
	              for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
	                var vertex = _step21.value;
	                if (!cutpoints.includes(vertex)) return vertex;
	              }
	            } catch (err) {
	              _iterator21.e(err);
	            } finally {
	              _iterator21.f();
	            }

	            return cutpoints[0];
	          }
	        }
	      } catch (err) {
	        _iterator20.e(err);
	      } finally {
	        _iterator20.f();
	      }

	      return null;
	    }
	  }, {
	    key: "getOutsideVertexCPN",
	    value: function getOutsideVertexCPN(cutpoints, neighbor) {
	      var embedding = this.embedOnSameFace(cutpoints);
	      var dualGraph = new Factory.DualGraph(this, embedding);

	      var _iterator22 = _createForOfIteratorHelper(dualGraph.faces),
	          _step22;

	      try {
	        for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
	          var face = _step22.value;
	          var faceVertices = dualGraph.getVertices(face);

	          if (collections.Utils.containsAll(faceVertices, cutpoints)) {
	            var _iterator23 = _createForOfIteratorHelper(face.edges),
	                _step23;

	            try {
	              for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
	                var edge = _step23.value;
	                if (edge.incidentWith(neighbor)) return edge.getOtherEnd(neighbor);
	              }
	            } catch (err) {
	              _iterator23.e(err);
	            } finally {
	              _iterator23.f();
	            }

	            return cutpoints[0];
	          }
	        }
	      } catch (err) {
	        _iterator22.e(err);
	      } finally {
	        _iterator22.f();
	      }

	      return null;
	    }
	    /*
	    * Finds the 3-edge connected components of this graph. 
	    * Must be invoked on an edge-connected graph (without bridges). 
	    * Parallel edges are allowed, self-loops are not.
	    */
	    // see "Yet another optimal algorithm for 3-edge-connectivity" by Yung H. Tsin

	  }, {
	    key: "get3EdgeConnectedComponents",
	    value: function get3EdgeConnectedComponents() {
	      return this.test3EdgeConnectivity(false);
	    }
	  }, {
	    key: "getCutPairs",
	    value: function getCutPairs() {
	      return this.test3EdgeConnectivity(true);
	    }
	  }, {
	    key: "test3EdgeConnectivity",
	    value: function test3EdgeConnectivity(returnPairs) {
	      if (this.vertices.length < 2) return returnPairs ? [] : [this];
	      if (this.vertices[0].index === undefined) this.setItemIndices();
	      this.edges.forEach(function (e) {
	        delete e.cutEdge;
	        delete e.treeEdge;
	      });
	      var cutPairs = [];
	      var dfs = 0;
	      var dfsNumber = [];
	      var nd = [];
	      var lowpt = [];
	      var low = [];
	      var lowpt2 = [];
	      var low2 = [];
	      var tolow = [];
	      var stack = [];
	      var newlink = [];
	      var generatorBuckets = new Map();

	      function findCutPairs(v, parentEdge) {
	        var vi = v.index;
	        dfsNumber[vi] = dfs++;
	        newlink[vi] = v;
	        nd[vi] = 1;
	        lowpt[vi] = dfsNumber[vi];
	        low[vi] = v;
	        lowpt2[vi] = dfsNumber[vi];
	        low2[vi] = v;
	        if (stack[vi] === undefined) stack[vi] = [];
	        v.edges.forEach(function (e) {
	          if (e == parentEdge) return;
	          var w = e.getOtherEnd(v);
	          var wi = w.index;

	          if (dfsNumber[wi] === undefined) {
	            e.treeEdge = true;
	            e.child = w;
	            findCutPairs(w, e);
	            var s = stack[wi];
	            var top = s.length > 0 ? s[s.length - 1] : null;

	            if (top != null && w == top.q) {
	              s.pop();
	              /* a cut-pair {(x, y), (v, w)} has been found */

	              cutPairs.push([e, top.edge]);
	              e.cutEdge = true;
	              top.edge.cutEdge = true;

	              if (returnPairs) {
	                if (!generatorBuckets.has(top.edge)) generatorBuckets.set(top.edge, []);
	                generatorBuckets.get(top.edge).push(e);
	              }

	              if (v != top.p) s.push({
	                edge: top.edge,
	                p: top.p,
	                q: v
	              });

	              if (top.edge.treeEdge) {
	                var y = top.edge.child.index;
	                newlink[y] = v;
	              }
	            }

	            nd[vi] = nd[vi] + nd[wi];

	            if (lowpt[wi] < lowpt[vi]) {
	              lowpt2[vi] = lowpt[vi];
	              lowpt[vi] = lowpt[wi];
	              low2[vi] = low[vi];
	              low[vi] = low[wi];
	              stack[vi] = stack[wi].slice(0);
	              tolow[vi] = e;
	            } else if (lowpt[wi] < lowpt2[vi]) {
	              lowpt2[vi] = lowpt[wi];
	              low2[vi] = low[wi];
	              stack[wi] = [];
	            }
	          } else if (dfsNumber[vi] > dfsNumber[wi]) {
	            if (dfsNumber[wi] <= lowpt[vi]) {
	              lowpt2[vi] = lowpt[vi];
	              lowpt[vi] = dfsNumber[wi];
	              low2[vi] = low[vi];
	              low[vi] = w;
	              stack[vi] = [];
	              tolow[vi] = e;
	            } else if (dfsNumber[wi] < lowpt2[vi]) {
	              lowpt2[vi] = dfsNumber[wi];
	              low2[vi] = w;
	            }
	          }
	        }); // step 2

	        var s = stack[vi];
	        var top = s.length > 0 ? s[s.length - 1] : null;

	        if (top == null) {
	          if (lowpt2[vi] > lowpt[vi]) {
	            s.push({
	              edge: tolow[vi],
	              p: low[vi],
	              q: low2[vi]
	            });
	          }
	        } else if (lowpt2[vi] > dfsNumber[top.q.index]) {
	          s.push({
	            edge: tolow[vi],
	            p: top.q,
	            q: low2[vi]
	          });
	        } else {
	          while (s.length > 0 && lowpt2[vi] <= dfsNumber[s[s.length - 1].p.index]) {
	            s.pop();
	          }

	          if (s.length > 0 && lowpt2[vi] < dfsNumber[s[s.length - 1].q.index]) {
	            var se = s.pop();
	            s.push({
	              edge: se.edge,
	              p: se.p,
	              q: low2[vi]
	            });
	          }
	        } // step 3


	        v.edges.forEach(function (e) {
	          var u = e.getOtherEnd(v);
	          var ui = u.index;
	          if (e.treeEdge || dfsNumber[vi] > dfsNumber[ui]) return;
	          var top = s.length > 0 ? s[s.length - 1] : null;
	          var y = top == null ? null : top.edge.child;
	          var yi = y ? y.index : 0;

	          while (top != null && top.edge.treeEdge && dfsNumber[yi] <= dfsNumber[ui] && dfsNumber[ui] <= dfsNumber[yi] + nd[yi] - 1) {
	            s.pop();
	            top = s.length > 0 ? s[s.length - 1] : null;
	            y = top == null ? null : top.edge.child;
	            yi = y ? y.index : 0;
	          }
	        });
	      }

	      findCutPairs(this.vertices[0], null);

	      if (returnPairs) {
	        generatorBuckets.forEach(function (edges) {
	          for (var i = 0; i < edges.length; i++) {
	            for (var j = i + 1; j < edges.length; j++) {
	              if (!cutPairs.any(function (p) {
	                return p[0] == edges[i] && p[1] == edges[j];
	              })) cutPairs.push([edges[i], edges[j]]);
	            }
	          }
	        });
	        return cutPairs;
	      }

	      var cutEdges = [];
	      this.edges.forEach(function (e) {
	        if (e.cutEdge) cutEdges.push(e);
	      });
	      cutEdges.forEach(function (e) {
	        this.removeEdge(e);
	      }, this);
	      var newEdges = [];
	      this.vertices.forEach(function (v) {
	        if (newlink[v.index] != v) {
	          var e = this.createEdge(v, newlink[v.index]);
	          newEdges.push(e);
	        }
	      }, this);
	      var comps = this.getConnectedComponents();
	      newEdges.forEach(function (e) {
	        this.removeEdge(e);
	      }, this);
	      cutEdges.forEach(function (e) {
	        this.addEdge(e);
	      }, this);
	      return comps;
	    }
	  }, {
	    key: "findBlockSeparationPairs",
	    value: function findBlockSeparationPairs() {
	      var va = this.vertices;
	      if (va.length < 4) return [];

	      function remainsConnectedWithout(v1, v2) {
	        var queue = [];
	        var visited = [];
	        var processed = 1; // enqueue first vertex different from v1 and v2

	        va.forEach(function (v) {
	          if (v != v1 && v != v2) {
	            queue.push(v);
	            visited[v.index] = true;
	            return $break;
	          }
	        }); // add neighbors of enqueued vertices until the whole component is traversed

	        while (queue.length > 0) {
	          var v = queue.shift();
	          v.getNeighbors().forEach(function (n) {
	            if (visited[n.index] || v1 == n || v2 == n) return;
	            queue.push(n);
	            visited[n.index] = true;
	            processed++;
	          });
	        }

	        return processed == va.length - 2;
	      }

	      this.setItemIndices();
	      var separationPairs = [];

	      for (var i = 0; i < va.length - 1; i++) {
	        for (var j = i + 1; j < va.length; j++) {
	          if (!remainsConnectedWithout(va[i], va[j])) separationPairs.push([va[i], va[j]]);
	        }
	      }

	      return separationPairs;
	    }
	  }, {
	    key: "findBlockSeparationPairsB",
	    value: function findBlockSeparationPairsB() {
	      var dfsCounter = 0;
	      var dfsNumber = [];
	      var dfsVertex = [];
	      var low1 = [];
	      var low2 = [];
	      var parent = [];
	      var children = [];
	      var nd = [];
	      var flag = [];
	      var separationPairs = [];
	      var removed = [];
	      var This = this;
	      var VLen = This.vertices.length;
	      this.edges.forEach(function (e) {
	        delete e.spTreeEdge;
	      });

	      function traverse(V, P) {
	        var v = V.index;
	        children[v] = [];
	        dfsNumber[v] = dfsCounter++;
	        dfsVertex[dfsNumber[v]] = V;
	        parent[v] = P;
	        low1[v] = low2[v] = dfsNumber[v];
	        nd[v] = 1;
	        V.edges.forEach(function (e) {
	          var W = e.getOtherEnd(V);
	          var w = W.index;

	          if (dfsNumber[w] === undefined) {
	            e.spTreeEdge = true;
	            children[v].push(W);
	            traverse(W, V);

	            if (low1[w] < low1[v]) {
	              low2[v] = Math.min(low1[v], low2[w]);
	              low1[v] = low1[w];
	            } else if (low1[w] == low1[v]) {
	              low2[v] = Math.min(low2[v], low2[w]);
	            } else {
	              low2[v] = Math.min(low2[v], low1[w]);
	            }

	            nd[v] += nd[w];
	          } else if (dfsNumber[w] < dfsNumber[v] && (w != P.index || flag[v])) {
	            if (dfsNumber[w] < low1[v]) {
	              low2[v] = low1[v];
	              low1[v] = dfsNumber[w];
	            } else if (dfsNumber[w] > low1[v]) {
	              low2[v] = Math.min(low2[v], dfsNumber[w]);
	            }
	          }

	          if (W == P) flag[v] = true;
	        });

	        if (P) {
	          // type A separation pairs
	          var X = dfsVertex[low1[v]];
	          var t3s = nd[v];
	          if (X != P && low2[v] >= dfsNumber[P.index] && t3s < VLen - 2) separationPairs.push([X, P]);else if (dfsNumber[X.index] > 0 && intermLinksOnlyToSubtree(X, P, V)) separationPairs.push([X, P]);
	        }

	        var sameLow = false;
	        getChildren(V).forEach(function (Q) {
	          if (low1[v] == low1[Q.index]) {
	            sameLow = true;
	            return $break;
	          }
	        });

	        if (nd[v] > 1 && !sameLow) {
	          var vc = This.createVertex();
	          vc.index = This.vertices.length - 1;
	          V.edges.slice(0).forEach(function (e) {
	            if (!e.spTreeEdge) {
	              var W = e.getOtherEnd(V);
	              if (dfsNumber[v] > dfsNumber[W.index]) e.changeVertex(V, vc);
	            }
	          });
	          var ce = This.createEdge(V, vc);
	          ce.index = This.edges.length - 1;
	          ce.spTreeEdge = true;
	          dfsNumber[vc.index] = dfsNumber[v]; //dfsVertex[dfsNumber[vc.index]] = vc;

	          low1[vc.index] = low1[v];
	          nd[vc.index] = 1;
	          parent[vc.index] = V;
	          reduce(vc, V);
	          removed.push(vc);
	        } // if at least 2 non-tree edges are incident to V, reduce for V


	        var nontreeEdges = 0;
	        V.edges.forEach(function (e) {
	          if (!e.spTreeEdge) nontreeEdges++;
	        });

	        if (nontreeEdges > 1) {
	          reduce(V, V);
	          removed.push(V);
	        }
	      }

	      function pathNodesBetween(a, d) {
	        var nodes = [];

	        while (parent[d.index] != a) {
	          nodes.push(parent[d.index]);
	          d = parent[d.index];
	        }

	        return nodes;
	      }

	      function intermLinksOnlyToSubtree(a, d, v) {
	        var intermNodes = pathNodesBetween(a, d);
	        var onlyToSubtree = true;
	        intermNodes.forEach(function (node) {
	          node.edges.forEach(function (e) {
	            var w = e.getOtherEnd(node);
	            if (w == a || w == d) return;
	            if (dfsNumber[w.index] === undefined) onlyToSubtree = false;else if (dfsNumber[w.index] < dfsNumber[a.index]) onlyToSubtree = false;else if (dfsNumber[w.index] > dfsNumber[d.index] && dfsNumber[w.index] < dfsNumber[v.index]) onlyToSubtree = false;else if (low1[w.index] < dfsNumber[a.index]) onlyToSubtree = false;
	          });
	          if (!onlyToSubtree) return $break;
	        });
	        return onlyToSubtree;
	      }

	      function getChildren(V) {
	        var v = V.index;
	        var children = [];
	        V.edges.forEach(function (e) {
	          if (e.spTreeEdge) {
	            var W = e.getOtherEnd(V);
	            if (dfsNumber[v] < dfsNumber[W.index]) children.push(W);
	          }
	        });
	        return children;
	      }

	      function reduce(V, rep) {
	        var v = V.index;
	        var outNodes = [];
	        var inNodes = []; // find the outgoing and incoming non-tree links

	        V.edges.forEach(function (e) {
	          if (e.spTreeEdge) return;
	          var W = e.getOtherEnd(V);

	          if (dfsNumber[v] > dfsNumber[W.index]) {
	            if (!outNodes.includes(W)) outNodes.push(W);
	          } else {
	            if (!inNodes.includes(W)) inNodes.push(W);
	          }
	        }); // sort links by the DFS number of their other end

	        outNodes.sort(sortByDfsNumber);
	        inNodes.sort(sortByDfsNumber); // replace the specified node in the tree with a path of virtual nodes

	        var outReplacement = [];
	        outNodes.forEach(function (n) {
	          var r = This.createVertex();
	          r.replacementFor = rep;
	          r.index = This.vertices.length - 1;
	          nd[r.index] = nd[v];
	          outReplacement.push(r);
	        });
	        var inReplacement = [];
	        inNodes.forEach(function (n) {
	          var r = This.createVertex();
	          r.replacementFor = rep;
	          r.index = This.vertices.length - 1;
	          nd[r.index] = nd[v];
	          inReplacement.push(r);
	        });
	        var replacement = [];
	        outReplacement.forReverse(function (v) {
	          replacement.push(v);
	        });
	        inReplacement.forReverse(function (v) {
	          replacement.push(v);
	        });

	        for (var i = 0; i < replacement.length - 1; i++) {
	          var e = This.createEdge(replacement[i], replacement[i + 1]);
	          e.index = This.edges.length - 1;
	          e.replacementFor = rep;
	          e.spTreeEdge = true;
	        } // move edges from V to virtual nodes


	        var parentEdge = null;
	        var childEdges = [];
	        V.edges.forEach(function (e) {
	          if (e.spTreeEdge) {
	            var W = e.getOtherEnd(V);
	            if (dfsNumber[v] < dfsNumber[W.index]) childEdges.push(e);else if (dfsNumber[v] >= dfsNumber[W.index]) parentEdge = e;
	          }
	        });

	        if (parentEdge) {
	          parentEdge.changeVertex(V, replacement[0]);
	          parentEdge.replacementFor = rep;
	        }

	        childEdges.forEach(function (childEdge) {
	          childEdge.changeVertex(V, replacement[replacement.length - 1]);
	          childEdge.replacementFor = rep;
	        });
	        parent[replacement[0].index] = parent[v];

	        for (var i = 0; i < outNodes.length; i++) {
	          var u = outNodes[i];
	          var uiOut = V.getCommonEdges(u);
	          uiOut.forEach(function (e) {
	            if (!e.spTreeEdge) e.changeVertex(V, outReplacement[i]);
	          });
	          low1[outReplacement[i].index] = low1[v];
	          dfsNumber[outReplacement[i].index] = dfsNumber[v];
	        }

	        for (var i = 0; i < inNodes.length; i++) {
	          var w = inNodes[i];
	          var wiIn = V.getCommonEdges(w);
	          wiIn.forEach(function (e) {
	            if (!e.spTreeEdge) e.changeVertex(V, inReplacement[i]);
	          });
	          low1[inReplacement[i].index] = low1[v];
	          dfsNumber[inReplacement[i].index] = dfsNumber[v];
	        }
	      }

	      function sortByDfsNumber(v1, v2) {
	        if (dfsNumber[v1.index] < dfsNumber[v2.index]) return -1;
	        if (dfsNumber[v1.index] > dfsNumber[v2.index]) return 1;
	        return 0;
	      }

	      function childOnPathTo(a, d) {
	        while (parent[d.index] != a) {
	          d = parent[d.index];
	        }

	        return d;
	      }

	      this.setItemIndices();
	      traverse(this.vertices[0], null);
	      removed.forEach(function (V) {
	        collections.Utils.remove(This.vertices, V);
	      });
	      var candidates = [];
	      var cutPairs = this.getCutPairs();
	      cutPairs.forEach(function (pair) {
	        if (!(pair[0].spTreeEdge && pair[1].spTreeEdge)) return; // skip root / leaf pairs

	        var e1v = pair[0].getEnds();
	        var e2v = pair[1].getEnds();
	        e1v.sort(sortByDfsNumber);
	        e2v.sort(sortByDfsNumber);
	        if (!parent[e1v[0].index] && nd[e2v[1].index] === 1) return;
	        if (!parent[e2v[0].index] && nd[e1v[1].index] === 1) return;
	        var e1Vertices = [];
	        e1Vertices.push(pair[0].origin);
	        e1Vertices.push(pair[0].destination);
	        var e2Vertices = [];
	        e2Vertices.push(pair[1].origin);
	        e2Vertices.push(pair[1].destination);

	        for (var i = 0; i < e1Vertices.length; i++) {
	          for (var j = 0; j < e2Vertices.length; j++) {
	            if (e1Vertices[i] != e2Vertices[j]) candidates.push([e1Vertices[i], e2Vertices[j]]);
	          }
	        }
	      });
	      candidates.forEach(function (pair) {
	        var a, d;

	        if (dfsNumber[pair[0].index] < dfsNumber[pair[1].index]) {
	          a = pair[0];
	          d = pair[1];
	        } else {
	          d = pair[0];
	          a = pair[1];
	        }

	        if (a.replacementFor) a = a.replacementFor;
	        if (d.replacementFor) d = d.replacementFor;
	        if (a == d) return;
	        var t3s = t3Sizes(a, d, children[d.index][0], children[d.index]);
	        if (t3s[1] != 0 && t3s[0] + t3s[2] != 0 && !separationPairs.any(function (e) {
	          return e[0] == a && e[1] == d;
	        })) separationPairs.push([a, d]);
	      });

	      function t3Sizes(a, d, v, children) {
	        var sizeOfV3 = children.length == 0 ? 0 : nd[v.index];
	        var U = childOnPathTo(a, d);
	        var sizeOfV2 = nd[U.index] - sizeOfV3 - 1;
	        children.forEach(function (W) {
	          if (W == v) return;
	          if (low1[W.index] < dfsNumber[a.index]) sizeOfV2 -= nd[W.index];
	        });
	        var sizeOfV1 = VLen - sizeOfV2 - sizeOfV3 - 2;
	        return [sizeOfV1, sizeOfV2, sizeOfV3];
	      }

	      return separationPairs;
	    }
	  }, {
	    key: "depthFirstSearch",
	    value: function depthFirstSearch(start) {
	      this.setItemIndices();
	      this.searchCounter = 0;
	      this.searchOrder = createIdArray(this.vertices.length, -1);
	      this.searchParent = createIdArray(this.vertices.length, -1);
	      this.backMostEdges = createIdArray(this.vertices.length, -1);
	      if (start != null) this.searchComponent(start.index, start.index);

	      for (var v = 0; v < this.vertices.length; v++) {
	        if (this.searchOrder[v] == -1) this.searchComponent(v, v);
	      }
	    }
	  }, {
	    key: "searchComponent",
	    value: function searchComponent(origin, dest) {
	      var destVertex = this.vertices[dest];
	      this.searchOrder[dest] = this.searchCounter++;
	      this.searchParent[dest] = origin;
	      this.backMostEdges[dest] = this.searchOrder[dest];

	      var _iterator24 = _createForOfIteratorHelper(destVertex.edges),
	          _step24;

	      try {
	        for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
	          var edge = _step24.value;
	          var test = edge.getOtherEnd(destVertex).index;

	          if (this.searchOrder[test] == -1) {
	            this.searchComponent(dest, test);
	            if (this.backMostEdges[dest] > this.backMostEdges[test]) this.backMostEdges[dest] = this.backMostEdges[test];
	          } else if (test != origin) {
	            if (this.backMostEdges[dest] > this.searchOrder[test]) this.backMostEdges[dest] = this.searchOrder[test];
	          }
	        }
	      } catch (err) {
	        _iterator24.e(err);
	      } finally {
	        _iterator24.f();
	      }
	    }
	  }, {
	    key: "getStNumbering",
	    value: function getStNumbering(sink) {
	      var verticesInStOrder = [];
	      this.stOrder = createIdArray(this.vertices.length, -1);
	      var oldVertices = createBoolArray(this.vertices.length);
	      var oldEdges = createBoolArray(this.edges.length);

	      if (this.vertices.length == 1) {
	        verticesInStOrder.push(this.vertices[0]);
	        return verticesInStOrder;
	      } // compute preorder and low numberings


	      this.depthFirstSearch(sink);
	      var stack = [];
	      var s = null,
	          t = null; // mark s, t, and (s, t) old, all other vertices and edges new

	      var _iterator25 = _createForOfIteratorHelper(this.vertices),
	          _step25;

	      try {
	        for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
	          var vertex = _step25.value;
	          var n = vertex.index;

	          if (this.searchOrder[n] == 0) {
	            t = vertex;
	            oldVertices[n] = true;
	          } else if (this.searchOrder[n] == 1) {
	            s = vertex;
	            oldVertices[n] = true;
	          } else {
	            oldVertices[n] = false;
	          }
	        }
	      } catch (err) {
	        _iterator25.e(err);
	      } finally {
	        _iterator25.f();
	      }

	      var _iterator26 = _createForOfIteratorHelper(this.edges),
	          _step26;

	      try {
	        for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
	          var _edge = _step26.value;
	          oldEdges[_edge.index] = _edge.joins(s, t);
	        } // initialize stack to contain s on top of t

	      } catch (err) {
	        _iterator26.e(err);
	      } finally {
	        _iterator26.f();
	      }

	      stack.push(t);
	      stack.push(s);
	      var i = 0;

	      while (true) {
	        var v = stack.pop();

	        if (v == t) {
	          this.stOrder[v.index] = i;
	          verticesInStOrder.push(v);
	          break;
	        }

	        var path = this.findPath(v, oldVertices, oldEdges);

	        if (path.length > 0) {
	          // if path not null, add its vertices to stack in reverse order
	          var vstack = [];

	          var _iterator27 = _createForOfIteratorHelper(path),
	              _step27;

	          try {
	            for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
	              var edge = _step27.value;
	              vstack.push(v);
	              v = edge.getOtherEnd(v);
	            }
	          } catch (err) {
	            _iterator27.e(err);
	          } finally {
	            _iterator27.f();
	          }

	          while (vstack.length > 0) {
	            stack.push(vstack.pop());
	          }
	        } else {
	          // else number(v):= i:= i + 1;
	          this.stOrder[v.index] = i;
	          verticesInStOrder.push(v);
	          i++;
	        }
	      }

	      return verticesInStOrder;
	    }
	  }, {
	    key: "convertToStGraph",
	    value: function convertToStGraph(sink) {
	      var reversedEdges = [];
	      this.getStNumbering(sink);

	      var _iterator28 = _createForOfIteratorHelper(this.edges),
	          _step28;

	      try {
	        for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
	          var e = _step28.value;

	          if (this.stOrder[e.origin.index] > this.stOrder[e.destination.index]) {
	            e.reverse();
	            reversedEdges.push(e);
	          }
	        }
	      } catch (err) {
	        _iterator28.e(err);
	      } finally {
	        _iterator28.f();
	      }

	      return reversedEdges;
	    }
	  }, {
	    key: "isCycleEdge",
	    value: function isCycleEdge(edge) {
	      return !(this.searchParent[edge.origin.index] == edge.destination.index) && !(this.searchParent[edge.destination.index] == edge.origin.index);
	    }
	  }, {
	    key: "findPath",
	    value: function findPath(v, oldVertices, oldEdges) {
	      var path = []; // (a) if there is a new cycle edge {v, w} where w is ancestor of v in the DFS

	      var _iterator29 = _createForOfIteratorHelper(v.edges),
	          _step29;

	      try {
	        for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
	          var edge = _step29.value;
	          var w = edge.getOtherEnd(v);

	          if (!oldEdges[edge.index] && this.isCycleEdge(edge) && this.searchOrder[w.index] < this.searchOrder[v.index]) {
	            oldEdges[edge.index] = true;
	            path.push(edge);
	            return path;
	          }
	        } // (b) if there is a new tree edge v->w

	      } catch (err) {
	        _iterator29.e(err);
	      } finally {
	        _iterator29.f();
	      }

	      var _iterator30 = _createForOfIteratorHelper(v.edges),
	          _step30;

	      try {
	        for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
	          var _edge2 = _step30.value;

	          var _w = _edge2.getOtherEnd(v);

	          if (!oldEdges[_edge2.index] && !this.isCycleEdge(_edge2) && this.searchParent[_w.index] == v.index && this.searchOrder[_w.index] > this.searchOrder[v.index]) {
	            oldEdges[_edge2.index] = true;
	            path.push(_edge2);

	            while (!oldVertices[_w.index]) {
	              var found = false;

	              var _iterator32 = _createForOfIteratorHelper(_w.edges),
	                  _step32;

	              try {
	                for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
	                  var _testEdge = _step32.value;

	                  if (!oldEdges[_testEdge.index] && this.searchOrder[_testEdge.getOtherEnd(_w).index] == this.backMostEdges[_w.index]) {
	                    oldVertices[_w.index] = true;
	                    oldEdges[_testEdge.index] = true;
	                    path.push(_testEdge);
	                    found = true;
	                    break;
	                  }
	                }
	              } catch (err) {
	                _iterator32.e(err);
	              } finally {
	                _iterator32.f();
	              }

	              if (!found) {
	                var _iterator33 = _createForOfIteratorHelper(_w.edges),
	                    _step33;

	                try {
	                  for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
	                    var testEdge = _step33.value;

	                    if (!oldEdges[testEdge.index] && this.searchParent[testEdge.getOtherEnd(_w).index] == _w.index && this.backMostEdges[testEdge.getOtherEnd(_w).index] == this.backMostEdges[_w.index]) {
	                      oldVertices[_w.index] = true;
	                      oldEdges[testEdge.index] = true;
	                      path.push(testEdge);
	                      _w = testEdge.getOtherEnd(_w);
	                      break;
	                    }
	                  }
	                } catch (err) {
	                  _iterator33.e(err);
	                } finally {
	                  _iterator33.f();
	                }
	              }
	            }

	            return path;
	          }
	        } // (c) if there is a new cycle edge {v, w} where v is ancestor of w in the DFS

	      } catch (err) {
	        _iterator30.e(err);
	      } finally {
	        _iterator30.f();
	      }

	      var _iterator31 = _createForOfIteratorHelper(v.edges),
	          _step31;

	      try {
	        for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
	          var _edge3 = _step31.value;

	          var _w2 = _edge3.getOtherEnd(v);

	          if (!oldEdges[_edge3.index] && this.isCycleEdge(_edge3) && this.searchOrder[v.index] < this.searchOrder[_w2.index]) {
	            oldEdges[_edge3.index] = true;
	            path.push(_edge3);

	            while (!oldVertices[_w2.index]) {
	              var _iterator34 = _createForOfIteratorHelper(_w2.edges),
	                  _step34;

	              try {
	                for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
	                  var _testEdge2 = _step34.value;

	                  if (!oldEdges[_testEdge2.index] && _testEdge2.getOtherEnd(_w2).index == this.searchParent[_w2.index]) {
	                    oldVertices[_w2.index] = true;
	                    oldEdges[_testEdge2.index] = true;
	                    path.push(_testEdge2);
	                    _w2 = _testEdge2.getOtherEnd(_w2);
	                    break;
	                  }
	                }
	              } catch (err) {
	                _iterator34.e(err);
	              } finally {
	                _iterator34.f();
	              }
	            }

	            return path;
	          }
	        } // (d) let path be the null path

	      } catch (err) {
	        _iterator31.e(err);
	      } finally {
	        _iterator31.f();
	      }

	      return path;
	    }
	  }, {
	    key: "isPlanar",
	    value: function isPlanar() {
	      var biconnectedComponents = this.getBiconnectedComponents();

	      var _iterator35 = _createForOfIteratorHelper(biconnectedComponents),
	          _step35;

	      try {
	        for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
	          var block = _step35.value;
	          if (!block.isPlanarSingleBicomponent({})) return false;
	        }
	      } catch (err) {
	        _iterator35.e(err);
	      } finally {
	        _iterator35.f();
	      }

	      return true;
	    }
	  }, {
	    key: "isPlanarSingleBicomponent",
	    value: function isPlanarSingleBicomponent(embeddingInfo) {
	      var edgePermNodes = [];
	      if (this.vertices.length <= 2) return true;
	      var verticesInStOrder = embeddingInfo.verticesInStOrder;
	      if (verticesInStOrder == null) verticesInStOrder = this.getStNumbering();
	      var pqTree = new PQTree();

	      var _iterator36 = _createForOfIteratorHelper(this.edges),
	          _step36;

	      try {
	        for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
	          var _edge5 = _step36.value;
	          edgePermNodes[_edge5.index] = new PQTree.Node(_edge5);
	        }
	      } catch (err) {
	        _iterator36.e(err);
	      } finally {
	        _iterator36.f();
	      }

	      var currentVertex = verticesInStOrder[0];

	      var _iterator37 = _createForOfIteratorHelper(currentVertex.edges),
	          _step37;

	      try {
	        for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
	          var _edge6 = _step37.value;
	          pqTree.root.addChild(edgePermNodes[_edge6.index]);
	        } //pqTree.Print();

	      } catch (err) {
	        _iterator37.e(err);
	      } finally {
	        _iterator37.f();
	      }

	      for (var j = 1; j < verticesInStOrder.length; j++) {
	        var edgeNodes = [];
	        currentVertex = verticesInStOrder[j];

	        var _iterator38 = _createForOfIteratorHelper(currentVertex.edges),
	            _step38;

	        try {
	          for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
	            var _edge4 = _step38.value;
	            if (this.stOrder[_edge4.getOtherEnd(currentVertex).index] < j) edgeNodes.push(edgePermNodes[_edge4.index]);
	          }
	        } catch (err) {
	          _iterator38.e(err);
	        } finally {
	          _iterator38.f();
	        }

	        var pertRoot = pqTree.reduction(edgeNodes);
	        if (pertRoot == null) return false; //pqTree.Print();
	        //pertRoot.Print();

	        if (j < verticesInStOrder.length - 1) {
	          var newRoot = new PQTree.Node();
	          edgeNodes = [];

	          var _iterator39 = _createForOfIteratorHelper(currentVertex.edges),
	              _step39;

	          try {
	            for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
	              var edge = _step39.value;
	              if (this.stOrder[edge.getOtherEnd(currentVertex).index] > j) edgeNodes.push(edgePermNodes[edge.index]);
	            }
	          } catch (err) {
	            _iterator39.e(err);
	          } finally {
	            _iterator39.f();
	          }

	          if (edgeNodes.length == 1) {
	            newRoot = edgeNodes[0];
	          } else {
	            var _iterator40 = _createForOfIteratorHelper(edgeNodes),
	                _step40;

	            try {
	              for (_iterator40.s(); !(_step40 = _iterator40.n()).done;) {
	                var pqNode = _step40.value;
	                newRoot.addChild(pqNode);
	              }
	            } catch (err) {
	              _iterator40.e(err);
	            } finally {
	              _iterator40.f();
	            }
	          }

	          var pertRootParent = pertRoot.parent;

	          if (pertRoot.type == NodeType.qNode) {
	            pertRoot.replaceFullChildrenWith(newRoot);

	            if (!pertRoot.pseudoRoot) {
	              if (pertRoot.twoChildrenLeft()) {
	                pertRoot.type = NodeType.pNode;
	              } else if (pertRoot.endMostChildren.count == 1) {
	                if (pertRoot == pqTree.root) {
	                  newRoot.parent = null;
	                  pqTree.root = newRoot;
	                } else {
	                  pertRoot.parent.replaceChild(pertRoot, newRoot);
	                }
	              }
	            }
	          } else {
	            if (pertRoot == pqTree.root) {
	              pqTree.root = newRoot;
	            } else {
	              pertRoot.parent.replaceChild(pertRoot, newRoot);
	            }
	          }

	          pertRoot.reinit(false);
	          if (pertRootParent != null) pertRootParent.reinit(true); //pqTree.Print();
	        }
	      }

	      if (embeddingInfo.savePqTree) embeddingInfo.savedPqTree = pqTree;
	      return true;
	    }
	  }, {
	    key: "getPlanarEmbedding",
	    value: function getPlanarEmbedding() {
	      var entireEmbedding = new Embedding(this);
	      var biconnectedComponents = this.getBiconnectedComponents(true);

	      var _iterator41 = _createForOfIteratorHelper(biconnectedComponents),
	          _step41;

	      try {
	        for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
	          var bic = _step41.value;
	          var bicompEmbedding = bic.getPlanarEmbeddingSingleBicomp({});
	          entireEmbedding.addBlockEmbedding(bic, bicompEmbedding);
	        }
	      } catch (err) {
	        _iterator41.e(err);
	      } finally {
	        _iterator41.f();
	      }

	      return entireEmbedding;
	    }
	  }, {
	    key: "getPlanarEmbeddingSingleBicomp",
	    value: function getPlanarEmbeddingSingleBicomp(embeddingInfo) {
	      var embedding = new Map();

	      if (this.vertices.length > 2) {
	        var tVertex = this.getUpwardEmbedding(embedding, embeddingInfo);
	        if (tVertex != null) embedding = this.entireEmbed(embedding, tVertex);
	      } else {
	        var _iterator42 = _createForOfIteratorHelper(this.vertices),
	            _step42;

	        try {
	          for (_iterator42.s(); !(_step42 = _iterator42.n()).done;) {
	            var vertex = _step42.value;
	            embedding.set(vertex, []);

	            var _iterator43 = _createForOfIteratorHelper(vertex.edges),
	                _step43;

	            try {
	              for (_iterator43.s(); !(_step43 = _iterator43.n()).done;) {
	                var edge = _step43.value;
	                embedding.get(vertex).push(edge);
	              }
	            } catch (err) {
	              _iterator43.e(err);
	            } finally {
	              _iterator43.f();
	            }
	          }
	        } catch (err) {
	          _iterator42.e(err);
	        } finally {
	          _iterator42.f();
	        }
	      }

	      return embedding;
	    }
	    /**
	    * Should be called on a planar graph.
	    * @param {Map} [embedding] Receives the embedding lists.
	       * @param {Map} [embeddingInfo] Optional.
	    * @returns {Vertex} The t node in st ordering.
	    */

	  }, {
	    key: "getUpwardEmbedding",
	    value: function getUpwardEmbedding(embedding, embeddingInfo) {
	      this.setItemIndices();
	      var pqTree = new PQTree();
	      var nodemap = new Map();
	      var edgePQNodes = [];

	      var _iterator44 = _createForOfIteratorHelper(this.edges),
	          _step44;

	      try {
	        for (_iterator44.s(); !(_step44 = _iterator44.n()).done;) {
	          var _edge8 = _step44.value;
	          edgePQNodes[_edge8.index] = new PQTree.Node(null, _edge8);
	        }
	      } catch (err) {
	        _iterator44.e(err);
	      } finally {
	        _iterator44.f();
	      }

	      var upwardEdges = [];
	      upwardEdges.push([]);
	      var verticesInStOrder = embeddingInfo.verticesInStOrder;
	      if (verticesInStOrder == null) verticesInStOrder = this.getStNumbering(); // start with a P node corresponding to the source vertex in the st-order

	      var currentVertex = verticesInStOrder[0];

	      var _iterator45 = _createForOfIteratorHelper(currentVertex.edges),
	          _step45;

	      try {
	        for (_iterator45.s(); !(_step45 = _iterator45.n()).done;) {
	          var _edge9 = _step45.value;
	          pqTree.root.addChild(edgePQNodes[_edge9.index]);
	        }
	      } catch (err) {
	        _iterator45.e(err);
	      } finally {
	        _iterator45.f();
	      }

	      for (var j = 1; j < verticesInStOrder.length; j++) {
	        // run PQ-tree reduction to gather the non-virtual edges
	        // that connect to the next vertex in st-order
	        var edgeNodes = [];
	        currentVertex = verticesInStOrder[j];

	        var _iterator46 = _createForOfIteratorHelper(currentVertex.edges),
	            _step46;

	        try {
	          for (_iterator46.s(); !(_step46 = _iterator46.n()).done;) {
	            var _edge7 = _step46.value;
	            if (this.stOrder[_edge7.getOtherEnd(currentVertex).index] < j) edgeNodes.push(edgePQNodes[_edge7.index]);
	          }
	        } catch (err) {
	          _iterator46.e(err);
	        } finally {
	          _iterator46.f();
	        }

	        var pertinentRoot = pqTree.reduction(edgeNodes);
	        if (pertinentRoot == null) return null;
	        var fullLeaves = pertinentRoot.getFullLeaves();
	        upwardEdges.push(fullLeaves);

	        if (j < verticesInStOrder.length - 1) {
	          // replace the pertinent root with a P node, parent for the new virtual edges
	          edgeNodes = [];

	          var _iterator47 = _createForOfIteratorHelper(currentVertex.edges),
	              _step47;

	          try {
	            for (_iterator47.s(); !(_step47 = _iterator47.n()).done;) {
	              var edge = _step47.value;
	              if (this.stOrder[edge.getOtherEnd(currentVertex).index] > j) edgeNodes.push(edgePQNodes[edge.index]);
	            }
	          } catch (err) {
	            _iterator47.e(err);
	          } finally {
	            _iterator47.f();
	          }

	          var newRoot = edgeNodes.length == 1 ? edgeNodes[0] : new PQTree.Node();

	          if (edgeNodes.length > 1) {
	            var _iterator48 = _createForOfIteratorHelper(edgeNodes),
	                _step48;

	            try {
	              for (_iterator48.s(); !(_step48 = _iterator48.n()).done;) {
	                var pqNode = _step48.value;
	                newRoot.addChild(pqNode);
	              }
	            } catch (err) {
	              _iterator48.e(err);
	            } finally {
	              _iterator48.f();
	            }
	          }

	          var pertRootParent = pertinentRoot.parent;

	          if (pertinentRoot.type == NodeType.qNode && (pertinentRoot.label != NodeLabel.full || pertinentRoot.pseudoRoot)) {
	            var to = pertinentRoot.getFullLeavesTo();
	            var from = pertinentRoot.getFullLeavesFrom();
	            pertinentRoot.replaceFullChildrenWith(newRoot);
	            var dNode = new PQTree.Node(NodeType.directionIndicator, null);
	            nodemap.set(dNode, currentVertex);
	            dNode.parent = newRoot.parent;

	            if (from != null) {
	              from.immediateSiblings.replace(newRoot, dNode);
	              dNode.immediateSiblings.add(from);
	              newRoot.immediateSiblings.replace(from, dNode);
	              dNode.immediateSiblings.add(newRoot);
	              dNode.direction = newRoot;
	            } else if (to != null) {
	              to.immediateSiblings.replace(newRoot, dNode);
	              dNode.immediateSiblings.add(to);
	              newRoot.immediateSiblings.replace(to, dNode);
	              dNode.immediateSiblings.add(newRoot);
	              dNode.direction = to;
	            }

	            if (!pertinentRoot.pseudoRoot) {
	              if (pertinentRoot.twoChildrenLeft()) {
	                pertinentRoot.type = NodeType.pNode;
	              } else if (pertinentRoot.endMostChildren.count == 1) {
	                if (pertinentRoot == pqTree.root) {
	                  newRoot.parent = null;
	                  pqTree.root = newRoot;
	                } else {
	                  pertinentRoot.parent.replaceChild(pertinentRoot, newRoot);
	                }
	              }
	            }
	          } else {
	            if (pertinentRoot == pqTree.root) pqTree.root = newRoot;else pertinentRoot.parent.replaceChild(pertinentRoot, newRoot);
	          }

	          pertinentRoot.reinit(false);
	          if (pertRootParent != null) pertRootParent.reinit(true);
	        }
	      } // reverse direction indicators to match the desired edge order if specified


	      var desiredOrder = embeddingInfo.tEdgeOrder;

	      if (desiredOrder != null) {
	        var h = verticesInStOrder.length - 1;
	        var currentOrder = [];

	        var _iterator49 = _createForOfIteratorHelper(upwardEdges[h]),
	            _step49;

	        try {
	          for (_iterator49.s(); !(_step49 = _iterator49.n()).done;) {
	            var node = _step49.value;
	            currentOrder.push(node.data);
	          }
	        } catch (err) {
	          _iterator49.e(err);
	        } finally {
	          _iterator49.f();
	        }

	        var qNodes = [];
	        pqTree.root.getAllNodes(qNodes, NodeType.qNode);

	        for (var _i = 0, _qNodes = qNodes; _i < _qNodes.length; _i++) {
	          var qNode = _qNodes[_i];
	          var leaves = qNode.getEndmostLeaves();
	          var dCurrent = currentOrder.indexOf(leaves[0].data) - currentOrder.indexOf(leaves[1].data);
	          var dDesired = desiredOrder.indexOf(leaves[0].data) - desiredOrder.indexOf(leaves[1].data);

	          if (dCurrent * dDesired < 0) {
	            var _iterator50 = _createForOfIteratorHelper(qNode.getQChildren()),
	                _step50;

	            try {
	              for (_iterator50.s(); !(_step50 = _iterator50.n()).done;) {
	                var child = _step50.value;
	                if (child.Type == NodeType.directionIndicator) child.readInReverseDirection = !child.readInReverseDirection;
	              }
	            } catch (err) {
	              _iterator50.e(err);
	            } finally {
	              _iterator50.f();
	            }
	          }
	        }
	      } // reverse order of edges whose node's direction indicator points to the opposite direction


	      for (var _h = verticesInStOrder.length - 1; _h >= 0; _h--) {
	        var _fullLeaves = upwardEdges[_h];

	        for (var k = 0; k < _fullLeaves.length; k++) {
	          var _pqNode = _fullLeaves[k];

	          if (_pqNode.type == NodeType.directionIndicator) {
	            if (_pqNode.readInReverseDirection) {
	              var indexOfNodeToReverse = this.stOrder[nodemap.get(_pqNode).index];
	              var edgesOfNodeToReverse = upwardEdges[indexOfNodeToReverse];
	              var edgesOfNodeReversed = [];

	              for (var x = edgesOfNodeToReverse.length - 1; x >= 0; x--) {
	                var _node = edgesOfNodeToReverse[x];
	                if (_node.type == NodeType.directionIndicator) _node.readInReverseDirection = !_node.readInReverseDirection;
	                edgesOfNodeReversed.push(_node);
	              }

	              upwardEdges[indexOfNodeToReverse] = edgesOfNodeReversed;
	            }
	          }
	        }
	      } // copy the edge order from PQ leaf nodes found after each reduction
	      // to the upward embedding list for each vertex


	      for (var _h2 = 0; _h2 < verticesInStOrder.length; _h2++) {
	        currentVertex = verticesInStOrder[_h2];
	        var _fullLeaves2 = upwardEdges[_h2];
	        var orderedEdges = [];
	        embedding.set(currentVertex, orderedEdges);

	        var _iterator51 = _createForOfIteratorHelper(_fullLeaves2),
	            _step51;

	        try {
	          for (_iterator51.s(); !(_step51 = _iterator51.n()).done;) {
	            var _pqNode2 = _step51.value;
	            if (_pqNode2.type != NodeType.directionIndicator) orderedEdges.push(_pqNode2.data);
	          }
	        } catch (err) {
	          _iterator51.e(err);
	        } finally {
	          _iterator51.f();
	        }
	      }

	      if (embeddingInfo.savePqTree) embeddingInfo.savedPqTree = pqTree;
	      return verticesInStOrder[verticesInStOrder.length - 1];
	    }
	  }, {
	    key: "entireEmbed",
	    value: function entireEmbed(upEmbedding, tVertex) {
	      var entireEmbedding = new Map();

	      var _iterator52 = _createForOfIteratorHelper(upEmbedding.entries()),
	          _step52;

	      try {
	        for (_iterator52.s(); !(_step52 = _iterator52.n()).done;) {
	          var _step52$value = _slicedToArray(_step52.value, 2),
	              vertex = _step52$value[0],
	              edges = _step52$value[1];

	          entireEmbedding.set(vertex, edges.slice());
	        }
	      } catch (err) {
	        _iterator52.e(err);
	      } finally {
	        _iterator52.f();
	      }

	      var oldVertices = createBoolArray(this.vertices.length);
	      this.entireEmbedDfs(upEmbedding, entireEmbedding, tVertex, oldVertices);
	      return entireEmbedding;
	    }
	  }, {
	    key: "entireEmbedDfs",
	    value: function entireEmbedDfs(upEmbedding, entireEmbedding, vertex, oldVertices) {
	      oldVertices[vertex.index] = true;

	      var _iterator53 = _createForOfIteratorHelper(upEmbedding.get(vertex)),
	          _step53;

	      try {
	        for (_iterator53.s(); !(_step53 = _iterator53.n()).done;) {
	          var currentEdge = _step53.value;
	          var otherVertex = currentEdge.getOtherEnd(vertex);
	          entireEmbedding.get(otherVertex).unshift(currentEdge);
	          if (!oldVertices[otherVertex.index]) this.entireEmbedDfs(upEmbedding, entireEmbedding, otherVertex, oldVertices);
	        }
	      } catch (err) {
	        _iterator53.e(err);
	      } finally {
	        _iterator53.f();
	      }
	    }
	  }, {
	    key: "findPlanarSubgraph",
	    value: function findPlanarSubgraph(edgesToDelete, crossingConstrainedEdges) {
	      return this.findPlanarSubgraphByBookEmbedding(edgesToDelete, crossingConstrainedEdges);
	    }
	  }, {
	    key: "findPlanarSubgraphBySimpleEdgeInsertion",
	    value: function findPlanarSubgraphBySimpleEdgeInsertion(edgesToDelete, knownPlanarEdges, crossingConstrainedEdges) {
	      var planarSubgraph = new Graph();
	      this.setItemIndices();
	      var vmap = new Map();
	      var cvmap = new Map();

	      var _iterator54 = _createForOfIteratorHelper(this.vertices),
	          _step54;

	      try {
	        for (_iterator54.s(); !(_step54 = _iterator54.n()).done;) {
	          var v = _step54.value;

	          var _copy2 = new Vertex();

	          _copy2.debugId = v.debugId;
	          vmap.set(v, _copy2);
	          cvmap.set(_copy2, v);
	          planarSubgraph.vertices.push(_copy2);
	        }
	      } catch (err) {
	        _iterator54.e(err);
	      } finally {
	        _iterator54.f();
	      }

	      var emap = new Map();
	      var cemap = new Map();
	      planarSubgraph.vertexOrigToCopyMap = vmap;
	      planarSubgraph.vertexCopyToOrigMap = cvmap;
	      planarSubgraph.edgeOrigToCopyMap = emap;
	      planarSubgraph.edgeCopyToOrigMap = cemap;

	      if (knownPlanarEdges != null) {
	        var _iterator55 = _createForOfIteratorHelper(knownPlanarEdges),
	            _step55;

	        try {
	          for (_iterator55.s(); !(_step55 = _iterator55.n()).done;) {
	            var e = _step55.value;
	            var copy = planarSubgraph.createEdge(vmap.get(e.origin), vmap.get(e.destination));
	            copy.debugId = e.debugId;
	            copy.weight = e.weight;
	            emap.set(e, copy);
	            cemap.set(copy, e);
	          }
	        } catch (err) {
	          _iterator55.e(err);
	        } finally {
	          _iterator55.f();
	        }

	        if (knownPlanarEdges.size == this.edges.length) return planarSubgraph;
	      }

	      if (crossingConstrainedEdges != null) {
	        if (knownPlanarEdges == null) knownPlanarEdges = new Set();

	        var _iterator56 = _createForOfIteratorHelper(crossingConstrainedEdges),
	            _step56;

	        try {
	          for (_iterator56.s(); !(_step56 = _iterator56.n()).done;) {
	            var _e = _step56.value;
	            if (knownPlanarEdges.has(_e)) continue;

	            var _copy = planarSubgraph.createEdge(vmap.get(_e.origin), vmap.get(_e.destination));

	            _copy.debugId = _e.debugId;

	            if (!planarSubgraph.isPlanar()) {
	              edgesToDelete.clear();
	              return this.findPlanarSubgraphBySimpleEdgeInsertion(edgesToDelete, null, crossingConstrainedEdges);
	            }

	            knownPlanarEdges.add(_e);
	            _copy.weight = _e.weight;
	            emap.set(_e, _copy);
	            cemap.set(_copy, _e);
	          }
	        } catch (err) {
	          _iterator56.e(err);
	        } finally {
	          _iterator56.f();
	        }
	      }

	      var _iterator57 = _createForOfIteratorHelper(this.edges),
	          _step57;

	      try {
	        for (_iterator57.s(); !(_step57 = _iterator57.n()).done;) {
	          var _e2 = _step57.value;
	          if (knownPlanarEdges != null && knownPlanarEdges.has(_e2)) continue;

	          var _copy3 = planarSubgraph.createEdge(vmap.get(_e2.origin), vmap.get(_e2.destination));

	          _copy3.debugId = _e2.debugId;

	          if (!planarSubgraph.isPlanar()) {
	            planarSubgraph.removeEdge(_copy3);
	            edgesToDelete.add(_e2);
	          }

	          _copy3.weight = _e2.weight;
	          emap.set(_e2, _copy3);
	          cemap.set(_copy3, _e2);
	        }
	      } catch (err) {
	        _iterator57.e(err);
	      } finally {
	        _iterator57.f();
	      }

	      return planarSubgraph;
	    } // An Efficient Graph Planarization Two-Phase Heuristic
	    // vt Olivier Goldschmidt and Alexan Takvorian

	  }, {
	    key: "findPlanarSubgraphByBookEmbedding",
	    value: function findPlanarSubgraphByBookEmbedding(edgesToDelete, crossingConstrainedEdges) {
	      this.setItemIndices(); // order[vertex.id] will contain the vertex position on the book spine

	      var order = createIdArray(this.vertices.length, -1);
	      var remaining = new Set();

	      var _iterator58 = _createForOfIteratorHelper(this.vertices),
	          _step58;

	      try {
	        for (_iterator58.s(); !(_step58 = _iterator58.n()).done;) {
	          var v = _step58.value;
	          remaining.add(v);
	        }
	      } catch (err) {
	        _iterator58.e(err);
	      } finally {
	        _iterator58.f();
	      }

	      var last = null;

	      for (var i = 0; i < this.vertices.length; ++i) {
	        last = this.minAdjacenciesNeighbor(last, remaining);
	        order[last.index] = i;
	        remaining.delete(last);
	      } //Debug.Assert(remaining.Count == 0);
	      // create corresponding overlap graph


	      var intervals = [];

	      var _iterator59 = _createForOfIteratorHelper(this.edges),
	          _step59;

	      try {
	        for (_iterator59.s(); !(_step59 = _iterator59.n()).done;) {
	          var e = _step59.value;
	          var originPos = order[e.origin.index];
	          var destPos = order[e.destination.index];
	          intervals.push(new Interval(Math.min(originPos, destPos), Math.max(originPos, destPos)));
	        }
	      } catch (err) {
	        _iterator59.e(err);
	      } finally {
	        _iterator59.f();
	      }

	      var overlapGraph = new Factory.OverlapGraph(intervals);
	      var veMap = new Map();

	      for (var _i2 = 0; _i2 < this.edges.length; ++_i2) {
	        veMap.set(overlapGraph.vertices[_i2], this.edges[_i2]);
	      } // find two max. sets of non-crossing edges embeddable on each side


	      var maxIndependentSet = overlapGraph.maxIndependentSet();
	      var planarEdges = new Set();

	      var _iterator60 = _createForOfIteratorHelper(maxIndependentSet),
	          _step60;

	      try {
	        for (_iterator60.s(); !(_step60 = _iterator60.n()).done;) {
	          var _v4 = _step60.value;
	          planarEdges.add(veMap.get(_v4));
	        }
	      } catch (err) {
	        _iterator60.e(err);
	      } finally {
	        _iterator60.f();
	      }

	      var _iterator61 = _createForOfIteratorHelper(maxIndependentSet),
	          _step61;

	      try {
	        for (_iterator61.s(); !(_step61 = _iterator61.n()).done;) {
	          var _v5 = _step61.value;
	          collections.Utils.remove(overlapGraph.intervals, overlapGraph.vertexIntervals.get(_v5));
	          overlapGraph.removeVertex(_v5);
	        }
	      } catch (err) {
	        _iterator61.e(err);
	      } finally {
	        _iterator61.f();
	      }

	      maxIndependentSet = overlapGraph.maxIndependentSet();

	      var _iterator62 = _createForOfIteratorHelper(maxIndependentSet),
	          _step62;

	      try {
	        for (_iterator62.s(); !(_step62 = _iterator62.n()).done;) {
	          var _v6 = _step62.value;
	          planarEdges.add(veMap.get(_v6));
	        }
	      } catch (err) {
	        _iterator62.e(err);
	      } finally {
	        _iterator62.f();
	      }

	      return this.findPlanarSubgraphBySimpleEdgeInsertion(edgesToDelete, planarEdges, crossingConstrainedEdges);
	    }
	  }, {
	    key: "minAdjacenciesNeighbor",
	    value: function minAdjacenciesNeighbor(vertex, vset) {
	      if (vertex == null) return this.minDegreeVertex(vset);
	      var minAdjNeighbor = null;
	      var minAdj = Number.MAX_SAFE_INTEGER;

	      var _iterator63 = _createForOfIteratorHelper(vertex.edges),
	          _step63;

	      try {
	        for (_iterator63.s(); !(_step63 = _iterator63.n()).done;) {
	          var e = _step63.value;
	          var neighbor = e.getOtherEnd(vertex);
	          if (!vset.has(neighbor)) continue;
	          var adj = this.countAdjacencies(neighbor, vset);

	          if (adj < minAdj) {
	            minAdj = adj;
	            minAdjNeighbor = neighbor;
	          }
	        }
	      } catch (err) {
	        _iterator63.e(err);
	      } finally {
	        _iterator63.f();
	      }

	      return minAdjNeighbor || this.minDegreeVertex(vset);
	    }
	  }, {
	    key: "minDegreeVertex",
	    value: function minDegreeVertex(vset) {
	      var minDegree = Number.MAX_SAFE_INTEGER;
	      var minDegreeVertex = null;

	      var _iterator64 = _createForOfIteratorHelper(vset),
	          _step64;

	      try {
	        for (_iterator64.s(); !(_step64 = _iterator64.n()).done;) {
	          var v = _step64.value;

	          if (v.degree() < minDegree) {
	            minDegreeVertex = v;
	            minDegree = v.degree();
	          }
	        }
	      } catch (err) {
	        _iterator64.e(err);
	      } finally {
	        _iterator64.f();
	      }

	      return minDegreeVertex;
	    }
	  }, {
	    key: "countAdjacencies",
	    value: function countAdjacencies(vertex, vset) {
	      var count = 0;

	      var _iterator65 = _createForOfIteratorHelper(vertex.edges),
	          _step65;

	      try {
	        for (_iterator65.s(); !(_step65 = _iterator65.n()).done;) {
	          var e = _step65.value;
	          if (vset.has(e.getOtherEnd(vertex))) count++;
	        }
	      } catch (err) {
	        _iterator65.e(err);
	      } finally {
	        _iterator65.f();
	      }

	      return count;
	    }
	  }, {
	    key: "embedOnSameFace",
	    value: function embedOnSameFace(faceVertices) {
	      if (faceVertices.length < 2) return this.getPlanarEmbedding();
	      var virtualVertex = this.addVertex();
	      var virtualEdges = [];

	      var _iterator66 = _createForOfIteratorHelper(faceVertices),
	          _step66;

	      try {
	        for (_iterator66.s(); !(_step66 = _iterator66.n()).done;) {
	          var vertex = _step66.value;
	          var virtualEdge = this.createEdge(virtualVertex, vertex);
	          virtualEdges.push(virtualEdge);
	        }
	      } catch (err) {
	        _iterator66.e(err);
	      } finally {
	        _iterator66.f();
	      }

	      var planarization = this.planarize(null, virtualEdges);
	      planarization.createReverseMaps();
	      var embedding = planarization.getPlanarEmbedding();
	      this.removeVertex(virtualVertex);
	      var virtualCopy = planarization.vertexOrigToCopyMap.get(virtualVertex);
	      embedding.remove(virtualCopy);
	      return new Embedding(null, embedding, planarization.vertexCopyToOrigMap, planarization.edgeCopyToOrigMap);
	    }
	  }, {
	    key: "planarize",
	    value: function planarize(edgeToDummyEdgesMap, crossingConstrainedEdges) {
	      if (crossingConstrainedEdges != null) {
	        var _iterator67 = _createForOfIteratorHelper(this.edges),
	            _step67;

	        try {
	          for (_iterator67.s(); !(_step67 = _iterator67.n()).done;) {
	            var e = _step67.value;
	            e.weight = 1;
	          }
	        } catch (err) {
	          _iterator67.e(err);
	        } finally {
	          _iterator67.f();
	        }

	        var _iterator68 = _createForOfIteratorHelper(crossingConstrainedEdges),
	            _step68;

	        try {
	          for (_iterator68.s(); !(_step68 = _iterator68.n()).done;) {
	            var _e3 = _step68.value;
	            _e3.weight = this.edges.length * 1000;
	          }
	        } catch (err) {
	          _iterator68.e(err);
	        } finally {
	          _iterator68.f();
	        }
	      }

	      var splitMap = new Map();
	      var splitTrees = new Map();
	      var edgesToDelete = new Set();
	      var planarSubgraph = this.findPlanarSubgraph(edgesToDelete, crossingConstrainedEdges);
	      if (edgesToDelete.size == 0) return planarSubgraph;
	      var dualGraph = planarSubgraph.getDualGraph(true);

	      var _iterator69 = _createForOfIteratorHelper(edgesToDelete),
	          _step69;

	      try {
	        for (_iterator69.s(); !(_step69 = _iterator69.n()).done;) {
	          var _e5 = _step69.value;
	          var v1 = planarSubgraph.vertexOrigToCopyMap.get(_e5.origin);
	          var v2 = planarSubgraph.vertexOrigToCopyMap.get(_e5.destination);
	          var oFaces = dualGraph.getIncidentFaces(v1);
	          var dFaces = dualGraph.getIncidentFaces(v2);
	          var oFaceVertices = dualGraph.getFaceVertices(oFaces);
	          var dFaceVertices = dualGraph.getFaceVertices(dFaces);
	          var commonEdges = [];
	          var dummyEdges = [];
	          var dummyEdgePath = [];
	          dummyEdgePath.push(v1);
	          var pathInDualGraph = crossingConstrainedEdges == null ? dualGraph.findShortestPathSS(oFaceVertices, dFaceVertices) : dualGraph.findShortestWeightedPathSS(oFaceVertices, dFaceVertices);

	          for (var i = 0; i < pathInDualGraph.length - 1; ++i) {
	            var f1 = dualGraph.vertexToFaceMap.get(pathInDualGraph[i]);
	            var f2 = dualGraph.vertexToFaceMap.get(pathInDualGraph[i + 1]);
	            var commonEdge = crossingConstrainedEdges == null ? dualGraph.getCommonEdge(f1, f2) : dualGraph.getCommonEdgeMinWeight(f1, f2);
	            commonEdges.push(commonEdge);
	            var splitParent = null;

	            if (splitMap.has(commonEdge)) {
	              splitParent = splitMap.get(commonEdge);
	            } else {
	              var _tree = new BinaryTree(commonEdge);

	              splitParent = _tree.root;
	              splitMap.set(commonEdge, splitParent);
	              if (!commonEdge.temporary) splitTrees.set(commonEdge, _tree);
	            }

	            var dummy = planarSubgraph.splitEdge(commonEdge);
	            dummyEdgePath.push(dummy);

	            if (splitParent != null) {
	              splitParent.addChildren(dummy.inEdges[0], dummy.outEdges[0]);
	              splitMap.set(dummy.inEdges[0], splitParent.left);
	              splitMap.set(dummy.outEdges[0], splitParent.right);
	            }
	          }

	          dummyEdgePath.push(v2);

	          for (var _i3 = 0; _i3 < dummyEdgePath.length - 1; ++_i3) {
	            var _dummy = planarSubgraph.createEdge(dummyEdgePath[_i3], dummyEdgePath[_i3 + 1]); //dummy.debugId = "r(" + i + "):" + e.debugId;


	            _dummy.temporary = true;
	            dummyEdges.push(_dummy);
	          }

	          for (var _i4 = 0; _i4 < commonEdges.length; ++_i4) {
	            var replaceInFaces = commonEdges[_i4];
	            var addedVertex = dummyEdgePath[_i4 + 1];
	            dualGraph.replaceEdge(replaceInFaces, addedVertex);
	          }

	          for (var _i5 = 0; _i5 < dummyEdges.length; ++_i5) {
	            dualGraph.splitFace(dualGraph.vertexToFaceMap.get(pathInDualGraph[_i5]), dummyEdges[_i5]);
	          }

	          if (edgeToDummyEdgesMap != null) edgeToDummyEdgesMap.set(_e5, dummyEdges);
	          dualGraph.setItemIndices();
	        }
	      } catch (err) {
	        _iterator69.e(err);
	      } finally {
	        _iterator69.f();
	      }

	      if (edgeToDummyEdgesMap != null) {
	        var _iterator70 = _createForOfIteratorHelper(splitTrees.entries()),
	            _step70;

	        try {
	          for (_iterator70.s(); !(_step70 = _iterator70.n()).done;) {
	            var _step70$value = _slicedToArray(_step70.value, 2),
	                edge = _step70$value[0],
	                tree = _step70$value[1];

	            edgeToDummyEdgesMap.set(planarSubgraph.edgeCopyToOrigMap.get(edge), tree.getLeaves());
	          }
	        } catch (err) {
	          _iterator70.e(err);
	        } finally {
	          _iterator70.f();
	        }

	        var _iterator71 = _createForOfIteratorHelper(edgesToDelete),
	            _step71;

	        try {
	          for (_iterator71.s(); !(_step71 = _iterator71.n()).done;) {
	            var _e4 = _step71.value;
	            var dl = edgeToDummyEdgesMap.get(_e4).slice();
	            edgeToDummyEdgesMap.set(_e4, []);

	            var _iterator72 = _createForOfIteratorHelper(dl),
	                _step72;

	            try {
	              for (_iterator72.s(); !(_step72 = _iterator72.n()).done;) {
	                var _edgeToDummyEdgesMap$;

	                var d = _step72.value;
	                if (splitMap.has(d)) (_edgeToDummyEdgesMap$ = edgeToDummyEdgesMap.get(_e4)).push.apply(_edgeToDummyEdgesMap$, _toConsumableArray(splitMap.get(d).getLeaves()));else edgeToDummyEdgesMap.get(_e4).push(d);
	              }
	            } catch (err) {
	              _iterator72.e(err);
	            } finally {
	              _iterator72.f();
	            }
	          }
	        } catch (err) {
	          _iterator71.e(err);
	        } finally {
	          _iterator71.f();
	        }
	      }

	      return planarSubgraph;
	    }
	    /**
	    * Makes the graph acyclic by reversing the direction of selected edges.
	    * @returns {Array} A list with all edges that were reversed in order to make the graph acyclic.
	    * @remarks Must be called on a simple connected graph.
	    */

	  }, {
	    key: "makeAcyclic",
	    value: function makeAcyclic() {
	      if (this.vertices.length <= 1 || this.edges.length <= 1) return [];

	      if (this.vertices.length == 2) {
	        var result = [];
	        var edge = this.edges[0];
	        edge.reverse();
	        result.push(edge);
	        return result;
	      }

	      var copy = this.clone(true);
	      var n = this.vertices.length;
	      var vertexBuckets = new Map();
	      copy.vertices.forEach(function (v) {
	        addVertexToBucket(v, n, vertexBuckets);
	      });
	      var sl = [];
	      var sr = [];

	      while (copy.vertices.length > 0) {
	        // move sinks to sr
	        if (vertexBuckets.has(2 - n)) {
	          var sinks = vertexBuckets.get(2 - n);

	          while (sinks.length > 0) {
	            var sink = sinks.pop();
	            sink.edges.forEach(function (e) {
	              var neighbor = e.getOtherEnd(sink);
	              var bucket = getBucket(neighbor, n);
	              collections.Utils.remove(vertexBuckets.get(bucket), neighbor);
	              neighbor.removeEdge(e);
	              addVertexToBucket(neighbor, n, vertexBuckets);
	            });
	            collections.Utils.remove(copy.vertices, sink);
	            sr.unshift(sink);
	          }
	        } // move sources to sl


	        if (vertexBuckets.has(n - 2)) {
	          var sources = vertexBuckets.get(n - 2);

	          while (sources.length > 0) {
	            var source = sources.pop();
	            source.edges.forEach(function (e) {
	              var neighbor = e.getOtherEnd(source);
	              var bucket = getBucket(neighbor, n);
	              collections.Utils.remove(vertexBuckets.get(bucket), neighbor);
	              neighbor.removeEdge(e);
	              addVertexToBucket(neighbor, n, vertexBuckets);
	            });
	            collections.Utils.remove(copy.vertices, source);
	            sl.push(source);
	          }
	        }

	        if (copy.vertices.length > 0) {
	          for (var i = n - 3; i > 2 - n; i--) {
	            if (vertexBuckets.has(i) && vertexBuckets.get(i).length > 0) {
	              var maxdiff = vertexBuckets.get(i);
	              var v = maxdiff.pop();
	              v.edges.forEach(function (e) {
	                var neighbor = e.getOtherEnd(v);
	                var bucket = getBucket(neighbor, n);
	                collections.Utils.remove(vertexBuckets.get(bucket), neighbor);
	                neighbor.removeEdge(e);
	                addVertexToBucket(neighbor, n, vertexBuckets);
	              });
	              collections.Utils.remove(copy.vertices, v);
	              sl.push(v);
	              break;
	            }
	          }
	        }
	      } //	ArrayList.addRange(sl, sr);


	      sl.push.apply(sl, sr);
	      var vertexOrder = new Map();

	      for (var i = 0; i < this.vertices.length; i++) {
	        vertexOrder.set(copy.vertexCopyToOrigMap.get(sl[i]), i);
	      }

	      var reversedEdges = [];
	      this.edges.forEach(function (e) {
	        if (vertexOrder.get(e.origin) > vertexOrder.get(e.destination)) {
	          e.reverse();
	          reversedEdges.push(e);
	        }
	      });
	      return reversedEdges;
	    } // Must be called on a connected graph.

	  }, {
	    key: "getDualGraph",
	    value: function getDualGraph(cacheIncidentFaces) {
	      var embedding = this.getPlanarEmbedding();
	      return new Factory.DualGraph(this, embedding, cacheIncidentFaces);
	    }
	  }, {
	    key: "getDualGraphE",
	    value: function getDualGraphE(embedding, s, t) {
	      return new Factory.DualGraph(this, embedding, true, s, t);
	    }
	  }, {
	    key: "topologicalSort",
	    value: function topologicalSort() {
	      this.setItemIndices();
	      this.searchCounter = 0;
	      this.postCounter = 0;
	      var vertices = this.vertices;
	      var postOrder = createIdArray(vertices.length, -1);
	      var topologicalOrder = createIdArray(vertices.length, -1);
	      this.searchOrder = createIdArray(vertices.length, -1);

	      for (var v = 0; v < vertices.length; v++) {
	        if (this.searchOrder[v] == -1) {
	          var acyclic = this.topologicalSortDfs(postOrder, topologicalOrder, v);
	          if (!acyclic) return null;
	        }
	      }

	      topologicalOrder.reverse();
	      return topologicalOrder;
	    }
	  }, {
	    key: "topologicalSortDfs",
	    value: function topologicalSortDfs(postOrder, topologicalOrder, dest) {
	      var destVertex = this.vertices[dest];
	      this.searchOrder[dest] = this.searchCounter++;

	      for (var e = 0; e < destVertex.outEdges.length; e++) {
	        var edge = destVertex.outEdges[e];
	        var test = edge.destination.index;

	        if (this.searchOrder[test] == -1) {
	          var acyclic = this.topologicalSortDfs(postOrder, topologicalOrder, test);
	          if (!acyclic) return false;
	        } else if (postOrder[test] == -1) {
	          // a back-link found, i.e. a cycle exists
	          return false;
	        }
	      }

	      topologicalOrder[this.postCounter] = dest;
	      postOrder[dest] = this.postCounter++;
	      return true;
	    }
	  }, {
	    key: "getWeightedTopologicalNumbering",
	    value: function getWeightedTopologicalNumbering(minNumber) {
	      if (minNumber == null) minNumber = 0;
	      var tsort = this.topologicalSort();
	      return this.getWeightedTopologicalNumberingTS(tsort, minNumber);
	    }
	  }, {
	    key: "getWeightedTopologicalNumberingTS",
	    value: function getWeightedTopologicalNumberingTS(tsort, minNumber) {
	      if (tsort == null) return null;
	      var wtn = createIdArray(this.vertices.length, minNumber);

	      for (var i = 0; i < this.vertices.length; ++i) {
	        var v = this.vertices[tsort[i]];

	        var _iterator73 = _createForOfIteratorHelper(v.outEdges),
	            _step73;

	        try {
	          for (_iterator73.s(); !(_step73 = _iterator73.n()).done;) {
	            var e = _step73.value;
	            if (wtn[v.index] + e.weight > wtn[e.destination.index]) wtn[e.destination.index] = wtn[v.index] + e.weight;
	          }
	        } catch (err) {
	          _iterator73.e(err);
	        } finally {
	          _iterator73.f();
	        }
	      }

	      return wtn;
	    }
	  }, {
	    key: "splitToMaxDegree",
	    value: function splitToMaxDegree(maxDegree, embedding) {
	      var toReplace = [];

	      var _iterator74 = _createForOfIteratorHelper(this.vertices),
	          _step74;

	      try {
	        for (_iterator74.s(); !(_step74 = _iterator74.n()).done;) {
	          var _v7 = _step74.value;
	          if (_v7.degree() > maxDegree) toReplace.push(_v7);
	        }
	      } catch (err) {
	        _iterator74.e(err);
	      } finally {
	        _iterator74.f();
	      }

	      var replacementMap = new Map();

	      for (var _i6 = 0, _toReplace = toReplace; _i6 < _toReplace.length; _i6++) {
	        var v = _toReplace[_i6];
	        replacementMap.set(v, this.splitToMaxDegreeV(v, maxDegree, embedding));
	      }

	      return replacementMap;
	    }
	  }, {
	    key: "splitToMaxDegreeV",
	    value: function splitToMaxDegreeV(vertex, maxDegree, embedding) {
	      var _replacement$vertices;

	      var rplcSize = Math.floor((vertex.degree() + 1) / 2);
	      var dummyCycle = [];
	      dummyCycle[0] = vertex;

	      for (var i = 1; i < rplcSize; ++i) {
	        var dummy = new Vertex();
	        dummyCycle[i] = dummy;
	        this.vertices.push(dummy);
	      }

	      var ve = embedding.get(vertex).slice();

	      for (var _i7 = 2; _i7 < ve.length; ++_i7) {
	        var e = ve[_i7];
	        if (e.origin == vertex) e.changeOrigin(dummyCycle[Math.floor(_i7 / 2)]);else if (e.destination == vertex) e.changeDestination(dummyCycle[Math.floor(_i7 / 2)]);
	      }

	      var replacement = new Graph();

	      (_replacement$vertices = replacement.vertices).push.apply(_replacement$vertices, dummyCycle);

	      for (var _i8 = 0; _i8 < dummyCycle.length; ++_i8) {
	        var ce = this.createEdge(dummyCycle[_i8], dummyCycle[(_i8 + 1) % dummyCycle.length]);
	        ce.temporary = true;
	        replacement.edges.push(ce);
	      }

	      return replacement;
	    }
	  }, {
	    key: "reorderTopologically",
	    value: function reorderTopologically() {
	      var topologicalOrder = this.topologicalSort();
	      if (topologicalOrder == null) throw new Error("This method can be applied only on an acyclic graph.");
	      var sortedVertices = [];

	      for (var i = 0; i < this.vertices.length; ++i) {
	        sortedVertices.push(this.vertices[topologicalOrder[i]]);
	      }

	      this.vertices = sortedVertices;
	      this.setItemIndices();
	    }
	    /*
	     * Must be called on a transitive DAG.
	     */

	  }, {
	    key: "maxWeightedCliqueOfTransitiveDAG",
	    value: function maxWeightedCliqueOfTransitiveDAG() {
	      var g = this.clone(true);
	      g.reorderTopologically();
	      var sectionMaxCliqueWeights = createIdArray(this.vertices.length, 0);

	      for (var i = 0; i < this.vertices.length; ++i) {
	        var v = g.vertices[i];
	        var maxCliqueWeight = v.weight;

	        var _iterator75 = _createForOfIteratorHelper(v.inEdges),
	            _step75;

	        try {
	          for (_iterator75.s(); !(_step75 = _iterator75.n()).done;) {
	            var e = _step75.value;
	            maxCliqueWeight = Math.max(maxCliqueWeight, sectionMaxCliqueWeights[e.origin.index] + v.weight);
	          }
	        } catch (err) {
	          _iterator75.e(err);
	        } finally {
	          _iterator75.f();
	        }

	        sectionMaxCliqueWeights[i] = maxCliqueWeight;
	      }

	      var maxCliqueHighest = null;
	      var sectionMaxCliqueWeight = -1;

	      for (var _i9 = 0; _i9 < this.vertices.length; ++_i9) {
	        if (sectionMaxCliqueWeight < sectionMaxCliqueWeights[_i9]) {
	          maxCliqueHighest = g.vertices[_i9];
	          sectionMaxCliqueWeight = sectionMaxCliqueWeights[_i9];
	        }
	      }

	      if (maxCliqueHighest == null) throw Error("Not a transitive graph."); // back-trace the path of max section sizes

	      var maxClique = [];
	      maxClique.push(g.vertexCopyToOrigMap.get(maxCliqueHighest));
	      var sectionMaxCliqueHighest = maxCliqueHighest;

	      while (sectionMaxCliqueHighest.inEdges.length > 0) {
	        sectionMaxCliqueWeight = -1;

	        var _iterator76 = _createForOfIteratorHelper(sectionMaxCliqueHighest.inEdges),
	            _step76;

	        try {
	          for (_iterator76.s(); !(_step76 = _iterator76.n()).done;) {
	            var _e6 = _step76.value;
	            var _v8 = _e6.origin;

	            if (sectionMaxCliqueWeight < sectionMaxCliqueWeights[_v8.index]) {
	              sectionMaxCliqueHighest = _v8;
	              sectionMaxCliqueWeight = sectionMaxCliqueWeights[_v8.index];
	            }
	          }
	        } catch (err) {
	          _iterator76.e(err);
	        } finally {
	          _iterator76.f();
	        }

	        maxClique.push(g.vertexCopyToOrigMap.get(sectionMaxCliqueHighest));
	      }

	      return maxClique;
	    }
	  }]);

	  return Graph;
	}();
	/**
	* @private
	*/

	function getBucket(vertex, n) {
	  if (vertex.outEdges.length == 0) return 2 - n;else if (vertex.inEdges.length == 0) return n - 2;else return vertex.outEdges.length - vertex.inEdges.length;
	}
	/**
	* @private
	*/


	function addVertexToBucket(vertex, n, vertexBuckets) {
	  var bucket = getBucket(vertex, n);
	  if (!vertexBuckets.has(bucket)) vertexBuckets.set(bucket, []);
	  vertexBuckets.get(bucket).push(vertex);
	}
	/**
	* @private
	*/


	function createIdArray(size, value) {
	  var array = [];

	  for (var i = 0; i < size; ++i) {
	    array[i] = value;
	  }

	  return array;
	}

	function createBoolArray(size) {
	  var array = [];

	  for (var i = 0; i < size; ++i) {
	    array[i] = false;
	  }

	  return array;
	}

	var BlockCutpointGraph = /*#__PURE__*/function (_Graph) {
	  _inherits(BlockCutpointGraph, _Graph);

	  var _super = _createSuper(BlockCutpointGraph);

	  function BlockCutpointGraph(graph) {
	    var _this;

	    _classCallCheck(this, BlockCutpointGraph);

	    _this = _super.call(this);
	    _this.targetGraph = graph;
	    _this.blockToBnodeMap = new Map();
	    _this.cutToCnodeMap = new Map();
	    _this.blocks = graph.getBiconnectedComponents(true, function (b, c) {
	      return _this.onComponentBlocks(b, c);
	    });
	    return _this;
	  }

	  _createClass(BlockCutpointGraph, [{
	    key: "onComponentBlocks",
	    value: function onComponentBlocks(componentBlocks, componentCuts) {
	      var _iterator = _createForOfIteratorHelper(componentBlocks),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var block = _step.value;
	          var bNode = this.addVertex();
	          bNode.data = block;
	          block.createReverseMaps();
	          this.blockToBnodeMap.set(block, bNode);
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      if (componentCuts == null) return;

	      var _iterator2 = _createForOfIteratorHelper(componentCuts),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var cut = _step2.value;
	          var cNode = this.addVertex(cut.debugId);
	          cNode.data = cut;
	          this.cutToCnodeMap.set(cut, cNode);

	          var _iterator3 = _createForOfIteratorHelper(componentBlocks),
	              _step3;

	          try {
	            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	              var _block = _step3.value;
	              if (_block.vertexOrigToCopyMap.has(cut)) this.createEdge(this.blockToBnodeMap.get(_block), cNode);
	            }
	          } catch (err) {
	            _iterator3.e(err);
	          } finally {
	            _iterator3.f();
	          }
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }
	    }
	  }, {
	    key: "cutVerticesB",
	    value: function cutVerticesB(block) {
	      var cutVertices = [];
	      var bNode = this.blockToBnodeMap.get(block);

	      var _iterator4 = _createForOfIteratorHelper(bNode.edges),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var edge = _step4.value;
	          var vertex = edge.getOtherEnd(bNode);
	          cutVertices.push(vertex.data);
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return cutVertices;
	    }
	  }, {
	    key: "cutVerticesV",
	    value: function cutVerticesV(bNode) {
	      var cutVertices = [];

	      var _iterator5 = _createForOfIteratorHelper(bNode.edges),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var edge = _step5.value;
	          var vertex = edge.getOtherEnd(bNode);
	          cutVertices.push(vertex.data);
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      return cutVertices;
	    }
	  }, {
	    key: "isPendant",
	    value: function isPendant(bNode) {
	      return bNode.edges.length == 1;
	    }
	  }, {
	    key: "adjacentBlocks",
	    value: function adjacentBlocks(cutVertex) {
	      var adjacentBlocks = [];
	      var cNode = this.cutToCnodeMap.get(cutVertex);

	      var _iterator6 = _createForOfIteratorHelper(cNode.edges),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var edge = _step6.value;
	          var vertex = edge.getOtherEnd(cNode);
	          adjacentBlocks.push(vertex.data);
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      return adjacentBlocks;
	    }
	  }, {
	    key: "directFromRoot",
	    value: function directFromRoot() {
	      this.root = null;
	      var minDegree = Number.MAX_SAFE_INTEGER;

	      var _iterator7 = _createForOfIteratorHelper(this.vertices),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var vertex = _step7.value;

	          if (this.isBnode(vertex) && vertex.degree() < minDegree) {
	            this.root = vertex;
	            minDegree = this.root.degree();
	          }
	        }
	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }

	      this.directFrom(null, this.root);
	    }
	  }, {
	    key: "directFrom",
	    value: function directFrom(parent, vertex) {
	      var _iterator8 = _createForOfIteratorHelper(vertex.edges),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var edge = _step8.value;
	          var otherEnd = edge.getOtherEnd(vertex);

	          if (otherEnd == parent) {
	            if (edge.destination == parent) edge.reverse();
	          } else {
	            this.directFrom(vertex, otherEnd);
	          }
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }
	    }
	  }, {
	    key: "findPendantCut",
	    value: function findPendantCut() {
	      if (this.vertices.length < 2) return null;

	      var _iterator9 = _createForOfIteratorHelper(this.vertices),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var vertex = _step9.value;

	          if (this.isCnode(vertex)) {
	            var pendantCut = true;

	            var _iterator10 = _createForOfIteratorHelper(vertex.outEdges),
	                _step10;

	            try {
	              for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	                var edge = _step10.value;
	                var child = edge.destination;

	                if (!this.isPendant(child)) {
	                  pendantCut = false;
	                  break;
	                }
	              }
	            } catch (err) {
	              _iterator10.e(err);
	            } finally {
	              _iterator10.f();
	            }

	            if (pendantCut) return vertex;
	          }
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }

	      return null;
	    }
	  }, {
	    key: "getOutsideVertex",
	    value: function getOutsideVertex(bNode) {
	      var block = this.getBlock(bNode);
	      var cutpoints = this.mapVertices(this.cutVerticesV(bNode), block.vertexOrigToCopyMap);
	      return block.vertexCopyToOrigMap.get(block.getOutsideVertexCP(cutpoints));
	    }
	  }, {
	    key: "getOutsideVertexN",
	    value: function getOutsideVertexN(bNode, neighborCnode) {
	      var block = this.getBlock(bNode);
	      var neighborCutvertex = this.getCutvertex(neighborCnode);
	      var copy = block.vertexOrigToCopyMap.get(neighborCutvertex);
	      var cutpoints = []; //MapVertices(CutVertices(bNode), block.vertexOrigToCopyMap);

	      cutpoints.push(copy);
	      return block.vertexCopyToOrigMap.get(block.getOutsideVertexCPN(cutpoints, copy));
	    }
	  }, {
	    key: "getBlock",
	    value: function getBlock(bNode) {
	      return bNode.data;
	    }
	  }, {
	    key: "getCutvertex",
	    value: function getCutvertex(cNode) {
	      return cNode.data;
	    }
	  }, {
	    key: "getCnode",
	    value: function getCnode(cut) {
	      return this.cutToCnodeMap.get(cut);
	    }
	  }, {
	    key: "mapVertices",
	    value: function mapVertices(vertices, map) {
	      var mappedVertices = [];

	      var _iterator11 = _createForOfIteratorHelper(vertices),
	          _step11;

	      try {
	        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	          var vertex = _step11.value;
	          mappedVertices.push(map.get(vertex));
	        }
	      } catch (err) {
	        _iterator11.e(err);
	      } finally {
	        _iterator11.f();
	      }

	      return mappedVertices;
	    }
	  }, {
	    key: "mergeBlocks",
	    value: function mergeBlocks(bnodes, parent) {
	      var union = new Set();

	      var _iterator12 = _createForOfIteratorHelper(bnodes),
	          _step12;

	      try {
	        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
	          var bNode = _step12.value;
	          var block = this.getBlock(bNode);
	          collections.Utils.addAll(union, this.mapVertices(block.vertices, block.vertexCopyToOrigMap));
	        }
	      } catch (err) {
	        _iterator12.e(err);
	      } finally {
	        _iterator12.f();
	      }

	      var mergedBlock = this.targetGraph.cloneSubset(union.keys(), true);
	      mergedBlock.createReverseMaps();
	      parent.data = mergedBlock;
	      this.blockToBnodeMap.set(mergedBlock, parent);

	      var _iterator13 = _createForOfIteratorHelper(bnodes),
	          _step13;

	      try {
	        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
	          var _bNode = _step13.value;
	          if (_bNode == parent) continue;

	          var edges = _bNode.outEdges.slice();

	          var _iterator14 = _createForOfIteratorHelper(edges),
	              _step14;

	          try {
	            for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
	              var edge = _step14.value;
	              edge.changeOrigin(parent);
	            }
	          } catch (err) {
	            _iterator14.e(err);
	          } finally {
	            _iterator14.f();
	          }
	        }
	      } catch (err) {
	        _iterator13.e(err);
	      } finally {
	        _iterator13.f();
	      }
	    }
	  }, {
	    key: "setNewParent",
	    value: function setNewParent(vertex, parent) {
	      vertex.inEdges[0].changeOrigin(parent);
	    }
	  }, {
	    key: "removeCnode",
	    value: function removeCnode(cNode) {
	      this.cutToCnodeMap.delete(this.getCutvertex(cNode));
	      this.removeVertex(cNode);
	    }
	  }, {
	    key: "removeBnode",
	    value: function removeBnode(bNode) {
	      this.blockToBnodeMap.delete(this.getBlock(bNode));
	      this.removeVertex(bNode);
	    }
	  }, {
	    key: "isCnode",
	    value: function isCnode(vertex) {
	      return vertex.data instanceof Vertex;
	    }
	  }, {
	    key: "isBnode",
	    value: function isBnode(vertex) {
	      return vertex.data instanceof Graph;
	    }
	  }]);

	  return BlockCutpointGraph;
	}(Graph);
	Factory.BlockCutpointGraph = BlockCutpointGraph;

	var DualGraph = /*#__PURE__*/function (_Graph) {
	  _inherits(DualGraph, _Graph);

	  var _super = _createSuper(DualGraph);

	  function DualGraph(graph, embedding, cacheIncidentFaces, s, t) {
	    var _this;

	    _classCallCheck(this, DualGraph);

	    _this = _super.call(this);
	    _this.graph = graph;
	    _this.embedding = embedding;
	    _this.faces = [];
	    _this.edgeToFaceMap = new Map(); // Caches the list of faces incident to each vertex in the original graph.

	    if (cacheIncidentFaces) _this.incidentFaces = new Map();
	    embedding.createDirectedEdges();

	    var _iterator = _createForOfIteratorHelper(embedding.vertices),
	        _step;

	    try {
	      for (_iterator.s(); !(_step = _iterator.n()).done;) {
	        var v = _step.value;

	        var _iterator4 = _createForOfIteratorHelper(embedding.get(v)),
	            _step4;

	        try {
	          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	            var e = _step4.value;
	            if (_this.edgeToFaceMap.has(e)) continue;
	            var f = new Face();

	            _this.faces.push(f);

	            var nextE = e;

	            do {
	              _this.edgeToFaceMap.set(nextE, f);

	              f.edges.push(nextE);
	              nextE = embedding.getNextRightFaceEdge(nextE);
	            } while (nextE != e);

	            if (cacheIncidentFaces) {
	              var _iterator5 = _createForOfIteratorHelper(f.edges),
	                  _step5;

	              try {
	                for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	                  var be = _step5.value;
	                  var o = be.origin;
	                  var ofaces = null;

	                  if (!_this.incidentFaces.has(o)) {
	                    ofaces = [];

	                    _this.incidentFaces.set(o, ofaces);
	                  } else {
	                    ofaces = _this.incidentFaces.get(o);
	                  }

	                  if (ofaces.length == 0 || ofaces[0] != f && ofaces[ofaces.length - 1] != f) ofaces.push(f);
	                }
	              } catch (err) {
	                _iterator5.e(err);
	              } finally {
	                _iterator5.f();
	              }
	            }
	          }
	        } catch (err) {
	          _iterator4.e(err);
	        } finally {
	          _iterator4.f();
	        }
	      }
	    } catch (err) {
	      _iterator.e(err);
	    } finally {
	      _iterator.f();
	    }

	    _this.faceToVertexMap = new Map();
	    _this.vertexToFaceMap = new Map();

	    var _iterator2 = _createForOfIteratorHelper(_this.faces),
	        _step2;

	    try {
	      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	        var _f = _step2.value;

	        _this.dgCreateVertex(_f);
	      }
	    } catch (err) {
	      _iterator2.e(err);
	    } finally {
	      _iterator2.f();
	    }

	    var _iterator3 = _createForOfIteratorHelper(graph.edges),
	        _step3;

	    try {
	      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	        var _e = _step3.value;

	        _this.dgCreateEdge(_e);
	      }
	    } catch (err) {
	      _iterator3.e(err);
	    } finally {
	      _iterator3.f();
	    }

	    _this.setItemIndices();

	    if (s) _this.splitExternalFace(s, t);
	    return _this;
	  }

	  _createClass(DualGraph, [{
	    key: "splitExternalFace",
	    value: function splitExternalFace(s, t) {
	      var sFaces = this.getIncidentFaces(s);
	      var externalFace = null;

	      var _iterator6 = _createForOfIteratorHelper(sFaces),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var f = _step6.value;

	          if (f.incidentWith(t)) {
	            if (externalFace == null) {
	              externalFace = f;
	            } else {
	              if (f.edges.length > externalFace.edges.length) externalFace = f;
	            }
	          }
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      this.leftExFace = externalFace;
	      this.leftExVertex = this.faceToVertexMap.get(this.leftExFace);
	      this.rightExFace = new Face();
	      this.faces.push(this.rightExFace);
	      this.rightExVertex = new Vertex();
	      this.vertices.push(this.rightExVertex);
	      this.faceToVertexMap.set(this.rightExFace, this.rightExVertex);
	      this.vertexToFaceMap.set(this.rightExVertex, this.rightExFace);
	      var inEdges = this.leftExVertex.inEdges.slice();

	      var _iterator7 = _createForOfIteratorHelper(inEdges),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var e = _step7.value;
	          this.leftExVertex.removeEdge(e);
	          e.destination = this.rightExVertex;
	          this.rightExVertex.inEdges.push(e);
	          this.rightExVertex.edges.push(e);
	        }
	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }

	      var _iterator8 = _createForOfIteratorHelper(externalFace.edges),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var _e2 = _step8.value;
	          if (_e2.reversed) this.edgeToFaceMap.set(_e2, this.rightExFace);
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }
	    }
	    /*
	     * Gets a set of faces whose boundary contains the specified vertex.
	     */

	  }, {
	    key: "getIncidentFaces",
	    value: function getIncidentFaces(v) {
	      return this.incidentFaces.get(v);
	    }
	  }, {
	    key: "cacheIncidentFace",
	    value: function cacheIncidentFace(v, f) {
	      if (!this.incidentFaces.has(v)) this.incidentFaces.set(v, []);
	      this.incidentFaces.get(v).push(f);
	    }
	  }, {
	    key: "getVertices",
	    value: function getVertices(face) {
	      var faceVertices = new Set();

	      var _iterator9 = _createForOfIteratorHelper(face.edges),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var edge = _step9.value;
	          faceVertices.add(edge.origin);
	          faceVertices.add(edge.destination);
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }

	      return faceVertices;
	    }
	  }, {
	    key: "getFaceVertices",
	    value: function getFaceVertices(faceList) {
	      var faceVertices = new Set();

	      var _iterator10 = _createForOfIteratorHelper(faceList),
	          _step10;

	      try {
	        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	          var f = _step10.value;
	          faceVertices.add(this.faceToVertexMap.get(f));
	        }
	      } catch (err) {
	        _iterator10.e(err);
	      } finally {
	        _iterator10.f();
	      }

	      return faceVertices;
	    }
	  }, {
	    key: "getCommonEdge",
	    value: function getCommonEdge(f1, f2) {
	      var _iterator11 = _createForOfIteratorHelper(f1.edges),
	          _step11;

	      try {
	        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	          var e = _step11.value;
	          var r = this.embedding.getReverse(e);
	          if (this.edgeToFaceMap.get(r) == f2) return this.getOriginalEdge(e);
	        }
	      } catch (err) {
	        _iterator11.e(err);
	      } finally {
	        _iterator11.f();
	      }

	      return null;
	    }
	  }, {
	    key: "getCommonEdgeMinWeight",
	    value: function getCommonEdgeMinWeight(f1, f2) {
	      var minWeight = Number.MAX_VALUE;
	      var minWeightEdge = null;

	      var _iterator12 = _createForOfIteratorHelper(f1.edges),
	          _step12;

	      try {
	        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
	          var e = _step12.value;
	          var r = this.embedding.getReverse(e);

	          if (this.edgeToFaceMap.get(r) == f2) {
	            var edge = this.getOriginalEdge(e);

	            if (edge.weight < minWeight) {
	              minWeightEdge = edge;
	              minWeight = edge.weight;
	            }
	          }
	        }
	      } catch (err) {
	        _iterator12.e(err);
	      } finally {
	        _iterator12.f();
	      }

	      return minWeightEdge;
	    }
	  }, {
	    key: "getOriginalEdge",
	    value: function getOriginalEdge(e) {
	      var _iterator13 = _createForOfIteratorHelper(e.origin.edges),
	          _step13;

	      try {
	        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
	          var oe = _step13.value;
	          if (oe.joins(e.origin, e.destination)) return oe;
	        }
	      } catch (err) {
	        _iterator13.e(err);
	      } finally {
	        _iterator13.f();
	      }

	      return null;
	    }
	  }, {
	    key: "replaceEdge",
	    value: function replaceEdge(oldEdge, newVertex) {
	      var e1 = newVertex.inEdges[0];
	      var e2 = newVertex.outEdges[0];
	      var r = this.embedding.getReverse(oldEdge);
	      var f1 = this.edgeToFaceMap.get(oldEdge);
	      var edgeIndex = f1.edges.indexOf(oldEdge);
	      f1.edges[edgeIndex] = e1;
	      f1.edges.splice(edgeIndex + 1, 0, e2);
	      var f2 = this.edgeToFaceMap.get(r);
	      var r1 = e2.createReverseEdge();
	      var r2 = e1.createReverseEdge();
	      edgeIndex = f2.edges.indexOf(r);
	      f2.edges[edgeIndex] = r1;
	      f2.edges.splice(edgeIndex + 1, 0, r2);
	      this.edgeToFaceMap.delete(oldEdge);
	      this.edgeToFaceMap.set(e1, f1);
	      this.edgeToFaceMap.set(e2, f1);
	      this.edgeToFaceMap.delete(r);
	      this.edgeToFaceMap.set(r1, f2);
	      this.edgeToFaceMap.set(r2, f2);
	      this.embedding.replaceEdges(oldEdge, e1, e2, r, r1, r2, newVertex);
	      if (this.incidentFaces != null) this.incidentFaces.set(newVertex, [f1, f2]);
	    }
	  }, {
	    key: "splitFace",
	    value: function splitFace(f, newEdge) {
	      // find the cycle parts defined by the new edge
	      var fromEdge = null,
	          toEdge = null;
	      var from = -1;

	      for (var i = 0; i < f.edges.length; ++i) {
	        var e = f.edges[i];

	        if (e.origin == newEdge.destination) {
	          from = i;
	          fromEdge = e;
	        }

	        if (e.destination == newEdge.origin) {
	          toEdge = e;
	        }
	      }

	      var f1 = new Face();
	      f1.edges.push(newEdge);
	      this.edgeToFaceMap.set(newEdge, f1);
	      var ei = from;

	      do {
	        var fe = f.edges[ei];
	        f1.edges.push(fe);
	        this.edgeToFaceMap.set(fe, f1);
	        ei = (ei + 1) % f.edges.length;
	      } while (f1.edges[f1.edges.length - 1] != toEdge);

	      var r = new Edge(newEdge.destination, newEdge.origin);
	      var f2 = new Face();
	      f2.edges.push(r);
	      this.edgeToFaceMap.set(r, f2);

	      do {
	        var _fe = f.edges[ei];
	        f2.edges.push(_fe);
	        this.edgeToFaceMap.set(_fe, f2);
	        ei = (ei + 1) % f.edges.length;
	      } while (ei != from);

	      this.embedding.addEdge(newEdge, r, fromEdge, toEdge);
	      var v = this.faceToVertexMap.get(f);

	      while (v.edges.length > 0) {
	        this.removeEdge(v.edges[0]);
	      }

	      this.faceToVertexMap.delete(f);
	      this.vertexToFaceMap.delete(v);
	      collections.Utils.remove(this.vertices, v);
	      this.dgCreateVertex(f1);
	      this.dgCreateVertex(f2);

	      var _iterator14 = _createForOfIteratorHelper(f1.edges),
	          _step14;

	      try {
	        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
	          var _e5 = _step14.value;
	          this.dgCreateEdge(_e5);
	        }
	      } catch (err) {
	        _iterator14.e(err);
	      } finally {
	        _iterator14.f();
	      }

	      var _iterator15 = _createForOfIteratorHelper(f2.edges),
	          _step15;

	      try {
	        for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
	          var _e6 = _step15.value;
	          this.dgCreateEdge(_e6);
	        }
	      } catch (err) {
	        _iterator15.e(err);
	      } finally {
	        _iterator15.f();
	      }

	      if (this.incidentFaces != null) {
	        var _iterator16 = _createForOfIteratorHelper(f1.edges),
	            _step16;

	        try {
	          for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
	            var _e3 = _step16.value;
	            var o = _e3.origin;
	            var ofaces = this.incidentFaces.get(o);
	            var oi = ofaces.indexOf(f);

	            if (oi != -1) {
	              ofaces[oi] = f1;
	              if (o == newEdge.origin) ofaces.splice(oi + 1, 0, f2);
	              if (o == newEdge.destination) ofaces.splice(oi, 0, f2);
	            }
	          }
	        } catch (err) {
	          _iterator16.e(err);
	        } finally {
	          _iterator16.f();
	        }

	        var _iterator17 = _createForOfIteratorHelper(f2.edges),
	            _step17;

	        try {
	          for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
	            var _e4 = _step17.value;
	            var _o = _e4.origin;

	            var _ofaces = this.incidentFaces.get(_o);

	            var _oi = _ofaces.indexOf(f);

	            if (_oi != -1) _ofaces[_oi] = f2;
	          }
	        } catch (err) {
	          _iterator17.e(err);
	        } finally {
	          _iterator17.f();
	        }
	      }

	      collections.Utils.remove(this.faces, f);
	      this.faces.push(f1);
	      this.faces.push(f2);

	      var _iterator18 = _createForOfIteratorHelper(f1.getVertices()),
	          _step18;

	      try {
	        for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
	          var vertex = _step18.value;
	          var vf = this.getIncidentFaces(vertex);

	          if (!vf.includes(f1)) {
	            //Debug.WriteLine("missing face");
	            vf.push(f1);
	          }
	        }
	      } catch (err) {
	        _iterator18.e(err);
	      } finally {
	        _iterator18.f();
	      }

	      var _iterator19 = _createForOfIteratorHelper(f2.getVertices()),
	          _step19;

	      try {
	        for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
	          var _vertex = _step19.value;

	          var _vf = this.getIncidentFaces(_vertex);

	          if (!_vf.includes(f2)) {
	            //Debug.WriteLine("missing face");
	            _vf.push(f2);
	          }
	        }
	      } catch (err) {
	        _iterator19.e(err);
	      } finally {
	        _iterator19.f();
	      }
	    }
	  }, {
	    key: "dgCreateVertex",
	    value: function dgCreateVertex(f) {
	      var v = new Vertex();
	      this.vertices.push(v);
	      this.faceToVertexMap.set(f, v);
	      this.vertexToFaceMap.set(v, f);
	      return v;
	    }
	  }, {
	    key: "dgCreateEdge",
	    value: function dgCreateEdge(e) {
	      var r = this.embedding.getReverse(e);
	      var f1 = this.edgeToFaceMap.get(e);
	      var f2 = this.edgeToFaceMap.get(r);
	      var d = this.createEdge(this.faceToVertexMap.get(f1), this.faceToVertexMap.get(f2));
	      d.weight = e.weight;
	      return d;
	    }
	  }, {
	    key: "setFaceIndices",
	    value: function setFaceIndices() {
	      for (var i = 0; i < this.faces.length; ++i) {
	        this.faces[i].index = i;
	      }
	    }
	  }, {
	    key: "left",
	    value: function left(e) {
	      return e.reversed ? this.edgeToFaceMap.get(this.embedding.getReverse(e)) : this.edgeToFaceMap.get(e);
	    }
	  }, {
	    key: "right",
	    value: function right(e) {
	      return e.reversed ? this.edgeToFaceMap.get(e) : this.edgeToFaceMap.get(this.embedding.getReverse(e));
	    }
	  }]);

	  return DualGraph;
	}(Graph);
	Factory.DualGraph = DualGraph;

	var IntervalGraph = /*#__PURE__*/function (_Graph) {
	  _inherits(IntervalGraph, _Graph);

	  var _super = _createSuper(IntervalGraph);

	  function IntervalGraph(intervals) {
	    var _this;

	    _classCallCheck(this, IntervalGraph);

	    _this = _super.call(this);
	    _this.intervalVertices = new Map();

	    var _iterator = _createForOfIteratorHelper(intervals),
	        _step;

	    try {
	      for (_iterator.s(); !(_step = _iterator.n()).done;) {
	        var interval = _step.value;
	        var vertex = new Vertex();

	        _this.vertices.push(vertex);

	        _this.intervalVertices.set(interval, vertex);
	      }
	    } catch (err) {
	      _iterator.e(err);
	    } finally {
	      _iterator.f();
	    }

	    for (var i = 0; i < intervals.length - 1; ++i) {
	      for (var j = i + 1; j < intervals.length; ++j) {
	        var i1 = intervals[i];
	        var i2 = intervals[j];
	        if (i1.intersects(i2)) _this.createEdge(_this.vertices[i], _this.vertices[j]);
	      }
	    }

	    _this.intervals = intervals.slice();
	    return _this;
	  }

	  _createClass(IntervalGraph, [{
	    key: "maxWeightedIndependentSet",
	    value: function maxWeightedIndependentSet() {
	      // max independent set in a graph is clique in its complementary graph;
	      // create the complementary graph and orient it transitively;
	      // max clique can be found in O(n2) time for transitive graphs;
	      // build the complementary graph
	      var complement = new Graph();

	      var _iterator2 = _createForOfIteratorHelper(this.vertices),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var vertex = _step2.value;
	          var copy = complement.addVertex(vertex.debugId);
	          copy.weight = vertex.weight;
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      for (var i = 0; i < this.vertices.length - 1; ++i) {
	        for (var j = i + 1; j < this.vertices.length; ++j) {
	          if (!this.vertices[i].adjacentTo(this.vertices[j])) complement.createEdge(complement.vertices[i], complement.vertices[j]);
	        }
	      } // orient the complementary graph according to the order of intervals
	      // complementary edges connect vertices corresponding to non-intersecting intervals


	      complement.setItemIndices();

	      var _iterator3 = _createForOfIteratorHelper(complement.edges),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var e = _step3.value;
	          var oi = e.origin.index;
	          var di = e.destination.index;
	          if (this.intervals[oi].min > this.intervals[di].min) e.reverse();
	        } // get the vertices corresponding to the complementary graph's max clique

	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      var complementMaxClique = complement.maxWeightedCliqueOfTransitiveDAG();
	      var maxIndependentSet = [];

	      var _iterator4 = _createForOfIteratorHelper(complementMaxClique),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var v = _step4.value;
	          var original = this.vertices[v.index];
	          maxIndependentSet.push(original);
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return maxIndependentSet;
	    }
	  }]);

	  return IntervalGraph;
	}(Graph);

	var OverlapGraph = /*#__PURE__*/function (_Graph) {
	  _inherits(OverlapGraph, _Graph);

	  var _super = _createSuper(OverlapGraph);

	  function OverlapGraph(intervals) {
	    var _this;

	    _classCallCheck(this, OverlapGraph);

	    _this = _super.call(this);
	    _this.intervalVertices = new Map();
	    _this.vertexIntervals = new Map();

	    var _iterator = _createForOfIteratorHelper(intervals),
	        _step;

	    try {
	      for (_iterator.s(); !(_step = _iterator.n()).done;) {
	        var interval = _step.value;
	        var vertex = new Vertex();

	        _this.vertices.push(vertex);

	        _this.intervalVertices.set(interval, vertex);

	        _this.vertexIntervals.set(vertex, interval);
	      }
	    } catch (err) {
	      _iterator.e(err);
	    } finally {
	      _iterator.f();
	    }

	    for (var i = 0; i < intervals.length - 1; ++i) {
	      for (var j = i + 1; j < intervals.length; ++j) {
	        var i1 = intervals[i];
	        var i2 = intervals[j];
	        if (i1.overlaps(i2)) _this.createEdge(_this.vertices[i], _this.vertices[j]);
	      }
	    }

	    _this.setItemIndices();

	    _this.intervals = intervals.slice();
	    return _this;
	  } // Algorithms for a Maximum Clique and a Maximum Independent Set of a Circle Graph.pdf
	  // by F.Gavril


	  _createClass(OverlapGraph, [{
	    key: "maxIndependentSet",
	    value: function maxIndependentSet() {
	      if (this.vertices.length == 0) return new Set();
	      this.setItemIndices(); // build inclusion graph on the intervals

	      var inclusionGraph = new Graph();

	      var _iterator2 = _createForOfIteratorHelper(this.intervals),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var _interval = _step2.value;
	          inclusionGraph.addVertex();
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      for (var i = 0; i < this.intervals.length; ++i) {
	        for (var j = 0; j < this.intervals.length; ++j) {
	          var i1 = this.intervals[i];
	          var i2 = this.intervals[j];
	          if (i1 != i2 && i1.contains(i2)) inclusionGraph.createEdge(inclusionGraph.vertices[i], inclusionGraph.vertices[j]);
	        }
	      }

	      var root = new Vertex();

	      var _iterator3 = _createForOfIteratorHelper(inclusionGraph.vertices),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var vertex = _step3.value;
	          inclusionGraph.createEdge(root, vertex);
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      inclusionGraph.vertices.push(root);
	      inclusionGraph.setItemIndices(); // define interval containment levels recursively; max(children) + 1 for each vertex

	      this.inclusionLevels = new Map();
	      this.levelVertices = [];
	      this.setInclusionLevel(root); // init max independent sets and weights for the first inclusion level

	      var vertexWeights = new Map();

	      var _iterator4 = _createForOfIteratorHelper(this.levelVertices[0]),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var _vertex = _step4.value;
	          vertexWeights.set(_vertex, 1);
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      var subgraphMaxSets = new Map();

	      var _iterator5 = _createForOfIteratorHelper(this.levelVertices[0]),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var _vertex2 = _step5.value;
	          subgraphMaxSets.set(_vertex2, new Set());
	        } // for each level calculate max independent sets and weights
	        // for contained interval subgraphs of each vertex

	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      for (var _i = 1; _i < this.levelVertices.length; ++_i) {
	        var _iterator6 = _createForOfIteratorHelper(this.levelVertices[_i]),
	            _step6;

	        try {
	          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	            var v = _step6.value;
	            // for the subintervals contained in the interval corresponding to current vertex
	            var subIntervals = [];

	            var _iterator7 = _createForOfIteratorHelper(inclusionGraph.vertices[v.index].outEdges),
	                _step7;

	            try {
	              for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	                var e = _step7.value;
	                subIntervals.push(this.intervals[e.destination.index]);
	              } // create corresponding interval graph and find its max. weighted independent set
	              // where weights are already found for intervals from previous inclusion levels

	            } catch (err) {
	              _iterator7.e(err);
	            } finally {
	              _iterator7.f();
	            }

	            var subIntervalGraph = new IntervalGraph(subIntervals);
	            subIntervalGraph.setItemIndices();

	            for (var _i2 = 0, _subIntervals = subIntervals; _i2 < _subIntervals.length; _i2++) {
	              var il = _subIntervals[_i2];
	              subIntervalGraph.intervalVertices.get(il).weight = vertexWeights.get(this.intervalVertices.get(il));
	            }

	            var wSet = subIntervalGraph.maxWeightedIndependentSet(); // generate max. independent set as a union of the associated subintervals max. sets

	            var vsubMaxIndependentSet = new Set();

	            var _iterator8 = _createForOfIteratorHelper(wSet),
	                _step8;

	            try {
	              for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	                var u = _step8.value;
	                var interval = subIntervalGraph.intervals[u.index];
	                var overlapGraphVertex = this.intervalVertices.get(interval);
	                vsubMaxIndependentSet.add(overlapGraphVertex);
	                collections.Utils.addAll(vsubMaxIndependentSet, subgraphMaxSets.get(overlapGraphVertex));
	              } // record found sets and their weights for next iterations

	            } catch (err) {
	              _iterator8.e(err);
	            } finally {
	              _iterator8.f();
	            }

	            subgraphMaxSets.set(v, vsubMaxIndependentSet);
	            vertexWeights.set(v, vsubMaxIndependentSet.size + 1);
	          }
	        } catch (err) {
	          _iterator6.e(err);
	        } finally {
	          _iterator6.f();
	        }
	      } // now each interval has an associated vertex weight and max. independent set
	      // associated with the subgraph induced by the interval in the overlap graph


	      var intervalGraph = new IntervalGraph(this.intervals);
	      intervalGraph.setItemIndices(); // find the interval graph max. independent weighted set

	      var _iterator9 = _createForOfIteratorHelper(this.intervals),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var _il = _step9.value;
	          intervalGraph.intervalVertices.get(_il).weight = vertexWeights.get(this.intervalVertices.get(_il));
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }

	      var wMaxIndependentSet = intervalGraph.maxWeightedIndependentSet(); // build the overlap graph max. independent set

	      var maxIndependentSet = new Set();

	      var _iterator10 = _createForOfIteratorHelper(wMaxIndependentSet),
	          _step10;

	      try {
	        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	          var _u = _step10.value;
	          var _overlapGraphVertex = this.vertices[_u.index];
	          maxIndependentSet.add(_overlapGraphVertex);
	          collections.Utils.addAll(maxIndependentSet, subgraphMaxSets.get(_overlapGraphVertex));
	        }
	      } catch (err) {
	        _iterator10.e(err);
	      } finally {
	        _iterator10.f();
	      }

	      return maxIndependentSet;
	    }
	  }, {
	    key: "setInclusionLevel",
	    value: function setInclusionLevel(vertex) {
	      if (this.inclusionLevels.has(vertex.index)) return this.inclusionLevels.get(vertex.index);

	      if (vertex.outEdges.length == 0) {
	        this.assignVertexToLevel(vertex, 0);
	        return 0;
	      }

	      var maxChildLevel = -1;

	      var _iterator11 = _createForOfIteratorHelper(vertex.outEdges),
	          _step11;

	      try {
	        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	          var e = _step11.value;
	          var child = e.destination;
	          maxChildLevel = Math.max(maxChildLevel, this.setInclusionLevel(child));
	        }
	      } catch (err) {
	        _iterator11.e(err);
	      } finally {
	        _iterator11.f();
	      }

	      this.assignVertexToLevel(vertex, maxChildLevel + 1);
	      return maxChildLevel + 1;
	    }
	  }, {
	    key: "assignVertexToLevel",
	    value: function assignVertexToLevel(vertex, level) {
	      this.inclusionLevels.set(vertex.index, level);
	      if (this.levelVertices.length <= level) this.levelVertices.push([]);
	      if (vertex.index < this.vertices.length) // skip the virtual root
	        this.levelVertices[level].push(this.vertices[vertex.index]);
	    }
	  }]);

	  return OverlapGraph;
	}(Graph);
	Factory.OverlapGraph = OverlapGraph;

	/**
	* @namespace MindFusion.Graphs
	*/
	var Path = /*#__PURE__*/function () {
	  /**
	  * Initializes a new instance of the Path class.
	  * @constructor
	  */
	  function Path(path) {
	    _classCallCheck(this, Path);

	    if (path) {
	      /*
	      * Gets the list of all nodes connected by the path.
	      */
	      this.nodes = _toConsumableArray(path.nodes);
	      /*
	      * Gets the list of all links connected by the path.
	      */

	      this.links = _toConsumableArray(path.links);
	      /*
	      * Gets a list with all items (nodes and links) composing the path.
	      */

	      this.items = _toConsumableArray(path.items);
	    } else {
	      this.nodes = [];
	      this.links = [];
	      this.items = [];
	    }
	  }
	  /*
	  * Checks whether the specified node or link is a participant in the path.
	  */


	  _createClass(Path, [{
	    key: "contains",
	    value: function contains(item) {
	      if (Path.isNode(item)) {
	        if (this.nodes.includes(item)) return true;
	        return false;
	      } else {
	        if (this.links.includes(item)) return true;
	        return false;
	      }
	    }
	    /*
	    * Gets the length of the path expressed
	    * as a sum of the weights of all nodes and
	    * links, composing the path.
	    */

	  }, {
	    key: "getWeight",
	    value: function getWeight(incNodes, incLinks) {
	      var weight = 0;

	      if (incNodes) {
	        this.nodes.forEach(function (node) {
	          weight += node.weight;
	        });
	      }

	      if (incLinks) {
	        this.links.forEach(function (link) {
	          weight += link.weight;
	        });
	      }

	      return weight;
	    }
	    /*
	    * Append the node and the link to the path.
	    */

	  }, {
	    key: "add",
	    value: function add(link, node) {
	      if (link && Path.isLink(link.owner)) {
	        this.links.push(link);
	        this.items.push(link);
	      }

	      if (node && Path.isNode(node.owner)) {
	        this.nodes.push(node);
	        this.items.push(node);
	      }

	      if (link && Path.isNode(link.owner)) {
	        this.nodes.push(link);
	        this.items.push(link);
	      }
	    }
	  }], [{
	    key: "isNode",
	    value: function isNode(obj) {
	      return Object.keys(obj).indexOf("_expandable") > -1;
	    }
	  }, {
	    key: "isLink",
	    value: function isLink(obj) {
	      return Object.keys(obj).indexOf("_autoRoute") > -1;
	    }
	  }]);

	  return Path;
	}();

	var PathFinder = /*#__PURE__*/function () {
	  /**
	  * Initializes a new instance of the PathFinder class.
	  * @constructor
	  */
	  function PathFinder() {
	    _classCallCheck(this, PathFinder);
	  }
	  /**
	  * Finds and returns all paths starting from node 'from' and
	  * ending at node 'to'. Returns empty collection if no
	  * path exists.
	  */


	  _createClass(PathFinder, null, [{
	    key: "findAllPaths",
	    value: function findAllPaths(graph, from, to) {
	      return PathFinder.findPaths(graph, from, to, false, 0);
	    }
	  }, {
	    key: "findPaths",
	    value: function findPaths(graph, from, to, shortestOnly, maxPaths) {
	      var result = [];

	      if (from == to && shortestOnly) {
	        // Return a collection with a single path consisting of a single node.
	        var path = new Path();
	        path.add(from);
	        result.push(path);
	        return result;
	      } // Perform the search


	      var tempCol = new collections.Queue();
	      var tempPath = new Path();
	      tempPath.add(from); // Create the first path, constisting only of the first node

	      tempCol.enqueue(tempPath);
	      var pathFound = false;

	      while (true) {
	        var size = tempCol.getSize();
	        if (size == 0) break;
	        if (pathFound && shortestOnly) break; // For all paths - get their next nodes

	        for (var i = 0; i < size; i++) {
	          tempPath = tempCol.dequeue(); // Get the last node for this path and find its successors

	          var lastNode = tempPath.nodes[tempPath.nodes.length - 1];
	          var links = lastNode.outEdges;

	          for (var k = 0; k < links.length; k++) {
	            var link = links[k]; // Get the next node in the path

	            var nextNode = link.destination;
	            if (tempPath.contains(link)) continue; // Check if the path target is reached

	            if (nextNode == to) {
	              // We've reached the end
	              var newPath = new Path(tempPath);
	              newPath.add(link, nextNode);
	              result.push(newPath);
	              if (maxPaths != 0 && result.length >= maxPaths) return result;
	              pathFound = true;
	              continue;
	            } // The node does not belong to the path -> add it


	            if (!tempPath.contains(nextNode)) {
	              var newPath = new Path(tempPath);
	              newPath.add(link, nextNode);
	              tempCol.enqueue(newPath);
	            }
	          }
	        }
	      }

	      return result;
	    }
	    /*
	    * Finds and returns the shortest path between from and to,
	    * considering the weight of the nodes, the weight of the 
	    * links or both.
	    */

	  }, {
	    key: "findShortestPath",
	    value: function findShortestPath(graph, from, to, useNodeWeights, useLinkWeights) {
	      if (!useNodeWeights && !useLinkWeights) {
	        var paths = PathFinder.findPaths(graph, from, to, true);
	        if (paths.length > 0) return paths[0];else return null;
	      } // Find all paths between from and to and
	      // pick the less heavy one


	      var paths = PathFinder.findPaths(graph, from, to, false);
	      if (paths.length == 0) return null;
	      var minWeight = Number.MAX_VALUE;
	      var minPath = null;

	      for (var i = 0; i < paths.length; i++) {
	        var weight = paths[i].getWeight(useNodeWeights, useLinkWeights);

	        if (weight < minWeight) {
	          minWeight = weight;
	          minPath = paths[i];
	        }
	      }

	      return minPath;
	    }
	    /*
	    * Finds the longest path between two nodes.
	    * Returns null if no path exists.
	    */

	  }, {
	    key: "findLongestPath",
	    value: function findLongestPath(graph, from, to) {
	      var paths = PathFinder.findPaths(graph, from, to, false);
	      if (paths.length > 0) return paths[paths.length - 1];else return null;
	    }
	  }, {
	    key: "findLongUndirectedPath",
	    value: function findLongUndirectedPath(graph, timeLimit) {
	      var start = Date.now();
	      var longestPaths = new Map();
	      var longestPath = null;
	      var n = graph.vertices.length;

	      for (var i = n - 1; i >= 0; i--) {
	        var s = graph.vertices[i];
	        var p = new Path();
	        p.add(s);
	        longestPaths.set(s, p);

	        if (i == n - 1) {
	          longestPath = p;
	          continue;
	        }

	        var _iterator = _createForOfIteratorHelper(s.edges),
	            _step;

	        try {
	          for (_iterator.s(); !(_step = _iterator.n()).done;) {
	            var edge = _step.value;
	            var v = edge.getOtherEnd(s);

	            if (v.index > s.index) {
	              var longestPathToV = longestPaths.get(v);
	              var longestPathToS = longestPaths.get(s);

	              if (longestPathToV.nodes.length + 1 > longestPathToS.nodes.length) {
	                longestPathToS = new Path(longestPathToV);
	                longestPathToS.items.unshift(edge);
	                longestPathToS.items.unshift(v);
	                longestPathToS.links.unshift(edge);
	                longestPathToS.nodes.unshift(v);
	                longestPaths.set(s, longestPathToS);
	              }
	            }
	          }
	        } catch (err) {
	          _iterator.e(err);
	        } finally {
	          _iterator.f();
	        }

	        var longestPathToS = longestPaths.get(s);
	        if (longestPathToS.nodes.length > longestPath.nodes.length) longestPath = longestPathToS;
	        var elapsed = Date.now() - start;
	        if (elapsed > timeLimit) break;
	      }

	      return longestPath;
	    }
	    /*
	    * Detects whether the specified node participates in a cycle.
	    */

	  }, {
	    key: "findCycle",
	    value: function findCycle(graph, participant) {
	      if (participant) {
	        var cycles = PathFinder.findPaths(graph, participant, participant, false);

	        if (cycles.length > 0) {
	          // Remove the last node from the path to avoid duplicates
	          var path = cycles[0];
	          path.nodes.splice(path.nodes.length - 1, 1);
	          path.items.splice(path.items.length - 1, 1);
	          return path;
	        }

	        return null;
	      } else {
	        for (var i = 0; i < graph.vertices.length; i++) {
	          var cycles = PathFinder.findPaths(graph, graph.vertices[i], graph.vertices[i], false);

	          if (cycles.length > 0) {
	            // Remove the last node from the path to avoid duplicates
	            var path = cycles[0];
	            path.nodes.splice(path.nodes.length - 1, 1);
	            path.items.splice(path.items.length - 1, 1);
	            return path;
	          }
	        }

	        return null;
	      }
	    }
	  }, {
	    key: "enumAllCycles",
	    value: function enumAllCycles(graph) {
	      var result = [];

	      var callback = function callback(c) {
	        result.push(c);
	      };

	      PathFinder.enumAllCyclesDirected(graph, callback);
	      return result;
	    }
	  }, {
	    key: "enumAllCyclesDirected",
	    value: function enumAllCyclesDirected(graph, callbackEnum) {
	      PathFinder.mark = new Map();
	      PathFinder.markedStack = [];
	      PathFinder.pointStack = [];
	      PathFinder.vertexIdx = new Map();
	      PathFinder.toDelete = new Map();
	      var index = 0;
	      var vs = graph.vertices;
	      vs.forEach(function (v) {
	        PathFinder.vertexIdx.set(v, index++);
	      });

	      var callback = function callback(c) {
	        while (PathFinder.markedStack.length != 0) {
	          PathFinder.mark.delete(PathFinder.markedStack.pop());
	        }

	        return callbackEnum(c);
	      };

	      vs.forEach(function (v) {
	        enumCircuitsTarjan(v, v, callback);
	      });
	    }
	  }, {
	    key: "deleted",
	    value: function deleted(v) {
	      var result = PathFinder.toDelete.has(v) ? PathFinder.toDelete.get(v) : null;

	      if (result == null) {
	        result = new Map();
	        PathFinder.toDelete.set(v, result);
	      }

	      return result;
	    } // PathFinder.markedStack;
	    // PathFinder.pointStack;
	    // PathFinder.mark;
	    // PathFinder.vertexIdx;
	    // PathFinder.toDelete;

	  }, {
	    key: "geometricDistance",
	    value: function geometricDistance(v1, v2) {
	      return Math.sqrt(Math.pow(v1.x - v2.x, 2) + Math.pow(v1.y - v2.y, 2));
	    }
	  }, {
	    key: "generateShortestRoute",
	    value: function generateShortestRoute(graph, weight) {
	      var nodes = _toConsumableArray(graph.vertices);

	      if (nodes.length === 0) {
	        return new Path();
	      }

	      if (!weight) {
	        weight = PathFinder.geometricDistance;
	      }

	      var resultPath = new Path();
	      var unvisited = new Set(nodes); // Start with the first node

	      var current_node = nodes[0];
	      unvisited.delete(current_node);
	      resultPath.add(current_node);

	      while (unvisited.size > 0) {
	        var nearest_node = null;
	        var min_dist = Infinity;

	        var _iterator2 = _createForOfIteratorHelper(unvisited),
	            _step2;

	        try {
	          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	            var node = _step2.value;
	            var dist = weight(current_node, node);

	            if (dist < min_dist) {
	              min_dist = dist;
	              nearest_node = node;
	            }
	          }
	        } catch (err) {
	          _iterator2.e(err);
	        } finally {
	          _iterator2.f();
	        }

	        if (nearest_node) {
	          current_node = nearest_node;
	          unvisited.delete(current_node);
	          resultPath.add(nearest_node);
	        } else {
	          // Cannot find a path to any other unvisited node
	          break;
	        }
	      }

	      return resultPath;
	    }
	  }, {
	    key: "findShortestRoute",
	    value: function findShortestRoute(graph) {
	      var nodes = _toConsumableArray(graph.vertices);

	      if (nodes.length === 0) {
	        return new Path();
	      }

	      var resultPath = new Path();
	      var unvisited = new Set(nodes); // Start with the first node

	      var current_node = nodes[0];
	      unvisited.delete(current_node);
	      resultPath.add(current_node);

	      while (unvisited.size > 0) {
	        var nearest_neighbor = null;
	        var best_edge = null;
	        var min_weight = Infinity;

	        var _edges = [].concat(_toConsumableArray(current_node.outEdges), _toConsumableArray(current_node.inEdges));

	        var _iterator3 = _createForOfIteratorHelper(_edges),
	            _step3;

	        try {
	          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	            var edge = _step3.value;
	            var neighbor = edge.getOtherEnd(current_node);

	            if (unvisited.has(neighbor) && edge.weight < min_weight) {
	              min_weight = edge.weight;
	              nearest_neighbor = neighbor;
	              best_edge = edge;
	            }
	          }
	        } catch (err) {
	          _iterator3.e(err);
	        } finally {
	          _iterator3.f();
	        }

	        if (nearest_neighbor) {
	          resultPath.add(best_edge, nearest_neighbor);
	          current_node = nearest_neighbor;
	          unvisited.delete(current_node);
	        } else {
	          // No path to an unvisited node, tour cannot be completed
	          break;
	        }
	      } // Find edge to close the loop


	      var start_node = resultPath.nodes[0];
	      var last_node = resultPath.nodes[resultPath.nodes.length - 1];
	      var edges = [].concat(_toConsumableArray(last_node.outEdges), _toConsumableArray(last_node.inEdges));

	      var _iterator4 = _createForOfIteratorHelper(edges),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var _edge = _step4.value;

	          if (_edge.getOtherEnd(last_node) === start_node) {
	            resultPath.add(_edge);
	            break;
	          }
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      return resultPath;
	    }
	  }]);

	  return PathFinder;
	}();

	function enumCircuitsTarjan(start, vertex, callback) {
	  var cycleFound = false;

	  var callbackFound = function callbackFound(c) {
	    cycleFound = true;
	    return callback(c);
	  };

	  PathFinder.pointStack.push(vertex);
	  PathFinder.mark.set(vertex, true);
	  PathFinder.markedStack.push(vertex);
	  var edges = vertex.outEdges;
	  edges.forEach(function (edge) {
	    var adjVertex = edge.destination;

	    if (!PathFinder.deleted(vertex).has(adjVertex)) {
	      var order = PathFinder.vertexIdx.get(adjVertex) - PathFinder.vertexIdx.get(start);

	      if (order < 0) {
	        PathFinder.deleted(vertex).set(adjVertex, true);
	      } else if (order == 0) {
	        // found circuit from start to vertex to start
	        cycleFound = true;
	        var path = new Path();
	        var it = PathFinder.pointStack.indexOf(start);

	        for (var i = it; i < PathFinder.pointStack.length; i++) {
	          path.nodes.push(PathFinder.pointStack[i]);
	        }

	        for (var i = 0; i < path.nodes.length; i++) {
	          var n1 = path.nodes[i];
	          var n2 = path.nodes[(i + 1) % path.nodes.length];
	          var l = null;
	          var n1_edges = n1.outEdges;

	          for (var k = 0; k < n1_edges.length; k++) {
	            if (n1_edges[k].getOtherEnd(n1) == n2) {
	              l = n1_edges[k];
	              break;
	            }
	          }

	          path.links.push(l);
	          path.items.push(n1);
	          path.items.push(l);
	        }

	        callbackFound(path);
	        return $break;
	      } else if (!PathFinder.mark.has(adjVertex)) {
	        PathFinder.enumCircuitsTarjan(start, adjVertex, callback);
	      }
	    }
	  });

	  if (cycleFound) {
	    while (PathFinder.markedStack.length > 0) {
	      PathFinder.mark.delete(PathFinder.markedStack.pop());
	    }
	  }

	  PathFinder.pointStack.splice(PathFinder.pointStack.length - 1, 1);
	}

	/**
	* @class Superclass of graph layout algorithms that defines their common properties.
	*/

	var Layout = /*#__PURE__*/function () {
	  function Layout() {
	    _classCallCheck(this, Layout);

	    this.anchoring = Anchoring.Ignore;
	    this.keepGroupLayout = false;
	    this.multipleGraphsPlacement = MultipleGraphsPlacement.Vertical;
	    this.margins = 10;
	  }
	  /**
	  * Gets or sets how to align links to the anchor points of nodes.
	  * @type {Anchoring}
	     * @summary A member of the LayoutDirection enumeration.
	  */


	  _createClass(Layout, [{
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets whether to treat each group of attached nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each group should be processed as an integral graph node, or false otherwise. The default is false.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	    /**
	    * Gets or sets the margins' size around individual subgraphs processed by this layout object.
	    * @type {Number}
	       * @summary A number specifying size of margins around arranged graphs.
	    */

	  }, {
	    key: "margins",
	    get: function get() {
	      return this._margins;
	    },
	    set: function set(value) {
	      this._margins = value;
	    }
	  }, {
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "setsLinkPoints",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "requiresConnectedGraph",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "requiresSimpleGraph",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "routeRepeatingLinks",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresBezierLinks",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresCascadingLinks",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresHierarchyInfo",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "isStatic",
	    get: function get() {
	      return false;
	    }
	  }]);

	  return Layout;
	}();

	/**
	* @class Implements algorithms for arranging tree structures.
	* @augments Layout
	*/

	var BorderedTreeLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(BorderedTreeLayout, _Layout);

	  var _super = _createSuper(BorderedTreeLayout);

	  /**
	  * Initializes a new instance of the BorderedTreeLayout class.
	  * @constructor
	  */
	  function BorderedTreeLayout() {
	    var _this;

	    _classCallCheck(this, BorderedTreeLayout);

	    _this = _super.call(this);
	    /**
	    * The space to leave between adjacent levels of the tree.
	    */

	    _this.levelDistance = 10;
	    /**
	    * The space to leave between adjacent nodes on the same level.
	    */

	    _this.nodeDistance = 10;
	    /**
	    * Indicates whether to keep the root node at its original position.
	    */

	    _this.keepRootPosition = false;
	    /**
	    * The orientation of the arranged graph.
	    */

	    _this.direction = LayoutDirection.TopToBottom;
	    /**
	    * The type of the links in the arranged tree.
	    */

	    _this.linkType = TreeLayoutLinkType.Default;
	    /**
	    * Indicates how multiple independent graphs in the diagram should be positioned relatively to each other.
	    */

	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    _this.reversedLinks = false;
	    return _this;
	  }

	  _createClass(BorderedTreeLayout, [{
	    key: "requiresSimpleGraph",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresCascadingLinks",
	    get: function get() {
	      return this.linkType == TreeLayoutLinkType.Cascading;
	    }
	  }, {
	    key: "isStatic",
	    get: function get() {
	      return this.keepRootPosition;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      var root;
	      var th = new TreeHelper(this.reversedLinks);
	      this.treeHelper = th;
	      graph.vertices.forEach(function (v) {
	        var parentEdges = th.parentEdges(v);

	        if (parentEdges.length == 0) {
	          root = v;
	          return $break;
	        }
	      });
	      if (!root) return $skipLayout;
	      /**
	      * @private
	      */

	      this.tree = graph.tree(root, this.reversedLinks);
	      if (!this.tree) return $skipLayout; // Preserve the root position

	      var rootX = root.x + root.width / 2;
	      var rootY = root.y + root.height / 2;
	      /**
	      * @private
	      */

	      this.x = 0;
	      /**
	      * @private
	      */

	      this.y = 0; // Arrange the tree

	      this.rarrange(root); // Offset levels...
	      // Calculate the size of each level

	      var levelSizes = [];

	      for (var i = 0; i < this.tree.treeLevels.length; i++) {
	        var treeLevel = this.tree.treeLevels[i];
	        var sz = 0;

	        for (var j = 0; j < treeLevel.length; j++) {
	          if (this.isHorizontal()) sz = Math.max(sz, treeLevel[j].width);else sz = Math.max(sz, treeLevel[j].height);
	        }

	        levelSizes.push(sz);
	      } // Perform the offseting


	      var off = 0;
	      var size = 0;

	      for (var l = 1; l < levelSizes.length; l++) {
	        size += levelSizes[l];
	        size += this.levelDistance;
	      }

	      size += this.margins;
	      if (!this.isStraight()) off = size;

	      for (var i = 0; i < this.tree.treeLevels.length; i++) {
	        var treeLevel = this.tree.treeLevels[i];

	        for (var j = 0; j < treeLevel.length; j++) {
	          var node = treeLevel[j];
	          if (this.isHorizontal()) node.x += off;else node.y += off;
	        }

	        if (this.isStraight()) off += this.levelDistance + levelSizes[i];else off += -(this.levelDistance + levelSizes[i]);
	      } // Offset the tree as though the root has persisted its position


	      if (this.keepRootPosition) {
	        var newRootX = root.x;
	        var newRootY = root.y;
	        var xoff = rootX - newRootX;
	        var yoff = rootY - newRootY;
	        this.offsetBranch(root, xoff, yoff);
	      } // Apply link styles


	      if (this.linkType != TreeLayoutLinkType.Default) {
	        switch (this.linkType) {
	          case TreeLayoutLinkType.Straight:
	            {
	              switch (this.direction) {
	                case LayoutDirection.TopToBottom:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x + parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: child.y - child.height / 2
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.BottomToTop:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x + parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: child.y + child.height / 2
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.LeftToRight:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y + parent.height / 2
	                      }, {
	                        x: child.x - child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.RightToLeft:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y + parent.height / 2
	                      }, {
	                        x: child.x + child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                  }
	                  break;
	              }

	              break;
	            }

	          case TreeLayoutLinkType.Cascading:
	            {
	              switch (this.direction) {
	                case LayoutDirection.TopToBottom:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x + parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: child.y - child.height / 2
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.BottomToTop:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x + parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: parent.y
	                      }, {
	                        x: child.x,
	                        y: child.y + child.height / 2
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.LeftToRight:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y + parent.height / 2
	                      }, {
	                        x: parent.x,
	                        y: child.y
	                      }, {
	                        x: child.x - child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                  }
	                  break;

	                case LayoutDirection.RightToLeft:
	                  {
	                    this.tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y + parent.height / 2
	                      }, {
	                        x: parent.x,
	                        y: child.y
	                      }, {
	                        x: child.x + child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                  }
	                  break;
	              }

	              break;
	            }
	        }
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "rarrange",
	    value: function rarrange(node) {
	      var rc = drawing.Rect.fromVertex(node);
	      rc.x = this.x;
	      rc.y = this.y;

	      if (this.direction == LayoutDirection.RightToLeft) {
	        // Make the node right-aligned with the root
	        var rcRoot = drawing.Rect.fromVertex(this.tree.root);
	        var s = rc.width;
	        rc = new drawing.Rect(rcRoot.right() - s, rc.top(), rc.width, rc.height);
	      } else if (this.direction == LayoutDirection.BottomToTop) {
	        // Make the node bottom aligned with the root
	        var rcRoot = drawing.Rect.fromVertex(this.tree.root);
	        var s = rc.height;
	        rc = new drawing.Rect(rc.left(), rcRoot.bottom() - s, rc.width, rc.height);
	      } // Set the new node rectangle


	      node.x = rc.x + rc.width / 2;
	      node.y = rc.y + rc.height / 2;
	      if (this.isHorizontal()) this.y += rc.height + this.nodeDistance;else this.x += rc.width + this.nodeDistance; // Reposition the child nodes.

	      var self = this;
	      var children = this.tree.childrenOf(node);
	      children.forEach(function (child) {
	        self.rarrange(child);
	      });
	    }
	    /**
	    * Offset a branch of the tree with the specified values.
	    * @private
	    *
	    * @param {Vertex} nodeFrom The root node of the branch to offset.
	    * @param {Number} xoff The x-axis offset.
	    * @param {Number} yoff The y-axis offset.
	    */

	  }, {
	    key: "offsetBranch",
	    value: function offsetBranch(nodeFrom, xoff, yoff) {
	      var offsetFunc = function offsetFunc(node, params) {
	        node.x += params[0];
	        node.y += params[1];
	      };

	      walk$1(this.tree, nodeFrom, offsetFunc, [xoff, yoff]);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "isHorizontal",
	    value: function isHorizontal() {
	      return this.direction == LayoutDirection.LeftToRight || this.direction == LayoutDirection.RightToLeft;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "isStraight",
	    value: function isStraight() {
	      return this.direction == LayoutDirection.LeftToRight || this.direction == LayoutDirection.TopToBottom;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	       * Gets or sets the space to leave between adjacent levels of the tree.
	       * @type {Number}
	       * @summary The space to leave between adjacent levels of the tree.
	       */

	  }, {
	    key: "levelDistance",
	    get: function get() {
	      return this._levelDistance;
	    },
	    set: function set(value) {
	      this._levelDistance = value;
	    }
	    /**
	    * Gets or sets the space to leave between adjacent nodes on the same level.
	    * @type {Number}
	       * @summary The space to leave between adjacent nodes on the same level.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to keep the root node at its original position.
	    * @type {Boolean}
	       * @summary true if the root node should be kept at its original position, or false otherwise.
	    */

	  }, {
	    key: "keepRootPosition",
	    get: function get() {
	      return this._keepRootPosition;
	    },
	    set: function set(value) {
	      this._keepRootPosition = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {LayoutDirection}
	       * @summary A member of the LayoutDirection enumeration.
	    */

	  }, {
	    key: "direction",
	    get: function get() {
	      return this._direction;
	    },
	    set: function set(value) {
	      this._direction = value;
	    }
	    /**
	    * Gets or sets the type of links in the arranged tree.
	    * @type {TreeLayoutLinkType}
	       * @summary A member of the TreeLayoutLinkType enumeration.
	    */

	  }, {
	    key: "linkType",
	    get: function get() {
	      return this._linkType;
	    },
	    set: function set(value) {
	      this._linkType = value;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	       * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	    /**
	    * Gets or sets a value indicating the link direction that relates parent nodes to child nodes.
	    * @type {Boolean}
	       * @summary true to indicate reversed direction (links point to parent nodes), or false otherwise.
	    */

	  }, {
	    key: "reversedLinks",
	    get: function get() {
	      return this._reversedLinks;
	    },
	    set: function set(value) {
	      this._reversedLinks = value;
	    }
	  }]);

	  return BorderedTreeLayout;
	}(Layout);
	/**
	* @private
	*/

	function walk$1(tree, node, func, params) {
	  func.call(this, node, params);
	  var children = tree.childrenOf(node);
	  children.forEach(function (child) {
	    walk$1(tree, child, func, params);
	  });
	}

	var LayoutUtils = /*#__PURE__*/function () {
	  function LayoutUtils() {
	    _classCallCheck(this, LayoutUtils);
	  }

	  _createClass(LayoutUtils, null, [{
	    key: "getGraphBounds",
	    value: function getGraphBounds(graph, defaultBounds) {
	      if (graph.vertices.length == 0) return defaultBounds;
	      var bounds = null;
	      graph.vertices.forEach(function (v) {
	        bounds = drawing.Rect.fromVertex(v).union(bounds);
	      });
	      graph.edges.forEach(function (e) {
	        if (e.points) bounds = drawing.Rect.boundingRect(e.points).union(bounds);
	      });
	      return bounds;
	    }
	  }]);

	  return LayoutUtils;
	}();

	var Tools = /*#__PURE__*/function () {
	  function Tools() {
	    _classCallCheck(this, Tools);
	  }

	  _createClass(Tools, null, [{
	    key: "GetLFarCenter",
	    value: function GetLFarCenter(node, o) {
	      var r = bounds(node);
	      if (o == Orientation.Vertical) return newPoint(r.x + r.width / 2, r.bottom());else return newPoint(r.right(), r.y + r.height / 2);
	    }
	  }, {
	    key: "GetLNearCenter",
	    value: function GetLNearCenter(node, o) {
	      var r = bounds(node);
	      if (o == Orientation.Vertical) return newPoint(r.x + r.width / 2, r.top());else return newPoint(r.left(), r.y + r.height / 2);
	    }
	  }, {
	    key: "GetBNearCenter",
	    value: function GetBNearCenter(node, o) {
	      var r = bounds(node);
	      if (o == Orientation.Vertical) return newPoint(r.left(), r.y + r.height / 2);else return newPoint(r.x + r.width / 2, r.top());
	    }
	  }, {
	    key: "GetBFarCenter",
	    value: function GetBFarCenter(node, o) {
	      var r = bounds(node);
	      if (o == Orientation.Vertical) return newPoint(r.right(), r.y + r.height / 2);else return newPoint(r.x + r.width / 2, r.bottom());
	    }
	  }, {
	    key: "MoveNode",
	    value: function MoveNode(node, x, y) {
	      var r = bounds(node);
	      r.x = x;
	      r.y = y;
	      var c = r.center();
	      node.x = c.x;
	      node.y = c.y;
	    }
	  }, {
	    key: "SetLinkPoints",
	    value: function SetLinkPoints(link, points) {
	      if (link._fcl_processed) link._fcl_multiMerge = true;
	      link._fcl_processed = true;
	      link.points = Array.prototype.slice.call(arguments, 1);
	    }
	  }, {
	    key: "SetLinkPointsA",
	    value: function SetLinkPointsA(link, points) {
	      if (link._fcl_processed) link._fcl_multiMerge = true;
	      link._fcl_processed = true;
	      link.points = points;
	    } //
	    // Retrieves the calculated points of the specified link. When the
	    // link points are accessed for the first time, they are obtained
	    // from the underlyin ILink.
	    //

	  }, {
	    key: "GetLinkPoints",
	    value: function GetLinkPoints(link) {
	      return link.points;
	    }
	  }, {
	    key: "Mirror",
	    value: function Mirror(point, origin) {
	      return newPoint(origin.x + point.y - origin.y, origin.y + point.x - origin.x);
	    } //
	    // Returns the breadth of the node. The breadth of a node is its width
	    // in vertical orientation and its height in horizontal orientation.
	    //

	  }, {
	    key: "GetBreadth",
	    value: function GetBreadth(node, o) {
	      return o == Orientation.Vertical ? node.width : node.height;
	    } //
	    // Gets the center of the node's breadth. The breadth of a node is its width
	    // in vertical orientation and its height in horizontal orientation.
	    //

	  }, {
	    key: "GetBCenter",
	    value: function GetBCenter(node, o) {
	      if (o == Orientation.Vertical) return node.x;else return node.y;
	    } //
	    // Returns the length of the node. The length of a node is its height
	    // in vertical orientation and its width in horizontal orientation.
	    //

	  }, {
	    key: "GetLength",
	    value: function GetLength(node, o) {
	      return o == Orientation.Vertical ? node.height : node.width;
	    } //
	    // Gets the center of the node's length. The length of a node is its height
	    // in vertical orientation and its width in horizontal orientation.
	    //

	  }, {
	    key: "GetLCenter",
	    value: function GetLCenter(node, o) {
	      if (o == Orientation.Vertical) return node.y;else return node.x;
	    } //
	    // Returns the near side of the node's rect along its breadth. This is its left side
	    // in vertical orientation and its top side in horizontal orientation.
	    //

	  }, {
	    key: "GetBNear",
	    value: function GetBNear(node, o) {
	      return Tools.GetBNearRect(bounds(node), o);
	    } //
	    // Returns the far side of the node's rect along its breadth. This is its right side
	    // in vertical orientation and its bottom side in horizontal orientation.
	    //

	  }, {
	    key: "GetBFar",
	    value: function GetBFar(node, o) {
	      return Tools.GetBFarRect(bounds(node), o);
	    } //
	    // Returns the near side of the node's rect along its length. This is its top side
	    // in vertical orientation and its left side in horizontal orientation.
	    //

	  }, {
	    key: "GetLNear",
	    value: function GetLNear(node, o) {
	      return Tools.GetLNearRect(bounds(node), o);
	    } //
	    // Returns the far side of the node's rect along its length. This is its bottom side
	    // in vertical orientation and its right side in horizontal orientation.
	    //

	  }, {
	    key: "GetLFar",
	    value: function GetLFar(node, o) {
	      return Tools.GetLFarRect(bounds(node), o);
	    }
	  }, {
	    key: "GetBNearRect",
	    value: function GetBNearRect(rect, o) {
	      if (o == Orientation.Vertical) return rect.left();else return rect.top();
	    }
	  }, {
	    key: "GetBFarRect",
	    value: function GetBFarRect(rect, o) {
	      if (o == Orientation.Vertical) return rect.right();else return rect.bottom();
	    }
	  }, {
	    key: "GetLNearRect",
	    value: function GetLNearRect(rect, o) {
	      if (o == Orientation.Vertical) return rect.top();else return rect.left();
	    }
	  }, {
	    key: "GetLFarRect",
	    value: function GetLFarRect(rect, o) {
	      if (o == Orientation.Vertical) return rect.bottom();else return rect.right();
	    }
	  }, {
	    key: "GetB",
	    value: function GetB(point, o) {
	      if (o == Orientation.Vertical) return point.x;else return point.y;
	    }
	  }, {
	    key: "GetL",
	    value: function GetL(point, o) {
	      if (o == Orientation.Vertical) return point.y;else return point.x;
	    }
	  }, {
	    key: "OffsetL",
	    value: function OffsetL(node, offset, o) {
	      if (o == Orientation.Vertical) node.y = node.y + offset;else node.x = node.x + offset;

	      for (var l = 0; l < node.inEdges.length; l++) {
	        var link = node.inEdges[l];
	        var p = link.points;
	        if (!p) continue;
	        var li = p.length - 1;

	        if (o == Orientation.Vertical) {
	          var start = p[0].y;
	          var oldEnd = p[li].y;
	          var newEnd = p[li].y + offset;
	          var flip = (start - oldEnd) * (start - newEnd) < 0;

	          if (!flip) {
	            for (var pi = 1; pi < li; pi++) {
	              p[pi].y += offset;
	            }
	          } else {
	            for (var pi = 1; pi < li; pi++) {
	              var dy = start - p[pi].y;
	              p[pi].y += dy;
	            }
	          }

	          p[li].y += offset;
	        } else {
	          var start = p[0].x;
	          var oldEnd = p[li].x;
	          var newEnd = p[li].x + offset;
	          var flip = (start - oldEnd) * (start - newEnd) < 0;

	          if (!flip) {
	            for (var pi = 1; pi < li; pi++) {
	              p[pi].x += offset;
	            }
	          } else {
	            for (var pi = 1; pi < li; pi++) {
	              var dx = start - p[pi].x;
	              p[pi].x += dx;
	            }
	          }

	          p[li].x += offset;
	        }
	      }
	    }
	  }, {
	    key: "OffsetOutLinks",
	    value: function OffsetOutLinks(links, offx, offy, o) {
	      for (var l = 0; l < links.length; l++) {
	        var link = links[l];
	        var p = link.points;
	        if (!p) continue;
	        var li = p.length - 1;

	        if (o == Orientation.Vertical) {
	          var oldStart = p[0].y;
	          var newStart = p[0].y + offy;
	          var end = p[li].y;
	          var flip = (oldStart - end) * (newStart - end) < 0;

	          if (!flip) {
	            for (var pi = 1; pi < li; pi++) {
	              p[pi].y += offy;
	            }
	          } else {
	            for (var pi = 1; pi < li; pi++) {
	              var dy = end - p[pi].y;
	              p[pi].y += dy;
	            }
	          }

	          p[0].x += offx;
	          p[0].y += offy;

	          if (p.length == 2) {
	            var sp = p[0];
	            var ep = p[1];
	            p[1] = newPoint(sp.x, (sp.y + ep.y) / 2);
	            p[2] = newPoint(ep.x, (sp.y + ep.y) / 2);
	            p[3] = ep;
	          } else {
	            p[1].x += offx;
	          }

	          link._fcl_processed = true;
	        } else {
	          var oldStart = p[0].x;
	          var newStart = p[0].x + offx;
	          var end = p[li].x;
	          var flip = (oldStart - end) * (newStart - end) < 0;

	          if (!flip) {
	            for (var pi = 1; pi < li; pi++) {
	              p[pi].x += offx;
	            }
	          } else {
	            for (var pi = 1; pi < li; pi++) {
	              var dx = end - p[pi].x;
	              p[pi].x += dx;
	            }
	          }

	          p[0].x += offx;
	          p[0].y += offy;

	          if (p.length == 2) {
	            var sp = p[0];
	            var ep = p[1];
	            p[1] = newPoint((sp.x + ep.x) / 2, sp.y);
	            p[2] = newPoint((sp.x + ep.x) / 2, ep.y);
	            p[3] = ep;
	          } else {
	            p[1].y += offy;
	          }

	          link._fcl_processed = true;
	        }
	      }
	    }
	  }]);

	  return Tools;
	}();
	function newPoint(x, y) {
	  return new drawing.Point(x, y);
	}
	function bounds(v) {
	  if (v.node) return drawing.Rect.fromCenterAndSize(v.node, v.node);else return drawing.Rect.fromCenterAndSize(v, v);
	}

	/**
	* @class FlowchartLayout can be used to arrange flowcharts representing program source code.
	* @augments Layout
	*/

	var FlowchartLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(FlowchartLayout, _Layout);

	  var _super = _createSuper(FlowchartLayout);

	  /**
	  * Initializes a new instance of the FlowchartLayout class.
	  * @constructor
	  */
	  function FlowchartLayout() {
	    var _this;

	    _classCallCheck(this, FlowchartLayout);

	    _this = _super.call(this);
	    _this.nodeDistance = 20;
	    _this.branchPadding = 12;
	    _this.linkPadding = 4;
	    _this.orientation = Orientation.Vertical;
	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    _this.nodeOrder = new Map();
	    _this.progressCounter = 0;
	    _this.branchings = [];
	    _this.visitedNodes = new Map();
	    _this.postOrder = new Map();
	    _this.topologicalOrder = new Map();
	    _this.searchCounter = 0;
	    _this.flowchartNodes = new Map();
	    _this.mm = 1;
	    return _this;
	  }

	  _createClass(FlowchartLayout, [{
	    key: "routeRepeatingLinks",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "requiresCascadingLinks",
	    get: function get() {
	      return true;
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      this.mm = graph._mf_mm;
	      if (graph.vertices.length == 0) return false;
	      graph.setItemIndices();
	      this.graph = graph;
	      var orientation = this.orientation;
	      this.nodeOrder = new Map();
	      this.branchings = [];
	      this.placedNodes = [];
	      this.furthestL = 0;
	      this.progressCounter = 0;
	      this.flowchartNodes = new Map();
	      var startNodes = this.getStartNodes();
	      var startNode = null;
	      var virtualStart = null;
	      var virtualStartLinks = [];
	      if (startNodes.length == 0) startNode = graph.vertices[0];
	      if (startNodes.length == 1) startNode = startNodes[0];

	      if (startNodes.length > 1) {
	        virtualStart = startNode = new Vertex();
	        startNode.x = startNode.y = 0;
	        startNode.width = startNode.height = 20;

	        for (var n = 0; n < startNodes.length; n++) {
	          var node = startNodes[n];
	          virtualStartLinks.push(new Edge(virtualStart, node));
	        }

	        graph.vertices.push(virtualStart);

	        for (var l = 0; l < virtualStartLinks.length; l++) {
	          var virtualStartLink = virtualStartLinks[l];
	          graph.addEdge(virtualStartLink);
	        }
	      } //this.dumpGraph();


	      var to = graph.topologicalSort();

	      if (!to) {
	        var reversed = graph.makeAcyclic();
	        to = graph.topologicalSort();
	      }

	      if (to) {
	        var orderMap = this.topologicalOrder = this.topologicalSort(startNode, to);

	        for (var n = 0; n < graph.vertices.length; n++) {
	          var node = graph.vertices[n];
	          node.outEdges.sort(function (e1, e2) {
	            return orderMap.get(e1.destination) - orderMap.get(e2.destination);
	          });
	        }
	      }

	      if (reversed) {
	        reversed.forEach(function (e) {
	          e.reverse();
	        });
	      } //this.dumpGraph();


	      this.visitedNodes = new Map();
	      this.postOrder = new Map();
	      this.searchCounter = 0;
	      this.depthFirstSearch(startNode);
	      if (this.postOrder.size < graph.vertices.length) return false;

	      for (var n = 0; n < graph.vertices.length; n++) {
	        var node = graph.vertices[n];
	        node.x = node.y = 0;
	      }

	      for (var l = 0; l < graph.edges.length; l++) {
	        var link = graph.edges[l];
	        link._fcl_processed = false;
	      }

	      if (!to) this.topologicalOrder = this.topologicalSort(startNode);
	      FlowchartBranching.deferredMerge = [];
	      var flowchart = this.composeFlowChart(startNode);
	      var breadth = flowchart.measure(this.branchPadding, this.linkPadding, orientation);
	      flowchart.arrange(breadth / 2, 0, this.nodeDistance, orientation);
	      if (virtualStart != null) collections.Utils.remove(graph.vertices, virtualStart);

	      for (var l = 0; l < virtualStartLinks.length; l++) {
	        var virtualStartLink = virtualStartLinks[l];
	        graph.removeEdge(virtualStartLink);
	      }

	      var defer = FlowchartBranching.deferredMerge;

	      for (var dn = 0; dn < defer.length; dn++) {
	        var node = defer[dn];
	        var inLinks = this.getDownLinks(node.inEdges);
	        var far = farOfOriginNodes(inLinks, orientation);
	        var nodeL = Tools.GetLNear(node, orientation);

	        if (far >= nodeL) {
	          var offset = far - nodeL + this.nodeDistance;
	          Tools.OffsetL(node, offset, orientation);
	        }
	      }

	      this.layoutRect = LayoutUtils.getGraphBounds(graph);

	      for (var l = 0; l < graph.edges.length; l++) {
	        var link = graph.edges[l];

	        if (!processed(link) || badPath(link, this)) {
	          var points = this.findPath(link, orientation);
	          if (!points) points = this.findPath(link, orientation, true);
	          Tools.SetLinkPointsA(link, points);
	        }
	      }

	      var link = longestLink(graph);

	      if (link) {
	        var crossings = countCrossings(graph, link.points, link);
	        var pt = newPoint;

	        if (crossings > 0) {
	          var lp = this.branchPadding;
	          var lr = LayoutUtils.getGraphBounds(graph);
	          var orect = bounds(link.origin);
	          var drect = bounds(link.destination);
	          var ocenter = orect.center();
	          var dcenter = drect.center();

	          if (orientation == Orientation.Vertical) {
	            var ox = ocenter.x;
	            var oy = orect.bottom();
	            var lx1 = orect.left();
	            var lx2 = drect.left();
	            var dx = dcenter.x;
	            var dy = drect.top();
	            oy + this.nodeDistance / 2;
	            dy - this.nodeDistance / 2;
	            var candidates = [link.points];
	            candidates.push([pt(lx1, ocenter.y), pt(lr.left() - lp, ocenter.y), pt(lr.left() - lp, dcenter.y), pt(lx2, dcenter.y)]);
	          } else {
	            var ox = orect.right();
	            var oy = ocenter.y;
	            var ty1 = orect.top();
	            var ty2 = drect.top();
	            var dx = drect.left();
	            var dy = dcenter.y;
	            ox + this.nodeDistance / 2;
	            dx - this.nodeDistance / 2;
	            var candidates = [link.points];
	            candidates.push([pt(ocenter.x, ty1), pt(ocenter.x, lr.top() - lp), pt(dcenter.x, lr.top() - lp), pt(dcenter.x, ty2)]);
	          }

	          var best = null;
	          var bestCount = crossings;

	          for (var c = 0; c < candidates.length; c++) {
	            var points = candidates[c];

	            if (acceptPath(points, link.origin, link.destination, graph.vertices)) {
	              crossings = countCrossings(graph, points, link);

	              if (crossings < bestCount) {
	                bestCount = crossings;
	                best = points;
	              }

	              if (crossings == 0) break;
	            }
	          }

	          if (best) Tools.SetLinkPointsA(link, best);
	        }
	      }

	      for (var n = 0; n < graph.vertices.length; n++) {
	        var node = graph.vertices[n];
	        var topIn = nearIncomingLinks(node, orientation);

	        if (topIn.length > 1 && endPointsCoincide(topIn, orientation)) {
	          pullNearInPointsApart(topIn, orientation);
	        }

	        var bottomOut = farOutgoingLinks(node, orientation);

	        if (bottomOut.length > 1 && startPointsCoincide(bottomOut, orientation)) {
	          pullFarOutPointsApart(bottomOut, orientation);
	        }

	        var sideIn = sideIncomingLinks(node, orientation);

	        if (sideIn.length > 1 && endPointsCoincide(sideIn, 1 - orientation)) {
	          pullSideInPointsApart(sideIn, orientation);
	        }
	      }

	      this.pullLinksApart(graph.edges);
	    }
	  }, {
	    key: "composeFlowChart",
	    value: function composeFlowChart(startNode) {
	      return this.composeBlocks(startNode, null, 0, false, false);
	    }
	  }, {
	    key: "composeBlocks",
	    value: function composeBlocks(node, parentBlock, loopDepth, onlyNotVisited, ignoreMerge) {
	      //console.log("fcl node:" + node.debugId);
	      var graph = this.graph;
	      var children = [];
	      var currentBlock = null;

	      if (parentBlock == null) {
	        currentBlock = new FlowchartSequence(this);
	        children.push(this.composeBlocks(node, currentBlock, 0, false, false));
	      } else {
	        var fcNode = this.getFlowchartNode(node);
	        currentBlock = fcNode;
	        var visited = this.isVisited(node);
	        if (!visited) this.nodeOrder.set(node, this.progressCounter++);
	        var inDownLinks = this.getIncomingDownLinks(node);

	        if (inDownLinks > 1 && this.branchings.length > 0 && !ignoreMerge) {
	          peek(this.branchings).registerMerge(fcNode);
	          return currentBlock;
	        }

	        if (visited && onlyNotVisited) return null;
	        loopDepth += this.getIncomingLoopLinks(node);
	        currentBlock.setLoopDepth(loopDepth);
	        loopDepth -= this.getOutgoingLoopLinks(node);
	        var outDownLinks = this.getOutgoingDownLinks(node);
	        if (outDownLinks == 1) currentBlock = new FlowchartSequence(this, fcNode);

	        if (outDownLinks > 1) {
	          var branching = new FlowchartBranching(this, fcNode);
	          this.branchings.push(branching);
	          currentBlock = branching;
	          loopDepth = 0;
	        }

	        for (var l = 0; l < node.outEdges.length; ++l) {
	          var branchLink = node.outEdges[l];
	          currentBlock.currentLink = branchLink;
	          var child = this.composeBlocks(branchLink.destination, currentBlock, loopDepth, true, false);

	          if (child != null) {
	            if (child.getIncomingLink() == null) child.setIncomingLink(branchLink);
	            children.push(child);
	          }
	        }

	        if (currentBlock.branches && branching.branches.length == 0) {
	          this.branchings.pop();
	          return null;
	        }

	        if (outDownLinks > 1 && this.branchings.length > 0) this.branchings.pop();

	        if (parentBlock instanceof FlowchartBranching && currentBlock instanceof FlowchartBranching && !this.followedByMergeNode(currentBlock)) {
	          var replacement = new FlowchartSequence(this);
	          replacement.add(currentBlock);
	          children.length = 0;
	          children.push(currentBlock);
	          currentBlock = replacement;
	        }
	      }

	      if (currentBlock instanceof FlowchartSequence) {
	        for (var c = 0; c < children.length; ++c) {
	          var child = children[c];
	          var next = child.nextNodes();

	          if (next != null) {
	            for (var n = 0; n < next.length; ++n) {
	              var nextNode = next[n];
	              this.composeBlocks(nextNode, currentBlock, loopDepth, false, true);
	            }
	          }
	        }
	      }

	      if (parentBlock != null) {
	        parentBlock.add(currentBlock);
	      } else {
	        // handle unprocessed nodes
	        var unprocessedNodes = new collections.Queue();

	        for (var n = 0; n < graph.vertices.length; n++) {
	          var nnode = graph.vertices[n];
	          if (!this.flowchartNodes.has(nnode)) unprocessedNodes.enqueue(nnode);
	        }

	        while (unprocessedNodes.getSize() > 0) {
	          var n = unprocessedNodes.dequeue();
	          if (n.inEdges.length == 0 || this.flowchartNodes.has(n)) continue;
	          var parent = n.inEdges[0].origin;
	          if (!this.flowchartNodes.has(parent)) unprocessedNodes.enqueue(n);else this.composeBlocks(n, this.getSequence(this.getFlowchartNode(parent)), 0, true, true);
	        }
	      }

	      return currentBlock;
	    }
	  }, {
	    key: "getSequence",
	    value: function getSequence(block) {
	      if (block == null) return null;
	      if (block instanceof FlowchartSequence) return block;
	      return this.getSequence(block.parentBlock);
	    }
	  }, {
	    key: "followedByMergeNode",
	    value: function followedByMergeNode(block) {
	      var next = block.nextNodes();

	      if (next != null && next.length == 1) {
	        var links = this.getDownLinks(next[0].outEdges);
	        if (links.length != 1) return false;
	        var inDownLinks = this.getIncomingDownLinks(links[0].destination);
	        if (inDownLinks > 1 && this.branchings.length > 0) return true;
	      }

	      return false;
	    }
	  }, {
	    key: "getFlowchartNode",
	    value: function getFlowchartNode(node) {
	      if (this.flowchartNodes.has(node)) return this.flowchartNodes.get(node);
	      var flowchartNode = new FlowchartNode(this, node);
	      this.flowchartNodes.set(node, flowchartNode);
	      return flowchartNode;
	    }
	  }, {
	    key: "getStartNodes",
	    value: function getStartNodes() {
	      var graph = this.graph;
	      var startNodes = [];

	      for (var n = 0; n < graph.vertices.length; n++) {
	        var node = graph.vertices[n];
	        if (this.isStartNode(node)) startNodes.push(node);
	      }

	      return startNodes;
	    }
	  }, {
	    key: "getOutgoingDownLinks",
	    value: function getOutgoingDownLinks(node) {
	      var n = 0;

	      for (var l = 0; l < node.outEdges.length; ++l) {
	        var link = node.outEdges[l];
	        if (this.isDownLink(link)) n++;
	      }

	      return n;
	    }
	  }, {
	    key: "getIncomingDownLinks",
	    value: function getIncomingDownLinks(node) {
	      var n = 0;

	      for (var l = 0; l < node.inEdges.length; ++l) {
	        var link = node.inEdges[l];
	        if (this.isDownLink(link)) n++;
	      }

	      return n;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	  }, {
	    key: "getOutgoingLoopLinks",
	    value: function getOutgoingLoopLinks(node) {
	      var n = 0;

	      for (var l = 0; l < node.outEdges.length; ++l) {
	        var link = node.outEdges[l];
	        if (this.isBackLink(link)) n++;
	      }

	      return n;
	    }
	  }, {
	    key: "getIncomingLoopLinks",
	    value: function getIncomingLoopLinks(node) {
	      var n = 0;

	      for (var l = 0; l < node.inEdges.length; ++l) {
	        var link = node.inEdges[l];
	        if (this.isBackLink(link)) n++;
	      }

	      return n;
	    }
	  }, {
	    key: "isVisited",
	    value: function isVisited(node) {
	      return this.nodeOrder.has(node);
	    }
	  }, {
	    key: "isStartNode",
	    value: function isStartNode(node) {
	      return this.inDegree(node) == 0;
	    }
	  }, {
	    key: "isEndNode",
	    value: function isEndNode(node) {
	      return this.outDegree(node) == 0;
	    }
	  }, {
	    key: "inDegree",
	    value: function inDegree(node) {
	      return node.inEdges.length;
	    }
	  }, {
	    key: "outDegree",
	    value: function outDegree(node) {
	      return node.outEdges.length;
	    }
	  }, {
	    key: "isBackLink",
	    value: function isBackLink(link) {
	      return !this.isDownLink(link);
	    }
	  }, {
	    key: "isDownLink",
	    value: function isDownLink(link) {
	      var o = link.origin;
	      var d = link.destination;
	      return this.postOrder.get(d) < this.postOrder.get(o);
	    }
	  }, {
	    key: "depthFirstSearch",
	    value: function depthFirstSearch(node) {
	      if (this.visitedNodes.has(node)) return;
	      this.visitedNodes.set(node, true);

	      for (var l = 0; l < node.outEdges.length; ++l) {
	        var link = node.outEdges[l];
	        this.depthFirstSearch(link.destination);
	      }

	      this.postOrder.set(node, this.searchCounter++);
	    }
	  }, {
	    key: "topologicalSort",
	    value: function topologicalSort(startNode, graphOrder) {
	      var order = new Map();

	      if (graphOrder) {
	        for (var n = 0; n < graphOrder.length; n++) {
	          var node = this.graph.vertices[graphOrder[n]];
	          order.set(node, n);
	        }

	        return order;
	      }

	      var queue = new collections.Queue();
	      var counter = 0;
	      queue.enqueue(startNode);
	      order.set(startNode, counter++);

	      while (queue.getSize() > 0) {
	        var node = queue.dequeue();
	        var downLinks = this.getDownLinks(node.outEdges);

	        for (var l = 0; l < downLinks.length; ++l) {
	          var link = downLinks[l];
	          var child = link.destination;
	          if (order.has(child)) continue;
	          queue.enqueue(child);
	          order.set(child, counter++);
	        }
	      }

	      return order;
	    }
	  }, {
	    key: "getDownLinks",
	    value: function getDownLinks(links) {
	      var downLinks = [];

	      for (var l = 0; l < links.length; ++l) {
	        var link = links[l];
	        if (this.isDownLink(link)) downLinks.push(link);
	      }

	      return downLinks;
	    }
	  }, {
	    key: "getTopologicalOrder",
	    value: function getTopologicalOrder() {
	      return this.topologicalOrder;
	    }
	  }, {
	    key: "findPath",
	    value: function findPath(link, o, relaxed) {
	      var g = this.graph;
	      var pt = newPoint;
	      var orect = bounds(link.origin);
	      var drect = bounds(link.destination);
	      var candidates = [];
	      var ocenter = orect.center();
	      var dcenter = drect.center();

	      if (o == Orientation.Vertical) {
	        var ox = ocenter.x;
	        var oy = orect.bottom();
	        var lx = orect.left();
	        var rx = orect.right();
	        var dx = dcenter.x;
	        var dy = drect.top();
	        var mx = (ox + dx) / 2;
	        var my = (oy + dy) / 2;
	        var nd = this.nodeDistance;
	        var hd = nd / 2;
	        var o1y = oy + hd;
	        var o2y = dy - hd;
	        var lp = this.linkPadding;
	        var llr = this.layoutRect.right();
	        var llb = this.layoutRect.bottom();

	        if (orect.bottom() < drect.top()) {
	          candidates.push([pt(ox, oy), pt(ox, my), pt(dx, my), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(ox, o1y), pt(dx, o1y), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(ox, o2y), pt(dx, o2y), pt(dx, dy)]);

	          for (var ci = 1; ci <= 5; ci++) {
	            candidates.push([pt(rx, ocenter.y), pt(rx + ci * hd, ocenter.y), pt(rx + ci * hd, dcenter.y), pt(drect.right(), dcenter.y)]);
	            candidates.push([pt(lx, ocenter.y), pt(lx - ci * hd, ocenter.y), pt(lx - ci * hd, dcenter.y), pt(drect.left(), dcenter.y)]);
	          }

	          candidates.push([pt(rx, ocenter.y), pt(llr, ocenter.y), pt(llr, dcenter.y), pt(drect.right(), dcenter.y)]);
	          candidates.push([pt(ox, oy), pt(ox, o1y), pt(lx, o1y), pt(lx, o2y), pt(dx, o2y), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(ox, o1y), pt(mx, o1y), pt(mx, o2y), pt(dx, o2y), pt(dx, dy)]);
	        } else {
	          candidates.push([pt(ox, oy), pt(ox, o1y), pt(mx, o1y), pt(mx, o2y), pt(dx, o2y), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(ox, o1y), pt(orect.left() - lp, o1y), pt(orect.left() - lp, dcenter.y), pt(drect.right(), dcenter.y)]);

	          for (var ci = 1; ci <= 5; ci++) {
	            candidates.push([pt(lx, ocenter.y), pt(lx - ci * hd, ocenter.y), pt(lx - ci * hd, dcenter.y), pt(drect.left(), dcenter.y)]);
	            candidates.push([pt(rx, ocenter.y), pt(rx + ci * hd, ocenter.y), pt(rx + ci * hd, dcenter.y), pt(drect.right(), dcenter.y)]);
	          }

	          candidates.push([pt(rx, ocenter.y), pt(llr, ocenter.y), pt(llr, dcenter.y), pt(drect.right(), dcenter.y)]);
	        }

	        candidates.push([pt(ox, oy), pt(ox, llb), pt(drect.right() + 2 * hd, llb), pt(drect.right() + 2 * hd, dcenter.y), pt(drect.right(), dcenter.y)]);
	        candidates.push([pt(ox, oy), pt(ox, llb), pt(drect.right() + hd, llb), pt(drect.right() + hd, dcenter.y), pt(drect.right(), dcenter.y)]);
	        candidates.push([pt(ox, oy), pt(ox, llb), pt(drect.right() + nd, llb), pt(drect.right() + nd, dcenter.y), pt(drect.right(), dcenter.y)]);
	        candidates.push([pt(ox, oy), pt(ox, llb), pt(drect.left() - hd, llb), pt(drect.left() - hd, dcenter.y), pt(drect.left(), dcenter.y)]);
	        candidates.push([pt(ox, oy), pt(ox, llb), pt(drect.left() - nd, llb), pt(drect.left() - nd, dcenter.y), pt(drect.left(), dcenter.y)]);
	      } else {
	        var ox = orect.right();
	        var oy = ocenter.y;
	        var ty = orect.top();
	        var by = orect.bottom();
	        var dx = drect.left();
	        var dy = dcenter.y;
	        var mx = (ox + dx) / 2;
	        var my = (oy + dy) / 2;
	        var nd = this.nodeDistance;
	        var hd = nd / 2;
	        var o1x = ox + hd;
	        var o2x = dx - hd;
	        var lp = this.linkPadding;

	        if (orect.right() < drect.left()) {
	          candidates.push([pt(ox, oy), pt(mx, oy), pt(mx, dy), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(o1x, oy), pt(o1x, dy), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(o2x, oy), pt(o2x, dy), pt(dx, dy)]);

	          for (var ci = 1; ci <= 5; ci++) {
	            candidates.push([pt(ocenter.x, by), pt(ocenter.x, by + hd), pt(dcenter.x, by + hd), pt(dcenter.x, drect.bottom())]);
	            candidates.push([pt(ocenter.x, ty), pt(ocenter.x, ty - hd), pt(dcenter.x, ty - hd), pt(dcenter.x, drect.top())]);
	          }

	          candidates.push([pt(ox, oy), pt(o1x, oy), pt(o1x, ty), pt(o2x, ty), pt(o2x, dy), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(o1x, oy), pt(o1x, my), pt(o2x, my), pt(o2x, dy), pt(dx, dy)]);
	        } else {
	          candidates.push([pt(ox, oy), pt(o1x, oy), pt(o1x, my), pt(o2x, my), pt(o2x, dy), pt(dx, dy)]);
	          candidates.push([pt(ox, oy), pt(o1x, oy), pt(o1x, orect.top() - lp), pt(dcenter.x, orect.top() - lp), pt(dcenter.x, drect.bottom())]);
	        }
	      }

	      if (relaxed) {
	        var bestEval = Number.MAX_VALUE;
	        var bestPoints;

	        for (var c = 0; c < candidates.length; c++) {
	          var points = candidates[c];
	          var currEval = evalPath(points, link.origin, link.destination, g.vertices);

	          if (currEval < bestEval) {
	            bestEval = currEval;
	            bestPoints = points;
	          }
	        }

	        return bestPoints;
	      } else {
	        for (var c = 0; c < candidates.length; c++) {
	          var points = candidates[c];

	          if (acceptPath(points, link.origin, link.destination, g.vertices)) {
	            return points;
	          }
	        }
	      }

	      return null;
	    }
	  }, {
	    key: "segmentsFromPoints",
	    value: function segmentsFromPoints(points) {
	      var segments = [];

	      for (var i = 0; i < points.length - 1; i++) {
	        var segment = {
	          index: i,
	          points: points,
	          horizontal: function horizontal() {
	            return this.points[this.index].y == this.points[this.index + 1].y;
	          },
	          xint: function xint() {
	            var prev = this.points[this.index].x;
	            var next = this.points[this.index + 1].x;
	            return prev < next ? [prev, next] : [next, prev];
	          },
	          yint: function yint() {
	            var prev = this.points[this.index].y;
	            var next = this.points[this.index + 1].y;
	            return prev < next ? [prev, next] : [next, prev];
	          }
	        };
	        segments.push(segment);
	      }

	      return segments;
	    }
	  }, {
	    key: "pullLinksApart",
	    value: function pullLinksApart(links) {
	      for (var i = 0; i < links.length; i++) {
	        var link = links[i];
	        link._mf_segments = this.segmentsFromPoints(link.points);
	      }

	      this.splitPaths(links, true);
	      this.splitPaths(links, false);
	    }
	  }, {
	    key: "splitPaths",
	    value: function splitPaths(links, horizontal) {
	      var segments = [];

	      for (var i = 0; i < links.length; i++) {
	        var link = links[i];
	        var path = link._mf_segments;

	        for (var j = 0; j < path.length; j++) {
	          var segment = path[j];
	          if (segment.horizontal() == horizontal) segments.push(segment);
	        }
	      }

	      segments.sort(horizontal ? compareY : compareX);
	      var currentPos = -(Number.MAX_VALUE - 1);
	      var bucket = [];
	      var count = segments.length;

	      for (var i = 0; i <= count; ++i) {
	        var segment = i < count ? segments[i] : null;
	        var firstPos = currentPos;
	        if (bucket.length > 0) firstPos = coord(bucket[0], horizontal);

	        if (segment == null || Math.abs(coord(segment, horizontal) - firstPos) > this.mm * 2) {
	          // now the bucket should contain all segments on the same position
	          if (bucket.length > 1) {
	            var splitGroups = getSplitGroups(bucket, horizontal);

	            for (var g = 0; g < splitGroups.length; g++) {
	              var group = splitGroups[g];
	              if (group.length < 2) continue;
	              var sharedPos = coord(group[0], horizontal);
	              group.sort(horizontal ? compareH : compareV);
	              var lp = this.linkPadding / 2;
	              var min = sharedPos - lp * 2;
	              var max = sharedPos + lp * 2;
	              var m = (min + max) / 2;
	              var d = Math.min((max - min) / 2, (group.length - 1) * 3 * lp);
	              var step = d / (group.length - 1);
	              var pos = sharedPos - d / 2 >= min + step ? sharedPos - d / 2 : m - d / 2;

	              for (var si = 0; si < group.length; si++) {
	                var s = group[si];
	                pos - coord(s, horizontal);

	                if (horizontal) {
	                  s.points[s.index].y = pos;
	                  s.points[s.index + 1].y = pos;
	                } else {
	                  s.points[s.index].x = pos;
	                  s.points[s.index + 1].x = pos;
	                }

	                pos += step;
	              }
	            }
	          }

	          bucket.length = 0;
	        }

	        if (segment != null) {
	          currentPos = coord(segment, horizontal);
	          if (segment.index >= 0 && segment.index <= segment.points.length - 1) bucket.push(segment);
	        }
	      }
	    }
	    /**
	    * Gets or sets how much space to leave between adjacent decision branches in the flowchart.
	    * @type {Number}
	       * @summary A numeric value specifying the distance between adjacent branches.
	    */

	  }, {
	    key: "branchPadding",
	    get: function get() {
	      return this._branchPadding;
	    },
	    set: function set(value) {
	      this._branchPadding = value;
	    }
	    /**
	    * Gets or sets how much space to leave between adjacent back links designating nested loops.
	    * @type {Number}
	       * @summary A numeric value specifying the distance between adjacent back links.
	    */

	  }, {
	    key: "linkPadding",
	    get: function get() {
	      return this._linkPadding;
	    },
	    set: function set(value) {
	      this._linkPadding = value;
	    }
	    /**
	    * Gets or sets the distance between consecutive nodes in the flowchart.
	    * @type {Number}
	       * @summary A numeric value specifying the distance between neighbor nodes in the same sequence.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {Orientation}
	       * @summary A member of the Orientation enumeration.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return this._orientation;
	    },
	    set: function set(value) {
	      this._orientation = value;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	       * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	  }, {
	    key: "dumpGraph",
	    value: function dumpGraph() {
	      for (var v = 0; v < this.graph.vertices.length; v++) {
	        var vertex = this.graph.vertices[v];
	        console.log("************************");
	        console.log(vertex.debugId);

	        for (var e = 0; e < vertex.outEdges.length; e++) {
	          var edge = vertex.outEdges[e];
	          console.log("    " + edge.debugId);
	        }
	      }
	    }
	  }]);

	  return FlowchartLayout;
	}(Layout);

	var FlowchartBlock = /*#__PURE__*/function () {
	  function FlowchartBlock(flowchartLayout) {
	    _classCallCheck(this, FlowchartBlock);

	    this.flowchartLayout = flowchartLayout;
	    this.contentBreadth = 0;
	    this.fullBreadth = 0;
	    this.loopDepth = 0;
	    this.maxLoopDepth = 0;
	    this.arranged = false;
	    this.incomingLink = null;
	    this.currentLink = null;
	    this.parentBlock = null;
	  }

	  _createClass(FlowchartBlock, [{
	    key: "add",
	    value: function add(block) {
	      block.parentBlock = this;
	    }
	  }, {
	    key: "measure",
	    value: function measure(branchPadding, linkPadding, o) {}
	  }, {
	    key: "arrange",
	    value: function arrange(b, l, offset, o) {}
	  }, {
	    key: "getOutLinks",
	    value: function getOutLinks() {}
	  }, {
	    key: "getInLinks",
	    value: function getInLinks() {}
	  }, {
	    key: "getBackLinks",
	    value: function getBackLinks(links) {
	      var backLinks = [];

	      for (var l = 0; l < links.length; ++l) {
	        var link = links[l];
	        if (this.flowchartLayout.isBackLink(link)) backLinks.push(link);
	      }

	      return backLinks;
	    }
	  }, {
	    key: "nextNodes",
	    value: function nextNodes() {
	      return null;
	    }
	  }, {
	    key: "disjoint",
	    value: function disjoint(block) {
	      return true;
	    }
	  }, {
	    key: "getContentBreadth",
	    value: function getContentBreadth() {
	      return this.contentBreadth;
	    }
	  }, {
	    key: "getFullBreadth",
	    value: function getFullBreadth() {
	      return this.fullBreadth;
	    }
	  }, {
	    key: "getLoopDepth",
	    value: function getLoopDepth() {
	      return this.loopDepth;
	    }
	  }, {
	    key: "setLoopDepth",
	    value: function setLoopDepth(value) {
	      this.loopDepth = value;
	    }
	  }, {
	    key: "getArranged",
	    value: function getArranged() {
	      return this.arranged;
	    }
	  }, {
	    key: "getIncomingLink",
	    value: function getIncomingLink() {
	      return this.incomingLink;
	    }
	  }, {
	    key: "setIncomingLink",
	    value: function setIncomingLink(value) {
	      this.incomingLink = value;
	    }
	  }]);

	  return FlowchartBlock;
	}();

	function LOriginComparer(orientation) {
	  return function (a, b) {
	    var la = 0;
	    if (orientation == Orientation.Vertical) la = a.origin.y;else la = a.origin.x;
	    var lb = 0;
	    if (orientation == Orientation.Vertical) lb = b.origin.y;else lb = b.origin.x;
	    if (la < lb) return -1;
	    if (la > lb) return 1;
	    return 0;
	  };
	}

	function BOriginComparer(orientation) {
	  return function Compare(a, b) {
	    var la = 0;
	    if (orientation == Orientation.Vertical) la = a.origin.x;else la = a.origin.y;
	    var lb = 0;
	    if (orientation == Orientation.Vertical) lb = b.origin.x;else lb = b.origin.y;
	    if (la < lb) return -1;
	    if (la > lb) return 1;
	    return 0;
	  };
	}

	function CompareTopologicalOrder(flowchartLayout) {
	  return function (n1, n2) {
	    var to = flowchartLayout.getTopologicalOrder();

	    if (to.has(n1.getNode()) && to.has(n2.getNode())) {
	      var o1 = to.get(n1.getNode());
	      var o2 = to.get(n2.getNode());
	      if (o1 < o2) return -1;
	      if (o1 > o2) return 1;
	    }

	    return 0;
	  };
	}

	var FlowchartNode = /*#__PURE__*/function (_FlowchartBlock) {
	  _inherits(FlowchartNode, _FlowchartBlock);

	  var _super2 = _createSuper(FlowchartNode);

	  function FlowchartNode(flowchartLayout, node) {
	    var _this2;

	    _classCallCheck(this, FlowchartNode);

	    _this2 = _super2.call(this, flowchartLayout);
	    _this2.node = node;
	    return _this2;
	  }

	  _createClass(FlowchartNode, [{
	    key: "measure",
	    value: function measure(branchPadding, linkPadding, o) {
	      this.maxLoopDepth = this.loopDepth;
	      if (o == Orientation.Vertical) this.contentBreadth = this.fullBreadth = this.node.width;else this.contentBreadth = this.fullBreadth = this.node.height;
	      return this.contentBreadth;
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(b, l, offset, o) {
	      var node = this.node;
	      this.arranged = true;
	      node._fcl_arranged = true;
	      this.flowchartLayout.placedNodes.push(node);

	      if (o == Orientation.Vertical) {
	        Tools.MoveNode(node, b - node.width / 2, l);
	        var ll = bounds(node).bottom();
	      } else {
	        Tools.MoveNode(node, l, b - node.height / 2);
	        var ll = bounds(node).right();
	      }

	      this.flowchartLayout.furthestL = Math.max(ll, this.flowchartLayout.furthestL);
	      this.furthestL = ll;
	      return ll;
	    }
	  }, {
	    key: "getOutLinks",
	    value: function getOutLinks() {
	      return this.node.outEdges;
	    }
	  }, {
	    key: "getInLinks",
	    value: function getInLinks() {
	      return this.node.inEdges;
	    }
	  }, {
	    key: "getNode",
	    value: function getNode() {
	      return this.node;
	    }
	  }]);

	  return FlowchartNode;
	}(FlowchartBlock);

	var FlowchartSequence = /*#__PURE__*/function (_FlowchartBlock2) {
	  _inherits(FlowchartSequence, _FlowchartBlock2);

	  var _super3 = _createSuper(FlowchartSequence);

	  function FlowchartSequence(flowchartLayout, startNode) {
	    var _this3;

	    _classCallCheck(this, FlowchartSequence);

	    _this3 = _super3.call(this, flowchartLayout);
	    _this3.sequence = [];
	    if (startNode) _this3.sequence.push(startNode);
	    return _this3;
	  }

	  _createClass(FlowchartSequence, [{
	    key: "measure",
	    value: function measure(branchPadding, linkPadding, o) {
	      this.maxLoopDepth = this.getLoopDepth();
	      this.contentBreadth = 0;

	      for (var b = 0; b < this.sequence.length; ++b) {
	        var block = this.sequence[b];
	        block.measure(branchPadding, linkPadding, o);
	        this.contentBreadth = Math.max(this.contentBreadth, block.getContentBreadth());
	        this.maxLoopDepth = Math.max(this.maxLoopDepth, block.maxLoopDepth);
	      }

	      this.fullBreadth = this.contentBreadth + this.maxLoopDepth * linkPadding;
	      return this.fullBreadth;
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(b, l, offset, o) {
	      var prevBlock = null;
	      var offsetNext = 0;
	      var overflow = 0;

	      for (var bc = 0; bc < this.sequence.length; ++bc) {
	        var block = this.sequence[bc];

	        if (block.getArranged()) {
	          prevBlock = block;
	          l = Math.max(l, prevBlock.furthestL + offset);
	          continue;
	        }

	        if (block.getIncomingLink() != null) {
	          var bottomCenter = Tools.GetLFarCenter(block.getIncomingLink().origin, o);
	          b = o == Orientation.Vertical ? bottomCenter.x : bottomCenter.y;
	        }

	        l += offsetNext;
	        l = block.arrange(b, l, offset, o);
	        if (block.arrangeOverflow) overflow = Math.max(block.arrangeOverflow, overflow);
	        offsetNext = offset;

	        if (prevBlock != null && prevBlock.disjoint(block)) {
	          var links = prevBlock.getOutLinks();

	          if (links != null) {
	            var seqLinks = this.flowchartLayout.getDownLinks(links);

	            if (seqLinks.length > 0) {
	              var origin = seqLinks[0].origin;
	              var destination = seqLinks[0].destination;
	              var bb = Math.min(Tools.GetBreadth(origin, o), Tools.GetBreadth(destination, o));
	              var ll = Tools.GetBCenter(origin, o) - bb / 2;

	              for (var i = 0; i < seqLinks.length; ++i) {
	                var link = seqLinks[i];

	                if (o == Orientation.Vertical) {
	                  var lx = ll + (i + 1) * bb / (seqLinks.length + 1);
	                  if (!link._fcl_processed) Tools.SetLinkPoints(link, newPoint(lx, bounds(origin).bottom()), newPoint(lx, bounds(destination).top()));
	                } else {
	                  var ly = ll + (i + 1) * bb / (seqLinks.length + 1);
	                  if (!link._fcl_processed) Tools.SetLinkPoints(link, newPoint(bounds(origin).right(), ly), newPoint(bounds(destination).left(), ly));
	                }
	              }
	            }
	          }
	        }

	        prevBlock = block;
	      }

	      for (var bc = 0; bc < this.sequence.length; ++bc) {
	        var block = this.sequence[bc];

	        if (block instanceof FlowchartNode) {
	          var backLinks = this.getBackLinks(block.getInLinks());
	          backLinks.sort(LOriginComparer(o));

	          for (var i = 0; i < backLinks.length; ++i) {
	            var link = backLinks[i];
	            var orect = bounds(link.origin);
	            var drect = bounds(link.destination);
	            var startL = Tools.GetLCenter(link.origin, o);
	            var endL = Tools.GetLCenter(link.destination, o);
	            var vSegmentB = b - this.getContentBreadth() / 2 + this.getFullBreadth() - (block.getLoopDepth() - 1 - i) * this.flowchartLayout.getLinkPadding();

	            if (o == Orientation.Vertical) {
	              Tools.SetLinkPoints(link, new drawing.Point(orect.right(), startL), new drawing.Point(vSegmentB, startL), new drawing.Point(vSegmentB, endL), new drawing.Point(drect.right(), endL));
	            } else {
	              Tools.SetLinkPoints(link, new drawing.Point(startL, orect.bottom()), new drawing.Point(startL, vSegmentB), new drawing.Point(endL, vSegmentB), new drawing.Point(endL, drect.bottom()));
	            }
	          }
	        }
	      }

	      if (overflow) this.arrangeOverflow = overflow;
	      this.furthestL = l;
	      return l;
	    }
	  }, {
	    key: "getOutLinks",
	    value: function getOutLinks() {
	      return this.sequence[this.sequence.length - 1].getOutLinks();
	    }
	  }, {
	    key: "getInLinks",
	    value: function getInLinks() {
	      return this.sequence[0].getInLinks();
	    }
	  }, {
	    key: "add",
	    value: function add(block) {
	      this.sequence.push(block);

	      _get(_getPrototypeOf(FlowchartSequence.prototype), "add", this).call(this, block);
	    }
	  }]);

	  return FlowchartSequence;
	}(FlowchartBlock);

	var CenteredBranchingDescriptor = function CenteredBranchingDescriptor() {
	  _classCallCheck(this, CenteredBranchingDescriptor);

	  this.middleBlock = null;
	  this.leftBlock = null;
	  this.rightBlock = null;
	};

	var FlowchartBranching = /*#__PURE__*/function (_FlowchartBlock3) {
	  _inherits(FlowchartBranching, _FlowchartBlock3);

	  var _super4 = _createSuper(FlowchartBranching);

	  function FlowchartBranching(flowchartLayout, rootNode) {
	    var _this4;

	    _classCallCheck(this, FlowchartBranching);

	    _this4 = _super4.call(this, flowchartLayout);
	    _this4.rootNode = rootNode;
	    _this4.branches = [];
	    _this4.mergeMap = new Map();
	    _this4.mergeNodes = [];
	    _this4.branchPadding = 0;
	    _this4.centeredBranching = null;
	    return _this4;
	  }

	  _createClass(FlowchartBranching, [{
	    key: "measure",
	    value: function measure(branchPadding, linkPadding, o) {
	      this.branchPadding = branchPadding;
	      this.rootNode.measure(branchPadding, linkPadding, o);

	      for (var m = 0; m < this.mergeNodes.length; ++m) {
	        var mergeNode = this.mergeNodes[m];
	        mergeNode.measure(branchPadding, linkPadding, o);
	      }

	      var centeredBranching = this.centeredBranching = this.centerNonEmptyBranch();

	      if (centeredBranching != null) {
	        this.contentBreadth = centeredBranching.middleBlock.measure(branchPadding, linkPadding, o);
	        this.contentBreadth = Math.max(this.contentBreadth, this.rootNode.getContentBreadth());
	        this.contentBreadth = Math.max(this.contentBreadth, this.mergeNodes[0].getContentBreadth());
	        this.contentBreadth += 2 * branchPadding;
	      } else if (this.twoEmptyBranches()) {
	        this.contentBreadth = 2 * linkPadding + Math.max(this.rootNode.getContentBreadth(), this.mergeNodes[0].getContentBreadth());
	      } else {
	        this.contentBreadth = branchPadding * (this.branches.length - 1);

	        for (var b = 0; b < this.branches.length; ++b) {
	          var block = this.branches[b];
	          this.contentBreadth += block.measure(branchPadding, linkPadding, o);
	        }

	        this.contentBreadth = Math.max(this.contentBreadth, this.rootNode.getContentBreadth());
	      }

	      this.fullBreadth = this.contentBreadth;
	      return this.fullBreadth;
	    }
	  }, {
	    key: "connectNodeBorderCenters",
	    value: function connectNodeBorderCenters(link, o) {
	      var orgEndPoint = Tools.GetLFarCenter(link.origin, o);
	      var destEndPoint = Tools.GetLNearCenter(link.destination, o);
	      Tools.SetLinkPoints(link, orgEndPoint, destEndPoint);
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(b, l, offset, o) {
	      var flowchartLayout = this.flowchartLayout;
	      var rootNode = this.rootNode;
	      if (!rootNode.getArranged()) l = rootNode.arrange(b, l, offset, o) + offset;
	      var maxL = l;
	      var sortedBranches = this.sortBranches(this.branches);
	      var mergeAdjusted = false;
	      var overflow = 0; // arrange each branch

	      if (this.centeredBranching == null) {
	        var currentB = b - this.getContentBreadth() / 2;

	        for (var sb = 0; sb < sortedBranches.length; ++sb) {
	          var branch = sortedBranches[sb];
	          currentB += branch.getContentBreadth() / 2;
	          maxL = Math.max(maxL, branch.arrange(currentB, l, offset, o));
	          if (branch.arrangeOverflow) overflow += branch.arrangeOverflow;
	          currentB += branch.getFullBreadth() - branch.getContentBreadth() / 2 + this.branchPadding;
	          if (branch.arrangeOverflow) currentB += branch.arrangeOverflow;
	        }
	      } else {
	        var branch = this.centeredBranching.middleBlock;
	        maxL = branch.arrange(b, l, offset, o);
	        if (branch.arrangeOverflow) overflow += branch.arrangeOverflow;
	      } // arrange merge nodes


	      if (this.mergeNodes.length == 1) {
	        var mergeNode = this.mergeNodes[0];
	        if (!mergeNode.arranged) maxL = mergeNode.arrange(b, maxL + offset, offset, o);else maxL = Math.max(maxL, Tools.GetLFar(mergeNode.getNode(), o));
	        mergeNode.arrangedAsMerge = true;
	      } else {
	        this.mergeNodes.sort(CompareTopologicalOrder(flowchartLayout));
	        var prevMergeNode = null;
	        var defer = FlowchartBranching.deferredMerge; //for (var m = this.mergeNodes.length - 1; m >= 0; m--)

	        /*var allMergeArranged = true;
	        for (var m = 0; m < this.mergeNodes.length; ++m)
	        {
	        	var mergeNode = this.mergeNodes[m];
	        	if (!mergeNode.arranged)
	        	{
	        		allMergeArranged = false;
	        		break;
	        	}
	        }
	        if (!allMergeArranged || this.mergeNodes.length == 1)*/

	        for (var m = 0; m < this.mergeNodes.length; ++m) {
	          var mergeNode = this.mergeNodes[m];
	          var originsArranged = originNodesArranged(mergeNode.getInLinks());
	          if (!originsArranged) continue;

	          if (mergeNode.getNode().outDegree() == 0 && !originsArranged && !defer.includes(mergeNode)) {
	            defer.push(mergeNode.getNode());
	          }

	          var inLinks = flowchartLayout.getDownLinks(mergeNode.getInLinks());
	          var center = centerOfOriginNodes(inLinks, o);
	          var far = farOfOriginNodes(inLinks, o);
	          var fixedInFlow = mergeNode.arranged && mergeNode.getNode()._fcl_arranged && mergeNode.getNode().outDegree() > 0;

	          if (fixedInFlow) {
	            var mlinks = mergeNode.getNode().edges;

	            for (var mli = 0; mli < mlinks.length; mli++) {
	              mlinks[mli]._fcl_multiMerge = true;
	            }

	            continue;
	          }

	          var wasArranged = mergeNode.arranged;

	          if (wasArranged) {
	            var oldX = mergeNode.getNode().x;
	            var oldY = mergeNode.getNode().y;
	          }

	          var currentL = far + offset;
	          var checkIntersections = currentL < this.flowchartLayout.furthestL;
	          var nextL = mergeNode.arrange(center, currentL, offset, o);
	          maxL = Math.max(maxL, nextL);
	          var mergeRect = bounds(mergeNode);

	          if (prevMergeNode) {
	            if (bounds(prevMergeNode).intersectsWith(mergeRect)) maxL = mergeNode.arrange(center, Tools.GetLFar(prevMergeNode.getNode(), o) + offset, offset, o);
	          } else if (checkIntersections) {
	            var placed = this.flowchartLayout.placedNodes;

	            for (var p = 0; p < placed.length; p++) {
	              var testNode = placed[p];

	              if (mergeNode.node != testNode && bounds(testNode).intersectsWith(mergeRect)) {
	                //maxL = mergeNode.arrange(center, Tools.GetLFar(testNode, o) + offset, offset, o);
	                maxL = mergeNode.arrange(Tools.GetBFar(testNode, o) + offset + mergeRect.width / 2, currentL, offset, o);
	                mergeAdjusted = true;
	                break;
	              }
	            }
	          }

	          mergeNode.arrangedAsMerge = true;

	          if (wasArranged) {
	            var dx = mergeNode.getNode().x - oldX;
	            var dy = mergeNode.getNode().y - oldY;
	            Tools.OffsetOutLinks(mergeNode.getNode().outEdges, dx, dy, o);
	          }

	          var mlinks = mergeNode.getNode().edges;

	          for (var mli = 0; mli < mlinks.length; mli++) {
	            mlinks[mli]._fcl_multiMerge = true;
	          }

	          prevMergeNode = mergeNode;
	          prevMergeNode._fcl_center = center;
	        }
	      } // arrange branch incoming links


	      var centeredBranching = this.centeredBranching;

	      if (centeredBranching != null) {
	        if (centeredBranching.rightBlock != null) {
	          var rightLink = centeredBranching.rightBlock.getIncomingLink();
	          var rightOrg = rightLink.origin;
	          var rightDest = rightLink.destination;
	          var orgEndPoint = Tools.GetBFarCenter(rightOrg, o);
	          var destEndPoint = Tools.GetBFarCenter(rightDest, o);
	          var midSegmentCoord = b + this.contentBreadth / 2;
	          var b1, b2;

	          if (o == Orientation.Vertical) {
	            b1 = new drawing.Point(midSegmentCoord, orgEndPoint.y);
	            b2 = new drawing.Point(midSegmentCoord, destEndPoint.y);
	          } else {
	            b1 = new drawing.Point(orgEndPoint.x, midSegmentCoord);
	            b2 = new drawing.Point(destEndPoint.x, midSegmentCoord);
	          }

	          Tools.SetLinkPoints(rightLink, orgEndPoint, b1, b2, destEndPoint);
	        }

	        if (centeredBranching.leftBlock != null) {
	          var leftLink = centeredBranching.leftBlock.getIncomingLink();
	          var leftOrg = leftLink.origin;
	          var leftDest = leftLink.destination;
	          var orgEndPoint = Tools.GetBNearCenter(leftOrg, o);
	          var destEndPoint = Tools.GetBNearCenter(leftDest, o);
	          var midSegmentCoord = b - this.contentBreadth / 2;
	          var b1, b2;

	          if (o == Orientation.Vertical) {
	            b1 = new drawing.Point(midSegmentCoord, orgEndPoint.y);
	            b2 = new drawing.Point(midSegmentCoord, destEndPoint.y);
	          } else {
	            b1 = new drawing.Point(orgEndPoint.x, midSegmentCoord);
	            b2 = new drawing.Point(destEndPoint.x, midSegmentCoord);
	          }

	          Tools.SetLinkPoints(leftLink, orgEndPoint, b1, b2, destEndPoint);
	        }
	      } else if (sortedBranches.length == 2) {
	        var leftLink = sortedBranches[0].getIncomingLink();
	        var rightLink = sortedBranches[1].getIncomingLink();
	        var leftDest = leftLink.destination;
	        var rightDest = rightLink.destination;
	        var leftTopCenter = Tools.GetLNearCenter(leftDest, o);
	        var rightTopCenter = Tools.GetLNearCenter(rightDest, o);
	        var root = rootNode.getNode();
	        var leftDestMerge = this.mergeNodes.includes(flowchartLayout.getFlowchartNode(leftLink.destination));

	        if (Tools.GetB(leftTopCenter, o) < Tools.GetBNear(root, o)) {
	          var leftStart = Tools.GetBNearCenter(root, o);
	          var leftMiddle = new drawing.Point();
	          if (o == Orientation.Vertical) leftMiddle = new drawing.Point(leftTopCenter.x, leftStart.y);else leftMiddle = new drawing.Point(leftStart.x, leftTopCenter.y);
	          Tools.SetLinkPoints(leftLink, leftStart, leftMiddle, leftTopCenter);
	        } else if (!leftDestMerge) {
	          var leftStart = Tools.GetLFarCenter(root, o);
	          var ll = (Tools.GetL(leftStart, o) + Tools.GetL(leftTopCenter, o)) / 2;

	          if (o == Orientation.Vertical) {
	            Tools.SetLinkPoints(leftLink, leftStart, new drawing.Point(leftStart.x, ll), new drawing.Point(leftTopCenter.x, ll), leftTopCenter);
	          } else {
	            Tools.SetLinkPoints(leftLink, leftStart, new drawing.Point(ll, leftStart.y), new drawing.Point(ll, leftTopCenter.y), leftTopCenter);
	          }
	        } else if (leftDestMerge) {
	          var points = Tools.GetLinkPoints(leftLink);
	          points[0] = Tools.GetBNearCenter(root, o);
	        }

	        var rightDestMerge = this.mergeNodes.includes(flowchartLayout.getFlowchartNode(rightLink.destination));

	        if (Tools.GetB(rightTopCenter, o) > Tools.GetBFar(root, o)) {
	          var rightStart = Tools.GetBFarCenter(root, o);
	          var rightMiddle = new drawing.Point();
	          if (o == Orientation.Vertical) rightMiddle = new drawing.Point(rightTopCenter.x, rightStart.y);else rightMiddle = new drawing.Point(rightStart.x, rightTopCenter.y);
	          Tools.SetLinkPoints(rightLink, rightStart, rightMiddle, rightTopCenter);
	        } else if (!rightDestMerge) {
	          var rightStart = Tools.GetLFarCenter(root, o);
	          var ll = (Tools.GetL(rightStart, o) + Tools.GetL(rightTopCenter, o)) / 2;

	          if (o == Orientation.Vertical) {
	            Tools.SetLinkPoints(rightLink, rightStart, new drawing.Point(rightStart.x, ll), new drawing.Point(rightTopCenter.x, ll), rightTopCenter);
	          } else {
	            Tools.SetLinkPoints(rightLink, rightStart, new drawing.Point(ll, rightStart.y), new drawing.Point(ll, rightTopCenter.y), rightTopCenter);
	          }
	        } else if (rightDestMerge) {
	          var points = Tools.GetLinkPoints(rightLink);
	          points[0] = Tools.GetBFarCenter(root, o);
	        }
	      } else {
	        var midIndex = intDiv$1(sortedBranches.length, 2);
	        var midLink = sortedBranches[midIndex].getIncomingLink();
	        var midStraight = sortedBranches.length % 2 == 0 || bounds(midLink.origin).center().x == bounds(midLink.destination).center().x;

	        for (var i = 0; i < sortedBranches.length; ++i) {
	          var link = sortedBranches[i].getIncomingLink();
	          var origin = link.origin;
	          var destination = link.destination;
	          var startB = (i + 1) * Tools.GetBreadth(origin, o) / (sortedBranches.length + 1) + Tools.GetBNear(origin, o);
	          var f = i < intDiv$1(sortedBranches.length, 2) ? i + 1 : sortedBranches.length - i;
	          var hrzSegmentL = Tools.GetLFar(origin, o) + f * offset / (midIndex + (midStraight ? 1 : 2));
	          var endPoint = Tools.GetLNearCenter(destination, o);

	          if (o == Orientation.Vertical) {
	            Tools.SetLinkPoints(link, new drawing.Point(startB, bounds(origin).bottom()), new drawing.Point(startB, hrzSegmentL), new drawing.Point(endPoint.x, hrzSegmentL), endPoint);
	          } else {
	            Tools.SetLinkPoints(link, new drawing.Point(bounds(origin).right(), startB), new drawing.Point(hrzSegmentL, startB), new drawing.Point(hrzSegmentL, endPoint.y), endPoint);
	          }
	        }
	      }

	      if (centeredBranching != null) {
	        this.connectNodeBorderCenters(centeredBranching.middleBlock.getIncomingLink(), o);
	        var inLinks = flowchartLayout.getDownLinks(this.mergeNodes[0].getInLinks());

	        for (var l1 = 0; l1 < inLinks.length; ++l1) {
	          var link = inLinks[l1];
	          if (link.origin != rootNode.getNode()) this.connectNodeBorderCenters(link, o);
	        }
	      } else for (var m = 0; m < this.mergeNodes.length; ++m) {
	        var mergeNode = this.mergeNodes[m];
	        var inLinks = flowchartLayout.getDownLinks(mergeNode.getInLinks());
	        inLinks.sort(BOriginComparer(o));

	        if (inLinks.length == 2) {
	          var leftLink = inLinks[0];
	          var rightLink = inLinks[1];

	          if (this.twoEmptyBranches()) {
	            var left = this.getBNearest(rootNode, this.mergeNodes[0], o) - flowchartLayout.getLinkPadding();
	            var right = this.getBFurthest(rootNode, this.mergeNodes[0], o) + flowchartLayout.getLinkPadding();
	            var rootLeft = Tools.GetBNearCenter(rootNode.getNode(), o);
	            var rootRight = Tools.GetBFarCenter(rootNode.getNode(), o);
	            var mergeLeft = Tools.GetBNearCenter(this.mergeNodes[0].getNode(), o);
	            var mergeRight = Tools.GetBFarCenter(this.mergeNodes[0].getNode(), o);

	            if (o == Orientation.Vertical) {
	              Tools.SetLinkPoints(leftLink, rootLeft, new drawing.Point(left, rootLeft.y), new drawing.Point(left, mergeLeft.y), mergeLeft);
	              Tools.SetLinkPoints(rightLink, rootRight, new drawing.Point(right, rootRight.y), new drawing.Point(right, mergeRight.y), mergeRight);
	            } else {
	              Tools.SetLinkPoints(leftLink, rootLeft, new drawing.Point(rootLeft.x, left), new drawing.Point(mergeLeft.x, left), mergeLeft);
	              Tools.SetLinkPoints(rightLink, rootRight, new drawing.Point(rootRight.x, right), new drawing.Point(mergeRight.x, right), mergeRight);
	            }
	          } else {
	            var leftOrigin = leftLink.origin;
	            var rightOrigin = rightLink.origin;
	            var leftLfarCenter = Tools.GetLFarCenter(leftOrigin, o);
	            var rightLfarCenter = Tools.GetLFarCenter(rightOrigin, o);
	            var root = rootNode.getNode();

	            if (Tools.GetB(leftLfarCenter, o) < Tools.GetBNear(mergeNode.getNode(), o)) {
	              var leftEnd = Tools.GetBNearCenter(mergeNode.getNode(), o);
	              var leftMiddle = new drawing.Point();
	              if (o == Orientation.Vertical) leftMiddle = new drawing.Point(leftLfarCenter.x, leftEnd.y);else leftMiddle = new drawing.Point(leftEnd.x, leftLfarCenter.y);
	              Tools.SetLinkPoints(leftLink, leftLfarCenter, leftMiddle, leftEnd);
	            } else if (leftLink.origin == root) {
	              var leftEnd = Tools.GetBNearCenter(mergeNode.getNode(), o);
	              var linkPoints = Tools.GetLinkPoints(leftLink);
	              var nextToLast = linkPoints[linkPoints.length - 2];
	              if (o == Orientation.Vertical) nextToLast.y = leftEnd.y;else nextToLast.x = leftEnd.x;
	              linkPoints[linkPoints.length - 2] = nextToLast;
	              linkPoints[linkPoints.length - 1] = leftEnd;
	            } else if (leftLink.origin != root) {
	              var leftEnd = Tools.GetLNearCenter(mergeNode.getNode(), o);
	              var h = 0;
	              if (o == Orientation.Vertical) h = (leftEnd.y + leftLfarCenter.y) / 2;else h = (leftEnd.x + leftLfarCenter.x) / 2;

	              if (o == Orientation.Vertical) {
	                Tools.SetLinkPoints(leftLink, leftLfarCenter, new drawing.Point(leftLfarCenter.x, h), new drawing.Point(leftEnd.x, h), leftEnd);
	              } else {
	                Tools.SetLinkPoints(leftLink, leftLfarCenter, new drawing.Point(h, leftLfarCenter.y), new drawing.Point(h, leftEnd.y), leftEnd);
	              }
	            }

	            if (Tools.GetB(rightLfarCenter, o) > Tools.GetBFar(mergeNode.getNode(), o)) {
	              var rightEnd = Tools.GetBFarCenter(mergeNode.getNode(), o);
	              var rightMiddle = new drawing.Point();
	              if (o == Orientation.Vertical) rightMiddle = new drawing.Point(rightLfarCenter.x, rightEnd.y);else rightMiddle = new drawing.Point(rightEnd.x, rightLfarCenter.y);
	              Tools.SetLinkPoints(rightLink, rightLfarCenter, rightMiddle, rightEnd);
	            } else if (rightLink.origin == root) {
	              var linkPoints = Tools.GetLinkPoints(rightLink);
	              var nextToLast = linkPoints[linkPoints.length - 2];
	              var rightEnd = Tools.GetB(nextToLast, o) < Tools.GetBNear(mergeNode.getNode(), o) ? Tools.GetBNearCenter(mergeNode.getNode(), o) : Tools.GetBFarCenter(mergeNode.getNode(), o);
	              if (o == Orientation.Vertical) nextToLast.y = rightEnd.y;else nextToLast.x = rightEnd.x;
	              linkPoints[linkPoints.length - 2] = nextToLast;
	              linkPoints[linkPoints.length - 1] = rightEnd;
	            } else if (rightLink.origin != root) {
	              var rightEnd = Tools.GetLNearCenter(mergeNode.getNode(), o);
	              var h = 0;
	              if (o == Orientation.Vertical) h = (rightEnd.y + rightLfarCenter.y) / 2;else h = (rightEnd.x + rightLfarCenter.x) / 2;

	              if (o == Orientation.Vertical) {
	                Tools.SetLinkPoints(rightLink, rightLfarCenter, new drawing.Point(rightLfarCenter.x, h), new drawing.Point(rightEnd.x, h), rightEnd);
	              } else {
	                Tools.SetLinkPoints(rightLink, rightLfarCenter, new drawing.Point(h, rightLfarCenter.y), new drawing.Point(h, rightEnd.y), rightEnd);
	              }
	            }
	          }
	        } else {
	          for (var i = 0; i < inLinks.length; ++i) {
	            var link = inLinks[i];
	            var origin = link.origin;
	            var destination = link.destination;
	            var endB = (i + 1) * Tools.GetBreadth(destination, o) / (inLinks.length + 1) + Tools.GetBNear(destination, o);
	            var f = i < intDiv$1(inLinks.length, 2) ? i + 1 : inLinks.length - i;
	            var hrzSegmentL = Tools.GetLNear(destination, o) - f * offset / (inLinks.length / 2 + 1);
	            var startPoint = Tools.GetLFarCenter(origin, o);

	            if (o == Orientation.Vertical) {
	              Tools.SetLinkPoints(link, startPoint, new drawing.Point(startPoint.x, hrzSegmentL), new drawing.Point(endB, hrzSegmentL), new drawing.Point(endB, bounds(destination).top()));
	            } else {
	              Tools.SetLinkPoints(link, startPoint, new drawing.Point(hrzSegmentL, startPoint.y), new drawing.Point(hrzSegmentL, endB), new drawing.Point(bounds(destination).left(), endB));
	            }
	          }
	        }
	      }

	      var backLinks = this.getBackLinks(rootNode.getInLinks());
	      backLinks.sort(LOriginComparer(o));

	      for (var i = 0; i < backLinks.length; ++i) {
	        var link = backLinks[i];
	        var orect = bounds(link.origin);
	        var drect = bounds(link.destination);
	        var startB = Tools.GetBCenter(link.origin, o);
	        Tools.GetLCenter(link.origin, o);
	        var endL = Tools.GetLCenter(link.destination, o);
	        var vSegmentB = b - this.getContentBreadth() / 2 + this.getFullBreadth() + (rootNode.getLoopDepth() - 1 + i) * flowchartLayout.getLinkPadding();

	        if (o == Orientation.Vertical) {
	          Tools.SetLinkPoints(link, new drawing.Point(startB, orect.bottom()), new drawing.Point(startB, orect.bottom() + offset / 2), new drawing.Point(vSegmentB, orect.bottom() + offset / 2), new drawing.Point(vSegmentB, endL), new drawing.Point(drect.right(), endL));
	        } else {
	          Tools.SetLinkPoints(link, new drawing.Point(orect.right(), startB), new drawing.Point(orect.right() + offset / 2, startB), new drawing.Point(orect.right() + offset / 2, vSegmentB), new drawing.Point(endL, vSegmentB), new drawing.Point(endL, drect.bottom()));
	        }
	      }

	      if (mergeAdjusted) {
	        var maxB;

	        for (var mi = 0; mi < this.mergeNodes.length; mi++) {
	          var fcn = this.mergeNodes[mi];
	          var bf = Tools.GetBFar(fcn, o);
	          if (mi == 0) maxB = bf;else maxB = Math.max(maxB, bf);
	        }

	        var expB = b + this.contentBreadth / 2;
	        if (expB < maxB) overflow = Math.max(overflow, maxB - expB);
	      }

	      if (overflow) this.arrangeOverflow = overflow;
	      this.furthestL = maxL;
	      return maxL;
	    }
	  }, {
	    key: "sortBranches",
	    value: function sortBranches(branches) {
	      var sortBuckets = new Map();

	      for (var b = 0; b < branches.length; ++b) {
	        var branch = branches[b];
	        if (!this.mergeMap.has(branch.getIncomingLink())) continue;
	        var merge = this.mergeMap.get(branch.getIncomingLink());
	        if (!sortBuckets.has(merge)) sortBuckets.set(merge, []);
	        sortBuckets.get(merge).push(branch);
	      }

	      var result = [];
	      sortBuckets.forEach(function (value) {
	        result = result.concat(value);
	      });

	      for (var b = 0; b < branches.length; ++b) {
	        var branch = branches[b];
	        if (!this.mergeMap.has(branch.getIncomingLink())) result.push(branch);
	      }

	      return result;
	    }
	  }, {
	    key: "getOutLinks",
	    value: function getOutLinks() {
	      if (this.mergeNodes.length > 0) return this.mergeNodes[0].getOutLinks();
	      return null;
	    }
	  }, {
	    key: "getInLinks",
	    value: function getInLinks() {
	      return this.rootNode.getInLinks();
	    }
	  }, {
	    key: "add",
	    value: function add(block) {
	      this.branches.push(block);

	      _get(_getPrototypeOf(FlowchartBranching.prototype), "add", this).call(this, block);
	    }
	  }, {
	    key: "nextNodes",
	    value: function nextNodes() {
	      var nodes = [];

	      for (var m = 0; m < this.mergeNodes.length; ++m) {
	        var node = this.mergeNodes[m];
	        nodes.push(node.getNode());
	      }

	      return nodes;
	    }
	  }, {
	    key: "disjoint",
	    value: function disjoint(block) {
	      var branching = block instanceof FlowchartBranching ? block : null;
	      if (branching != null && this.mergeNodes.includes(branching.rootNode)) return false;
	      return true;
	    }
	  }, {
	    key: "registerMerge",
	    value: function registerMerge(mergeNode) {
	      //console.log("merge node:" + mergeNode.node.debugId);
	      //console.log("merge link:" + this.currentLink.debugId);
	      if (!this.mergeNodes.includes(mergeNode)) this.mergeNodes.push(mergeNode); //this.mergeMap[this.currentLink] = mergeNode;

	      this.mergeMap.set(this.currentLink, mergeNode);
	      if (mergeNode.parentBlock == null) mergeNode.parentBlock = this;
	      if (this.currentLink.destination == mergeNode.getNode()) this.branches.push(new EmptyBranch(this.flowchartLayout, this.currentLink));
	    }
	  }, {
	    key: "twoEmptyBranches",
	    value: function twoEmptyBranches() {
	      return this.branches.length == 2 && this.branches[0] instanceof EmptyBranch && this.branches[1] instanceof EmptyBranch && this.mergeNodes.length == 1;
	    }
	  }, {
	    key: "centerNonEmptyBranch",
	    value: function centerNonEmptyBranch() {
	      if (this.mergeNodes.length != 1) return null;
	      var emptyBranches = 0;
	      var occupiedBranches = 0;

	      for (var b = 0; b < this.branches.length; ++b) {
	        var branch = this.branches[b];
	        if (branch instanceof EmptyBranch) emptyBranches++;else occupiedBranches++;
	      }

	      if (occupiedBranches != 1 || emptyBranches > 2 || emptyBranches < 1) return null;
	      var desc = new CenteredBranchingDescriptor();

	      for (var b = 0; b < this.branches.length; ++b) {
	        var branch = this.branches[b];

	        if (branch instanceof EmptyBranch) {
	          if (desc.rightBlock == null) desc.rightBlock = branch;else desc.leftBlock = branch;
	        } else {
	          desc.middleBlock = branch;
	        }
	      }

	      return desc;
	    }
	  }, {
	    key: "getBNearest",
	    value: function getBNearest(node1, node2, o) {
	      if (o == Orientation.Vertical) {
	        return Math.min(bounds(node1.getNode()).left(), bounds(node2.getNode()).left());
	      } else {
	        return Math.min(bounds(node1.getNode()).top(), bounds(node2.getNode()).top());
	      }
	    }
	  }, {
	    key: "getBFurthest",
	    value: function getBFurthest(node1, node2, o) {
	      if (o == Orientation.Vertical) {
	        return Math.max(bounds(node1.getNode()).right(), bounds(node2.getNode()).right());
	      } else {
	        return Math.max(bounds(node1.getNode()).bottom(), bounds(node2.getNode()).bottom());
	      }
	    }
	  }, {
	    key: "getMergeNodes",
	    value: function getMergeNodes() {
	      return this.mergeNodes;
	    }
	  }]);

	  return FlowchartBranching;
	}(FlowchartBlock);

	FlowchartBranching.deferredMerge = [];

	var EmptyBranch = /*#__PURE__*/function (_FlowchartBlock4) {
	  _inherits(EmptyBranch, _FlowchartBlock4);

	  var _super5 = _createSuper(EmptyBranch);

	  function EmptyBranch(layout, link) {
	    var _this5;

	    _classCallCheck(this, EmptyBranch);

	    _this5 = _super5.call(this, layout);

	    _this5.setIncomingLink(link);

	    return _this5;
	  }

	  _createClass(EmptyBranch, [{
	    key: "measure",
	    value: function measure(branchPadding, linkPadding, o) {
	      return 0;
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(b, l, offset, o) {
	      var oc = Tools.GetBNearCenter(this.getIncomingLink().origin, o);
	      var dc = Tools.GetBNearCenter(this.getIncomingLink().destination, o);

	      if (o == Orientation.Vertical) {
	        Tools.SetLinkPoints(this.getIncomingLink(), oc, newPoint(b, oc.y), newPoint(b, dc.y), dc);
	      } else {
	        Tools.SetLinkPoints(this.getIncomingLink(), oc, newPoint(oc.x, b), newPoint(dc.x, b), dc);
	      }

	      this.furthestL = Tools.GetLFar(this.getIncomingLink().origin, o);
	      return this.furthestL;
	    }
	  }, {
	    key: "getOutLinks",
	    value: function getOutLinks() {
	      return null;
	    }
	  }, {
	    key: "getInLinks",
	    value: function getInLinks() {
	      return null;
	    }
	  }]);

	  return EmptyBranch;
	}(FlowchartBlock);

	function peek(stack) {
	  return stack[stack.length - 1];
	}

	function intDiv$1(numerator, denominator) {
	  return (numerator - numerator % denominator) / denominator;
	}

	function acceptPath(points, o, d, nodes) {
	  var br = bounds(o);
	  var dr = bounds(d);

	  for (var p = 1; p < points.length - 1; p++) {
	    var point = points[p];
	    if (br.containsPoint(point)) return false;
	    if (dr.containsPoint(point)) return false;
	  }

	  for (var n = 0; n < nodes.length; n++) {
	    var node = nodes[n];
	    if (node == o || node == d) continue;
	    var rect = bounds(node);
	    if (drawing.Geometry.polylineIntersectsRect(points, rect)) return false;
	  }

	  return true;
	}

	function evalPath(points, o, d, nodes) {
	  var penalty = 0;
	  var br = bounds(o);
	  var dr = bounds(d);

	  for (var p = 1; p < points.length - 1; p++) {
	    var point = points[p];
	    if (br.containsPoint(point)) penalty += 2;
	    if (dr.containsPoint(point)) penalty += 2;
	  }

	  for (var n = 0; n < nodes.length; n++) {
	    var node = nodes[n];
	    if (node == o || node == d) continue;
	    var rect = bounds(node);
	    if (drawing.Geometry.polylineIntersectsRect(points, rect)) penalty += 1;
	  }

	  return penalty;
	}

	function badPath(link, layout) {
	  var p = link.points;

	  if (p.length == 2 && pathLen(p) > 2 * layout.nodeDistance) {
	    if (!acceptPath(p, link.origin, link.destination, layout.graph.vertices)) return true;
	  }

	  if (link._fcl_multiMerge && pathLen(p) > 3.3 * layout.nodeDistance) {
	    if (!acceptPath(p, link.origin, link.destination, layout.graph.vertices)) return true;
	  }

	  if (link._fcl_multiMerge && p.length == 3) {
	    if (!acceptPath(p, link.origin, link.destination, layout.graph.vertices)) return true;
	  }

	  return false;
	}

	function processed(link) {
	  if (!link._fcl_processed) return false;

	  if (link.points.length == 2) {
	    var ps = link.points[0];
	    var pe = link.points[1];
	    if (ps.x != pe.x && ps.y != pe.y) return false;
	  }

	  return true;
	}

	function pathLen(points) {
	  // asuming H/V segments
	  var l = 0;

	  for (var p = 0; p < points.length - 1; p++) {
	    var p1 = points[p];
	    var p2 = points[p + 1];
	    var dx = Math.abs(p1.x - p2.x);
	    var dy = Math.abs(p1.y - p2.y);
	    l += dx + dy;
	  }

	  return l;
	}

	function longestLink(graph) {
	  var maxLen = 0;
	  var longest = null;

	  for (var l = 0; l < graph.edges.length; l++) {
	    var link = graph.edges[l];
	    var len = pathLen(link.points);

	    if (len > maxLen) {
	      maxLen = len;
	      longest = link;
	    }
	  }

	  return longest;
	}

	function countCrossings(graph, points, skip) {
	  var crossings = 0;

	  for (var l = 0; l < graph.edges.length; l++) {
	    var link = graph.edges[l];
	    if (link == skip) continue;
	    if (drawing.Geometry.polylinesIntersect(points, link.points)) crossings++;
	  }

	  return crossings;
	}

	function nearIncomingLinks(node, o) {
	  var rect = bounds(node);
	  var topIn = [];

	  for (var l = 0; l < node.inEdges.length; l++) {
	    var link = node.inEdges[l];
	    var li = link.points.length - 1;

	    if (o == Orientation.Vertical) {
	      if (link.points[li].y == rect.y) topIn.push(link);
	    } else {
	      if (link.points[li].x == rect.x) topIn.push(link);
	    }
	  }

	  return topIn;
	}

	function farOutgoingLinks(node, o) {
	  var rect = bounds(node);
	  var bottomOut = [];

	  for (var l = 0; l < node.outEdges.length; l++) {
	    var link = node.outEdges[l];
	    var li = 0;

	    if (o == Orientation.Vertical) {
	      if (link.points[li].y == rect.bottom()) bottomOut.push(link);
	    } else {
	      if (link.points[li].x == rect.right()) bottomOut.push(link);
	    }
	  }

	  return bottomOut;
	}

	function sideIncomingLinks(node, o) {
	  var rect = bounds(node);
	  var sideIn = [];

	  for (var l = 0; l < node.inEdges.length; l++) {
	    var link = node.inEdges[l];
	    var li = link.points.length - 1;

	    if (o == Orientation.Vertical) {
	      if (link.points[li].x == rect.right()) sideIn.push(link);
	    } else {
	      if (link.points[li].y == rect.bottom()) sideIn.push(link);
	    }
	  }

	  return sideIn;
	}

	function startPointsCoincide(links, o) {
	  for (var l = 0; l < links.length; l++) {
	    var link = links[l];

	    for (var l2 = l + 1; l2 < links.length; l2++) {
	      var link2 = links[l2];

	      if (o == Orientation.Vertical) {
	        if (link.points[0].x == link2.points[0].x) return true;
	      } else {
	        if (link.points[0].y == link2.points[0].y) return true;
	      }
	    }
	  }

	  return false;
	}

	function endPointsCoincide(links, o) {
	  for (var l = 0; l < links.length; l++) {
	    var link = links[l];
	    var li = link.points.length - 1;

	    for (var l2 = l + 1; l2 < links.length; l2++) {
	      var link2 = links[l2];
	      var l2i = link2.points.length - 1;

	      if (o == Orientation.Vertical) {
	        if (link.points[li].x == link2.points[l2i].x) return true;
	      } else {
	        if (link.points[li].y == link2.points[l2i].y) return true;
	      }
	    }
	  }

	  return false;
	}

	function pullNearInPointsApart(links, o) {
	  var n = links[0].destination;
	  var r = bounds(n);
	  var c = r.center();
	  var vert = o == Orientation.Vertical;
	  var sv = vert ? {
	    x: c.x,
	    y: c.y - 20
	  } : {
	    x: c.x - 20,
	    y: c.y
	  };
	  var ev = {
	    x: c.x,
	    y: c.y
	  };
	  links.sort(function (l1, l2) {
	    var s1 = bounds(l1.origin).center(); //points[0];

	    var e1 = bounds(l1.destination).center(); //l1.points[l1.points.length - 1];

	    var s2 = bounds(l2.origin).center(); //l2.points[0];

	    var e2 = bounds(l2.destination).center(); //l2.points[l2.points.length - 1];

	    var a = drawing.Geometry.calcAngle;
	    var a1 = a(sv, ev, s1, e1);
	    var a2 = a(sv, ev, s2, e2);
	    return vert ? a2 - a1 : a1 - a2;
	  });

	  for (var i = 0; i < links.length; ++i) {
	    var link = links[i];
	    link.origin;
	    var dest = link.destination;
	    var endB = (i + 1) * Tools.GetBreadth(dest, o) / (links.length + 1) + Tools.GetBNear(dest, o);
	    i < intDiv$1(links.length, 2) ? i + 1 : links.length - i;
	    var li = link.points.length - 1;
	    var ni = li - 1;
	    if (vert) link.points[li].x = link.points[ni].x = endB;else link.points[li].y = link.points[ni].y = endB;
	  }
	}

	function pullFarOutPointsApart(links, o) {
	  var n = links[0].origin;
	  var r = bounds(n);
	  var c = r.center();
	  var vert = o == Orientation.Vertical;
	  var sv = {
	    x: c.x,
	    y: c.y
	  };
	  var ev = vert ? {
	    x: c.x,
	    y: c.y + 20
	  } : {
	    x: c.x + 20,
	    y: c.y
	  };
	  links.sort(function (l1, l2) {
	    var s1 = bounds(l1.origin).center(); //points[0];

	    var e1 = bounds(l1.destination).center(); //l1.points[l1.points.length - 1];

	    var s2 = bounds(l2.origin).center(); //l2.points[0];

	    var e2 = bounds(l2.destination).center(); //l2.points[l2.points.length - 1];

	    var a = drawing.Geometry.calcAngle;
	    var a1 = a(sv, ev, s1, e1);
	    var a2 = a(sv, ev, s2, e2);
	    return vert ? a1 - a2 : a2 - a1; //return a2 - a1;
	  });

	  for (var i = 0; i < links.length; ++i) {
	    var link = links[i];
	    var origin = link.origin;
	    link.destination;
	    var endB = (i + 1) * Tools.GetBreadth(origin, o) / (links.length + 1) + Tools.GetBNear(origin, o);
	    i < intDiv$1(links.length, 2) ? i + 1 : links.length - i;
	    var li = 0;
	    var ni = 1;
	    if (vert) link.points[li].x = link.points[ni].x = endB;else link.points[li].y = link.points[ni].y = endB;
	  }
	}

	function pullSideInPointsApart(links, o) {
	  var n = links[0].destination;
	  var r = bounds(n);
	  var c = r.center();
	  var vert = o == Orientation.Vertical;
	  var sv = vert ? {
	    x: c.x - 20,
	    y: c.y
	  } : {
	    x: c.x,
	    y: c.y - 20
	  };
	  var ev = {
	    x: c.x,
	    y: c.y
	  };
	  links.sort(function (l1, l2) {
	    var s1 = bounds(l1.origin).center(); //points[0];

	    var e1 = l1.points[l1.points.length - 1];
	    var s2 = bounds(l2.origin).center(); //l2.points[0];

	    var e2 = l2.points[l2.points.length - 1];
	    var a = drawing.Geometry.calcAngle;
	    var a1 = a(sv, ev, s1, e1);
	    var a2 = a(sv, ev, s2, e2);
	    return vert ? a2 - a1 : a1 - a2;
	  });

	  for (var i = 0; i < links.length; ++i) {
	    var link = links[i];
	    link.origin;
	    var dest = link.destination;
	    var endL = (i + 1) * Tools.GetLength(dest, o) / (links.length + 1) + Tools.GetLNear(dest, o);
	    i < intDiv$1(links.length, 2) ? i + 1 : links.length - i;
	    var li = link.points.length - 1;
	    var ni = li - 1;
	    if (vert) link.points[li].y = link.points[ni].y = endL;else link.points[li].x = link.points[ni].x = endL;
	  }
	}

	function compareX(s1, s2) {
	  var p1 = s1.points[s1.index];
	  var p2 = s2.points[s2.index];
	  if (p1.x < p2.x) return -1;
	  if (p1.x > p2.x) return 1;
	  return 0;
	}

	function compareY(s1, s2) {
	  var p1 = s1.points[s1.index];
	  var p2 = s2.points[s2.index];
	  if (p1.y < p2.y) return -1;
	  if (p1.y > p2.y) return 1;
	  return 0;
	}

	function compareV(s1, s2) {
	  var l1 = s1.points.length - 1;
	  var l2 = s2.points.length - 1;
	  var p1 = s1.index > 0 ? s1.points[s1.index - 1] : s1.points[0];
	  var p2 = s2.index > 0 ? s2.points[s2.index - 1] : s2.points[0];
	  var q1 = s1.points[s1.index];
	  var q2 = s2.points[s2.index];
	  var r1 = s1.index < l1 ? s1.points[s1.index + 1] : s1.points[l1];
	  var r2 = s2.index < l2 ? s2.points[s2.index + 1] : s2.points[l2];
	  var up1 = q1.y > r1.y;
	  var up2 = q2.y > r2.y;
	  var leftIn1 = p1.x > q1.x;
	  var leftIn2 = p2.x > q2.x;

	  if (leftIn1 && leftIn2) {
	    if (up1 && up2) {
	      if (q1.y < q2.y) return 1;
	      if (q1.y > q2.y) return -1;
	    }

	    if (!up1 && !up2) {
	      if (q1.y < q2.y) return -1;
	      if (q1.y > q2.y) return 1;
	    }
	  }

	  if (up1 && up2) {
	    if (q1.y < q2.y) return -1;
	    if (q1.y > q2.y) return 1;
	  }

	  if (!up1 && !up2) {
	    if (q1.y < q2.y) return 1;
	    if (q1.y > q2.y) return -1;
	  }

	  if (up1 && !up2) return -1;
	  if (!up1 && up2) return 1;
	  if (p1.x < p2.x) return -1;
	  if (p1.x > p2.x) return 1;
	  return 0;
	}

	function compareH(s1, s2) {
	  var p1 = s1.points[0];
	  var p2 = s2.points[0];
	  if (p1.y < p2.y) return -1;
	  if (p1.y > p2.y) return 1;
	  return 0;
	}

	function coord(segment, horizontal) {
	  var point = segment.points[segment.index];
	  return horizontal ? point.y : point.x;
	}

	function getSplitGroups(segments, horizontal) {
	  var graph = new Graph();
	  var vertices = [];

	  for (var i = 0; i < segments.length; i++) {
	    var segment = segments[i];
	    var vertex = graph.createVertex(null, segment);
	    vertices.push(vertex);
	  }

	  for (var i = 0; i < segments.length - 1; i++) {
	    for (var j = i + 1; j < segments.length; j++) {
	      var i1 = horizontal ? segments[i].xint() : segments[i].yint();
	      var i2 = horizontal ? segments[j].xint() : segments[j].yint();
	      if (intervalsIntersect(i1, i2)) graph.createEdge(vertices[i], vertices[j]);
	    }
	  }

	  var components = graph.getConnectedComponents();
	  var splitGroups = [];

	  for (var i = 0; i < components.length; i++) {
	    var component = components[i];
	    var group = [];

	    for (var v = 0; v < component.vertices.length; v++) {
	      var vertex = component.vertices[v];
	      group.push(vertex.owner);
	    }

	    splitGroups.push(group);
	  }

	  return splitGroups;
	}

	function intervalsIntersect(
	/*double[]*/
	i1,
	/*double[]*/
	i2) {
	  if (i1[0] >= i2[1]) return false;
	  if (i2[0] >= i1[1]) return false;
	  return true;
	}

	function originNodesArranged(links) {
	  for (var l = 0; l < links.length; ++l) {
	    var link = links[l];
	    if (!link.origin._fcl_arranged) return false;
	  }

	  return true;
	} /// <summary>
	/// Returns the breadth center of the union rect of the origin nodes of the specified links.
	/// </summary>


	function centerOfOriginNodes(links, o) {
	  var rect = drawing.Rect.empty;

	  for (var l = 0; l < links.length; ++l) {
	    var link = links[l];
	    var or = bounds(link.origin);
	    rect = rect.isEmpty() ? or : or.union(rect);
	  }

	  return o == Orientation.Vertical ? rect.x + rect.width / 2 : rect.y + rect.height / 2;
	} /// <summary>
	/// Returns the far side of the union rect of the origin nodes of the specified links.
	/// </summary>
	/// <remarks>
	/// The far side is the rect's bottom in vertical orientation and its right
	/// in horizontal orientation.
	/// </remarks>


	function farOfOriginNodes(links, orientataion) {
	  var rect = drawing.Rect.empty;

	  for (var l = 0; l < links.length; ++l) {
	    var link = links[l];
	    var or = bounds(link.origin);
	    rect = rect.isEmpty() ? or : or.union(rect);
	  }

	  return orientataion == Orientation.Vertical ? rect.bottom() : rect.right();
	}

	/**
	* @class The FractalLayout tree layout algorithm places child nodes symmetrically around their parent node. 
	* Nodes at the lowest level are arranged directly in a circle around their parent. At the upper level, 
	* the already arranged nodes form branches that are arranged in a circle around the new parent node. 
	* The algorithm is recursively repeated till the highest level is reached.
	* @augments Layout
	*/

	var FractalLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(FractalLayout, _Layout);

	  var _super = _createSuper(FractalLayout);

	  /**
	  * Initializes a new instance of the FractalLayout class.
	  * @constructor
	  */
	  function FractalLayout() {
	    var _this;

	    _classCallCheck(this, FractalLayout);

	    _this = _super.call(this);
	    /**
	    * Specifies the node that should be placed at the center of the tree.
	    */

	    _this.root = null;
	    /**
	    * Indicates how multiple independent graphs in the diagram should be positioned relatively to each other.
	    */

	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    return _this;
	  }

	  _createClass(FractalLayout, [{
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "setsLinkPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      var root = this.root && this.root.vertex && graph.vertices.includes(this.root.vertex) ? this.root.vertex : graph.vertices[0];
	      root.isRoot = true;
	      this.branchCircles = new Map();
	      this.measureCircles(root);
	      var rootCircle = this.branchCircles.get(root);
	      this.arrangeCircles(rootCircle, {
	        x: 0,
	        y: 0
	      }, 0);
	    }
	  }, {
	    key: "measureCircles",
	    value: function measureCircles(node) {
	      var w = node.width;
	      var h = node.height;
	      var branchCircle = {};
	      var radius = Math.sqrt(w * w + h * h) / 2;
	      branchCircle.node = node; // branchCircle.node.owner.circle = branchCircle; // for debugging

	      this.branchCircles.set(node, branchCircle);
	      var childCircles = [];
	      var radTotal = 0;
	      node.getNeighbors().forEach(function (child) {
	        if (this.branchCircles.has(child)) return;
	        var childCircle = this.measureCircles(child);
	        childCircles.push(childCircle);
	        radTotal += childCircle.radius;
	      }, this);
	      childCircles.sort(compareRadius); // reserve space for the parent link

	      if (!node.isRoot) radTotal = radTotal * 72 / 71;
	      var pointsInCircle = [{
	        x: -w / 2,
	        y: -h / 2
	      }, {
	        x: w / 2,
	        y: -h / 2
	      }, {
	        x: w / 2,
	        y: h / 2
	      }, {
	        x: -w / 2,
	        y: h / 2
	      }];
	      var currentAngle = 0; // reserve space for the parent link

	      if (!node.isRoot) currentAngle += Math.PI / 72;
	      var totalSweep = 2 * Math.PI;

	      for (var i = 0; i < childCircles.length; ++i) {
	        var childCircle = childCircles[i];
	        var sweepAngle = totalSweep * childCircle.radius / radTotal;

	        if (sweepAngle > Math.PI) {
	          sweepAngle = Math.PI;
	          totalSweep = Math.PI;
	          radTotal -= childCircle.radius;
	        }

	        childCircle.sweepAngle = sweepAngle;
	      }

	      for (var i = 0; i < childCircles.length; ++i) {
	        var childCircle = childCircles[i];
	        var halfSectorAngle = childCircle.sweepAngle / 2;
	        currentAngle += halfSectorAngle;
	        childCircle.angle = currentAngle;
	        currentAngle += halfSectorAngle;
	        var centerDelta = Math.max(radius + childCircle.radius, childCircle.radius / Math.sin(halfSectorAngle));
	        childCircle.centerDelta = centerDelta;
	        var farPointDelta = Math.max(radius + 2 * childCircle.radius, childCircle.radius + childCircle.radius / Math.sin(halfSectorAngle));
	        var farPoint = {
	          x: farPointDelta * Math.cos(childCircle.angle),
	          y: farPointDelta * Math.sin(childCircle.angle)
	        };
	        pointsInCircle.push(farPoint);
	      }

	      if (childCircles.length > 0) {
	        var minCircle = drawing.Circle.fromPoints(pointsInCircle);
	        branchCircle.radius = minCircle.r;
	        branchCircle.centerX = minCircle.x;
	        branchCircle.centerY = minCircle.y;
	      } else {
	        branchCircle.radius = radius;
	        branchCircle.centerX = branchCircle.centerY = 0;
	      }

	      branchCircle.childCircles = childCircles;
	      return branchCircle;
	    }
	  }, {
	    key: "arrangeCircles",
	    value: function arrangeCircles(circle, center, angle) {
	      var parentLinkAngle = angle;
	      if (!circle.node.isRoot) parentLinkAngle += Math.PI - circle.angle; //parentLinkAngle = 3 * Math.PI / 2;

	      var nodePos = {
	        x: center.x - circle.centerX,
	        y: center.y - circle.centerY
	      };
	      circle.childCircles.forEach(function (childCircle) {
	        var childCirclePos = {
	          x: nodePos.x + childCircle.centerDelta * Math.cos(childCircle.angle),
	          y: nodePos.y + childCircle.centerDelta * Math.sin(childCircle.angle)
	        };
	        childCirclePos = drawing.Geometry.rotatePoint(childCirclePos, center, parentLinkAngle);
	        this.arrangeCircles(childCircle, childCirclePos, parentLinkAngle);
	      }, this);
	      nodePos = drawing.Geometry.rotatePoint(nodePos, center, parentLinkAngle);
	      circle.node.x = nodePos.x;
	      circle.node.y = nodePos.y;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	       * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets the node that should be placed at the center of the tree.
	    * @type {DiagramNode}
	       * @summary The node that should be placed at the center of the tree.
	    */

	  }, {
	    key: "root",
	    get: function get() {
	      return this._root;
	    },
	    set: function set(value) {
	      this._root = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	  }]);

	  return FractalLayout;
	}(Layout);

	function compareRadius(e1, e2) {
	  var r1 = e1.radius;
	  var r2 = e2.radius;
	  if (r1 < r2) return 1;
	  if (r1 > r2) return -1;
	  return 0;
	}

	/**
	* @class Implements a layered graph layout algorithm. 
	* This algorithm assigns diagram nodes to distinct horizontal or vertical layers. 
	* While arranging the layers, the layout routine seeks to meet the following criteria: 
	* - connected nodes must be placed close together;
	* - links must flow in one direction if possible;
	* - links must cross as few layers as possible;
	* - links must not cross other links;
	* @augments Layout
	*/

	var LayeredLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(LayeredLayout, _Layout);

	  var _super = _createSuper(LayeredLayout);

	  /**
	  * Initializes a new instance of the LayeredLayout class.
	  * @constructor
	  */
	  function LayeredLayout() {
	    var _this;

	    _classCallCheck(this, LayeredLayout);

	    _this = _super.call(this);
	    /**
	    * The desired distance between adjacent nodes in a layer.
	    */

	    _this.nodeDistance = 20;
	    /**
	    * The desired distance between layer axis lines.
	    */

	    _this.layerDistance = 25;
	    /**
	    * The orientation of the arranged graph.
	    */

	    _this.direction = LayoutDirection.TopToBottom;
	    /**
	    * The number of iterations to perform when untwining the layout.
	    */

	    _this.siftingRounds = 1;
	    /**
	    * Indicates how multiple independent graphs in the diagram should be positioned relatively to each other.
	    */

	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    _this.initialMinimizeCrossingsDown = false;
	    return _this;
	  }

	  _createClass(LayeredLayout, [{
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return false;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      graph.setItemIndices();
	      this.graph = graph;
	      this.reversedEdges = []; // initialize vertices

	      for (var n = 0; n < graph.vertices.length; n++) {
	        var node = graph.vertices[n];
	        node.layer = -1;
	        node.uBaryCenter = 0.0;
	        node.dBaryCenter = 0.0;
	        node.uLinkCount = 0;
	        node.dLinkCount = 0;
	        node.uPriority = 0;
	        node.dPriority = 0;
	        node.gridPosition = 0;
	        node.dummy = false;
	      } // initialize edges


	      for (var l = 0; l < graph.edges.length; l++) {
	        var link = graph.edges[l];
	        link.dummificationLevel = 0;
	      }

	      this.assignLayers(); // set initial grid positions

	      for (var l = 0; l < this.layers.length; l++) {
	        var layer = this.layers[l];
	        layer.sort(compareByIndex);

	        for (var i = 0; i < layer.length; i++) {
	          layer[i].gridPosition = i;
	        }
	      } // add dummy nodes for all links which cross one or more layers


	      this.dummify(); // reduce crossings

	      this.minimizeCrossings(); // further reduce crossings through pair swap

	      this.swapPairs(); // arrange nodes

	      this.layout(); // assign vertex positions within layers

	      this.assignCoordinates(); // reverse dummification

	      this.dedummify(); // reverse cycle removal

	      this.reversedEdges.forEach(function (e) {
	        if (e.points) e.points.reverse();
	      });
	    }
	  }, {
	    key: "assignLayers",
	    value: function assignLayers() {
	      var graph = this.graph;
	      var startNode = null;
	      var endNode = null;
	      if (this.startNode && this.startNode.vertex && graph.vertices.includes(this.startNode.vertex)) startNode = this.startNode.vertex;
	      if (this.endNode && this.endNode.vertex && graph.vertices.includes(this.endNode.vertex)) endNode = this.endNode.vertex;
	      var layering = new Map();
	      var lastLayer = -1;

	      if (startNode != null) {
	        var assignedNodes = [];
	        layering.set(startNode, 0);
	        assignedNodes.push(startNode);
	        lastLayer = 0;

	        while (assignedNodes.length > 0) {
	          var node = assignedNodes.shift();

	          var _iterator = _createForOfIteratorHelper(node.getNeighbors()),
	              _step;

	          try {
	            for (_iterator.s(); !(_step = _iterator.n()).done;) {
	              var current = _step.value;
	              if (layering.has(current)) continue;
	              var maxLayer = 0;

	              var _iterator2 = _createForOfIteratorHelper(current.getNeighbors()),
	                  _step2;

	              try {
	                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	                  var neighbor = _step2.value;
	                  if (layering.has(neighbor)) maxLayer = Math.max(maxLayer, layering.get(neighbor));
	                }
	              } catch (err) {
	                _iterator2.e(err);
	              } finally {
	                _iterator2.f();
	              }

	              if (current != endNode) maxLayer += 1;
	              layering.set(current, maxLayer);
	              assignedNodes.push(current);
	              lastLayer = Math.max(maxLayer, lastLayer);
	            }
	          } catch (err) {
	            _iterator.e(err);
	          } finally {
	            _iterator.f();
	          }
	        }

	        if (endNode != null) layering.set(endNode, ++lastLayer);
	      } else {
	        this.reversedEdges = graph.makeAcyclic(); // place all source nodes on the first layer

	        var sinks = [];
	        var current = [];
	        graph.vertices.forEach(function (node) {
	          if (node.inEdges.length == 0) {
	            sinks.push(node);
	            layering.set(node, 0);
	            current.push(node);
	          }
	        });

	        while (current.length > 0) {
	          var next = current.shift();
	          next.outEdges.forEach(function (link) {
	            var dest = link.destination;
	            if (!layering.has(dest)) layering.set(dest, layering.get(next) + 1);else layering.set(dest, Math.max(layering.get(dest), layering.get(next) + 1));
	            if (!current.includes(dest)) current.push(dest);
	          });
	        }

	        layering.forEach(function (nodeLayer) {
	          lastLayer = Math.max(lastLayer, nodeLayer);
	        }); // sort the nodes by their layer in descending order

	        var sortedNodes = [];
	        sortedNodes.push.apply(sortedNodes, _toConsumableArray(layering.keys()));
	        sortedNodes.sort(function (o1, o2) {
	          var o1layer = layering.get(o1);
	          var o2layer = layering.get(o2);
	          if (o1layer < o2layer) return 1;
	          if (o1layer > o2layer) return -1;
	          return o1.index - o2.index;
	        });

	        for (var n = 0; n < sortedNodes.length; ++n) {
	          var node = sortedNodes[n];
	          var minLayer = Number.MAX_VALUE;
	          if (node.outEdges.length == 0) continue;

	          for (var l = 0; l < node.outEdges.length; ++l) {
	            var link = node.outEdges[l];
	            minLayer = Math.min(minLayer, layering.get(link.destination));
	          }

	          if (minLayer > 1) layering.set(node, minLayer - 1);
	        }
	      }

	      this.layers = [];

	      for (var i = 0; i <= lastLayer; i++) {
	        this.layers.push([]);
	      }

	      var _iterator3 = _createForOfIteratorHelper(layering),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var _step3$value = _slicedToArray(_step3.value, 2),
	              _node = _step3$value[0],
	              layer = _step3$value[1];

	          _node.layer = layer;
	          this.layers[layer].push(_node);
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "setMinDist",
	    value: function setMinDist(m, n, minDist) {
	      var l = m.layer;
	      var i = m.indexInLayer;
	      this.minDistances[l][i] = minDist;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getMinDist",
	    value: function getMinDist(m, n) {
	      var l = m.layer;
	      var i1 = m.indexInLayer;
	      var i2 = n.indexInLayer;
	      var min = Math.min(i1, i2);
	      var max = Math.max(i1, i2);
	      var dist = 0;

	      for (var i = min; i < max; ++i) {
	        dist += this.minDistances[l][i];
	      }

	      return dist;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "computeLeftClasses",
	    value: function computeLeftClasses() {
	      var nodeLeftClassRef = {
	        value: null
	      };
	      var result = this.computeClasses(nodeLeftClassRef, 1);
	      this.nodeLeftClass = nodeLeftClassRef.value;
	      return result;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "computeRightClasses",
	    value: function computeRightClasses() {
	      var nodeRightClassRef = {
	        value: null
	      };
	      var result = this.computeClasses(nodeRightClassRef, -1);
	      this.nodeRightClass = nodeRightClassRef.value;
	      return result;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "computeClasses",
	    value: function computeClasses(nodeClassRef, d) {
	      var nodeClass = nodeClassRef.value = new Map();
	      var currentClass = 0;

	      for (var l = 0; l < this.layers.length; ++l) {
	        currentClass = l;
	        var layer = this.layers[l];

	        for (var n = d == 1 ? 0 : layer.length - 1; 0 <= n && n < layer.length; n += d) {
	          var node = layer[n];

	          if (!nodeClass.has(node)) {
	            nodeClass.set(node, currentClass);

	            if (node.dummy) {
	              this.nodesInLongLink(node).forEach(function (vnode) {
	                nodeClass.set(vnode, currentClass);
	              });
	            }
	          } else {
	            currentClass = nodeClass.get(node);
	          }
	        }
	      }

	      var classes = [];

	      for (var i = 0; i < this.layers.length; i++) {
	        classes.push(null);
	      }

	      nodeClass.forEach(function (classIndex, node) {
	        if (classes[classIndex] === null) classes[classIndex] = [];
	        classes[classIndex].push(node);
	      });
	      return classes;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeLeftToRight",
	    value: function placeLeftToRight(leftClasses) {
	      var leftPos = new Map();

	      for (var c = 0; c < this.layers.length; ++c) {
	        var classNodes = leftClasses[c];
	        if (classNodes == null) continue;

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          if (!leftPos.has(node)) this.placeLeft(node, leftPos, c);
	        } // adjust class


	        var d = Number.POSITIVE_INFINITY;

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          var rightSibling = this.rightSibling(node);
	          if (rightSibling != null && this.nodeLeftClass.get(rightSibling) != c) d = Math.min(d, leftPos.get(rightSibling) - leftPos.get(node) - this.getMinDist(node, rightSibling));
	        }

	        if (d == Number.POSITIVE_INFINITY) {
	          var D = [];

	          for (var n = 0; n < classNodes.length; n++) {
	            var node = classNodes[n];
	            var neighbors = [];
	            neighbors.push.apply(neighbors, _toConsumableArray(this.upNodes.get(node)));
	            neighbors.push.apply(neighbors, _toConsumableArray(this.downNodes.get(node)));

	            for (var e = 0; e < neighbors.length; e++) {
	              var neighbor = neighbors[e];
	              if (this.nodeLeftClass.get(neighbor) < c) D.push({
	                diff: leftPos.get(neighbor) - leftPos.get(node),
	                n: neighbor
	              });
	            }
	          }

	          D.sort(function (a, b) {
	            var s = a.diff - b.diff;
	            if (s == 0) s = compareByIndex(a.n, b.n);
	            return s;
	          });
	          if (D.length == 0) d = 0;else if (D.length % 2 == 1) d = D[intDiv(D.length, 2)].diff;else d = (D[intDiv(D.length, 2) - 1].diff + D[intDiv(D.length, 2)].diff) / 2;
	        }

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          leftPos.set(node, leftPos.get(node) + d);
	        }
	      }

	      return leftPos;
	    }
	  }, {
	    key: "dump",
	    value: function dump(pos) {
	      for (var l = 0; l < this.layers.length; ++l) {
	        var s = "";
	        s += "layer " + l + ": ";
	        var layer = this.layers[l];

	        for (var n = 0; n < layer.length; ++n) {
	          s += pos.get(layer[n]) + " ";
	        }

	        console.log(s);
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeRightToLeft",
	    value: function placeRightToLeft(rightClasses) {
	      var rightPos = new Map();

	      for (var c = 0; c < this.layers.length; ++c) {
	        var classNodes = rightClasses[c];
	        if (classNodes == null) continue;

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          if (!rightPos.has(node)) this.placeRight(node, rightPos, c);
	        } // adjust class


	        var d = Number.NEGATIVE_INFINITY;

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          var leftSibling = this.leftSibling(node);
	          if (leftSibling != null && this.nodeRightClass.get(leftSibling) != c) d = Math.max(d, rightPos.get(leftSibling) - rightPos.get(node) + this.getMinDist(leftSibling, node));
	        }

	        if (d == Number.NEGATIVE_INFINITY) {
	          var D = [];

	          for (var n = 0; n < classNodes.length; n++) {
	            var node = classNodes[n];
	            var neighbors = [];
	            neighbors.push.apply(neighbors, _toConsumableArray(this.upNodes.get(node)));
	            neighbors.push.apply(neighbors, _toConsumableArray(this.downNodes.get(node)));

	            for (var e = 0; e < neighbors.length; e++) {
	              var neighbor = neighbors[e];
	              if (this.nodeRightClass.get(neighbor) < c) D.push({
	                diff: rightPos.get(node) - rightPos.get(neighbor),
	                n: neighbor
	              });
	            }
	          }

	          D.sort(function (a, b) {
	            var s = a.diff - b.diff;
	            if (s == 0) s = compareByIndex(a.n, b.n);
	            return s;
	          });
	          if (D.length == 0) d = 0;else if (D.length % 2 == 1) d = D[intDiv(D.length, 2)].diff;else d = (D[intDiv(D.length, 2) - 1].diff + D[intDiv(D.length, 2)].diff) / 2;
	        }

	        for (var n = 0; n < classNodes.length; n++) {
	          var node = classNodes[n];
	          rightPos.set(node, rightPos.get(node) + d);
	        }
	      }

	      return rightPos;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "assignCoordinates",
	    value: function assignCoordinates() {
	      // sort the layers by their grid position
	      for (var l = 0; l < this.layers.length; ++l) {
	        var layer = this.layers[l];
	        layer.sort(compareByGridPos);
	      }

	      this.minDistances = [];

	      for (var l = 0; l < this.layers.length; ++l) {
	        var layer = this.layers[l];
	        this.minDistances[l] = [];

	        for (var n = 0; n < layer.length; ++n) {
	          var node = layer[n];
	          node.indexInLayer = n;
	          this.minDistances[l][n] = this.nodeDistance;

	          if (n < layer.length - 1) {
	            if (this.direction % 2 == 0) // vertical
	              this.minDistances[l][n] += (node.width + layer[n + 1].width) / 2;else this.minDistances[l][n] += (node.height + layer[n + 1].height) / 2;
	          }
	        }
	      }

	      this.downNodes = new Map();
	      this.upNodes = new Map();
	      this.graph.vertices.forEach(function (node) {
	        this.downNodes.set(node, []);
	        this.upNodes.set(node, []);
	      }, this);
	      this.graph.edges.forEach(function (link) {
	        var origin = link.origin;
	        var dest = link.destination;
	        var down = null,
	            up = null;

	        if (origin.layer > dest.layer) {
	          down = link.origin;
	          up = link.destination;
	        } else {
	          up = link.origin;
	          down = link.destination;
	        }

	        this.downNodes.get(up).push(down);
	        this.upNodes.get(down).push(up);
	      }, this);
	      this.downNodes.forEach(function (list) {
	        list.sort(compareByGridPos);
	      });
	      this.upNodes.forEach(function (list) {
	        list.sort(compareByGridPos);
	      }); // move intersections of inner segments downwards until they reach an outer segment;
	      // inner segment is a link between two dummy nodes, outer segment is a link to an actual node

	      for (var l = 0; l < this.layers.length - 1; ++l) {
	        var layer = this.layers[l];

	        for (var u = 0; u < layer.length - 1; u++) {
	          var currNode = layer[u];
	          if (!currNode.dummy) continue;
	          var currDown = this.downNodes.get(currNode)[0];
	          if (!currDown.dummy) continue;

	          for (var n = u + 1; n < layer.length; ++n) {
	            var node = layer[n];
	            if (!node.dummy) continue;
	            var downNode = this.downNodes.get(node)[0];
	            if (!downNode.dummy) continue;

	            if (currDown.gridPosition > downNode.gridPosition) {
	              var pos = currDown.gridPosition;
	              currDown.gridPosition = downNode.gridPosition;
	              downNode.gridPosition = pos;
	              var i1 = currDown.indexInLayer;
	              var i2 = downNode.indexInLayer;
	              this.layers[l + 1][i1] = downNode;
	              this.layers[l + 1][i2] = currDown;
	              currDown.indexInLayer = i2;
	              downNode.indexInLayer = i1;
	            }
	          }
	        }
	      } // compute left classes


	      var leftClasses = this.computeLeftClasses();
	      var rightClasses = this.computeRightClasses(); // place virtual nodes in such a way that long edges are vertical

	      var leftPos = this.placeLeftToRight(leftClasses);
	      var rightPos = this.placeRightToLeft(rightClasses);
	      var x = new Map();
	      this.graph.vertices.forEach(function (node) {
	        x.set(node, (leftPos.get(node) + rightPos.get(node)) / 2);
	      }); //this.dump(x);
	      // place original nodes, consider the positions of virtual nodes as fixed

	      var order = new Map();
	      var placed = new Map();

	      for (var l = 0; l < this.layers.length; ++l) {
	        var layer = this.layers[l];
	        var sequenceStart = -1;

	        for (var n = 0; n < layer.length; ++n) {
	          var node = layer[n];
	          order.set(node, 0);
	          placed.set(node, false);

	          if (node.dummy) {
	            if (sequenceStart == -1) sequenceStart = n;else if (sequenceStart == n - 1) sequenceStart = n;else {
	              order.set(layer[sequenceStart], 0);
	              var sdx = x.get(node) - x.get(layer[sequenceStart]);
	              if (Math.abs(sdx - this.getMinDist(layer[sequenceStart], node)) < 0.0001) placed.set(layer[sequenceStart], true);else placed.set(layer[sequenceStart], false);
	              sequenceStart = n;
	            }
	          }
	        }
	      } //this.dump(x);


	      var directions = [1, -1];
	      directions.forEach(function (d) {
	        var start = d == 1 ? 0 : this.layers.length - 1;
	        d == 1 ? this.layers.length - 1 : 0;

	        for (var l = start; 0 <= l && l < this.layers.length; l += d) {
	          var layer = this.layers[l];
	          var virtualStartIndex = leftMostVirtualNode(layer);
	          var virtualStart = null;
	          var sequence = null;

	          if (virtualStartIndex != -1) {
	            virtualStart = layer[virtualStartIndex];
	            sequence = [];

	            for (var i = 0; i < virtualStartIndex; i++) {
	              sequence.push(layer[i]);
	            }
	          } else {
	            virtualStart = null;
	            sequence = layer;
	          }

	          if (sequence.length > 0) {
	            this.placeSequence(x, null, virtualStart, d, sequence);

	            for (var i = 0; i < sequence.length - 1; ++i) {
	              this.setMinDist(sequence[i], sequence[i + 1], x.get(sequence[i + 1]) - x.get(sequence[i]));
	            }

	            if (virtualStart != null) this.setMinDist(sequence[sequence.length - 1], virtualStart, x.get(virtualStart) - x.get(sequence[sequence.length - 1]));
	          }

	          while (virtualStart != null) {
	            var virtualEnd = nextVirtualNode(layer, virtualStart);

	            if (virtualEnd == null) {
	              virtualStartIndex = virtualStart.indexInLayer;
	              sequence = [];

	              for (var i = virtualStartIndex + 1; i < layer.length; i++) {
	                sequence.push(layer[i]);
	              }

	              if (sequence.length > 0) {
	                this.placeSequence(x, virtualStart, null, d, sequence);

	                for (var i = 0; i < sequence.length - 1; ++i) {
	                  this.setMinDist(sequence[i], sequence[i + 1], x.get(sequence[i + 1]) - x.get(sequence[i]));
	                }

	                this.setMinDist(virtualStart, sequence[0], x.get(sequence[0]) - x.get(virtualStart));
	              }
	            } else if (order.get(virtualStart) == d) {
	              virtualStartIndex = virtualStart.indexInLayer;
	              var virtualEndIndex = virtualEnd.indexInLayer;
	              sequence = [];

	              for (var i = virtualStartIndex + 1; i < virtualEndIndex; i++) {
	                sequence.push(layer[i]);
	              }

	              if (sequence.length > 0) this.placeSequence(x, virtualStart, virtualEnd, d, sequence);
	              placed.set(virtualStart, true);
	            }

	            virtualStart = virtualEnd;
	          }

	          this.adjustDirections(l, d, order, placed);
	        }
	      }, this); //this.dump(x);

	      var depth = this.margins;

	      for (var i = this.direction < 2 ? 0 : this.layers.length - 1; this.direction < 2 ? i < this.layers.length : i >= 0; i += this.direction < 2 ? 1 : -1) {
	        var layer = this.layers[i]; // calculate layer height

	        var height = Number.MIN_VALUE;

	        for (var n = 0; n < layer.length; ++n) {
	          var node = layer[n];
	          if (this.direction % 2 == 0) // vertical
	            height = Math.max(height, node.height);else height = Math.max(height, node.width);
	        }

	        for (var n = 0; n < layer.length; ++n) {
	          var node = layer[n];
	          node.gridPosition;

	          if (this.direction % 2 == 0) // vertical
	            {
	              node.x = x.get(node);
	              node.y = depth + height / 2;
	            } else {
	            node.x = depth + height / 2;
	            node.y = x.get(node);
	          }
	        }

	        depth += this.layerDistance + height;
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "adjustDirections",
	    value: function adjustDirections(l, d, order, placed) {
	      if (l + d < 0 || l + d >= this.layers.length) return;
	      var prevBridge = null,
	          prevBridgeTarget = null;
	      var layer = this.layers[l + d];

	      for (var n = 0; n < layer.length; ++n) {
	        var nextBridge = layer[n];

	        if (nextBridge.dummy) {
	          var nextBridgeTarget = this.getNeighborOnLayer(nextBridge, l);

	          if (nextBridgeTarget.dummy) {
	            if (prevBridge != null) {
	              var p = placed.get(prevBridgeTarget);
	              var clayer = this.layers[l];
	              var i1 = prevBridgeTarget.indexInLayer;
	              var i2 = nextBridgeTarget.indexInLayer;

	              for (var i = i1 + 1; i < i2; ++i) {
	                if (clayer[i].dummy) p = p && placed.get(clayer[i]);
	              }

	              if (p) {
	                order.set(prevBridge, d);
	                var j1 = prevBridge.indexInLayer;
	                var j2 = nextBridge.indexInLayer;

	                for (var j = j1 + 1; j < j2; ++j) {
	                  if (layer[j].dummy) order.set(layer[j], d);
	                }
	              }
	            }

	            prevBridge = nextBridge;
	            prevBridgeTarget = nextBridgeTarget;
	          }
	        }
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "getNeighborOnLayer",
	    value: function getNeighborOnLayer(node, l) {
	      var neighbor = this.upNodes.get(node)[0];
	      if (neighbor.layer == l) return neighbor;
	      neighbor = this.downNodes.get(node)[0];
	      if (neighbor.layer == l) return neighbor;
	      return null;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeSequence",
	    value: function placeSequence(x, virtualStart, virtualEnd, dir, sequence) {
	      if (sequence.length == 1) this.placeSingle(x, virtualStart, virtualEnd, dir, sequence[0]);

	      if (sequence.length > 1) {
	        var r = sequence.length,
	            t = intDiv(r, 2);
	        this.placeSequence(x, virtualStart, virtualEnd, dir, sequence.slice(0, t));
	        this.placeSequence(x, virtualStart, virtualEnd, dir, sequence.slice(t));
	        this.combineSequences(x, virtualStart, virtualEnd, dir, sequence);
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeSingle",
	    value: function placeSingle(x, virtualStart, virtualEnd, dir, node) {
	      var neighbors = dir == -1 ? this.downNodes.get(node) : this.upNodes.get(node);
	      var n = neighbors.length;

	      if (n != 0) {
	        if (n % 2 == 1) x.set(node, x.get(neighbors[intDiv(n, 2)]));else x.set(node, (x.get(neighbors[intDiv(n, 2) - 1]) + x.get(neighbors[intDiv(n, 2)])) / 2);
	        if (virtualStart != null) x.set(node, Math.max(x.get(node), x.get(virtualStart) + this.getMinDist(virtualStart, node)));
	        if (virtualEnd != null) x.set(node, Math.min(x.get(node), x.get(virtualEnd) - this.getMinDist(node, virtualEnd)));
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "combineSequences",
	    value: function combineSequences(x, virtualStart, virtualEnd, dir, sequence) {
	      var r = sequence.length,
	          t = intDiv(r, 2); // collect left changes

	      var leftHeap = [];

	      for (var i = 0; i < t; ++i) {
	        var c = 0;
	        var neighbors = dir == -1 ? this.downNodes.get(sequence[i]) : this.upNodes.get(sequence[i]);

	        for (var n = 0; n < neighbors.length; ++n) {
	          var neighbor = neighbors[n];

	          if (x.get(neighbor) >= x.get(sequence[i])) {
	            c++;
	          } else {
	            c--;
	            leftHeap.push({
	              k: x.get(neighbor) + this.getMinDist(sequence[i], sequence[t - 1]),
	              v: 2
	            });
	          }
	        }

	        leftHeap.push({
	          k: x.get(sequence[i]) + this.getMinDist(sequence[i], sequence[t - 1]),
	          v: c
	        });
	      }

	      if (virtualStart != null) leftHeap.push({
	        k: x.get(virtualStart) + this.getMinDist(virtualStart, sequence[t - 1]),
	        v: Number.MAX_VALUE
	      });
	      leftHeap.sort(compareByPosDecreasing); // collect right changes

	      var rightHeap = [];

	      for (var i = t; i < r; ++i) {
	        var c = 0;
	        var neighbors = dir == -1 ? this.downNodes.get(sequence[i]) : this.upNodes.get(sequence[i]);

	        for (var n = 0; n < neighbors.length; ++n) {
	          var neighbor = neighbors[n];

	          if (x.get(neighbor) <= x.get(sequence[i])) {
	            c++;
	          } else {
	            c--;
	            rightHeap.push({
	              k: x.get(neighbor) - this.getMinDist(sequence[i], sequence[t]),
	              v: 2
	            });
	          }
	        }

	        rightHeap.push({
	          k: x.get(sequence[i]) - this.getMinDist(sequence[i], sequence[t]),
	          v: c
	        });
	      }

	      if (virtualEnd != null) rightHeap.push({
	        k: x.get(virtualEnd) - this.getMinDist(virtualEnd, sequence[t]),
	        v: Number.MAX_VALUE
	      });
	      rightHeap.sort(compareByPosIncreasing);
	      var leftRes = 0,
	          rightRes = 0;
	      var m = this.getMinDist(sequence[t - 1], sequence[t]);

	      while (x.get(sequence[t]) - x.get(sequence[t - 1]) < m) {
	        if (leftRes < rightRes) {
	          if (leftHeap.length == 0) {
	            x.set(sequence[t - 1], x.get(sequence[t]) - m);
	            break;
	          } else {
	            var pair = leftHeap.shift();
	            leftRes = leftRes + pair.v;
	            x.set(sequence[t - 1], pair.k);
	            x.set(sequence[t - 1], Math.max(x.get(sequence[t - 1]), x.get(sequence[t]) - m));
	          }
	        } else {
	          if (rightHeap.length == 0) {
	            x.set(sequence[t], x.get(sequence[t - 1]) + m);
	            break;
	          } else {
	            var pair = rightHeap.shift();
	            rightRes = rightRes + pair.v;
	            x.set(sequence[t], pair.k);
	            x.set(sequence[t], Math.min(x.get(sequence[t]), x.get(sequence[t - 1]) + m));
	          }
	        }
	      }

	      for (var i = t - 2; i >= 0; i--) {
	        x.set(sequence[i], Math.min(x.get(sequence[i]), x.get(sequence[t - 1]) - this.getMinDist(sequence[i], sequence[t - 1])));
	      }

	      for (var i = t + 1; i < r; i++) {
	        x.set(sequence[i], Math.max(x.get(sequence[i]), x.get(sequence[t]) + this.getMinDist(sequence[i], sequence[t])));
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeLeft",
	    value: function placeLeft(node, leftPos, leftClass) {
	      var pos = Number.NEGATIVE_INFINITY;
	      this.L(node).forEach(function (v) {
	        var leftSibling = this.leftSibling(v);

	        if (leftSibling != null && this.nodeLeftClass.get(leftSibling) == this.nodeLeftClass.get(v)) {
	          if (!leftPos.has(leftSibling)) this.placeLeft(leftSibling, leftPos, leftClass);
	          pos = Math.max(pos, leftPos.get(leftSibling) + this.getMinDist(leftSibling, v));
	        }
	      }, this);
	      if (pos == Number.NEGATIVE_INFINITY) pos = 0;
	      this.L(node).forEach(function (v) {
	        leftPos.set(v, pos);
	      });
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "placeRight",
	    value: function placeRight(node, rightPos, rightClass) {
	      var pos = Number.POSITIVE_INFINITY;
	      this.L(node).forEach(function (v) {
	        var rightSibling = this.rightSibling(v);

	        if (rightSibling != null && this.nodeRightClass.get(rightSibling) == this.nodeRightClass.get(v)) {
	          if (!rightPos.has(rightSibling)) this.placeRight(rightSibling, rightPos, rightClass);
	          pos = Math.min(pos, rightPos.get(rightSibling) - this.getMinDist(v, rightSibling));
	        }
	      }, this);
	      if (pos == Number.POSITIVE_INFINITY) pos = 0;
	      this.L(node).forEach(function (v) {
	        rightPos.set(v, pos);
	      });
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "leftSibling",
	    value: function leftSibling(node) {
	      var layer = this.layers[node.layer];
	      var i = node.indexInLayer;
	      if (i == 0) return null;
	      return layer[i - 1];
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "rightSibling",
	    value: function rightSibling(node) {
	      var layer = this.layers[node.layer];
	      var i = node.indexInLayer;
	      if (i == layer.length - 1) return null;
	      return layer[i + 1];
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "L",
	    value: function L(node) {
	      if (node.dummy) return this.nodesInLongLink(node);
	      var list = [];
	      list.push(node);
	      return list;
	    }
	    /**
	    * Move nodes to their barycenters, according to their 
	    * priority but doing so without any box swapping 
	    * (i.e. the boxes' order remains the same).
	    * @private
	    */

	  }, {
	    key: "layout",
	    value: function layout() {
	      // Initialize node's base priority
	      for (var l = 0; l < this.layers.length; l++) {
	        var layer = this.layers[l];

	        for (var ni = 0; ni < layer.length; ni++) {
	          var node = layer[ni];
	          node.uPriority = node.uLinkCount;
	          node.dPriority = node.dLinkCount;
	        }
	      } // Layout is invoked after MinimizeCrossings
	      // so we may assume node's barycenters are initially correct


	      var maxLayoutIterations = 2;

	      for (var it = 0; it < maxLayoutIterations; it++) {
	        for (var i = this.layers.length - 1; i >= 1; i--) {
	          this.layoutLayer(false, i);
	        }

	        for (var i = 0; i < this.layers.length - 1; i++) {
	          this.layoutLayer(true, i);
	        }
	      } // Offset the whole structure so that there are no gridPositions < 0


	      var gridPos = Number.MAX_VALUE;

	      for (var l = 0; l < this.layers.length; l++) {
	        var layer = this.layers[l];

	        for (var ni = 0; ni < layer.length; ni++) {
	          var node = layer[ni];
	          gridPos = Math.min(gridPos, node.gridPosition);
	        }
	      }

	      if (gridPos < 0) {
	        for (var l = 0; l < this.layers.length; l++) {
	          var layer = this.layers[l];

	          for (var ni = 0; ni < layer.length; ni++) {
	            var node = layer[ni];
	            node.gridPosition = node.gridPosition - gridPos;
	          }
	        }
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "layoutLayer",
	    value: function layoutLayer(down, layer) {
	      var iconsidered;
	      var considered;
	      if (down) considered = this.layers[iconsidered = layer + 1];else considered = this.layers[iconsidered = layer - 1]; // list containing the nodes in the considered layer sorted by priority

	      var sorted = [];

	      for (var n = 0; n < considered.length; n++) {
	        sorted.push(considered[n]);
	      }

	      sorted.sort(function (n1, n2) {
	        var n1Priority = (n1.uPriority + n1.dPriority) / 2;
	        var n2Priority = (n2.uPriority + n2.dPriority) / 2;
	        if (Math.abs(n1Priority - n2Priority) < 0.0001) return compareByIndex(n1, n2);
	        if (n1Priority < n2Priority) return 1;
	        return -1;
	      }); // each node strives for its barycenter; high priority nodes start first

	      sorted.forEach(function (node) {
	        var nodeGridPos = node.gridPosition;
	        var nodeBaryCenter = calcBaryCenter(node);
	        var nodePriority = (node.uPriority + node.dPriority) / 2;

	        if (Math.abs(nodeGridPos - nodeBaryCenter) < 0.0001) {
	          // This node is exactly at its barycenter -> perfect
	          return;
	        }

	        if (Math.abs(nodeGridPos - nodeBaryCenter) < 0.25 + 0.0001) {
	          // This node is close enough to the barycenter -> should work
	          return;
	        }

	        if (nodeGridPos < nodeBaryCenter) {
	          // Try to move the node to the right in an
	          // attempt to reach its barycenter
	          while (nodeGridPos < nodeBaryCenter) {
	            if (!this.moveRight(node, considered, nodePriority)) break;
	            nodeGridPos = node.gridPosition;
	          }
	        } else {
	          // Try to move the node to the left in an
	          // attempt to reach its barycenter
	          while (nodeGridPos > nodeBaryCenter) {
	            if (!this.moveLeft(node, considered, nodePriority)) break;
	            nodeGridPos = node.gridPosition;
	          }
	        }
	      }, this); // after the layer has been rearranged we need to recalculate the barycenters
	      // of the nodes in the surrounding layers

	      if (iconsidered > 0) this.calcDownData(iconsidered - 1);
	      if (iconsidered < this.layers.length - 1) this.calcUpData(iconsidered + 1);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "moveRight",
	    value: function moveRight(node, layer, priority) {
	      var index = layer.indexOf(node);

	      if (index == layer.length - 1) {
	        // this is the last node in the layer, so we can move to the right without troubles
	        node.gridPosition = node.gridPosition + 0.5;
	        return true;
	      }

	      var rightNode = layer[index + 1];
	      var rightNodePriority = (rightNode.uPriority + rightNode.dPriority) / 2; // check if there is space between the right and the current node

	      if (rightNode.gridPosition > node.gridPosition + 1) {
	        node.gridPosition = node.gridPosition + 0.5;
	        return true;
	      } // we have reached a node with higher priority; no movement is allowed


	      if (rightNodePriority > priority || Math.abs(rightNodePriority - priority) < 0.0001) return false; // the right node has lower priority - try to move it

	      if (this.moveRight(rightNode, layer, priority)) {
	        node.gridPosition = node.gridPosition + 0.5;
	        return true;
	      }

	      return false;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "moveLeft",
	    value: function moveLeft(node, layer, priority) {
	      var index = layer.indexOf(node);

	      if (index == 0) {
	        // this is the last node in the layer, so we can move to the left without troubles
	        node.gridPosition = node.gridPosition - 0.5;
	        return true;
	      }

	      var leftNode = layer[index - 1];
	      var leftNodePriority = (leftNode.uPriority + leftNode.dPriority) / 2; // check if there is space between the left and the current node

	      if (leftNode.gridPosition < node.gridPosition - 1) {
	        node.gridPosition = node.gridPosition - 0.5;
	        return true;
	      } // we have reached a node with higher priority; no movement is allowed


	      if (leftNodePriority > priority || Math.abs(leftNodePriority - priority) < 0.0001) return false; // The left node has lower priority - try to move it

	      if (this.moveLeft(leftNode, layer, priority)) {
	        node.gridPosition = node.gridPosition - 0.5;
	        return true;
	      }

	      return false;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "mapVirtualNode",
	    value: function mapVirtualNode(node, link) {
	      this.nodeToLinkMap.set(node, link);
	      if (!this.linkToNodeMap.has(link)) this.linkToNodeMap.set(link, []);
	      this.linkToNodeMap.get(link).push(node);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "nodesInLongLink",
	    value: function nodesInLongLink(node) {
	      return this.linkToNodeMap.get(this.nodeToLinkMap.get(node));
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "dummify",
	    value: function dummify() {
	      this.linkToNodeMap = new Map();
	      this.nodeToLinkMap = new Map();
	      var links = this.graph.edges.slice(0);

	      for (var l = 0; l < links.length; l++) {
	        var link = links[l];
	        var o = link.origin;
	        var d = link.destination;
	        var oLayer = o.layer;
	        var dLayer = d.layer;
	        var oPos = o.gridPosition;
	        var dPos = d.gridPosition;
	        var step = (dPos - oPos) / Math.abs(dLayer - oLayer);
	        var p = o;

	        if (oLayer - dLayer > 1) {
	          for (var i = oLayer - 1; i > dLayer; i--) {
	            var newNode = new Vertex();
	            newNode.x = o.x;
	            newNode.y = o.y;
	            newNode.width = o.width / 100;
	            newNode.height = o.height / 100;
	            var layer = this.layers[i];
	            var pos = (i - dLayer) * step + oPos;
	            if (pos > layer.length) pos = layer.length; // check if origin and dest are both last

	            if (oPos >= this.layers[oLayer].length - 1 && dPos >= this.layers[dLayer].length - 1) pos = layer.length; // check if origin and destination are both first
	            else if (oPos == 0 && dPos == 0) pos = 0;
	            newNode.layer = i;
	            newNode.uBaryCenter = 0.0;
	            newNode.dBaryCenter = 0.0;
	            newNode.uLinkCount = 0;
	            newNode.dLinkCount = 0;
	            newNode.gridPosition = pos;
	            newNode.dummy = true; //ArrayList.insert(layer, pos, newNode);

	            layer.splice(pos, 0, newNode); // translate rightwards nodes' positions

	            for (var r = pos + 1; r < layer.length; r++) {
	              var node = layer[r];
	              node.gridPosition = node.gridPosition + 1;
	            }

	            var newLink = new Edge(p, newNode);
	            newLink.dummificationLevel = 0;
	            p = newNode; // add the new node and the new link to the graph

	            this.graph.vertices.push(newNode);
	            this.graph.addEdge(newLink);
	            newNode.index = this.graph.vertices.length - 1;
	            this.mapVirtualNode(newNode, link);
	          } // set the origin of the real arrow to the last dummy


	          link.changeOrigin(p);
	          link.dummificationLevel = oLayer - dLayer - 1;
	        }

	        if (oLayer - dLayer < -1) {
	          for (var i = oLayer + 1; i < dLayer; i++) {
	            var newNode = new Vertex();
	            newNode.x = o.x;
	            newNode.y = o.y;
	            newNode.width = o.width / 100;
	            newNode.height = o.height / 100;
	            var layer = this.layers[i];
	            var pos = (i - oLayer) * step + oPos;
	            if (pos > layer.length) pos = layer.length; // check if origin and dest are both last

	            if (oPos >= this.layers[oLayer].length - 1 && dPos >= this.layers[dLayer].length - 1) pos = layer.length; // check if origin and destination are both first
	            else if (oPos == 0 && dPos == 0) pos = 0;
	            newNode.layer = i;
	            newNode.uBaryCenter = 0.0;
	            newNode.dBaryCenter = 0.0;
	            newNode.uLinkCount = 0;
	            newNode.dLinkCount = 0;
	            newNode.gridPosition = pos;
	            newNode.dummy = true;
	            pos = pos & pos; // truncates to int
	            //ArrayList.insert(layer, pos, newNode);

	            layer.splice(pos, 0, newNode); // translate rightwards nodes' positions

	            for (var r = pos + 1; r < layer.length; r++) {
	              var node = layer[r];
	              node.gridPosition = node.gridPosition + 1;
	            }

	            var newLink = new Edge(p, newNode);
	            newLink.dummificationLevel = 0;
	            p = newNode; // add the new node and the new link to the graph

	            this.graph.vertices.push(newNode);
	            this.graph.addEdge(newLink);
	            newNode.index = this.graph.vertices.length - 1;
	            this.mapVirtualNode(newNode, link);
	          } // Set the origin of the real arrow to the last dummy


	          link.changeOrigin(p);
	          link.dummificationLevel = dLayer - oLayer - 1;
	        }
	      }
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "dedummify",
	    value: function dedummify() {
	      var dedum = true;

	      while (dedum) {
	        dedum = false;

	        for (var l = 0; l < this.graph.edges.length; l++) {
	          var link = this.graph.edges[l];
	          if (link.dummificationLevel == 0) continue;
	          var points = []; // add points in reverse order
	          //ArrayList.insert(points, 0, { x: link.destination.x, y: link.destination.y });

	          points.splice(0, 0, {
	            x: link.destination.x,
	            y: link.destination.y
	          }); //ArrayList.insert(points, 0, { x: link.origin.x, y: link.origin.y });

	          points.splice(0, 0, {
	            x: link.origin.x,
	            y: link.origin.y
	          }); // dedummify the link

	          var temp = link;
	          var dummificationLevel = link.dummificationLevel;

	          for (var d = 0; d < dummificationLevel; d++) {
	            var node = temp.origin;
	            var prevLink = node.inEdges[0]; //ArrayList.insert(points, 0, { x: prevLink.origin.x, y: prevLink.origin.y });

	            points.splice(0, 0, {
	              x: prevLink.origin.x,
	              y: prevLink.origin.y
	            });
	            temp = prevLink;
	          } // restore the original link origin


	          link.changeOrigin(temp.origin); // reset dummification flag

	          link.dummificationLevel = 0; // set link points

	          link.points = points; // we are not going to delete the dummy elements;
	          // they won't be needed anymore anyway.

	          dedum = true;
	          break;
	        }
	      }
	    }
	    /**
	    * Tries to minimize crossings across all levels.
	    * @private
	    */

	  }, {
	    key: "minimizeCrossings",
	    value: function minimizeCrossings() {
	      var moves = -1;
	      var maxIterations = 3;
	      var iter = 0;

	      while (moves != 0) {
	        if (iter++ > maxIterations) break;
	        moves = 0;
	        var down = this.initialMinimizeCrossingsDown;

	        for (var i = this.layers.length - 1; i >= 1; i--) {
	          moves += this.minimizeCrossingsDir(down, i);
	        }

	        for (var i = 0; i < this.layers.length - 1; i++) {
	          moves += this.minimizeCrossingsDir(!down, i);
	        }
	      }
	    }
	    /**
	    * Calculates up barycenters and linkCount for the nodes 
	    * in the layer whose index is specified in the parameter.
	    * @private
	    */

	  }, {
	    key: "calcUpData",
	    value: function calcUpData(layer) {
	      if (layer == 0) return;
	      var considered = this.layers[layer];
	      var upLayer = new Set();
	      var temp = this.layers[layer - 1];

	      for (var i = 0; i < temp.length; i++) {
	        upLayer.add(temp[i]);
	      }

	      for (var i = 0; i < considered.length; i++) {
	        var node = considered[i]; // calculate barycenter

	        var sum = 0;
	        var total = 0;

	        for (var l = 0; l < node.inEdges.length; l++) {
	          var link = node.inEdges[l];

	          if (upLayer.has(link.origin)) {
	            total++;
	            sum += link.origin.gridPosition;
	          }
	        }

	        for (var l = 0; l < node.outEdges.length; l++) {
	          var link = node.outEdges[l];

	          if (upLayer.has(link.destination)) {
	            total++;
	            sum += link.destination.gridPosition;
	          }
	        }

	        if (total > 0) {
	          node.uBaryCenter = sum / total;
	          node.uLinkCount = total;
	        } else {
	          node.uBaryCenter = i;
	          node.uLinkCount = 0;
	        }
	      }
	    }
	    /**
	    * Calculates down barycenters and linkCount for the nodes 
	    * in the layer whose index is specified in the parameter.
	    * @private
	    */

	  }, {
	    key: "calcDownData",
	    value: function calcDownData(layer) {
	      if (layer == this.layers.length - 1) return;
	      var considered = this.layers[layer];
	      var downLayer = new Set();
	      var temp = this.layers[layer + 1];

	      for (var i = 0; i < temp.length; i++) {
	        downLayer.add(temp[i]);
	      }

	      for (var i = 0; i < considered.length; i++) {
	        var node = considered[i]; // calculate barycenter

	        var sum = 0;
	        var total = 0;

	        for (var l = 0; l < node.inEdges.length; l++) {
	          var link = node.inEdges[l];

	          if (downLayer.has(link.origin)) {
	            total++;
	            sum += link.origin.gridPosition;
	          }
	        }

	        for (var l = 0; l < node.outEdges.length; l++) {
	          var link = node.outEdges[l];

	          if (downLayer.has(link.destination)) {
	            total++;
	            sum += link.destination.gridPosition;
	          }
	        }

	        if (total > 0) {
	          node.dBaryCenter = sum / total;
	          node.dLinkCount = total;
	        } else {
	          node.dBaryCenter = i;
	          node.dLinkCount = 0;
	        }
	      }
	    }
	    /**
	    * Tries to minimize crossings between layers 'layer' and 
	    * 'layer' + 1 if down is true and between layers 'layer' - 1 
	    * and 'layer' if down is false.
	    * @private
	    */

	  }, {
	    key: "minimizeCrossingsDir",
	    value: function minimizeCrossingsDir(down, layer) {
	      var iconsidered;
	      var considered;
	      if (down) considered = this.layers[iconsidered = layer + 1];else considered = this.layers[iconsidered = layer - 1]; // remember what it was

	      var presorted = considered.slice(0); // calculate barycenters for all nodes in the considered layer

	      if (down) this.calcUpData(iconsidered);else this.calcDownData(iconsidered); // sort nodes within this layer according to the barycenters

	      considered.sort(function (n1, n2) {
	        var n1BaryCenter = calcBaryCenter(n1);
	        var n2BaryCenter = calcBaryCenter(n2);

	        if (Math.abs(n1BaryCenter - n2BaryCenter) < 0.0001) {
	          // in case of coinciding barycenters compare by the count of in/out links
	          if (n1.degree() == n2.degree()) return compareByIndex(n1, n2);else if (n1.degree() < n2.degree()) return 1;
	          return -1;
	        }

	        var compareValue = (n2BaryCenter - n1BaryCenter) * 1000;
	        if (compareValue > 0) return -1;else if (compareValue < 0) return 1;
	        return compareByIndex(n1, n2);
	      }); // count relocations

	      var moves = 0;

	      for (var i = 0; i < considered.length; i++) {
	        if (considered[i] != presorted[i]) moves++;
	      }

	      if (moves > 0) {
	        // now that the boxes have been arranged, update their grid positions
	        var inode = 0;

	        for (var i = 0; i < considered.length; i++) {
	          var node = considered[i];
	          node.gridPosition = inode++;
	        }
	      }

	      return moves;
	    }
	    /**
	    * This method performs a single pass over the graph in an attempt to reduce 
	    * link crossings through neighbors swapping.
	    * @private
	    */

	  }, {
	    key: "swapPairs",
	    value: function swapPairs() {
	      var maxIterations = this.siftingRounds;
	      var iter = 0;

	      while (true) {
	        if (iter++ > maxIterations) break;
	        var downwards = iter % 4 <= 1;
	        var secondPass = iter % 4 == 1;

	        for (var l = downwards ? 0 : this.layers.length - 1; downwards ? l <= this.layers.length - 1 : l >= 0; l += downwards ? 1 : -1) {
	          var layer = this.layers[l];
	          var hasSwapped = false; // there is no need to recalculate crossings if they were calculated
	          // on the previous step and nothing has changed

	          var calcCrossings = true;
	          var memCrossings = 0;

	          for (var n = 0; n < layer.length - 1; n++) {
	            // count crossings
	            var up = 0;
	            var down = 0;
	            var crossBefore = 0;

	            if (calcCrossings) {
	              if (l != 0) up = this.countCrossings(l - 1, l);
	              if (l != this.layers.length - 1) down = this.countCrossings(l, l + 1);
	              if (downwards) up *= 2;else down *= 2;
	              crossBefore = up + down;
	            } else {
	              crossBefore = memCrossings;
	            }

	            if (crossBefore == 0) continue; // Swap nodes

	            var node1 = layer[n];
	            var node2 = layer[n + 1];
	            var node1GridPos = node1.gridPosition;
	            var node2GridPos = node2.gridPosition;
	            layer[n] = node2;
	            layer[n + 1] = node1;
	            node1.gridPosition = node2GridPos;
	            node2.gridPosition = node1GridPos; // count crossings again and if worse than before, restore swapping

	            up = 0;
	            if (l != 0) up = this.countCrossings(l - 1, l);
	            down = 0;
	            if (l != this.layers.length - 1) down = this.countCrossings(l, l + 1);
	            if (downwards) up *= 2;else down *= 2;
	            var crossAfter = up + down;
	            var revert = false;
	            if (secondPass) revert = crossAfter >= crossBefore;else revert = crossAfter > crossBefore;

	            if (revert) {
	              node1 = layer[n];
	              node2 = layer[n + 1];
	              node1GridPos = node1.gridPosition;
	              node2GridPos = node2.gridPosition;
	              layer[n] = node2;
	              layer[n + 1] = node1;
	              node1.gridPosition = node2GridPos;
	              node2.gridPosition = node1GridPos; // nothing has changed, remember the crossings so that
	              // they are not calculated again on the next step

	              memCrossings = crossBefore;
	              calcCrossings = false;
	            } else {
	              hasSwapped = true;
	              calcCrossings = true;
	            }
	          }

	          if (hasSwapped) {
	            if (l != this.layers.length - 1) this.calcUpData(l + 1);
	            if (l != 0) this.calcDownData(l - 1);
	          }
	        }
	      }
	    }
	    /**
	    * Returns the total number of crossings for the links inbetween the specified layers.
	    * @private
	    */

	  }, {
	    key: "countCrossings",
	    value: function countCrossings(ulayer, dlayer) {
	      var crossings = 0;
	      var uLayer = new Set();
	      var temp1 = this.layers[ulayer];

	      for (var i = 0; i < temp1.length; i++) {
	        uLayer.add(temp1[i]);
	      }

	      var dLayer = new Set();
	      var temp2 = this.layers[dlayer];

	      for (var i = 0; i < temp2.length; i++) {
	        dLayer.add(temp2[i]);
	      } // collect the links located between the layers


	      var dlinks = new Set();
	      var links = [];
	      var temp = [];
	      uLayer.forEach(function (node) {
	        temp.push.apply(temp, _toConsumableArray(node.inEdges));
	        temp.push.apply(temp, _toConsumableArray(node.outEdges));
	      });

	      for (var ti = 0; ti < temp.length; ti++) {
	        var link = temp[ti];

	        if (uLayer.has(link.origin) && dLayer.has(link.destination)) {
	          dlinks.add(link);
	          links.push(link);
	        } else if (dLayer.has(link.origin) && uLayer.has(link.destination)) {
	          links.push(link);
	        }
	      }

	      for (var l1 = 0; l1 < links.length; l1++) {
	        var link1 = links[l1];

	        for (var l2 = 0; l2 < links.length; l2++) {
	          if (l1 == l2) continue;
	          var link2 = links[l2];
	          var n11, n12;
	          var n21, n22;

	          if (dlinks.has(link1)) {
	            n11 = link1.origin;
	            n12 = link1.destination;
	          } else {
	            n11 = link1.destination;
	            n12 = link1.origin;
	          }

	          if (dlinks.has(link2)) {
	            n21 = link2.origin;
	            n22 = link2.destination;
	          } else {
	            n21 = link2.destination;
	            n22 = link2.origin;
	          }

	          var n11gp = n11.gridPosition;
	          var n12gp = n12.gridPosition;
	          var n21gp = n21.gridPosition;
	          var n22gp = n22.gridPosition;
	          if ((n11gp - n21gp) * (n12gp - n22gp) < 0) crossings++;
	        }
	      }

	      return crossings / 2;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets the space to leave between adjacent nodes on the same level.
	    * @type {Number}
	       * @summary The space to leave between adjacent nodes on the same level.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets the desired distance between layer axis lines.
	    * @type {Number}
	       * @summary The desired distance between layer axis lines.
	    */

	  }, {
	    key: "layerDistance",
	    get: function get() {
	      return this._layerDistance;
	    },
	    set: function set(value) {
	      this._layerDistance = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {LayoutDirection}
	       * @summary A member of the LayoutDirection enumeration.
	    */

	  }, {
	    key: "direction",
	    get: function get() {
	      return this._direction;
	    },
	    set: function set(value) {
	      this._direction = value;
	    }
	    /**
	    * Gets or sets the number of iterations to perform when untwining the layout.
	    * @type {Number}
	       * @summary The number of iterations to perform when untwining the layout.
	    */

	  }, {
	    key: "siftingRounds",
	    get: function get() {
	      return this._siftingRounds;
	    },
	    set: function set(value) {
	      this._siftingRounds = value;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	       * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	    /**
	    * Gets or sets the node that should be placed in the first layer of the arranged graph.
	    * @type {DiagramNode}
	       * @summary A DiagramNode object representing the start node.
	    */

	  }, {
	    key: "startNode",
	    get: function get() {
	      return this._startNode;
	    },
	    set: function set(value) {
	      this._startNode = value;
	    }
	    /**
	    * Gets or sets the node that should be placed in the last layer of the arranged graph.
	    * @type {DiagramNode}
	       * @summary A DiagramNode object representing the end node.
	    */

	  }, {
	    key: "endNode",
	    get: function get() {
	      return this._endNode;
	    },
	    set: function set(value) {
	      this._endNode = value;
	    }
	  }]);

	  return LayeredLayout;
	}(Layout);
	/**
	* @private
	*/

	function nextVirtualNode(layer, node) {
	  var nodeIndex = node.indexInLayer;

	  for (var i = nodeIndex + 1; i < layer.length; ++i) {
	    if (layer[i].dummy) return layer[i];
	  }

	  return null;
	}
	/**
	* @private
	*/


	function calcBaryCenter(node) {
	  var uLinkCount = node.uLinkCount;
	  var dLinkCount = node.dLinkCount;
	  var uBaryCenter = node.uBaryCenter;
	  var dBaryCenter = node.dBaryCenter;
	  if (uLinkCount > 0 && dLinkCount > 0) return (uBaryCenter + dBaryCenter) / 2;
	  if (uLinkCount > 0) return uBaryCenter;
	  if (dLinkCount > 0) return dBaryCenter;
	  return 0;
	}
	/**
		* @private
		*/


	function compareByGridPos(x, y) {
	  if (x.gridPosition < y.gridPosition) return -1;
	  if (x.gridPosition > y.gridPosition) return 1; //return 0;

	  return compareByIndex(x, y);
	}
	/**
	* @private
	*/


	function compareByPosIncreasing(x, y) {
	  if (x.k < y.k) return -1;
	  if (x.k > y.k) return 1;
	  return 0;
	}
	/**
	* @private
	*/


	function compareByPosDecreasing(x, y) {
	  if (x.k < y.k) return 1;
	  if (x.k > y.k) return -1;
	  return 0;
	}
	/**
	* @private
	*/


	function leftMostVirtualNode(layer) {
	  for (var c = 0; c < layer.length; c++) {
	    if (layer[c].dummy) return c;
	  }

	  return -1;
	}
	/**
	* @private
	*/


	function compareByIndex(o1, o2) {
	  var i1 = o1.index;
	  var i2 = o2.index;
	  if (i1 < i2) return -1;
	  if (i1 > i2) return 1;
	  return 0;
	}
	/**
	* @private
	*/


	function intDiv(numerator, denominator) {
	  return (numerator - numerator % denominator) / denominator;
	}

	/**
	* @class Implements the Spring-Embedder graph layout algorithm.
	* @augments Layout
	*/

	var SpringLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(SpringLayout, _Layout);

	  var _super = _createSuper(SpringLayout);

	  /**
	  * Initializes a new instance of the SpringLayout class.
	  * @constructor
	  */
	  function SpringLayout() {
	    var _this;

	    _classCallCheck(this, SpringLayout);

	    _this = _super.call(this);
	    /**
	    * The desired distance between nodes.
	    */

	    _this.nodeDistance = 30;
	    /**
	    * The number of iterations to run the layout routine.
	    */

	    _this.iterations = 300;
	    /**
	    * @private
	    */

	    _this.refineStage = false;
	    /**
	    * @private
	    */

	    _this.initialTemperature = 0;
	    /**
	    * @private
	    */

	    _this.temperature = 0;
	    /**
	    * Indicates how multiple independent graphs in the diagram should be positioned relatively to each other.
	    */

	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    return _this;
	  }

	  _createClass(SpringLayout, [{
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresConnectedGraph",
	    get: function get() {
	      return false;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      this.initialTemperature = this.nodeDistance * 9;
	      this.temperature = this.initialTemperature;
	      this.graph = graph;
	      var autoSize = calcAutoFrame(graph, averageNodeSize(graph), 1, 4);
	      this.width = autoSize.width;
	      this.height = autoSize.height; // run simulation

	      for (var step = 0; step < this.iterations; step++) {
	        this.refineStage = step >= this.iterations * 3 / 4; // simulate electrical repulsion between charged particles

	        graph.vertices.forEach(function (v) {
	          this.calcRepulsionForce(v);
	        }, this); // simulate a spring expanding or shrinking to its normal length

	        graph.edges.forEach(function (e) {
	          this.calcSpringForce(e);
	        }, this); // sum repulsion and "spring" forces and move nodes

	        graph.vertices.forEach(function (v) {
	          this.applyForce(v);
	        }, this); // cool down

	        this.temperature = this.refineStage ? this.initialTemperature / 30 : this.initialTemperature * (1 - step / this.iterations / 2);
	      }
	    } // implementation

	    /**
	    * @private
	    */

	  }, {
	    key: "moveToEpsilonCircle",
	    value: function moveToEpsilonCircle(v, radius) {
	      var a = Math.random() * 2 * Math.PI;
	      var l = radius * Math.random();
	      if (l == 0) l = radius / 2;
	      v.x += l * Math.cos(a);
	      v.y -= l * Math.sin(a);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "attraction",
	    value: function attraction(distance, desiredDistance, v1, v2) {
	      var a = 0;

	      if (this.refineStage) {
	        var vx = v1.x - v2.x;
	        var vy = v1.y - v2.y;
	        var r1x = v1.width / 2;
	        var r1y = v1.height / 2;
	        var r2x = v2.width / 2;
	        var r2y = v2.height / 2;
	        a = vx * vx / Math.pow(r1x + r2x + desiredDistance, 2) + vy * vy / Math.pow(r1y + r2y + desiredDistance, 2);
	      } else {
	        a = distance * distance / desiredDistance / desiredDistance;
	      }

	      return a * 4 / 3;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "repulsion",
	    value: function repulsion(distance, desiredDistance, v1, v2) {
	      return 1 / this.attraction(distance, desiredDistance, v1, v2);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "calcRepulsionForce",
	    value: function calcRepulsionForce(v) {
	      v.dx = 0;
	      v.dy = 0;
	      var desiredDist = this.nodeDistance;
	      this.graph.vertices.forEach(function (v2) {
	        if (v2 == v) return;

	        while (v.x == v2.x && v.y == v2.y) {
	          this.moveToEpsilonCircle(v2, desiredDist / 4);
	        } // compute current distance between nodes


	        var vx = v.x - v2.x;
	        var vy = v.y - v2.y;
	        var distance = Math.sqrt(vx * vx + vy * vy); // add the repulsion between v and v2 to the total for node

	        var r = this.repulsion(distance, desiredDist, v, v2);
	        v.dx += vx / distance * r;
	        v.dy += vy / distance * r;
	      }, this);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "calcSpringForce",
	    value: function calcSpringForce(e) {
	      // get incident nodes
	      var v1 = e.origin;
	      var v2 = e.destination; // get desired distance accommodated for node extents

	      var desiredDist = this.nodeDistance;

	      while (v1.x == v2.x && v1.y == v2.y) {
	        this.moveToEpsilonCircle(v2, desiredDist / 4);
	      } // compute current distance between nodes


	      var vx = v1.x - v2.x;
	      var vy = v1.y - v2.y;
	      var distance = Math.sqrt(vx * vx + vy * vy); // calculate spring force

	      var a = this.attraction(distance, desiredDist, v1, v2);
	      var dx = vx / distance * a;
	      var dy = vy / distance * a; // move first node towards the second one

	      v1.dx -= dx;
	      v1.dy -= dy; // move second node towards the first one

	      v2.dx += dx;
	      v2.dy += dy;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "applyForce",
	    value: function applyForce(v) {
	      var offset = Math.sqrt(v.dx * v.dx + v.dy * v.dy);
	      if (offset == 0) return; // move node

	      v.x += Math.min(offset, this.temperature) * v.dx / offset;
	      v.y += Math.min(offset, this.temperature) * v.dy / offset; // keep within layout area

	      v.x = Math.min(this.width, Math.max(v.width / 2, v.x));
	      v.y = Math.min(this.height, Math.max(v.height / 2, v.y));
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets the desired distance between nodes.
	    * @type {Number}
	       * @summary the desired distance between nodes.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets the number of iterations to run the layout routine.
	    * @type {Number}
	       * @summary The number of iterations to run the layout routine.
	    */

	  }, {
	    key: "iterations",
	    get: function get() {
	      return this._iterations;
	    },
	    set: function set(value) {
	      this._iterations = value;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	    * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	    * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	  }]);

	  return SpringLayout;
	}(Layout);
	/**
	* @private
	*/

	function averageNodeSize(graph) {
	  var size = 0;
	  if (graph.vertices.length == 0) return size;
	  graph.vertices.forEach(function (v) {
	    var area = v.width * v.height;
	    if (area > 0) size += Math.sqrt(area);
	  });
	  return size / graph.vertices.length;
	}
	/**
	* @private
	*/


	function calcAutoFrame(graph, averageNodeSize, widthHeightRatio, multiplier) {
	  var squareSize = averageNodeSize * Math.ceil(Math.sqrt(graph.vertices.length));
	  var width = squareSize * Math.sqrt(widthHeightRatio);
	  var height = squareSize / Math.sqrt(widthHeightRatio);
	  return {
	    width: width * multiplier,
	    height: height * multiplier
	  };
	}

	/**
	* @class Implements a topological ordering. 
	* The algorithm arranges nodes in a row or a column (depending on the value of the direction property) 
	* in such a way that there are as few back links as possible. The links connecting non-adjacent nodes 
	* are rendered as arcs. The links connecting adjacent nodes are rendered either as arcs or as straight lines, 
	* depending on the bendAdjacentLinks property. The amplitude of the link arcs is proportional to the 
	* distance between the connected nodes. All forward links are rendered at one side of the nodes and all 
	* back links are rendered at the opposite side. Thus, all bent links follow the same rotation direction.
	* @augments Layout
	*/

	var TopologicalLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(TopologicalLayout, _Layout);

	  var _super = _createSuper(TopologicalLayout);

	  /**
	  * Initializes a new instance of the TopologicalLayout class.
	  * @constructor.
	  */
	  function TopologicalLayout() {
	    var _this;

	    _classCallCheck(this, TopologicalLayout);

	    _this = _super.call(this);
	    /**
	    * The desired distance between adjacent nodes.
	    */

	    _this.nodeDistance = 20;
	    /**
	    * The direction of the arranged graph.
	    */

	    _this.direction = LayoutDirection.LeftToRight;
	    /**
	    * Indicates whether to bend links connecting adjacent nodes or draw them as straight lines.
	    */

	    _this.bendAdjacentLinks = false;
	    _this.mm = 1;
	    return _this;
	  }

	  _createClass(TopologicalLayout, [{
	    key: "requiresBezierLinks",
	    get: function get() {
	      return true;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      if (graph.vertices.length == 0) return false;
	      graph.setItemIndices();
	      this.graph = graph;
	      var orientation = Orientation.Horizontal;

	      if (this.direction == LayoutDirection.TopToBottom || this.direction == LayoutDirection.BottomToTop) {
	        orientation = Orientation.Vertical;
	      }

	      var reverseDirection = false;

	      if (this.direction == LayoutDirection.RightToLeft || this.direction == LayoutDirection.BottomToTop) {
	        reverseDirection = true;
	      }

	      var sort = graph.topologicalSort();

	      if (!sort) {
	        var reversed = graph.makeAcyclic();
	        sort = graph.topologicalSort();
	      }

	      var reversedMap = new Map();

	      if (reversed) {
	        var _iterator = _createForOfIteratorHelper(reversed),
	            _step;

	        try {
	          for (_iterator.s(); !(_step = _iterator.n()).done;) {
	            var edge = _step.value;
	            reversedMap.set(edge, true);
	            edge.reverse();
	          }
	        } catch (err) {
	          _iterator.e(err);
	        } finally {
	          _iterator.f();
	        }
	      }

	      var indexMap = new Map();
	      var position = 0;
	      sort.forEach(function (index) {
	        indexMap.set(graph.vertices[index], position++);
	      });
	      var maxSize = 0;
	      graph.vertices.forEach(function (vertex) {
	        if (orientation == Orientation.Horizontal) maxSize = Math.max(maxSize, vertex.height);else maxSize = Math.max(maxSize, vertex.width);
	      });
	      if (reverseDirection) sort.reverse();
	      var thisObj = this;
	      var offset = this.margins;
	      sort.forEach(function (index) {
	        var vertex = graph.vertices[index];

	        if (orientation == Orientation.Horizontal) {
	          vertex.x = offset + vertex.width / 2;
	          vertex.y = thisObj.margins + maxSize / 2;
	          offset += vertex.width + thisObj.nodeDistance;
	        } else {
	          vertex.x = thisObj.margins + maxSize / 2;
	          vertex.y = offset + vertex.height / 2;
	          offset += vertex.height + thisObj.nodeDistance;
	        }
	      });
	      var sign = 1;
	      if (reverseDirection) sign = -1;
	      var or = orientation;
	      var straight = !reverseDirection;
	      graph.edges.forEach(function (edge) {
	        var p = [];
	        var o = edge.origin;
	        var d = edge.destination;

	        if (!reversedMap.has(edge)) {
	          // non-reversed link
	          var originIndex = indexMap.get(o);
	          var destIndex = indexMap.get(d);

	          if (!thisObj.bendAdjacentLinks && Math.abs(originIndex - destIndex) == 1) {
	            // adjacent non-reversed link
	            p[0] = PointFromBL(straight ? Tools.GetLFar(o, or) : Tools.GetLNear(o, or), Tools.GetBCenter(o, or), or);
	            p[3] = PointFromBL(straight ? Tools.GetLNear(d, or) : Tools.GetLFar(d, or), Tools.GetBCenter(d, or), or);
	            var h = Math.abs(Tools.GetL(p[3], or) - Tools.GetL(p[0], or));
	            p[1] = PointFromBL(Tools.GetL(p[0], or) + sign * h / 4, Tools.GetB(p[0], or), or);
	            p[2] = PointFromBL(Tools.GetL(p[3], or) - sign * h / 4, Tools.GetB(p[3], or), or);
	          } else {
	            // non-adjacent non-reversed link
	            p[0] = PointFromBL(Tools.GetLCenter(o, or), Tools.GetBNear(o, or), or);
	            p[3] = PointFromBL(Tools.GetLCenter(d, or), Tools.GetBNear(d, or), or);
	            var h = Math.abs(Tools.GetL(p[3], or) - Tools.GetL(p[0], or));
	            p[1] = PointFromBL(Tools.GetL(p[0], or) + sign * h / 4, Tools.GetB(p[0], or) - h / 3, or);
	            p[2] = PointFromBL(Tools.GetL(p[3], or) - sign * h / 4, Tools.GetB(p[3], or) - h / 3, or);
	          }
	        } else {
	          // Reversed link
	          p[0] = PointFromBL(Tools.GetLCenter(o, or), Tools.GetBFar(o, or), or);
	          p[3] = PointFromBL(Tools.GetLCenter(d, or), Tools.GetBFar(d, or), or);
	          var h = Math.abs(Tools.GetL(p[3], or) - Tools.GetL(p[0], or));
	          p[1] = PointFromBL(Tools.GetL(p[0], or) - sign * h / 4, Tools.GetB(p[0], or) + h / 3, or);
	          p[2] = PointFromBL(Tools.GetL(p[3], or) + sign * h / 4, Tools.GetB(p[3], or) + h / 3, or);
	        }

	        edge.points = p;
	      });
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets the desired distance between adjacent nodes.
	    * @type {Number}
	       * @summary The desired distance between adjacent nodes.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {LayoutDirection}
	       * @summary A member of the LayoutDirection enumeration.
	    */

	  }, {
	    key: "direction",
	    get: function get() {
	      return this._direction;
	    },
	    set: function set(value) {
	      this._direction = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to bend links connecting adjacent nodes or draw them as straight lines.
	    * @type {Boolean}
	       * @summary true to bend links connecting adjacent nodes, or false otherwise.
	    */

	  }, {
	    key: "bendAdjacentLinks",
	    get: function get() {
	      return this._bendAdjacentLinks;
	    },
	    set: function set(value) {
	      this._bendAdjacentLinks = value;
	    }
	  }]);

	  return TopologicalLayout;
	}(Layout);

	function PointFromBL(l, b, or) {
	  if (or == Orientation.Horizontal) return new drawing.Point(l, b);else return new drawing.Point(b, l);
	}

	/**
	* @class Implements algorithms for arranging tree structures.
	* @augments Layout
	*/

	var TreeLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(TreeLayout, _Layout);

	  var _super = _createSuper(TreeLayout);

	  /**
	  * Initializes a new instance of the TreeLayout class.
	  * @constructor
	  */
	  function TreeLayout() {
	    var _this;

	    _classCallCheck(this, TreeLayout);

	    _this = _super.call(this);
	    /**
	    * The space to leave between adjacent levels of the tree.
	    */

	    _this.levelDistance = 10;
	    /**
	    * The space to leave between adjacent nodes on the same level.
	    */

	    _this.nodeDistance = 10;
	    /**
	    * Indicates whether to keep the root node at its original position.
	    */

	    _this.keepRootPosition = false;
	    /**
	    * The orientation of the arranged graph.
	    */

	    _this.direction = LayoutDirection.TopToBottom;
	    /**
	    * The type of the links in the arranged tree.
	    */

	    _this.linkType = TreeLayoutLinkType.Default;
	    /**
	    * Indicates whether the "assistant" trait is regarded when performing the layout.
	    */

	    _this.enableAssistants = false;
	    /**
	    * Indicates whether the "assistant" nodes on the same side of a single parent
	    * are arranged as close to each other as possible.
	    */

	    _this.compactAssistants = false;
	    /**
	    * Indicates how multiple independent graphs in the diagram should be positioned relatively to each other.
	    */

	    _this.multipleGraphsPlacement = MultipleGraphsPlacement.Horizontal;
	    _this.reversedLinks = false;
	    return _this;
	  } // Balance constants
	  //	TreeLayout.BalanceOriginal = 10;
	  //	TreeLayout.BalanceReversed = 11;
	  //	TreeLayout.BalanceLeftHeavy = 12;
	  //	TreeLayout.BalanceRightHeavy = 13;


	  _createClass(TreeLayout, [{
	    key: "requiresSimpleGraph",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresCascadingLinks",
	    get: function get() {
	      return this.linkType == TreeLayoutLinkType.Cascading;
	    }
	  }, {
	    key: "isStatic",
	    get: function get() {
	      return this.keepRootPosition;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      var root;
	      var th = new TreeHelper(this.reversedLinks);
	      this.treeHelper = th;
	      graph.vertices.forEach(function (v) {
	        var parentEdges = th.parentEdges(v);

	        if (parentEdges.length == 0) {
	          root = v;
	          return $break;
	        }
	      });
	      if (!root) return $skipLayout;
	      var tree = graph.tree(root, this.reversedLinks, this.enableAssistants, this.compactAssistants);
	      if (!tree) return $skipLayout;
	      tree.vertices.forEach(function (v) {
	        v.assistantType = v.owner.layoutTraits.treeLayoutAssistant;
	      }); // Preserve the root position

	      var rootX = root.x + root.width / 2;
	      var rootY = root.y + root.height / 2; // Place all nodes at position (0, 0)

	      walk(tree, root, function (node, params) {
	        node.x = node.width / 2;
	        node.y = node.height / 2;
	      }, null); // Calculate the size of each level

	      var levelSizes = [];

	      for (var i = 0; i < tree.treeLevels.length; i++) {
	        var treeLevel = tree.treeLevels[i];
	        var sz = 0;

	        for (var j = 0; j < treeLevel.length; j++) {
	          if (this.isHorizontal()) sz = Math.max(sz, treeLevel[j].width);else sz = Math.max(sz, treeLevel[j].height);
	        }

	        levelSizes.push(sz);
	      } // Arrange the bottommost level nodes at equal distance.


	      var lastLevel = tree.treeLevels[tree.treeLevels.length - 1];
	      var s = 0;

	      for (var i = 0; i < lastLevel.length; i++) {
	        var node = lastLevel[i];

	        if (this.isHorizontal()) {
	          node.y = s + node.height / 2;
	          s += node.height + this.nodeDistance;
	        } else {
	          node.x = s + node.width / 2;
	          s += node.width + this.nodeDistance;
	        }
	      } // References to the last left and right child assistants respectively.
	      // We use these references when calculating the position of an assistant
	      // branch when the parent does not have any ordinary (non-assistant) children


	      var previousLefts = new Map();
	      var previousRights = new Map(); // Process tree levels from bottom to top

	      for (var i = tree.treeLevels.length - 1; i >= 0; i--) {
	        var treeLevel = tree.treeLevels[i];

	        for (var j = 0; j < treeLevel.length; j++) {
	          var node = treeLevel[j];
	          var children = tree.childrenOf(node);

	          if (children.length > 0) {
	            if (this.hasAssistants(node, th) && this.enableAssistants) {
	              var firstLeftAssistant = undefined;
	              var firstRightAssistant = undefined;
	              children.forEach(function (child) {
	                if (child.assistantPosition === AssistantPosition.Left) firstLeftAssistant = child;else if (child.assistantPosition === AssistantPosition.Right) firstRightAssistant = child;
	              });

	              if (firstLeftAssistant && firstRightAssistant) {
	                // The node has at least 1 left and 1 right assistants:
	                // place it between their branches
	                var leftBounds = this.branchBounds(firstLeftAssistant);
	                var rightBounds = this.branchBounds(firstRightAssistant);
	                if (this.isHorizontal()) node.y += leftBounds.bottom() + (rightBounds.top() - leftBounds.bottom()) / 2 - node.height / 2;else node.x += leftBounds.right() + (rightBounds.left() - leftBounds.right()) / 2 - node.width / 2;
	              } else {
	                // The node has a single assistant or only left/right assistants:
	                // place it to the right/bottom (or left/top)
	                if (firstLeftAssistant) {
	                  var assistantBounds = this.branchBounds(firstLeftAssistant);
	                  if (this.isHorizontal()) node.y = assistantBounds.bottom() + this.nodeDistance / 2;else node.x = assistantBounds.right() + this.nodeDistance / 2;
	                } else {
	                  var assistantBounds = this.branchBounds(firstRightAssistant);
	                  if (this.isHorizontal()) node.y = assistantBounds.top() - this.nodeDistance / 2;else node.x = assistantBounds.left() - this.nodeDistance / 2;
	                }
	              }
	            } else {
	              var rcTotal = drawing.Rect.fromVertex(children[0]);

	              for (var c = 1; c < children.length; c++) {
	                rcTotal = rcTotal.union(drawing.Rect.fromVertex(children[c]));
	              }

	              if (this.isHorizontal()) node.y += (rcTotal.top() + rcTotal.bottom()) / 2 - node.height / 2;else node.x += (rcTotal.left() + rcTotal.right()) / 2 - node.width / 2;
	            }
	          } // If this is an assistant, we have to place its branch
	          // relative to its parent's subordinates


	          if (node.assistantType && this.enableAssistants) {
	            // This is an assistant node. According to its index, place
	            // it either to the left or to the right of the center
	            // of its parent's subordinates.
	            // Collect all subordinates of this node's parent
	            var subordinates = [];

	            if (node.parent) {
	              var childEdges = th.childEdges(node.parent);

	              for (var c = 0; c < childEdges.length; c++) {
	                var child = th.childNode(childEdges[c]);
	                if (child.assistantType) continue;
	                subordinates.push(child);
	              }
	            } // If there are no subordinates, leave this node


	            if (subordinates.length > 0) {
	              var rcTotal = drawing.Rect.fromVertex(subordinates[0]);

	              for (var c = 1; c < subordinates.length; c++) {
	                rcTotal = rcTotal.union(drawing.Rect.fromVertex(subordinates[c]));
	              } // Move the entire branch


	              var rc = this.branchBounds(node);

	              if (this.isHorizontal()) {
	                var offset = 0;

	                if (node.assistantPosition === AssistantPosition.Left) {
	                  // An even node: place above the center
	                  offset = rcTotal.y + rcTotal.height / 2 - rc.bottom() - this.nodeDistance / 2;
	                } else {
	                  // An odd node: place below the center
	                  offset = rcTotal.y + rcTotal.height / 2 - rc.top() + this.nodeDistance / 2;
	                } // Move the entire branch


	                this.offsetBranch(tree, node, 0, offset);
	              } else {
	                var offset = 0;

	                if (node.assistantPosition === AssistantPosition.Left) {
	                  // An even node: place to the left of the center
	                  offset = rcTotal.x + rcTotal.width / 2 - rc.right() - this.nodeDistance / 2;
	                } else {
	                  // An odd node: place to the right of the center
	                  offset = rcTotal.x + rcTotal.width / 2 - rc.left() + this.nodeDistance / 2;
	                } // Move the entire branch


	                this.offsetBranch(tree, node, offset, 0);
	              }
	            } else {
	              if (node.parent) {
	                // The parent doesn't have subordinates. Place the current node relative
	                // to the previously laid out assistant nodes, if any
	                var previousLeft = undefined;
	                if (previousLefts.has(node.parent)) previousLeft = previousLefts.get(node.parent);
	                var previousRight = undefined;
	                if (previousRights.has(node.parent)) previousRight = previousRights.get(node.parent);

	                if (previousLeft || previousRight) {
	                  var nodeBounds = this.branchBounds(node);

	                  if (node.assistantPosition === AssistantPosition.Right) {
	                    if (previousRight) {
	                      // Align this node's branch with the previous right assistant
	                      var previousBounds = this.branchBounds(previousRight); // Align right/bottom or left/top sides

	                      if (this.isHorizontal()) {
	                        // Align top sides
	                        var offset = previousBounds.top() - nodeBounds.top();
	                        this.offsetBranch(tree, node, 0, offset);
	                      } else {
	                        // Align left sides
	                        var offset = previousBounds.left() - nodeBounds.left();
	                        this.offsetBranch(tree, node, offset, 0);
	                      }
	                    } else if (previousLeft) {
	                      // Place this node's branch to the side of the previous left assistant
	                      var previousBounds = this.branchBounds(previousLeft);

	                      if (this.isHorizontal()) {
	                        var offset = previousBounds.bottom() + this.nodeDistance - nodeBounds.top();
	                        this.offsetBranch(tree, node, 0, offset);
	                      } else {
	                        var offset = previousBounds.right() + this.nodeDistance - nodeBounds.left();
	                        this.offsetBranch(tree, node, offset, 0);
	                      }
	                    }
	                  } else {
	                    if (previousLeft) {
	                      // Align this node's branch with the previous left assistant
	                      var previousBounds = this.branchBounds(previousLeft); // Align right/bottom or left/top sides

	                      if (this.isHorizontal()) {
	                        // Align bottom sides
	                        var offset = previousBounds.bottom() - nodeBounds.bottom();
	                        this.offsetBranch(tree, node, 0, offset);
	                      } else {
	                        // Align right sides
	                        var offset = previousBounds.right() - nodeBounds.right();
	                        this.offsetBranch(tree, node, offset, 0);
	                      }
	                    } else if (previousRight) {
	                      // Place this node's branch to the side of the previous right assistant
	                      var previousBounds = this.branchBounds(previousRight);

	                      if (this.isHorizontal()) {
	                        var offset = previousBounds.top() - this.nodeDistance - nodeBounds.bottom();
	                        this.offsetBranch(tree, node, 0, offset);
	                      } else {
	                        var offset = previousBounds.left() - this.nodeDistance - nodeBounds.right();
	                        this.offsetBranch(tree, node, offset, 0);
	                      }
	                    }
	                  }
	                }
	              }
	            }
	          }

	          if (node.assistantType && this.enableAssistants) {
	            if (node.assistantPosition === AssistantPosition.Left) previousLefts.set(node.parent, node);else if (node.assistantPosition === AssistantPosition.Right) previousRights.set(node.parent, node);
	          }
	        } // Check if there is a need to offset branches


	        for (var j = 0; j < treeLevel.length - 1; j++) {
	          for (var k = j; k >= 0; k--) {
	            if (treeLevel[k].assistantType || treeLevel[j + 1].assistantType) continue;
	            var dist = this.branchDistance(tree, treeLevel[k], treeLevel[j + 1]);
	            var checkDistance = k != j;

	            if (checkDistance ? dist < this.nodeDistance : true) {
	              if (this.isHorizontal()) this.offsetBranch(tree, treeLevel[j + 1], 0, this.nodeDistance - dist);else this.offsetBranch(tree, treeLevel[j + 1], this.nodeDistance - dist, 0);
	            }
	          }
	        }
	      } // Arrange the levels


	      var iStart;
	      var iEnd;
	      var iGrow;

	      if (this.isStraight()) {
	        iStart = 0;
	        iEnd = tree.treeLevels.length;
	        iGrow = +1;
	      } else {
	        iStart = tree.treeLevels.length - 1;
	        iEnd = -1;
	        iGrow = -1;
	      }

	      var currentPos = 0;

	      for (var i = iStart; this.isStraight() ? i < iEnd : i > iEnd; i += iGrow) {
	        var maxSize = 0;
	        var treeLevel = tree.treeLevels[i];

	        for (var j = 0; j < treeLevel.length; j++) {
	          var node = treeLevel[j];
	          var size = 0;

	          if (this.isHorizontal()) {
	            size = node.width;
	            var xoff = 0;
	            if (this.direction == LayoutDirection.RightToLeft) xoff = levelSizes[i] - size;
	            node.x = currentPos + xoff + this.margins + node.width / 2;
	            node.y = node.y + this.margins;
	          } else {
	            size = node.height;
	            var yoff = 0;
	            if (this.direction == LayoutDirection.BottomToTop) yoff = levelSizes[i] - size;
	            node.x = node.x + this.margins;
	            node.y = currentPos + yoff + this.margins + node.height / 2;
	          }

	          maxSize = Math.max(maxSize, size);
	        }

	        currentPos += maxSize + this.levelDistance;
	      } // Offset the tree as though the root has persisted its position


	      if (this.keepRootPosition) {
	        var newRootX = root.x;
	        var newRootY = root.y;
	        var xoff = rootX - newRootX;
	        var yoff = rootY - newRootY;
	        this.offsetBranch(tree, root, xoff, yoff);
	      } // Apply link styles


	      if (this.linkType != TreeLayoutLinkType.Default) {
	        switch (this.linkType) {
	          case TreeLayoutLinkType.Straight:
	            {
	              switch (this.direction) {
	                case LayoutDirection.TopToBottom:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y + parent.height / 2
	                      }, {
	                        x: child.x,
	                        y: child.y - child.height / 2
	                      }]);
	                    });
	                    break;
	                  }

	                case LayoutDirection.BottomToTop:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x,
	                        y: parent.y - parent.height / 2
	                      }, {
	                        x: child.x,
	                        y: child.y + child.height / 2
	                      }]);
	                    });
	                    break;
	                  }

	                case LayoutDirection.LeftToRight:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x + parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x - child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                    break;
	                  }

	                case LayoutDirection.RightToLeft:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);
	                      th.assignPoints(e, [{
	                        x: parent.x - parent.width / 2,
	                        y: parent.y
	                      }, {
	                        x: child.x + child.width / 2,
	                        y: child.y
	                      }]);
	                    });
	                    break;
	                  }
	              }

	              break;
	            }

	          case TreeLayoutLinkType.Cascading:
	            {
	              // Assistant nodes are linked sideways
	              var enableAssistants = this.enableAssistants;
	              var halfDistance = this.levelDistance / 2;

	              switch (this.direction) {
	                case LayoutDirection.TopToBottom:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);

	                      if (enableAssistants && child.assistantType) {
	                        th.assignPoints(e, [{
	                          x: parent.x,
	                          y: parent.y + parent.height / 2
	                        }, {
	                          x: parent.x,
	                          y: child.y
	                        }, child.assistantPosition === AssistantPosition.Left ? {
	                          x: child.x + child.width / 2,
	                          y: child.y
	                        } : {
	                          x: child.x - child.width / 2,
	                          y: child.y
	                        }]);
	                      } else {
	                        th.assignPoints(e, [{
	                          x: parent.x,
	                          y: parent.y + parent.height / 2
	                        }, {
	                          x: parent.x,
	                          y: child.y - child.height / 2 - halfDistance
	                        }, {
	                          x: child.x,
	                          y: child.y - child.height / 2 - halfDistance
	                        }, {
	                          x: child.x,
	                          y: child.y - child.height / 2
	                        }]);
	                      }
	                    });
	                    break;
	                  }

	                case LayoutDirection.BottomToTop:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);

	                      if (enableAssistants && child.assistantType) {
	                        th.assignPoints(e, [{
	                          x: parent.x,
	                          y: parent.y - parent.height / 2
	                        }, {
	                          x: parent.x,
	                          y: child.y
	                        }, child.assistantPosition === AssistantPosition.Left ? {
	                          x: child.x + child.width / 2,
	                          y: child.y
	                        } : {
	                          x: child.x - child.width / 2,
	                          y: child.y
	                        }]);
	                      } else {
	                        th.assignPoints(e, [{
	                          x: parent.x,
	                          y: parent.y - parent.height / 2
	                        }, {
	                          x: parent.x,
	                          y: child.y + child.height / 2 + halfDistance
	                        }, {
	                          x: child.x,
	                          y: child.y + child.height / 2 + halfDistance
	                        }, {
	                          x: child.x,
	                          y: child.y + child.height / 2
	                        }]);
	                      }
	                    });
	                    break;
	                  }

	                case LayoutDirection.LeftToRight:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);

	                      if (enableAssistants && child.assistantType) {
	                        th.assignPoints(e, [{
	                          x: parent.x + parent.width / 2,
	                          y: parent.y
	                        }, {
	                          x: child.x,
	                          y: parent.y
	                        }, child.assistantPosition === AssistantPosition.Left ? {
	                          x: child.x,
	                          y: child.y + child.height / 2
	                        } : {
	                          x: child.x,
	                          y: child.y - child.height / 2
	                        }]);
	                      } else {
	                        th.assignPoints(e, [{
	                          x: parent.x + parent.width / 2,
	                          y: parent.y
	                        }, {
	                          x: child.x - child.width / 2 - halfDistance,
	                          y: parent.y
	                        }, {
	                          x: child.x - child.width / 2 - halfDistance,
	                          y: child.y
	                        }, {
	                          x: child.x - child.width / 2,
	                          y: child.y
	                        }]);
	                      }
	                    });
	                    break;
	                  }

	                case LayoutDirection.RightToLeft:
	                  {
	                    tree.edges.forEach(function (e) {
	                      var parent = th.parentNode(e);
	                      var child = th.childNode(e);

	                      if (enableAssistants && child.assistantType) {
	                        th.assignPoints(e, [{
	                          x: parent.x - parent.width / 2,
	                          y: parent.y
	                        }, {
	                          x: child.x,
	                          y: parent.y
	                        }, child.assistantPosition === AssistantPosition.Left ? {
	                          x: child.x,
	                          y: child.y + child.height / 2
	                        } : {
	                          x: child.x,
	                          y: child.y - child.height / 2
	                        }]);
	                      } else {
	                        th.assignPoints(e, [{
	                          x: parent.x - parent.width / 2,
	                          y: parent.y
	                        }, {
	                          x: child.x + child.width / 2 + halfDistance,
	                          y: parent.y
	                        }, {
	                          x: child.x + child.width / 2 + halfDistance,
	                          y: child.y
	                        }, {
	                          x: child.x + child.width / 2,
	                          y: child.y
	                        }]);
	                      }
	                    });
	                    break;
	                  }
	              }
	            }
	        }
	      }
	    } // Implementation

	    /**
	    * @private
	    */

	  }, {
	    key: "hasAssistants",
	    value: function hasAssistants(node, treeHelper) {
	      var childEdges = treeHelper.childEdges(node);

	      for (var i = 0; i < childEdges.length; i++) {
	        if (treeHelper.childNode(childEdges[i]).assistantType) return true;
	      }

	      return false;
	    }
	    /**
	    * Calculates the bounding rectangle of the tree branch defined by
	    * the specified node. The result is the smallest rectangle containing
	    * all children of the specified node and the node itself.
	    * @private
	    */

	  }, {
	    key: "branchBounds",
	    value: function branchBounds(root) {
	      var th = this.treeHelper;
	      var temp = [];
	      temp.push(root);
	      var visited = [];
	      var result;

	      while (temp.length > 0) {
	        var node = temp[0];
	        temp.splice(0, 1);
	        visited.push(node);
	        if (!result) result = drawing.Rect.fromVertex(node);else result = result.union(drawing.Rect.fromVertex(node));
	        var childEdges = th.childEdges(node);

	        for (var i = 0; i < childEdges.length; i++) {
	          var child = th.childNode(childEdges[i]);
	          if (!visited.includes(child)) temp.push(child);
	        }
	      }

	      return result;
	    }
	    /**
	    * Calculate the distance between the branches, whose 
	    * root nodes are specified as arguments.
	    * @private
	    *
	    * @param {Vertex} node1 The root node of the first branch.
	    * @param {Vertex} node2 The root note of the second branch.
	    * @returns {Number} The distance between the branches.
	    */

	  }, {
	    key: "branchDistance",
	    value: function branchDistance(tree, node1, node2) {
	      // Add the node offset to the distance received.
	      var dist = this.left(node2) - this.right(node1); // Enumerate the levels of the specified node's subtrees

	      var levels1 = new Map();
	      var levels2 = new Map();
	      enumerateLevels(tree, node1, levels1);
	      enumerateLevels(tree, node2, levels2); // Calculate the per-level distance

	      var keys = _toConsumableArray(levels1.keys());

	      for (var i = 0; i < keys.length; i++) {
	        var levelIndex = keys[i];
	        if (!levels2.has(levelIndex)) continue;
	        var level1 = levels1.get(levelIndex);
	        var level2 = levels2.get(levelIndex);
	        var r = 0;

	        for (var j = 0; j < level1.length; j++) {
	          r = Math.max(r, this.right(level1[j]));
	        }

	        var l = Number.MAX_VALUE;

	        for (var j = 0; j < level2.length; j++) {
	          l = Math.min(l, this.left(level2[j]));
	        }

	        if (l - r < dist && level1.length > 0 && level2.length > 0) dist = l - r;
	      }

	      return dist;
	    }
	  }, {
	    key: "right",
	    value: function right(vertex) {
	      if (this.isHorizontal()) return vertex.y + vertex.height / 2;else return vertex.x + vertex.width / 2;
	    }
	  }, {
	    key: "left",
	    value: function left(vertex) {
	      if (this.isHorizontal()) return vertex.y - vertex.height / 2;else return vertex.x - vertex.width / 2;
	    }
	    /**
	    * Offset a branch of the tree with the specified values.
	    * @private
	    *
	    * @param {Vertex} nodeFrom The root node of the branch to offset.
	    * @param {Number} xoff The x-axis offset.
	    * @param {Number} yoff The y-axis offset.
	    */

	  }, {
	    key: "offsetBranch",
	    value: function offsetBranch(tree, nodeFrom, xoff, yoff) {
	      if (!xoff && !yoff) return;

	      var offsetFunc = function offsetFunc(node, params) {
	        node.x += params[0];
	        node.y += params[1];
	      };

	      walk(tree, nodeFrom, offsetFunc, [xoff, yoff]);
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "isHorizontal",
	    value: function isHorizontal() {
	      return this.direction == LayoutDirection.LeftToRight || this.direction == LayoutDirection.RightToLeft;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "isStraight",
	    value: function isStraight() {
	      return this.direction == LayoutDirection.LeftToRight || this.direction == LayoutDirection.TopToBottom;
	    }
	    /**
	    * @private
	    */

	  }, {
	    key: "intDiv",
	    value: function intDiv(numerator, denominator) {
	      return (numerator - numerator % denominator) / denominator;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	       * Gets or sets the space to leave between adjacent levels of the tree.
	       * @type {Number}
	       * @summary The space to leave between adjacent levels of the tree.
	       */

	  }, {
	    key: "levelDistance",
	    get: function get() {
	      return this._levelDistance;
	    },
	    set: function set(value) {
	      this._levelDistance = value;
	    }
	    /**
	    * Gets or sets the space to leave between adjacent nodes on the same level.
	    * @type {Number}
	       * @summary The space to leave between adjacent nodes on the same level.
	    */

	  }, {
	    key: "nodeDistance",
	    get: function get() {
	      return this._nodeDistance;
	    },
	    set: function set(value) {
	      this._nodeDistance = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to keep the root node at its original position.
	    * @type {Boolean}
	       * @summary true if the root node should be kept at its original position, or false otherwise.
	    */

	  }, {
	    key: "keepRootPosition",
	    get: function get() {
	      return this._keepRootPosition;
	    },
	    set: function set(value) {
	      this._keepRootPosition = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {LayoutDirection}
	    * @summary A member of the LayoutDirection enumeration.
	    */

	  }, {
	    key: "direction",
	    get: function get() {
	      return this._direction;
	    },
	    set: function set(value) {
	      this._direction = value;
	    }
	    /**
	    * Gets or sets the type of the links in the arranged tree.
	    * @type {TreeLayoutLinkType}
	       * @summary A member of the TreeLayoutLinkType enumeration.
	    */

	  }, {
	    key: "linkType",
	    get: function get() {
	      return this._linkType;
	    },
	    set: function set(value) {
	      this._linkType = value;
	    }
	    /**
	    * Gets or sets a value indicating how to align links to the anchor points of nodes.
	    * @type {Anchoring}
	       * @summary A member of the Anchoring enumeration.
	    */

	  }, {
	    key: "anchoring",
	    get: function get() {
	      return this._anchoring;
	    },
	    set: function set(value) {
	      this._anchoring = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to treat each Group of nodes as a single vertex in the arranged graph.
	    * @type {Boolean}
	       * @summary true if each Group of nodes should be treated as a single vertex in the arranged graph, or false otherwise.
	    */

	  }, {
	    key: "keepGroupLayout",
	    get: function get() {
	      return this._keepGroupLayout;
	    },
	    set: function set(value) {
	      this._keepGroupLayout = value;
	    }
	    /**
	    * Gets or sets a value Indicating whether the "assistant" trait is regarded when performing the layout.
	    * @type {Boolean}
	       * @summary true if the "assistant" trait is regarded when performing the layout, or false otherwise.
	    */

	  }, {
	    key: "enableAssistants",
	    get: function get() {
	      return this._enableAssistants;
	    },
	    set: function set(value) {
	      this._enableAssistants = value;
	    }
	    /**
	    * Gets or sets a value indicating whether the "assistant" nodes on the same side of a single parent
	    * are arranged as close to each other as possible.
	    * @type {Boolean}
	       * @summary true if the "assistant" nodes on the same side of a single parent
	    * are arranged as close to each other as possible, or false otherwise.
	    */

	  }, {
	    key: "compactAssistants",
	    get: function get() {
	      return this._compactAssistants;
	    },
	    set: function set(value) {
	      this._compactAssistants = value;
	    }
	    /**
	    * Gets or sets a value indicating how multiple independent graphs in the diagram should be positioned relatively to each other.
	    * @type {MultipleGraphsPlacement}
	       * @summary A member of the MultipleGraphsPlacement enumeration.
	    */

	  }, {
	    key: "multipleGraphsPlacement",
	    get: function get() {
	      return this._multipleGraphsPlacement;
	    },
	    set: function set(value) {
	      this._multipleGraphsPlacement = value;
	    }
	    /**
	    * Gets or sets a value indicating the link direction that relates parent nodes to child nodes.
	    * @type {Boolean}
	       * @summary true to indicate reversed direction (links point to parent nodes), or false otherwise.
	    */

	  }, {
	    key: "reversedLinks",
	    get: function get() {
	      return this._reversedLinks;
	    },
	    set: function set(value) {
	      this._reversedLinks = value;
	    }
	  }]);

	  return TreeLayout;
	}(Layout);
	/**
	* Enumerates the subnodes of the specified node and adds them to 
	* the specified list, sorted by their level.
	* @private
	*/

	function enumerateLevels(tree, node, levels) {
	  var levelIndex = node.level;
	  var level = null;

	  if (levels.has(levelIndex)) {
	    level = levels.get(levelIndex);
	  } else {
	    level = [];
	    levels.set(levelIndex, level);
	  }

	  level.push(node); // Recurse

	  tree.childrenOf(node).forEach(function (child) {
	    enumerateLevels(tree, child, levels);
	  });
	}
	/**
	* @private
	*/


	function walk(tree, node, func, params) {
	  func.call(this, node, params);
	  var children = tree.childrenOf(node);
	  children.forEach(function (child) {
	    walk(tree, child, func, params);
	  });
	}

	/**
	* @class Performs tree-map layout on a graph.
	* @augments Layout
	*/

	var TreeMapLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(TreeMapLayout, _Layout);

	  var _super = _createSuper(TreeMapLayout);

	  /**
	  * Initializes a new instance of the TreeMapLayout class.
	  * @constructor
	  */
	  function TreeMapLayout() {
	    var _this;

	    _classCallCheck(this, TreeMapLayout);

	    _this = _super.call(this);
	    /**
	    * The orientation of the arranged graph.
	    */

	    _this.orientation = Orientation.Vertical;
	    /**
	    * Indicates whether the layout should attempt to keep the dimension ratio of nodes closer to 1.
	    */

	    _this.squarify = true;
	    /**
	    * The distance between adjacent nodes.
	    */

	    _this.padding = 1;
	    /**
	    * The rectangle in which the layout will try to arrange nodes.
	    */

	    _this.layoutArea = null;
	    /**
	    * The padding inside containers.
	    */

	    _this.containerPadding = 0;
	    _this.minNodeSize = 1;
	    return _this;
	  }

	  _createClass(TreeMapLayout, [{
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "setsLinkPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresConnectedGraph",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresSimpleGraph",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "requiresHierarchyInfo",
	    get: function get() {
	      return true;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      if (this.layoutArea == null) this.layoutArea = graph.layoutArea;
	      var roots = [];
	      this.weights = new Map();
	      var totalWeight = 0;
	      graph.vertices.forEach(function (vertex) {
	        if (vertex.master == null) {
	          totalWeight += this.calcWeights(vertex);
	          roots.push(vertex);
	        }
	      }, this);
	      if (this.squarify) this.arrangeSquare(roots, this.layoutArea, [], totalWeight);else this.arrangeSiblings(roots, this.layoutArea, this.orientation == Orientation.Horizontal, totalWeight);
	    }
	  }, {
	    key: "arrangeSquare",
	    value: function arrangeSquare(nodes, layoutArea, row, parentWeight) {
	      var children = nodes.slice();
	      var weights = this.weights;
	      children.sort(function (n1, n2) {
	        return weights.get(n2) - weights.get(n1);
	      });
	      this.doSquarify(children, layoutArea, row, parentWeight);
	    }
	  }, {
	    key: "doSquarify",
	    value: function doSquarify(children, layoutArea, row, parentWeight) {
	      var horizontal = layoutArea.width > layoutArea.height;
	      var sideLen = Math.min(layoutArea.width, layoutArea.height);
	      var ratio1 = 0,
	          ratio2 = 0;
	      var row2 = row.slice();

	      if (children.length > 0) {
	        var node = children[0];
	        row2.push(node);
	        var area = layoutArea.width * layoutArea.height;
	        ratio1 = this.evalRatio(row, sideLen, area * this.weight(row) / parentWeight);
	        ratio2 = this.evalRatio(row2, sideLen, area * this.weight(row2) / parentWeight);
	      }

	      if (children.length > 0 && (ratio1 == 0 || ratio1 >= ratio2)) {
	        children.shift();
	        this.doSquarify(children, layoutArea, row2, parentWeight);
	      } else {
	        var len = this.layoutRow(layoutArea, row, !horizontal, parentWeight);
	        parentWeight -= this.weight(row);

	        if (horizontal) {
	          layoutArea.x += len;
	          layoutArea.width -= len;
	        } else {
	          layoutArea.y += len;
	          layoutArea.height -= len;
	        }

	        if (children.length > 0) this.doSquarify(children, layoutArea, [], parentWeight);
	      }
	    }
	  }, {
	    key: "weight",
	    value: function weight(row) {
	      var total = 0;
	      row.forEach(function (node) {
	        total += this.weights.get(node);
	      }, this);
	      return total;
	    }
	  }, {
	    key: "subtractPadding",
	    value: function subtractPadding(rect) {
	      var hp = -this.padding / 2;
	      rect = rect.inflate(hp);
	      var mm = this.minNodeSize;
	      if (rect.width < mm) rect.width = mm;
	      if (rect.height < mm) rect.height = mm;
	    }
	  }, {
	    key: "layoutRow",
	    value: function layoutRow(layoutArea, row, horizontal, parentWeight) {
	      var parentArea = layoutArea.width * layoutArea.height;
	      var sideLen = horizontal ? layoutArea.width : layoutArea.height;
	      var total = 0;
	      row.forEach(function (node) {
	        total += this.weights.get(node);
	      }, this);
	      var rowArea = parentArea * total / parentWeight;
	      var len = rowArea / sideLen;
	      var pos = horizontal ? layoutArea.x : layoutArea.y;
	      row.forEach(function (node) {
	        var weight = this.weights.get(node);
	        var bounds = horizontal ? new drawing.Rect(pos, layoutArea.y, rowArea * weight / total / len, len) : new drawing.Rect(layoutArea.x, pos, len, rowArea * weight / total / len);
	        this.subtractPadding(bounds);
	        setBounds(node, bounds);
	        pos += rowArea * weight / total / len;

	        if (node.subordinates != null) {
	          var children = node.subordinates.slice();
	          var childArea = this.layOutArea(node);
	          this.subtractPadding(childArea);
	          this.arrangeSquare(children, childArea, [], weight);
	        }
	      }, this);
	      return len;
	    }
	  }, {
	    key: "arrangeSiblings",
	    value: function arrangeSiblings(nodes, layoutArea, horizontal, totalWeight) {
	      var pos = horizontal ? layoutArea.x : layoutArea.y;
	      var length = horizontal ? layoutArea.width : layoutArea.height;
	      nodes.forEach(function (node) {
	        var nodeSize = length * this.weights.get(node) / totalWeight;
	        var bounds = horizontal ? new drawing.Rect(pos, layoutArea.y, nodeSize, layoutArea.height) : new drawing.Rect(layoutArea.x, pos, layoutArea.width, nodeSize);
	        this.subtractPadding(bounds);
	        setBounds(node, bounds);

	        if (node.subordinates != null) {
	          var children = node.subordinates.slice();
	          var childArea = this.layOutArea(node);
	          this.subtractPadding(childArea);
	          this.arrangeSiblings(children, childArea, !horizontal, this.weights.get(node));
	        }

	        pos += nodeSize;
	      }, this);
	    }
	  }, {
	    key: "evalRatio",
	    value: function evalRatio(row, sideLen, rowArea) {
	      var worst = 0;
	      var total = 0;
	      row.forEach(function (node) {
	        var weight = this.weights.get(node);
	        total += weight;
	      }, this);
	      row.forEach(function (node) {
	        var weight = this.weights.get(node);
	        var area = rowArea * weight / total;
	        worst = Math.max(worst, Math.max(sideLen * sideLen * area / (rowArea * rowArea), rowArea * rowArea / (sideLen * sideLen * area)));
	      }, this);
	      return worst;
	    }
	  }, {
	    key: "calcWeights",
	    value: function calcWeights(root) {
	      if (this.weights.has(root)) return this.weights.get(root);

	      if (root.subordinates == null) {
	        this.weights.set(root, root.weight);
	        return root.weight;
	      }

	      var weight = 0;
	      root.subordinates.forEach(function (child) {
	        weight += this.calcWeights(child);
	      }, this);
	      this.weights.set(root, weight);
	      return weight;
	    }
	  }, {
	    key: "layOutArea",
	    value: function layOutArea(node) {
	      var la = drawing.Rect.fromVertex(node);

	      if (node.headerSize) {
	        var headerSize = node.headerSize;

	        if (headerSize < la.height) {
	          la.y += headerSize;
	          la.height -= headerSize;
	        } else {
	          la.y += la.height / 2;
	          la.height /= 2;
	        }
	      }

	      if (node.subordinates != null) return la.inflate(-this.containerPadding);
	      return la;
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {Orientation}
	       * @summary A member of the Orientation enumeration.
	    */

	  }, {
	    key: "orientation",
	    get: function get() {
	      return this._orientation;
	    },
	    set: function set(value) {
	      this._orientation = value;
	    }
	    /**
	    * Gets or sets a value indicating whether the layout should attempt to keep the dimension ratio of nodes closer to 1.
	    * @type {Boolean}
	       * @summary true if the layout should attempt to keep the dimension ratio of nodes closer to 1, or false otherwise.
	    */

	  }, {
	    key: "squarify",
	    get: function get() {
	      return this._squarify;
	    },
	    set: function set(value) {
	      this._squarify = value;
	    }
	    /**
	    * Gets or sets the distance between adjacent nodes.
	    * @type {Number}
	       * @summary The distance between adjacent nodes.
	    */

	  }, {
	    key: "padding",
	    get: function get() {
	      return this._padding;
	    },
	    set: function set(value) {
	      this._padding = value;
	    }
	    /**
	    * Gets or sets the rectangle in which the layout will try to arrange nodes.
	    * @type {Rect}
	       * @summary The rectangle in which the layout will try to arrange nodes.
	    */

	  }, {
	    key: "layoutArea",
	    get: function get() {
	      return this._layoutArea;
	    },
	    set: function set(value) {
	      this._layoutArea = value;
	    }
	    /**
	    * Gets or sets the padding inside containers.
	    * @type {Number}
	       * @summary The padding inside containers.
	    */

	  }, {
	    key: "containerPadding",
	    get: function get() {
	      return this._containerPadding;
	    },
	    set: function set(value) {
	      this._containerPadding = value;
	    }
	  }]);

	  return TreeMapLayout;
	}(Layout);

	function setBounds(vertex, rect) {
	  var c = rect.center();
	  vertex.x = c.x;
	  vertex.y = c.y;
	  vertex.width = rect.width;
	  vertex.height = rect.height;
	}

	var DrawingGrid = /*#__PURE__*/function () {
	  function DrawingGrid(graph, vertexPoints, edgePoints) {
	    _classCallCheck(this, DrawingGrid);

	    this.graph = graph;
	    this.vertexPoints = vertexPoints;
	    this.edgePoints = edgePoints;
	    this.cells = new DrawingGrid.PointMap();
	    this.bounds = new DrawingGrid.Rectangle(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER, Number.MIN_SAFE_INTEGER);

	    var _iterator = _createForOfIteratorHelper(graph.vertices),
	        _step;

	    try {
	      for (_iterator.s(); !(_step = _iterator.n()).done;) {
	        var v = _step.value;
	        var p = vertexPoints.get(v);
	        this.updateBounds(p);
	        this.getCell(p.x, p.y).add(v);
	      }
	    } catch (err) {
	      _iterator.e(err);
	    } finally {
	      _iterator.f();
	    }

	    var _iterator2 = _createForOfIteratorHelper(graph.edges),
	        _step2;

	    try {
	      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	        var e = _step2.value;
	        var points = edgePoints.get(e);
	        this.normalizePath(points, e, false);
	        this.updateBoundsFromPoints(points);
	        var prevPoint = points[0];

	        for (var i = 1; i < points.length - 1; ++i) {
	          var point = points[i];
	          if (point.equals(prevPoint)) continue;
	          this.getCell(point.x, point.y).add(new DrawingGrid.Bend(e));
	          prevPoint = point;
	        }
	      }
	    } catch (err) {
	      _iterator2.e(err);
	    } finally {
	      _iterator2.f();
	    }

	    this.columnWidths = new Map();

	    for (var c = this.bounds.left; c <= this.bounds.right; ++c) {
	      this.columnWidths.set(c, 1);
	    }

	    this.rowHeights = new Map();

	    for (var r = this.bounds.top; r <= this.bounds.bottom; ++r) {
	      this.rowHeights.set(r, 1);
	    }
	  }

	  _createClass(DrawingGrid, [{
	    key: "setCellDimensions",
	    value: function setCellDimensions(vertexSize, padding, edgeCellSize) {
	      this.minWidth = new Map();
	      this.maxWidth = new Map();
	      this.minHeight = new Map();
	      this.maxHeight = new Map();

	      var _iterator3 = _createForOfIteratorHelper(this.graph.vertices),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var v = _step3.value;
	          var vs = vertexSize(v);
	          var cp = this.vertexPoints.get(v);
	          this.minWidth.set(cp.x, this.minWidth.has(cp.x) ? Math.min(this.minWidth.get(cp.x), vs.width) : vs.width);
	          this.maxWidth.set(cp.x, this.maxWidth.has(cp.x) ? Math.max(this.maxWidth.get(cp.x), vs.width) : vs.width);
	          this.minHeight.set(cp.y, this.minHeight.has(cp.y) ? Math.min(this.minHeight.get(cp.y), vs.height) : vs.height);
	          this.maxHeight.set(cp.y, this.maxHeight.has(cp.y) ? Math.max(this.maxHeight.get(cp.y), vs.height) : vs.height);
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      this.columnPositions = new Map();
	      this.rowPositions = new Map();
	      var x = 0;

	      for (var c = this.bounds.left; c <= this.bounds.right; ++c) {
	        var w = this.maxWidth.has(c) ? this.maxWidth.get(c) + padding : this.columnWidths.get(c) * edgeCellSize;
	        x += w;
	        this.columnPositions.set(c, x - w / 2);
	      }

	      var y = 0;

	      for (var r = this.bounds.top; r <= this.bounds.bottom; ++r) {
	        var h = this.maxHeight.has(r) ? this.maxHeight.get(r) + padding : this.rowHeights.get(r) * edgeCellSize;
	        y += h;
	        this.rowPositions.set(r, y - h / 2);
	      }
	    }
	  }, {
	    key: "getPosition",
	    value: function getPosition(point) {
	      return new drawing.Point(this.columnPositions.get(point.x), this.rowPositions.get(point.y));
	    }
	  }, {
	    key: "getEdgePointPosition",
	    value: function getEdgePointPosition(point, edge, width, height) {
	      if (this.horizontalEdges == null) return this.getPosition(point);
	      var result = new drawing.Point(this.columnPositions.get(point.x), this.rowPositions.get(point.y));
	      var bend = null;

	      if (this.cells.has(point)) {
	        var cell = this.cells.get(point);
	        bend = cell.getEdgeBend(edge);
	      }

	      if (this.minWidth.has(point.x)) width = this.minWidth.get(point.x);
	      if (this.minHeight.has(point.y)) height = this.minHeight.get(point.y);

	      if (bend != null) {
	        var laneWidth = width / bend.maxVNeighbors;
	        result.x = result.x - width / 2 + (0.5 + bend.verticalLane) * laneWidth;
	        var laneHeight = height / bend.maxHNeighbors;
	        result.y = result.y - height / 2 + (0.5 + bend.horizontalLane) * laneHeight;
	      } else {
	        var hlane = -1,
	            vlane = -1;
	        var hneighbors = {
	          val: -1
	        },
	            vneighbors = {
	          val: -1
	        };
	        var np = new drawing.Point(point.x - 1, point.y);

	        if (this.cells.has(np)) {
	          var _cell = this.cells.get(np);

	          hlane = _cell.getEdgeLane(edge, true, hneighbors);
	        }

	        if (hlane == -1) {
	          np = new drawing.Point(point.x + 1, point.y);

	          if (this.cells.has(np)) {
	            var _cell2 = this.cells.get(np);

	            hlane = _cell2.getEdgeLane(edge, true, hneighbors);
	          }
	        }

	        np = new drawing.Point(point.x, point.y - 1);

	        if (this.cells.has(np)) {
	          var _cell3 = this.cells.get(np);

	          vlane = _cell3.getEdgeLane(edge, false, vneighbors);
	        }

	        if (vlane == -1) {
	          np = new drawing.Point(point.x, point.y + 1);

	          if (this.cells.has(np)) {
	            var _cell4 = this.cells.get(np);

	            vlane = _cell4.getEdgeLane(edge, false, vneighbors);
	          }
	        }

	        if (vlane != -1) {
	          var _laneWidth = width / vneighbors.val;

	          result.x = result.x - width / 2 + (0.5 + vlane) * _laneWidth;
	        }

	        if (hlane != -1) {
	          var _laneHeight = height / hneighbors.val;

	          result.y = result.y - height / 2 + (0.5 + hlane) * _laneHeight;
	        }
	      }

	      return result;
	    }
	  }, {
	    key: "updateBounds",
	    value: function updateBounds(point) {
	      this.bounds.left = Math.min(this.bounds.left, point.x);
	      this.bounds.top = Math.min(this.bounds.top, point.y);
	      this.bounds.right = Math.max(this.bounds.right, point.x);
	      this.bounds.bottom = Math.max(this.bounds.bottom, point.y);
	    }
	  }, {
	    key: "updateBoundsFromPoints",
	    value: function updateBoundsFromPoints(points) {
	      var _iterator4 = _createForOfIteratorHelper(points),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var point = _step4.value;
	          this.updateBounds(point);
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }
	    }
	  }, {
	    key: "refine",
	    value: function refine(iterations) {
	      this.refineCacheEdges();

	      for (var i = 0; i < iterations; i++) {
	        this.refineDegreeOneVertices();
	        this.refineUTurns();
	        this.removeRedundantBends();
	      }

	      this.removeUnusedRows();
	      this.removeUnusedColumns();
	      this.setApartOverlappingEdges();
	    }
	  }, {
	    key: "refineSpace",
	    value: function refineSpace() {
	      this.removeUnusedRows();
	      this.removeUnusedColumns();
	    }
	  }, {
	    key: "refineCacheEdges",
	    value: function refineCacheEdges() {
	      var _iterator5 = _createForOfIteratorHelper(this.graph.edges),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var e = _step5.value;
	          var points = this.edgePoints.get(e);

	          for (var i = 0; i < points.length - 1; i++) {
	            var ss = points[i];
	            var se = points[i + 1];
	            var dx = se.x - ss.x;
	            if (dx != 0) dx /= Math.abs(dx);
	            var dy = se.y - ss.y;
	            if (dy != 0) dy /= Math.abs(dy);
	            var segment = new DrawingGrid.EdgeSegment(e, dx, dy);

	            for (var p = ss; !p.equals(se); p = new drawing.Point(p.x + dx, p.y + dy)) {
	              if (!p.equals(ss) && !p.equals(se)) this.getCell(p.x, p.y).add(segment);
	            }
	          }
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }
	    }
	  }, {
	    key: "refineDegreeOneVertices",
	    value: function refineDegreeOneVertices() {
	      var _iterator6 = _createForOfIteratorHelper(this.graph.vertices),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var v = _step6.value;

	          if (v.degree() == 1) {
	            var vPoint = this.vertexPoints.get(v);
	            var vCell = this.cells.get(vPoint);
	            var e = v.edges[0];
	            var o = e.getOtherEnd(v);
	            var oPoint = this.vertexPoints.get(o);
	            var points = this.edgePoints.get(e);
	            var start = e.origin == o ? 0 : points.length - 1;
	            var end = e.origin == o ? points.length - 1 : 0;
	            var step = e.origin == o ? +1 : -1;
	            var removeStart = -1,
	                removeCount = -1,
	                replaceIndex = -1;
	            var replacePoint = new drawing.Point(0, 0);

	            for (var i = start; i != end; i += step) {
	              var ss = points[i];
	              var se = points[i + step];
	              var dx = se.x - ss.x;
	              if (dx != 0) dx /= Math.abs(dx);
	              var dy = se.y - ss.y;
	              if (dy != 0) dy /= Math.abs(dy);

	              for (var p = ss; !p.equals(se); p = new drawing.Point(p.x + dx, p.y + dy)) {
	                if (p.equals(vPoint) || p.equals(oPoint)) continue;
	                if (!this.cells.has(p)) continue;
	                var cell = this.cells.get(p);

	                if (vCell == null) {
	                  this.removeFromCell(cell, p, e, dy == 0);
	                } else {
	                  if (cell.content.length == 1) {
	                    // only this edge passes through the grid piece
	                    collections.Utils.remove(vCell.content, v);
	                    if (vCell.content.length == 0) this.cells.delete(vPoint);
	                    vCell = null;
	                    cell.content.length = 0;
	                    cell.add(v);
	                    this.vertexPoints.set(v, p);
	                    replaceIndex = i + step;
	                    replacePoint = p;

	                    if (step == +1) {
	                      removeStart = i + 2;
	                      removeCount = points.length - i - 2;
	                    } else if (step == -1) {
	                      removeStart = 0;
	                      removeCount = i - 1;
	                    }
	                  }
	                }
	              }
	            }

	            if (removeStart != -1) {
	              points[replaceIndex] = replacePoint;
	              points.splice(removeStart, removeCount);
	            }
	          }
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }
	    }
	  }, {
	    key: "removeUnusedRows",
	    value: function removeUnusedRows() {
	      for (var r = this.bounds.top; r <= this.bounds.bottom; ++r) {
	        var unused = true;

	        for (var c = this.bounds.left; c <= this.bounds.right; ++c) {
	          var p = new drawing.Point(c, r);

	          if (this.cells.has(p)) {
	            var cell = this.cells.get(p);

	            if (cell.containsVertexOrBend()) {
	              unused = false;
	              break;
	            }
	          }
	        }

	        if (unused) this.rowHeights.set(r, 0);
	      }
	    }
	  }, {
	    key: "removeUnusedColumns",
	    value: function removeUnusedColumns() {
	      for (var c = this.bounds.left; c <= this.bounds.right; ++c) {
	        var unused = true;

	        for (var r = this.bounds.top; r <= this.bounds.bottom; ++r) {
	          var p = new drawing.Point(c, r);

	          if (this.cells.has(p)) {
	            var cell = this.cells.get(p);

	            if (cell.containsVertexOrBend()) {
	              unused = false;
	              break;
	            }
	          }
	        }

	        if (unused) this.columnWidths.set(c, 0);
	      }
	    }
	  }, {
	    key: "removeFromCell",
	    value: function removeFromCell(cell, p, edge, horizontal) {
	      cell.removeEdgeOrBend(edge, horizontal);
	      if (cell.content.length == 0) this.cells.delete(p);
	    }
	  }, {
	    key: "refineUTurns",
	    value: function refineUTurns() {
	      var _iterator7 = _createForOfIteratorHelper(this.graph.edges),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var e = _step7.value;
	          //Debug.WriteLine(e.index.ToString());
	          var path = this.edgePoints.get(e);
	          if (path.length < 4) continue;

	          for (var i = 0; i <= path.length - 4; ++i) {
	            var p1 = path[i];
	            var p2 = path[i + 1];
	            var p3 = path[i + 2];
	            var p4 = path[i + 3];
	            var dx1 = p1.x - p2.x;
	            var dx2 = p2.x - p3.x;
	            var dx3 = p3.x - p4.x;
	            var dy1 = p1.y - p2.y;
	            var dy3 = p3.y - p4.y;

	            if (dx1 * dx3 < 0 || dy1 * dy3 < 0) {
	              var armDist1 = p1.manhDistance(p2);
	              var armDist2 = p4.manhDistance(p3);
	              var ss = armDist1 < armDist2 ? p1 : p4;
	              var ls = armDist1 < armDist2 ? p4 : p1;
	              var se = armDist1 < armDist2 ? p2 : p3;
	              var cd = armDist1 < armDist2 ? p3 : p2;
	              var sai = armDist1 < armDist2 ? i + 1 : i + 2;
	              var lai = armDist1 < armDist2 ? i + 2 : i + 1;
	              var dx = p2.x - p1.x;
	              if (dx != 0) dx /= Math.abs(dx);
	              var dy = p2.y - p1.y;
	              if (dy != 0) dy /= Math.abs(dy);
	              var cx = cd.x - se.x;
	              if (cx != 0) cx /= Math.abs(cx);
	              var cy = cd.y - se.y;
	              if (cy != 0) cy /= Math.abs(cy);
	              var cl = se.manhDistance(cd); // check if this is a loop

	              var css = cx == 0 ? new drawing.Point(ss.x, ls.y) : new drawing.Point(ls.x, ss.y);

	              if (this.edgeContainsRange(e, ss, false, css, true)) {
	                this.removeSegmentsFromRange(e, css, true, cd, false);
	                this.removeSegmentsFromRange(e, cd, true, se, false);
	                this.removeSegmentsFromRange(e, se, true, ss, false);
	                this.removeSegmentsFromRange(e, ss, true, css, true);
	                this.getCell(css.x, css.y).add(new DrawingGrid.Bend(e));
	                path.splice(i + 1, 2);
	                if (sai < lai) path[i] = css;else path[i + 1] = css;
	                i--;
	                continue;
	              }

	              for (var p = ss; !p.equals(se); p = new drawing.Point(p.x + dx, p.y + dy)) {
	                var cr = p;
	                var unused = true;

	                for (var j = 1; j < cl; ++j) {
	                  cr = new drawing.Point(cr.x + cx, cr.y + cy);

	                  if (this.cells.has(cr)) {
	                    var cell = this.cells.get(cr);

	                    if (cell.containsVertexOrBend()) {
	                      unused = false;
	                      break;
	                    }
	                  }
	                }

	                if (unused) {
	                  var toRemove = se;

	                  for (var _j = 0; _j <= cl; ++_j) {
	                    if (this.cells.has(toRemove)) this.removeFromCell(this.cells.get(toRemove), toRemove, e, cy == 0);
	                    toRemove = new drawing.Point(toRemove.x + cx, toRemove.y + cy);
	                  }

	                  for (var ap = p; !ap.equals(se); ap = new drawing.Point(ap.x + dx, ap.y + dy)) {
	                    var sp = dx2 == 0 ? new drawing.Point(ap.x, cd.y) : new drawing.Point(cd.x, ap.y);
	                    if (this.cells.has(ap)) this.removeFromCell(this.cells.get(ap), ap, e, dy == 0);
	                    if (this.cells.has(sp)) this.removeFromCell(this.cells.get(sp), sp, e, dy == 0);
	                  }

	                  var removes = true;

	                  if (!p.equals(ss)) {
	                    this.getCell(p.x, p.y).add(new DrawingGrid.Bend(e));
	                    path[sai] = p;
	                    removes = false;
	                  }

	                  var sp2 = dx2 == 0 ? new drawing.Point(p.x, cd.y) : new drawing.Point(cd.x, p.y);
	                  var removel = true;

	                  if (!sp2.equals(ls)) {
	                    this.getCell(sp2.x, sp2.y).add(new DrawingGrid.Bend(e));
	                    path[lai] = sp2;
	                    removel = false;
	                  }

	                  if (lai > sai) {
	                    if (removel) path.splice(lai, 1);
	                    if (removes) path.splice(sai, 1);
	                  } else {
	                    if (removes) path.splice(sai, 1);
	                    if (removel) path.splice(lai, 1);
	                  }

	                  var ep = p;
	                  var segment = new DrawingGrid.EdgeSegment(e, cx, cy);

	                  for (var _j2 = 1; _j2 < cl; ++_j2) {
	                    ep = new drawing.Point(ep.x + cx, ep.y + cy);
	                    this.getCell(ep.x, ep.y).add(segment);
	                  }

	                  if (removes || removel) {
	                    i = -1;
	                    this.normalizePath(path, e, true);
	                  }

	                  break;
	                }
	              }
	            }
	          }
	        }
	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }
	    }
	  }, {
	    key: "removeRedundantBends",
	    value: function removeRedundantBends() {
	      var _iterator8 = _createForOfIteratorHelper(this.graph.edges),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var e = _step8.value;
	          var path = this.edgePoints.get(e);
	          if (path.length < 4) continue;

	          for (var i = 0; i <= path.length - 4; ++i) {
	            var p1 = path[i];
	            var p2 = path[i + 1];
	            var p3 = path[i + 2];
	            var p4 = path[i + 3];
	            var dx1 = p1.x - p2.x;
	            var dx3 = p3.x - p4.x;
	            var dy1 = p1.y - p2.y;
	            var dy3 = p3.y - p4.y;

	            if (dx1 * dx3 > 0 || dy1 * dy3 > 0) {
	              var dx = p2.x - p1.x;
	              if (dx != 0) dx /= Math.abs(dx);
	              var dy = p2.y - p1.y;
	              if (dy != 0) dy /= Math.abs(dy);
	              var newBend = dx != 0 ? new drawing.Point(p4.x, p1.y) : new drawing.Point(p1.x, p4.y);
	              var cx = p4.x - newBend.x;
	              if (cx != 0) cx /= Math.abs(cx);
	              var cy = p4.y - newBend.y;
	              if (cy != 0) cy /= Math.abs(cy);
	              var unused = true;

	              for (var p = new drawing.Point(p2.x + dx, p2.y + dy); !p.equals(newBend); p = new drawing.Point(p.x + dx, p.y + dy)) {
	                if (this.cells.has(p)) {
	                  var cell = this.cells.get(p);

	                  if (cell.containsVertexOrBend()) {
	                    unused = false;
	                    break;
	                  }
	                }
	              }

	              if (unused) {
	                for (var _p = newBend; !_p.equals(p4); _p = new drawing.Point(_p.x + cx, _p.y + cy)) {
	                  if (this.cells.has(_p)) {
	                    var _cell5 = this.cells.get(_p);

	                    if (_cell5.containsVertexOrBend()) {
	                      unused = false;
	                      break;
	                    }
	                  }
	                }
	              }

	              if (unused) {
	                for (var toRemove = new drawing.Point(p1.x + dx, p1.y + dy); !toRemove.equals(p2); toRemove = new drawing.Point(toRemove.x + dx, toRemove.y + dy)) {
	                  if (this.cells.has(toRemove)) this.removeFromCell(this.cells.get(toRemove), toRemove, e, dy == 0);
	                }

	                for (var _toRemove = p2; !_toRemove.equals(p3); _toRemove = new drawing.Point(_toRemove.x + cx, _toRemove.y + cy)) {
	                  if (this.cells.has(_toRemove)) this.removeFromCell(this.cells.get(_toRemove), _toRemove, e, cy == 0);
	                }

	                for (var _toRemove2 = p3; !_toRemove2.equals(p4); _toRemove2 = new drawing.Point(_toRemove2.x + dx, _toRemove2.y + dy)) {
	                  if (this.cells.has(_toRemove2)) this.removeFromCell(this.cells.get(_toRemove2), _toRemove2, e, dy == 0);
	                }

	                if (this.cells.has(p4)) this.removeFromCell(this.cells.get(p4), p4, e, true);
	                this.getCell(newBend.x, newBend.y).add(new DrawingGrid.Bend(e));
	                var segment = new DrawingGrid.EdgeSegment(e, dx, dy);

	                for (var _p2 = new drawing.Point(p1.x + dx, p1.y + dy); !_p2.equals(newBend); _p2 = new drawing.Point(_p2.x + dx, _p2.y + dy)) {
	                  this.getCell(_p2.x, _p2.y).add(segment);
	                }

	                segment = new DrawingGrid.EdgeSegment(e, cx, cy);

	                for (var _p3 = new drawing.Point(newBend.x + cx, newBend.y + cy); !_p3.equals(p4); _p3 = new drawing.Point(_p3.x + cx, _p3.y + cy)) {
	                  this.getCell(_p3.x, _p3.y).add(segment);
	                }

	                path.splice(i + 2, 1);
	                path[i + 1] = newBend;
	                i = -1;
	                this.normalizePath(path, e, true);
	              }
	            }
	          }
	        }
	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }
	    }
	  }, {
	    key: "setSegmentsInRange",
	    value: function setSegmentsInRange(e, p1, includeP1, p2, includeP2) {
	      var dx = p2.x - p1.x;
	      if (dx != 0) dx /= Math.abs(dx);
	      var dy = p2.y - p1.y;
	      if (dy != 0) dy /= Math.abs(dy);
	      var segment = new DrawingGrid.EdgeSegment(e, dx, dy);
	      var start = includeP1 ? p1 : new drawing.Point(p1.x + dx, p1.y + dy);

	      for (var p = start; !p.equals(p2); p = new drawing.Point(p.x + dx, p.y + dy)) {
	        this.getCell(p.x, p.y).add(segment);
	      }

	      if (includeP2) this.getCell(p2.x, p2.y).add(segment);
	    }
	  }, {
	    key: "removeSegmentsFromRange",
	    value: function removeSegmentsFromRange(e, p1, removeP1, p2, removeP2) {
	      var dx = p2.x - p1.x;
	      if (dx != 0) dx /= Math.abs(dx);
	      var dy = p2.y - p1.y;
	      if (dy != 0) dy /= Math.abs(dy);
	      var start = removeP1 ? p1 : new drawing.Point(p1.x + dx, p1.y + dy);

	      for (var toRemove = start; !toRemove.equals(p2); toRemove = new drawing.Point(toRemove.x + dx, toRemove.y + dy)) {
	        if (this.cells.has(toRemove)) this.removeFromCell(this.cells.get(toRemove), toRemove, e, dy == 0);
	      }

	      if (removeP2 && this.cells.has(p2)) this.removeFromCell(this.cells.get(p2), p2, e, dy == 0);
	    }
	  }, {
	    key: "edgeContainsRange",
	    value: function edgeContainsRange(e, p1, includeP1, p2, includeP2) {
	      var dx = p2.x - p1.x;
	      if (dx != 0) dx /= Math.abs(dx);
	      var dy = p2.y - p1.y;
	      if (dy != 0) dy /= Math.abs(dy);
	      var start = includeP1 ? p1 : new drawing.Point(p1.x + dx, p1.y + dy);

	      for (var toRemove = start; !toRemove.equals(p2); toRemove = new drawing.Point(toRemove.x + dx, toRemove.y + dy)) {
	        if (this.cells.has(toRemove)) {
	          if (!this.cells.get(toRemove).containsEdgeSegment(e, dy == 0)) return false;
	        }
	      }

	      if (includeP2 && this.cells.has(p2)) {
	        if (!this.cells.get(p2).containsEdgeSegment(e, dy == 0)) return false;
	      }

	      return true;
	    }
	  }, {
	    key: "normalizePath",
	    value: function normalizePath(path, e, setSegments) {
	      var points = path.slice();
	      path.length = 0;

	      var _iterator9 = _createForOfIteratorHelper(points),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var p = _step9.value;

	          if (path.length == 0 || !path[path.length - 1].equals(p)) {
	            var l = path.length - 1;
	            var threeAligned = l > 0 && (path[l - 1].x == path[l].x && path[l].x == p.x || path[l - 1].y == path[l].y && path[l].y == p.y);

	            if (threeAligned) {
	              if (setSegments) {
	                this.removeSegmentsFromRange(e, path[l - 1], false, p, false);
	                this.setSegmentsInRange(e, path[l - 1], false, p, false);
	              }

	              path[l] = p;
	            } else {
	              path.push(p);
	            }
	          }
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }
	    }
	  }, {
	    key: "setApartOverlappingEdges",
	    value: function setApartOverlappingEdges() {
	      var bounds = this.bounds;
	      this.horizontalEdges = new collections.Grid(bounds.right - bounds.left + 1, bounds.bottom - bounds.top + 1);
	      this.verticalEdges = new collections.Grid(bounds.right - bounds.left + 1, bounds.bottom - bounds.top + 1);

	      for (var r = bounds.top; r <= bounds.bottom; r++) {
	        if (this.rowHeights.get(r) == 0) continue;
	        var lastVertex = bounds.left;
	        var maxEdges = 0;

	        for (var c = bounds.left; c <= bounds.right; c++) {
	          var p = new drawing.Point(c, r);

	          if (this.cells.has(p)) {
	            var cell = this.cells.get(p);
	            maxEdges = Math.max(maxEdges, cell.countEdges(true));

	            if (cell.containsVertex() || c == bounds.right) {
	              this.setHorizontalEdgesInRange(maxEdges, r, lastVertex, c);
	              lastVertex = c;
	              maxEdges = 0;
	            }
	          } else if (c == bounds.right) {
	            this.setHorizontalEdgesInRange(maxEdges, r, lastVertex, c);
	          }
	        }
	      }

	      for (var _c = bounds.left; _c <= bounds.right; _c++) {
	        if (this.columnWidths.get(_c) == 0) continue;
	        var _lastVertex = bounds.top;
	        var _maxEdges = 0;

	        for (var _r = bounds.top; _r <= bounds.bottom; _r++) {
	          var _p4 = new drawing.Point(_c, _r);

	          if (this.cells.has(_p4)) {
	            var _cell6 = this.cells.get(_p4);

	            _maxEdges = Math.max(_maxEdges, _cell6.countEdges(false));

	            if (_cell6.containsVertex() || _r == bounds.bottom) {
	              this.setVerticalEdgesInRange(_maxEdges, _c, _lastVertex, _r);
	              _lastVertex = _r;
	              _maxEdges = 0;
	            }
	          } else if (_r == bounds.bottom) {
	            this.setVerticalEdgesInRange(_maxEdges, _c, _lastVertex, _r);
	          }
	        }
	      }
	    }
	  }, {
	    key: "getBendNeighborPoints",
	    value: function getBendNeighborPoints(bend, column, row) {
	      if (bend.neighborPoints != null) return bend.neighborPoints;
	      var path = this.edgePoints.get(bend.edge);

	      for (var i = 1; i < path.length - 1; ++i) {
	        var point = path[i];

	        if (point.x == column && point.y == row) {
	          bend.neighborPoints = [path[i - 1], path[i + 1]];
	          return bend.neighborPoints;
	        }
	      }

	      return null;
	    }
	  }, {
	    key: "bendsToTheLeft",
	    value: function bendsToTheLeft(bend, column, row) {
	      var neighborPoints = this.getBendNeighborPoints(bend, column, row); // todo: the following condition was added by Meppy to prevent
	      // NullReferenceException being thrown for some graphs
	      // (for example, 8-vertex, full connected graphs)

	      if (neighborPoints == null) return false;
	      var nx = neighborPoints[0].x == column ? neighborPoints[1].x : neighborPoints[0].x;
	      return nx < column;
	    }
	  }, {
	    key: "bendsToTheTop",
	    value: function bendsToTheTop(bend, column, row) {
	      var neighborPoints = this.getBendNeighborPoints(bend, column, row); // todo: the following condition was added by Meppy to prevent
	      // NullReferenceException being thrown for some graphs
	      // (for example, 8-vertex, full connected graphs)

	      if (neighborPoints == null) return false;
	      var ny = neighborPoints[0].y == row ? neighborPoints[1].y : neighborPoints[0].y;
	      return ny < row;
	    }
	  }, {
	    key: "setHorizontalEdgesInRange",
	    value: function setHorizontalEdgesInRange(edges, row, c1, c2) {
	      var occupiedLanes = [];
	      var edgeLanes = new Map();
	      var freeLanes = new Set();

	      for (var i = 0; i < edges; ++i) {
	        freeLanes.add(i);
	      }

	      for (var _i = c1; _i <= c2; _i++) {
	        this.horizontalEdges.set(_i - this.bounds.left, row - this.bounds.top, edges);
	        var p = new drawing.Point(_i, row);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        for (var e = 0; e < edges; e++) {
	          var edge = occupiedLanes[e];

	          if (edge != null && (cell == null || !cell.containsEdge(edge))) {
	            occupiedLanes[e] = null;
	            edgeLanes.delete(edge);
	            freeLanes.add(e);
	          }
	        }

	        if (cell != null) {
	          var _iterator10 = _createForOfIteratorHelper(cell.content),
	              _step10;

	          try {
	            for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	              var item = _step10.value;
	              var segment = item instanceof DrawingGrid.EdgeSegment ? item : null;

	              if (segment != null && segment.lane == -1 && segment.horizontal) {
	                if (!edgeLanes.has(segment.edge)) {
	                  var freeLane = collections.Utils.first(freeLanes);
	                  segment.lane = freeLane;
	                  segment.maxNeighbors = edges;
	                  occupiedLanes[freeLane] = segment.edge;
	                  edgeLanes.set(segment.edge, segment.lane);
	                  freeLanes.delete(freeLane);
	                } else {
	                  segment.lane = edgeLanes.get(segment.edge);
	                  segment.maxNeighbors = edges;
	                }
	              }

	              var bend = item instanceof DrawingGrid.Bend ? item : null;

	              if (bend != null && bend.horizontalLane == -1) {
	                if (!edgeLanes.has(bend.edge)) {
	                  var _freeLane = collections.Utils.first(freeLanes);

	                  bend.horizontalLane = _freeLane;
	                  bend.maxHNeighbors = edges;
	                  occupiedLanes[_freeLane] = bend.edge;
	                  edgeLanes.set(bend.edge, bend.horizontalLane);
	                  freeLanes.delete(_freeLane);
	                } else {
	                  bend.horizontalLane = edgeLanes.get(bend.edge);
	                  bend.maxHNeighbors = edges;
	                }
	              }
	            }
	          } catch (err) {
	            _iterator10.e(err);
	          } finally {
	            _iterator10.f();
	          }
	        }
	      } // todo: arrange more than 6 edges in the same range with some heuristics


	      if (edges > 1 && edges < 7) {
	        var permutations = new DrawingGrid.PermutationSet(edges);
	        var minCrossingsPerm = permutations.get(0);
	        var minCrossings = Number.MAX_SAFE_INTEGER;

	        var _iterator11 = _createForOfIteratorHelper(permutations.list()),
	            _step11;

	        try {
	          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	            var permutation = _step11.value;
	            var crossings = this.countHorizontalEdgesCrossings(edges, row, c1, c2, permutation);

	            if (crossings < minCrossings) {
	              minCrossings = crossings;
	              minCrossingsPerm = permutation;
	            }

	            if (crossings == 0) break;
	          }
	        } catch (err) {
	          _iterator11.e(err);
	        } finally {
	          _iterator11.f();
	        }

	        if (minCrossingsPerm != permutations.get(0)) this.permuteHorizontalEdgeLanes(row, c1, c2, minCrossingsPerm);
	      }
	    }
	  }, {
	    key: "setVerticalEdgesInRange",
	    value: function setVerticalEdgesInRange(edges, column, r1, r2) {
	      var occupiedLanes = [];
	      var edgeLanes = new Map();
	      var freeLanes = new Set();

	      for (var i = 0; i < edges; ++i) {
	        freeLanes.add(i);
	      }

	      for (var _i2 = r1; _i2 <= r2; _i2++) {
	        this.verticalEdges.set(column - this.bounds.left, _i2 - this.bounds.top, edges);
	        var p = new drawing.Point(column, _i2);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        for (var e = 0; e < edges; e++) {
	          var edge = occupiedLanes[e];

	          if (edge != null && (cell == null || !cell.containsEdge(edge))) {
	            occupiedLanes[e] = null;
	            edgeLanes.delete(edge);
	            freeLanes.add(e);
	          }
	        }

	        if (cell != null) {
	          var _iterator12 = _createForOfIteratorHelper(cell.content),
	              _step12;

	          try {
	            for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
	              var item = _step12.value;
	              var segment = item instanceof DrawingGrid.EdgeSegment ? item : null;

	              if (segment != null && segment.lane == -1 && !segment.horizontal) {
	                if (!edgeLanes.has(segment.edge)) {
	                  var freeLane = collections.Utils.first(freeLanes);
	                  segment.lane = freeLane;
	                  segment.maxNeighbors = edges;
	                  occupiedLanes[freeLane] = segment.edge;
	                  edgeLanes.set(segment.edge, segment.lane);
	                  freeLanes.delete(freeLane);
	                } else {
	                  segment.lane = edgeLanes.get(segment.edge);
	                  segment.maxNeighbors = edges;
	                }
	              }

	              var bend = item instanceof DrawingGrid.Bend ? item : null;

	              if (bend != null && bend.verticalLane == -1) {
	                if (!edgeLanes.has(bend.edge)) {
	                  var _freeLane2 = collections.Utils.first(freeLanes);

	                  bend.verticalLane = _freeLane2;
	                  bend.maxVNeighbors = edges;
	                  occupiedLanes[_freeLane2] = bend.edge;
	                  edgeLanes.set(bend.edge, bend.verticalLane);
	                  freeLanes.delete(_freeLane2);
	                } else {
	                  bend.verticalLane = edgeLanes.get(bend.edge);
	                  bend.maxVNeighbors = edges;
	                }
	              }
	            }
	          } catch (err) {
	            _iterator12.e(err);
	          } finally {
	            _iterator12.f();
	          }
	        }
	      } // todo: arrange more than 6 edges in the same range with some heuristics


	      if (edges > 1 && edges < 7) {
	        var permutations = new DrawingGrid.PermutationSet(edges);
	        var minCrossingsPerm = permutations.get(0);
	        var minCrossings = Number.MAX_SAFE_INTEGER;

	        var _iterator13 = _createForOfIteratorHelper(permutations.list()),
	            _step13;

	        try {
	          for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
	            var permutation = _step13.value;
	            var crossings = this.countVerticalEdgesCrossings(edges, column, r1, r2, permutation);

	            if (crossings < minCrossings) {
	              minCrossings = crossings;
	              minCrossingsPerm = permutation;
	            }

	            if (crossings == 0) break;
	          }
	        } catch (err) {
	          _iterator13.e(err);
	        } finally {
	          _iterator13.f();
	        }

	        if (minCrossingsPerm != permutations.get(0)) this.permuteVerticalEdgeLanes(column, r1, r2, minCrossingsPerm);
	      }
	    }
	  }, {
	    key: "countHorizontalEdgesCrossings",
	    value: function countHorizontalEdgesCrossings(edges, row, c1, c2, permutation) {
	      var totalCrossings = 0;

	      for (var i = c1; i <= c2; i++) {
	        var p = new drawing.Point(i, row);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        if (cell != null) {
	          var cellCrossings = 0;
	          var sortedLane = [];

	          var _iterator14 = _createForOfIteratorHelper(cell.content),
	              _step14;

	          try {
	            for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
	              var _o = _step14.value;

	              var _edgeSegment = _o instanceof DrawingGrid.EdgeSegment ? _o : null;

	              if (_edgeSegment != null && _edgeSegment.horizontal) sortedLane[permutation[_edgeSegment.lane]] = _edgeSegment;

	              var _bend = _o instanceof DrawingGrid.Bend ? _o : null;

	              if (_bend != null) sortedLane[permutation[_bend.horizontalLane]] = _bend;
	            }
	          } catch (err) {
	            _iterator14.e(err);
	          } finally {
	            _iterator14.f();
	          }

	          var edgesToTheTop = 0;
	          var downBendsToTheTop = 0;

	          for (var j = 0; j < edges; ++j) {
	            var o = sortedLane[j];
	            var edgeSegment = o instanceof DrawingGrid.EdgeSegment ? o : null;

	            if (edgeSegment != null && edgeSegment.horizontal) {
	              edgesToTheTop++;
	              cellCrossings += downBendsToTheTop;
	            }

	            var bend = o instanceof DrawingGrid.Bend ? o : null;

	            if (bend != null) {
	              if (this.bendsToTheTop(bend, i, row)) cellCrossings += edgesToTheTop;else downBendsToTheTop++;
	            }
	          }

	          totalCrossings += cellCrossings;
	        }
	      }

	      return totalCrossings;
	    }
	  }, {
	    key: "countVerticalEdgesCrossings",
	    value: function countVerticalEdgesCrossings(edges, column, r1, r2, permutation) {
	      var totalCrossings = 0;

	      for (var i = r1; i <= r2; i++) {
	        var p = new drawing.Point(column, i);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        if (cell != null) {
	          var cellCrossings = 0;
	          var sortedLane = [];

	          var _iterator15 = _createForOfIteratorHelper(cell.content),
	              _step15;

	          try {
	            for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
	              var _o2 = _step15.value;

	              var _edgeSegment2 = _o2 instanceof DrawingGrid.EdgeSegment ? _o2 : null;

	              if (_edgeSegment2 != null && !_edgeSegment2.horizontal) sortedLane[permutation[_edgeSegment2.lane]] = _edgeSegment2;

	              var _bend2 = _o2 instanceof DrawingGrid.Bend ? _o2 : null;

	              if (_bend2 != null) sortedLane[permutation[_bend2.verticalLane]] = _bend2;
	            }
	          } catch (err) {
	            _iterator15.e(err);
	          } finally {
	            _iterator15.f();
	          }

	          var edgesToTheLeft = 0;
	          var rightBendsToTheLeft = 0;

	          for (var j = 0; j < edges; ++j) {
	            var o = sortedLane[j];
	            var edgeSegment = o instanceof DrawingGrid.EdgeSegment ? o : null;

	            if (edgeSegment != null && !edgeSegment.horizontal) {
	              edgesToTheLeft++;
	              cellCrossings += rightBendsToTheLeft;
	            }

	            var bend = o instanceof DrawingGrid.Bend ? o : null;

	            if (bend != null) {
	              if (this.bendsToTheLeft(bend, column, i)) cellCrossings += edgesToTheLeft;else rightBendsToTheLeft++;
	            }
	          }

	          totalCrossings += cellCrossings;
	        }
	      }

	      return totalCrossings;
	    }
	  }, {
	    key: "permuteHorizontalEdgeLanes",
	    value: function permuteHorizontalEdgeLanes(row, c1, c2, permutation) {
	      var laneObjects = new Set();

	      for (var i = c1; i <= c2; i++) {
	        var p = new drawing.Point(i, row);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        if (cell != null) {
	          var _iterator16 = _createForOfIteratorHelper(cell.content),
	              _step16;

	          try {
	            for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
	              var o = _step16.value;
	              var s = o instanceof DrawingGrid.EdgeSegment ? o : null;
	              if (s != null && s.horizontal && !laneObjects.has(s)) laneObjects.add(s);
	              var b = o instanceof DrawingGrid.Bend ? o : null;
	              if (b != null && !laneObjects.has(b)) laneObjects.add(b);
	            }
	          } catch (err) {
	            _iterator16.e(err);
	          } finally {
	            _iterator16.f();
	          }
	        }
	      }

	      var _iterator17 = _createForOfIteratorHelper(laneObjects),
	          _step17;

	      try {
	        for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
	          var _o3 = _step17.value;

	          var _s = _o3 instanceof DrawingGrid.EdgeSegment ? _o3 : null;

	          if (_s != null) _s.lane = permutation[_s.lane];

	          var _b = _o3 instanceof DrawingGrid.Bend ? _o3 : null;

	          if (_b != null) _b.horizontalLane = permutation[_b.horizontalLane];
	        }
	      } catch (err) {
	        _iterator17.e(err);
	      } finally {
	        _iterator17.f();
	      }
	    }
	  }, {
	    key: "permuteVerticalEdgeLanes",
	    value: function permuteVerticalEdgeLanes(column, r1, r2, permutation) {
	      var laneObjects = new Set();

	      for (var i = r1; i <= r2; i++) {
	        var p = new drawing.Point(column, i);
	        var cell = this.cells.has(p) ? this.cells.get(p) : null;

	        if (cell != null) {
	          var _iterator18 = _createForOfIteratorHelper(cell.content),
	              _step18;

	          try {
	            for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
	              var o = _step18.value;
	              var s = o instanceof DrawingGrid.EdgeSegment ? o : null;
	              if (s != null && !s.horizontal && !laneObjects.has(s)) laneObjects.add(s);
	              var b = o instanceof DrawingGrid.Bend ? o : null;
	              if (b != null && !laneObjects.has(b)) laneObjects.add(b);
	            }
	          } catch (err) {
	            _iterator18.e(err);
	          } finally {
	            _iterator18.f();
	          }
	        }
	      }

	      var _iterator19 = _createForOfIteratorHelper(laneObjects),
	          _step19;

	      try {
	        for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
	          var _o4 = _step19.value;

	          var _s2 = _o4 instanceof DrawingGrid.EdgeSegment ? _o4 : null;

	          if (_s2 != null) _s2.lane = permutation[_s2.lane];

	          var _b2 = _o4 instanceof DrawingGrid.Bend ? _o4 : null;

	          if (_b2 != null) _b2.verticalLane = permutation[_b2.verticalLane];
	        }
	      } catch (err) {
	        _iterator19.e(err);
	      } finally {
	        _iterator19.f();
	      }
	    }
	  }, {
	    key: "getCell",
	    value: function getCell(column, row) {
	      var i = new drawing.Point(column, row);
	      if (!this.cells.has(i)) this.cells.set(i, new DrawingGrid.Cell());
	      return this.cells.get(i);
	    }
	  }]);

	  return DrawingGrid;
	}();

	DrawingGrid.Cell = /*#__PURE__*/function () {
	  function _class() {
	    _classCallCheck(this, _class);

	    this.content = [];
	  }

	  _createClass(_class, [{
	    key: "add",
	    value: function add(item) {
	      this.content.push(item);
	    }
	  }, {
	    key: "removeEdgeOrBend",
	    value: function removeEdgeOrBend(e, horizontal) {
	      for (var i = 0; i < this.content.length; i++) {
	        var item = this.content[i];
	        var s = item instanceof DrawingGrid.EdgeSegment ? item : null;

	        if (s != null && s.edge == e && s.horizontal == horizontal) {
	          this.content.splice(i, 1);
	          break;
	        }

	        var b = item instanceof DrawingGrid.Bend ? item : null;

	        if (b != null && b.edge == e) {
	          this.content.splice(i, 1);
	          break;
	        }
	      }
	    }
	  }, {
	    key: "countEdges",
	    value: function countEdges(horizontal) {
	      var count = 0;

	      var _iterator20 = _createForOfIteratorHelper(this.content),
	          _step20;

	      try {
	        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
	          var item = _step20.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;
	          if (s != null && s.horizontal == horizontal) count++;
	          var b = item instanceof DrawingGrid.Bend ? item : null;
	          if (b != null) count++;
	        }
	      } catch (err) {
	        _iterator20.e(err);
	      } finally {
	        _iterator20.f();
	      }

	      return count;
	    }
	  }, {
	    key: "containsVertex",
	    value: function containsVertex() {
	      var _iterator21 = _createForOfIteratorHelper(this.content),
	          _step21;

	      try {
	        for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
	          var item = _step21.value;
	          if (item instanceof Vertex) return true;
	        }
	      } catch (err) {
	        _iterator21.e(err);
	      } finally {
	        _iterator21.f();
	      }

	      return false;
	    }
	  }, {
	    key: "containsVertexOrBend",
	    value: function containsVertexOrBend() {
	      var _iterator22 = _createForOfIteratorHelper(this.content),
	          _step22;

	      try {
	        for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
	          var item = _step22.value;
	          if (item instanceof Vertex || item instanceof DrawingGrid.Bend) return true;
	        }
	      } catch (err) {
	        _iterator22.e(err);
	      } finally {
	        _iterator22.f();
	      }

	      return false;
	    }
	  }, {
	    key: "containsEdge",
	    value: function containsEdge(edge) {
	      var _iterator23 = _createForOfIteratorHelper(this.content),
	          _step23;

	      try {
	        for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
	          var item = _step23.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;
	          if (s != null && s.edge == edge) return true;
	          var b = item instanceof DrawingGrid.Bend ? item : null;
	          if (b != null && b.edge == edge) return true;
	        }
	      } catch (err) {
	        _iterator23.e(err);
	      } finally {
	        _iterator23.f();
	      }

	      return false;
	    }
	  }, {
	    key: "containsEdgeSegment",
	    value: function containsEdgeSegment(edge, horizontal) {
	      var _iterator24 = _createForOfIteratorHelper(this.content),
	          _step24;

	      try {
	        for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
	          var item = _step24.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;
	          if (s != null && s.edge == edge && s.horizontal == horizontal) return true;
	        }
	      } catch (err) {
	        _iterator24.e(err);
	      } finally {
	        _iterator24.f();
	      }

	      return false;
	    }
	  }, {
	    key: "getEdgeSegment",
	    value: function getEdgeSegment(edge, horizontal) {
	      var _iterator25 = _createForOfIteratorHelper(this.content),
	          _step25;

	      try {
	        for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
	          var item = _step25.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;
	          if (s != null && s.edge == edge && s.horizontal == horizontal) return s;
	        }
	      } catch (err) {
	        _iterator25.e(err);
	      } finally {
	        _iterator25.f();
	      }

	      return null;
	    }
	  }, {
	    key: "getEdgeBend",
	    value: function getEdgeBend(edge) {
	      var _iterator26 = _createForOfIteratorHelper(this.content),
	          _step26;

	      try {
	        for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
	          var item = _step26.value;
	          var b = item instanceof DrawingGrid.Bend ? item : null;
	          if (b != null && b.edge == edge) return b;
	        }
	      } catch (err) {
	        _iterator26.e(err);
	      } finally {
	        _iterator26.f();
	      }

	      return null;
	    }
	  }, {
	    key: "getEdgeLane",
	    value: function getEdgeLane(edge, horizontal, neighbors) {
	      var _iterator27 = _createForOfIteratorHelper(this.content),
	          _step27;

	      try {
	        for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
	          var item = _step27.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;

	          if (s != null && s.edge == edge && s.horizontal == horizontal) {
	            neighbors.val = s.maxNeighbors;
	            return s.lane;
	          }

	          var b = item instanceof DrawingGrid.Bend ? item : null;

	          if (b != null && b.edge == edge) {
	            neighbors.val = horizontal ? b.maxHNeighbors : b.maxVNeighbors;
	            return horizontal ? b.horizontalLane : b.verticalLane;
	          }
	        }
	      } catch (err) {
	        _iterator27.e(err);
	      } finally {
	        _iterator27.f();
	      }

	      return -1;
	    }
	  }, {
	    key: "permuteLanes",
	    value: function permuteLanes(permutation, horizontal) {
	      var _iterator28 = _createForOfIteratorHelper(this.content),
	          _step28;

	      try {
	        for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
	          var item = _step28.value;
	          var s = item instanceof DrawingGrid.EdgeSegment ? item : null;
	          if (s != null && s.horizontal == horizontal) s.lane = permutation[s.lane];
	          var b = item instanceof DrawingGrid.Bend ? item : null;

	          if (b != null) {
	            if (horizontal) b.horizontalLane = permutation[b.horizontalLane];else b.verticalLane = permutation[b.verticalLane];
	          }
	        }
	      } catch (err) {
	        _iterator28.e(err);
	      } finally {
	        _iterator28.f();
	      }
	    }
	  }]);

	  return _class;
	}();

	DrawingGrid.Rectangle = /*#__PURE__*/function () {
	  function _class2(left, top, right, bottom) {
	    _classCallCheck(this, _class2);

	    this.left = left;
	    this.top = top;
	    this.right = right;
	    this.bottom = bottom;
	  }

	  return _class2;
	}();

	DrawingGrid.Size = /*#__PURE__*/function () {
	  function _class3(width, height) {
	    _classCallCheck(this, _class3);

	    this.width = width;
	    this.height = height;
	  }

	  return _class3;
	}();

	DrawingGrid.EdgeSegment = /*#__PURE__*/function () {
	  function _class4(edge, dx, dy) {
	    _classCallCheck(this, _class4);

	    this.edge = edge;
	    this.dx = dx;
	    this.dy = dy;
	    this.lane = -1;
	    this.maxNeighbors = 1;
	  }

	  _createClass(_class4, [{
	    key: "horizontal",
	    get: function get() {
	      return this.dy == 0;
	    }
	  }]);

	  return _class4;
	}();

	DrawingGrid.Bend = /*#__PURE__*/function () {
	  function _class5(edge) {
	    _classCallCheck(this, _class5);

	    this.edge = edge;
	    this.horizontalLane = -1;
	    this.maxHNeighbors = 1;
	    this.verticalLane = -1;
	    this.maxVNeighbors = 1;
	    this.neighborPoints = null;
	  }

	  return _class5;
	}();

	DrawingGrid.PointMap = /*#__PURE__*/function (_Map) {
	  _inherits(_class6, _Map);

	  var _super = _createSuper(_class6);

	  function _class6() {
	    _classCallCheck(this, _class6);

	    return _super.apply(this, arguments);
	  }

	  _createClass(_class6, [{
	    key: "has",
	    value: function has(point) {
	      var key = this.key(point);
	      return _get(_getPrototypeOf(_class6.prototype), "has", this).call(this, key);
	    }
	  }, {
	    key: "get",
	    value: function get(point) {
	      var key = this.key(point);
	      return _get(_getPrototypeOf(_class6.prototype), "get", this).call(this, key);
	    }
	  }, {
	    key: "set",
	    value: function set(point, value) {
	      var key = this.key(point);

	      _get(_getPrototypeOf(_class6.prototype), "set", this).call(this, key, value);
	    }
	  }, {
	    key: "delete",
	    value: function _delete(point) {
	      var key = this.key(point);
	      return _get(_getPrototypeOf(_class6.prototype), "delete", this).call(this, key);
	    }
	  }, {
	    key: "key",
	    value: function key(point) {
	      return String(point.x) + ":" + String(point.y);
	    }
	  }]);

	  return _class6;
	}( /*#__PURE__*/_wrapNativeSuper(Map));

	DrawingGrid.PermutationSet = /*#__PURE__*/function () {
	  function _class7(n) {
	    _classCallCheck(this, _class7);

	    this.permutations = [];
	    this.current = [];

	    for (var i = 0; i < n; ++i) {
	      this.current[i] = i;
	    }

	    this.heapPermute(n);
	  }

	  _createClass(_class7, [{
	    key: "heapPermute",
	    value: function heapPermute(n) {
	      if (n == 1) {
	        this.addItem();
	      } else {
	        for (var i = 0; i < n; i++) {
	          this.heapPermute(n - 1);
	          if (n % 2 == 1) this.swap(0, n - 1);else this.swap(i, n - 1);
	        }
	      }
	    }
	  }, {
	    key: "addItem",
	    value: function addItem() {
	      this.permutations.push(this.current.slice());
	    }
	  }, {
	    key: "swap",
	    value: function swap(i, j) {
	      var t = this.current[i];
	      this.current[i] = this.current[j];
	      this.current[j] = t;
	    }
	  }, {
	    key: "get",
	    value: function get(i) {
	      return this.permutations[i];
	    }
	  }, {
	    key: "list",
	    value: function list() {
	      return this.permutations;
	    }
	  }]);

	  return _class7;
	}();

	/**
	* @namespace MindFusion.Graphs
	*/
	var Representation = /*#__PURE__*/function () {
	  function Representation(stGraph, weighted, xOrdering, stEmbedding) {
	    _classCallCheck(this, Representation);

	    this.stsort = stGraph.topologicalSort();
	    if (weighted) this.Y = stGraph.getWeightedTopologicalNumberingTS(this.stsort, 0);else {
	      this.Y = [];

	      for (var i = 0; i < stGraph.vertices.length; ++i) {
	        this.Y[this.stsort[i]] = i;
	      }
	    }

	    if (stEmbedding == null) {
	      this.s = stGraph.vertices[this.stsort[0]];
	      this.t = stGraph.vertices[this.stsort[this.stsort.length - 1]];
	      this.d = stGraph.getDualGraph(true);
	      this.d.splitExternalFace(this.s, this.t);
	    } else {
	      this.s = stEmbedding.s;
	      this.t = stEmbedding.t;
	      this.d = stGraph.getDualGraphE(stEmbedding.embedding, this.s, this.t);
	    }

	    if (xOrdering) {
	      if (weighted) this.X = this.d.getWeightedTopologicalNumbering();else {
	        var dsort = this.d.topologicalSort();
	        this.X = [];

	        for (var _i = 0; _i < this.d.vertices.length; ++_i) {
	          this.X[dsort[_i]] = _i;
	        }
	      }
	    }
	  }

	  _createClass(Representation, [{
	    key: "left",
	    value: function left(e) {
	      return e.reversed ? this.d.edgeToFaceMap.get(this.d.embedding.getReverse(e)) : this.d.edgeToFaceMap.get(e);
	    }
	  }, {
	    key: "right",
	    value: function right(e) {
	      return e.reversed ? this.d.edgeToFaceMap.get(e) : this.d.edgeToFaceMap.get(this.d.embedding.getReverse(e));
	    }
	  }, {
	    key: "leftV",
	    value: function leftV(v) {
	      if (v == this.s || v == this.t) return this.d.rightExFace;
	      var edges = this.d.embedding.get(v);

	      for (var i = 0; i < edges.length; ++i) {
	        var e = edges[i];
	        var n = edges[(i + 1) % edges.length];
	        if (this.Y[v.index] > this.Y[e.getOtherEnd(v).index] && this.Y[v.index] < this.Y[n.getOtherEnd(v).index]) return this.left(n);
	      }

	      return null;
	    }
	  }, {
	    key: "rightV",
	    value: function rightV(v) {
	      if (v == this.s || v == this.t) return this.d.leftExFace;
	      var edges = this.d.embedding.get(v);

	      for (var i = 0; i < edges.length; ++i) {
	        var e = edges[i];
	        var n = edges[(i + 1) % edges.length];
	        if (this.Y[v.index] < this.Y[e.getOtherEnd(v).index] && this.Y[v.index] > this.Y[n.getOtherEnd(v).index]) return this.right(e);
	      }

	      return null;
	    }
	  }, {
	    key: "orig",
	    value: function orig(e) {
	      return e.origin;
	    }
	  }, {
	    key: "dest",
	    value: function dest(e) {
	      return e.destination;
	    }
	  }, {
	    key: "origF",
	    value: function origF(f) {
	      if (f == this.d.leftExFace || f == this.d.rightExFace) return this.s;
	      var min = f.edges[0].origin;

	      var _iterator = _createForOfIteratorHelper(f.edges),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var e = _step.value;
	          if (this.Y[min.index] > this.Y[e.origin.index]) min = e.origin;
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      return min;
	    }
	  }, {
	    key: "destF",
	    value: function destF(f) {
	      if (f == this.d.leftExFace || f == this.d.rightExFace) return this.t;
	      var max = f.edges[0].origin;

	      var _iterator2 = _createForOfIteratorHelper(f.edges),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var e = _step2.value;
	          if (this.Y[max.index] < this.Y[e.origin.index]) max = e.origin;
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      return max;
	    }
	  }, {
	    key: "leftMostIncoming",
	    value: function leftMostIncoming(v) {
	      if (v == this.t) {
	        var _iterator3 = _createForOfIteratorHelper(this.t.inEdges),
	            _step3;

	        try {
	          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	            var e = _step3.value;
	            if (this.d.edgeToFaceMap.get(e) == this.d.leftExFace) return e;
	          }
	        } catch (err) {
	          _iterator3.e(err);
	        } finally {
	          _iterator3.f();
	        }
	      }

	      var edges = this.d.embedding.get(v);

	      for (var i = 0; i < edges.length; ++i) {
	        var _e = edges[i];
	        var n = edges[(i + 1) % edges.length];
	        if (this.Y[v.index] > this.Y[_e.getOtherEnd(v).index] && this.Y[v.index] < this.Y[n.getOtherEnd(v).index]) return this.d.embedding.getReverse(_e);
	      }

	      return null;
	    }
	  }, {
	    key: "leftMostOutgoing",
	    value: function leftMostOutgoing(v) {
	      if (v == this.s) {
	        var _iterator4 = _createForOfIteratorHelper(this.s.outEdges),
	            _step4;

	        try {
	          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	            var e = _step4.value;
	            if (this.d.edgeToFaceMap.get(e) == this.d.leftExFace) return e;
	          }
	        } catch (err) {
	          _iterator4.e(err);
	        } finally {
	          _iterator4.f();
	        }
	      }

	      var edges = this.d.embedding.get(v);

	      for (var i = 0; i < edges.length; ++i) {
	        var _e2 = edges[i];
	        var n = edges[(i + 1) % edges.length];
	        if (this.Y[v.index] > this.Y[_e2.getOtherEnd(v).index] && this.Y[v.index] < this.Y[n.getOtherEnd(v).index]) return n;
	      }

	      return null;
	    }
	  }, {
	    key: "rightMostOutgoing",
	    value: function rightMostOutgoing(v) {
	      var edges = this.d.embedding.get(v);

	      for (var i = 0; i < edges.length; ++i) {
	        var e = edges[i];
	        var n = edges[(i + 1) % edges.length];
	        if (this.Y[v.index] < this.Y[e.getOtherEnd(v).index] && this.Y[v.index] > this.Y[n.getOtherEnd(v).index]) return e;
	      }

	      return null;
	    }
	  }, {
	    key: "getOutEdges",
	    value: function getOutEdges(v) {
	      var outEdges = [];
	      var e = this.leftMostOutgoing(v);

	      if (e != null) {
	        do {
	          outEdges.push(e);
	          e = this.d.embedding.getNext(v, e);
	        } while (e.origin == v && outEdges.length < v.outEdges.length);
	      }

	      return outEdges;
	    }
	  }, {
	    key: "getInEdges",
	    value: function getInEdges(v) {
	      var inEdges = [];
	      var e = this.leftMostIncoming(v);

	      if (e != null) {
	        do {
	          inEdges.push(e);
	          e = this.d.embedding.getPrevious(v, e);
	        } while (e.destination == v && inEdges.length < v.inEdges.length);
	      }

	      return inEdges;
	    }
	  }, {
	    key: "getOutMedian",
	    value: function getOutMedian(v) {
	      var edges = this.getOutEdges(v);
	      return edges[Math.floor(edges.length / 2)];
	    }
	  }, {
	    key: "getInMedian",
	    value: function getInMedian(v) {
	      var edges = this.getInEdges(v);
	      return edges[Math.floor(edges.length / 2)];
	    }
	  }, {
	    key: "newHSegment",
	    value: function newHSegment() {
	      return {
	        y: 0,
	        x1: 0,
	        x2: 0
	      };
	    }
	  }, {
	    key: "newVSegment",
	    value: function newVSegment() {
	      return {
	        x: 0,
	        y1: 0,
	        y2: 0
	      };
	    }
	  }, {
	    key: "dualGraph",
	    get: function get() {
	      return this.d;
	    }
	  }, {
	    key: "source",
	    get: function get() {
	      return this.s;
	    }
	  }, {
	    key: "sink",
	    get: function get() {
	      return this.t;
	    }
	  }, {
	    key: "topologicalSort",
	    get: function get() {
	      return this.stsort;
	    }
	  }]);

	  return Representation;
	}();

	var ConstrainedVisibility = /*#__PURE__*/function (_Representation) {
	  _inherits(ConstrainedVisibility, _Representation);

	  var _super = _createSuper(ConstrainedVisibility);

	  function ConstrainedVisibility(stGraph, vpaths) {
	    var _this;

	    _classCallCheck(this, ConstrainedVisibility);

	    _this = _super.call(this, stGraph, true, false, null);

	    _this.d.removeAllEdges(); // map edges to the paths that contain them


	    _this.edgeToPathMap = new Map();
	    _this.pathToVertexMap = new Map();

	    var _iterator = _createForOfIteratorHelper(vpaths),
	        _step;

	    try {
	      for (_iterator.s(); !(_step = _iterator.n()).done;) {
	        var p = _step.value;
	        var v = new Vertex();

	        _this.d.vertices.push(v);

	        _this.pathToVertexMap.set(p, v);

	        var _iterator6 = _createForOfIteratorHelper(p),
	            _step6;

	        try {
	          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	            var e = _step6.value;

	            _this.edgeToPathMap.set(e, p);
	          }
	        } catch (err) {
	          _iterator6.e(err);
	        } finally {
	          _iterator6.f();
	        }
	      } // add single-edge paths to cover the whole set of edges

	    } catch (err) {
	      _iterator.e(err);
	    } finally {
	      _iterator.f();
	    }

	    var _iterator2 = _createForOfIteratorHelper(stGraph.edges),
	        _step2;

	    try {
	      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	        var _e = _step2.value;

	        if (!_this.edgeToPathMap.has(_e)) {
	          var _p = [];

	          _p.push(_e);

	          _this.edgeToPathMap.set(_e, _p);

	          vpaths.push(_p);

	          var _v = new Vertex();

	          _this.d.vertices.push(_v);

	          _this.pathToVertexMap.set(_p, _v);
	        }
	      } // create edges in the face-path graph

	    } catch (err) {
	      _iterator2.e(err);
	    } finally {
	      _iterator2.f();
	    }

	    var _iterator3 = _createForOfIteratorHelper(_this.edgeToPathMap.entries()),
	        _step3;

	    try {
	      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	        var _step3$value = _slicedToArray(_step3.value, 2),
	            _e2 = _step3$value[0],
	            _p2 = _step3$value[1];

	        var pv = _this.pathToVertexMap.get(_p2);

	        var l = _this.left(_e2);

	        var r = _this.right(_e2);

	        var lv = _this.d.faceToVertexMap.get(l);

	        var rv = _this.d.faceToVertexMap.get(r);

	        if (!lv.adjacentTo(pv)) _this.d.createEdge(lv, pv).weight = 0.5;
	        if (!pv.adjacentTo(rv)) _this.d.createEdge(pv, rv).weight = 0.5;
	      }
	    } catch (err) {
	      _iterator3.e(err);
	    } finally {
	      _iterator3.f();
	    }

	    _this.hSegments = new Map();
	    _this.vSegments = new Map();
	    _this.X = _this.d.getWeightedTopologicalNumbering(-0.5);

	    var _iterator4 = _createForOfIteratorHelper(vpaths),
	        _step4;

	    try {
	      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	        var _p3 = _step4.value;

	        var _iterator7 = _createForOfIteratorHelper(_p3),
	            _step7;

	        try {
	          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	            var _e3 = _step7.value;

	            var vs = _this.newVSegment();

	            vs.x = _this.X[_this.pathToVertexMap.get(_p3).index];
	            vs.y2 = _this.Y[_this.orig(_e3).index];
	            vs.y1 = _this.Y[_this.dest(_e3).index];

	            _this.vSegments.set(_e3, vs);
	          }
	        } catch (err) {
	          _iterator7.e(err);
	        } finally {
	          _iterator7.f();
	        }
	      }
	    } catch (err) {
	      _iterator4.e(err);
	    } finally {
	      _iterator4.f();
	    }

	    var _iterator5 = _createForOfIteratorHelper(stGraph.vertices),
	        _step5;

	    try {
	      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	        var _v2 = _step5.value;

	        var hs = _this.newHSegment();

	        hs.y = _this.Y[_v2.index];
	        var x1 = Number.POSITIVE_INFINITY;
	        var x2 = Number.NEGATIVE_INFINITY;

	        var _iterator8 = _createForOfIteratorHelper(_v2.edges),
	            _step8;

	        try {
	          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	            var _e4 = _step8.value;

	            var _p4 = _this.edgeToPathMap.get(_e4);

	            x1 = Math.min(x1, _this.X[_this.pathToVertexMap.get(_p4).index]);
	            x2 = Math.max(x2, _this.X[_this.pathToVertexMap.get(_p4).index]);
	          }
	        } catch (err) {
	          _iterator8.e(err);
	        } finally {
	          _iterator8.f();
	        }

	        hs.x1 = x1;
	        hs.x2 = x2;

	        _this.hSegments.set(_v2, hs);
	      }
	    } catch (err) {
	      _iterator5.e(err);
	    } finally {
	      _iterator5.f();
	    }

	    return _this;
	  }

	  _createClass(ConstrainedVisibility, [{
	    key: "vertexSegments",
	    get: function get() {
	      return this.hSegments;
	    }
	  }, {
	    key: "edgeSegments",
	    get: function get() {
	      return this.vSegments;
	    }
	  }]);

	  return ConstrainedVisibility;
	}(Representation);

	/**
	* @class Implements orthogonal graph layout algorithm.
	* Each link is drawn as a chain of alternating horizontal and vertical segments.
	* Nodes are placed in a way that facilitates few links bends and crossings.
	* @augments Layout
	*/

	var OrthogonalLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(OrthogonalLayout, _Layout);

	  var _super = _createSuper(OrthogonalLayout);

	  /**
	  * Initializes a new instance of the OrthogonalLayout class.
	  * @constructor.
	  */
	  function OrthogonalLayout() {
	    var _this;

	    _classCallCheck(this, OrthogonalLayout);

	    _this = _super.call(this);
	    /**
	    * Gets or sets a value indicating whether to refine the layout.
	    */

	    _this.refine = true;
	    /**
	    * Gets or sets a value indicating how much space to leave between nodes in adjacent lanes.
	    */

	    _this.padding = 15;
	    /**
	    * Gets or sets a value indicating the minimum size of a lane.
	    */

	    _this.minLaneSize = 10;
	    _this.mm = 1;
	    return _this;
	  }

	  _createClass(OrthogonalLayout, [{
	    key: "requiresCascadingLinks",
	    get: function get() {
	      return true;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      graph.setItemIndices();
	      this.graph = graph;

	      var _iterator = _createForOfIteratorHelper(graph.edges),
	          _step;

	      try {
	        for (_iterator.s(); !(_step = _iterator.n()).done;) {
	          var edge = _step.value;
	          edge.weight = 1;
	        }
	      } catch (err) {
	        _iterator.e(err);
	      } finally {
	        _iterator.f();
	      }

	      if (graph.vertices.length == 0 || graph.edges.length == 0) {
	        this.vertexPoints = new Map();

	        var _iterator2 = _createForOfIteratorHelper(graph.vertices),
	            _step2;

	        try {
	          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	            var v = _step2.value;
	            this.vertexPoints.set(v, new drawing.Point(0, 0));
	          }
	        } catch (err) {
	          _iterator2.e(err);
	        } finally {
	          _iterator2.f();
	        }

	        this.edgePoints = new Map();
	        this.drawingGrid = new DrawingGrid(graph, this.vertexPoints, this.edgePoints);
	        return this.applyGrid(this.drawingGrid);
	      } // make it planar graph


	      var nonplanarReplacement = new Map();
	      var stGraph = graph.planarize(nonplanarReplacement);

	      var _iterator3 = _createForOfIteratorHelper(stGraph.edges),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var _edge = _step3.value;
	          _edge.temporary = false;
	        } // make it a biconnected graph

	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      var biconnectionEdges = stGraph.planarMakeBiconnected(); // make it max.degree 4 graph

	      var maxDegreeeReplacement = stGraph.splitToMaxDegree(4, stGraph.getPlanarEmbedding());
	      stGraph.setItemIndices(); // make it an ST-graph

	      var reversedEdges = stGraph.convertToStGraph();
	      var r = new Representation(stGraph, true);
	      var vertexToPathMap = new Map();
	      var startEdges = new Map();
	      var endEdges = new Map();

	      for (var i = 1; i < stGraph.vertices.length - 1; ++i) {
	        var ts = r.topologicalSort[i];
	        var _v = stGraph.vertices[ts];
	        var path = [];

	        switch (_v.inEdges.length) {
	          case 1:
	            path.push(_v.inEdges[0]);
	            path.push(r.getOutMedian(_v));
	            break;

	          case 2:
	            path.push(r.leftMostIncoming(_v));
	            path.push(r.rightMostOutgoing(_v));
	            break;

	          case 3:
	            path.push(r.getInMedian(_v));
	            path.push(_v.outEdges[0]);
	            break;
	        }

	        vertexToPathMap.set(_v, path.slice()); // map the edges to their path in order to unify paths later

	        startEdges.set(path[0], path);
	        endEdges.set(path[1], path);
	      } // unify paths sharing edges


	      var _iterator4 = _createForOfIteratorHelper(stGraph.edges),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var e = _step4.value;

	          if (endEdges.has(e) && startEdges.has(e)) {
	            var p1 = endEdges.get(e);
	            var p2 = startEdges.get(e);
	            p1.splice(p1.length - 1, 1);
	            p1.push.apply(p1, _toConsumableArray(p2));
	            startEdges.set(p1[0], p1);
	            endEdges.set(p1[p1.length - 1], p1);
	          }
	        }
	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      var unifiedPaths = [];

	      var _iterator5 = _createForOfIteratorHelper(endEdges.entries()),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var _step5$value = _slicedToArray(_step5.value, 2),
	              _edge2 = _step5$value[0],
	              _path = _step5$value[1];

	          if (_edge2 == _path[_path.length - 1]) unifiedPaths.push(_path);
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      var cv = new ConstrainedVisibility(stGraph, unifiedPaths);
	      this.vertexPoints = new Map();

	      var _iterator6 = _createForOfIteratorHelper(stGraph.vertices),
	          _step6;

	      try {
	        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
	          var _v2 = _step6.value;
	          if (_v2 == r.sink || _v2 == r.source) continue;
	          var vertexSegment = cv.vertexSegments.get(_v2);
	          var _e = vertexToPathMap.get(_v2)[0];
	          var edgeSegment = cv.edgeSegments.get(_e);
	          var vPoint = new drawing.Point(Math.floor(edgeSegment.x), Math.floor(vertexSegment.y));
	          this.vertexPoints.set(_v2, vPoint);
	        }
	      } catch (err) {
	        _iterator6.e(err);
	      } finally {
	        _iterator6.f();
	      }

	      var s = r.source;
	      var sSegment = cv.vertexSegments.get(s);
	      var sem = r.getOutEdges(s);
	      var sMedian = sem[Math.floor(sem.length / 2)];
	      var sMedianSegment = cv.edgeSegments.get(sMedian);
	      var sPoint = new drawing.Point(Math.floor(sMedianSegment.x), Math.floor(sSegment.y));
	      this.vertexPoints.set(s, sPoint);
	      var t = r.sink;
	      var tSegment = cv.vertexSegments.get(t);
	      var tem = r.getInEdges(t);
	      var tMedian = tem[Math.floor(tem.length / 2)];
	      var tMedianSegment = cv.edgeSegments.get(tMedian);
	      var tPoint = new drawing.Point(Math.floor(tMedianSegment.x), Math.floor(tSegment.y));
	      this.vertexPoints.set(t, tPoint);
	      this.edgePoints = new Map();

	      var _iterator7 = _createForOfIteratorHelper(stGraph.edges),
	          _step7;

	      try {
	        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
	          var _e2 = _step7.value;
	          var points = [];
	          var eSegment = cv.edgeSegments.get(_e2);

	          if (_e2.origin == s && s.outEdges.length == 4 && _e2 == sem[0]) {
	            points.push(this.vertexPoints.get(s));
	            points.push(new drawing.Point(points[0].x, points[0].y - 1));
	            points.push(new drawing.Point(Math.floor(eSegment.x), points[0].y - 1));

	            if (_e2.destination == t && t.inEdges.length == 4 && _e2 == tem[0]) {
	              points.push(new drawing.Point(Math.floor(eSegment.x), this.vertexPoints.get(_e2.destination).y + 1));
	              points.push(new drawing.Point(this.vertexPoints.get(_e2.destination).x, this.vertexPoints.get(_e2.destination).y + 1));
	            } else {
	              points.push(new drawing.Point(Math.floor(eSegment.x), this.vertexPoints.get(_e2.destination).y));
	            }

	            points.push(this.vertexPoints.get(_e2.destination));
	            this.edgePoints.set(_e2, points);
	            continue;
	          }

	          if (_e2.destination == t && t.inEdges.length == 4 && _e2 == tem[0]) {
	            points.push(this.vertexPoints.get(_e2.origin));
	            points.push(new drawing.Point(Math.floor(eSegment.x), points[0].y));
	            points.push(new drawing.Point(Math.floor(eSegment.x), this.vertexPoints.get(t).y + 1));
	            points.push(new drawing.Point(this.vertexPoints.get(t).x, this.vertexPoints.get(t).y + 1));
	            points.push(this.vertexPoints.get(t));
	            this.edgePoints.set(_e2, points);
	            continue;
	          }

	          var u = _e2.origin;
	          var uSegment = cv.vertexSegments.get(u);
	          var _v3 = _e2.destination;
	          var vSegment = cv.vertexSegments.get(_v3);
	          points.push(this.vertexPoints.get(u));
	          points.push(new drawing.Point(Math.floor(eSegment.x), Math.floor(uSegment.y)));
	          points.push(new drawing.Point(Math.floor(eSegment.x), Math.floor(vSegment.y)));
	          points.push(this.vertexPoints.get(_v3));
	          this.edgePoints.set(_e2, points);
	        } // reverse from ST-graph

	      } catch (err) {
	        _iterator7.e(err);
	      } finally {
	        _iterator7.f();
	      }

	      var _iterator8 = _createForOfIteratorHelper(reversedEdges),
	          _step8;

	      try {
	        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
	          var _e3 = _step8.value;

	          _e3.reverse();

	          this.edgePoints.get(_e3).reverse();
	        } // reverse from max.degree 4 graph

	      } catch (err) {
	        _iterator8.e(err);
	      } finally {
	        _iterator8.f();
	      }

	      var _iterator9 = _createForOfIteratorHelper(maxDegreeeReplacement.entries()),
	          _step9;

	      try {
	        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
	          var _step9$value = _slicedToArray(_step9.value, 2),
	              _v4 = _step9$value[0],
	              c = _step9$value[1];

	          var m = Math.floor(c.vertices.length / 2);
	          this.mergePaths(_v4, c, 1, m + 1, +1);
	          this.mergePaths(_v4, c, c.vertices.length - 1, m, -1);
	        }
	      } catch (err) {
	        _iterator9.e(err);
	      } finally {
	        _iterator9.f();
	      }

	      var _iterator10 = _createForOfIteratorHelper(maxDegreeeReplacement.entries()),
	          _step10;

	      try {
	        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
	          var _step10$value = _slicedToArray(_step10.value, 2),
	              _v5 = _step10$value[0],
	              _c = _step10$value[1];

	          var _iterator15 = _createForOfIteratorHelper(_c.edges),
	              _step15;

	          try {
	            for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
	              var _e4 = _step15.value;
	              stGraph.removeEdge(_e4);
	            }
	          } catch (err) {
	            _iterator15.e(err);
	          } finally {
	            _iterator15.f();
	          }

	          for (var _i = 1; _i < _c.vertices.length; _i++) {
	            stGraph.removeVertex(_c.vertices[_i]);
	          }
	        } // reverse biconnection

	      } catch (err) {
	        _iterator10.e(err);
	      } finally {
	        _iterator10.f();
	      }

	      var _iterator11 = _createForOfIteratorHelper(biconnectionEdges),
	          _step11;

	      try {
	        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
	          var _e5 = _step11.value;
	          stGraph.removeEdge(_e5);
	        } // reverse planarization

	      } catch (err) {
	        _iterator11.e(err);
	      } finally {
	        _iterator11.f();
	      }

	      var stgVertexPoints = this.vertexPoints;
	      this.vertexPoints = new Map();

	      var _iterator12 = _createForOfIteratorHelper(graph.vertices),
	          _step12;

	      try {
	        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
	          var _v6 = _step12.value;
	          this.vertexPoints.set(_v6, stgVertexPoints.get(stGraph.vertexOrigToCopyMap.get(_v6)));
	        }
	      } catch (err) {
	        _iterator12.e(err);
	      } finally {
	        _iterator12.f();
	      }

	      var stgEdgePoints = this.edgePoints;
	      this.edgePoints = new Map();

	      var _iterator13 = _createForOfIteratorHelper(graph.edges),
	          _step13;

	      try {
	        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
	          var _e6 = _step13.value;

	          if (stgEdgePoints.has(stGraph.edgeOrigToCopyMap.get(_e6))) {
	            this.edgePoints.set(_e6, stgEdgePoints.get(stGraph.edgeOrigToCopyMap.get(_e6)));
	          }
	        }
	      } catch (err) {
	        _iterator13.e(err);
	      } finally {
	        _iterator13.f();
	      }

	      var _iterator14 = _createForOfIteratorHelper(nonplanarReplacement.entries()),
	          _step14;

	      try {
	        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
	          var _step14$value = _slicedToArray(_step14.value, 2),
	              _edge3 = _step14$value[0],
	              _path2 = _step14$value[1];

	          this.edgePoints.set(_edge3, this.mergePath(_path2, stgEdgePoints));
	        }
	      } catch (err) {
	        _iterator14.e(err);
	      } finally {
	        _iterator14.f();
	      }

	      this.drawingGrid = new DrawingGrid(graph, this.vertexPoints, this.edgePoints);
	      return this.applyGrid(this.drawingGrid);
	    }
	  }, {
	    key: "applyGrid",
	    value: function applyGrid(grid) {
	      var graph = this.graph;
	      if (this.refine) grid.refine(1);
	      grid.setCellDimensions(function (v) {
	        return {
	          width: v.width,
	          height: v.height
	        };
	      }, this.padding, this.padding + this.minLaneSize);

	      var _iterator16 = _createForOfIteratorHelper(graph.vertices),
	          _step16;

	      try {
	        for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
	          var v = _step16.value;
	          var gp = grid.vertexPoints.get(v);
	          var p = grid.getPosition(gp);
	          v.x = p.x;
	          v.y = p.y;
	        }
	      } catch (err) {
	        _iterator16.e(err);
	      } finally {
	        _iterator16.f();
	      }

	      var _iterator17 = _createForOfIteratorHelper(graph.edges),
	          _step17;

	      try {
	        for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
	          var edge = _step17.value;
	          var points = [];

	          var _gp = grid.edgePoints.get(edge);

	          for (var i = 0; i < _gp.length; ++i) {
	            var _p = grid.getEdgePointPosition(_gp[i], edge, this.minLaneSize, this.minLaneSize);

	            if (i == 0 || !_gp[i].equals(_gp[i - 1])) points.push(new drawing.Point(_p.x, _p.y));
	          }

	          edge.points = points;
	          this.alignEndsToNode(edge);
	        }
	      } catch (err) {
	        _iterator17.e(err);
	      } finally {
	        _iterator17.f();
	      }

	      return true;
	    }
	  }, {
	    key: "alignEndsToNode",
	    value: function alignEndsToNode(edge) {
	      var p = edge.points;
	      var e = p.length - 1;
	      var x = p[0].x;
	      var y = p[0].y;
	      var orect = drawing.Rect.fromVertex(edge.origin);
	      if (p[0].x < p[1].x) x = orect.right();else if (p[0].x > p[1].x) x = orect.left();else if (p[0].y < p[1].y) y = orect.bottom();else if (p[0].y > p[1].y) y = orect.top();
	      p[0] = new drawing.Point(x, y);
	      x = p[e].x;
	      y = p[e].y;
	      var drect = drawing.Rect.fromVertex(edge.destination);
	      if (p[e].x < p[e - 1].x) x = drect.right();else if (p[e].x > p[e - 1].x) x = drect.left();else if (p[e].y < p[e - 1].y) y = drect.bottom();else if (p[e].y > p[e - 1].y) y = drect.top();
	      p[e] = new drawing.Point(x, y);
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	  }, {
	    key: "reverseRange",
	    value: function reverseRange(array, l, r) {
	      var d = Math.floor((r - l + 1) / 2);

	      for (var i = 0; i < d; i++) {
	        var t = array[l + i];
	        array[l + i] = array[r - i];
	        array[r - i] = t;
	      }
	    }
	  }, {
	    key: "mergePaths",
	    value: function mergePaths(v, c, rs, re, step) {
	      var dummyPath = [];
	      var p = v;

	      for (var i = rs; i != re; i += step) {
	        var d = c.vertices[i];

	        var _iterator18 = _createForOfIteratorHelper(d.edges),
	            _step18;

	        try {
	          for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
	            var _e7 = _step18.value;

	            if (_e7.origin == p) {
	              dummyPath.push.apply(dummyPath, _toConsumableArray(this.edgePoints.get(_e7)));
	              break;
	            }

	            if (_e7.destination == p) {
	              var _destPoints = this.edgePoints.get(_e7);

	              _destPoints.reverse();

	              dummyPath.push.apply(dummyPath, _toConsumableArray(_destPoints));
	              break;
	            }
	          }
	        } catch (err) {
	          _iterator18.e(err);
	        } finally {
	          _iterator18.f();
	        }

	        var realEdges = [];

	        var _iterator19 = _createForOfIteratorHelper(d.edges),
	            _step19;

	        try {
	          for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
	            var _e8 = _step19.value;
	            if (!_e8.temporary) realEdges.push(_e8);
	          }
	        } catch (err) {
	          _iterator19.e(err);
	        } finally {
	          _iterator19.f();
	        }

	        for (var _i2 = 0, _realEdges = realEdges; _i2 < _realEdges.length; _i2++) {
	          var e = _realEdges[_i2];

	          if (e.origin == d) {
	            e.changeOrigin(v);
	            var path = dummyPath.slice();
	            path.push.apply(path, _toConsumableArray(this.edgePoints.get(e)));
	            this.edgePoints.set(e, path);
	          } else if (e.destination == d) {
	            e.changeDestination(v);

	            var _path3 = this.edgePoints.get(e);

	            var destPoints = dummyPath.slice();
	            destPoints.reverse();

	            _path3.push.apply(_path3, _toConsumableArray(destPoints));
	          }
	        }

	        p = d;
	      }
	    }
	  }, {
	    key: "mergePath",
	    value: function mergePath(edges, stgEdgePoints) {
	      var path = [];

	      var _iterator20 = _createForOfIteratorHelper(edges),
	          _step20;

	      try {
	        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
	          var e = _step20.value;
	          path.push.apply(path, _toConsumableArray(stgEdgePoints.get(e)));
	        }
	      } catch (err) {
	        _iterator20.e(err);
	      } finally {
	        _iterator20.f();
	      }

	      return path;
	    }
	    /**
	    * Gets or sets a value indicating whether to refine the layout.
	    * @type {Boolean}
	       * @summary True to refine the layout, or false otherwise.
	    */

	  }, {
	    key: "refine",
	    get: function get() {
	      return this._refine;
	    },
	    set: function set(value) {
	      this._refine = value;
	    }
	    /**
	    * Gets or sets a value indicating how much space to leave between nodes in adjacent lanes.
	    * @type {Number}
	       * @summary The space to leave between nodes in adjacent lanes.
	    */

	  }, {
	    key: "padding",
	    get: function get() {
	      return this._padding;
	    },
	    set: function set(value) {
	      this._padding = value;
	    }
	    /**
	    * Gets or sets a value indicating the minimum size of a lane.
	    * @type {Number}
	       * @summary The minimum size of a lane.
	    */

	  }, {
	    key: "minLaneSize",
	    get: function get() {
	      return this._minLaneSize;
	    },
	    set: function set(value) {
	      this._minLaneSize = value;
	    }
	  }]);

	  return OrthogonalLayout;
	}(Layout);

	/**
	* @class Implements a radial tree layout algorithm.
	* @augments Layout
	*/

	var RadialTreeLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(RadialTreeLayout, _Layout);

	  var _super = _createSuper(RadialTreeLayout);

	  /**
	  * Initializes a new instance of the RadialTreeLayout class.
	  * @constructor
	  */
	  function RadialTreeLayout() {
	    var _this;

	    _classCallCheck(this, RadialTreeLayout);

	    _this = _super.call(this);
	    /**
	    * The space to leave between adjacent levels of the tree.
	    */

	    _this.levelDistance = 10;
	    /**
	    * Indicates whether to keep the root node at its original position.
	    */

	    _this.keepRootPosition = false;
	    /**
	    * The orientation of the arranged graph.
	    */

	    _this.direction = LayoutDirection.TopToBottom;
	    /**
	    * The stretch factor.
	    */

	    _this.stretchFactor = 1;
	    _this.reversedLinks = false;
	    return _this;
	  }
	  /**
	  * Applies the layout to the specified graph.
	  * @param {Graph} graph The graph to arrange.
	  */


	  _createClass(RadialTreeLayout, [{
	    key: "arrange",
	    value: function arrange(graph) {
	      var root;
	      var th = new TreeHelper(this.reversedLinks);
	      this.treeHelper = th;
	      graph.vertices.forEach(function (v) {
	        var parentEdges = th.parentEdges(v);

	        if (parentEdges.length == 0) {
	          root = v;
	          return $break;
	        }
	      });
	      if (!root) return $skipLayout;
	      this.tree = graph.tree(root, this.reversedLinks);
	      if (!this.tree) return $skipLayout; // Preserve the root position

	      var rootX = root.x;
	      var rootY = root.y; // Place the root at (0, 0)

	      root.x = 0;
	      root.y = 0; // Set root's bisectors

	      var deg = 0;

	      switch (this.direction) {
	        case LayoutDirection.TopToBottom:
	          deg = 270;
	          break;

	        case LayoutDirection.BottomToTop:
	          deg = 90;
	          break;

	        case LayoutDirection.LeftToRight:
	          deg = 180;
	          break;

	        case LayoutDirection.RightToLeft:
	          deg = 0;
	          break;
	      }

	      root.leftBisectorData = deg;
	      root.rightBisectorData = deg + 360; // Iterate through all levels and arrange them

	      for (var l = 0; l < this.tree.treeLevels.length - 1; l++) {
	        this.arrangeLevel(l);
	      } // Offset the whole tree structure


	      var xoff = 0;
	      var yoff = 0;

	      if (this.keepRootPosition) {
	        var newRootX = root.x;
	        var newRootY = root.y;
	        xoff = rootX - newRootX;
	        yoff = rootY - newRootY;
	      } else {
	        // Calculate the bounding rect of the entire tree's
	        var rc = this.calcBounds();
	        xoff = -rc.x + this.margins;
	        yoff = -rc.y + this.margins;
	      }

	      for (var i = 0; i < this.tree.treeLevels.length; i++) {
	        var treeLevel = this.tree.treeLevels[i];

	        for (var j = 0; j < treeLevel.length; j++) {
	          var node = treeLevel[j]; // offset

	          node.x += xoff;
	          node.y += yoff; // stretch

	          var soff = (node.x - this.tree.root.x) * this.stretchFactor;
	          node.x = this.tree.root.x + soff;
	        }
	      }

	      return true;
	    }
	  }, {
	    key: "arrangeLevel",
	    value: function arrangeLevel(parentLevel) {
	      // Calculate radiuses
	      var rad = this.calcRadius(parentLevel + 1);
	      var nrad = this.calcRadius(parentLevel + 2);
	      var angle = 90 - Math.asin(rad / nrad) * 180 / Math.PI;
	      var parents = this.tree.treeLevels[parentLevel];

	      for (var i = 0; i < parents.length; i++) {
	        var parent = parents[i];
	        var children = this.tree.childrenOf(parent);
	        if (children.length == 0) continue; // Acquire parent's bisectors

	        var lbis = parent.leftBisectorData;
	        var rbis = parent.rightBisectorData;
	        var dist;
	        var deg; // Calculate the angular distance between child nodes

	        if (parentLevel != 0) {
	          if (children.length == 1) {
	            dist = 0;
	            deg = parent.angleData;
	          } else {
	            dist = (rbis - lbis) / children.length;
	            deg = lbis + dist / 2;
	          }
	        } else {
	          dist = (rbis - lbis) / children.length;
	          deg = lbis;
	        } // Place children on their appropriate positions


	        children.forEach(function (child) {
	          var x = rad * Math.cos(Math.PI * deg / 180);
	          var y = -rad * Math.sin(Math.PI * deg / 180);
	          child.x = x;
	          child.y = y; // Store the angle in the runtime data

	          child.angleData = deg;
	          deg += dist;
	        });
	      }

	      if (parentLevel == this.tree.treeLevels.length - 1) return $skipLayout; // Calculate the bisector limits
	      // for all nodes just arranged

	      for (var p = 0; p < parents.length; p++) {
	        var parent = parents[p];
	        var children = this.tree.childrenOf(parent);

	        for (var i = 0; i < children.length; i++) {
	          var n1 = null,
	              n3 = null;
	          var n2 = children[i];
	          var level = this.tree.treeLevels[parentLevel + 1];
	          var i2 = level.indexOf(n2);
	          var i1 = i2 - 1;
	          var i3 = i2 + 1;
	          if (this.tree.childrenOf(n2).length == 0) continue; // Search backwards for sibling with children

	          var turned1 = false,
	              turned2 = false;

	          while (true) {
	            if (i1 < 0) {
	              i1 = level.length - 1;
	              turned1 = true;
	            }

	            n1 = level[i1--];
	            if (this.tree.childrenOf(n1).length == 0) continue;
	            break;
	          } // Search forwards for sibling with children


	          while (true) {
	            if (i3 >= level.length) {
	              i3 = 0;
	              turned2 = true;
	            }

	            n3 = level[i3++];
	            if (this.tree.childrenOf(n3).length == 0) continue;
	            break;
	          }

	          var a1, a2, a3;
	          var b1, b2;
	          var t1, t2; // Calculate the bisectors

	          a1 = n1.angleData;
	          a2 = n2.angleData;
	          a3 = n3.angleData;
	          if (turned1) a1 -= 360;
	          if (turned2) a3 += 360;
	          b1 = (a1 + a2) / 2;
	          b2 = (a2 + a3) / 2;

	          if (nrad > 0) {
	            // Calculate tangents
	            t1 = a2 - angle;
	            t2 = a2 + angle;

	            if (this.tree.childrenOf(parent).length == 1 && parentLevel == 0) {
	              b1 = t1;
	              b2 = t2;
	            } else {
	              b1 = Math.max(b1, t1);
	              b2 = Math.min(b2, t2);
	            }

	            if (n1 == n2 && i != 0) b1 = t1;
	            if (n2 == n3) b2 = t2;
	            b1 += 0.001;
	            b2 -= 0.001;
	          }

	          n2.leftBisectorData = Math.min(b1, b2);
	          n2.rightBisectorData = Math.max(b1, b2);
	        }
	      }
	    }
	  }, {
	    key: "calcBounds",
	    value: function calcBounds() {
	      var rect;

	      for (var i = 0; i < this.tree.treeLevels.length; i++) {
	        var treeLevel = this.tree.treeLevels[i];

	        for (var j = 0; j < treeLevel.length; j++) {
	          var node = treeLevel[j];
	          var nodeRect = drawing.Rect.fromVertex(node);
	          if (!rect) rect = nodeRect;else rect = rect.union(nodeRect);
	        }
	      }

	      return rect;
	    }
	  }, {
	    key: "calcRadius",
	    value: function calcRadius(level) {
	      if (level >= this.tree.treeLevels.length) return this.levelDistance;
	      if (level - 1 < 0) return 0; // Calculate the distance between (level - 1)-th and level-th circles

	      var maxRad1 = 0,
	          maxRad2 = 0;
	      this.tree.treeLevels[level - 1].forEach(function (node) {
	        var maxSide = Math.max(node.width, node.height);
	        var radius = maxSide / 2;
	        maxRad1 = Math.max(maxRad1, radius);
	      });
	      this.tree.treeLevels[level].forEach(function (node) {
	        var maxSide = Math.max(node.width, node.height);
	        var radius = maxSide / 2;
	        maxRad2 = Math.max(maxRad2, radius);
	      });
	      return maxRad1 + maxRad2 + this.levelDistance + this.calcRadius(level - 1);
	    }
	  }, {
	    key: "getType",
	    value: function getType() {
	      return this.constructor.__typeName;
	    }
	    /**
	    * Gets or sets the space to leave between adjacent levels of the tree.
	    * @type {Number}
	    * @summary The space to leave between adjacent levels of the tree.
	    */

	  }, {
	    key: "levelDistance",
	    get: function get() {
	      return this._levelDistance;
	    },
	    set: function set(value) {
	      this._levelDistance = value;
	    }
	    /**
	    * Gets or sets a value indicating whether to keep the root node at its original position.
	    * @type {Boolean}
	    * @summary true if the root node should be kept at its original position, or false otherwise.
	    */

	  }, {
	    key: "keepRootPosition",
	    get: function get() {
	      return this._keepRootPosition;
	    },
	    set: function set(value) {
	      this._keepRootPosition = value;
	    }
	    /**
	    * Gets or sets the orientation of the arranged graph.
	    * @type {LayoutDirection}
	    * @summary A member of the LayoutDirection enumeration.
	    */

	  }, {
	    key: "direction",
	    get: function get() {
	      return this._direction;
	    },
	    set: function set(value) {
	      this._direction = value;
	    }
	    /**
	    * Gets or sets the stretch factor in radial layouts.
	    * @type {Number}
	    * @summary The stretch factor.
	    */

	  }, {
	    key: "stretchFactor",
	    get: function get() {
	      return this._stretchFactor;
	    },
	    set: function set(value) {
	      this._stretchFactor = value;
	    }
	    /**
	    * Gets or sets a value indicating the link direction that relates parent nodes to child nodes.
	    * @type {Boolean}
	       * @summary true to indicate reversed direction (links point to parent nodes), or false otherwise.
	    */

	  }, {
	    key: "reversedLinks",
	    get: function get() {
	      return this._reversedLinks;
	    },
	    set: function set(value) {
	      this._reversedLinks = value;
	    }
	  }]);

	  return RadialTreeLayout;
	}(Layout);

	var AdjacencyMatrix = function AdjacencyMatrix(graph) {
	  _classCallCheck(this, AdjacencyMatrix);

	  var vertexCount = graph.vertices.length;
	  var edgeCount = graph.edges.length;
	  var adjacent = new collections.Grid(vertexCount, vertexCount);
	  var edge = new collections.Grid(edgeCount, edgeCount);

	  var _iterator = _createForOfIteratorHelper(graph.edges),
	      _step;

	  try {
	    for (_iterator.s(); !(_step = _iterator.n()).done;) {
	      var link = _step.value;
	      var zo = link.origin.index;
	      var zd = link.destination.index;
	      adjacent.set(zd, zo, true);
	      adjacent.set(zo, zd, true);
	      edge.set(zo, zd, true);
	    }
	  } catch (err) {
	    _iterator.e(err);
	  } finally {
	    _iterator.f();
	  }

	  this.adjacent = adjacent;
	  this.edge = edge;
	};

	/**
	* @class Implements a grid graph layout algorithm.
	* @augments Layout
	*/

	var GridLayout = /*#__PURE__*/function (_Layout) {
	  _inherits(GridLayout, _Layout);

	  var _super = _createSuper(GridLayout);

	  /**
	  * Initializes a new instance of the GridLayout class.
	  * @constructor
	  */
	  function GridLayout() {
	    var _this;

	    _classCallCheck(this, GridLayout);

	    _this = _super.call(this);
	    _this.startNode = null;
	    _this.endNode = null;
	    _this.iterations = 3000;
	    _this.gridSize = 25;
	    _this.timeLimit = 10000;
	    _this.useLongestPath = true;
	    return _this;
	  }

	  _createClass(GridLayout, [{
	    key: "setsLinkEndPoints",
	    get: function get() {
	      return false;
	    }
	  }, {
	    key: "setsLinkPoints",
	    get: function get() {
	      return false;
	    }
	    /**
	    * Applies the layout to the specified graph.
	    * @param {Graph} graph The graph to arrange.
	    */

	  }, {
	    key: "arrange",
	    value: function arrange(graph) {
	      graph.setItemIndices();
	      this.graph = graph;
	      this.adjacencyMatrix = new AdjacencyMatrix(graph);

	      if (this.useLongestPath) {
	        var path = null; // Find the longest path between the start and the end node

	        var startVertex = this.startNode && this.startNode.vertex;
	        var endVertex = this.endNode && this.endNode.vertex;

	        if (startVertex && endVertex) {
	          path = PathFinder.findLongestPath(graph, startVertex, endVertex);
	        } else {
	          path = PathFinder.findLongUndirectedPath(graph, this.timeLimit);
	        }

	        if (path == null) return; // Build path consisting of the corresponding GraphNode-s

	        this.backbone = [];

	        var _iterator = _createForOfIteratorHelper(path.nodes),
	            _step;

	        try {
	          for (_iterator.s(); !(_step = _iterator.n()).done;) {
	            var node = _step.value;
	            this.backbone.push(node);
	          }
	        } catch (err) {
	          _iterator.e(err);
	        } finally {
	          _iterator.f();
	        }
	      } else {
	        this.backbone = _toConsumableArray(graph.vertices);
	      }

	      var bestGrid = this.initGrid();
	      var bestEstimation = Number.MAX_VALUE;
	      var maxShift = Math.max(4, Math.floor(this.gridWidth / 10));

	      while (maxShift > 0) {
	        for (var iter = 0; iter < (maxShift > 2 ? this.iterations : Math.floor(this.iterations / 5) * maxShift * graph.vertices.length); ++iter) {
	          var grid = this.scrambleGrid(bestGrid, maxShift, iter);
	          var estimation = this.evaluateGrid(grid, maxShift);

	          if (estimation < bestEstimation) {
	            bestEstimation = estimation;
	            bestGrid = grid;
	          } else {
	            this.applyGrid(bestGrid);
	          }
	        }

	        maxShift--;
	      }

	      this.placeObjects(bestGrid);
	    }
	  }, {
	    key: "countIterations",
	    value: function countIterations(maxShift) {
	      var iterations = 0;

	      while (maxShift > 0) {
	        iterations += maxShift > 2 ? this.iterations : Math.floor(this.iterations / 5) * maxShift * this.graph.vertices.length;
	        maxShift--;
	      }

	      return iterations;
	    }
	  }, {
	    key: "initGrid",
	    value: function initGrid() {
	      var nodeCount = this.graph.vertices.length;
	      this.gridWidth = this.gridHeight = Math.ceil(Math.sqrt(nodeCount)) + 2;
	      var grid = new collections.Grid(this.gridWidth + 2, this.gridHeight + 2);
	      var node0 = this.backbone[0];
	      node0.gridPosition = new drawing.Point(0, 0);
	      grid.set(1, 1, node0);
	      var perRow = Math.max(1, Math.floor(this.backbone.length / this.gridHeight) + 1);
	      var curRow = 0;
	      var curCol = 0;
	      var c = 0;

	      for (var i = 0; i < this.backbone.length - 1; i++) {
	        var nodeCol = Math.floor(curCol) + c;
	        var nodeRow = curRow;
	        var node = this.backbone[i];
	        node.gridPosition = new drawing.Point(nodeCol, nodeRow);
	        grid.set(1 + nodeCol, 1 + nodeRow, node);
	        c++;

	        if (c == perRow) {
	          c = 0;
	          curCol += (this.gridWidth - perRow) / this.gridHeight;
	          curRow++;
	        }
	      }

	      c = 0;

	      for (var i = 0; i < nodeCount; i++) {
	        var nodeCol = i % this.gridHeight;
	        var nodeRow = Math.floor(i / this.gridHeight);
	        if (grid.get(1 + nodeCol, 1 + nodeRow) != null) continue;

	        while (c < nodeCount && this.backbone.includes(this.graph.vertices[c])) {
	          c++;
	        }

	        if (c == nodeCount) break;
	        var node = this.graph.vertices[c];
	        node.gridPosition = new drawing.Point(nodeCol, nodeRow);
	        grid.set(1 + nodeCol, 1 + nodeRow, node);
	        if (c == nodeCount - 1) break;
	        c++;
	      }

	      var nodeN = this.backbone[this.backbone.length - 1];
	      nodeN.gridPosition = new drawing.Point(this.gridWidth - 1, this.gridHeight - 1);
	      grid.set(1 + this.gridWidth - 1, 1 + this.gridHeight - 1, nodeN);
	      return grid;
	    }
	  }, {
	    key: "scrambleGrid",
	    value: function scrambleGrid(grid, maxShift, iter) {
	      // todo: perhaps it should not be entirely random
	      // but try to move nodes with more links in the direction of links
	      var newGrid = grid.shallowCopy();

	      if (maxShift > 2) {
	        for (var i = 0; i < this.gridWidth; i++) {
	          for (var j = 0; j < this.gridHeight; ++j) {
	            this.scrambleGridStep(newGrid, maxShift, iter, i, j);
	          }
	        }
	      } else {
	        var c = iter % this.graph.vertices.length;
	        var pt = this.graph.vertices[c].gridPosition;
	        this.scrambleGridStep(newGrid, maxShift, iter, pt.x, pt.y);
	      }

	      return newGrid;
	    }
	  }, {
	    key: "calcLinkDir",
	    value: function calcLinkDir(node) {
	      var xEval = 0,
	          yEval = 0;
	      var gridPos1 = node.gridPosition;

	      var _iterator2 = _createForOfIteratorHelper(node.outEdges),
	          _step2;

	      try {
	        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
	          var link = _step2.value;
	          var gridPos2 = link.destination.gridPosition;
	          xEval += gridPos2.x - gridPos1.x;
	          yEval += gridPos2.y - gridPos1.y;
	        }
	      } catch (err) {
	        _iterator2.e(err);
	      } finally {
	        _iterator2.f();
	      }

	      var _iterator3 = _createForOfIteratorHelper(node.inEdges),
	          _step3;

	      try {
	        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
	          var link = _step3.value;
	          var gridPos2 = link.origin.gridPosition;
	          xEval += gridPos2.x - gridPos1.x;
	          yEval += gridPos2.y - gridPos1.y;
	        }
	      } catch (err) {
	        _iterator3.e(err);
	      } finally {
	        _iterator3.f();
	      }

	      if (xEval > 0) xEval = 1;
	      if (xEval < 0) xEval = -1;
	      if (yEval > 0) yEval = 1;
	      if (yEval < 0) yEval = -1;
	      return new drawing.Vector(xEval, yEval);
	    }
	  }, {
	    key: "scrambleGridStep",
	    value: function scrambleGridStep(newGrid, maxShift, iter, i, j) {
	      var node1 = newGrid.get(1 + i, 1 + j);
	      if (node1 == null) return;
	      var col = i;
	      var row = j; // Choose a new position

	      var dir = this.calcLinkDir(node1);
	      var newCol = maxShift > 1 ? col + dir.x * randomInt(0, maxShift + 1) + randomInt(-1, 1 + 1) : col + dir.x * randomInt(0, 1 + 1);
	      var newRow = maxShift > 1 ? row + dir.y * randomInt(0, maxShift + 1) + randomInt(-1, 1 + 1) : row + dir.y * randomInt(0, 1 + 1);
	      if (newCol < 0) newCol = 0;
	      if (newCol >= this.gridWidth) newCol = this.gridWidth - 1;
	      if (newRow < 0) newRow = 0;
	      if (newRow >= this.gridHeight) newRow = this.gridHeight - 1; // Swap node1 with what's at the new pos

	      var node2 = newGrid.get(1 + newCol, 1 + newRow); // Start & end nodes are static

	      var startNode = this.startNode;
	      var endNode = this.endNode;

	      if (startNode != null) {
	        if (node1 == startNode.vertex || node2 != null && node2 == startNode.vertex) return;
	      }

	      if (endNode != null) {
	        if (node1 == endNode.vertex || node2 != null && node2 == endNode.vertex) return;
	      }

	      newGrid.set(1 + newCol, 1 + newRow, node1);
	      newGrid.set(1 + i, 1 + j, node2); //node1.SetData(_GridPos, new Point(newCol, newRow));

	      node1.gridPosition = new drawing.Point(newCol, newRow);
	      if (node2 != null) //node2.SetData(_GridPos, new Point(i, j));
	        node2.gridPosition = new drawing.Point(i, j);
	    }
	  }, {
	    key: "evaluateGrid",
	    value: function evaluateGrid(grid, maxShift) {
	      this.applyGrid(grid);
	      var evaluation = 0; // Total link length; shorter links mean connected nodes are closer
	      // so we would like that sum to be minimal

	      var _iterator4 = _createForOfIteratorHelper(this.graph.edges),
	          _step4;

	      try {
	        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
	          var link = _step4.value;
	          var gridPos1 = link.origin.gridPosition;
	          var gridPos2 = link.destination.gridPosition;
	          var dx = Math.abs(gridPos1.x - gridPos2.x);
	          var dy = Math.abs(gridPos1.y - gridPos2.y);
	          if (dx + dy > 1) evaluation += dx * dx + dy * dy;
	        } // add penalty cost to unconnected nodes that are close to each other

	      } catch (err) {
	        _iterator4.e(err);
	      } finally {
	        _iterator4.f();
	      }

	      var _iterator5 = _createForOfIteratorHelper(this.graph.vertices),
	          _step5;

	      try {
	        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
	          var node = _step5.value;
	          var gridPos = node.gridPosition;
	          var col = gridPos.x;
	          var row = gridPos.y;
	          var toadd = 0;
	          var neighbor = grid.get(col + 1, row);
	          if (neighbor != null && !this.adjacencyMatrix.adjacent[(node.index, neighbor.index)]) toadd += 1;
	          neighbor = grid.get(col, row + 1);
	          if (neighbor != null && !this.adjacencyMatrix.adjacent[(node.index, neighbor.index)]) toadd += 1;
	          evaluation += toadd;
	        }
	      } catch (err) {
	        _iterator5.e(err);
	      } finally {
	        _iterator5.f();
	      }

	      return evaluation;
	    }
	  }, {
	    key: "applyGrid",
	    value: function applyGrid(grid) {
	      for (var i = 0; i < this.gridWidth; ++i) {
	        for (var j = 0; j < this.gridHeight; ++j) {
	          var node = grid.get(1 + i, 1 + j);
	          if (node != null) node.gridPosition = new drawing.Point(i, j);
	        }
	      }
	    }
	  }, {
	    key: "placeObjects",
	    value: function placeObjects(grid) {
	      for (var i = 0; i < this.gridWidth; ++i) {
	        for (var j = 0; j < this.gridHeight; ++j) {
	          var node = grid.get(1 + i, 1 + j);

	          if (node != null) {
	            node.x = i * this.gridSize + this.gridSize / 2 - node.width / 2;
	            node.y = j * this.gridSize + this.gridSize / 2 - node.height / 2;
	          }
	        }
	      }
	    }
	    /**
	    * Gets or sets the node that is placed at the upper left corner of the grid.
	    * @type {DiagramNode}
	       * @summary An instance of the DiagramNode class. The default is null.
	    */

	  }, {
	    key: "startNode",
	    get: function get() {
	      return this._startNode;
	    },
	    set: function set(value) {
	      this._startNode = value;
	    }
	    /**
	    * Gets or sets the node that is placed at the lower right corner of the grid.
	    * @type {DiagramNode}
	       * @summary An instance of the DiagramNode class. Default value is null.
	    */

	  }, {
	    key: "endNode",
	    get: function get() {
	      return this._endNode;
	    },
	    set: function set(value) {
	      this._endNode = value;
	    }
	    /**
	    * Gets or sets for how many iterations to run the grid layout algorithm.
	    * @type {Number}
	       * @summary An integer number specifying the number of iterations. The default is 3000.
	    */

	  }, {
	    key: "iterations",
	    get: function get() {
	      return this._iterations;
	    },
	    set: function set(value) {
	      this._iterations = value;
	    }
	    /**
	    * Gets or sets the desired distance between adjacent grid points.
	    * @type {Number}
	       * @summary A number specifying the grid size. The default is 25.
	    */

	  }, {
	    key: "gridSize",
	    get: function get() {
	      return this._gridSize;
	    },
	    set: function set(value) {
	      this._gridSize = value;
	    }
	    /**
	    * Gets or sets a time-out value for the path-finding part of the grid layout algorithm.
	    * @type {Number}
	       * @summary An integer value specifying time-out in milliseconds. The default is 10000 (10 seconds).
	    */

	  }, {
	    key: "timeLimit",
	    get: function get() {
	      return this._timeLimit;
	    },
	    set: function set(value) {
	      this._timeLimit = value;
	    }
	    /**
	    * Gets or sets a value indicating whether the algorithm should arrange nodes around the longest path in the graph.
	    * @type {Boolean} 
	       * @summary true to look for the longest path in the graph and arrange nodes around it; otherwise, false.
	    */

	  }, {
	    key: "useLongestPath",
	    get: function get() {
	      return this._useLongestPath;
	    },
	    set: function set(value) {
	      this._useLongestPath = value;
	    }
	  }]);

	  return GridLayout;
	}(Layout);

	function randomInt(minValue, maxValue) {
	  var range = maxValue - minValue;
	  return minValue + Math.floor(Math.random() * range);
	}

	exports.Anchoring = Anchoring;
	exports.AssistantPosition = AssistantPosition;
	exports.AssistantType = AssistantType;
	exports.BorderedTreeLayout = BorderedTreeLayout;
	exports.FlowchartLayout = FlowchartLayout;
	exports.FractalLayout = FractalLayout;
	exports.Graph = Graph;
	exports.GridLayout = GridLayout;
	exports.LayeredLayout = LayeredLayout;
	exports.LayoutDirection = LayoutDirection;
	exports.MultipleGraphsPlacement = MultipleGraphsPlacement;
	exports.Orientation = Orientation;
	exports.OrthogonalLayout = OrthogonalLayout;
	exports.PathFinder = PathFinder;
	exports.RadialTreeLayout = RadialTreeLayout;
	exports.SpringLayout = SpringLayout;
	exports.TopologicalLayout = TopologicalLayout;
	exports.TreeLayout = TreeLayout;
	exports.TreeLayoutLinkType = TreeLayoutLinkType;
	exports.TreeMapLayout = TreeMapLayout;

	Object.defineProperty(exports, '__esModule', { value: true });

})));
