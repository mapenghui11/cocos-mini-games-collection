import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('mainBg')
export class mainBg extends Component {

    @property
    speed: number = 40;

    start() {

    }

    update(deltaTime: number) {

        for (let bg of this.node.children) {
            let curPos = bg.position;
            bg.setPosition(curPos.x - this.speed * deltaTime, curPos.y);
            if (curPos.x < -780.75) {
                bg.setPosition(1773.5, curPos.y);
            }
        }
    }
}


