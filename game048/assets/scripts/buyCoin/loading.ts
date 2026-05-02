import { _decorator, Component, Node, Tween } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('loading')
export class loading extends Component {
    start() {
        let tween = new Tween(this.node)

        tween.by(1.5, { angle: -360 })
            .repeatForever()
            .start();
    }

    update(deltaTime: number) {

    }
}

