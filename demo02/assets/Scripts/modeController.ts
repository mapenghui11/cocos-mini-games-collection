import { _decorator, Component, director, Node, Prefab, resources } from 'cc';
import { LandController } from './LandController';
import { PipeController } from './PipeController';
import { BirdController } from './BirdController';
import { GoldenController } from './GoldenController';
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

            // 修改地面的移动速度
            let landController = director.getScene().getChildByPath('Canvas/LandContriller');
            // 修改障碍物的移动速度
            let pipeController = director.getScene().getChildByPath('Canvas/obstacleController');
            // 设置小鸟飞起来的合适高度
            // let birdFlyY = director.getScene().getChildByPath('Canvas/bird_hero1');
            // 设置金币移动的速度
            // let goldenPre = director.getScene().getChildByName('golden-001');
            // console.log(goldenPre);
            // resources.load('assets/prefab/golden-001');

            if (landController && pipeController) {
                // 修改速度
                landController.getComponent(LandController).speed = 100;
                pipeController.getComponent(PipeController).speed = 100;
            }

            // this.setSpeedCallBack();
            director.emit('setGoldenSpeed', 100);
        });
    }

    startMiddleGame() {
        director.loadScene('game', ()=>{
            // 加载到场景后进入回调
            // 通过路径找到要修改的节点

            // 修改地面的移动速度
            let landController = director.getScene().getChildByPath('Canvas/LandContriller');
            // 修改障碍物的移动速度
            let pipeController = director.getScene().getChildByPath('Canvas/obstacleController');
            // 设置小鸟飞起来的合适高度
            // let birdFlyY = director.getScene().getChildByPath('Canvas/bird_hero1');

            // console.log(landController); 

            if (landController && pipeController) {
                // 修改速度
                landController.getComponent(LandController).speed = 180;
                pipeController.getComponent(PipeController).speed = 180;
                
                // 修改飞起高度
                // birdFlyY.getComponent(BirdController).fly_y = 180;
            }
            director.emit('setGoldenSpeed', 180);
        });
    }

    startHardGame() {
        director.loadScene('game', ()=>{
            // 加载到场景后进入回调
            // 通过路径找到要修改的节点

            // 修改地面的移动速度
            let landController = director.getScene().getChildByPath('Canvas/LandContriller');
            // 修改障碍物的移动速度
            let pipeController = director.getScene().getChildByPath('Canvas/obstacleController');
            // 设置小鸟飞起来的合适高度
            // let birdFlyY = director.getScene().getChildByPath('Canvas/AllRole/bird_hero2');

            console.log(landController); 

            if (landController && pipeController) {
                console.log('进入修改速度');
                // 修改速度
                landController.getComponent(LandController).speed = 280;
                pipeController.getComponent(PipeController).speed = 280;
                
                // 修改飞起高度
                // birdFlyY.getComponent(BirdController).fly_y = 200;
            }
            director.emit('setGoldenSpeed', 280);
        });
    }

    update(deltaTime: number) {
        
    }
}


