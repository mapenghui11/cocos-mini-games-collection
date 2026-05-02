import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgControl')
export class bgControl extends Component {
    start() {

    }

    update(deltaTime: number) {
        // 移动
        for (let bg of this.node.children) {
            let currentPos = bg.position;
            bg.setPosition(currentPos.x, currentPos.y - 80 * deltaTime);
            if (currentPos.y < -850) {
                bg.setPosition(currentPos.x, currentPos.y + 835 * 2)
            }
        } 
    }
}


