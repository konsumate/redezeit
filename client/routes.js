import { FlowRouter } from 'meteor/ostrio:flow-router-extra';

FlowRouter.triggers.enter( [ enterFunction ] );
FlowRouter.triggers.exit( [ exitFunction ] );

function enterFunction() {
  console.log( "Entering "+ FlowRouter.getRouteName() );
}

function exitFunction() {
  console.log( "Exiting "+ FlowRouter.getRouteName() );
}

FlowRouter.route('/', {
    name: "home",
    action: function(params, queryParams) {
        Session.set("queryParams", queryParams);
    }
});

