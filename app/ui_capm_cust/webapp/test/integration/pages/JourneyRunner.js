sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ibm/sap/trainings/uicapmcust/test/integration/pages/customersList",
	"ibm/sap/trainings/uicapmcust/test/integration/pages/customersObjectPage"
], function (JourneyRunner, customersList, customersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ibm/sap/trainings/uicapmcust') + '/test/flp.html#app-preview',
        pages: {
			onThecustomersList: customersList,
			onThecustomersObjectPage: customersObjectPage
        },
        async: true
    });

    return runner;
});

