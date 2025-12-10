sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller,MessageBox) => {
    "use strict";

    return Controller.extend("project2.controller.Vi1", {
        onInit() {
        },
        // onAdd() {
        //     //var inputFirstname = this.getView().byId("_IDGenInput").mProperties.value;
        //     //var inputLastname = this.getView().byId("_IDGenidInpnum1").mProperties.value;
        //     //alert("hello"+" "+inputFirstname+" "+inputLastname); 
        //     //var a=2;
        //     //var b=3;
        //     //var c=a+b;
        //     //MessageBox.show("A+B="+c
        //     var a = Number(this.byId("idInpnum1").getValue());
        //     var b = Number(this.byId("idInpnum2").getValue());
        //     var c= a+b;
        //     MessageBox.show("Addition="+c,
        //     {
        //         title: "Calculations",
        //         actions:MessageBox.Action.OK,
        //         icon:MessageBox.Icon.SUCCESS
        //     });
        // },
        // onSub() {
        //     var a = Number(this.byId("idInpnum1").getValue());
        //     var b = Number(this.byId("idInpnum2").getValue());
        //     var c= a-b;
        //     MessageBox.show("Subtraction="+c,
        //     {
        //         title: "Calculations",
        //         actions:MessageBox.Action.OK,
        //         icon:MessageBox.Icon.SUCCESS
        //     });
        // },
        // onMult() {
        //     var a = Number(this.byId("idInpnum1").getValue());
        //     var b = Number(this.byId("idInpnum2").getValue());
        //     var c= a*b;
        //     MessageBox.show("Multiplication="+c,
        //     {
        //         title: "Calculations",
        //         actions:MessageBox.Action.OK,
        //         icon:MessageBox.Icon.SUCCESS
        //     });
        // },
        // onDiv() {
        //     var a = Number(this.byId("idInpnum1").getValue());
        //     var b = Number(this.byId("idInpnum2").getValue());
        //     var c= a/b;
        //     MessageBox.show("Division="+c,
        //     {
        //         title: "Calculations",
        //         actions:MessageBox.Action.OK,
        //         icon:MessageBox.Icon.SUCCESS
        //     });
        // },
//getValue is used to get the output(or)the values that we will give in the inputs.
//setValue is used to clear the given inputs,and those input section can be used by the another user.  
        onCalculate(oEvent) {
            var number1 = Number(this.byId("idInpnum1").getValue());
            var number2 = Number(this.byId("idInpnum2").getValue());
            var btnText=oEvent.getSource().getProperty("text")
             if(btnText=="Add"){
                 var Result = number1+number2;
             }
             if(btnText=="Subtract"){
                 var Result = number1-number2;
             }
             if(btnText=="Multiply"){
                 var Result = number1*number2;
             }
             if(btnText=="Divide"){
                 var Result = number1/number2;
             }
             MessageBox.show("The result is:"+Result,{
                title: "Output",
                actions:MessageBox.Action.OK,
                icon:MessageBox.Icon.SUCCESS
             })
             this.getView().byId("idInpnum1").setValue();
             this.getView().byId("idInpnum2").setValue();
            // switch(btnText){
            // case "Add":
            //     var Result=number1+number2;
            //     break;
            // case "Subtract":
            //     var Result=number1-number2;
            //     break;
            // case "Multiply":
            //     var Result=number1*number2;
            //     break;
            // case "Divide":
            //     var Result=number1/number2;
            //     break;
            // default:
            //     MessageBox.show(this.getView().getModel("i18n").getProperty("errMessage"))
            // };
        }
    });
});