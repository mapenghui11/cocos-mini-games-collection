import { _decorator, Camera, CircleCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, sys, Tween, UITransform, v2, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('starController')
export class starController extends Component {

    speed: number = 800

    camera: Camera = null;

    start() {
        let collider = this.node.getComponent(CircleCollider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on("useSkill3", () => {
            let bg = director.getScene().getChildByPath('Canvas/bg')

            if (this.node) {
                let distance = Vec3.distance(this.node.position, bg.position)
                if (distance < 8000) {
                    let tween = new Tween(this.node);
                    tween.to(distance/this.speed, {position: bg.position}).start()
                }
            }
        })
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.scheduleOnce(() => {
            this.node.destroy();
        }, 0);
    }

    update(deltaTime: number) {
        
    }
}

