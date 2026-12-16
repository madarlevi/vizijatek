gdjs.LCode = {};
gdjs.LCode.localVariables = [];
gdjs.LCode.idToCallbackMap = new Map();
gdjs.LCode.GDlobbyObjects1= [];
gdjs.LCode.GDlobbyObjects2= [];
gdjs.LCode.GDPlayObjects1= [];
gdjs.LCode.GDPlayObjects2= [];
gdjs.LCode.GDSettingsObjects1= [];
gdjs.LCode.GDSettingsObjects2= [];


gdjs.LCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.LCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.LCode.GDPlayObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LCode.GDPlayObjects1[k] = gdjs.LCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.LCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "J", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Settings"), gdjs.LCode.GDSettingsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LCode.GDSettingsObjects1.length;i<l;++i) {
    if ( gdjs.LCode.GDSettingsObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LCode.GDSettingsObjects1[k] = gdjs.LCode.GDSettingsObjects1[i];
        ++k;
    }
}
gdjs.LCode.GDSettingsObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "S", false);
}
}

}


};

gdjs.LCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LCode.GDlobbyObjects1.length = 0;
gdjs.LCode.GDlobbyObjects2.length = 0;
gdjs.LCode.GDPlayObjects1.length = 0;
gdjs.LCode.GDPlayObjects2.length = 0;
gdjs.LCode.GDSettingsObjects1.length = 0;
gdjs.LCode.GDSettingsObjects2.length = 0;

gdjs.LCode.eventsList0(runtimeScene);
gdjs.LCode.GDlobbyObjects1.length = 0;
gdjs.LCode.GDlobbyObjects2.length = 0;
gdjs.LCode.GDPlayObjects1.length = 0;
gdjs.LCode.GDPlayObjects2.length = 0;
gdjs.LCode.GDSettingsObjects1.length = 0;
gdjs.LCode.GDSettingsObjects2.length = 0;


return;

}

gdjs['LCode'] = gdjs.LCode;
