import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GlobalManager')
export class GlobalManager extends Component {
    private static instance: GlobalManager = null;

    // 定义全局变量
    public isMapMove: boolean = false;

    public static getInstance(): GlobalManager {
        if (!this.instance) {
            this.instance = new GlobalManager();
        }
        return this.instance;
    }

    update(deltaTime: number) {
        
    }
}

