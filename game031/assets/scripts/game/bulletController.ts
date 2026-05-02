import { _decorator, Collider2D, Component, Contact2DType, IPhysics2DContact, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bulletController')
export class bulletController extends Component {

    speed: number = 800;

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 333) {
            
            this.scheduleOnce(() => {
                this.node.destroy();
            }, 0);
        }
    }

    update(deltaTime: number) {
        let currentPos = this.node.position;

        this.node.setPosition(currentPos.x, currentPos.y + this.speed * deltaTime);
        if (currentPos.y > 500) {
            this.node.destroy();
        }
    }
}

