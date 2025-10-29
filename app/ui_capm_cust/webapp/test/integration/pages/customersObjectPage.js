sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'ibm.sap.trainings.uicapmcust',
            componentId: 'customersObjectPage',
            contextPath: '/customers'
        },
        CustomPageDefinitions
    );
});