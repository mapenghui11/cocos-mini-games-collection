import { _decorator, Component, director, Input, input, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enterGame')
export class enterGame extends Component {
    start() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('game036-ballNum', 2000)
        // 注册事件监听器
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    onTouchStart() {
        director.loadScene('selectLevel');
    }

    onDestroy() {
        // 注销事件监听器
        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    update(deltaTime: number) {
        
    }
}

