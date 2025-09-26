sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"studentdetails/test/integration/pages/StudentsList",
	"studentdetails/test/integration/pages/StudentsObjectPage"
], function (JourneyRunner, StudentsList, StudentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('studentdetails') + '/test/flpSandbox.html#studentdetails-tile',
        pages: {
			onTheStudentsList: StudentsList,
			onTheStudentsObjectPage: StudentsObjectPage
        },
        async: true
    });

    return runner;
});

