var c = MindFusion.Controls;
var db = MindFusion.Dashboards;
var StringType = MindFusion.DataViews.StringType;

var dash;


document.addEventListener("DOMContentLoaded", function () {
	dash = db.DashboardView.create(document.getElementById("dashboard"));

	// Create and add data source
	const customSource = new CustomDataSource('data');
	dash.dashboard.dataSources.add(customSource);

	// Register custom widgets to show in widget palette
	dash.dashboard.registry.register('label-list',
		() => new LabelListWidget(),
		{ displayName: 'LabelList', category: 'Custom' }
	);
	dash.dashboard.registry.register('gallery',
		() => new GalleryWidget(),
		{ displayName: 'Gallery', category: 'Custom' }
	);
	dash.widgetPalette.populate();

	// Create and add data-bound widgets
	const labelList = new LabelListWidget();
	labelList.dataPath = "data.category";
	labelList.labelsPath = "data.labels";
	labelList.dataSource = 'data';
	labelList.id = "labelList";
	dash.addWidget(labelList, 0, 0, 2, 1);

	const gallery = new GalleryWidget();
	gallery.dataPath = "data.images";
	gallery.dataSource = 'data';
	dash.addWidget(gallery, 2, 0, 4, 1);

	// Force the data source to load data and notify widgets
	customSource.refresh();
});

class LabelListWidget extends db.LabelWidget {


	/**
	 * Gets or sets the labels to be displayed.
	 */
	get labelsPath() {
		return this._labelsPath;
	}
	set labelsPath(value) {
		if (this._labelsPath !== value) {
			this._labelsPath = value;
			this.invalidate();
		}
	}
	
	/**
	 * Refreshes a DOM view of the widget with the latest data and properties.
	 */
	createControl(element) {
		super.createControl(element);
		var span = element.querySelector('span');
		span.style.height = "";
		var ul = element.querySelector('ul');
		if (!ul) {
			var ul = document.createElement("ul");
			element.appendChild(ul);
		}
		this.refresh(element);
	}

	refresh(element) {
		
		var ul = element.querySelector('ul');
		if (!ul) return;
		ul.innerHTML = "";
		if (this.labelsPath && this.dashboard) {
			const values = this.dashboard.getValue(this.dataSource, this.labelsPath);
			if (values)
				values.forEach(value => {
					var li = document.createElement("li");
					li.textContent = value;
					ul.appendChild(li);
				});
		}
		super.refresh(element);
	}

	getMetadata() {
		var meta = super.getMetadata();
		meta.set("labelsPath", { dataType: StringType, category: "LabelListWidget" });
		return meta;
	}
}

class GalleryWidget extends db.ImageWidget {

	constructor() {
		super();
		this.index = 0;
	}

	/**
	* Creates the DOM structure for a view of this widget.
	*/
	draw() {
		var content = super.draw();

		content.firstChild.style.maxWidth = "80%";

		var buttonPrev = document.createElement("div");
		buttonPrev.id = "buttonPrev";
		buttonPrev.innerHTML = "&#9664;";
		content.insertBefore(buttonPrev, content.firstChild);
		buttonPrev.addEventListener("click", e => this.onButtonClick(e));

		var buttonNext = document.createElement("div");
		buttonNext.id = "buttonNext";
		buttonNext.innerHTML = "&#9654;";
		content.appendChild(buttonNext);
		buttonNext.addEventListener("click", e => this.onButtonClick(e));

		var label = document.createElement("span");
		content.appendChild(label);

		c.DomUtils.addCssClass(content, "gallery-widget");

		return content;
	}

	/**
	 * Refreshes a DOM view of the widget with the latest data and properties.
	 * @param {HTMLElement} element The root DOM element of the widget view to refresh.
	 */
	refresh(element) {
		if (!element) return;
		if (!(element instanceof HTMLElement)) return;

		const img = element.querySelector('img');
		if (!img) return;

		if (this.dataPath && this.dashboard) {
			this.imageUrls = this.dashboard.getValue(this.dataSource, this.dataPath);
			img.src = String(this.imageUrls[this.index]);
		}

		const label = element.querySelector('span');
		if (label)
			label.textContent = `image ${(this.index + 1).toString()} of ${this.imageUrls.length}`;
	}

	getMetadata() {
		var meta = super.getMetadata();
		meta.set("imageUrl", { exclude: true });
		return meta;
	}

	onButtonClick(e) {
		if (e.target.id == "buttonNext")
			this.index++;
		else
			this.index--;
		if (this.index >= this.imageUrls.length) this.index = 0;
		if (this.index < 0) this.index = this.imageUrls.length - 1;

		dash.canvas.refreshWidget(this);
	}
}

document.getElementById("mode").addEventListener("change", (e) => {
	dash.mode = e.target.value;
});