gdjs.NCode = {};
gdjs.NCode.localVariables = [];
gdjs.NCode.idToCallbackMap = new Map();


gdjs.NCode.eventsList0 = function(runtimeScene) {

};

gdjs.NCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.NCode.eventsList0(runtimeScene);


return;

}

gdjs['NCode'] = gdjs.NCode;
