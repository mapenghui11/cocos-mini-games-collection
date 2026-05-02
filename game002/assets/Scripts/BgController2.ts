import { _decorator, Billboard, Component, director, Node, Vec3 } from 'cc';
import { BirdController } from './BirdController';
const { ccclass, property } = _decorator;

@ccclass('BgController')
export class BgController extends Component {

    @property
    speed: number = 40;

    width: number = 511;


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
