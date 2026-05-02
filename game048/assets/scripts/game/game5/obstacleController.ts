import { _decorator, Component, Node, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('obstacleController')
export class obstacleController extends Component {

    speed: number = 250

    moveDuration: number = 2;

    moveDistance: number = 0

    direction: number = 0

    start() {
        let startPos = this.node.getPosition();

        this.moveDistance = startPos.x === 0 ? 1020 : 530

        this.direction = startPos.x < 0 || startPos.y < 0 ? 1 : -1

        let tween = new Tween(this.node)

        let moveDuration = this.moveDistance / this.speed

        let targetPos = startPos.y === 0
            ? new Vec3(startPos.x + this.moveDistance * this.direction, startPos.y, 0)
            : new Vec3(startPos.x, startPos.y + this.moveDistance * this.direction, 0);


        // easing: 'sineInOut' 表示缓动函数，这里使用平滑的正弦缓动效果
        tween.to(moveDuration, { position: targetPos }, { easing: 'sineInOut' })
            .to(moveDuration, { position: startPos }, { easing: 'sineInOut' })
            .union().repeatForever()
            .start();
    }

}

