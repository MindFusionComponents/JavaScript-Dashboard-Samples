(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@mindfusion/controls'), require('@mindfusion/common')) :
    typeof define === 'function' && define.amd ? define(['exports', '@mindfusion/controls', '@mindfusion/common'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.MindFusion = global.MindFusion || {}, global.MindFusion.Common = global.MindFusion.Common || {}, global.MindFusion.Common.Collections = {}), global.MindFusion.Controls, global.MindFusion.Common));
}(this, (function (exports, controls, common) { 'use strict';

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

    var __assign = function() {
        __assign = Object.assign || function __assign(t) {
            for (var s, i = 1, n = arguments.length; i < n; i++) {
                s = arguments[i];
                for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
            }
            return t;
        };
        return __assign.apply(this, arguments);
    };

    function __spreadArray(to, from, pack) {
        if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
            if (ar || !(i in from)) {
                if (!ar) ar = Array.prototype.slice.call(from, 0, i);
                ar[i] = from[i];
            }
        }
        return to.concat(ar || Array.prototype.slice.call(from));
    }

    /**
    * @namespace MindFusion.Common.Collections
    */
    /**
     * @class Represents an array of arbitrary objects.
     * @property {Array} items Gets the collection as an array.
     */
    var IEnumerable = /** @class */ (function () {
        /**
         * Initializes a new instance of the IEnumerable class.
         * @param {Array<T>} [items] The underlying array data structure of the collection.
         */
        function IEnumerable(items) {
            var _this = this;
            /**
            * Returns a grouped view of the collection items.
            * @param {string} key The item field to group by.
            */
            this.groupBy = function (key) { return _this.items().reduce(function (result, item) {
                var _a;
                return (__assign(__assign({}, result), (_a = {}, _a[item[key]] = __spreadArray(__spreadArray([], (result[item[key]] || [])), [
                    item,
                ]), _a)));
            }, {}); };
            this._items = items == undefined ? new Array() : items;
        }
        /**
         * Gets the collection as an array.
        * @returns {Array<T>} The underlying array data structure of the collection.
        */
        IEnumerable.prototype.items = function () {
            return this._items;
        };
        /**
        * Gets the collection as an array in reverse order.
        * @returns {Array<T>} The underlying array data structure of the collection in reverse order.
        */
        IEnumerable.prototype.reverse = function () {
            return this._items.reverse();
        };
        /**
        * Gets the element at the given index.
        * @param {Number} index The index.
        * @returns {T} The element at the given index.
        */
        IEnumerable.prototype.item = function (index) {
            return this._items[index];
        };
        /**
        * Gets the number of elements.
        * @returns {Number} The number of elements.
        */
        IEnumerable.prototype.count = function () {
            return this._items.length;
        };
        /**
        * Checks if the given element is present in the collection.
        * @param {T} item The object to check for.
        * @returns {Boolean} True if the element is found, otherwise false.
        */
        IEnumerable.prototype.contains = function (item) {
            return this._items.indexOf(item) > -1;
        };
        /**
        * Adds an object to the end of the collection.
        * @param {T} item The object to add.
        */
        IEnumerable.prototype.add = function (item) {
            this._items.push(item);
        };
        /**
        * Adds a range of elements to the end of the collection.
        * @param {Array} range The range to add.
        */
        IEnumerable.prototype.addRange = function (range) {
            for (var i = 0; i < range.length; i++)
                this._items.push(range[i]);
        };
        /**
        * Removes an element from the collection.
        * @param {T} item The object to remove.
        */
        IEnumerable.prototype.remove = function (item) {
            var index = this._items.indexOf(item);
            if (index > -1)
                this._items.splice(index, 1);
        };
        /**
        * Removes a range of elements starting from the given index.
        * @param {Number} index The starting index of the range.
        * @param {Number} count The length of the range.
        */
        IEnumerable.prototype.removeRange = function (index, count) {
            return this._items.splice(index, count);
        };
        /**
        * Removes the element at the given index.
        * @param {Number} index The index.
        */
        IEnumerable.prototype.removeAt = function (itemIndex) {
            this._items.splice(itemIndex, 1);
        };
        /**
        * Clears the collection.
        */
        IEnumerable.prototype.clear = function () {
            this._items = [];
        };
        /**
        * Creates a copy of the collection.
        * @returns {IEnumerable<T>} A copy of this collection.
        */
        IEnumerable.prototype.clone = function () {
            var result = new IEnumerable();
            result._items = this._items.slice();
            return result;
        };
        /**
            * Copies a range of elements from a source collection to this collection.
            * @param {IEnumerable<T>} source The source collection.
            * @param {Number} [length] The length of the range to copy.
            * @param {Number} [sourceIndex] The starting index of the range to copy.
            * @param {Number} [destinationIndex] The index at which the range should be copied.
            */
        IEnumerable.prototype.copyFrom = function (source, length, sourceIndex, destinationIndex) {
            var l = length == undefined ? source._items.length : length;
            var s = sourceIndex == undefined ? 0 : sourceIndex;
            var d = destinationIndex == undefined ? 0 : destinationIndex;
            for (var i = 0; i < l; i++, s++)
                this._items[d + i] = source._items[s];
        };
        /**
        * Copies a range of elements from this collection to a destination collection.
        * @param {IEnumerable<T>} destination The destination collection.
        * @param {Number} [length] The length of the range to copy.
        * @param {Number} [sourceIndex] The starting index of the range to copy.
        * @param {Number} [destinationIndex] The index at which the range should be copied.
        */
        IEnumerable.prototype.copyTo = function (destination, length, sourceIndex, destinationIndex) {
            var l = length == undefined ? this._items.length : length;
            var s = sourceIndex == undefined ? 0 : sourceIndex;
            var d = destinationIndex == undefined ? 0 : destinationIndex;
            for (var i = 0; i < l; i++, s++) {
                destination._items[d + i] = this._items[s];
            }
        };
        /**
        * Sorts the underlying array.
        * @param {Function} [compareFn] The comparing function.
        */
        IEnumerable.prototype.sort = function (compareFn) {
            this._items.sort(compareFn);
        };
        /**
        * Gets the index of a given object in a collection.
        * @param {T} obj The object to look for.
        * @param {Number} [fromIndex] The starting index to search from.
        * @returns {Number} The index of the object, or -1 if the object is not present in the collection.
        */
        IEnumerable.prototype.indexOfItem = function (obj, fromIndex) {
            if (fromIndex == null) {
                fromIndex = 0;
            }
            else if (fromIndex < 0) {
                fromIndex = Math.max(0, this._items.length + fromIndex);
            }
            for (var i = fromIndex, j = this._items.length; i < j; i++) {
                if (this._items[i] === obj)
                    return i;
            }
            return -1;
        };
        /**
        * Adds an element to the collection at the specified index.
        * @param {Number} index The index.
        * @param {T} item The object to add.
        */
        IEnumerable.prototype.insert = function (index, item) {
            this._items.splice(index, 0, item);
        };
        /**
        * Adds a range of elements  to the collection at the specified index.
        * @param {Number} index The index.
        * @param {Array} range The range to add.
        */
        IEnumerable.prototype.insertRange = function (index, range) {
            for (var i = 0; i < range.length; i++)
                this._items.splice(index + i, 0, range[i]);
        };
        /**
        * Moves an element to the specified index.
        * @param {Number} index The index.
        * @param {T} item The object to move.
        */
        IEnumerable.prototype.move = function (index, item) {
            if (this.indexOfItem(item) > -1) {
                this.remove(item);
                this.insert(index, item);
            }
        };
        /**
        * Returns a new Object array, containing the contents of the collection.
        * @returns {Array<T>} The array.
        */
        IEnumerable.prototype.toArray = function () {
            return this._items.slice(0);
        };
        /**
        * Invokes a transform function on each item and returns the
        * maximum value in a sequence of numbers.
        * @param {Function} selector A transform function to invoke on each element.
        * @returns {Number} The maximum number in the sequence.
        */
        IEnumerable.prototype.max = function (selector) {
            if (this.count() == 0)
                return null;
            var max = Number.NEGATIVE_INFINITY;
            for (var i = 0; i < this.count(); i++) {
                var current = selector(this.item(i));
                max = Math.max(max, current);
            }
            return max;
        };
        /**
        * Invokes a transform function on each item and returns the
        * minimum value in a sequence of numbers.
        * @param {Function} selector A transform function to invoke on each element.
        * @returns {Number} The minimum number in the sequence.
        */
        IEnumerable.prototype.min = function (selector) {
            if (this.count() == 0)
                return null;
            var min = Number.POSITIVE_INFINITY;
            for (var i = 0; i < this.count(); i++) {
                var current = selector(this.item(i));
                min = Math.min(min, current);
            }
            return min;
        };
        /**
        * Computes the sum of the sequence of number values that are
        * obtained by invoking a transform function on each element.
        * @param {Function} selector A transform function to invoke on each element.
        * @returns {Number} The sum of the number values in the sequence.
        */
        IEnumerable.prototype.sum = function (selector) {
            var sum = 0;
            for (var i = 0; i < this.count(); i++)
                sum += selector(this.item(i));
            return sum;
        };
        /**
        * Projects each element of a sequence into a new form.
        * @param {Function} selector A transform function to invoke on each element.
        * @returns {IEnumerable<T>} An collection whose elements are the result
        * of invoking the transform function on each element.
        */
        IEnumerable.prototype.select = function (selector) {
            var result = new IEnumerable();
            for (var i = 0; i < this.count(); i++) {
                var tResult = selector(this.item(i));
                result.add(tResult);
            }
            return result;
        };
        /**
        * Filters a sequence of values based on a predicate.
        * @param {Function} selector A function to test each element for a condition.
        * @returns {IEnumerable} An collection that contains elements from the input sequence that satisfy the condition.
        */
        IEnumerable.prototype.where = function (selector) {
            var result = new IEnumerable();
            for (var i = 0; i < this.count(); i++) {
                var tResult = selector(this.item(i));
                if (tResult)
                    result.add(this.item(i));
            }
            return result;
        };
        /**
        * Returns the first element that satisfies the provided testing function.
        * @param {Function} selector A function to test each element for a condition.
        * @returns {Object} The first element that satisfies the provided testing function.
        */
        IEnumerable.prototype.find = function (selector) {
            for (var i = 0; i < this.count(); i++) {
                var tResult = selector(this.item(i));
                if (tResult)
                    return this.item(i);
            }
            return null;
        };
        /**
        * Executes a provided function once for each element.
        * @param {Function} callback A function to execute for each element.
        * @param {Object} [context] The invokation context.
        */
        IEnumerable.prototype.forEach = function (callback, context) {
            var l = this.count();
            for (var i = 0; i < l; i++)
                callback.call(context, this.items()[i], i, this);
        };
        /**
        * Returns an intersection of the provided list and the current collection.
        * @param {IEnumerable} list The list to intersect with.
        */
        IEnumerable.prototype.intersects = function (list) {
            var result = new IEnumerable();
            for (var _i = 0, list_1 = list; _i < list_1.length; _i++) {
                var element = list_1[_i];
                if (this.contains(element))
                    result.add(element);
            }
            return result;
        };
        /**
        * Returns the first element in the collection.
        * @returns {Object} The first element in the collection.
        */
        IEnumerable.prototype.first = function () {
            if (this.count() > 0)
                return this.items()[0];
            return null;
        };
        /**
        * Returns the last element in the collection.
        * @returns {Object} The last element in the collection.
        */
        IEnumerable.prototype.last = function () {
            if (this.count() > 0)
                return this.items()[this.count() - 1];
            return null;
        };
        return IEnumerable;
    }());
    /**
     * @class Represents an array of arbitrary objects.
     */
    var List = /** @class */ (function (_super) {
        __extends(List, _super);
        /**
         * Initializes a new instance of the List class.
         * @param {Array<T>} [items] The underlying array data structure of the list.
         */
        function List(items) {
            return _super.call(this, items) || this;
        }
        return List;
    }(IEnumerable));
    /**
     * @class Represents a collection of arbitrary objects.
     */
    var ObservableCollection = /** @class */ (function (_super) {
        __extends(ObservableCollection, _super);
        /**
         * Initializes a new instance of the ObservableCollection class.
         * @param {Array<T>} [items] The underlying array data structure of the collection.
         */
        function ObservableCollection(items) {
            var _this = _super.call(this, items) || this;
            _this.m_collectionChanged = new controls.EventDispatcher();
            _this.m_propertyChanged = new controls.EventDispatcher();
            _this.m_collectionChanging = new controls.EventDispatcher();
            return _this;
        }
        /**
        * Raises the collectionChanged event.
        * @param {NotifyCollectionChangedEventArgs} args An instance of the NotifyCollectionChangedEventArgs class.
        */
        ObservableCollection.prototype.onCollectionChanged = function (args) {
            this.m_collectionChanged.raiseEvent(this, args);
        };
        Object.defineProperty(ObservableCollection.prototype, "collectionChanged", {
            /**
             * Occurs when a collection changes.
             * @event collectionChanged
             * @type {EventDispatcher}
             * @property {ObservableCollection<T>} sender
             * @property {NotifyCollectionChangedEventArgs} args
             */
            get: function () { return this.m_collectionChanged; },
            enumerable: false,
            configurable: true
        });
        /**
        * Raises the propertyChanged event.
        * @param {PropertyChangedEventArgs} args An instance of the PropertyChangedEventArgs class.
        */
        ObservableCollection.prototype.onPropertyChanged = function (args) {
            this.m_propertyChanged.raiseEvent(this, args);
        };
        Object.defineProperty(ObservableCollection.prototype, "propertyChanged", {
            /**
             * Occurs when a property value changes.
             * @event propertyChanged
             * @type {EventDispatcher}
             * @property {ObservableCollection<T>} sender
             * @property {PropertyChangedEventArgs} args
             */
            get: function () { return this.m_propertyChanged; },
            enumerable: false,
            configurable: true
        });
        /**
        * Raises the collectionChanging validation event.
        * @param {NotifyCollectionChangingEventArgs} args An instance of the NotifyCollectionChangingEventArgs class.
        */
        ObservableCollection.prototype.onCollectionChanging = function (args) {
            this.m_collectionChanging.raiseEvent(this, args);
            return args.getCancel();
        };
        Object.defineProperty(ObservableCollection.prototype, "collectionChanging", {
            /**
             * Occurs just before an item is added, removed, changed, moved, or the entire list is refreshed.
             * @event collectionChanging
             * @type {EventDispatcher}
             * @property {ObservableCollection<T>} sender
             * @property {NotifyCollectionChangingEventArgs} args
             */
            get: function () { return this.m_collectionChanging; },
            enumerable: false,
            configurable: true
        });
        /**
         * Adds an object to the collection.
         * @param {T} item The item to add.
         */
        ObservableCollection.prototype.add = function (item) {
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Add, [item], this.count())))
                return false;
            _super.prototype.add.call(this, item);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Add, [item], this.count() - 1));
            return true;
        };
        /**
        * Adds a range of elements to the end of the collection.
        * @param {Array} range The range to add.
        */
        ObservableCollection.prototype.addRange = function (range) {
            for (var i = 0; i < range.length; i++) {
                this.add(range[i]);
            }
        };
        /**
        * Adds an item to the collection at the specified index.
        * @param {Number} index The index.
        * @param {Object} item The object to add.
        */
        ObservableCollection.prototype.insert = function (index, item) {
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Add, [item], index)))
                return false;
            _super.prototype.insert.call(this, index, item);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Add, [item], index));
            return true;
        };
        /**
        * Adds a range of elements  to the collection at the specified index.
        * @param {Number} index The index.
        * @param {Array} range The range to add.
        */
        ObservableCollection.prototype.insertRange = function (index, range) {
            for (var i = 0; i < range.length; i++)
                this.insert(index + i, range[i]);
        };
        /**
         * Deletes an object from the collection
         * @param {T} item The item to remove.
         */
        ObservableCollection.prototype.remove = function (item) {
            var removedItem = item;
            var itemIndex = this.indexOfItem(item);
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Remove, [removedItem], itemIndex)))
                return false;
            _super.prototype.remove.call(this, item);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Remove, [removedItem], itemIndex));
            return true;
        };
        /**
         * Deletes a range of elements from the collection
         * @param {Number} index The starting index of the range to remove.
         * @param {Number} count The length of the range to remove.
         */
        ObservableCollection.prototype.removeRange = function (index, count) {
            var itemsToRemove = new IEnumerable();
            _super.prototype.copyTo.call(this, itemsToRemove, count, index);
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Remove, itemsToRemove.toArray(), index)))
                return new Array();
            var items = _super.prototype.removeRange.call(this, index, count);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Remove, items, index));
            return items;
        };
        /**
         * Delete the element at the specified index.
         * @param {Number} itemIndex The index to remove at.
         */
        ObservableCollection.prototype.removeAt = function (itemIndex) {
            var removedItem = this.item(itemIndex);
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Remove, [removedItem], itemIndex)))
                return false;
            _super.prototype.removeAt.call(this, itemIndex);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Remove, [removedItem], itemIndex));
            return true;
        };
        /**
         * Clears the collection
         */
        ObservableCollection.prototype.clear = function () {
            var itemsToRemove = new IEnumerable();
            _super.prototype.copyTo.call(this, itemsToRemove, _super.prototype.count.call(this), 0);
            if (this.onCollectionChanging(new common.NotifyCollectionChangingEventArgs(common.NotifyCollectionChangedAction.Reset, itemsToRemove.toArray(), 0)))
                return;
            _super.prototype.clear.call(this);
            this.onCollectionChanged(new common.NotifyCollectionChangedEventArgs(common.NotifyCollectionChangedAction.Reset, itemsToRemove.toArray(), 0));
        };
        return ObservableCollection;
    }(List));

    exports.IEnumerable = IEnumerable;
    exports.List = List;
    exports.ObservableCollection = ObservableCollection;

    Object.defineProperty(exports, '__esModule', { value: true });

})));
