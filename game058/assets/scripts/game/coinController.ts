import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('coinController')
export class coinController extends Component {

    isCollided: boolean = false

    collider: Collider2D = null;

    start() {
        this.collider = this.node.getComponent(Collider2D)
        this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 0 && !this.isCollided) {
            this.collider.enabled = false
            this.isCollided = true;
            this.scheduleOnce(() => {
                this.node.destroy()
                director.emit('addCoin')
            }, 0)
        }
    }

    update(deltaTime: number) {

    }
}

