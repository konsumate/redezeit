import { Template } from 'meteor/templating';
import { ReactiveVar } from 'meteor/reactive-var';
import { Meteor } from 'meteor/meteor';
import { Session } from 'meteor/session';

import './routes.js';

import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.css';

import './main.html';


Template.hello.onCreated(function helloOnCreated() {
    this.start_label =  new ReactiveVar("▶️");
    this.stop_label =  new ReactiveVar("⏸️ ");

    // first
    Session.set('first', 0);
    Session.set('first_start', 0);
    Session.set('first_current', 0);
    this.first_subject =  new ReactiveVar("Weiblich");
    this.first_label = new ReactiveVar(this.start_label.get());


    // second
    Session.set('second', 0);
    Session.set('second_start', 0);
    Session.set('second_current', 0);
    this.second_subject =  new ReactiveVar("Männlich");
    this.second_label = new ReactiveVar(this.start_label.get());

    // third
    Session.set('third', 0);
    Session.set('third_start', 0);
    Session.set('third_current', 0);
    this.third_subject =  new ReactiveVar("Offen | Divers");
    this.third_label = new ReactiveVar(this.start_label.get());

    this.first_classes = new ReactiveVar("button btn-green");
    this.second_classes = new ReactiveVar("button btn-green");
    this.third_classes = new ReactiveVar("button btn-green");

    let q_params = Session.get("queryParams");
    if ( q_params['p1'] ) {
        this.first_subject.set(q_params['p1']);
    }
    if ( q_params['p2'] ) {
        this.second_subject.set(q_params['p2']);
    }
    if ( q_params['p3'] ) {
        this.third_subject.set(q_params['p3']);
    }

});

Meteor.setInterval(function () {
    let first_start = Session.get("first_start");
    if ( first_start > 0 ) {
        Session.set("first_current", parseFloat( (Date.now() - first_start) / 1000 ).toFixed(2) );
    }
    let second_start = Session.get("second_start");
    if ( second_start > 0 ) {
        Session.set("second_current", parseFloat( (Date.now() - second_start) / 1000 ).toFixed(2) );
    }
    let third_start = Session.get("third_start");
    if ( third_start > 0 ) {
        Session.set("third_current", parseFloat( (Date.now() - third_start) / 1000 ).toFixed(2) );
    }

}, 100);

Template.hello.helpers({
    first() {
        return Session.get("first");
    },
    first_current() {
        return Session.get("first_current");
    },
    first_label() {
        return Template.instance().first_label.get();
    },
    first_subject() {
        return Template.instance().first_subject.get();
    },
    first_classes() {
        return Template.instance().first_classes.get();
    },
    first_prc() {
        return parseFloat( Session.get("first") / ( Session.get("first") + Session.get("second") + Session.get("third") ) * 100 ).toFixed(1)
    },

    second() {
        return Session.get("second");
    },
    second_current() {
        return Session.get("second_current");
    },
    second_label() {
        return Template.instance().second_label.get();
    },
    second_subject() {
        return Template.instance().second_subject.get();
    },
    second_classes() {
        return Template.instance().second_classes.get();
    },
    second_prc(){
        return parseFloat( Session.get("second") / ( Session.get("first") + Session.get("second") + Session.get("third") ) * 100 ).toFixed(1)
    },

    third() {
        return Session.get("third");
    },
    third_current() {
        return Session.get("third_current");
    },
    third_label() {
        return Template.instance().third_label.get();
    },
    third_subject() {
        return Template.instance().third_subject.get();
    },
    third_classes() {
        return Template.instance().third_classes.get();
    },
    third_prc(){
        return parseFloat( Session.get("third") / ( Session.get("first") + Session.get("second") + Session.get("third") ) * 100 ).toFixed(1)
    },

    toTime(seconds) {
      var date = new Date(null);
      date.setSeconds(seconds);
      return date.toISOString().substr(11, 8);
    },
});

function toggle_first(event, instance) {
    let first_start = Session.get("first_start");

    if ( first_start == 0 ) {
        Session.set("first_start", Date.now() );

        // set appearance
        instance.first_label.set(instance.stop_label.get());
        instance.first_classes.set("button btn-red")
    }
    else {
        let delta = ( Date.now() - first_start ) / 1000;
        let total = Session.get("first");
        let newtotal = total + delta;
        Session.set("first", Number(parseFloat(newtotal).toFixed(2)));
        Session.set("first_start",0);

        // set appearance
        instance.first_label.set(instance.start_label.get());
        instance.first_classes.set("button btn-green")
    }
};

function toggle_second(event, instance) {
    let second_start = Session.get("second_start");

    if ( second_start == 0 ) {
        Session.set("second_start", Date.now() );

        // set appearance
        instance.second_label.set(instance.stop_label.get());
        instance.second_classes.set("button btn-red")
    }
    else {
        let delta = ( Date.now() - second_start ) / 1000;
        let total = Session.get("second");
        let newtotal = total + delta;
        Session.set("second", Number(parseFloat(newtotal).toFixed(2)));
        Session.set("second_start",0);

        // set appearance
        instance.second_label.set(instance.start_label.get());
        instance.second_classes.set("button btn-green")
    }

};
function toggle_third(event, instance) {
    let third_start = Session.get("third_start");

    if ( third_start == 0 ) {
        Session.set("third_start", Date.now() );

        // set appearance
        instance.third_label.set(instance.stop_label.get());
        instance.third_classes.set("button btn-red")
    }
    else {
        let delta = ( Date.now() - third_start ) / 1000;
        let total = Session.get("third");
        let newtotal = total + delta;
        Session.set("third", Number(parseFloat(newtotal).toFixed(2)));
        Session.set("third_start",0);

        // set appearance
        instance.third_label.set(instance.start_label.get());
        instance.third_classes.set("button btn-green")
    }

};

Template.hello.events({
    'click #first'(event, instance) {
        let second_start = Session.get("second_start");
        if ( second_start ) {
            toggle_second(event, instance);
        }
        let third_start = Session.get("third_start");
        if ( third_start ) {
            toggle_third(event, instance);
        }
        toggle_first(event, instance);
    },
    'click #second'(event, instance) {
        let first_start = Session.get("first_start");
        if ( first_start ) {
            toggle_first(event, instance);
        }
        let third_start = Session.get("third_start");
        if ( third_start ) {
            toggle_third(event, instance);
        }
        toggle_second(event, instance);
    },
    'click #third'(event, instance) {
        let first_start = Session.get("first_start");
        if ( first_start ) {
            toggle_first(event, instance);
        }
        let second_start = Session.get("second_start");
        if ( second_start ) {
            toggle_second(event, instance);
        }
        toggle_third(event, instance);
    },

    'click #save-settings' (event, instance) {
        event.preventDefault();

        let target = event.target;
        let first_value = instance.find('#first_subject').value;
        let second_value = instance.find('#second_subject').value;
        let third_value = instance.find('#second_subject').value;
        
        instance.first_subject.set(first_value);
        instance.second_subject.set(second_value);
        instance.third_subject.set(third_value);

    },
});

