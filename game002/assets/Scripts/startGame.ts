import { _decorator, BatchedSkinningModelComponent, Component, director, find, instantiate, macro, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startGame')
export class startGame extends Component {

    @property({ type: Prefab })
    public goldenPrefab: Prefab | null = null;

    startGame() {
        // 按钮被点击后
        // 1. 按钮被销毁
        // 2. 通过回调设置场景的移动, 打开场景移动的开关
        // 3. 打开小鸟的重力系统

        // 获取按钮节点并销毁
        this.node.getChildByName('startGame').destroy();

        // 点击按钮通过回调通知场景开始移动
        director.emit('start_game');
        // 点击按钮通过回调通知小鸟打开重力系统
        director.emit('OpenDynamic');
        director.emit('startAttack');
    }

    update(deltaTime: number) {
        
    }
}


