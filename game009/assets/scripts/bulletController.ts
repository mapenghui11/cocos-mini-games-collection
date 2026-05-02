import { _decorator, Collider2D, Color, Component, Contact2DType, director, IPhysics2DContact, Node, Sprite, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bulletController')
export class bulletController extends Component {

    speed: number = 1000;

    targetEnemyPos: Vec3 = null;

    onLoad() {
        let color = new Color(255, 255, 255, 0);
        this.node.getComponent(Sprite).color = color
    }

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('targetEnemyIndex', this.shootBullet, this)
    }

    shootBullet(targetEnemyIndex: number, allEnemyPos: {}) {
        let hero1 = director.getScene().getChildByPath('Canvas/hero1')
        let joystick = director.getScene().getChildByPath('Canvas/emptySprite/Camera/main_joystick')

        // 根据摇杆的位置对子弹的位置进行偏移
        if (hero1) {
            let heroPos = hero1.position
            if (heroPos) {
                if (joystick.position.x > 0) {
                    this.node.setPosition(heroPos.x + 85, heroPos.y - 18)
                } else if (joystick.position.x < 0) {
                    this.node.setPosition(heroPos.x - 85, heroPos.y - 18)
                } else if (joystick.position.x === 0) {
                }
            }
        }

        this.targetEnemyPos = allEnemyPos[targetEnemyIndex.toString()]

        let distance = Vec3.distance(this.targetEnemyPos, this.node.position)

        let tween = new Tween(this.node);
        tween.to(distance / this.speed, { position: this.targetEnemyPos }, {
            onStart: () => {
                this.node.getComponent(Sprite).color = new Color(255, 255, 255, 255);
            }, onComplete: () => {
                this.node.destroy()
            }
        },)
        tween.start();
        // 撤销监听器
        director.off('targetEnemyIndex', this.shootBullet, this)
    }

    onBeginContact(box_collier: Collider2D) {
        if (box_collier.tag === 3) {
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }
}
