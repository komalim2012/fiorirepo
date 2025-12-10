/*global QUnit*/

sap.ui.define([
	"project2/controller/Vi1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Vi1 Controller");

	QUnit.test("I should test the Vi1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
