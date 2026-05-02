import { _decorator, Component, director, Node } from 'cc';
import { bgController } from './bgController';
import { GlobalManager } from '../GlobalManager';
const { ccclass, property } = _decorator;

@ccclass('obsController')
export class obsController extends Component {

    speed: number = 400

    bg: Node = null

    start() {
        this.bg = director.getScene().getChildByPath('Canvas/bg')
    }

    update(deltaTime: number) {
        if (GlobalManager.getInstance().isMapMove && this.bg) {
            this.speed = this.bg.getComponent(bgController).speed
            console.log(this.speed)
            let currentPos = this.node.position;
            if (currentPos.y < -600) {
                this.node.destroy()
            }
            this.node.setPosition(currentPos.x, currentPos.y - this.speed * deltaTime);
        }
    }
}

