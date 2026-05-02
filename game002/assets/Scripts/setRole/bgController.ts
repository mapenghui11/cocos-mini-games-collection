import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {
    speed: number = 50; 
    width: number = 284;

    start() {

    }

    update(deltaTime: number) {
        for (let bg of this.node.children) {
            let curPos = bg.position;
            bg.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
            if (curPos.x < -this.width) {
                bg.setPosition(curPos.x + this.width * 2, curPos.y);
            }
        }
    }
}


