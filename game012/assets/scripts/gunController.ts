import { _decorator, Animation, AnimationClip, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Prefab, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('gunController')
export class gunController extends Component {

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('changeBulletAngleDeg', (angleDeg) => {
            this.node.setRotationFromEuler(0, 0, angleDeg)
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.scheduleOnce(() => {
            this.node.destroy();
        }, 0);
        if (box_collier.tag === 6) {
            director.emit('playEnemyHurtAni')
        }
    }
}


