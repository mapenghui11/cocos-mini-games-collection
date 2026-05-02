import { _decorator, Collider2D, Color, Component, Contact2DType, director, IPhysics2DContact, Label, Node, Sprite, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bulletController')
export class bulletController extends Component {

    targetEnemyPos: Vec3 = null;

    onLoad() {
        let color = new Color(255, 255, 255, 0);
        this.node.getComponent(Sprite).color = color 
    }

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('targetEnemyIndex', (targetEnemyIndex: number, allEnemyPos: {}) => {

            this.targetEnemyPos = allEnemyPos[targetEnemyIndex.toString()]

            let tween = new Tween(this.node);
            tween.to(0.5, { position: this.targetEnemyPos }, {
                onStart: () => {
                    this.node.getComponent(Sprite).color = new Color(255, 255, 255, 255);
                }, onComplete: () => {
                    this.node.destroy()
                }
            },)
            tween.start();
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 3) {
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }

    update(deltaTime: number) {

    }
}


