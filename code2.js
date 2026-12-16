gdjs.SCode = {};
gdjs.SCode.localVariables = [];
gdjs.SCode.idToCallbackMap = new Map();
gdjs.SCode.GDl2Objects1= [];
gdjs.SCode.GDl2Objects2= [];
gdjs.SCode.GDBackObjects1= [];
gdjs.SCode.GDBackObjects2= [];
gdjs.SCode.GDSpeedObjects1= [];
gdjs.SCode.GDSpeedObjects2= [];
gdjs.SCode.GDtxtObjects1= [];
gdjs.SCode.GDtxtObjects2= [];
gdjs.SCode.GDMiscObjects1= [];
gdjs.SCode.GDMiscObjects2= [];
gdjs.SCode.GDtxt2Objects1= [];
gdjs.SCode.GDtxt2Objects2= [];


gdjs.SCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.SCode.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.SCode.GDBackObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.SCode.GDBackObjects1[k] = gdjs.SCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.SCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "L", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Speed"), gdjs.SCode.GDSpeedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SCode.GDSpeedObjects1.length;i<l;++i) {
    if ( gdjs.SCode.GDSpeedObjects1[i].IsActivated(null) ) {
        isConditionTrue_0 = true;
        gdjs.SCode.GDSpeedObjects1[k] = gdjs.SCode.GDSpeedObjects1[i];
        ++k;
    }
}
gdjs.SCode.GDSpeedObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SCode.GDSpeedObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber((( gdjs.SCode.GDSpeedObjects1.length === 0 ) ? 0 :gdjs.SCode.GDSpeedObjects1[0].Value(null)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Misc"), gdjs.SCode.GDMiscObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SCode.GDMiscObjects1.length;i<l;++i) {
    if ( gdjs.SCode.GDMiscObjects1[i].IsActivated(null) ) {
        isConditionTrue_0 = true;
        gdjs.SCode.GDMiscObjects1[k] = gdjs.SCode.GDMiscObjects1[i];
        ++k;
    }
}
gdjs.SCode.GDMiscObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SCode.GDMiscObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber((( gdjs.SCode.GDMiscObjects1.length === 0 ) ? 0 :gdjs.SCode.GDMiscObjects1[0].Value(null)));
}
}

}


};

gdjs.SCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.SCode.GDl2Objects1.length = 0;
gdjs.SCode.GDl2Objects2.length = 0;
gdjs.SCode.GDBackObjects1.length = 0;
gdjs.SCode.GDBackObjects2.length = 0;
gdjs.SCode.GDSpeedObjects1.length = 0;
gdjs.SCode.GDSpeedObjects2.length = 0;
gdjs.SCode.GDtxtObjects1.length = 0;
gdjs.SCode.GDtxtObjects2.length = 0;
gdjs.SCode.GDMiscObjects1.length = 0;
gdjs.SCode.GDMiscObjects2.length = 0;
gdjs.SCode.GDtxt2Objects1.length = 0;
gdjs.SCode.GDtxt2Objects2.length = 0;

gdjs.SCode.eventsList0(runtimeScene);
gdjs.SCode.GDl2Objects1.length = 0;
gdjs.SCode.GDl2Objects2.length = 0;
gdjs.SCode.GDBackObjects1.length = 0;
gdjs.SCode.GDBackObjects2.length = 0;
gdjs.SCode.GDSpeedObjects1.length = 0;
gdjs.SCode.GDSpeedObjects2.length = 0;
gdjs.SCode.GDtxtObjects1.length = 0;
gdjs.SCode.GDtxtObjects2.length = 0;
gdjs.SCode.GDMiscObjects1.length = 0;
gdjs.SCode.GDMiscObjects2.length = 0;
gdjs.SCode.GDtxt2Objects1.length = 0;
gdjs.SCode.GDtxt2Objects2.length = 0;


return;

}

gdjs['SCode'] = gdjs.SCode;
