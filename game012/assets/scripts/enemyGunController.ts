import { _decorator, Animation, Collider2D, Component, Contact2DType, director, IPhysics2DContact, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyGunController')
export class enemyGunController extends Component {

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.scheduleOnce(() => {
            this.node.destroy();
        }, 0);
        if (box_collier.tag === 8) {
            let hero = director.getScene().getChildByPath('Canvas/hero')
            hero.getComponent(Animation).play('heroHurt')
        }
    }
}


