import { _decorator, Component, director, Input, input, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('closeIntroduce')
export class closeIntroduce extends Component {
    start() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
    }

    onTouchStart() {
        director.loadScene('mainPage')
    }

    update(deltaTime: number) {
        
    }
}

