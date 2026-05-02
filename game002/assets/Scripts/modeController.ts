import { _decorator, Component, director, Node, Prefab, resources } from 'cc';
import { LandController } from './LandController';
import { monsterController } from './monsterController';
const { ccclass, property } = _decorator;

@ccclass('modeController')
export class modeController extends Component {
    // setSpeedCallBack: Function;

    // 该脚本挂载到简单模式的按钮组件
    startSimpleGame() {

        // 选择模式后切换到游戏场景
        director.loadScene('game', ()=>{
            // 加载到场景后进入回调
            // 通过路径找到要修改的节点

            let landController = director.getScene().getChildByPath('Canvas/LandContriller');

            if (landController) {
                // 修改速度
                landController.getComponent(LandController).speed = 100;
            }
            director.emit('setGoldenSpeed', 100, 1);
        });
    }

    startMiddleGame() {
        director.loadScene('game', ()=>{

            // 修改地面的移动速度
            let landController = director.getScene().getChildByPath('Canvas/LandContriller');

            if (landController) {
                landController.getComponent(LandController).speed = 180;
            }
            director.emit('setGoldenSpeed', 180, 0.4);
            director.emit('setMonsterSpeed', 180, 0.4, 2);
        });
    }

    startHardGame() {
        director.loadScene('game', ()=>{
            let landController = director.getScene().getChildByPath('Canvas/LandContriller');

            if (landController) {
                console.log('进入修改速度');
                // 修改速度
                landController.getComponent(LandController).speed = 280;
            }
            director.emit('setGoldenSpeed', 280, 0.1);
            director.emit('setMonsterSpeed', 280, 0.2, 3);
        });
    }

    update(deltaTime: number) {
        
    }
}


