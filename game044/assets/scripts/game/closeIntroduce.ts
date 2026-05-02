import { _decorator, Component, director, Input, input, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('closeIntroduce')
export class closeIntroduce extends Component {
    start() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
    }

    onTouchStart() {
        this.node.getChildByName('Label').active = true
        director.loadScene('game')
    }

    update(deltaTime: number) {
        
    }
}

