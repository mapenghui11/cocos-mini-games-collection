import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node } from 'cc';
import { bgController } from './bgController';
import { GlobalManager } from '../GlobalManager';
const { ccclass, property } = _decorator;

@ccclass('starController')
export class starController extends Component {

    bg: Node = null

    speed: number = 400

    start() {
        this.bg = director.getScene().getChildByPath('Canvas/bg')

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {
            this.scheduleOnce(() => {
                this.node.destroy()
            }, 0)
        }
    }

    update(deltaTime: number) {
        if (GlobalManager.getInstance().isMapMove && this.bg) {
            this.speed = this.bg.getComponent(bgController).speed
            let currentPos = this.node.position;
            if (currentPos.y < -600) {
                this.node.destroy()
            }
            this.node.setPosition(currentPos.x, currentPos.y - this.speed * deltaTime);
        }
    }
}

