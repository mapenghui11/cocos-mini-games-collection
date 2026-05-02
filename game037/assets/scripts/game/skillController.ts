import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, sys, Tween } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('skillController')
export class skillController extends Component {

    speed: number = 400;

    direction: number = 1;
    killEnemyProbability: number = 4

    onLoad() {
        let attackPoint = sys.localStorage.getItem('game037-attackPoint')

        if (parseInt(attackPoint) > 200) {
            this.killEnemyProbability = 2
        } else if (parseInt(attackPoint) > 120) {
            this.killEnemyProbability = 3
        }

        console.log(`当前攻击力：${attackPoint}, 击杀小怪的概率：${this.killEnemyProbability}/1`)
    }

    start() {
        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.scheduleOnce(() => {
            this.node.destroy()
            if (this.getRandom(1, this.killEnemyProbability) === 1) {
                box_collier.node.destroy()
            }
        }, 0)
    }

    update(deltaTime: number) {
        let curPos = this.node.position
        let role = director.getScene().getChildByPath('Canvas/role')
        if (role.scale.x > 0) {
            this.node.setScale(0.3, 0.3)
            this.node.setPosition(curPos.x + (this.speed * deltaTime * this.direction), curPos.y)
        } else {
            this.node.setScale(0.3, -0.3)
            this.node.setPosition(curPos.x - (this.speed * deltaTime * this.direction), curPos.y)
        }
        if (curPos.x > 200 || curPos.x < -200) {
            this.node.destroy()
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

